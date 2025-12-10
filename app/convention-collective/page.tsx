import { Metadata } from "next";
import ConventionQA from "@/components/ConventionQA";
import { questions } from "@/lib/convention-data";

export const metadata: Metadata = {
  title: "Convention Collective 3239 - Questions/Réponses | MyLMS",
  description: "Comprendre la Convention Collective Nationale 3239 des particuliers employeurs et de l'emploi à domicile. FAQ, questions fréquentes et informations essentielles pour les stagiaires.",
};

export default function ConventionCollectivePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full text-sm font-medium mb-6">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Formation Stagiaires
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Convention Collective 3239
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Tout ce que vous devez savoir sur la Convention Collective Nationale
              des particuliers employeurs et de l&apos;emploi à domicile
            </p>

            {/* Key stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-3xl font-bold">IDCC</div>
                <div className="text-blue-200">3239</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-3xl font-bold">2022</div>
                <div className="text-blue-200">Entrée en vigueur</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-3xl font-bold">3.4M</div>
                <div className="text-blue-200">Employeurs concernés</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-3xl font-bold">1.4M</div>
                <div className="text-blue-200">Salariés concernés</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introduction */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            A propos de cette ressource
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Cette application de questions-réponses a été conçue pour aider les <strong>stagiaires</strong> à
            comprendre les dispositions essentielles de la <strong>Convention Collective Nationale 3239</strong>.
            Que vous soyez assistant(e) maternel(le), garde d&apos;enfants, aide à domicile ou employé(e) familial(e),
            vous trouverez ici des réponses claires à vos questions.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              Assistants maternels
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              Gardes d&apos;enfants
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
              Aides à domicile
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
              Employés familiaux
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-pink-100 text-pink-800">
              Auxiliaires de vie
            </span>
          </div>
        </div>

        {/* Q&A Component */}
        <ConventionQA initialQuestions={questions} />

        {/* Additional resources */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-green-900">Points clés à retenir</h3>
                <ul className="mt-2 text-green-800 space-y-1">
                  <li>- Contrat de travail obligatoire</li>
                  <li>- Bulletin de salaire mensuel</li>
                  <li>- Congés payés : 2,5 jours/mois</li>
                  <li>- Prévoyance IRCEM obligatoire</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-6 border border-amber-200">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-amber-900">Attention</h3>
                <p className="mt-2 text-amber-800">
                  Les informations présentées ici sont à titre indicatif. Pour toute situation particulière,
                  consultez le texte officiel de la convention collective ou un conseiller juridique.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
