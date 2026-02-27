import { motion } from 'motion/react';
import { MapPin, Globe, Award, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="@container">
        <div className="p-4 md:p-6 lg:p-8">
          <div
            className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-center justify-center p-8 md:p-16 relative overflow-hidden"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC9K-oJF3-bufHoWUXNN5uFb-_F4Cpl53NVcJWGkfUC5nXj0n6Q1rEYv3urieTZw9A7xX6O4bXV34sqChrjZ6zIzAIuDmboZNjKbcGh9ezVSzDt1FC68zuvxh_Ab19DTve6JmN48NIDlfZc-nXfpqLETHsJoa3iTRNMd-_i5hTpj5ltx3TyxiwJo8BDPaQY9-NfHfMv_wJOb6qvM_cBT-gqIhZJ0c7Hfkt4sMocI_jYUg5aclWxDOvEFgJnRJvalWhDm6M1D1dC4__J')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30"></div>
            <div className="flex flex-col gap-4 text-center z-10 max-w-3xl">
              <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mx-auto">
                <span className="text-white text-xs font-bold uppercase tracking-wider">À Propos de Nous</span>
              </div>
              <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-[-0.02em] font-serif">
                L'Excellence Hôtelière <br /><span className="text-blue-300">Ancrée à Casablanca</span>
              </h1>
              <p className="text-slate-200 text-lg font-medium leading-relaxed max-w-2xl mx-auto">
                Elite Hospitality Consulting (SARL AU) incarne le standard international du luxe au cœur du Maroc, fusionnant tradition et rigueur opérationnelle.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <section className="px-4 py-12 md:py-20 max-w-7xl mx-auto w-full">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4 text-center max-w-3xl mx-auto">
            <h2 className="text-slate-900 text-3xl md:text-4xl font-bold tracking-tight font-serif">
              Nos Piliers Fondamentaux
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Notre approche unique repose sur trois valeurs essentielles qui garantissent le succès de chaque projet que nous entreprenons.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Value Card 1 */}
            <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="size-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-700 mb-2">
                <MapPin size={32} />
              </div>
              <h3 className="text-slate-900 text-xl font-bold font-serif">Expertise Locale</h3>
              <p className="text-slate-600 text-base leading-relaxed">
                Une connaissance profonde du marché marocain, de ses spécificités culturelles et des attentes de la clientèle locale et internationale à Casablanca.
              </p>
            </div>
            {/* Value Card 2 */}
            <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="size-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-700 mb-2">
                <Globe size={32} />
              </div>
              <h3 className="text-slate-900 text-xl font-bold font-serif">Standards Internationaux</h3>
              <p className="text-slate-600 text-base leading-relaxed">
                Des protocoles de service rigoureux alignés sur les standards des plus grands palaces du monde, garantissant une excellence opérationnelle sans faille.
              </p>
            </div>
            {/* Value Card 3 */}
            <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="size-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-700 mb-2">
                <Award size={32} />
              </div>
              <h3 className="text-slate-900 text-xl font-bold font-serif">Luxe Sur Mesure</h3>
              <p className="text-slate-600 text-base leading-relaxed">
                Des solutions stratégiques personnalisées, adaptées à l'unicité de votre établissement pour créer des expériences clients mémorables.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Spotlight Section */}
      <section className="bg-white py-16 md:py-24 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image Side */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-blue-700/10 rounded-2xl rotate-3 transition-transform group-hover:rotate-2"></div>
              <div className="relative overflow-hidden rounded-xl aspect-[3/4] shadow-2xl">
                <img
                  alt="Portrait professionnel de Madame Rkia Bouchrit"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="/rkia-bouchrit.jpg"
                />
              </div>
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur shadow-lg p-4 rounded-lg border border-slate-100">
                <p className="text-xs font-bold text-blue-700 uppercase tracking-wider mb-1">Fondatrice & Directrice Générale</p>
                <p className="text-slate-900 font-bold text-lg font-serif">Madame Rkia Bouchrit</p>
              </div>
            </div>
            {/* Content Side */}
            <div className="flex flex-col gap-8">
              <div>
                <span className="inline-block py-1 px-3 rounded bg-blue-50 text-blue-700 text-sm font-bold mb-4">Leadership Visionnaire</span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6 font-serif">
                  Une Passion pour l'Excellence
                </h2>
                <div className="space-y-6 text-lg text-slate-600">
                  <p>
                    Forte d'une carrière distinguée dans le tourisme de luxe, <strong className="text-slate-900">Madame Rkia Bouchrit</strong> apporte une vision stratégique inégalée et une passion dévorante pour l'excellence opérationnelle.
                  </p>
                  <p>
                    Son parcours, jalonné de succès au sein d'établissements prestigieux, lui a permis de développer une méthodologie unique. Elle comprend que le véritable luxe ne réside pas seulement dans l'architecture, mais dans l'art subtil du service et de l'anticipation des besoins.
                  </p>
                  <blockquote className="border-l-4 border-blue-700 pl-6 italic text-slate-700 my-8 py-2 bg-slate-50 rounded-r-lg font-serif">
                    "Mon objectif est de transformer chaque interaction en un moment d'exception, en élevant les standards de l'hospitalité marocaine au rang d'art mondial."
                  </blockquote>
                  <p>
                    Sous sa direction, Elite Hospitality Consulting guide les hôtels et palaces vers de nouveaux sommets de performance et de prestige.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-blue-700 text-white font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-800 hover:shadow-blue-500/30 transition-all">
                  Lire sa biographie complète
                </button>
                <button className="flex items-center justify-center rounded-lg h-12 px-8 border border-slate-300 text-slate-700 font-bold hover:bg-slate-50 transition-colors">
                  Voir ses réalisations
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 md:py-24 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 font-serif">Notre Histoire & Évolution</h2>
            <p className="text-slate-600">Les jalons qui ont bâti notre réputation d'excellence.</p>
          </div>
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2"></div>
            
            {/* Timeline Item 1 */}
            <div className="relative flex flex-col md:flex-row gap-8 mb-12 group">
              <div className="md:w-1/2 md:text-right md:pr-12 order-2 md:order-1">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-blue-700/30 transition-colors">
                  <span className="text-blue-700 font-bold text-lg block mb-1">2015</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 font-serif">Fondation à Casablanca</h3>
                  <p className="text-slate-600">Création de la structure SARL AU par Mme Bouchrit, avec pour mission d'apporter un conseil expert aux hôteliers locaux.</p>
                </div>
              </div>
              <div className="absolute left-[20px] md:left-1/2 top-6 -translate-x-1/2 z-10 order-1 md:order-2">
                <div className="size-10 rounded-full bg-white border-4 border-blue-700 flex items-center justify-center text-blue-700 shadow-sm">
                  <MapPin size={20} />
                </div>
              </div>
              <div className="md:w-1/2 md:pl-12 order-3 md:order-3 hidden md:block"></div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative flex flex-col md:flex-row gap-8 mb-12 group">
              <div className="md:w-1/2 md:text-right md:pr-12 order-2 md:order-1 hidden md:block"></div>
              <div className="absolute left-[20px] md:left-1/2 top-6 -translate-x-1/2 z-10 order-1 md:order-2">
                <div className="size-10 rounded-full bg-white border-4 border-slate-300 group-hover:border-blue-700 transition-colors flex items-center justify-center text-slate-500 group-hover:text-blue-700 shadow-sm">
                  <Award size={20} />
                </div>
              </div>
              <div className="md:w-1/2 md:pl-12 order-2 md:order-3 pl-12 md:pl-12">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-blue-700/30 transition-colors">
                  <span className="text-blue-700 font-bold text-lg block mb-1">2017</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 font-serif">Expansion des Services</h3>
                  <p className="text-slate-600">Intégration de l'audit qualité et des programmes de formation continue pour les équipes opérationnelles.</p>
                </div>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="relative flex flex-col md:flex-row gap-8 mb-12 group">
              <div className="md:w-1/2 md:text-right md:pr-12 order-2 md:order-1 pl-12 md:pl-0">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-blue-700/30 transition-colors">
                  <span className="text-blue-700 font-bold text-lg block mb-1">2019</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 font-serif">Partenariats Stratégiques</h3>
                  <p className="text-slate-600">Signature de collaborations internationales pour élever les standards aux normes mondiales les plus exigeantes.</p>
                </div>
              </div>
              <div className="absolute left-[20px] md:left-1/2 top-6 -translate-x-1/2 z-10 order-1 md:order-2">
                <div className="size-10 rounded-full bg-white border-4 border-slate-300 group-hover:border-blue-700 transition-colors flex items-center justify-center text-slate-500 group-hover:text-blue-700 shadow-sm">
                  <Globe size={20} />
                </div>
              </div>
              <div className="md:w-1/2 md:pl-12 order-3 md:order-3 hidden md:block"></div>
            </div>

            {/* Timeline Item 4 */}
            <div className="relative flex flex-col md:flex-row gap-8 group">
              <div className="md:w-1/2 md:text-right md:pr-12 order-2 md:order-1 hidden md:block"></div>
              <div className="absolute left-[20px] md:left-1/2 top-6 -translate-x-1/2 z-10 order-1 md:order-2">
                <div className="size-10 rounded-full bg-blue-700 border-4 border-blue-200 flex items-center justify-center text-white shadow-lg shadow-blue-700/30">
                  <Award size={20} />
                </div>
              </div>
              <div className="md:w-1/2 md:pl-12 order-2 md:order-3 pl-12 md:pl-12">
                <div className="bg-gradient-to-br from-blue-700/5 to-transparent bg-white p-6 rounded-xl shadow-md border border-blue-700/20">
                  <span className="text-blue-700 font-bold text-lg block mb-1">Aujourd'hui</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 font-serif">Leader du Conseil Luxe</h3>
                  <p className="text-slate-600">Référence incontournable au Maroc pour les établissements de prestige cherchant l'excellence absolue.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden bg-slate-900 text-white relative shadow-2xl">
          {/* Background decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-700/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center p-8 md:p-12 lg:p-16 gap-8">
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl font-bold mb-4 font-serif">Prêt à élever vos standards ?</h2>
              <p className="text-slate-300 text-lg mb-0 max-w-xl">
                Contactez notre équipe pour un audit personnalisé ou pour discuter de votre stratégie de développement à Casablanca.
              </p>
            </div>
            <div className="flex flex-col gap-3 w-full md:w-auto">
              <Link to="/contact" className="flex items-center justify-center rounded-lg h-12 px-8 bg-blue-700 text-white font-bold hover:bg-blue-600 transition-colors shadow-lg">
                <Calendar className="mr-2 w-5 h-5" />
                Prendre Rendez-vous
              </Link>
              <Link to="/contact" className="flex items-center justify-center rounded-lg h-12 px-8 bg-transparent border border-white/20 text-white font-bold hover:bg-white/10 transition-colors">
                Nous Contacter
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
