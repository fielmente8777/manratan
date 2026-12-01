"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import PhotoLightbox from "@/components/site/PhotoLightbox";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { SectionWithContainer } from "@/components/sectionComponants";
import { Title } from "@/components/site/ui";
import styles from "./PlacesToDiscover.module.css";
import "swiper/css";

const places = [
  {
    title: "Narsinghgarh Fort",
    note: "Hilltop Fort-Palace · 17th Century",
    src: "/new-narsinghgarh.webp",
    alt: "Aerial view of Narsinghgarh Fort on a forested hill",
    distance: "12 km from resort · 20 mins",
    highlights: ["304 Royal Chambers", "Panoramic Valley Views", "Vindhyan Architecture"],
    description:
      "Founded in 1681 AD by Rawat Paras Ram Ji, this monumental fort-palace crowns an isolated 350-foot hill overlooking the town and Paras Ram Sagar lake. Spread across multiple tiers with 304 historic rooms, ornamental arches, and royal balconies (jharokhas), it reflects an exquisite blend of Rajput and Malwa architectural styles. The ramparts provide unmatched 360-degree vistas across the surrounding forested hills.",
  },
  {
    title: "Jal Mandir",
    note: "Water Palace Temple · Paras Ram Sagar",
    src: "/final-view/narsinghgarh3.webp",
    alt: "Jal Mandir in Paras Ram Sagar lake, with Narsinghgarh town and fort behind it",
    distance: "14 km from resort · 22 mins",
    highlights: ["Lakefront Heritage", "Sunset Reflections", "Stone Causeway Walk"],
    description:
      "Constructed gracefully in the heart of Paras Ram Sagar lake, the Jal Mandir stands as one of the most picturesque sights in central India. Connected to the shore by a stone causeway, its ornate shikharas and cupolas reflect serenely upon calm waters, especially during sunrise and evening aartis. Visitors often pause here to enjoy the cooling breeze and watch migratory birds gather along the lake's edges.",
  },
  {
    title: "Solah Khamba",
    note: "Heritage Memorial · Royal Pavilion",
    src: "/final-view/narsinghgarh2.webp",
    alt: "The carved red-stone pillars of Solah Khamba",
    distance: "13 km from resort · 20 mins",
    highlights: ["16 Red-Stone Pillars", "Centuries-Old Carvings", "Open Valley Meadow"],
    description:
      "Dating back to the 16th century, Solah Khamba is an impressive open pavilion supported by sixteen intricately sculpted red sandstone columns. Originally erected as a royal memorial, its open-air hypostyle design was engineered to capture panoramic hill breezes. Surrounded by lush rolling grounds, it is an evocative reminder of Narsinghgarh’s regal heritage and a favorite spot for heritage photography.",
  },
  {
    title: "Chidikho",
    note: "Wildlife Sanctuary & Bird Haven",
    src: "/media/narsinghgarh-chidikho-deer-v3.jpg",
    alt: "A deer with velvet-covered antlers against a warm golden background",
    distance: "16 km from resort · 25 mins",
    highlights: ["Bird-Shaped Lake", "Spotted Deer & Nilgai", "Migratory Birds"],
    description:
      "Nestled inside a 57-square-kilometer protected reserve in the Vindhya range, Chidikho is celebrated for its unique lake naturally shaped like a bird in flight. The lush deciduous forest provides a thriving haven for spotted deer (chital), sambar, nilgai, wild boars, and over 160 species of resident and migratory birds. A serene retreat for morning jungle trails, wildlife spotting, and nature walks.",
  },
  {
    title: "Nadiya Pani",
    note: "Natural Waterfall & Forest Gorge",
    src: "/nadia-pani.webp",
    alt: "Scenic waterfall and natural stream at Nadiya Pani",
    distance: "18 km from resort · 30 mins",
    highlights: ["Cascading Stream", "Rock Gorge Trails", "Post-Monsoon Scenery"],
    description:
      "Hidden deep within the rocky folds of Narsinghgarh's protected forests, Nadiya Pani is an untouched perennial stream and seasonal cascade flowing over ancient basalt formations. The gentle sound of rushing water amidst pristine teak woods makes it a favored picnic and trekking haven, particularly breathtaking during and following the monsoon months when the entire valley bursts into vibrant green.",
  },
  {
    title: "Sanka Shyamji Temple",
    note: "Protected Monument · 16th–17th Century",
    src: "/shyamji-temple.webp",
    alt: "Sanka Shyamji Temple at dusk",
    distance: "22 km from resort · 35 mins",
    highlights: ["Parvati River Banks", "Ancient Wall Murals", "Intricate Stone Mandap"],
    description:
      "Situated in Sanka village along the sacred banks of the Parvati River, this State-protected temple honors Lord Krishna (Shyam Ji). Built in the 16th–17th century by the royal house of Narsinghgarh, it is acclaimed for its stone mandapa and rare, preserved fresco paintings that depict scenes from the epics, royal court life, and local Malwa folklore.",
  },
  {
    title: "Bada Mahadev",
    note: "Cave Shrine & Continuous Spring",
    src: "/moor-final/bada-mahadev.jpeg",
    alt: "Bada Mahadev Shiva temple in Narsinghgarh",
    distance: "15 km from resort · 25 mins",
    highlights: ["Natural Rock Cave", "Perennial Jalabhishek", "Dense Forest Setting"],
    description:
      "An ancient pilgrimage sanctuary tucked inside a deep, rock-sheltered ravine. Here, a sacred natural mountain spring flows continuously across the year, naturally performing continuous Jalabhishek over the sacred Shiva Lingam. Enclosed by steep forested cliffs and shaded banyan groves, Bada Mahadev offers deep silence, spiritual solace, and cool mountain air.",
  },
  {
    title: "Chhota Mahadev",
    note: "Ancient Rock Sanctuary",
    src: "/moor-final/chota-mahadev.jpeg",
    alt: "Chhota Mahadev ancient Shiva temple nestled in the hills",
    distance: "14 km from resort · 22 mins",
    highlights: ["Seasonal Cascades", "Mountain Gorge", "Tranquil Meditation Spot"],
    description:
      "Located close to Bada Mahadev along an adjacent natural ravine, Chhota Mahadev is revered for its peaceful cave sanctum and cascading seasonal waterfalls that tumble down the granite face during rains. With fresh natural pool waters and sheltered stone pavilions, it has long been a place of meditation for ascetics and local devotees alike.",
  },
  {
    title: "Hanuman Gadi",
    note: "Hilltop Shrine · Highest Viewpoint",
    src: "/final-view/narsinghgarh4.webp",
    alt: "Aerial view of Hanuman Gadi temple surrounded by green hills and its approach road",
    objectPosition: "50% 18%",
    distance: "11 km from resort · 18 mins",
    highlights: ["360° Town & Fort View", "Sunrise Point", "Serene Hilltop Wind"],
    description:
      "Positioned on one of the highest elevations surrounding Narsinghgarh, Hanuman Gadi is a sacred temple dedicated to Lord Hanuman. Reached by a scenic winding hill road, the temple courtyard commands the finest panoramic vantage in the region, showcasing the fort ramparts, sparkling lakes, and the forested Vindhya hills under the morning dawn and golden sunset hues.",
  },
  {
    title: "Parasram Sarovar",
    note: "Historical Lake · City Jewel",
    src: "/final-view/narsinghgarh1.webp",
    alt: "Scenic view of Parasram Sarovar in Narsinghgarh",
    distance: "13 km from resort · 20 mins",
    highlights: ["Mini Kashmir of Malwa", "Lakeside Ghats", "Waterfront Promenade"],
    description:
      "The historic centerpiece of Narsinghgarh, this sprawling man-made reservoir was built by founder Rawat Paras Ram Ji. Framed by surrounding green ridges and heritage stone ghats, the tranquil water reflects the hilltop fort and historic temples, earning Narsinghgarh its celebrated moniker, 'Mini Kashmir of Malwa'. An idyllic destination for quiet evening strolls along the waterfront.",
  },
  {
    title: "Ganesh Chowk Mandir",
    note: "Historic City Shrine",
    src: "/moor-final/ganesh-chowk-mandir.webp",
    alt: "Ganesh Chowk Mandir in Narsinghgarh",
    distance: "13 km from resort · 20 mins",
    highlights: ["Cultural Heart of Town", "Traditional Architecture", "Festive Aartis"],
    description:
      "Standing prominently in the historic bazaar quarter of Narsinghgarh, Ganesh Chowk Mandir is the spiritual guardian of the town. For generations, local traders and residents have gathered here for morning blessings before commencing daily trade. The temple comes alive with vibrant traditional music and lights during Ganesh Chaturthi and seasonal Malwa cultural festivities.",
  },
];

function PlaceTile({
  place,
  index,
  mobile = false,
  onOpen,
}: {
  place: (typeof places)[number];
  index: number;
  mobile?: boolean;
  onOpen: () => void;
}) {
  return (
    <figure
      className={`${styles.tile} ${mobile ? styles.mobileTile : styles[`tile${index + 1}`]}`}
    >
      <Image
        src={place.src}
        alt={place.alt}
        fill
        unoptimized
        sizes="(max-width: 768px) 100vw, 50vw"
        style={place.objectPosition ? { objectPosition: place.objectPosition } : undefined}
      />
      <span className={styles.number} aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <figcaption>
        <h3>{place.title}</h3>
        <p>{place.note}</p>
      </figcaption>
      <button type="button" onClick={onOpen} aria-label={`Enlarge ${place.title}`} aria-haspopup="dialog" className="absolute inset-0 z-[4] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-white focus-visible:-outline-offset-4" />
    </figure>
  );
}

export default function PlacesToDiscover() {
  const slider = useRef<SwiperType | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const closeGallery = useCallback(() => { setOpen(null); slider.current?.autoplay?.start(); }, []);
  const openGallery = (index: number) => { slider.current?.autoplay?.stop(); setOpen(index); };

  return (
    <SectionWithContainer
      defaultPadding={false}
      sectionId="nearby-places"
      sectionClassName="scroll-mt-24 bg-[#F2EADD] pb-16 pt-12 sm:pb-20 md:pb-32 md:pt-24"
      sectionProps={{ "aria-labelledby": "places-title" }}
    >
      <div className="mb-12 border-t border-ink/25 md:mb-20" aria-hidden="true" />
      <div id="places-title" className={styles.heading}>
        <Title
          main="Places to discover"
          script="Narsinghgarh & around"
          align="center"
          className="flex flex-col gap-3 [&>.t-script]:mt-0 [&>.t-script>span]:translate-x-0"
        />
      </div>
      <div className={styles.bento}>
        {places.map((place, index) => (
          <PlaceTile key={place.title} place={place} index={index} onOpen={() => openGallery(index)} />
        ))}
      </div>
      <div className={styles.mobileGallery}>
        <Swiper
          modules={[Autoplay, A11y]}
          onSwiper={(instance) => {
            slider.current = instance;
          }}
          slidesPerView={1}
          spaceBetween={16}
          speed={850}
          loop
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          a11y={{ containerMessage: "Places around Narsinghgarh" }}
        >
          {places.map((place, index) => (
            <SwiperSlide key={place.title}>
              <PlaceTile place={place} index={index} mobile onOpen={() => openGallery(index)} />
            </SwiperSlide>
          ))}
        </Swiper>
        <button
          className={`${styles.arrow} ${styles.previous}`}
          type="button"
          aria-label="Previous place"
          onClick={() => slider.current?.slidePrev()}
        >
          &larr;
        </button>
        <button
          className={`${styles.arrow} ${styles.next}`}
          type="button"
          aria-label="Next place"
          onClick={() => slider.current?.slideNext()}
        >
          &rarr;
        </button>
      </div>
      {open !== null && (
        <PhotoLightbox
          initialIndex={open}
          onClose={closeGallery}
          photos={places.map((place) => ({
            src: place.src,
            alt: place.alt,
            title: place.title,
            note: place.note,
            description: place.description,
            distance: place.distance,
            highlights: place.highlights,
            objectPosition: "objectPosition" in place ? place.objectPosition : undefined,
          }))}
        />
      )}
    </SectionWithContainer>
  );
}
