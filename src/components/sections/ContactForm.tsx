"use client";
import { useState } from "react";
import { contact } from "@config/contact";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

type Kind = "idle" | "error" | "demo" | "sending" | "ok" | "fail";

const rules: Record<string, (v: string) => string> = {
  name: (v) => (v.trim() ? "" : "Please enter your full name."),
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
      ? ""
      : "Please enter a valid email address, like name@example.com.",
  phone: (v) =>
    v.replace(/\D/g, "").length >= 10
      ? ""
      : "Please enter a phone number with at least 10 digits.",
  service: (v) => (v ? "" : "Please choose a service."),
  message: (v) =>
    v.trim().length >= 10
      ? ""
      : "Please tell us a little more (at least 10 characters).",
};

const inputCls =
  "w-full min-h-12 rounded-brand border-[1.5px] border-ink/30 bg-white px-3.5 py-2.5 text-ink transition-colors placeholder:text-ink/40 hover:border-ink/50 focus:border-navy focus:outline-3 focus:outline-brand-soft aria-invalid:border-[#b3261e]";

const statusCls: Record<Kind, string> = {
  idle: "hidden",
  sending: "text-ink/70",
  ok: "text-[#1b6b3a]",
  error: "text-[#b3261e]",
  fail: "text-[#b3261e]",
  demo: "rounded-brand bg-[#fff3e8] px-4 py-3 text-[#7a3207]",
};

function Field({
  id,
  label,
  required = true,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-5">
      <label htmlFor={id} className="mb-1.5 block text-[.9rem] font-semibold">
        {label}
        {required && (
          <span aria-hidden="true" className="text-accent-dark">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-err`}
          role="alert"
          className="mb-0 mt-1.5 text-sm text-[#b3261e]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({
  services,
  defaultService,
}: {
  services: { slug: string; title: string }[];
  defaultService?: string;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ kind: Kind; text: string }>({
    kind: "idle",
    text: "",
  });

  const check = (n: string, v: string) => {
    const msg = rules[n]?.(v) ?? "";
    setErrors((e) => ({ ...e, [n]: msg }));
    return !msg;
  };

  const bind = (n: string) => ({
    id: n,
    name: n,
    className: inputCls,
    "aria-invalid": !!errors[n],
    "aria-describedby": `${n}-err`,
    onBlur: (e: React.FocusEvent<HTMLElement>) => {
      check(n, (e.target as HTMLInputElement).value);
    },
    onChange: (e: React.ChangeEvent<HTMLElement>) => {
      if (errors[n]) check(n, (e.target as HTMLInputElement).value);
    },
  });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const bad = Object.keys(rules).filter(
      (n) => !check(n, String(data.get(n) ?? "")),
    );
    if (bad.length) {
      (form.elements.namedItem(bad[0]) as HTMLElement | null)?.focus();
      setStatus({
        kind: "error",
        text: `Please fix ${bad.length} field${bad.length > 1 ? "s" : ""} and try again.`,
      });
      return;
    }
    if (!contact.formEndpoint) {
      setStatus({
        kind: "demo",
        text: "Thanks. Your entries look valid, but this is a demonstration form, so nothing was sent.",
      });
      return;
    }
    setStatus({ kind: "sending", text: "Sending..." });
    try {
      const r = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!r.ok) throw new Error("request failed");
      setStatus({ kind: "ok", text: "Thank you, your request was sent." });
      form.reset();
    } catch {
      setStatus({
        kind: "fail",
        text: "Sorry, something went wrong. Please call us instead.",
      });
    }
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-busy={status.kind === "sending"}
      className="mt-6"
    >
      <div className="grid gap-x-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <input type="text" autoComplete="name" required {...bind("name")} />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input
            type="email"
            autoComplete="email"
            required
            {...bind("email")}
          />
        </Field>
      </div>
      <div className="grid gap-x-5 sm:grid-cols-2">
        <Field id="phone" label="Phone" error={errors.phone}>
          <input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            {...bind("phone")}
          />
        </Field>
        <Field id="service" label="Service required" error={errors.service}>
          <select
            required
            defaultValue={
              services.some((s) => s.slug === defaultService)
                ? defaultService
                : ""
            }
            {...bind("service")}
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="other">Something else</option>
          </select>
        </Field>
      </div>
      <Field id="date" label="Preferred date" required={false}>
        <input id="date" name="date" type="date" className={inputCls} />
      </Field>
      <Field id="message" label="Message" error={errors.message}>
        <textarea
          rows={5}
          required
          minLength={10}
          placeholder="What's happening, and when did it start?"
          {...bind("message")}
          className={`${inputCls} min-h-32 resize-y`}
        />
      </Field>
      <button
        type="submit"
        disabled={status.kind === "sending"}
        className={buttonClass(
          "primary",
          "md",
          "cursor-pointer disabled:pointer-events-none disabled:opacity-60",
        )}
      >
        {status.kind === "sending"
          ? "Sending..."
          : contact.ctaLabels.requestService}
        <Icon
          name="arrow"
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1"
        />
      </button>
      <p
        role="status"
        aria-live="polite"
        className={`mt-4 font-semibold ${statusCls[status.kind]}`}
      >
        {status.text}
      </p>
    </form>
  );
}
