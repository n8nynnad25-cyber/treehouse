"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { restaurant } from "@/data/restaurant";
import type { Dictionary, Locale } from "@/i18n";
import { checkHours, cn, maputoNow } from "@/lib/utils";
import { reservationMessage, whatsappLink, type Reservation } from "@/lib/whatsapp";
import { buttonClass } from "./ButtonLink";

type T = Dictionary["reservations"];
type Field = keyof Reservation;
type Errors = Partial<Record<Field, string>>;

const empty: Reservation = { name: "", phone: "", email: "", date: "", time: "", guests: "2", requests: "" };
const order: Field[] = ["name", "phone", "email", "date", "time", "guests", "requests"];

function validate(v: Reservation, e: T["errors"]): Errors {
  const errors: Errors = {};
  const now = maputoNow();
  const guests = Number(v.guests);

  if (v.name.length < 2) errors.name = e.name;
  if (!/^[+\d\s().-]+$/.test(v.phone) || !/^\d{8,15}$/.test(v.phone.replace(/\D/g, ""))) errors.phone = e.phone;
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) errors.email = e.email;

  if (!v.date) errors.date = e.date;
  else if (v.date < now.date) errors.date = e.datePast;

  if (!v.time) errors.time = e.time;
  else if (v.date === now.date && v.time <= now.time) errors.time = e.timePast;

  if (!errors.date && !errors.time) {
    const check = checkHours(v.date, v.time, restaurant.openingHours);
    if (check === "closed") errors.date = e.closed;
    if (check === "outside") errors.time = e.outside;
  }

  if (!Number.isInteger(guests) || guests < 1 || guests > 200) errors.guests = e.guests;
  return errors;
}

export function ReservationForm({ lang, t }: { lang: Locale; t: T }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const success = useRef<HTMLHeadingElement>(null);

  // Set in the browser: the page itself may have been built on an earlier day.
  useEffect(() => {
    form.current?.querySelector("#date")?.setAttribute("min", maputoNow().date);
  }, [message]);

  useEffect(() => {
    if (message) success.current?.focus();
  }, [message]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const clean = Object.fromEntries(order.map((key) => [key, values[key].trim()])) as Reservation;
    const found = validate(clean, t.errors);
    setErrors(found);
    const first = order.find((key) => found[key]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    const text = reservationMessage(clean, t, lang);
    setMessage(text);
    const opened = window.open(whatsappLink(text), "_blank");
    if (opened) opened.opener = null;
    else window.location.assign(whatsappLink(text));
  };

  if (message) {
    return (
      <div>
        <h2 ref={success} tabIndex={-1} className="text-heading text-forest outline-none">{t.success.title}</h2>
        <p className="mt-5 max-w-[56ch]">{t.success.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={buttonClass("forest")}>
            <MessageCircle aria-hidden size={20} />
            {t.success.again}
          </a>
          <button type="button" onClick={() => setMessage(null)} className={buttonClass("outline", "text-forest hover:border-forest hover:bg-forest hover:text-soft")}>
            {t.success.edit}
          </button>
        </div>
        <h3 className="mt-12 text-2xl">{t.success.preview}</h3>
        <p className="mt-4 whitespace-pre-line break-words bg-beige p-6">{message.replaceAll("*", "")}</p>
      </div>
    );
  }

  const bind = (name: Field) => ({
    id: name,
    name,
    value: values[name],
    onChange: (event: { target: { value: string } }) => {
      setValues({ ...values, [name]: event.target.value });
      if (errors[name]) setErrors({ ...errors, [name]: undefined });
    },
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: cn(
      "mt-2 block min-h-13 w-full border bg-soft px-4 py-3 text-charcoal transition-colors focus:border-forest focus:outline-2 focus:-outline-offset-1 focus:outline-forest",
      errors[name] ? "border-clay" : "border-charcoal/50",
    ),
  });

  const field = (name: Field, control: ReactNode, optional = false, className?: string) => (
    <div className={className}>
      <label htmlFor={name} className="font-semibold">
        {t.fields[name]}
        {optional && <span className="font-normal opacity-75"> ({t.optional})</span>}
      </label>
      {control}
      {errors[name] && <p id={`${name}-error`} className="mt-2 text-sm font-semibold text-clay">{errors[name]}</p>}
    </div>
  );

  return (
    <form ref={form} onSubmit={submit} noValidate>
      <h2 className="text-heading text-forest">{t.formTitle}</h2>
      <p role="alert" className="mt-4 font-semibold text-clay empty:hidden">
        {Object.values(errors).some(Boolean) ? t.errors.summary : ""}
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-6">
        {field("name", <input {...bind("name")} type="text" autoComplete="name" required />, false, "sm:col-span-6")}
        {field("phone", <input {...bind("phone")} type="tel" autoComplete="tel" placeholder="+258" required />, false, "sm:col-span-3")}
        {field("email", <input {...bind("email")} type="email" autoComplete="email" />, true, "sm:col-span-3")}
        {field("date", <input {...bind("date")} type="date" required />, false, "sm:col-span-2")}
        {field("time", <input {...bind("time")} type="time" step={900} required />, false, "sm:col-span-2")}
        {field("guests", <input {...bind("guests")} type="number" inputMode="numeric" min={1} max={200} required />, false, "sm:col-span-2")}
        {field("requests", <textarea {...bind("requests")} rows={4} maxLength={500} placeholder={t.requestsHint} />, true, "sm:col-span-6")}
      </div>
      <p className="mt-8 border-t border-forest/25 pt-6">{t.notice}</p>
      <button type="submit" className={buttonClass("forest", "mt-6 w-full sm:w-auto")}>
        <MessageCircle aria-hidden size={20} />
        {t.submit}
      </button>
    </form>
  );
}
