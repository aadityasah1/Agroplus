"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "@/components/shared/button";
import { useAuth } from "@/context/auth-context";

export default function FarmerProfilePage() {
  const router = useRouter();
  const { currentFarmer, logout, updateFarmerProfile } = useAuth();
  const [name, setName] = useState(currentFarmer?.name ?? "");
  const [phone, setPhone] = useState(currentFarmer?.phone ?? "");
  const [address, setAddress] = useState(currentFarmer?.address ?? "");
  const [farmLocation, setFarmLocation] = useState(currentFarmer?.farmLocation ?? "");
  const [farmName, setFarmName] = useState(currentFarmer?.farmName ?? "");

  useEffect(() => {
    setName(currentFarmer?.name ?? "");
    setPhone(currentFarmer?.phone ?? "");
    setAddress(currentFarmer?.address ?? "");
    setFarmLocation(currentFarmer?.farmLocation ?? "");
    setFarmName(currentFarmer?.farmName ?? "");
  }, [currentFarmer]);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.7fr_1.3fr]">
      <section className="card-surface space-y-5 p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 text-2xl font-semibold text-white">
            {currentFarmer?.name.charAt(0) ?? "F"}
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-slate-950">{currentFarmer?.name}</h2>
            <p className="text-slate-500">AgroPlus Seller since {currentFarmer?.memberSince}</p>
          </div>
        </div>
        <div className="rounded-[28px] border border-slate-200 bg-slate-50/80 p-5 text-sm text-slate-600">
          <p>{currentFarmer?.farmType}</p>
        </div>
        <div className="flex flex-wrap gap-3">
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

      <section className="card-surface space-y-5 p-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">Profile</p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950">Farmer details</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-300" placeholder="Farmer name" value={name} onChange={(event) => setName(event.target.value)} />
          <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-300" placeholder="Phone number" value={phone} onChange={(event) => setPhone(event.target.value)} />
          <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-300" placeholder="Farm location" value={farmLocation} onChange={(event) => setFarmLocation(event.target.value)} />
          <input className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-300" placeholder="Farm name" value={farmName} onChange={(event) => setFarmName(event.target.value)} />
          <textarea className="min-h-28 rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-300 md:col-span-2" placeholder="Address" value={address} onChange={(event) => setAddress(event.target.value)} />
        </div>
        <Button
          onClick={async () =>
            await updateFarmerProfile({
              name,
              phone,
              address,
              farmLocation,
              farmName
            })
          }
        >
          Save profile
        </Button>
      </section>
    </div>
  );
}
