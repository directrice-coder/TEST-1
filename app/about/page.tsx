import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        À propos de MyLMS
      </h1>

      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Qu&apos;est-ce que MyLMS ?
        </h2>
        <p className="text-gray-700 mb-4 leading-relaxed">
          MyLMS est une plateforme d&apos;apprentissage moderne conçue pour héberger et diffuser vos cours
          au format HTML, JSX et Markdown. Simple, rapide et efficace, elle vous permet de créer
          une expérience d&apos;apprentissage sur mesure pour vos étudiants.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Fonctionnalités principales
        </h2>
        <ul className="space-y-3">
          <li className="flex items-start">
            <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
            </svg>
            <div>
              <strong className="text-gray-900">Support multi-formats :</strong>
              <span className="text-gray-700"> Hébergez vos cours en HTML, JSX ou Markdown</span>
            </div>
          </li>
          <li className="flex items-start">
            <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
            </svg>
            <div>
              <strong className="text-gray-900">Organisation par catégories :</strong>
              <span className="text-gray-700"> Classez vos cours pour une navigation facile</span>
            </div>
          </li>
          <li className="flex items-start">
            <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
            </svg>
            <div>
              <strong className="text-gray-900">Interface moderne :</strong>
              <span className="text-gray-700"> Design épuré et responsive pour tous les appareils</span>
            </div>
          </li>
          <li className="flex items-start">
            <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
            </svg>
            <div>
              <strong className="text-gray-900">Performance optimale :</strong>
              <span className="text-gray-700"> Construit avec Next.js 14 pour une vitesse maximale</span>
            </div>
          </li>
        </ul>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Comment ajouter un cours ?
        </h2>
        <div className="prose prose-blue max-w-none">
          <ol className="space-y-4">
            <li>
              <strong>Créez un fichier</strong> dans le dossier <code className="bg-gray-100 px-2 py-1 rounded text-sm">courses/</code> avec l&apos;extension .html, .jsx ou .md
            </li>
            <li>
              <strong>Ajoutez les métadonnées</strong> au début du fichier (frontmatter) :
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg mt-2 overflow-x-auto">
{`---
title: Titre de votre cours
description: Description courte
category: Développement Web
level: Débutant
duration: 2 heures
---`}
              </pre>
            </li>
            <li>
              <strong>Écrivez votre contenu</strong> après les métadonnées en utilisant HTML, JSX ou Markdown selon le type de fichier
            </li>
            <li>
              <strong>Rechargez la page</strong> et votre cours apparaîtra automatiquement dans la liste !
            </li>
          </ol>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">
          Prêt à créer vos cours ?
        </h2>
        <p className="text-blue-100 mb-6">
          Commencez dès maintenant à partager vos connaissances
        </p>
        <Link
          href="/courses"
          className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
        >
          Voir les cours
        </Link>
      </div>
    </div>
  );
}
