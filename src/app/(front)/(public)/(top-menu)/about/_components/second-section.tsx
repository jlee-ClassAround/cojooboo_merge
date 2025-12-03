"use client";

import { motion } from "framer-motion";

export function SecondSection() {
  return (
    <div className="fit-container space-y-20 md:space-y-36 lg:space-y-[200px]">
      <div className="space-y-3">
        <motion.h2
          className="font-nexonWarhaven text-3xl md:text-4xl lg:text-[56px] !leading-tight"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: "some", margin: "-150px" }}
        >
          코주부클래스란?
        </motion.h2>
        <motion.p
          className="text-xl md:text-[28px] !leading-tight text-foreground/80"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true, amount: "some", margin: "-150px" }}
        >
          경제적 성장을 위한 혁신적인 교육 플랫폼
        </motion.p>
      </div>
      <div className="flex justify-end">
        <div className="max-w-[700px] w-full space-y-10 md:space-y-16">
          <motion.h3
            className="font-semibold text-xl md:text-2xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, amount: "some", margin: "-150px" }}
          >
            코주부클래스는 여러분의
            <br />
            인생 레벨 업을 위해 존재합니다
          </motion.h3>
          <motion.p
            className="md:text-xl font-light text-foreground/80 !leading-[1.75]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true, amount: "some", margin: "-150px" }}
          >
            재정적 여유 없이는 소중한 가족과의 시간도, 작은 행복도 포기해야 하는
            현실.
            <br />
            코주부클래스는{" "}
            <span className="font-semibold text-foreground">
              돈 걱정 없이 사는 세상
            </span>{" "}
            을 꿈꾸며 탄생했습니다. 주식, 코인, 부동산, N잡까지 - 각 분야 최고의
            전문가들이 돈 버는 성공 전술을 전수합니다. 복잡하고 어렵게만
            느껴졌던 재테크를 누구나 쉽게 이해하고 실천할 수 있도록, 빠르게
            수익을 만드는 실전 방법, 현실적인 투자 전략, 검증된 성공 노하우를
            알려드립니다. 인생 레벨 업을 꿈꾸시나요? 코주부클래스가{" "}
            <span className="font-semibold text-foreground">
              성공을 위한 강력한 무기
            </span>
            가 되어 성공의 여정을 함께하겠습니다. 지금이 기회입니다.
            코주부클래스와 함께 인생의 새로운 챕터를 시작하세요!
          </motion.p>
        </div>
      </div>
    </div>
  );
}
