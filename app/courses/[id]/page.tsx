import { getCourseById, getAllCourses } from '@/lib/courses';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';

interface CoursePageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const courses = getAllCourses();
  return courses.map((course) => ({
    id: course.id,
  }));
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { id } = await params;
  const course = getCourseById(id);

  if (!course) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <ol className="flex items-center space-x-2 text-sm text-gray-600">
          <li>
            <Link href="/" className="hover:text-blue-600">Accueil</Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/courses" className="hover:text-blue-600">Cours</Link>
          </li>
          <li>/</li>
          <li className="text-gray-900 font-medium">{course.title}</li>
        </ol>
      </nav>

      {/* Course Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg p-8 mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-full text-sm font-semibold">
            {course.type.toUpperCase()}
          </span>
          {course.level && (
            <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-full text-sm font-semibold">
              {course.level}
            </span>
          )}
          {course.category && (
            <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-full text-sm font-semibold">
              {course.category}
            </span>
          )}
        </div>
        <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
        <p className="text-xl text-blue-100 mb-4">{course.description}</p>
        {course.duration && (
          <div className="flex items-center text-blue-100">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
            </svg>
            Durée estimée : {course.duration}
          </div>
        )}
      </div>

      {/* Course Content */}
      <div className="bg-white rounded-lg shadow-md p-8">
        {course.type === 'markdown' && (
          <div className="prose prose-lg max-w-none">
            <ReactMarkdown>{course.content}</ReactMarkdown>
          </div>
        )}

        {course.type === 'html' && (
          <div className="prose prose-lg max-w-none">
            <div dangerouslySetInnerHTML={{ __html: course.content }} />
          </div>
        )}

        {course.type === 'jsx' && (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Code JSX</h3>
              <span className="text-sm text-gray-500">Composant React</span>
            </div>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
              <code>{course.content}</code>
            </pre>
            <p className="mt-4 text-sm text-gray-600">
              Ce cours contient du code JSX. Copiez le code ci-dessus pour l&apos;utiliser dans votre projet React.
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-8">
        <Link
          href="/courses"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Retour aux cours
        </Link>
      </div>
    </div>
  );
}
