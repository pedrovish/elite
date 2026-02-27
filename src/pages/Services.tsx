import { motion } from 'motion/react';
import { GraduationCap, Briefcase, ShoppingBag, PenTool, Check, ArrowRight, Award, Users, TrendingUp, Handshake } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <section className="relative bg-slate-900 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60 z-10"></div>
          <img
            alt="Luxury hotel lobby interior with warm lighting"
            className="h-full w-full object-cover object-center"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBC-ObjkK67X4OT1QU4aSPTTIKblddIgkoaSOLh58U6qOZkCSATMqKQoTW7fZzXa-njkrXPTbSoj6llfNBXxaXzWb7lkExG3JtMc4Wu7d3vP68Q0SzvGD7AUVzZy5lXAy1IajZvUiXVtE677v0Ukx628yZoUPTNoSOUF06lWQaHg3N99tWdGkCOgvbsynO8yoD7hYpeyZJSJvf1vcr0ko0Zyw3eqQuB_n72fwx4tjhIRadQlOMVKRhSbqbqZZ51rw3w56FIG6dwgG85"
          />
        </div>
        <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 border border-gold/30 text-gold mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-wider">Excellence & Luxe</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6 tracking-tight font-serif">
              L'Art de l'Hospitalité <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">Marocaine Réinventé</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl font-light">
              Nous élevons les standards de votre établissement grâce à une expertise inégalée en formation, conseil stratégique et solutions appropriées.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#services-grid" className="flex items-center justify-center rounded-lg h-12 px-8 bg-blue-700 hover:bg-blue-800 text-white text-base font-bold transition-all shadow-lg shadow-blue-700/25 border border-transparent hover:scale-105">
                Découvrir nos solutions
              </a>
              <Link to="/contact" className="flex items-center justify-center rounded-lg h-12 px-8 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 text-base font-bold transition-all hover:scale-105">
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Grid */}
      <section id="services-grid" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-blue-700 font-bold tracking-widest uppercase text-sm mb-3">Nos Domaines d'Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 font-serif">Des Solutions Complètes pour l'Hôtellerie de Luxe</h3>
            <div className="h-1 w-20 bg-gold mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {/* Service Card 1: Formation */}
            <div className="group relative flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-700 group-hover:bg-gold transition-colors duration-300"></div>
              <div className="p-8 flex flex-col h-full">
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 rounded-lg bg-blue-50 text-blue-700 group-hover:text-gold transition-colors">
                    <GraduationCap size={40} strokeWidth={1.5} />
                  </div>
                  <span className="text-slate-300 text-6xl font-black opacity-20 select-none font-serif">01</span>
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors font-serif">Formation & Coaching</h4>
                <p className="text-slate-600 mb-6 flex-grow leading-relaxed">Formation professionnelle académique dans le secteur de l’hospitalité visant l'excellence opérationnelle et le raffinement du service.</p>
                <ul className="space-y-2 mb-8 border-t border-slate-100 pt-6">
                  <li className="flex items-center gap-3 text-sm text-slate-600"><Check className="text-gold w-5 h-5" />Coaching & Accompagnement</li>
                  <li className="flex items-center gap-3 text-sm text-slate-600"><Check className="text-gold w-5 h-5" />Excellence du Service</li>
                  <li className="flex items-center gap-3 text-sm text-slate-600"><Check className="text-gold w-5 h-5" />Leadership Hôtelier</li>
                </ul>
              </div>
            </div>
            {/* Service Card 2: Conseil */}
            <div className="group relative flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-700 group-hover:bg-gold transition-colors duration-300"></div>
              <div className="p-8 flex flex-col h-full">
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 rounded-lg bg-blue-50 text-blue-700 group-hover:text-gold transition-colors">
                    <Briefcase size={40} strokeWidth={1.5} />
                  </div>
                  <span className="text-slate-300 text-6xl font-black opacity-20 select-none font-serif">02</span>
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors font-serif">Prestations de Services Divers</h4>
                <p className="text-slate-600 mb-6 flex-grow leading-relaxed">Une gamme complète de services opérationnels pour assurer la gestion et la tenue parfaite de vos établissements de prestige.</p>
                <ul className="space-y-2 mb-8 border-t border-slate-100 pt-6">
                  <li className="flex items-center gap-3 text-sm text-slate-600"><Check className="text-gold w-5 h-5" />Nettoyage professionnel de luxe</li>
                  <li className="flex items-center gap-3 text-sm text-slate-600"><Check className="text-gold w-5 h-5" />Événementiel & Traiteur</li>
                  <li className="flex items-center gap-3 text-sm text-slate-600"><Check className="text-gold w-5 h-5" />Gestion Hôtelière & Riads</li>
                </ul>
              </div>
            </div>
            {/* Service Card 3: Vente */}
            <div className="group relative flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-700 group-hover:bg-gold transition-colors duration-300"></div>
              <div className="p-8 flex flex-col h-full">
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 rounded-lg bg-blue-50 text-blue-700 group-hover:text-gold transition-colors">
                    <ShoppingBag size={40} strokeWidth={1.5} />
                  </div>
                  <span className="text-slate-300 text-6xl font-black opacity-20 select-none font-serif">03</span>
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors font-serif">Vente & Équipements</h4>
                <p className="text-slate-600 mb-6 flex-grow leading-relaxed">Fourniture de matériel industriel et d'équipements spécialisés sélectionnés pour les exigences du secteur du luxe.</p>
                <ul className="space-y-2 mb-8 border-t border-slate-100 pt-6">
                  <li className="flex items-center gap-3 text-sm text-slate-600"><Check className="text-gold w-5 h-5" />Matériel de Nettoyage Industriel</li>
                  <li className="flex items-center gap-3 text-sm text-slate-600"><Check className="text-gold w-5 h-5" />Produits d’Entretien Professionnels</li>
                  <li className="flex items-center gap-3 text-sm text-slate-600"><Check className="text-gold w-5 h-5" />Équipements Hôtels & Riads</li>
                </ul>
              </div>
            </div>
            {/* Service Card 4: Aménagement */}
            <div className="group relative flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-700 group-hover:bg-gold transition-colors duration-300"></div>
              <div className="p-8 flex flex-col h-full">
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 rounded-lg bg-blue-50 text-blue-700 group-hover:text-gold transition-colors">
                    <PenTool size={40} strokeWidth={1.5} />
                  </div>
                  <span className="text-slate-300 text-6xl font-black opacity-20 select-none font-serif">04</span>
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors font-serif">Aménagement</h4>
                <p className="text-slate-600 mb-6 flex-grow leading-relaxed">Solutions d'aménagement sur mesure pour transformer vos Hôtels, Riads et Maisons d’Hôtes en havres d'exception.</p>
                <ul className="space-y-2 mb-8 border-t border-slate-100 pt-6">
                  <li className="flex items-center gap-3 text-sm text-slate-600"><Check className="text-gold w-5 h-5" />Conception d'Espaces</li>
                  <li className="flex items-center gap-3 text-sm text-slate-600"><Check className="text-gold w-5 h-5" />Rénovation & Design</li>
                  <li className="flex items-center gap-3 text-sm text-slate-600"><Check className="text-gold w-5 h-5" />Optimisation des Volumes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Feature Section */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 space-y-8">
              <div>
                <h2 className="text-gold font-bold tracking-widest uppercase text-sm mb-3">Notre Approche</h2>
                <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 font-serif">Votre partenaire de référence en conseil hôtelier</h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Chez Elite Hospitality Consulting, nous comprenons que chaque détail compte. Notre méthodologie repose sur une analyse approfondie de vos besoins spécifiques pour déployer des solutions sur mesure.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="shrink-0 size-12 rounded-full bg-slate-50 flex items-center justify-center text-blue-700">
                    <Award size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Qualité Premium</h4>
                    <p className="text-sm text-slate-500">Standards internationaux les plus stricts.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 size-12 rounded-full bg-slate-50 flex items-center justify-center text-blue-700">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Experts Dédiés</h4>
                    <p className="text-sm text-slate-500">Une équipe de consultants chevronnés.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 size-12 rounded-full bg-slate-50 flex items-center justify-center text-blue-700">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">ROI Mesurable</h4>
                    <p className="text-sm text-slate-500">Amélioration tangible des performances.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 size-12 rounded-full bg-slate-50 flex items-center justify-center text-blue-700">
                    <Handshake size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Partenariat Durable</h4>
                    <p className="text-sm text-slate-500">Accompagnement sur le long terme.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  alt="Famille accueillie dans un Riad traditionnel"
                  className="w-full aspect-[4/3] object-cover"
                  src="/approche.jpg"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                  <p className="text-white italic text-lg font-serif">"L'hospitalité n'est pas seulement un service, c'est un art de vivre."</p>
                </div>
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/10 rounded-full blur-2xl -z-10"></div>
              <div className="absolute -top-6 -left-6 w-40 h-40 bg-blue-700/10 rounded-full blur-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-blue-700 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6 font-serif">Prêt à transformer votre établissement ?</h2>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Contactez-nous dès aujourd'hui pour discuter de vos besoins et obtenir un devis personnalisé pour nos services de consulting.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="w-full sm:w-auto flex items-center justify-center rounded-lg h-14 px-8 bg-white text-blue-700 text-base font-bold shadow-xl hover:bg-slate-50 transition-colors">
              Demander un audit gratuit
            </Link>
            <Link to="/contact" className="w-full sm:w-auto flex items-center justify-center rounded-lg h-14 px-8 bg-transparent border-2 border-white text-white text-base font-bold hover:bg-white/10 transition-colors">
              Nous appeler
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
