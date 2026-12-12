"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Api } from "@/lib/api";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SkeletonBox } from "@/components/ui/Skeleton";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { useAuth } from "@/context/AuthContext";

interface OrderItemSummary {
  name: string;
  quantity: number;
  price: number;
  total?: number;
}

interface CustomerOrder {
  _id: string;
  orderNumber?: string;
  createdAt: string;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  items?: OrderItemSummary[];
}

interface MyOrdersResponse {
  data?: {
    data?: CustomerOrder[];
  };
}

export default function OrdersPage() {
  const router = useRouter();
  const { loading, isAuthenticated } = useAuth();
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/login?next=/orders");
    }
  }, [loading, isAuthenticated, router]);

  useEffect(() => {
    if (!isAuthenticated) return;
    let active = true;
    setOrdersLoading(true);
    Api<MyOrdersResponse>("get", "/orders/my")
      .then((res) => {
        if (active) setOrders(res?.data?.data || []);
      })
      .catch(() => null)
      .finally(() => {
        if (active) setOrdersLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isAuthenticated]);

  if (loading || !isAuthenticated) {
    return (
      <section className="bg-[#F8F5E9] py-14 sm:py-20">
        <Container className="space-y-6">
          <SkeletonBox className="h-10 w-56" />
          <SkeletonBox className="h-32 w-full rounded-2xl" />
          <SkeletonBox className="h-32 w-full rounded-2xl" />
        </Container>
      </section>
    );
  }

  return (
    <div>
      <section className="bg-[#F8F5E9] pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-[#DCE5D8]">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "My Profile", href: "/account" },
              { label: "My Orders" },
            ]}
            className="pb-4 border-b border-[#DCE5D8]"
          />

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <SectionEyebrow>Order History</SectionEyebrow>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#174D32]">
                My Orders
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button href="/shop" variant="primary" size="md">
                Explore Shop
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
              <Button href="/account" variant="outline" size="md">
                My Profile
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20 min-h-[48vh]">
        <Container>
          {ordersLoading ? (
            <div className="space-y-4">
              <SkeletonBox className="h-28 w-full rounded-2xl" />
              <SkeletonBox className="h-28 w-full rounded-2xl" />
            </div>
          ) : orders.length === 0 ? (
            <div className="border-t border-b border-[#DCE5D8] py-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-base text-[#4A5D52]">
                You haven&apos;t placed any orders yet.
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#174D32] underline decoration-[#397A50]/50 underline-offset-6 hover:decoration-[#174D32]"
              >
                Browse our formulations
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="border-t border-b border-[#DCE5D8] divide-y divide-[#DCE5D8]">
              {orders.map((order) => (
                <article key={order._id} className="py-6 sm:py-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="font-display text-xl font-semibold text-[#174D32]">
                        Order #{order.orderNumber || order._id.slice(-6)}
                      </span>
                      <span className="text-xs text-[#4A5D52]">
                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                      <span className="rounded-full bg-[#E9F1E5] px-3 py-1 text-[#174D32]">
                        {order.orderStatus?.replace(/_/g, " ")}
                      </span>
                      <span className="rounded-full border border-[#DCE5D8] px-3 py-1 text-[#4A5D52]">
                        {order.paymentMethod} &middot; {order.paymentStatus}
                      </span>
                    </div>
                  </div>

                  {order.items && order.items.length > 0 && (
                    <ul className="space-y-1.5 text-sm text-[#4A5D52]">
                      {order.items.map((item, idx) => (
                        <li key={idx} className="flex justify-between gap-4">
                          <span>
                            {item.name} &times; {item.quantity}
                          </span>
                          <span className="font-medium text-[#15241C]">
                            ₹
                            {Number(
                              item.total || item.price * item.quantity,
                            ).toLocaleString("en-IN")}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex items-baseline justify-between pt-2 text-sm font-semibold text-[#174D32]">
                    <span>Total Paid</span>
                    <span className="font-display text-lg">
                      ₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
