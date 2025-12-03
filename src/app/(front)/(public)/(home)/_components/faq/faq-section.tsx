import { CTAButton } from "@/components/common/cta-button";
import { SectionHeader } from "@/components/common/section-header";
import { FaqAccordion } from "./faq-accordion";
import { getCachedMainFaqs } from "@/actions/faqs/get-main-faqs";

export async function FaqSection() {
  const faqs = await getCachedMainFaqs();
  if (!faqs.length) return null;

  return (
    <div className="flex flex-col lg:flex-row gap-x-40 gap-y-5 fit-container">
      <div className="w-full lg:w-[400px]">
        <div className="flex flex-col justify-between h-full gap-y-5 ">
          <SectionHeader title="자주묻는질문" />
          <div className="flex flex-col gap-y-8 items-start mt-auto">
            <p className="text-xl">
              코주부스쿨에게 자주 묻는 질문에 답해드립니다. 여러분의 수익화를
              위해 함께하겠습니다
            </p>
            <CTAButton label="질문 더 확인하기" link="/support/faqs" />
          </div>
        </div>
      </div>
      <div className="flex-1">
        <FaqAccordion faqs={faqs} />
      </div>
    </div>
  );
}
