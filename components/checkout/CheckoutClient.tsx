"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CreditCard, Lock, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useCart } from "@/lib/store/cart";
import { formatPrice, cn } from "@/lib/utils";
import { useMounted } from "@/hooks/useMounted";

type FormState = {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postal: string;
  country: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
};

const empty: FormState = {
  email: "",
  firstName: "",
  lastName: "",
  address: "",
  city: "",
  postal: "",
  country: "United States",
  cardName: "",
  cardNumber: "",
  expiry: "",
  cvc: "",
};

export function CheckoutClient() {
  const mounted = useMounted();
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const subtotal = useCart((s) =>
    s.items.reduce((a, b) => a + b.price * b.quantity, 0)
  );
  const shipping = subtotal > 16900 ? 0 : 999;
  const total = subtotal + shipping;

  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  function update<K extends keyof FormState>(k: K, v: FormState[K]) {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  }

  function validate() {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.email.includes("@")) e.email = "Valid email required";
    if (!form.firstName) e.firstName = "Required";
    if (!form.lastName) e.lastName = "Required";
    if (!form.address) e.address = "Required";
    if (!form.city) e.city = "Required";
    if (!form.postal) e.postal = "Required";
    if (form.cardNumber.replace(/\s/g, "").length < 13)
      e.cardNumber = "Enter a valid card number";
    if (!/^\d{2}\/\d{2}$/.test(form.expiry)) e.expiry = "MM/YY";
    if (form.cvc.length < 3) e.cvc = "CVC required";
    if (!form.cardName) e.cardName = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      clear();
    }, 1600);
  }

  if (success) {
    return (
      <div className="pt-20 pb-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-2xl rounded-[32px] border border-ink-100 bg-sand-100/50 p-8 text-center sm:p-14"
          >
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ink-900 text-sand-50">
              <Check size={28} />
            </div>
            <h1 className="mt-8 font-display text-[clamp(2rem,6vw,3rem)] leading-[1.02] tracking-tightest">
              Thank you.
            </h1>
            <p className="mt-4 text-ink-600">
              Your order is confirmed. We&apos;ve sent a receipt to your email.
              Your pieces are being prepared in the studio.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button href="/shop">Continue shopping</Button>
              <Button href="/" variant="ghost">
                Return home
              </Button>
            </div>
          </motion.div>
        </Container>
      </div>
    );
  }

  if (mounted && items.length === 0) {
    return (
      <div className="pt-20 pb-24">
        <Container>
          <div className="mx-auto max-w-xl rounded-[32px] border border-dashed border-ink-200 p-8 text-center sm:p-14">
            <p className="font-display text-3xl">Your bag is empty.</p>
            <p className="mt-3 text-sm text-ink-500">
              Add a piece before proceeding to checkout.
            </p>
            <Button href="/shop" className="mt-8">
              Go to shop
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="pt-10 pb-24">
      <Container>
        <SectionLabel>Checkout</SectionLabel>
        <h1 className="mt-6 font-display text-[clamp(2.25rem,10vw,4rem)] leading-[0.98] tracking-tightest md:text-[6rem]">
          Secure checkout.
        </h1>

        <form
          onSubmit={handleSubmit}
          className="mt-12 grid gap-12 md:grid-cols-12 md:gap-16 lg:mt-16"
        >
          <div className="order-2 space-y-10 md:order-1 md:col-span-7 md:space-y-12">
            {/* Contact */}
            <Section title="01 · Contact">
              <Field
                label="Email"
                value={form.email}
                onChange={(v) => update("email", v)}
                error={errors.email}
                placeholder="you@domain.com"
                type="email"
                full
              />
            </Section>

            {/* Shipping */}
            <Section title="02 · Shipping">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  label="First name"
                  value={form.firstName}
                  onChange={(v) => update("firstName", v)}
                  error={errors.firstName}
                />
                <Field
                  label="Last name"
                  value={form.lastName}
                  onChange={(v) => update("lastName", v)}
                  error={errors.lastName}
                />
                <Field
                  label="Address"
                  value={form.address}
                  onChange={(v) => update("address", v)}
                  error={errors.address}
                  full
                />
                <Field
                  label="City"
                  value={form.city}
                  onChange={(v) => update("city", v)}
                  error={errors.city}
                />
                <Field
                  label="Postal code"
                  value={form.postal}
                  onChange={(v) => update("postal", v)}
                  error={errors.postal}
                />
                <Field
                  label="Country"
                  value={form.country}
                  onChange={(v) => update("country", v)}
                  full
                />
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <ShippingOption
                  title="Standard"
                  detail="Delivered in 4–6 business days"
                  price={shipping === 0 ? "Complimentary" : formatPrice(shipping)}
                  selected
                />
                <ShippingOption
                  title="Express"
                  detail="Delivered in 1–2 business days"
                  price={formatPrice(1999)}
                />
              </div>
            </Section>

            {/* Payment */}
            <Section title="03 · Payment">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest-2 text-ink-500">
                <Lock size={12} /> Encrypted and secure — mock payment
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  label="Name on card"
                  value={form.cardName}
                  onChange={(v) => update("cardName", v)}
                  error={errors.cardName}
                  full
                />
                <Field
                  label="Card number"
                  value={form.cardNumber}
                  onChange={(v) => {
                    const n = v.replace(/[^\d]/g, "").slice(0, 16);
                    const groups = n.match(/.{1,4}/g) ?? [];
                    update("cardNumber", groups.join(" "));
                  }}
                  error={errors.cardNumber}
                  placeholder="0000 0000 0000 0000"
                  full
                  trailing={<CreditCard size={16} className="text-ink-400" />}
                />
                <Field
                  label="Expiry"
                  value={form.expiry}
                  onChange={(v) => {
                    const n = v.replace(/[^\d]/g, "").slice(0, 4);
                    const out =
                      n.length > 2 ? `${n.slice(0, 2)}/${n.slice(2)}` : n;
                    update("expiry", out);
                  }}
                  error={errors.expiry}
                  placeholder="MM/YY"
                />
                <Field
                  label="CVC"
                  value={form.cvc}
                  onChange={(v) =>
                    update("cvc", v.replace(/[^\d]/g, "").slice(0, 4))
                  }
                  error={errors.cvc}
                  placeholder="123"
                />
              </div>
            </Section>

            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? "Processing…" : `Pay ${formatPrice(total)}`}
            </Button>

            <p className="flex items-center justify-center gap-2 text-[11px] uppercase tracking-widest-2 text-ink-500">
              <ShieldCheck size={12} /> Your information is safe & encrypted
            </p>
          </div>

          {/* Order summary */}
          <aside className="order-1 md:order-2 md:col-span-5">
            <div className="rounded-[32px] border border-ink-100 bg-sand-100/50 p-6 backdrop-blur-md sm:p-8 md:sticky md:top-28 lg:top-32">
              <p className="text-[11px] uppercase tracking-widest-2 text-ink-500">
                Your order
              </p>
              <ul className="mt-6 space-y-5">
                {items.map((it) => (
                  <li key={`${it.productId}-${it.color}-${it.size}`} className="flex gap-4">
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-ink-100">
                      <Image src={it.image} alt={it.name} fill sizes="64px" className="object-cover" />
                      <span className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full bg-ink-900 px-1 text-[10px] text-sand-50">
                        {it.quantity}
                      </span>
                    </div>
                    <div className="flex flex-1 items-start justify-between">
                      <div>
                        <p className="font-display text-sm">{it.name}</p>
                        <p className="mt-1 text-[10px] uppercase tracking-widest text-ink-400">
                          {[it.color, it.size].filter(Boolean).join(" · ")}
                        </p>
                      </div>
                      <span className="text-sm">
                        {formatPrice(it.price * it.quantity)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-3 border-t border-ink-100 pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-ink-500">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-ink-500">Shipping</span>
                  <span>{shipping === 0 ? "Complimentary" : formatPrice(shipping)}</span>
                </div>
              </div>

              <div className="flex items-baseline justify-between border-t border-ink-100 pt-5 mt-5">
                <span className="text-[11px] uppercase tracking-widest-2 text-ink-500">
                  Total
                </span>
                <span className="font-display text-3xl">
                  {formatPrice(total)}
                </span>
              </div>

              <Link
                href="/cart"
                className="mt-6 block text-center text-[11px] uppercase tracking-widest-2 text-ink-500 hover:text-ink-900"
              >
                Edit bag
              </Link>
            </div>
          </aside>
        </form>
      </Container>

      <AnimatePresence>
        {submitting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] grid place-items-center bg-ink-900/30 backdrop-blur-md"
          >
            <div className="flex flex-col items-center gap-4 text-sand-50">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-sand-50/30 border-t-sand-50" />
              <p className="text-[11px] uppercase tracking-widest-2">
                Confirming your order
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <p className="text-[11px] uppercase tracking-widest-2 text-ink-500">
        {title}
      </p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
  full,
  trailing,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  full?: boolean;
  trailing?: React.ReactNode;
}) {
  return (
    <label className={cn("block", full && "col-span-full")}>
      <span className="text-[11px] uppercase tracking-widest-2 text-ink-500">
        {label}
      </span>
      <div
        className={cn(
          "mt-2 flex items-center border-b bg-transparent pb-2 transition-colors",
          error ? "border-red-400" : "border-ink-200 focus-within:border-ink-900"
        )}
      >
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          type={type}
          className="flex-1 bg-transparent py-2 text-base text-ink-900 placeholder:text-ink-300 focus:outline-none"
        />
        {trailing}
      </div>
      {error && (
        <span className="mt-1 block text-[10px] uppercase tracking-widest text-red-500">
          {error}
        </span>
      )}
    </label>
  );
}

function ShippingOption({
  title,
  detail,
  price,
  selected,
}: {
  title: string;
  detail: string;
  price: string;
  selected?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-2xl border p-4 transition-colors",
        selected
          ? "border-ink-900 bg-sand-100"
          : "border-ink-200 hover:border-ink-400"
      )}
    >
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="mt-0.5 text-xs text-ink-500">{detail}</p>
      </div>
      <p className="text-sm">{price}</p>
    </div>
  );
}
