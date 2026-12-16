"use client";

import { useState } from "react";
import Link from "next/link";
import BookingForm from "@/components/BookingForm";
import AmenitiesDecor from "@/components/site/AmenitiesDecor";
import AmenityIcon from "@/components/site/AmenityIcon";
import { useWebContext } from "@/context-api/WebContext";

const tags = [
  ["suite", "couple"],
  ["couple"],
  ["family"],
  ["family"],
  ["couple", "family"],
];

export default function AccommodationContent() {
  const [filter, setFilter] = useState("all");
  const { setIsOpenPopUpForm } = useWebContext();
  // "Book this room" / "Check availability" open the enquiry popup (was: scroll to #book).
  const openBookForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsOpenPopUpForm(true);
  };
  const matches = (room: string[]) => filter === "all" || room.includes(filter);
  const shown = tags.filter(matches).length;
  const roomClass = (index: number) => {
    const visible = matches(tags[index]);
    const preceding = tags.slice(0, index).filter(matches).length;
    return `rm${visible && preceding % 2 ? " flip" : ""}${visible ? "" : " is-hidden"}`;
  };
  return (
    <main className="accommodation-page max_screen_width mx-auto bg-stone" id="top">
      <header className="hero ab-hero acc-hero">
        <img
          className="hero-img"
          src="/EGAMI/suite-a.webp"
          alt="Executive Suite luxurious bedroom view"
          style={{ objectPosition: "50% 50%" }}
        />
        <div className="hero-scrim" aria-hidden="true"></div>
        <div className="ab-hero-copy wrap">
          {/* <nav className="crumb" aria-label="Breadcrumb">
            <a href="/">{"Home"}</a>
            <span aria-hidden="true">{"/"}</span>
            <span>{"Rooms & suites"}</span>
          </nav> */}
          <h1 className="hero-title" style={{ textAlign: "center" }}>
            <span className="hero-big">{"Rooms & Suites"}</span>
            <span className="script" style={{ paddingLeft: "1.4em" }}>
              {"stay a little longer"}
            </span>
          </h1>
        </div>
      </header>
      <section className="panel" aria-labelledby="intro-title">
        <div
          className="wrap"
          style={{
            position: "relative",
            zIndex: 2,
            paddingBottom: "clamp(56px, 6vw, 88px)",
          }}
        >
          <div id="book" className="accommodation-booking">
            <BookingForm />
          </div>
          <div className="intro-head rv" style={{ marginTop: "24px" }}>
            <div className="orn" aria-hidden="true">
              <span></span>
              <svg width="14" height="18" viewBox="0 0 14 18" fill="none">
                <path
                  d="M7 1l6 8-6 8-6-8z"
                  stroke="currentColor"
                  strokeWidth="1.1"
                ></path>
              </svg>
              <span></span>
            </div>
            <h4 className="eyebrow">{"Accommodation"}</h4>
            <h2 className="title center" id="intro-title">
              {"Sixty-five rooms"}
              <span className="script">{"made to feel like home"}</span>
            </h2>
            <p className="lead">
              {
                "Stylish interiors, plush bedding and generous layouts, made for families, couples and friends travelling together."
              }
            </p>
            <p className="body center" style={{ maxWidth: "40em" }}>
              {
                "Wake up to garden, pool or hill views. Whether you are here for a weekend or a family wedding, it should feel like home from the first night."
              }
            </p>
          </div>
        </div>
      </section>
      <section
        className="sec"
        id="rooms"
        aria-labelledby="rooms-title"
        style={{ paddingTop: "clamp(40px, 4vw, 64px)" }}
      >
        <div className="wrap">
          <div className="gems-head rv" style={{ alignItems: "center" }}>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "22px" }}
            >
              <h4 className="eyebrow">{"Choose your room"}</h4>
              <h2 className="title" id="rooms-title">
                {"Five ways"}
                <span className="script">{"to stay"}</span>
              </h2>
            </div>
            <p className="body">
              {
                "From a suite with its own living room to interconnected rooms for the whole family."
              }
            </p>
          </div>
          <div className="flt-bar rv">
            <div className="flts" role="group" aria-label="Filter rooms">
              <button
                className={filter === "all" ? "flt is-on" : "flt"}
                type="button"
                aria-pressed={filter === "all"}
                onClick={() => setFilter("all")}
              >
                {"All rooms "}
                <b>{"5"}</b>
              </button>
              <button
                className={filter === "suite" ? "flt is-on" : "flt"}
                type="button"
                aria-pressed={filter === "suite"}
                onClick={() => setFilter("suite")}
              >
                {"Suites "}
                <b>{"1"}</b>
              </button>
              <button
                className={filter === "family" ? "flt is-on" : "flt"}
                type="button"
                aria-pressed={filter === "family"}
                onClick={() => setFilter("family")}
              >
                {"For families "}
                <b>{"3"}</b>
              </button>
              <button
                className={filter === "couple" ? "flt is-on" : "flt"}
                type="button"
                aria-pressed={filter === "couple"}
                onClick={() => setFilter("couple")}
              >
                {"For couples "}
                <b>{"3"}</b>
              </button>
            </div>
            <p className="flt-note" aria-live="polite">
              {"Showing "}
              {shown}
              {" of 5 room types"}
            </p>
          </div>
          <article className={roomClass(0)} aria-labelledby="rm0">
            <a
              className="rm-ph rv"
              href="/rooms-&-suites/executive-suite"
              tabIndex={-1}
              aria-hidden="true"
            >
              <img
                src="/EGAMI/suite-a.webp"
                alt="Executive Suite luxurious bedroom view"
                loading="lazy"
              />
              <span className="rm-badge">{"2 suites"}</span>
            </a>
            <div className="rm-txt rv">
              <h4 className="eyebrow">{"01 · Suite"}</h4>
              <h2 className="rm-name" id="rm0">
                {"Executive Suite"}
              </h2>
              <p className="rm-desc">
                {
                  "A separate living room, a white-marble bath and the widest view in the house."
                }
              </p>
              <dl className="rm-specs">
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 18v-7h18v7M3 14.5h18M5 11V7.5h6V11M13 11V7.5h6V11M3 18v2M21 18v2"></path>
                  </svg>
                  <dt>{"Beds"}</dt>
                  <dd>{"Master bedroom"}</dd>
                </div>
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="16" rx="1.5"></rect>
                    <path d="M3 17l5-5 4 4 3-3 6 5"></path>
                    <circle cx="16" cy="9" r="1.6"></circle>
                  </svg>
                  <dt>{"View"}</dt>
                  <dd>{"Panoramic view"}</dd>
                </div>
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 21h14M7 21V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5V21"></path>
                    <circle
                      cx="14.2"
                      cy="12"
                      r=".9"
                      fill="currentColor"
                    ></circle>
                  </svg>
                  <dt>{"Available"}</dt>
                  <dd>{"2 suites"}</dd>
                </div>
              </dl>
              <div className="rm-cta">
                <a className="btn btn-ink" href="#book" onClick={openBookForm}>
                  {"Book this room"}
                </a>
                <a className="link" href="/rooms-&-suites/executive-suite">
                  {"View room "}
                  <svg
                    width="18"
                    height="10"
                    viewBox="0 0 18 10"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 5h16M12 1l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    ></path>
                  </svg>
                </a>
              </div>
            </div>
          </article>
          <article className={roomClass(1)} aria-labelledby="rm1">
            <a
              className="rm-ph rv"
              href="/rooms-&-suites/premium-room"
              tabIndex={-1}
              aria-hidden="true"
            >
              <img
                src="/EGAMI/perimum-a.webp"
                alt="Premium Room contemporary king bedroom view"
                loading="lazy"
              />
              <span className="rm-badge">{"16 rooms"}</span>
            </a>
            <div className="rm-txt rv">
              <h4 className="eyebrow">{"02 · Room"}</h4>
              <h2 className="rm-name" id="rm1">
                {"Premium Room"}
              </h2>
              <p className="rm-desc">
                {
                  "A king bed, a sofa-cum-bed by the window and the hills beyond."
                }
              </p>
              <dl className="rm-specs">
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 18v-7h18v7M3 14.5h18M5 11V7.5h6V11M13 11V7.5h6V11M3 18v2M21 18v2"></path>
                  </svg>
                  <dt>{"Beds"}</dt>
                  <dd>{"King + sofa-cum-bed"}</dd>
                </div>
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="16" rx="1.5"></rect>
                    <path d="M3 17l5-5 4 4 3-3 6 5"></path>
                    <circle cx="16" cy="9" r="1.6"></circle>
                  </svg>
                  <dt>{"View"}</dt>
                  <dd>{"Nature view"}</dd>
                </div>
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 21h14M7 21V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5V21"></path>
                    <circle
                      cx="14.2"
                      cy="12"
                      r=".9"
                      fill="currentColor"
                    ></circle>
                  </svg>
                  <dt>{"Available"}</dt>
                  <dd>{"16 rooms"}</dd>
                </div>
              </dl>
              <div className="rm-cta">
                <a className="btn btn-ink" href="#book" onClick={openBookForm}>
                  {"Book this room"}
                </a>
                <a className="link" href="/rooms-&-suites/premium-room">
                  {"View room "}
                  <svg
                    width="18"
                    height="10"
                    viewBox="0 0 18 10"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 5h16M12 1l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    ></path>
                  </svg>
                </a>
              </div>
            </div>
          </article>
          <article className={roomClass(2)} aria-labelledby="rm2">
            <a
              className="rm-ph rv"
              href="/rooms-&-suites/executive-family-room"
              tabIndex={-1}
              aria-hidden="true"
            >
              <img
                src="/EGAMI/exe-family-a.webp"
                alt="Executive Family Room spacious living view"
                loading="lazy"
              />
              <span className="rm-badge">{"8 rooms"}</span>
            </a>
            <div className="rm-txt rv">
              <h4 className="eyebrow">{"03 · Family"}</h4>
              <h2 className="rm-name" id="rm2">
                {"Executive Family Room"}
              </h2>
              <p className="rm-desc">
                {"Room for the whole family, with a view of the pool."}
              </p>
              <dl className="rm-specs">
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 18v-7h18v7M3 14.5h18M5 11V7.5h6V11M13 11V7.5h6V11M3 18v2M21 18v2"></path>
                  </svg>
                  <dt>{"Beds"}</dt>
                  <dd>{"Twin beds"}</dd>
                </div>
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="16" rx="1.5"></rect>
                    <path d="M3 17l5-5 4 4 3-3 6 5"></path>
                    <circle cx="16" cy="9" r="1.6"></circle>
                  </svg>
                  <dt>{"View"}</dt>
                  <dd>{"Pool view"}</dd>
                </div>
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 21h14M7 21V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5V21"></path>
                    <circle
                      cx="14.2"
                      cy="12"
                      r=".9"
                      fill="currentColor"
                    ></circle>
                  </svg>
                  <dt>{"Available"}</dt>
                  <dd>{"8 rooms"}</dd>
                </div>
              </dl>
              <div className="rm-cta">
                <a className="btn btn-ink" href="#book" onClick={openBookForm}>
                  {"Book this room"}
                </a>
                <a className="link" href="/rooms-&-suites/executive-family-room">
                  {"View room "}
                  <svg
                    width="18"
                    height="10"
                    viewBox="0 0 18 10"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 5h16M12 1l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    ></path>
                  </svg>
                </a>
              </div>
            </div>
          </article>
          <article className={roomClass(3)} aria-labelledby="rm3">
            <a
              className="rm-ph rv"
              href="/rooms-&-suites/deluxe-interconnected-room"
              tabIndex={-1}
              aria-hidden="true"
            >
              <img
                src="/EGAMI/deluxe-interconnected-d.webp"
                alt="Deluxe Interconnected Room with two connected bedrooms"
                loading="lazy"
              />
              <span className="rm-badge">{"12 rooms"}</span>
            </a>
            <div className="rm-txt rv">
              <h4 className="eyebrow">{"04 · Family"}</h4>
              <h2 className="rm-name" id="rm3">
                {"Deluxe Interconnected Room"}
              </h2>
              <p className="rm-desc">
                {"Two rooms behind one door, for families travelling together."}
              </p>
              <dl className="rm-specs">
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 18v-7h18v7M3 14.5h18M5 11V7.5h6V11M13 11V7.5h6V11M3 18v2M21 18v2"></path>
                  </svg>
                  <dt>{"Beds"}</dt>
                  <dd>{"Two connected rooms"}</dd>
                </div>
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="16" rx="1.5"></rect>
                    <path d="M3 17l5-5 4 4 3-3 6 5"></path>
                    <circle cx="16" cy="9" r="1.6"></circle>
                  </svg>
                  <dt>{"View"}</dt>
                  <dd>{"Pool & garden view"}</dd>
                </div>
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 21h14M7 21V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5V21"></path>
                    <circle
                      cx="14.2"
                      cy="12"
                      r=".9"
                      fill="currentColor"
                    ></circle>
                  </svg>
                  <dt>{"Available"}</dt>
                  <dd>{"12 rooms"}</dd>
                </div>
              </dl>
              <div className="rm-cta">
                <a className="btn btn-ink" href="#book" onClick={openBookForm}>
                  {"Book this room"}
                </a>
                <a className="link" href="/rooms-&-suites/deluxe-interconnected-room">
                  {"View room "}
                  <svg
                    width="18"
                    height="10"
                    viewBox="0 0 18 10"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 5h16M12 1l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    ></path>
                  </svg>
                </a>
              </div>
            </div>
          </article>
          <article className={roomClass(4)} aria-labelledby="rm4">
            <a
              className="rm-ph rv"
              href="/rooms-&-suites/deluxe-room"
              tabIndex={-1}
              aria-hidden="true"
            >
              <img
                src="/EGAMI/deluxe-a.webp"
                alt="Deluxe Room with double bed, warm-lit curtains and a writing desk"
                loading="lazy"
              />
              <span className="rm-badge">{"25 rooms"}</span>
            </a>
            <div className="rm-txt rv">
              <h4 className="eyebrow">{"05 · Room"}</h4>
              <h2 className="rm-name" id="rm4">
                {"Deluxe Room"}
              </h2>
              <p className="rm-desc">
                {"Calm, warm-lit rooms looking out over the gardens."}
              </p>
              <dl className="rm-specs">
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 18v-7h18v7M3 14.5h18M5 11V7.5h6V11M13 11V7.5h6V11M3 18v2M21 18v2"></path>
                  </svg>
                  <dt>{"Beds"}</dt>
                  <dd>{"Twin or double bed"}</dd>
                </div>
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="16" rx="1.5"></rect>
                    <path d="M3 17l5-5 4 4 3-3 6 5"></path>
                    <circle cx="16" cy="9" r="1.6"></circle>
                  </svg>
                  <dt>{"View"}</dt>
                  <dd>{"Garden view"}</dd>
                </div>
                <div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 21h14M7 21V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5V21"></path>
                    <circle
                      cx="14.2"
                      cy="12"
                      r=".9"
                      fill="currentColor"
                    ></circle>
                  </svg>
                  <dt>{"Available"}</dt>
                  <dd>{"25 rooms"}</dd>
                </div>
              </dl>
              <div className="rm-cta">
                <a className="btn btn-ink" href="#book" onClick={openBookForm}>
                  {"Book this room"}
                </a>
                <a className="link" href="/rooms-&-suites/deluxe-room">
                  {"View room "}
                  <svg
                    width="18"
                    height="10"
                    viewBox="0 0 18 10"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 5h16M12 1l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    ></path>
                  </svg>
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>
      <section
        className="sec sand"
        id="dedicated-spaces"
        aria-labelledby="dedicated-spaces-title"
      >
        <div className="wrap">
          <div className="gems-head rv" style={{ alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              <h4 className="eyebrow">{"Also at Manratan"}</h4>
              <h2 className="title" id="dedicated-spaces-title">
                {"Dedicated spaces"}
                <span className="script">{"for rituals & getting ready"}</span>
              </h2>
            </div>
            <p className="body">
              {
                "Beyond our sixty-five guest bedrooms, thoughtful common rooms support bridal styling, morning prayers and family wedding traditions."
              }
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Parlour Room */}
            <article className="rounded-[22px] border border-[#221811]/12 bg-[#FBF7EF] p-6 sm:p-8 flex flex-col justify-between gap-7">
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-4">
                  <h5 className="eyebrow m-0">{"01 · Dressing & Vanity"}</h5>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#221811]/15 bg-[#F2EADD] text-[#7A5F3A]">
                    <AmenityIcon name="parlour" className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="font-display font-normal text-[clamp(28px,2.5vw,38px)] leading-[1.06] uppercase text-[#221811] m-0">
                  {"Parlour Room"}
                </h3>
                <p className="font-sans text-[15px] leading-[1.75] text-[#54473C] m-0">
                  {
                    "A private, brightly lit styling lounge created for brides, bridesmaids and celebratory mornings — featuring backlit vanity mirrors, comfortable seating and dedicated prep space."
                  }
                </p>
              </div>

              <div className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-[#221811]/14 py-4">
                  <div>
                    <span className="block font-sans font-semibold text-[9px] tracking-[0.2em] uppercase text-[#7A5F3A]">
                      {"Setup"}
                    </span>
                    <span className="font-display text-[15px] text-[#221811]">
                      {"Backlit mirrors"}
                    </span>
                  </div>
                  <div className="sm:border-l sm:border-[#221811]/14 sm:pl-4">
                    <span className="block font-sans font-semibold text-[9px] tracking-[0.2em] uppercase text-[#7A5F3A]">
                      {"Comfort"}
                    </span>
                    <span className="font-display text-[15px] text-[#221811]">
                      {"Private seating"}
                    </span>
                  </div>
                  <div className="sm:border-l sm:border-[#221811]/14 sm:pl-4">
                    <span className="block font-sans font-semibold text-[9px] tracking-[0.2em] uppercase text-[#7A5F3A]">
                      {"Ideal for"}
                    </span>
                    <span className="font-display text-[15px] text-[#221811]">
                      {"Weddings & events"}
                    </span>
                  </div>
                </div>

                <div className="rm-cta">
                  <Link className="link" href="/gallery/parlour-room">
                    {"View photos "}
                    <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
                      <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>

            {/* Pooja Room */}
            <article className="rounded-[22px] border border-[#221811]/12 bg-[#FBF7EF] p-6 sm:p-8 flex flex-col justify-between gap-7">
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-4">
                  <h5 className="eyebrow m-0">{"02 · Prayer & Quiet"}</h5>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#221811]/15 bg-[#F2EADD] text-[#7A5F3A]">
                    <AmenityIcon name="pooja" className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="font-display font-normal text-[clamp(28px,2.5vw,38px)] leading-[1.06] uppercase text-[#221811] m-0">
                  {"Pooja Room"}
                </h3>
                <p className="font-sans text-[15px] leading-[1.75] text-[#54473C] m-0">
                  {
                    "A serene, dedicated sanctuary within the resort for morning prayers, quiet meditation and auspicious family ceremonies during weddings and festive stays."
                  }
                </p>
              </div>

              <div className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-[#221811]/14 py-4">
                  <div>
                    <span className="block font-sans font-semibold text-[9px] tracking-[0.2em] uppercase text-[#7A5F3A]">
                      {"Setting"}
                    </span>
                    <span className="font-display text-[15px] text-[#221811]">
                      {"Calm & sacred"}
                    </span>
                  </div>
                  <div className="sm:border-l sm:border-[#221811]/14 sm:pl-4">
                    <span className="block font-sans font-semibold text-[9px] tracking-[0.2em] uppercase text-[#7A5F3A]">
                      {"Access"}
                    </span>
                    <span className="font-display text-[15px] text-[#221811]">
                      {"For all guests"}
                    </span>
                  </div>
                  <div className="sm:border-l sm:border-[#221811]/14 sm:pl-4">
                    <span className="block font-sans font-semibold text-[9px] tracking-[0.2em] uppercase text-[#7A5F3A]">
                      {"Ideal for"}
                    </span>
                    <span className="font-display text-[15px] text-[#221811]">
                      {"Daily prayers & rituals"}
                    </span>
                  </div>
                </div>

                <div className="rm-cta min-h-[44px]" aria-hidden="true" />
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="sec ink relative overflow-hidden" id="in-room" aria-labelledby="inroom-title">
        {/* Background Layer: Glued to outer corners of section with plenty of gap to cards */}
        <AmenitiesDecor />

        <div className="wrap relative z-10">
          <div
            className="center rv"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "22px",
            }}
          >
            <div className="orn" aria-hidden="true">
              <span></span>
              <svg width="14" height="18" viewBox="0 0 14 18" fill="none">
                <path
                  d="M7 1l6 8-6 8-6-8z"
                  stroke="currentColor"
                  strokeWidth="1.1"
                ></path>
              </svg>
              <span></span>
            </div>
            <p className="eyebrow">{"In every room"}</p>
            <h2 className="title center" id="inroom-title">
              {"The little"}
              <span className="script">{"things"}</span>
            </h2>
          </div>
          <ul className="amen-grid amen-8">
            <li className="amen rv">
              <div className="amen-box">
                <div className="amen-ico" aria-hidden="true">
                  <svg
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                  >
                    <path d="M32 6v52M9.5 19l45 26M9.5 45l45-26"></path>
                    <path d="M26 10l6 5 6-5M26 54l6-5 6 5M10 27l7.5-2.5L16 17M48 47l-1.5-7.5L54 37M10 37l7.5 2.5L16 47M48 17l-1.5 7.5L54 27"></path>
                  </svg>
                </div>
                <h3 className="amen-name">{"Air conditioning"}</h3>
              </div>
            </li>
            <li className="amen rv">
              <div className="amen-box">
                <div className="amen-ico" aria-hidden="true">
                  <svg
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                  >
                    <path d="M8 27a34 34 0 0 1 48 0"></path>
                    <path d="M15 34.5a24 24 0 0 1 34 0"></path>
                    <path d="M22.5 42a13.5 13.5 0 0 1 19 0"></path>
                    <circle
                      cx="32"
                      cy="49"
                      r="2.4"
                      fill="currentColor"
                    ></circle>
                  </svg>
                </div>
                <h3 className="amen-name">{"Free Wi-Fi"}</h3>
              </div>
            </li>
            <li className="amen rv">
              <div className="amen-box">
                <div className="amen-ico" aria-hidden="true">
                  <svg
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                  >
                    <path d="M12 28h34v10a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14z"></path>
                    <path d="M46 32h4a6 6 0 0 1 0 12h-5"></path>
                    <path d="M8 56h42"></path>
                    <path d="M22 20c0-4 4-4 4-8M30 20c0-4 4-4 4-8"></path>
                  </svg>
                </div>
                <h3 className="amen-name">{"Tea & coffee"}</h3>
              </div>
            </li>
            <li className="amen rv">
              <div className="amen-box">
                <div className="amen-ico" aria-hidden="true">
                  <svg
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                  >
                    <path d="M10 20v8M10 24h18a8 8 0 0 1 8 8v5"></path>
                    <path d="M26 37h20l-3 6H29z"></path>
                    <path d="M31 48v4M36 48v6M41 48v4M33 57v3M38 57v3"></path>
                    <path d="M45 16c-1.5-2-1.5-4 0-6M51 18c-1.5-2-1.5-4 0-6"></path>
                  </svg>
                </div>
                <h3 className="amen-name">{"24x7 Hot Water"}</h3>
              </div>
            </li>
            <li className="amen rv">
              <div className="amen-box">
                <div className="amen-ico" aria-hidden="true">
                  <svg
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                  >
                    <path d="M24 22h16v6l4 6v20a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V34l4-6z"></path>
                    <path d="M26 22v-6h12v6M32 16V9h8"></path>
                    <path d="M20 40h24"></path>
                    <circle cx="50" cy="16" r="3"></circle>
                    <circle cx="14" cy="24" r="2"></circle>
                  </svg>
                </div>
                <h3 className="amen-name">{"Premium bath amenities"}</h3>
              </div>
            </li>
            <li className="amen rv">
              <div className="amen-box">
                <div className="amen-ico" aria-hidden="true">
                  <svg
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                  >
                    <path d="M15 17h8v4h-8z"></path>
                    <path d="M13 25l2-4h8l2 4"></path>
                    <path d="M13 25v22a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V25"></path>
                    <path d="M11 49h16"></path>
                    <path d="M16 34h6"></path>
                    <path d="M39 15h6v12h-6z"></path>
                    <path d="M45 18h4M45 21h4M45 24h4"></path>
                    <path d="M42 27v7l-2 12v3a2 2 0 0 0 4 0v-3l-2-12v-7"></path>
                    <path d="M32 20v-4M30 18h4"></path>
                    <circle cx="51" cy="40" r="2.5"></circle>
                    <circle cx="31" cy="42" r="1.5"></circle>
                  </svg>
                </div>
                <h3 className="amen-name">{"Toiletries"}</h3>
              </div>
            </li>
            <li className="amen rv">
              <div className="amen-box">
                <div className="amen-ico" aria-hidden="true">
                  <svg
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                  >
                    <path d="M10 44a22 22 0 0 1 44 0"></path>
                    <path d="M6 44h52"></path>
                    <path d="M10 50h44"></path>
                    <path d="M32 22v-3"></path>
                    <circle cx="32" cy="16.5" r="2.5"></circle>
                    <path d="M19 36a14 14 0 0 1 8-8"></path>
                  </svg>
                </div>
                <h3 className="amen-name">{"Room service"}</h3>
              </div>
            </li>
            <li className="amen rv">
              <div className="amen-box">
                <div className="amen-ico" aria-hidden="true">
                  <svg
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                  >
                    <path d="M6 36h48"></path>
                    <path d="M9 36v18h42V36"></path>
                    <path d="M9 45h42"></path>
                    <path d="M22 36a8 8 0 0 1 16 0"></path>
                    <path d="M30 28v-2.5M27 25.5h6"></path>
                    <circle cx="50" cy="15" r="9"></circle>
                    <path d="M50 10v5.5l3.5 2"></path>
                  </svg>
                </div>
                <h3 className="amen-name">{"24-hour front desk"}</h3>
              </div>
            </li>
          </ul>
        </div>
      </section>
      <section className="sec" aria-labelledby="close-title">
        <div className="wrap">
          <div className="close-card rv">
            <img
              src="/accommodation-reference/1ff8fae4a595e88dc0e19896b4804a26.jpg"
              alt="A guest reading by a tall window that looks out over green countryside"
            />
            <div className="close-scrim" aria-hidden="true"></div>
            <div className="close-txt">
              <p className="eyebrow">{"Plan your stay"}</p>
              <h2 className="title" id="close-title">
                {"Your room"}
                <span className="script">{"is waiting"}</span>
              </h2>
              <p className="lead">
                {
                  "Tell us your dates and who is coming. Our reservations team will find the right room for you."
                }
              </p>
              <div className="close-actions" style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a className="btn btn-gold" href="#book" onClick={openBookForm}>
                  {"Check availability"}
                </a>
                <a className="btn btn-ghost" href="tel:+919171172205">
                  {"Call +91 91711 72205"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
