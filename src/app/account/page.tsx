"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Api } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SkeletonBox } from "@/components/ui/Skeleton";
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

export default function AccountPage() {
  const router = useRouter();
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/login?next=/account");
    }
  }, [loading, isAuthenticated, router]);

  useEffect(() => {
    if (!isAuthenticated) return;
    let active = true;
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

  if (loading || !isAuthenticated || !user) {
    return (
      <section className="bg-[#F8F5E9] py-12 sm:py-16">
        <Container className="space-y-8">
          <div className="mx-auto max-w-3xl rounded-3xl border border-[#DCE5D8] bg-white p-6 sm:p-10 space-y-5">
            <SkeletonBox className="h-8 w-56" />
            <SkeletonBox className="h-5 w-full" />
            <SkeletonBox className="h-5 w-4/5" />
            <SkeletonBox className="h-5 w-2/3" />
          </div>
          <div className="mx-auto max-w-3xl rounded-3xl border border-[#DCE5D8] bg-white p-6 sm:p-10 space-y-4">
            <SkeletonBox className="h-7 w-40" />
            <SkeletonBox className="h-24 w-full rounded-2xl" />
            <SkeletonBox className="h-24 w-full rounded-2xl" />
          </div>
        </Container>
      </section>
    );
  }

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  return (
    <section className="bg-[#F8F5E9] py-12 sm:py-16">
      <Container className="space-y-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#DCE5D8] bg-white p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#DCE5D8] pb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#397A50]">
                My Account
              </p>
              <h1 className="mt-1 font-display text-3xl font-semibold text-[#174D32]">
                Welcome, {user.fullName}
              </h1>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              Sign Out
            </Button>
          </div>

          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-[#DCE5D8]/70 pb-3">
              <dt className="text-[#4A5D52]">Full Name</dt>
              <dd className="font-medium text-[#15241C]">{user.fullName}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-[#DCE5D8]/70 pb-3">
              <dt className="text-[#4A5D52]">Email Address</dt>
              <dd className="font-medium text-[#15241C]">{user.email}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-[#DCE5D8]/70 pb-3">
              <dt className="text-[#4A5D52]">Mobile Number</dt>
              <dd className="font-medium text-[#15241C]">{user.phone || "Not provided"}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-[#4A5D52]">Account Role</dt>
              <dd className="font-semibold uppercase text-[#174D32]">{user.role}</dd>
            </div>
          </dl>
        </div>

        {/* My Orders */}
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#DCE5D8] bg-white p-6 sm:p-10 shadow-sm space-y-5">
          <div className="flex items-center justify-between gap-4 border-b border-[#DCE5D8] pb-4">
            <h2 className="font-display text-2xl font-semibold text-[#174D32]">
              My Orders
            </h2>
            <Button href="/shop" variant="outline" size="sm">
              Explore Shop
            </Button>
          </div>

          {ordersLoading ? (
            <div className="space-y-3">
              <SkeletonBox className="h-24 w-full rounded-2xl" />
              <SkeletonBox className="h-24 w-full rounded-2xl" />
            </div>
          ) : orders.length === 0 ? (
            <p className="text-sm text-[#4A5D52]">
              You haven&apos;t placed any orders yet.
            </p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="rounded-2xl border border-[#DCE5D8] bg-[#F8F5E9]/40 p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <div>
                      <span className="font-semibold text-[#174D32]">
                        Order #{order.orderNumber || order._id.slice(-6)}
                      </span>
                      <span className="ml-2 text-xs text-[#4A5D52]">
                        {new Date(order.createdAt).toLocaleDateString("en-IN")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase">
                      <span className="rounded-full bg-[#E9F1E5] px-2.5 py-0.5 text-[#174D32]">
                        {order.orderStatus?.replace(/_/g, " ")}
                      </span>
                      <span className="rounded-full border border-[#DCE5D8] bg-white px-2.5 py-0.5 text-[#4A5D52]">
                        {order.paymentMethod} · {order.paymentStatus}
                      </span>
                    </div>
                  </div>

                  {order.items && order.items.length > 0 && (
                    <ul className="space-y-1 text-xs text-[#4A5D52] border-t border-[#DCE5D8]/70 pt-2">
                      {order.items.map((item, idx) => (
                        <li key={idx} className="flex justify-between">
                          <span>
                            {item.name} × {item.quantity}
                          </span>
                          <span className="font-medium text-[#15241C]">
                            ₹{Number(item.total || item.price * item.quantity).toLocaleString("en-IN")}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex justify-between border-t border-[#DCE5D8]/70 pt-2 text-sm font-semibold text-[#174D32]">
                    <span>Total</span>
                    <span>₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
