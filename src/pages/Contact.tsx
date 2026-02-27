import { MapPin, Phone, Mail, ArrowRight, ChevronDown } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-slate-50 min-h-screen flex flex-col text-slate-900">
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {/* Header Section */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-blue-700 font-bold tracking-wide uppercase text-sm mb-3">Contactez-nous</h2>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6 font-serif">
            Élevons vos standards d'excellence
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
            Prêt à redéfinir le luxe ? Notre équipe d'experts est à votre disposition pour transformer votre vision hôtelière en une réalité exceptionnelle à Casablanca et au-delà.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-slate-100">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Nom */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-900" htmlFor="name">
                    Nom complet
                  </label>
                  <div className="relative">
                    <input
                      className="w-full h-12 pl-4 pr-4 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none transition-colors"
                      id="name"
                      placeholder="Votre nom"
                      type="text"
                    />
                  </div>
                </div>
                {/* Email */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-900" htmlFor="email">
                    Email professionnel
                  </label>
                  <div className="relative">
                    <input
                      className="w-full h-12 pl-4 pr-4 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none transition-colors"
                      id="email"
                      placeholder="nom@entreprise.com"
                      type="email"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Téléphone */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-900" htmlFor="phone">
                    Téléphone
                  </label>
                  <div className="relative">
                    <input
                      className="w-full h-12 pl-4 pr-4 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none transition-colors"
                      id="phone"
                      placeholder="+212 6..."
                      type="tel"
                    />
                  </div>
                </div>
                {/* Sujet */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-900" htmlFor="subject">
                    Sujet
                  </label>
                  <div className="relative">
                    <select
                      className="w-full h-12 pl-4 pr-10 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none transition-colors appearance-none"
                      id="subject"
                    >
                      <option>Consulting Stratégique</option>
                      <option>Gestion Opérationnelle</option>
                      <option>Formation & Recrutement</option>
                      <option>Autre demande</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-500">
                      <ChevronDown size={16} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-900" htmlFor="message">
                  Votre message
                </label>
                <textarea
                  className="w-full p-4 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 outline-none transition-colors resize-none"
                  id="message"
                  placeholder="Décrivez brièvement votre projet..."
                  rows={4}
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  className="group w-full md:w-auto min-w-[200px] inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-8 rounded-lg transition-all shadow-lg shadow-blue-700/25"
                  type="button"
                >
                  <span>Envoyer la demande</span>
                  <ArrowRight className="text-lg group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Info & Map */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Contact Info Cards */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6 font-serif">Nos Coordonnées</h3>
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 size-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-700">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Notre Bureau</p>
                    <p className="text-slate-600 mt-1 leading-relaxed">
                      61, Av Lalla Yacout,<br />Casablanca, Maroc
                    </p>
                  </div>
                </div>
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 size-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-700">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Téléphone</p>
                    <p className="text-slate-600 mt-1">
                      +212 5 22 00 00 00
                    </p>
                    <p className="text-xs text-slate-400 mt-1">Lun-Ven, 9h - 18h</p>
                  </div>
                </div>
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 size-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-700">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Email</p>
                    <p className="text-slate-600 mt-1">
                      contact@elitehospitality.ma
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="w-full h-[320px] rounded-2xl overflow-hidden shadow-md border border-slate-200 relative group">
              <div className="w-full h-full bg-slate-200">
                <iframe
                  allowFullScreen
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.846465494165!2d-7.618036024103138!3d33.59265494236056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d29d470659c3%3A0x6295574514578848!2s61%20Av.%20Lalla%20Yacout%2C%20Casablanca%2020000%2C%20Morocco!5e0!3m2!1sen!2sus!4v1715428384013!5m2!1sen!2sus"
                  style={{ border: 0, filter: 'grayscale(100%) contrast(1.2) opacity(0.8)' }}
                  title="Emplacement du bureau Elite Hospitality à Casablanca"
                  width="100%"
                >
                </iframe>
              </div>
              {/* Overlay for aesthetic tinting */}
              <div className="absolute inset-0 bg-blue-900/10 pointer-events-none mix-blend-overlay"></div>
            </div>

            {/* Simple quote */}
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
              <p className="text-blue-700 font-medium text-sm italic font-serif">
                "L'excellence n'est pas un acte, mais une habitude. Redéfinissons ensemble l'hospitalité."
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
