"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const items = [
  {
    icons: "/icons/icon01.svg",
    title: "누구나 시작할 수 있도록",
    description: `복잡한 투자와 N잡의 사계를 누구나 이해하고\n실천할 수 있도록 쉽게 풀어냅니다`,
  },
  {
    icons: "/icons/icon02.svg",
    title: "검증된 성공 전략만",
    description: `철저한 검증을 거친 전문가들만을\n코주부 강사님으로 모십니다`,
  },
  {
    icons: "/icons/icon03.svg",
    title: "실전 중심의 교육",
    description: `이론에서만 끝나는 것이 아닌 실제 수익으로\n이어질 수 있도록 강의를 구성합니다 `,
  },
  {
    icons: "/icons/icon04.svg",
    title: "진정성 있는 플랫폼",
    description: `수강생의 성공은 곧 우리의 성공!\n투명하고 진정성 있는 교육을 제공합니다`,
  },
  {
    icons: "/icons/icon05.svg",
    title: "다양한 수익화 노하우",
    description: `개인의 상황과 목표에 맞는 최적의 전략은 다르기에\n돈 버는 다양한 방법을 제시합니다`,
  },
  {
    icons: "/icons/icon06.svg",
    title: "성장하는 커뮤니티",
    description: `수강생과 강사님들이 서로의 경험을 나누고\n성장해가는 건강한 커뮤니티를 만듭니다`,
  },
];

export function FourthSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="fit-container space-y-8 md:space-y-16">
      <div className="space-y-3">
        <motion.h2
          className="font-nexonWarhaven text-3xl md:text-4xl lg:text-[56px] !leading-tight"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: "some", margin: "-150px" }}
        >
          코주부의 약속
        </motion.h2>
      </div>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-5 md:gap-x-[30px] gap-y-5 md:gap-y-10 lg:gap-y-16"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: "some", margin: "-150px" }}
      >
        {items.map((item) => (
          <motion.div
            key={item.title}
            className="bg-[#2D2E3080]/50 rounded-3xl px-6 md:px-11 py-7 md:py-[50px] flex flex-col gap-y-3 md:gap-y-4"
            variants={itemVariants}
          >
            <Image
              src={item.icons}
              alt={item.title}
              width={50}
              height={50}
              className="mb-2 size-10 md:size-[50px]"
            />
            <h3 className="text-xl md:text-[28px] !leading-snug font-semibold">
              {item.title}
            </h3>
            <p className="md:text-lg leading-normal text-foreground/70">
              {item.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
