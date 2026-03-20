import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    quote:
      "If I could give 20 stars I would... I travel from several states away just to see them.",
    author: 'Verified Patient',
    role: '',
  },
  {
    quote:
      "Open, modern and feels up to date... I'd highly recommend SkinMD.",
    author: 'Randy W.',
    role: 'Designer',
  },
  {
    quote:
      'Professional and personable... always felt well taken care of.',
    author: 'Donna B.',
    role: '',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section
      id="testimonials"
      ref={ref}
      className="relative py-24 lg:py-32 bg-clinical/40 overflow-hidden"
    >
      {/* Decorative blurs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-teal/10 blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-clinical blur-3xl translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-8 bg-teal-dark" />
            <span className="text-sm font-medium tracking-[0.2em] uppercase text-teal-dark">
              Patient Stories
            </span>
            <div className="h-px w-8 bg-teal-dark" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl font-semibold text-slate-deep">
            Trusted by{' '}
            <span className="italic font-light text-teal-dark">Thousands.</span>
          </h2>
        </motion.div>

        {/* Carousel card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative bg-white rounded-3xl p-10 lg:p-16 shadow-lg shadow-slate-deep/5 border border-slate-deep/5">
            <Quote size={48} className="text-teal/40 mb-8" />

            <div className="min-h-[140px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  <blockquote className="font-display text-2xl lg:text-3xl text-slate-deep leading-relaxed font-medium mb-8">
                    &ldquo;{testimonials[current].quote}&rdquo;
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-teal/30 flex items-center justify-center">
                      <span className="font-display font-semibold text-slate-deep text-sm">
                        {testimonials[current].author.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-slate-deep">
                        {testimonials[current].author}
                      </div>
                      {testimonials[current].role && (
                        <div className="text-sm text-text-primary/50">
                          {testimonials[current].role}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation controls */}
            <div className="flex items-center justify-between mt-10 pt-8 border-t border-slate-deep/5">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === current
                        ? 'w-8 bg-teal-dark'
                        : 'w-2 bg-slate-deep/15'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  className="p-2 rounded-full border border-slate-deep/10 hover:bg-clinical transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={18} className="text-slate-deep" />
                </button>
                <button
                  onClick={next}
                  className="p-2 rounded-full border border-slate-deep/10 hover:bg-clinical transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={18} className="text-slate-deep" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
