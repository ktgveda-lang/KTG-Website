"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { Api, ApiError } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import CenteredToast from "@/components/ui/CenteredToast";
import { CheckCircleIcon } from "@/components/ui/Icons";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: (res: unknown) => void) => void;
    };
  }
}

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

interface PaymentMethodConfig {
  id: string;
  label: string;
  description?: string;
  clientId?: string;
}

interface QuoteData {
  subtotal: number;
  discount: number;
  couponCode?: string | null;
  couponError?: string | null;
  shipping: number;
  tax: number;
  total: number;
  shippingMethod?: string;
  methods?: Array<{ id: string; name: string; price: number }>;
}

interface PlacedOrder {
  _id: string;
  orderNumber?: string;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  paymentId?: string;
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function CheckoutView() {
  const { user } = useAuth();
  const { items, subtotal, clearCart, loading: cartLoading } = useCart();

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodConfig[]>([]);
  const [selectedPayment, setSelectedPayment] = useState<string>("razorpay");
  const [quote, setQuote] = useState<QuoteData | null>(null);
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<PlacedOrder | null>(null);
  const [toast, setToast] = useState<{ type: "error" | "success"; message: string } | null>(null);

  const [address, setAddress] = useState(() => ({
    fullname: user?.fullName || "",
    email: user?.email || "",
    phone: user?.phone || "",
    line1: "",
    line2: "",
    city: "",
    state: "Maharashtra",
    pincode: "",
    country: "IN",
  }));
  const [notes, setNotes] = useState("");

  useEffect(() => {
    Api<{ data?: { data?: { paymentMethods?: PaymentMethodConfig[] } } }>(
      "get",
      "/orders/checkout-config",
    )
      .then((res) => {
        const methods = res?.data?.data?.paymentMethods || [];
        setPaymentMethods(methods);
        if (methods.length > 0) {
          const rzp = methods.find((m) => m.id === "razorpay");
          setSelectedPayment(rzp ? rzp.id : methods[0].id);
        }
      })
      .catch(() => null);
  }, []);

  const requestQuote = useCallback(
    (couponToUse: string) => {
      if (!items.length) return Promise.resolve();
      return Api<{ data?: { data?: QuoteData } }>("post", "/orders/quote", {
        items: items.map((i) => ({ product: i.productId, quantity: i.quantity })),
        couponCode: couponToUse || undefined,
        address: {
          country: address.country,
          state: address.state,
          pincode: address.pincode || "400001",
        },
      })
        .then((res) => {
          const q = res?.data?.data;
          if (q) {
            setQuote(q);
            if (q.couponError) {
              setToast({ type: "error", message: q.couponError });
            }
          }
        })
        .catch(() => null);
    },
    [items, address.country, address.state, address.pincode],
  );

  useEffect(() => {
    if (!items.length) return;
    let active = true;
    Api<{ data?: { data?: QuoteData } }>("post", "/orders/quote", {
      items: items.map((i) => ({ product: i.productId, quantity: i.quantity })),
      couponCode: appliedCoupon || undefined,
      address: {
        country: address.country,
        state: address.state,
        pincode: address.pincode || "400001",
      },
    })
      .then((res) => {
        const q = res?.data?.data;
        if (active && q) {
          setQuote(q);
        }
      })
      .catch(() => null);

    return () => {
      active = false;
    };
  }, [items, appliedCoupon, address.country, address.state, address.pincode]);

  async function handleApplyCoupon() {
    const trimmed = couponInput.trim().toUpperCase();
    setAppliedCoupon(trimmed);
    await requestQuote(trimmed);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!items.length) return;

    if (!address.fullname.trim() || !address.line1.trim() || !address.city.trim()) {
      setToast({ type: "error", message: "Please fill in your full name, street address, and city." });
      return;
    }
    if (!/^\d{6}$/.test(address.pincode.trim())) {
      setToast({ type: "error", message: "Please enter a valid 6-digit Indian PIN code." });
      return;
    }
    if (!/^\d{10}$/.test(address.phone.replace(/\D/g, "").slice(-10))) {
      setToast({ type: "error", message: "Please enter a valid 10-digit mobile number." });
      return;
    }
    if (!address.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email.trim())) {
      setToast({ type: "error", message: "Please enter a valid email address for order updates." });
      return;
    }

    try {
      setSubmitting(true);
      setToast(null);

      const idempotencyKey = `ktg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

      const orderRes = await Api<{ data?: { data?: PlacedOrder } }>(
        "post",
        "/orders",
        {
          items: items.map((i) => ({ product: i.productId, quantity: i.quantity })),
          address: {
            fullname: address.fullname.trim(),
            phone: address.phone.trim(),
            line1: address.line1.trim(),
            line2: address.line2.trim(),
            city: address.city.trim(),
            state: address.state,
            pincode: address.pincode.trim(),
            country: "IN",
          },
          paymentMethod: selectedPayment,
          couponCode: appliedCoupon || undefined,
          shippingMethod: quote?.shippingMethod || undefined,
          notes: notes.trim() || undefined,
          guest: user
            ? undefined
            : {
                fullname: address.fullname.trim(),
                email: address.email.trim(),
                phone: address.phone.trim(),
              },
        },
        { headers: { "Idempotency-Key": idempotencyKey } },
      );

      const order = orderRes?.data?.data;
      if (!order?._id) {
        throw new Error("Order creation failed");
      }

      if (selectedPayment === "razorpay") {
        const scriptLoaded = await loadRazorpayScript();
        if (!scriptLoaded || !window.Razorpay) {
          throw new Error("Failed to load Razorpay Checkout. Please check your connection.");
        }

        const intentRes = await Api<{
          data?: {
            data?: {
              razorpayOrderId: string;
              amount: number;
              currency: string;
              keyId: string;
              orderId: string;
              orderNumber?: string;
            };
          };
        }>("post", "/payments/razorpay/create-order", { orderId: order._id });

        const intent = intentRes?.data?.data;
        if (!intent?.razorpayOrderId || !intent?.keyId) {
          throw new Error("Razorpay is not configured on the server.");
        }

        await new Promise<void>((resolve, reject) => {
          const rzp = new window.Razorpay!({
            key: intent.keyId,
            amount: intent.amount,
            currency: intent.currency || "INR",
            name: "KTG Veda",
            description: `Order ${intent.orderNumber || intent.orderId}`,
            order_id: intent.razorpayOrderId,
            prefill: {
              name: address.fullname.trim(),
              email: address.email.trim(),
              contact: address.phone.trim(),
            },
            theme: {
              color: "#174D32",
            },
            handler: async (rzpResponse: Record<string, string>) => {
              try {
                const verifyRes = await Api<{ data?: { data?: PlacedOrder } }>(
                  "post",
                  "/payments/razorpay/verify",
                  {
                    orderId: order._id,
                    razorpay_order_id: rzpResponse.razorpay_order_id,
                    razorpay_payment_id: rzpResponse.razorpay_payment_id,
                    razorpay_signature: rzpResponse.razorpay_signature,
                  },
                );
                const verifiedOrder = verifyRes?.data?.data || {
                  ...order,
                  paymentStatus: "paid",
                  paymentId: rzpResponse.razorpay_payment_id,
                };
                await clearCart();
                setCompletedOrder(verifiedOrder);
                setToast({ type: "success", message: "Payment successful! Order confirmed." });
                resolve();
              } catch (verifyErr) {
                reject(verifyErr);
              }
            },
            modal: {
              ondismiss: () => {
                reject(new Error("Payment was cancelled before completion."));
              },
            },
          });

          rzp.on("payment.failed", () => {
            reject(new Error("Payment failed. Please try again or choose Cash on Delivery."));
          });
          rzp.open();
        });
      } else {
        await clearCart();
        setCompletedOrder(order);
        setToast({ type: "success", message: "Order placed successfully!" });
      }
    } catch (err) {
      const msg =
        err instanceof ApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : "Checkout failed. Please try again.";
      setToast({ type: "error", message: msg });
    } finally {
      setSubmitting(false);
    }
  }

  if (completedOrder) {
    return (
      <>
        {toast && <CenteredToast type={toast.type} message={toast.message} />}
        <section className="py-16 sm:py-24 bg-[#F8F5E9]">
          <Container>
            <div className="mx-auto max-w-xl rounded-3xl border border-[#DCE5D8] bg-white p-8 sm:p-10 text-center space-y-5 shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E9F1E5] text-[#174D32]">
                <CheckCircleIcon className="h-8 w-8" />
              </div>
              <h1 className="font-display text-3xl font-semibold text-[#174D32]">
                Thank You for Your Order
              </h1>
              <p className="text-sm text-[#4A5D52] leading-relaxed">
                Your order{" "}
                <span className="font-semibold text-[#174D32]">
                  {completedOrder.orderNumber || completedOrder._id}
                </span>{" "}
                has been received.
              </p>
              <div className="rounded-2xl bg-[#F8F5E9] p-4 text-sm space-y-1.5 text-left">
                <div className="flex justify-between">
                  <span className="text-[#4A5D52]">Amount</span>
                  <span className="font-semibold text-[#174D32]">
                    ₹{Number(completedOrder.totalAmount).toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4A5D52]">Payment Method</span>
                  <span className="font-semibold text-[#174D32] uppercase">
                    {completedOrder.paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4A5D52]">Payment Status</span>
                  <span className="font-semibold text-[#397A50] capitalize">
                    {completedOrder.paymentStatus}
                  </span>
                </div>
              </div>
              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                <Button href="/shop" variant="primary" size="md">
                  Continue Shopping
                </Button>
                {user && (
                  <Button href="/account" variant="outline" size="md">
                    View My Account
                  </Button>
                )}
              </div>
            </div>
          </Container>
        </section>
      </>
    );
  }

  const displaySubtotal = quote?.subtotal ?? subtotal;
  const displayDiscount = quote?.discount ?? 0;
  const displayShipping = quote?.shipping ?? 0;
  const displayTax = quote?.tax ?? 0;
  const displayTotal =
    quote?.total ?? Math.max(0, displaySubtotal + displayShipping + displayTax - displayDiscount);

  return (
    <>
      {toast && <CenteredToast type={toast.type} message={toast.message} />}

      <section className="bg-[#F8F5E9] py-12 border-b border-[#DCE5D8]">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-3 text-xs font-medium text-[#4A5D52]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#174D32]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/cart" className="hover:text-[#174D32]">
                  Cart
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#174D32] font-semibold">Checkout</li>
            </ol>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#174D32]">
            Secure Checkout (India)
          </h1>
        </Container>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <Container>
          {cartLoading ? (
            <div className="h-64 rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9]/50 animate-pulse" />
          ) : items.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-3xl border border-[#DCE5D8] bg-[#F8F5E9]/60 p-10 text-center space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#174D32]">
                Your cart is empty
              </h2>
              <p className="text-sm text-[#4A5D52]">
                Add a product to your cart before proceeding to checkout.
              </p>
              <Button href="/shop" variant="primary" size="md">
                Explore Shop
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-10 lg:grid-cols-12 items-start">
              {/* Left Form */}
              <div className="lg:col-span-7 space-y-8">
                <div className="rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9]/40 p-6 sm:p-8 space-y-5">
                  <h2 className="font-display text-2xl font-semibold text-[#174D32]">
                    Delivery Details
                  </h2>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="space-y-1.5 text-sm">
                      <span className="font-medium text-[#174D32]">Full Name *</span>
                      <input
                        required
                        type="text"
                        value={address.fullname}
                        onChange={(e) => setAddress({ ...address, fullname: e.target.value })}
                        placeholder="e.g. Aarav Sharma"
                        className="w-full rounded-xl border border-[#DCE5D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#397A50]"
                      />
                    </label>
                    <label className="space-y-1.5 text-sm">
                      <span className="font-medium text-[#174D32]">Email Address *</span>
                      <input
                        required
                        type="email"
                        value={address.email}
                        onChange={(e) => setAddress({ ...address, email: e.target.value })}
                        placeholder="e.g. aarav@example.in"
                        className="w-full rounded-xl border border-[#DCE5D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#397A50]"
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="space-y-1.5 text-sm">
                      <span className="font-medium text-[#174D32]">Mobile Number (10 digits) *</span>
                      <input
                        required
                        type="tel"
                        value={address.phone}
                        onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                        placeholder="e.g. 9876543210"
                        className="w-full rounded-xl border border-[#DCE5D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#397A50]"
                      />
                    </label>
                    <label className="space-y-1.5 text-sm">
                      <span className="font-medium text-[#174D32]">PIN Code (6 digits) *</span>
                      <input
                        required
                        type="text"
                        maxLength={6}
                        value={address.pincode}
                        onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                        placeholder="e.g. 400001"
                        className="w-full rounded-xl border border-[#DCE5D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#397A50]"
                      />
                    </label>
                  </div>

                  <label className="block space-y-1.5 text-sm">
                    <span className="font-medium text-[#174D32]">Address Line 1 *</span>
                    <input
                      required
                      type="text"
                      value={address.line1}
                      onChange={(e) => setAddress({ ...address, line1: e.target.value })}
                      placeholder="House / Flat No., Building, Street"
                      className="w-full rounded-xl border border-[#DCE5D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#397A50]"
                    />
                  </label>

                  <label className="block space-y-1.5 text-sm">
                    <span className="font-medium text-[#174D32]">Address Line 2 (Optional)</span>
                    <input
                      type="text"
                      value={address.line2}
                      onChange={(e) => setAddress({ ...address, line2: e.target.value })}
                      placeholder="Landmark, Area"
                      className="w-full rounded-xl border border-[#DCE5D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#397A50]"
                    />
                  </label>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="space-y-1.5 text-sm">
                      <span className="font-medium text-[#174D32]">City *</span>
                      <input
                        required
                        type="text"
                        value={address.city}
                        onChange={(e) => setAddress({ ...address, city: e.target.value })}
                        placeholder="e.g. Mumbai"
                        className="w-full rounded-xl border border-[#DCE5D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#397A50]"
                      />
                    </label>
                    <label className="space-y-1.5 text-sm">
                      <span className="font-medium text-[#174D32]">State *</span>
                      <select
                        value={address.state}
                        onChange={(e) => setAddress({ ...address, state: e.target.value })}
                        className="w-full rounded-xl border border-[#DCE5D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#397A50]"
                      >
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="block space-y-1.5 text-sm">
                    <span className="font-medium text-[#174D32]">Order Notes (Optional)</span>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any delivery instructions..."
                      className="w-full rounded-xl border border-[#DCE5D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#397A50]"
                    />
                  </label>
                </div>

                {/* Payment Method */}
                <div className="rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9]/40 p-6 sm:p-8 space-y-4">
                  <h2 className="font-display text-2xl font-semibold text-[#174D32]">
                    Payment Method
                  </h2>

                  <div className="space-y-3">
                    {paymentMethods.length === 0 ? (
                      <p className="rounded-xl border border-[#DCE5D8] bg-white p-4 text-sm text-[#4A5D52]">
                        No payment methods are currently enabled. Please configure Razorpay or COD in Admin Settings.
                      </p>
                    ) : (
                      paymentMethods.map((method) => (
                        <label
                          key={method.id}
                          className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition ${
                            selectedPayment === method.id
                              ? "border-[#174D32] bg-[#E9F1E5]/60"
                              : "border-[#DCE5D8] bg-white"
                          }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={method.id}
                            checked={selectedPayment === method.id}
                            onChange={() => setSelectedPayment(method.id)}
                            className="mt-1 accent-[#174D32]"
                          />
                          <div>
                            <p className="text-sm font-semibold text-[#174D32]">{method.label}</p>
                            {method.description && (
                              <p className="text-xs text-[#4A5D52] mt-0.5">{method.description}</p>
                            )}
                          </div>
                        </label>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Right Order Summary */}
              <div className="lg:col-span-5 rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9] p-6 sm:p-8 space-y-6">
                <h2 className="font-display text-2xl font-semibold text-[#174D32]">
                  Order Summary
                </h2>

                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {items.map((item) => {
                    const detailHref = `/shop/${item.slug || item.productId}`;
                    return (
                      <div key={item.productId} className="flex items-center gap-3 text-sm">
                        <Link
                          href={detailHref}
                          className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#DCE5D8] bg-white hover:border-[#397A50] transition-colors"
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="56px"
                            className="object-contain p-1"
                          />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <Link
                            href={detailHref}
                            className="block font-medium text-[#174D32] truncate hover:underline"
                          >
                            {item.name}
                          </Link>
                          <p className="text-xs text-[#4A5D52]">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-semibold text-[#15241C]">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Coupon */}
                <div className="flex flex-col min-[360px]:flex-row gap-2 pt-2 border-t border-[#DCE5D8]">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon code"
                    aria-label="Coupon code"
                    className="flex-1 rounded-full border border-[#DCE5D8] bg-white px-4 py-2.5 text-base sm:text-sm min-h-11 outline-none focus:border-[#397A50]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="rounded-full border border-[#174D32] px-5 py-2.5 text-xs font-semibold text-[#174D32] hover:bg-[#174D32] hover:text-white transition min-h-11 cursor-pointer"
                  >
                    Apply
                  </button>
                </div>

                {/* Totals */}
                <div className="space-y-2 text-sm border-t border-[#DCE5D8] pt-4">
                  <div className="flex justify-between text-[#4A5D52]">
                    <span>Subtotal</span>
                    <span>₹{displaySubtotal.toLocaleString("en-IN")}</span>
                  </div>
                  {displayDiscount > 0 && (
                    <div className="flex justify-between text-[#397A50] font-medium">
                      <span>Discount {appliedCoupon ? `(${appliedCoupon})` : ""}</span>
                      <span>−₹{displayDiscount.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#4A5D52]">
                    <span>Shipping</span>
                    <span>
                      {displayShipping === 0
                        ? "Free"
                        : `₹${displayShipping.toLocaleString("en-IN")}`}
                    </span>
                  </div>
                  {displayTax > 0 && (
                    <div className="flex justify-between text-[#4A5D52]">
                      <span>GST / Tax</span>
                      <span>₹{displayTax.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#DCE5D8] pt-3 text-base font-bold text-[#174D32]">
                    <span>Total (INR)</span>
                    <span>₹{displayTotal.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting || paymentMethods.length === 0}
                  className="w-full rounded-full bg-[#174D32] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#113B26] transition disabled:opacity-60 cursor-pointer"
                >
                  {submitting
                    ? "Processing..."
                    : selectedPayment === "razorpay"
                      ? `Pay ₹${displayTotal.toLocaleString("en-IN")} with Razorpay`
                      : `Place Order (₹${displayTotal.toLocaleString("en-IN")})`}
                </button>
              </div>
            </form>
          )}
        </Container>
      </section>
    </>
  );
}
