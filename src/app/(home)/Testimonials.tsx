"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { SectionWithContainer } from "@/components/sectionComponants";
import { PendantLampsDecor } from "@/components/site/AmenitiesDecor";
import { Title } from "@/components/site/ui";
import "swiper/css";

export type Testimonial = {
  id: number;
  name: string;
  location: string;
  tripType: string;
  rating: number;
  date: string;
  source: "Google Reviews" | "MakeMyTrip" | "Booking.com" | "Goibibo" | "Justdial";
  review: string;
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    location: "Indore, MP",
    tripType: "Family Road Trip",
    rating: 5,
    date: "October 2026",
    source: "Google Reviews",
    review:
      "Stayed here during a family road trip to Narsinghgarh. The rooms are spotless, modern, and very comfortable with great air conditioning. Swadika restaurant serves delicious pure veg food, and the staff was extremely courteous. Highly recommend!",
  },
  {
    id: 2,
    name: "Pooja & Amit Verma",
    location: "Bhopal, MP",
    tripType: "Destination Wedding",
    rating: 5,
    date: "November 2026",
    source: "MakeMyTrip",
    review:
      "We hosted our cousin's destination wedding here, and it was pure magic! The Red Coral lawn is vast and beautifully landscaped, and the Blue Sapphire banquet hall is lavishly decorated. Truly the finest celebration venue in the region.",
  },
  {
    id: 3,
    name: "Dr. Vikram Singh",
    location: "Jaipur, Rajasthan",
    tripType: "Leisure Getaway",
    rating: 5,
    date: "September 2026",
    source: "Booking.com",
    review:
      "An oasis of calm right on NH-46 Biaora Road. Beautiful swimming pool with sparkling clean water, excellent room service, and peaceful green surroundings. It genuinely feels like the Mini Kashmir of Malwa. Will definitely visit again.",
  },
  {
    id: 4,
    name: "Neha Kulkarni",
    location: "Pune, Maharashtra",
    tripType: "Family Stay",
    rating: 5,
    date: "August 2026",
    source: "Google Reviews",
    review:
      "Booked the Deluxe Interconnected room for our family of four. The setup was spacious, beds were super comfy, and the morning views over the gardens were breathtaking. Great value for money and very safe for kids.",
  },
  {
    id: 5,
    name: "Sunil Jain",
    location: "Ujjain, MP",
    tripType: "Weekend Retreat",
    rating: 5,
    date: "November 2026",
    source: "Justdial",
    review:
      "Exceptional hospitality! The management attended to all our requirements with a warm smile. The food quality at Swadika is top notch, especially the regional Malwa delicacies and breakfast spread. Wonderful resort experience!",
  },
  {
    id: 6,
    name: "Meenakshi Patel",
    location: "Ahmedabad, Gujarat",
    tripType: "Anniversary Stay",
    rating: 5,
    date: "October 2026",
    source: "MakeMyTrip",
    review:
      "Celebrated our wedding anniversary at Manratan Resort. The candlelit dinner arrangement by the pool and quiet ambiance made it truly memorable. A luxurious gem in Narsinghgarh that exceeded our expectations.",
  },
  {
    id: 7,
    name: "Harshvardhan Rathore",
    location: "Gwalior, MP",
    tripType: "Road Trip Stopover",
    rating: 5,
    date: "November 2026",
    source: "Google Reviews",
    review:
      "Best luxury resort on the Bhopal-Jaipur highway corridor. Secure parking, 24-hour reception, prompt check-in, and peaceful sound-insulated rooms. The pool area is pristine and refreshing after a long highway drive.",
  },
  {
    id: 8,
    name: "Ananya & Kunal Saxena",
    location: "New Delhi",
    tripType: "Heritage Staycation",
    rating: 5,
    date: "September 2026",
    source: "Goibibo",
    review:
      "Quiet, regal, and surrounded by nature. We explored Narsinghgarh Fort and Chidikho Lake nearby, and returning to the comfortable luxury of Manratan felt like coming home. The pure veg breakfast buffet was outstanding.",
  },
  {
    id: 9,
    name: "Rajesh Maheshwari",
    location: "Kota, Rajasthan",
    tripType: "Business & Leisure",
    rating: 5,
    date: "October 2026",
    source: "MakeMyTrip",
    review:
      "Clean modern architecture, fast Wi-Fi, and well-appointed rooms. The conference hall was well-equipped and the food served during lunch was fresh and flavorful. Great management and attentive, courteous staff.",
  },
  {
    id: 10,
    name: "Simranjit Kaur",
    location: "Chandigarh",
    tripType: "Group Celebration",
    rating: 5,
    date: "November 2026",
    source: "Booking.com",
    review:
      "Everything from the grand entrance to the lush lawns reflects elegance. Swimming pool is impeccably maintained, rooms are sparkling clean, and the staff treats every guest like royalty. Easily a 5-star experience in Malwa.",
  },
];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-1 text-[#D4AF37]" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 fill-current"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const slider = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <SectionWithContainer
      sectionId="testimonials"
      sectionClassName="scroll-mt-24 bg-[#1E1712] py-16 sm:py-20 md:py-28 relative overflow-hidden"
      sectionProps={{ "aria-labelledby": "testimonials-title" }}
    >
      {/* Subtle background ambient glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brass/10 blur-[120px] rounded-full"
        aria-hidden="true"
      />

      {/* Top-Right Corner: Hanging Pendant Lamps */}
      <PendantLampsDecor />

      {/* Bottom-Left Corner: Guest with Luggage */}
      <div
        className="pointer-events-none absolute bottom-0 left-4 hidden w-[100px] lg:block xl:left-8 xl:w-[120px] 2xl:left-12 2xl:w-[140px]"
        aria-hidden="true"
      >
        <Image
          src="/moor-final/testimonials-traveler.webp"
          alt="Line drawing of a guest arriving with luggage"
          width={388}
          height={674}
          unoptimized
          className="h-auto w-full opacity-[0.18] select-none"
        />
      </div>

      {/* Top Header */}
      <div className="relative z-10 text-center max-w-6xl mx-auto mb-10 sm:mb-14 px-4">
        <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-brass-light mb-3">
          Verified Guest Reviews
        </p>
        <div id="testimonials-title">
          <Title
            main="Stories from the stay"
            script="Moments cherished at Manratan"
            align="center"
            tone="light"
            className="flex flex-col gap-2 sm:[&>h2]:whitespace-nowrap [&>.t-script]:mt-0 [&>.t-script>span]:translate-x-0"
          />
        </div>
      </div>

      {/* Testimonials Slider */}
      <div className="relative z-10 w-full">
        <Swiper
          modules={[Autoplay, A11y]}
          onSwiper={(instance) => {
            slider.current = instance;
          }}
          onSlideChange={(s) => setActiveIndex(s.realIndex)}
          slidesPerView={1}
          spaceBetween={20}
          speed={700}
          loop
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          breakpoints={{
            640: {
              slidesPerView: 1.5,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 28,
            },
          }}
          className="w-full !pt-4 !pb-5 px-1"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id} className="h-auto pt-1 pb-2">
              <div className="flex flex-col justify-between h-full min-h-[300px] sm:min-h-[320px] rounded-2xl bg-[#261D16]/90 border border-brass/20 hover:border-brass-light/60 p-6 sm:p-7 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl group">
                {/* Header: Stars */}
                <div>
                  <div className="mb-4">
                    <StarRating count={item.rating} />
                  </div>

                  {/* Review Quote Text */}
                  <p className="text-stone-200/95 text-[14.5px] sm:text-[15.5px] leading-relaxed font-normal not-italic">
                    &ldquo;{item.review}&rdquo;
                  </p>
                </div>

                {/* Footer: Reviewer details */}
                <div className="mt-6 pt-4 border-t border-brass/15 flex items-center justify-between">
                  <div>
                    <p className="font-display max-md:text-center text-white text-base sm:text-lg font-normal tracking-wide">
                      {item.name}
                    </p>
                    <p className="text-xs text-brass-light/90 mt-0.5">
                      {item.location} · {item.tripType}
                    </p>
                  </div>
                  <span className="text-[11px] text-stone-400 font-mono">
                    {item.date}
                  </span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Arrows & Counter */}
        <div className="mt-8 flex items-center justify-center gap-5 sm:gap-6">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => slider.current?.slidePrev()}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-brass/40 text-brass-light hover:border-brass-light hover:bg-brass-light/10 transition-all cursor-pointer shadow-md active:scale-95"
          >
            <svg
              width="11"
              height="18"
              viewBox="0 0 10 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7.5 2.5L2 9l5.5 6.5" />
            </svg>
          </button>

          <span className="text-base sm:text-lg font-medium tracking-widest tabular-nums px-3 text-stone-300">
            <span className="text-brass-light font-semibold">{activeIndex + 1}</span>
            <span className="text-stone-500 mx-1.5 font-light">/</span>
            <span className="text-stone-400">{testimonials.length}</span>
          </span>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => slider.current?.slideNext()}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-brass/40 text-brass-light hover:border-brass-light hover:bg-brass-light/10 transition-all cursor-pointer shadow-md active:scale-95"
          >
            <svg
              width="11"
              height="18"
              viewBox="0 0 10 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2.5 2.5L8 9l-5.5 6.5" />
            </svg>
          </button>
        </div>
      </div>
    </SectionWithContainer>
  );
}
