'use server';

import { db } from '@/lib/db';
import { unstable_cache as nextCache } from 'next/cache';
import { getSingleCourse } from '@/actions/courses/get-single-course';

export interface GetSinglePartialCourse {
    partialCourse: {
        id: string;
        mainId: string;
        title: string;
        originalPrice: number | null;
        isHidden: boolean;
    };
    course: any;
    viewData: any;
}

/**
 * partialCourse + course merge 조회
 */
export async function getSinglePartialCourse(
    partialCourseId: string
): Promise<GetSinglePartialCourse | null> {
    // 1) partialCourse 조회
    const partial = await db.partialCourse.findUnique({
        where: { id: partialCourseId },
        select: {
            id: true,
            mainId: true,
            title: true,
            originalPrice: true,
            isHidden: true,
        },
    });

    if (!partial) return null;

    // 2) course 데이터 조회 (base)
    const course = await getSingleCourse(partial.mainId);
    if (!course) return null;

    // 3) merge 데이터 생성
    const viewData = {
        // override
        partialCourseId: partial.id,
        title: partial.title || course.title,
        originalPrice: partial.originalPrice ?? course.originalPrice,
        isHidden: partial.isHidden,

        // base course values
        id: course.id,
        description: course.description,
        thumbnail: course.thumbnail,
        category: course.category,
        detailImages: course.detailImages,
        teachers: course.teachers,
        chapters: course.chapters,
        options: course.options,
        productBadge: course.productBadge,
        _count: course._count,
    };

    return {
        partialCourse: partial,
        course,
        viewData,
    };
}

/**
 * 캐싱된 버전
 */
export async function getCachedSinglePartialCourse(partialCourseId: string) {
    const cache = nextCache(getSinglePartialCourse, [`partial-course-${partialCourseId}`], {
        tags: [`partial-course-${partialCourseId}`, 'partial-course', 'course'],
        revalidate: 60 * 30, // 30분 캐시
    });

    return cache(partialCourseId);
}
