import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Stethoscope, Syringe, Sparkles, ArrowUpRight } from 'lucide-react'

const services = [
  {
    icon: Stethoscope,
    title: 'Medical Dermatology',
    description:
      'Comprehensive skin health from cancer screenings and mole evaluations to treating acne, eczema, psoriasis, and other complex conditions.',
    treatments: ['Skin Cancer Screenings', 'Acne Treatment', 'Eczema & Psoriasis', 'Mole Evaluation'],
    accent: 'bg-clinical',
  },
  {
    icon: Syringe,
    title: 'Injectables',
    description:
      'Artful facial rejuvenation with precise Botox, dermal fillers, and facial balancing techniques for natural, refreshed results.',
    treatments: ['Botox & Dysport', 'Dermal Fillers', 'Facial Balancing', 'Lip Enhancement'],
    accent: 'bg-teal/30',
  },
  {
    icon: Sparkles,
    title: 'Advanced Aesthetics',
    description:
      'State-of-the-art treatments combining medical expertise with aesthetic precision to reveal your most radiant, youthful skin.',
    treatments: ['DiamondGlow', 'Chemical Peels', 'Laser Resurfacing', 'Microneedling'],
    accent: 'bg-clinical',
  },
]

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" ref={ref} className="relative py-24 lg:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-8 bg-teal-dark" />
            <span className="text-sm font-medium tracking-[0.2em] uppercase text-teal-dark">
              Our Expertise
            </span>
            <div className="h-px w-8 bg-teal-dark" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl font-semibold text-slate-deep leading-tight">
            Comprehensive Skin Care,{' '}
            <span className="italic font-light text-teal-dark">Elevated.</span>
          </h2>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className="group relative bg-white rounded-3xl p-8 lg:p-10 border border-slate-deep/5 hover:border-teal/40 hover:shadow-xl hover:shadow-teal/5 transition-all duration-500"
            >
              {/* Icon */}
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${service.accent} mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <service.icon size={26} className="text-slate-deep" />
              </div>

              {/* Content */}
              <h3 className="font-display text-2xl lg:text-[1.7rem] font-semibold text-slate-deep mb-4 leading-snug">
                {service.title}
              </h3>
              <p className="text-text-primary/60 leading-relaxed mb-6 font-light">
                {service.description}
              </p>

              {/* Treatment tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {service.treatments.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs font-medium bg-ivory rounded-full text-text-primary/70 border border-slate-deep/5"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Link */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-deep group-hover:text-teal-dark transition-colors duration-300"
              >
                Learn More
                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
