import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  StarIcon,
  QuoteIcon } from
'lucide-react';
const testimonials = [
{
  name: 'Yara Mostafa',
  role: 'Cairo, Egypt',
  avatar:
  'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=200&h=200&fit=crop',
  rating: 5,
  quote:
  'Fyonka made wash day feel like a tiny spa moment. My curls have never been this soft and shiny — and the packaging is too beautiful to hide in a cabinet.'
},
{
  name: 'Hana Adel',
  role: 'Alexandria, Egypt',
  avatar:
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
  rating: 5,
  quote:
  'I switched from a luxury European brand and I am never going back. The serum gives me that mirror-shine finish I used to only get from the salon.'
},
{
  name: 'Layla Hassan',
  role: 'Riyadh, KSA',
  avatar:
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop',
  rating: 5,
  quote:
  'The cream bath is everything. After one use my ends felt completely revived — and the rose scent lingers in the softest, most feminine way.'
}];

function Testimonials() {
  const [idx, setIdx] = useState(0);
  const t = testimonials[idx];
  const next = () => setIdx((i) => (i + 1) % testimonials.length);
  const prev = () =>
  setIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  return (
    <section className="relative w-full bg-background py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-1/2 -left-32 w-[420px] h-[420px] rounded-full bg-secondary/80 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-[420px] h-[420px] rounded-full bg-primary-elevated/30 blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.8
          }}>
          
          <span className="font-body text-xs uppercase tracking-[0.3em] text-primary">
            Loved by women
          </span>
          <h2 className="mt-4 font-heading text-4xl md:text-5xl leading-tight text-foreground">
            Soft words from{' '}
            <span className="italic text-primary font-normal">
              our community
            </span>
          </h2>
        </motion.div>

        <div className="relative mt-16">
          <QuoteIcon className="w-12 h-12 text-primary-elevated/60 mx-auto mb-6" />
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{
                opacity: 0,
                y: 16
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -16
              }}
              transition={{
                duration: 0.5
              }}>
              
              <p className="font-lora italic text-2xl md:text-3xl leading-relaxed text-foreground max-w-3xl mx-auto">
                “{t.quote}”
              </p>

              <div className="mt-8 flex flex-col items-center gap-3">
                <div className="flex items-center gap-1 text-accent-rose-gold">
                  {Array.from({
                    length: t.rating
                  }).map((_, i) =>
                  <StarIcon key={i} className="w-4 h-4 fill-current" />
                  )}
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-primary-elevated" />
                  
                  <div className="text-left">
                    <div className="font-heading text-lg text-foreground">
                      {t.name}
                    </div>
                    <div className="font-body text-xs tracking-wide uppercase text-foreground-muted">
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full bg-background border border-primary-elevated/40 text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 flex items-center justify-center">
              
              <ChevronLeftIcon className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) =>
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === idx ? 'w-8 bg-primary' : 'w-1.5 bg-primary-elevated'}`} />

              )}
            </div>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full bg-background border border-primary-elevated/40 text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 flex items-center justify-center">
              
              <ChevronRightIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>);

}
export default Testimonials;