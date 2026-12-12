"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import CenteredToast from "@/components/ui/CenteredToast";

export function CartView() {
  const { items, subtotal, loading, updateQuantity, removeFromCart } = useCart();
  const [toast, setToast] = useState<{ type: "error" | "success"; message: string } | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function handleQtyChange(productId: string, nextQty: number) {
    setBusyId(productId);
    const res = await updateQuantity(productId, nextQty);
    setBusyId(null);
    if (!res.ok && res.message) {
      setToast({ type: "error", message: res.message });
    }
  }

  return (
    <>
      {toast && <CenteredToast type={toast.type} message={toast.message} />}

      <section className="bg-[#F8F5E9] py-12 sm:py-16 border-b border-[#DCE5D8]">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-3 text-xs font-medium text-[#4A5D52]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#174D32]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#174D32] font-semibold">Cart</li>
            </ol>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#174D32]">
            Your Wellness Cart
          </h1>
        </Container>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <Container>
          {loading ? (
            <div className="h-48 rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9]/50 animate-pulse" />
          ) : items.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-3xl border border-[#DCE5D8] bg-[#F8F5E9]/60 p-10 text-center space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#174D32]">
                Your cart is empty
              </h2>
              <p className="text-sm text-[#4A5D52]">
                Explore our Ayurvedic formulations and add your chosen blend to get started.
              </p>
              <div className="pt-2">
                <Button href="/shop" variant="primary" size="md">
                  Explore Shop
                  <ArrowRightIcon className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-12 items-start">
              {/* Items list */}
              <div className="lg:col-span-8 space-y-4">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex flex-col sm:flex-row gap-5 rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9]/40 p-5"
                  >
                    <Link
                      href={`/shop/${item.slug}`}
                      className="relative h-28 w-full sm:w-32 shrink-0 overflow-hidden rounded-xl border border-[#DCE5D8] bg-white"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="128px"
                        className="object-contain p-1"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between gap-3">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link
                            href={`/shop/${item.slug}`}
                            className="font-display text-xl font-semibold text-[#174D32] hover:text-[#397A50]"
                          >
                            {item.name}
                          </Link>
                          <div className="mt-1 flex items-baseline gap-2">
                            <span className="text-sm font-semibold text-[#15241C]">
                              ₹{item.price.toLocaleString("en-IN")}
                            </span>
                            {item.originalPrice && item.originalPrice > item.price && (
                              <span className="text-xs text-[#4A5D52] line-through">
                                ₹{item.originalPrice.toLocaleString("en-IN")}
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-base font-semibold text-[#174D32]">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <div className="inline-flex items-center rounded-full border border-[#DCE5D8] bg-white text-[#174D32]">
                          <button
                            type="button"
                            disabled={busyId === item.productId || item.quantity <= 1}
                            onClick={() => handleQtyChange(item.productId, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="px-3 py-1.5 text-sm font-semibold disabled:opacity-40 cursor-pointer"
                          >
                            −
                          </button>
                          <span className="min-w-8 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            disabled={busyId === item.productId}
                            onClick={() => handleQtyChange(item.productId, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="px-3 py-1.5 text-sm font-semibold disabled:opacity-40 cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId)}
                          className="text-xs font-medium text-red-600 hover:text-red-700 underline underline-offset-4 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order summary */}
              <div className="lg:col-span-4 rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9] p-6 space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#174D32]">
                  Order Summary
                </h2>
                <div className="space-y-2 text-sm border-b border-[#DCE5D8] pb-4">
                  <div className="flex justify-between text-[#4A5D52]">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#15241C]">
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#4A5D52]">
                    <span>Shipping &amp; Taxes</span>
                    <span>Calculated at checkout</span>
                  </div>
                </div>

                <Button href="/checkout" variant="primary" size="lg" className="w-full">
                  Proceed to Checkout
                  <ArrowRightIcon className="h-4 w-4" />
                </Button>

                <Link
                  href="/shop"
                  className="block text-center text-xs font-medium text-[#174D32] hover:underline underline-offset-4"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
