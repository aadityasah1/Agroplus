"use client";

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/shared/button";
import { EmptyState } from "@/components/shared/empty-state";
import { SectionHeader } from "@/components/shared/section-header";
import { useAuth } from "@/context/auth-context";
import { useCart } from "@/context/cart-context";
import { useOrders } from "@/context/orders-context";
import { useProducts } from "@/context/products-context";
import { Product } from "@/lib/types";
import { deliveryCharge, formatCurrency } from "@/lib/utils";

const paymentModes = ["UPI", "Cash on Delivery", "Card"] as const;

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { products } = useProducts();
  const { currentBuyer, addBuyerAddress } = useAuth();
  const [paymentMode, setPaymentMode] = useState<(typeof paymentModes)[number]>("UPI");
  const [submitted, setSubmitted] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);
  const [fullName, setFullName] = useState(currentBuyer?.name ?? "");
  const [mobileNumber, setMobileNumber] = useState(currentBuyer?.phone ?? "");
  const [line1, setLine1] = useState(currentBuyer?.addresses[0]?.line1 ?? "");
  const [city, setCity] = useState(currentBuyer?.addresses[0]?.city ?? "");
  const [state, setState] = useState(currentBuyer?.addresses[0]?.state ?? "");
  const [pinCode, setPinCode] = useState(currentBuyer?.addresses[0]?.pinCode ?? "");
  const [landmark, setLandmark] = useState("Near HSR Club");

  useEffect(() => {
    setFullName(currentBuyer?.name ?? "");
    setMobileNumber(currentBuyer?.phone ?? "");
    setLine1(currentBuyer?.addresses[0]?.line1 ?? "");
    setCity(currentBuyer?.addresses[0]?.city ?? "");
    setState(currentBuyer?.addresses[0]?.state ?? "");
    setPinCode(currentBuyer?.addresses[0]?.pinCode ?? "");
  }, [currentBuyer]);

  const charges = deliveryCharge(subtotal);
  const total = subtotal + charges;

  const summaryItems = useMemo(
    () =>
      items
        .map((item) => {
          const product = products.find((entry) => entry.id === item.productId);
          return product ? { product, quantity: item.quantity } : null;
        })
        .filter(Boolean) as Array<{ product: Product; quantity: number }>,
    [items, products]
  );

  if (summaryItems.length === 0 && !submitted) {
    return (
      <div className="container-shell py-8 sm:py-10">
        <EmptyState
          title="No items ready for checkout"
          description="Add products to your basket before entering delivery details."
          actionLabel="Go to shop"
          href="/shop"
        />
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="container-shell py-8 sm:py-10">
        <EmptyState
          title="Order placed successfully"
          description={`Your ${paymentMode} order ${placedOrderId ?? ""} is confirmed. We will keep the freshest items reserved for delivery.`}
          actionLabel="View orders"
          href="/orders"
        />
      </div>
    );
  }

  return (
    <div className="container-shell space-y-8 py-8 sm:py-10">
      <SectionHeader
        eyebrow="Checkout"
        title="Delivery details and payment"
        description="Enter your India-specific address details, choose a payment method, and review your order."
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-6">
          <section className="card-surface space-y-5 p-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">Address</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">Shipping address</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-300" placeholder="Full name" value={fullName} onChange={(event) => setFullName(event.target.value)} />
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-300" placeholder="Mobile number" value={mobileNumber} onChange={(event) => setMobileNumber(event.target.value)} />
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-300 md:col-span-2" placeholder="Flat, house no., building" value={line1} onChange={(event) => setLine1(event.target.value)} />
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-300" placeholder="City" value={city} onChange={(event) => setCity(event.target.value)} />
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-300" placeholder="State" value={state} onChange={(event) => setState(event.target.value)} />
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-300" placeholder="PIN code" value={pinCode} onChange={(event) => setPinCode(event.target.value)} />
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-300" placeholder="Landmark" value={landmark} onChange={(event) => setLandmark(event.target.value)} />
            </div>
          </section>

          <section className="card-surface space-y-5 p-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">Payment</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">Choose a payment option</h2>
            </div>
            <div className="grid gap-3">
              {paymentModes.map((mode) => (
                <label
                  key={mode}
                  className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 px-4 py-4 transition hover:border-brand-200 hover:bg-brand-50"
                >
                  <span className="font-medium text-slate-800">{mode}</span>
                  <input
                    type="radio"
                    value={mode}
                    checked={paymentMode === mode}
                    onChange={() => setPaymentMode(mode)}
                    className="accent-brand-600"
                  />
                </label>
              ))}
            </div>
          </section>

          <Button
            className="h-14 text-base"
            onClick={async () => {
              const createdOrders = await addOrder({
                items: items.map((item) => ({
                  productId: item.productId,
                  quantity: item.quantity
                })),
                total,
                addressLabel: `${landmark || "Address"} - ${city}`,
                customerName: fullName,
                deliveryAddress: {
                  line1,
                  city,
                  state,
                  pinCode
                },
                paymentMode
              });
              await addBuyerAddress({
                label: landmark || "Home",
                line1,
                city,
                state,
                pinCode
              });
              setPlacedOrderId(createdOrders.map((order) => order.id).join(", "));
              setSubmitted(true);
              await clearCart();
            }}
          >
            Place order
          </Button>
        </div>

        <aside className="card-surface sticky top-28 h-fit space-y-6 p-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">Order summary</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">Ready to dispatch</h2>
          </div>

          <div className="space-y-3">
            {summaryItems.map(({ product, quantity }) => (
              <div key={product.id} className="flex items-center justify-between gap-4 text-sm">
                <div>
                  <p className="font-medium text-slate-900">{product.name}</p>
                  <p className="text-slate-500">Qty {quantity}</p>
                </div>
                <span className="font-semibold text-slate-900">
                  {formatCurrency(product.price * quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-3 border-t border-slate-200 pt-4 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <span>Contact</span>
              <span className="font-semibold text-slate-900">{mobileNumber}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Delivery</span>
              <span className="font-semibold text-slate-900">
                {charges === 0 ? "Free" : formatCurrency(charges)}
              </span>
            </div>
            <div className="flex items-center justify-between text-base">
              <span className="font-semibold text-slate-950">Total</span>
              <span className="font-semibold text-slate-950">{formatCurrency(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
