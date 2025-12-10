import { getAllCourses } from '@/lib/courses';
import CourseCard from '@/components/CourseCard';

export default function CoursesPage() {
  const courses = getAllCourses();

  // Group courses by category
  const categories = courses.reduce((acc, course) => {
    const category = course.category || 'Autres';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(course);
    return acc;
  }, {} as Record<string, typeof courses>);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Tous les cours
        </h1>
        <p className="text-xl text-gray-600">
          Explorez notre catalogue complet de cours
        </p>
      </div>

      {courses.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <svg className="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Aucun cours disponible
          </h2>
          <p className="text-gray-600 mb-6">
            Il n&apos;y a pas encore de cours dans la plateforme. Ajoutez vos premiers cours dans le dossier <code className="bg-gray-100 px-2 py-1 rounded">courses/</code>
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-left max-w-2xl mx-auto">
            <h3 className="font-semibold text-blue-900 mb-3">Comment ajouter un cours :</h3>
            <ol className="list-decimal list-inside space-y-2 text-sm text-blue-800">
              <li>Créez un fichier .html, .jsx ou .md dans le dossier <code className="bg-blue-100 px-1 rounded">courses/</code></li>
              <li>Ajoutez des métadonnées au début du fichier (frontmatter) :
                <pre className="bg-blue-100 p-3 rounded mt-2 text-xs overflow-x-auto">
{`---
title: Mon cours
description: Description du cours
category: Développement Web
level: Débutant
duration: 2 heures
---`}
                </pre>
              </li>
              <li>Ajoutez votre contenu HTML, JSX ou Markdown après les métadonnées</li>
            </ol>
          </div>
        </div>
      ) : (
        <div className="space-y-12">
          {Object.entries(categories).map(([category, categoryCourses]) => (
            <div key={category}>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <svg className="w-6 h-6 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"/>
                </svg>
                {category}
                <span className="ml-3 text-sm font-normal text-gray-500">
                  ({categoryCourses.length} cours)
                </span>
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
