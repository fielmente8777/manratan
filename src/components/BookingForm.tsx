"use client";

import { forwardRef, useEffect, useId, useRef, useState, type ButtonHTMLAttributes } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { IoIosArrowDown } from "react-icons/io";
import axios from "axios";
import { useWebContext, type BookingPrefill } from "@/context-api/WebContext";
import { contact } from "@/utils/constent";
import { formatShort, nightsBetween, startOfToday, toLocalISODate } from "@/utils/dates";

export interface BookingFormProps {
  variant?: "hero" | "room";
  gridView?: boolean;
  className?: string;
  onSearch?: (data: { checkin: string; checkout: string; adults: number; children: number }) => void;
}

type TriggerProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  fieldLabel: string;
  shown: string;
  emptyText: string;
  hint?: string;
};

const DateTrigger = forwardRef<HTMLButtonElement, TriggerProps>(function DateTrigger(
  { fieldLabel, shown, emptyText, hint, onClick, id, className, onKeyDown, onFocus, onBlur, disabled },
  ref,
) {
  return (
    <button
      ref={ref}
      id={id}
      type="button"
      onClick={onClick}
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
      disabled={disabled}
      aria-haspopup="dialog"
      className={`mr-bf-field w-full text-left ${className ?? ""}`}
    >
      <span className="mr-bf-label">
        {fieldLabel}
        {hint && <span className="mr-bf-hint ml-2 normal-case tracking-normal">{hint}</span>}
      </span>
      <span className={`mr-bf-value ${shown ? "" : "text-white/60"}`}>{shown || emptyText}</span>
    </button>
  );
});

type RoomTriggerProps = {
  checkIn: Date | null;
  checkOut: Date | null;
  onClick?: () => void;
  id?: string;
  onKeyDown?: React.KeyboardEventHandler<HTMLButtonElement>;
  onFocus?: React.FocusEventHandler<HTMLButtonElement>;
  onBlur?: React.FocusEventHandler<HTMLButtonElement>;
  disabled?: boolean;
};

const RoomDateTrigger = forwardRef<HTMLButtonElement, RoomTriggerProps>(function RoomDateTrigger(
  { checkIn, checkOut, onClick, id, onKeyDown, onFocus, onBlur, disabled },
  ref,
) {
  return (
    <button
      ref={ref}
      id={id}
      type="button"
      onClick={onClick}
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
      disabled={disabled}
      aria-haspopup="dialog"
      className="w-full text-left bg-transparent p-0 border-0 outline-none cursor-pointer"
    >
      <div className="grid grid-cols-2 gap-5">
        <div className="border-b border-[#221811]/25 pb-2">
          <span className="block text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#7a5f3a]">
            CHECK-IN
          </span>
          <span className={`block mt-1.5 text-[16px] font-normal ${checkIn ? "text-[#221811]" : "text-[#54473c]/75"}`}>
            {checkIn ? formatShort(checkIn) : "Add date"}
          </span>
        </div>
        <div className="border-b border-[#221811]/25 pb-2">
          <span className="block text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#7a5f3a]">
            CHECK-OUT
          </span>
          <span className={`block mt-1.5 text-[16px] font-normal ${checkOut ? "text-[#221811]" : "text-[#54473c]/75"}`}>
            {checkOut ? formatShort(checkOut) : "Add date"}
          </span>
        </div>
      </div>
    </button>
  );
});

export default function BookingForm({ variant = "hero", gridView = false, className = "", onSearch }: BookingFormProps) {
  const { openEnquiry } = useWebContext();
  const [name, setName] = useState("");
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [guestOpen, setGuestOpen] = useState(false);
  const [error, setError] = useState("");
  const [narrow, setNarrow] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const guestRef = useRef<HTMLDivElement>(null);
  const ids = useId();

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!guestOpen) return;
    const close = (e: MouseEvent | TouchEvent) => {
      if (guestRef.current && !guestRef.current.contains(e.target as Node)) setGuestOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setGuestOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("touchstart", close);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("touchstart", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [guestOpen]);

  const today = startOfToday();
  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0;

  const pickRange = (dates: [Date | null, Date | null]) => {
    setError("");
    setCheckIn(dates[0]);
    setCheckOut(dates[1]);
  };

  const guestLabel = `${adults} ${adults === 1 ? "Adult" : "Adults"}${children ? `, ${children} ${children === 1 ? "Child" : "Children"}` : ""}`;

  // Hero bar: sends the lead straight from here (name, dates, guests), then the thank-you page.
  const sendLead = async (data: BookingPrefill) => {
    setIsSubmitting(true);
    try {
      const { data: res } = await axios.post("https://nexon.eazotel.com/eazotel/addcontacts", {
        Domain: contact.formDomain,
        Name: name.trim(),
        email: "",
        Contact: "",
        check_in: data.checkIn,
        check_out: data.checkOut,
        Description: [`Check-in: ${data.checkIn}`, `Check-out: ${data.checkOut}`, `Guests: ${guestLabel}`].join("\n"),
        created_from: "webform",
        source_url: window.location.href,
        hId: contact.formHid,
      });
      if (res.Status) {
        window.location.assign("/thank-you/");
      } else {
        alert(res.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (variant !== "room" && !name.trim()) return setError("Enter your name.");
    if (!checkIn) return setError("Choose a check-in date.");
    if (!checkOut) return setError("Choose a check-out date.");
    if (checkOut <= checkIn) return setError("Check-out must be after check-in.");
    const data: BookingPrefill = { checkIn: toLocalISODate(checkIn), checkOut: toLocalISODate(checkOut), adults, children };
    if (onSearch) {
      onSearch({ checkin: data.checkIn, checkout: data.checkOut, adults, children });
      return;
    }
    // Backup of the old behaviour (hero opened the popup form too):
    // openEnquiry(data);
    // Room bar: normal inline form first, then the popup enquiry form (as before).
    if (variant === "room") return openEnquiry(data);
    sendLead(data);
  };

  const picker = {
    portalId: "mr-datepicker-portal",
    dateFormat: "EEE, d MMM",
    withPortal: narrow,
    popperPlacement: "top-start" as const,
    popperClassName: "!z-[80]",
    calendarClassName: "mr-calendar",
    monthsShown: 1,
    showPopperArrow: false,
  };

  const guestPopup = guestOpen && (
            <div
              id={`${ids}-guests`}
              className={`absolute bottom-full left-0 z-[80] mb-2 w-full border border-white/20 bg-[#1c130d]/95 p-4 text-white shadow-2xl backdrop-blur-lg ${variant === "room" ? "" : "lg:min-w-[280px] lg:p-5"}`}
            >
              <Counter label="Adults" sub="13 years and over" value={adults} min={1} max={12} onChange={setAdults} />
              <div className="my-4 h-px bg-white/10" />
              <Counter label="Children" sub="Up to 12 years" value={children} min={0} max={8} onChange={setChildren} />
              <button type="button" onClick={() => setGuestOpen(false)} className="t-label mt-5 w-full border border-white/30 py-2.5 text-white hover:bg-white hover:text-ink">
                Done
              </button>
            </div>
          );

  if (variant === "room") {
    return (
      <form onSubmit={submit} noValidate className={`room-booking ${className}`} aria-label="Check availability">
        <div className="room-booking-dates">
          <DatePicker
            {...picker}
            id={`${ids}-dates`}
            selectsRange
            startDate={checkIn}
            endDate={checkOut}
            onChange={pickRange}
            minDate={today}
            allowSameDay={false}
            customInput={<RoomDateTrigger checkIn={checkIn} checkOut={checkOut} />}
          />
        </div>
        <div ref={guestRef} className="room-booking-guests relative min-w-0">
          <button
            type="button"
            className="w-full text-left bg-transparent p-0 border-0 outline-none cursor-pointer"
            onClick={() => setGuestOpen((value) => !value)}
            aria-expanded={guestOpen}
            aria-controls={`${ids}-guests`}
          >
            <div className="border-b border-[#221811]/25 pb-2">
              <span className="block text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#7a5f3a]">
                GUESTS
              </span>
              <div className="flex items-center justify-between mt-1.5 text-[16px] font-normal text-[#221811]">
                <span>{guestLabel}</span>
                <IoIosArrowDown aria-hidden="true" className={`h-3.5 w-3.5 text-[#221811]/75 transition-transform ${guestOpen ? "rotate-180" : ""}`} />
              </div>
            </div>
          </button>
          {guestPopup}
        </div>
        <button type="submit" disabled={isSubmitting} className="room-booking-submit">Check availability</button>
        <p aria-live="polite" className={error ? "room-booking-error" : "sr-only"}>{error}</p>
      </form>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={`min-w-0 w-full ${className}`} aria-label="Check availability">
      <div
        className={`mr-booking-bar grid border border-white/25 bg-black/25 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md ${
          gridView ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_minmax(0,1fr)_auto]"
        }`}
      >
        {/* Name */}
        <div className={`min-w-0 border-b border-white/20 ${gridView ? "" : "lg:border-b-0 lg:border-r"}`}>
          <label htmlFor={`${ids}-name`} className="mr-bf-field flex flex-col">
            <span className="mr-bf-label">Name</span>
            <input
              id={`${ids}-name`}
              type="text"
              name="heroName"
              placeholder="Your name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mr-bf-value w-full bg-transparent text-white outline-none placeholder:text-white/60"
            />
          </label>
        </div>

        {/* Combined Check-in & Check-out — single range field */}
        <div className={`min-w-0 border-b border-white/20 ${gridView ? "" : "lg:border-b-0 lg:border-r"}`}>
          <DatePicker
            {...picker}
            selectsRange
            startDate={checkIn}
            endDate={checkOut}
            onChange={pickRange}
            minDate={today}
            allowSameDay={false}
            id={`${ids}-dates`}
            customInput={
              <DateTrigger
                fieldLabel="Check-in & out"
                shown={
                  checkIn && checkOut
                    ? `${formatShort(checkIn)} – ${formatShort(checkOut)}`
                    : checkIn
                    ? formatShort(checkIn)
                    : ""
                }
                emptyText="Add dates"
                hint={nights ? `${nights} ${nights === 1 ? "night" : "nights"}` : undefined}
              />
            }
          />
        </div>

        {/* Guests */}
        <div ref={guestRef} className={`relative min-w-0 border-b border-white/20 ${gridView ? "" : "lg:border-b-0 lg:border-r"}`}>
          <button
            type="button"
            onClick={() => setGuestOpen((v) => !v)}
            aria-expanded={guestOpen}
            aria-controls={`${ids}-guests`}
            className="mr-bf-field w-full text-left"
          >
            <div className="flex items-center justify-between gap-3">
              <span>
                <span className="mr-bf-label">Guests</span>
                <span className="mr-bf-value">{guestLabel}</span>
              </span>
              <IoIosArrowDown aria-hidden="true" className={`h-3 w-3 shrink-0 text-white/80 transition-transform ${guestOpen ? "rotate-180" : ""}`} />
            </div>
          </button>
          {guestPopup}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="t-label flex min-h-13 items-center justify-center bg-stone px-5 py-4 text-ink transition-colors duration-300 hover:bg-white lg:px-7"
        >
          Check availability
        </button>
      </div>

      <p aria-live="polite" className={`mt-2 min-h-5 text-[0.8rem] text-[#ffd9c7] ${error ? "" : "sr-only"}`}>
        {error}
      </p>
    </form>
  );
}

function Counter({
  label, sub, value, min, max, onChange,
}: {
  label: string; sub: string; value: number; min: number; max: number; onChange: (v: number) => void;
}) {
  return (
    <div className="mr-guest-counter flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-[11px] text-white/55">{sub}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Fewer ${label.toLowerCase()}`}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 hover:bg-white/10 disabled:opacity-35"
        >−</button>
        <span className="w-5 text-center text-sm tabular-nums" aria-live="polite">{value}</span>
        <button
          type="button"
          aria-label={`More ${label.toLowerCase()}`}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 hover:bg-white/10 disabled:opacity-35"
        >+</button>
      </div>
    </div>
  );
}
