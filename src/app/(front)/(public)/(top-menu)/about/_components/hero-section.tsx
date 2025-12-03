"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { motion, useAnimate } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

export function HeroSection() {
  const [scope, animate] = useAnimate();
  const isMobile = useIsMobile();

  useEffect(() => {
    const sequence = async () => {
      // step 01
      await animate(
        "#circle-one-text",
        { opacity: 0 },
        { duration: 0.3, delay: 0.5 }
      );

      // step 02
      if (isMobile) {
        await Promise.all([
          animate("#circle-one", { scale: 0.7 }, { duration: 0.5 }),
          animate(
            "#circle-two",
            { opacity: 1, y: "-100%", scale: 0.7 },
            { duration: 0.5 }
          ),
          animate("#circle-two-text", { opacity: 1 }, { duration: 0.5 }),
          animate(
            "#circle-three",
            { opacity: 1, y: "0%", scale: 0.7 },
            { duration: 0.5 }
          ),
          animate("#circle-three-text", { opacity: 1 }, { duration: 0.5 }),
          animate("#circle-one-text2", { opacity: 1 }, { duration: 0.5 }),
        ]);
      } else {
        await Promise.all([
          animate("#circle-two", { opacity: 1, x: "-115%" }, { duration: 0.5 }),
          animate("#circle-two-text", { opacity: 1 }, { duration: 0.5 }),
          animate("#circle-three", { opacity: 1, x: "15%" }, { duration: 0.5 }),
          animate("#circle-three-text", { opacity: 1 }, { duration: 0.5 }),
          animate("#circle-one-text2", { opacity: 1 }, { duration: 0.5 }),
        ]);
      }

      // step 03
      if (isMobile) {
        await Promise.all([
          animate("#circle-one", { y: "-75%" }, { duration: 0.6, delay: 0.5 }),
          animate(
            "#circle-two",
            { x: "-75%", y: "-25%" },
            { duration: 0.6, delay: 0.5 }
          ),
          animate(
            "#circle-three",
            { x: "-20%", y: "-25%" },
            { duration: 0.6, delay: 0.5 }
          ),
        ]);
      } else {
        await Promise.all([
          animate(
            "#circle-one",
            { scale: 0.8, y: "-90%" },
            { duration: 0.6, delay: 0.5 }
          ),
          animate(
            "#circle-two",
            { scale: 0.8, x: "-75%", y: "-50%" },
            { duration: 0.6, delay: 0.5 }
          ),
          animate(
            "#circle-three",
            { scale: 0.8, x: "-25%", y: "-50%" },
            { duration: 0.6, delay: 0.5 }
          ),
        ]);
      }

      // step 04
      await Promise.all([
        animate(
          "#circle-one",
          { y: "-50%", scale: 1 },
          { duration: 0.6, delay: 0.5 }
        ),
        animate(
          "#circle-one-text2",
          { opacity: 0 },
          { duration: 0.3, delay: 0.5 }
        ),
        animate(
          "#circle-two",
          { x: "-50%", y: "-50%", scale: 1 },
          { duration: 0.6, delay: 0.5 }
        ),
        animate(
          "#circle-two-text",
          { opacity: 0 },
          { duration: 0.3, delay: 0.5 }
        ),
        animate(
          "#circle-three",
          { x: "-50%", y: "-50%", scale: 1 },
          { duration: 0.6, delay: 0.5 }
        ),
        animate(
          "#circle-three-text",
          { opacity: 0 },
          { duration: 0.3, delay: 0.5 }
        ),
        animate(
          "#circle-one-logo",
          { opacity: 1 },
          { duration: 0.5, delay: 0.8 }
        ),
      ]);

      // step 05
      await Promise.all([
        animate("#circle-one", { opacity: 0 }, { duration: 0.5, delay: 0.5 }),
        animate("#circle-two", { opacity: 0 }, { duration: 0.5, delay: 0.5 }),
        animate("#circle-three", { opacity: 0 }, { duration: 0.5, delay: 0.5 }),
        animate(
          "#circle-one-logo",
          { opacity: 0 },
          { duration: 0.5, delay: 0.5 }
        ),
        animate("#last-text", { opacity: 1 }, { duration: 0.5, delay: 0.5 }),
        animate("#arrow-button", { opacity: 1 }, { duration: 0.5, delay: 0.5 }),
      ]);
    };

    sequence();
  }, [animate, isMobile]);

  return (
    <div ref={scope} className="overflow-hidden">
      <div className="relative min-h-[calc(100vh-90px)]">
        <motion.div
          id="circle-one"
          className={cn(
            "max-w-[360px] md:max-w-[560px] w-full aspect-square border border-foreground rounded-full p-8 flex items-center justify-center",
            "absolute top-1/2 left-1/2"
          )}
          initial={{
            x: "-50%",
            y: "-50%",
          }}
        >
          <div className="relative w-full">
            <motion.h2
              id="circle-one-text"
              className={cn(
                "font-nexonWarhaven text-3xl md:text-4xl lg:text-5xl text-center !leading-snug",
                "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
                "w-full"
              )}
              initial={{ opacity: 1 }}
            >
              당신의 인생을 레벨업 할 준비가 되셨나요?
            </motion.h2>
            <motion.h2
              id="circle-one-text2"
              className={cn(
                "font-nexonWarhaven text-3xl md:text-4xl lg:text-5xl text-center !leading-snug",
                "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
                "w-full"
              )}
              initial={{ opacity: 0 }}
            >
              주식
            </motion.h2>
            <motion.div
              id="circle-one-logo"
              className={cn(
                "font-nexonWarhaven text-3xl md:text-4xl lg:text-5xl text-center !leading-snug",
                "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
                "w-full flex items-center justify-center"
              )}
              initial={{ opacity: 0 }}
            >
              <Image
                src="/global/logo__white.svg"
                alt="Main Logo"
                width={360}
                height={100}
                className="w-[280px] md:w-[360px]"
              />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          id="circle-two"
          className={cn(
            "max-w-[360px] md:max-w-[560px] w-full aspect-square border border-foreground rounded-full p-8 flex items-center justify-center",
            "absolute top-1/2 left-1/2"
          )}
          initial={{
            opacity: 0,
            x: "-50%",
            y: "-50%",
          }}
        >
          <motion.h2
            id="circle-two-text"
            className={cn(
              "font-nexonWarhaven text-3xl md:text-4xl lg:text-5xl text-center !leading-snug"
            )}
            initial={{ opacity: 0 }}
          >
            코인
          </motion.h2>
        </motion.div>
        <motion.div
          id="circle-three"
          className={cn(
            "max-w-[360px] md:max-w-[560px] w-full aspect-square border border-foreground rounded-full p-8 flex items-center justify-center",
            "absolute top-1/2 left-1/2"
          )}
          initial={{
            opacity: 0,
            x: "-50%",
            y: "-50%",
          }}
        >
          <motion.h2
            id="circle-three-text"
            className={cn(
              "font-nexonWarhaven text-3xl md:text-4xl lg:text-5xl text-center !leading-snug"
            )}
            initial={{ opacity: 0 }}
          >
            부동산
          </motion.h2>
        </motion.div>

        <motion.div
          id="last-text"
          className={cn(
            "max-w-[360px] md:max-w-[560px] w-full aspect-square flex items-center justify-center",
            "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          )}
          initial={{ opacity: 0 }}
        >
          <h2 className="font-nexonWarhaven text-2xl md:text-3xl lg:text-4xl text-center !leading-snug">
            성공을 위한 강력한 무기,
            <br />
            <span className="text-primary">코주부클래스</span>와 함께하세요
          </h2>
        </motion.div>
        <motion.div
          id="arrow-button"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 size-20"
          initial={{ opacity: 0 }}
          onClick={() => {
            document.getElementById("second-section")?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }}
        >
          <button
            type="button"
            className="size-full aspect-square rounded-full bg-foreground flex items-center justify-center animate-bounce"
          >
            <ChevronDown className="size-8 text-background mt-1" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
