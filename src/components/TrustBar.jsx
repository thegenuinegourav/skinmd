import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, Users, Calendar, Star } from 'lucide-react'

const stats = [
  { icon: Calendar, value: '30+', label: 'Years of Excellence' },
  { icon: Users, value: '10,000+', label: 'Patients Served' },
  { icon: Shield, value: 'Board', label: 'Certified Experts' },
  { icon: Star, value: '4.9★', label: 'Patient Rating' },
]

export default function TrustBar() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section ref={ref} className="relative py-16 lg:py-20 bg-white border-y border-slate-deep/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-clinical mb-4">
                <stat.icon size={22} className="text-slate-deep" />
              </div>
              <div className="font-display text-3xl lg:text-4xl font-semibold text-slate-deep mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-text-primary/60 font-medium tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
