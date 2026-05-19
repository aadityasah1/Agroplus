"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/shared/button";
import { useAuth } from "@/context/auth-context";
import { UserRole } from "@/lib/types";

type BuyerRegisterState = {
  email: string;
  password: string;
  name: string;
  phone: string;
};

type FarmerRegisterState = {
  email: string;
  password: string;
  name: string;
  phone: string;
  address: string;
  farmLocation: string;
  farmName: string;
};

const initialBuyerRegisterState: BuyerRegisterState = {
  email: "",
  password: "",
  name: "",
  phone: ""
};

const initialFarmerRegisterState: FarmerRegisterState = {
  email: "",
  password: "",
  name: "",
  phone: "",
  address: "",
  farmLocation: "",
  farmName: ""
};

const InputField = ({
  placeholder,
  type = "text",
  value,
  onChange
}: {
  placeholder: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
}) => (
  <input
    className="input-premium"
    placeholder={placeholder}
    type={type}
    value={value}
    onChange={(e) => onChange(e.target.value)}
  />
);

export default function LoginPage() {
  const router = useRouter();
  const { login, registerBuyer, registerFarmer, isAuthBusy } = useAuth();
  const [role, setRole] = useState<UserRole>("buyer");
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [buyerForm, setBuyerForm] = useState<BuyerRegisterState>(initialBuyerRegisterState);
  const [farmerForm, setFarmerForm] = useState<FarmerRegisterState>(initialFarmerRegisterState);
  const [error, setError] = useState("");

  const routeAfterAuth = (nextRole: UserRole) => {
    router.replace(nextRole === "farmer" ? "/farmer/dashboard" : "/");
  };

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-brand-950 via-brand-900 to-slate-950">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute -right-20 bottom-20 h-80 w-80 rounded-full bg-brand-400/15 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <div className="min-h-screen px-4 py-10 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_460px] lg:items-center">
          {/* Left panel — Brand info */}
          <section className="space-y-8">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 text-xl font-black text-white shadow-glow">
                A+
              </div>
              <div>
                <p className="text-2xl font-black text-white">AgroPlus</p>
                <p className="text-sm text-brand-300">Fresh from Indian farms</p>
              </div>
            </div>

            {/* Hero text */}
            <div className="space-y-4">
              <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
                India&apos;s freshest
                <br />
                <span className="gradient-text bg-gradient-to-r from-brand-300 to-emerald-300">
                  farm marketplace
                </span>
              </h1>
              <p className="max-w-lg text-lg leading-relaxed text-brand-200">
                Sign in as a buyer to discover fresh produce from verified Indian farms, or as a
                farmer to list your harvest and reach thousands of customers.
              </p>
            </div>

            {/* Role cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div
                className="cursor-pointer rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all duration-200 hover:border-white/20 hover:bg-white/10"
                onClick={() => { setRole("buyer"); setMode("login"); setError(""); }}
              >
                <span className="text-3xl">🛒</span>
                <p className="mt-3 font-bold text-white">Buyer Account</p>
                <p className="mt-1.5 text-sm text-brand-300">
                  Browse, add to cart, and track your orders from trusted farms.
                </p>
              </div>
              <div
                className="cursor-pointer rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all duration-200 hover:border-white/20 hover:bg-white/10"
                onClick={() => { setRole("farmer"); setMode("register"); setError(""); }}
              >
                <span className="text-3xl">🌾</span>
                <p className="mt-3 font-bold text-white">Farmer Account</p>
                <p className="mt-1.5 text-sm text-brand-300">
                  List products, manage inventory, and fulfill orders.
                </p>
              </div>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3">
              {["🔒 Secure", "🌿 Verified farms", "⚡ Fast delivery"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-brand-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          {/* Right panel — Auth form */}
          <section className="rounded-3xl border border-white/15 bg-white/95 p-7 shadow-2xl backdrop-blur-xl sm:p-8">
            {/* Role tabs */}
            <div className="flex rounded-2xl border border-slate-200 bg-slate-100 p-1">
              {(["buyer", "farmer"] as UserRole[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => { setRole(tab); setError(""); }}
                  className={`flex-1 rounded-xl py-2.5 text-sm font-bold transition-all duration-200 capitalize ${
                    role === tab
                      ? "bg-white text-brand-700 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {tab === "buyer" ? "🛒 Buyer" : "🌾 Farmer"}
                </button>
              ))}
            </div>

            {/* Mode tabs */}
            <div className="mt-4 flex gap-2">
              {(["login", "register"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => { setMode(tab); setError(""); }}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                    mode === tab
                      ? "bg-slate-900 text-white"
                      : "text-slate-500 hover:text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {tab === "login" ? "Sign in" : `Register ${role === "buyer" ? "Buyer" : "Farmer"}`}
                </button>
              ))}
            </div>

            {/* Form fields */}
            {mode === "login" ? (
              <div className="mt-6 space-y-4">
                <InputField
                  placeholder="Email address"
                  type="email"
                  value={email}
                  onChange={setEmail}
                />
                <InputField
                  placeholder="Password"
                  type="password"
                  value={password}
                  onChange={setPassword}
                />

                {error && (
                  <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                    ⚠️ {error}
                  </div>
                )}

                <Button
                  fullWidth
                  className="h-12 text-base"
                  disabled={isAuthBusy || !email || !password}
                  onClick={async () => {
                    const result = await login(email, password, role);
                    if (!result.success) { setError(result.message); return; }
                    setError("");
                    routeAfterAuth(result.role);
                  }}
                >
                  {isAuthBusy ? "Signing in…" : `Continue as ${role}`}
                </Button>
              </div>
            ) : role === "buyer" ? (
              <div className="mt-6 grid gap-3">
                <InputField placeholder="Full name" value={buyerForm.name} onChange={(v) => setBuyerForm((c) => ({ ...c, name: v }))} />
                <InputField placeholder="Email address" type="email" value={buyerForm.email} onChange={(v) => setBuyerForm((c) => ({ ...c, email: v }))} />
                <InputField placeholder="Password (min. 6 characters)" type="password" value={buyerForm.password} onChange={(v) => setBuyerForm((c) => ({ ...c, password: v }))} />
                <InputField placeholder="Phone number" value={buyerForm.phone} onChange={(v) => setBuyerForm((c) => ({ ...c, phone: v }))} />
                {error && (
                  <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                    ⚠️ {error}
                  </div>
                )}
                <Button
                  fullWidth
                  className="h-12 text-base"
                  disabled={isAuthBusy || !buyerForm.name || !buyerForm.email || !buyerForm.password}
                  onClick={async () => {
                    const result = await registerBuyer(buyerForm);
                    if (!result.success) { setError(result.message); return; }
                    setError("");
                    setBuyerForm(initialBuyerRegisterState);
                    routeAfterAuth(result.role);
                  }}
                >
                  {isAuthBusy ? "Creating account…" : "Create buyer account"}
                </Button>
              </div>
            ) : (
              <div className="mt-6 grid gap-3">
                <InputField placeholder="Your name" value={farmerForm.name} onChange={(v) => setFarmerForm((c) => ({ ...c, name: v }))} />
                <InputField placeholder="Email address" type="email" value={farmerForm.email} onChange={(v) => setFarmerForm((c) => ({ ...c, email: v }))} />
                <InputField placeholder="Password (min. 6 characters)" type="password" value={farmerForm.password} onChange={(v) => setFarmerForm((c) => ({ ...c, password: v }))} />
                <InputField placeholder="Phone number" value={farmerForm.phone} onChange={(v) => setFarmerForm((c) => ({ ...c, phone: v }))} />
                <InputField placeholder="Farm name" value={farmerForm.farmName} onChange={(v) => setFarmerForm((c) => ({ ...c, farmName: v }))} />
                <InputField placeholder="Farm location (e.g. Nashik, Maharashtra)" value={farmerForm.farmLocation} onChange={(v) => setFarmerForm((c) => ({ ...c, farmLocation: v }))} />
                <textarea
                  className="input-premium min-h-20 resize-none"
                  placeholder="Full address"
                  value={farmerForm.address}
                  onChange={(e) => setFarmerForm((c) => ({ ...c, address: e.target.value }))}
                />
                {error && (
                  <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                    ⚠️ {error}
                  </div>
                )}
                <Button
                  fullWidth
                  className="h-12 text-base"
                  disabled={isAuthBusy || !farmerForm.name || !farmerForm.email || !farmerForm.password || !farmerForm.farmName}
                  onClick={async () => {
                    const result = await registerFarmer(farmerForm);
                    if (!result.success) { setError(result.message); return; }
                    setError("");
                    setFarmerForm(initialFarmerRegisterState);
                    routeAfterAuth(result.role);
                  }}
                >
                  {isAuthBusy ? "Creating account…" : "Create farmer account"}
                </Button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
