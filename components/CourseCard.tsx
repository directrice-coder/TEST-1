import Link from 'next/link';
import { Course } from '@/lib/courses';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const typeColors = {
    html: 'bg-orange-100 text-orange-800',
    jsx: 'bg-blue-100 text-blue-800',
    markdown: 'bg-green-100 text-green-800'
  };

  const levelColors = {
    débutant: 'bg-green-500',
    intermédiaire: 'bg-yellow-500',
    avancé: 'bg-red-500'
  };

  return (
    <Link href={`/courses/${course.id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden h-full border border-gray-200 cursor-pointer">
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${typeColors[course.type]}`}>
              {course.type.toUpperCase()}
            </span>
            {course.level && (
              <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                levelColors[course.level.toLowerCase() as keyof typeof levelColors] || 'bg-gray-500'
              }`}>
                {course.level}
              </span>
            )}
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
            {course.title}
          </h3>

          <p className="text-gray-600 mb-4 line-clamp-3">
            {course.description}
          </p>

          <div className="flex items-center justify-between text-sm text-gray-500">
            {course.category && (
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"/>
                </svg>
                {course.category}
              </span>
            )}
            {course.duration && (
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                </svg>
                {course.duration}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
