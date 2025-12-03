"use client";

import { CTAButton } from "@/components/common/cta-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { ArrowRight, User2Icon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SiteSetting } from "@prisma/client";

interface Props {
  siteSetting: SiteSetting | null;
}

export function FeatureContainer({ siteSetting }: Props) {
  const [isHover, setIsHover] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // 초기 체크
    checkMobile();

    // 리사이즈 이벤트 리스너
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleMouseEnter = () => {
    if (!isMobile) setIsHover(true);
  };

  const handleMouseLeave = () => {
    if (!isMobile) setIsHover(false);
  };

  return (
    <div className="fit-container flex flex-col md:flex-row gap-4">
      <div
        className={cn(
          "transition-all duration-500 ease-in-out basis-0",
          "p-[3px] rounded-3xl bg-gradient-to-b from-foreground/50 from-0% via-foreground/10 via-70% to-foreground/20 to-100%",
          isHover ? "flex-[2]" : "flex-[3]"
        )}
      >
        <FeatureSectionLeft isHover={isHover} />
      </div>
      <div
        className={cn(
          "transition-all duration-500 ease-in-out basis-0",
          "p-[3px] rounded-3xl bg-gradient-to-br from-[#F8DB70] from-0% via-[#EEC55B] via-70% to-[#F7E38A] to-100%",
          isHover ? "flex-[3]" : "flex-[2]"
        )}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <FeatureSectionRight
          isHover={isHover}
          isMobile={isMobile}
          siteSetting={siteSetting}
        />
      </div>
    </div>
  );
}

function FeatureSectionLeft({ isHover }: { isHover: boolean }) {
  return (
    <div
      className={cn(
        "p-5 md:p-8 lg:p-11 flex flex-col justify-between gap-y-8 md:gap-y-20 lg:gap-y-36",
        "rounded-[calc(1.5rem-3px)] bg-background/70"
      )}
    >
      <div className="flex items-center justify-between gap-x-5 relative">
        <h3 className="font-nexonWarhaven text-2xl md:text-3xl lg:text-5xl !leading-tight line-clamp-2">
          성공을 위한 강력한 무기,
          <br />
          코주부클래스
        </h3>
        <div
          className={cn(
            "absolute right-0 top-1/2 -translate-y-1/2 opacity-100 visible transition-all",
            isHover && "invisible opacity-0"
          )}
        >
          <div className="shrink-0 relative size-14 md:size-20 lg:size-24">
            <Image
              fill
              src="/global/cojoobo-symbol__white.svg"
              alt="Symbol"
              className="object-contain opacity-10"
            />
          </div>
        </div>
      </div>
      <div className="space-y-5 md:space-y-8 lg:space-y-10">
        <p
          className={cn(
            "text-lg md:text-xl lg:text-3xl !leading-normal line-clamp-3 font-light text-foreground/80",
            "visible opacity-100 transition-all",
            isHover && "invisible opacity-0"
          )}
        >
          “코주부클래스는 여러분의{" "}
          <span className="font-semibold">인생 레벨 업</span>을 돕기 위해
          존재합니다. 코인, 주식, 부동산, N잡 등 각 분야의 전문가들과 함께
          수익화와 성장을 이룰 수 있도록 함께하겠습니다.”
        </p>
        <div className="flex flex-col md:flex-row md:items-center gap-5 justify-between flex-wrap md:flex-nowrap">
          <div className="relative w-full">
            <div
              className={cn(
                "flex items-center gap-x-2 md:gap-x-3 lg:gap-x-5 shrink-0",
                "visible opacity-100 transition-all",
                isHover && "invisible opacity-0"
              )}
            >
              <Avatar>
                <AvatarImage src="/" />
                <AvatarFallback>
                  <User2Icon />
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="md:text-lg font-semibold">박세영</div>
                <div className="text-sm md:text-base text-foreground/50">
                  클래스어라운드 대표
                </div>
              </div>
            </div>
            <p
              className={cn(
                "text-xl line-clamp-2",
                "visible opacity-100 absolute left-0 top-1/2 -translate-y-1/2 transition-all",
                !isHover && "invisible opacity-0"
              )}
            >
              여러분 인생의 레벨업을
              <br />
              돕기 위해 존재합니다
            </p>
          </div>
          <div className="relative md:h-16">
            <CTAButton
              label="코주부 소개 보기"
              link="/about"
              className={cn(
                "transition-all opacity-100 visible md:absolute right-0 bottom-0 shrink-0",
                isHover && "opacity-0 invisible"
              )}
              accent
              iconColor="black"
            />
            <div
              className={cn(
                "size-24 bg-background rounded-full flex items-center justify-center",
                "absolute right-0 bottom-0 shrink-0",
                isHover && "visible opacity-100",
                !isHover && "invisible opacity-0"
              )}
            >
              <ArrowRight className="size-8 " />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureSectionRight({
  isHover,
  isMobile,
  siteSetting,
}: {
  isHover: boolean;
  isMobile: boolean;
  siteSetting: SiteSetting | null;
}) {
  return (
    <div
      className={cn(
        "p-5 md:p-8 lg:p-11 flex flex-col justify-between gap-y-8 md:gap-y-20 lg:gap-y-36 text-background",
        "rounded-[calc(1.5rem-3px)]"
      )}
    >
      <div className="flex items-center justify-between gap-x-5 relative">
        <h3 className="font-nexonWarhaven text-2xl md:text-3xl lg:text-5xl !leading-tight line-clamp-2">
          인생 레벨 업의 동반자,
          <br />
          코주부커뮤니티
        </h3>
        <div
          className={cn(
            "absolute right-0 top-1/2 -translate-y-1/2 opacity-100 visible transition-all",
            !isMobile && !isHover && "invisible opacity-0"
          )}
        >
          <div className="shrink-0 relative size-14 md:size-20 lg:size-24">
            <Image
              fill
              src="/global/cojoobo-symbol__white.svg"
              alt="Symbol"
              className="object-contain opacity-20"
            />
          </div>
        </div>
      </div>
      <div className="space-y-5 md:space-y-8 lg:space-y-10">
        <p
          className={cn(
            "text-lg md:text-xl lg:text-3xl !leading-normal line-clamp-3 font-light",
            "visible opacity-100 transition-all",
            !isMobile && !isHover && "invisible opacity-0"
          )}
        >
          “코주부클래스는{" "}
          <span className="font-semibold">
            단순히 강의만으로 끝내지 않습니다.
          </span>{" "}
          커뮤니티를 통해 수익화 인사이트와 여러 수강생들의 성공 스토리를 나누고
          있습니다. 인생의 든든한 동반자가 되겠습니다.”
        </p>
        <div className="flex flex-col md:flex-row md:items-center gap-5 justify-between flex-wrap md:flex-nowrap">
          <div className="relative w-full">
            <div
              className={cn(
                "flex items-center gap-x-2 md:gap-x-3 lg:gap-x-5 shrink-0",
                "visible opacity-100 transition-all",
                !isMobile && !isHover && "invisible opacity-0"
              )}
            >
              <Avatar>
                <AvatarImage src="/" />
                <AvatarFallback className="bg-foreground/40">
                  <User2Icon />
                </AvatarFallback>
              </Avatar>
              <div className="">
                <div className="md:text-lg font-semibold">코주부</div>
                <div className="text-sm md:text-base">코주부 네이버카페</div>
              </div>
            </div>
            <p
              className={cn(
                "text-xl line-clamp-2",
                "invisible opacity-0 absolute left-0 top-1/2 -translate-y-1/2 transition-all",
                !isMobile && !isHover && "visible opacity-100"
              )}
            >
              든든한 동반자로서
              <br />
              수익화 과정을 함께합니다
            </p>
          </div>
          <div className="relative md:h-16 w-full">
            <CTAButton
              label="커뮤니티 바로가기"
              link={siteSetting?.communityLink || ""}
              className={cn(
                "transition-all opacity-100 visible md:absolute right-0 bottom-0 shrink-0",
                !isMobile && !isHover && "opacity-0 invisible"
              )}
              accent
              iconColor="black"
              target="_blank"
            />
            <div
              className={cn(
                "size-24 bg-background rounded-full flex items-center justify-center text-foreground",
                "absolute right-0 bottom-0 shrink-0",
                "invisible opacity-0",
                !isMobile && !isHover && "visible opacity-100"
              )}
            >
              <ArrowRight className="size-8 " />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
