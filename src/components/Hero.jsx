import { motion } from 'framer-motion'
import { ArrowRight, Award, Clock, MapPin } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-clinical via-ivory to-teal/20" />
        {/* Decorative blurred orbs */}
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-teal/10 blur-3xl" />
        <div className="absolute -bottom-48 -left-24 w-[500px] h-[500px] rounded-full bg-clinical/60 blur-3xl" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(#263238 1px, transparent 1px), linear-gradient(90deg, #263238 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20 lg:pt-40 lg:pb-32 w-full">
        <div className="max-w-3xl">
          {/* Location overline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-px w-12 bg-teal-dark" />
            <span className="text-sm font-medium tracking-[0.2em] uppercase text-teal-dark">
              Belle Meade, Nashville
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-semibold text-slate-deep leading-[0.95] tracking-tight mb-8"
          >
            Where Science{' '}
            <span className="block mt-2">
              Meets{' '}
              <span className="italic font-light text-teal-dark">Skin.</span>
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-lg lg:text-xl text-text-primary/70 leading-relaxed max-w-xl mb-10 font-light"
          >
            A 30-year legacy of expert medical dermatology meets cutting-edge
            aesthetic innovation. Your skin deserves nothing less.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-slate-deep text-white font-medium rounded-full hover:bg-slate-deep/90 transition-all duration-300 shadow-lg shadow-slate-deep/20"
            >
              Book a Consultation
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/60 backdrop-blur-sm text-slate-deep font-medium rounded-full border border-slate-deep/10 hover:bg-white hover:border-slate-deep/20 transition-all duration-300"
            >
              Explore Services
            </a>
          </motion.div>

          {/* Quick info pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-wrap gap-6 text-sm text-text-primary/60"
          >
            <div className="flex items-center gap-2">
              <Award size={16} className="text-teal-dark" />
              <span>Board Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-teal-dark" />
              <span>Same-Week Appointments</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-teal-dark" />
              <span>Belle Meade, Nashville</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
