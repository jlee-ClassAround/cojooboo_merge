import { BestCourses } from "./_components/courses-section/best-courses";
import { FreeCourses } from "./_components/courses-section/free-courses";
import { EbookSection } from "./_components/ebook/ebook-section";
import { FaqSection } from "./_components/faq/faq-section";
import { FeatureSection } from "./_components/features/feature-section";
import { HeroSection } from "./_components/hero-section/hero-section";
import { MarqueeSection } from "@/components/common/marquee/marquee-section";
import { TeachersSection } from "./_components/teacher/teachers-section";
import { VodCourses } from "./_components/courses-section/vod-courses";

export default function Home() {
  return (
    <main>
      <section>
        <HeroSection />
      </section>
      <section className="py-10 md:py-20 lg:py-24">
        <BestCourses />
      </section>
      <section className="py-10 md:py-20 lg:py-24">
        <FreeCourses />
      </section>
      <VodCourses />
      <section className="py-10 md:py-20 lg:py-24">
        <EbookSection />
      </section>
      <section className="py-10 md:py-20 lg:py-24">
        <FeatureSection />
      </section>
      <section className="py-10 md:py-20 lg:py-24">
        <FaqSection />
      </section>
      <section className="py-10 md:py-20 lg:py-24">
        <TeachersSection />
      </section>
      <section className="">
        <MarqueeSection />
      </section>
    </main>
  );
}
