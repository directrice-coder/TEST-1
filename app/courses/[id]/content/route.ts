import { getAllCourses, getCourseById } from '@/lib/courses';
import { renderCourseDocument } from '@/lib/course-document';
import { COURSE_SANDBOX } from '@/lib/sandbox';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCourses()
    .filter((course) => course.type !== 'markdown')
    .map((course) => ({ id: course.id }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const course = getCourseById(id);

  if (!course || course.type === 'markdown') {
    return new Response('Cours introuvable', { status: 404 });
  }

  return new Response(await renderCourseDocument(course), {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': `sandbox ${COURSE_SANDBOX}`,
    },
  });
}
