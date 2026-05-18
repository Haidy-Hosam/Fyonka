import React from 'react';
import { motion } from 'framer-motion';
import {
  LeafIcon,
  SparklesIcon,
  GiftIcon,
  TruckIcon,
  ShieldCheckIcon,
  FlowerIcon } from
'lucide-react';
const features = [
{
  icon: LeafIcon,
  title: 'Premium ingredients',
  description:
  'Sulfate-free, sodium-free, and infused with botanical extracts.'
},
{
  icon: SparklesIcon,
  title: 'Salon-quality results',
  description: 'Professional-grade formulas crafted for at-home shine.'
},
{
  icon: GiftIcon,
  title: 'Elegant packaging',
  description:
  'Every bottle arrives ribbon-wrapped, ready to gift or be gifted.'
},
{
  icon: TruckIcon,
  title: 'Fast delivery',
  description: 'Same-week shipping across Egypt with care-packed parcels.'
},
{
  icon: ShieldCheckIcon,
  title: 'Trusted quality',
  description: 'Dermatologist-friendly and tested on every hair texture.'
},
{
  icon: FlowerIcon,
  title: 'A feminine ritual',
  description:
  'Designed to feel less like a routine and more like a small luxury.'
}];

function WhyChooseUs() {
  return (
    <section className="relative w-full bg-background-muted py-24 lg:py-32 overflow-hidden">
      <div className="absolute -top-32 right-1/3 w-96 h-96 rounded-full bg-accent-rose-gold-elevated/30 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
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
          }}
          className="text-center max-w-2xl mx-auto">
          
          <span className="font-body text-xs uppercase tracking-[0.3em] text-primary">
            Why Fyonka
          </span>
          <h2 className="mt-4 font-heading text-4xl md:text-5xl leading-tight text-foreground">
            Crafted with{' '}
            <span className="italic text-primary font-normal">intention</span>,
            loved with ease.
          </h2>
        </motion.div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{
                  opacity: 0,
                  y: 24
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={{
                  once: true,
                  margin: '-60px'
                }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.08
                }}
                className="group relative bg-background rounded-lg p-8 border border-primary-elevated/20 hover:border-primary-elevated/60 hover:shadow-md transition-all duration-500 hover:-translate-y-1">
                
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center text-primary border border-primary-elevated/40 transition-all duration-500 group-hover:bg-primary group-hover:text-white group-hover:scale-110">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="mt-6 font-heading text-xl text-foreground">
                  {f.title}
                </h3>
                <p className="mt-2 font-body text-sm text-foreground-muted leading-relaxed">
                  {f.description}
                </p>
                <span className="absolute top-6 right-6 font-heading italic text-foreground-subtle/40 text-3xl">
                  0{i + 1}
                </span>
              </motion.div>);

          })}
        </div>
      </div>
    </section>);

}
export default WhyChooseUs;