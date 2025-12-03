import { getCachedMainTeachers } from "@/actions/teachers/get-main-teachers";
import { SectionHeader } from "@/components/common/section-header";
import { TeachersSwiper } from "./teachers-swiper";

export async function TeachersSection() {
  const teachers = await getCachedMainTeachers();
  if (!teachers.length) return null;

  return (
    <div className="lg:pl-[calc((100vw-1400px)/2)]">
      <div className="flex flex-col lg:flex-row gap-y-5 lg:gap-x-40 pl-5">
        <SectionHeader
          title={`비교불가 강사진`}
          description={`최고의 강사들이 전하는 차원이 다른 수익화 이야기!`}
          className="space-y-2 md:space-y-3 lg:space-y-5 shrink-0 max-w-[300px]"
        />
        <TeachersSwiper teachers={teachers} />
      </div>
    </div>
  );
}
