import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, Check, Verified, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/60 z-10"></div>
          <img
            alt="Luxury hotel lobby with Moroccan architecture and warm lighting"
            className="h-full w-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsmIV47Q6VJ_M0TFxZ_0DF0kS8PEzDaXgn3tUeWPC7g_LkHDGCtz02Y8Jvtp8E_W09zfpgIR-PpVe8Fl3MRSrC-lnapwBt570Ua_6bGNED-eGBXN3nFvlgpvbGhti3PK3ydEk9c1g5h8rEQhs9i6EigV9qGLmh_ZGYLcL1Zg_2bLkPQcS1vISu0EWer86IBYlsY-NqZYRwgmrWSPrYzLINYU-1epz0XGoJ5n38OTv28Uln1GN0aRtE3ktCmTUFDaBLTsAwusRSA96z"
          />
        </div>
        <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 border border-gold/50 rounded-full bg-slate-900/40 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-gold mr-2 animate-pulse"></span>
              <span className="text-gold text-xs font-bold tracking-widest uppercase">
                Conseil Premium à Casablanca
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-white leading-tight tracking-tight mb-6 drop-shadow-lg font-serif">
              L'Excellence au Service de <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-200">
                l'Hospitalité Marocaine
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-200 font-light leading-relaxed mb-10">
              Élever les standards de l'hôtellerie de luxe à Casablanca et au-delà grâce à un conseil opérationnel expert et un développement stratégique.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/services"
                className="w-full sm:w-auto h-12 px-8 rounded bg-gold text-slate-900 text-base font-bold hover:bg-white transition-colors duration-300 flex items-center justify-center gap-2"
              >
                <span>Découvrir Notre Expertise</span>
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/about"
                className="w-full sm:w-auto h-12 px-8 rounded border border-white/30 bg-white/10 backdrop-blur-sm text-white text-base font-bold hover:bg-white/20 transition-colors duration-300 flex items-center justify-center"
              >
                Notre Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* Brand Strip */}
      <div className="bg-slate-900 py-12 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-white text-xl font-serif italic">La Mamounia</div>
            <div className="text-white text-xl font-serif italic">Royal Mansour</div>
            <div className="text-white text-xl font-serif italic">Sofitel Luxury</div>
            <div className="text-white text-xl font-serif italic">Four Seasons</div>
          </div>
        </div>
      </div>

      {/* Expertise Preview */}
      <section className="py-20 bg-slate-50 relative">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-50 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-gold font-bold tracking-widest text-sm uppercase mb-3">
              NOTRE EXPERTISE
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 font-serif">
              Des solutions complètes pour le marché du luxe
            </h3>
            <p className="text-slate-600">
              Nous comblons le fossé entre l'hospitalité traditionnelle marocaine et les standards internationaux de luxe.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-gold/30 transition-all duration-300">
              <div className="size-14 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-6 group-hover:bg-blue-700 group-hover:text-white transition-colors duration-300">
                <Verified size={32} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3 font-serif">Audit Opérationnel</h4>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Analyse approfondie et optimisation des opérations hôtelières pour garantir les standards 5 étoiles. Nous identifions les goulots d'étranglement et mettons en œuvre des flux de travail efficaces.
              </p>
            </div>
            {/* Card 2 */}
            <div className="group bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-gold/30 transition-all duration-300">
              <div className="size-14 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-6 group-hover:bg-blue-700 group-hover:text-white transition-colors duration-300">
                <TrendingUp size={32} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3 font-serif">Développement Stratégique</h4>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Analyse de marché et stratégie à long terme pour les propriétés de luxe nouvelles et existantes. Positionnement de votre marque pour un ROI maximal sur le marché compétitif du Maghreb.
              </p>
            </div>
            {/* Card 3 */}
            <div className="group bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-gold/30 transition-all duration-300">
              <div className="size-14 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-6 group-hover:bg-blue-700 group-hover:text-white transition-colors duration-300">
                <Users size={32} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3 font-serif">Gestion des Talents</h4>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Programmes de formation spécialisés pour élever la qualité de service. Nous cultivons une culture de l'excellence au sein de votre personnel, de la réception à l'intendance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-gold rounded-tl-3xl z-0"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-blue-700 rounded-br-3xl z-0"></div>
              <img
                alt="Modern Moroccan interior design detail"
                className="relative z-10 rounded-lg shadow-2xl w-full object-cover aspect-[4/3]"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRNryjfqRIdriLS0yNAX2BRTl46XOMfsIabOeRynw4-Y3x61pBdPPbAQcAxkz8lZFyiUkc4190n49Lflpwi7J74cTdI4DXCqfDKrkMEYIbi1_45xN8eZIZKR6UcxBOZ8FJJQpLC_62EYrUwbYhSubYUdO1gvfLjrRPVcz5QW3DIPx92wZt-gLTokVGUTf3Tw4uHA7mBvsHMnawo7T0uWQsMXcUFCKH4P182Kkoe27lRAQaLgetsMFfxMMyZLXGE3TDqyTb95jq3ocu"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-gold font-bold tracking-widest text-sm uppercase mb-3">À PROPOS</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight font-serif">
                Enraciné dans la Tradition,<br />
                Guidé par l'Excellence
              </h3>
              <p className="text-slate-600 mb-6 text-lg">
                Basé au cœur de Casablanca, Elite Hospitality Consulting est le partenaire privilégié des établissements de luxe cherchant à affiner leur expérience client.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Nous comprenons que le véritable luxe réside dans les détails. Notre équipe apporte des décennies d'expérience internationale combinée à un profond respect pour l'héritage culturel marocain. Nous ne nous contentons pas de conseiller ; nous nous associons à vous pour créer des moments inoubliables pour vos clients.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-blue-700 mt-1">public</span>
                  <div>
                    <h5 className="font-bold text-slate-900">Standards Mondiaux</h5>
                    <p className="text-xs text-slate-500">Cadres de classe mondiale</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-blue-700 mt-1">mosque</span>
                  <div>
                    <h5 className="font-bold text-slate-900">Héritage Local</h5>
                    <p className="text-xs text-slate-500">Charme marocain authentique</p>
                  </div>
                </div>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center justify-center h-12 px-8 rounded bg-slate-900 text-white text-sm font-bold hover:bg-blue-700 transition-colors duration-300"
              >
                Plus d'infos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-900 mix-blend-multiply"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'none\\' fill-rule=\\'evenodd\\'%3E%3Cg fill=\\'%23ffffff\\' fill-opacity=\\'1\\'%3E%3Cpath d=\\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }}></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-serif">Prêt à sublimer votre établissement ?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Discutons de la transformation de votre vision en une expérience client exceptionnelle.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto h-14 px-8 rounded bg-white text-blue-700 text-base font-bold hover:bg-gold hover:text-slate-900 transition-colors duration-300 shadow-xl flex items-center justify-center"
            >
              Planifier une Consultation
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto h-14 px-8 rounded border border-white text-white text-base font-bold hover:bg-white/10 transition-colors duration-300 flex items-center justify-center"
            >
              Contacter le Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
