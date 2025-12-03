import { MarqueeSection } from "@/components/common/marquee/marquee-section";
import { FourthSection } from "./_components/fourth-section";
import { HeroSection } from "./_components/hero-section";
import { SecondSection } from "./_components/second-section";
import { ThirdSection } from "./_components/third-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "코주부소개",
};

export default function AboutPage() {
  return (
    <div>
      <section>
        <HeroSection />
      </section>
      <section id="second-section" className="py-10 md:py-20 lg:py-48">
        <SecondSection />
      </section>
      <section className="py-10 md:py-20 lg:py-48">
        <ThirdSection />
      </section>
      <section className="py-10 md:py-20 lg:py-48">
        <FourthSection />
      </section>
      <section>
        <MarqueeSection />
      </section>
    </div>
  );
}
