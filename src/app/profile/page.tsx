"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { ActionLink } from "@/components/shared/action-link";
import { Button } from "@/components/shared/button";
import { SectionHeader } from "@/components/shared/section-header";
import { useAuth } from "@/context/auth-context";
import { useOrders } from "@/context/orders-context";

export default function ProfilePage() {
  const router = useRouter();
  const { orders } = useOrders();
  const { currentBuyer, logout, updateBuyerProfile, addBuyerAddress } = useAuth();
  const [name, setName] = useState(currentBuyer?.name ?? "");
  const [phone, setPhone] = useState(currentBuyer?.phone ?? "");
  const [addressLabel, setAddressLabel] = useState("");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState("");

  useEffect(() => {
    setName(currentBuyer?.name ?? "");
    setPhone(currentBuyer?.phone ?? "");
  }, [currentBuyer]);

  return (
    <div className="container-shell space-y-8 py-8 sm:py-10">
      <SectionHeader
        eyebrow="Profile"
        title="Your AgroPlus account"
        description="Manage your shopper identity, saved addresses, and quick access to order history."
      />

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="card-surface space-y-5 p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-2xl font-semibold text-white">
              {currentBuyer?.name.charAt(0) ?? "B"}
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-slate-950">{currentBuyer?.name}</h2>
              <p className="text-slate-600">{currentBuyer?.membership}</p>
            </div>
          </div>
          <div className="space-y-3 rounded-[28px] border border-slate-200 bg-slate-50/80 p-5 text-sm text-slate-700">
            <p>Name: {currentBuyer?.name}</p>
            <p>Email: {currentBuyer?.email}</p>
            <p>Phone: {currentBuyer?.phone}</p>
            <p>Preferred delivery window: 7 AM - 10 AM</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ActionLink href="/orders">View order history</ActionLink>
            <Button
              variant="secondary"
              onClick={async () => {
                await logout();
                router.replace("/login");
              }}
            >
              Switch account
            </Button>
            <Button
              variant="ghost"
              onClick={async () => {
                await logout();
                router.replace("/login");
              }}
            >
              Logout
            </Button>
          </div>
        </section>

        <div className="space-y-6">
          <section className="card-surface space-y-5 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">
                  Saved addresses
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-950">Delivery destinations</h2>
              </div>
              <Button
                variant="secondary"
                onClick={async () => {
                  if (!addressLabel || !line1 || !city || !state || !pinCode) {
                    return;
                  }

                  await addBuyerAddress({
                    label: addressLabel,
                    line1,
                    city,
                    state,
                    pinCode
                  });
                  setAddressLabel("");
                  setLine1("");
                  setCity("");
                  setState("");
                  setPinCode("");
                }}
              >
                Add address
              </Button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-300" placeholder="Full name" value={name} onChange={(event) => setName(event.target.value)} />
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-300" placeholder="Phone" value={phone} onChange={(event) => setPhone(event.target.value)} />
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-300" placeholder="Address label" value={addressLabel} onChange={(event) => setAddressLabel(event.target.value)} />
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-300" placeholder="PIN code" value={pinCode} onChange={(event) => setPinCode(event.target.value)} />
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-300 md:col-span-2" placeholder="Flat, house no., building" value={line1} onChange={(event) => setLine1(event.target.value)} />
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-300" placeholder="City" value={city} onChange={(event) => setCity(event.target.value)} />
              <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-300" placeholder="State" value={state} onChange={(event) => setState(event.target.value)} />
            </div>
            <Button variant="secondary" onClick={async () => updateBuyerProfile({ name, phone })}>
              Save profile
            </Button>
            <div className="grid gap-4 md:grid-cols-2">
              {(currentBuyer?.addresses ?? []).map((address) => (
                <article key={address.id} className="rounded-[28px] border border-slate-200 bg-slate-50/80 p-5">
                  <p className="text-lg font-semibold text-slate-950">{address.label}</p>
                  <p className="mt-2 text-sm text-slate-600">{address.line1}</p>
                  <p className="text-sm text-slate-600">
                    {address.city}, {address.state} - {address.pinCode}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="card-surface space-y-5 p-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">Recent activity</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">Latest orders</h2>
            </div>
            <div className="space-y-3">
              {orders.slice(0, 3).map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-4"
                >
                  <div>
                    <p className="font-medium text-slate-900">{order.id}</p>
                    <p className="text-sm text-slate-500">{order.status}</p>
                  </div>
                  <Link href="/orders" className="text-sm font-semibold text-brand-700">
                    View
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
