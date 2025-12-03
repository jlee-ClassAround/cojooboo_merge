"use client";

import { motion } from "framer-motion";

const categories = [
  {
    eTitle: "Coin",
    title: "코인",
    description:
      "24시간 열려있는 글로벌 암호화폐 시장은 큰 수익의 기회를 제공합니다. 리스크는 줄이고 수익률은 극대화하는 방법을 배우세요!",
  },
  {
    eTitle: "Stock",
    title: "주식",
    description:
      "국내/해외 주식, ETF, 배당주 등에 투자합니다. 단타, 스윙 매매, 배당 투자 등 나에게 맞는 매매 방식을 찾아 똑똑하게 자산을 불리세요.",
  },
  {
    eTitle: "Real Estate",
    title: "부동산",
    description:
      "가장 안정적이고 검증된 자산 증식 수단으로, 월세/매매차익 두가지 수익을 노릴 수 있습니다. 소액으로 시작하는 부동산 전략을 배워보세요.",
  },
  {
    eTitle: "N job",
    title: "N잡",
    description:
      "직장인, 육아맘도 할 수 있는 N잡으로 새로운 수입원을 만들 수 있습니다. 이커머스/디자인 등 새로운 N잡의 세계를 경험하세요.",
  },
];

export function ThirdSection() {
  return (
    <div className="fit-container space-y-20 md:space-y-28 lg:space-y-[150px]">
      <div className="space-y-3">
        <motion.h2
          className="font-nexonWarhaven text-3xl md:text-4xl lg:text-[56px] !leading-tight"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: "some", margin: "-150px" }}
        >
          돈 버는 성공 전술
        </motion.h2>
        <motion.p
          className="text-xl md:text-[28px] !leading-tight text-foreground/80"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true, amount: "some", margin: "-150px" }}
        >
          코주부클래스 강의 카테고리
        </motion.p>
      </div>
      <div className="flex justify-end">
        <div className="max-w-[700px] w-full">
          {categories.map((cat) => (
            <motion.div
              key={cat.title}
              className="flex md:items-center flex-col md:flex-row py-5 md:py-[30px] border-t last:border-b border-foreground/30 gap-3 md:gap-5"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, amount: "some", margin: "-150px" }}
            >
              <div className="flex items-center">
                <span className="font-clashDisplay text-lg md:text-[28px] font-semibold leading-tight mr-3 text-primary text-nowrap">
                  {cat.eTitle}
                </span>
                <h3 className="text-lg md:text-xl font-semibold text-foreground/70 text-nowrap">
                  {cat.title}
                </h3>
              </div>
              <p className="md:max-w-[340px] w-full ml-auto md:text-xl text-foreground/70">
                {cat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
