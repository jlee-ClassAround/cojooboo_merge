import { getIsEnrollment } from '@/actions/enrollments/get-is-enrollment';
import { db } from '@/lib/db';
import { getSession } from '@/lib/session';
import { notFound } from 'next/navigation';
import { DefaultCourse } from './_components/default-course/default-course';
import ViewContentTracker from '@/track-events/view-content-tracker';
import { getCachedSiteSetting } from '@/queries/global/site-setting';
import { CheckCookie } from '@/components/common/check-cookie';
import { getCachedSinglePartialCourse } from './actions/get-single-partial-course';

interface Props {
    params: Promise<{ courseId: string }>;
}

export async function generateMetadata({ params }: Props) {
    const { courseId } = await params;
    const data = await getCachedSinglePartialCourse(courseId);
    return {
        title: `${data?.viewData?.title ?? '유료강의'}`,
        description: data?.viewData?.description ?? '',
    };
}

export default async function CourseIdPage({ params }: Props) {
    const { courseId } = await params;

    const data = await getCachedSinglePartialCourse(courseId);
    if (!data) return notFound();
    if (data.viewData.endDate) {
        data.viewData.endDate = new Date(data.viewData.endDate);
    }

    const session = await getSession();

    const isEnrollment = await getIsEnrollment(data.viewData.id, session.id);
    const enrollment = await db.enrollment.findUnique({
        where: {
            userId_courseId: {
                userId: session?.id || '',
                courseId: data.viewData.id,
            },
        },
        select: {
            courseOptionId: true,
        },
    });

    const siteSetting = await getCachedSiteSetting();

    return (
        <>
            <DefaultCourse
                course={data.viewData}
                isLoggedIn={!!session?.id}
                isEnrollment={isEnrollment}
                enrolledOptionId={enrollment?.courseOptionId || null}
                siteSetting={siteSetting}
            />
            <ViewContentTracker contentId={data.viewData.id} contentName={data.viewData.title} />
            <CheckCookie />
        </>
    );
}
