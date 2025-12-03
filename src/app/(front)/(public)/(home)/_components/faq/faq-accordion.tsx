"use client";

import { TiptapViewer } from "@/components/tiptap/tiptap-viewer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Faq } from "@prisma/client";

// interface FAQItem {
//   question: string;
//   answer: string;
//   value: string;
// }

// const faqData: FAQItem[] = [
//   {
//     question: "코주부클래스는 뭐하는 곳인가요?",
//     answer:
//       "구매하신 강의는 평생 수강이 가능합니다. 언제든지 원하실 때 접속하여 학습하실 수 있습니다.",
//     value: "item-1",
//   },
//   {
//     question: "무료 라이브 강의는 어떻게 참여하나요?",
//     answer: `코주부에서는 매 주 고품격 라이브 강의를 무료로 제공하고 있습니다.
// 1. 코주부스쿨 홈페이지에서 해당 강의를 사전 신청하고, 전용 단톡방으로 입장해주세요
// 2. 강의 시작 10분 전에 전송된 링크를 클릭해 참여하세요 (추천 브라우저: Chrome, Safari)`,
//     value: "item-2",
//   },
//   {
//     question: "비수강 회원도 문의할 수 있나요?",
//     answer:
//       "강의 구매 후 14일 이내, 진도율 25% 미만인 경우 전액 환불이 가능합니다. 자세한 사항은 환불 정책을 참고해주세요.",
//     value: "item-3",
//   },
//   {
//     question: "강의 자료는 어디서 받을 수 있나요?",
//     answer:
//       "네, 모든 강의 영상을 시청하고 과제를 완료하시면 수료증이 자동으로 발급됩니다.",
//     value: "item-4",
//   },
// ];

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  return (
    <Accordion
      type="single"
      collapsible
      className="w-full"
      defaultValue="item-1"
    >
      {faqs.map((faq) => (
        <AccordionItem
          key={faq.id}
          value={faq.id + ""}
          className="border-foreground/20"
        >
          <CustomAccordionTrigger className="text-left text-xl md:text-[28px] leading-normal py-5 md:py-7 data-[state=open]:text-primary">
            {faq.title}
          </CustomAccordionTrigger>
          <AccordionContent className="text-base md:text-xl font-light text-foreground/80 pb-5 md:pb-7">
            <TiptapViewer content={faq.content} />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

const CustomAccordionTrigger = ({ children, className, ...props }: any) => (
  <AccordionTrigger {...props} className={`group ${className}`}>
    {children}
    <div className="relative size-6 transition-transform duration-500 ease-in-out group-data-[state=open]:rotate-[180deg]">
      {/* 가로선 */}
      <div className="absolute top-1/2 left-0 w-6 h-[2px] bg-current transform -translate-y-1/2" />
      {/* 세로선 */}
      <div className="absolute top-0 left-1/2 w-[2px] h-6 bg-current transform -translate-x-1/2 transition-transform duration-500 group-data-[state=open]:rotate-90" />
    </div>
  </AccordionTrigger>
);
