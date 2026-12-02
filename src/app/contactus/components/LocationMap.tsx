export default function LocationMap() {
  return (
    <section
      className="relative py-[clamp(88px,9vw,132px)] bg-[#FBF7EF]"
      id="location-map"
      aria-labelledby="map-title"
    >
      <div className="max-w-[1440px] mx-auto px-[clamp(20px,5.6vw,80px)]">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10 md:mb-12">
          <div className="flex flex-col gap-3">
            <p className="m-0 font-sans font-semibold text-[11px] leading-[1.5] tracking-[0.24em] uppercase text-[#7A5F3A]">
              Location
            </p>
            <h2
              className="m-0 font-display font-normal text-[clamp(40px,4.5vw,64px)] leading-[1.02] uppercase text-[#221811] text-balance"
              id="map-title"
            >
              Find Us
              <span className="block font-script font-normal normal-case tracking-normal text-[0.8em] leading-none -mt-[0.06em] pl-[1.8em] text-[#221811]">
                on the map
              </span>
            </h2>
          </div>

          <p className="m-0 font-sans text-[15px] leading-[1.8] text-[#54473C]">
            NH-46, Biaora Road, Narsinghgarh,
            <br />
            Dist. Rajgarh, Madhya Pradesh – 465669
          </p>
        </div>

        <div className="overflow-hidden rounded-[20px] border border-[#221811]/12 bg-[#FFFDF8] shadow-sm">
          <iframe
            title="Manratan Resort on Google Maps"
            src="https://maps.google.com/maps?q=Manratan%20Resort,%20NH-46,%20Biaora%20Road,%20Narsinghgarh,%20Madhya%20Pradesh%20465669&t=&z=14&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[460px] w-full border-0 sm:h-[560px] lg:h-[640px]"
          />
        </div>
      </div>
    </section>
  );
}
