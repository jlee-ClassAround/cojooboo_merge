import { getCachedAllCoursesWithFreeCourses } from "@/actions/courses/get-all-courses-with-free-courses";
import { CoursesSwiper } from "@/components/common/courses-swiper";
import { CTAButton } from "@/components/common/cta-button";
import { SectionHeader } from "@/components/common/section-header";

export async function BestCourses() {
  const { courses } = await getCachedAllCoursesWithFreeCourses({
    currentPage: 1,
    pageSize: 10,
    courseType: "PAID",
    excludeCategoryIds: ["a9d9af7b-f975-4ce4-a382-8ec80107d5a1"],
  });
  if (!courses.length) return null;

  return (
    <div className="space-y-4 md:space-y-10 lg:space-y-16 md:fit-container">
      <div className="flex items-center justify-between px-5 md:px-0">
        <SectionHeader
          title="얼리버드 할인 중"
          description="마감임박! 곧 신청 마감될 강의"
        />
        <CTAButton
          label="할인강의 더보기"
          link="/courses"
          className="hidden md:flex"
        />
      </div>
      <div>
        <CoursesSwiper courses={courses} slidesPerView={2} />
      </div>
    </div>
  );
}
