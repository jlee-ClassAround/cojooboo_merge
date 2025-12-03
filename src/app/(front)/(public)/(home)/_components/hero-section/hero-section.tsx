import { HeroSliderFirst } from "./hero-slider-first";
import { getCachedHeroSlides } from "./queries";

export async function HeroSection() {
  const heroSlides = await getCachedHeroSlides();

  heroSlides.forEach((slide) => {
    if (slide.openDate) {
      slide.openDate = new Date(slide.openDate);
    }
  });

  return (
    <div className="w-full">
      <div className="h-[340px] md:h-[640px]">
        <HeroSliderFirst slides={heroSlides} />
      </div>
    </div>
  );
}
