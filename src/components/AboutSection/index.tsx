import React from 'react';
import { motion } from 'framer-motion';
import { LeafIcon, HeartIcon, GemIcon } from 'lucide-react';
const pillars = [
{
  icon: LeafIcon,
  title: 'Botanical care',
  description:
  'Sulfate & sodium-free, infused with rose and silk botanicals.'
},
{
  icon: HeartIcon,
  title: 'A daily ritual',
  description: 'Designed to feel like a moment of self-love, not a chore.'
},
{
  icon: GemIcon,
  title: 'Salon-grade',
  description:
  'Professional formulas refined for at-home softness and shine.'
}];

function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full bg-background-muted py-24 lg:py-32 overflow-hidden">
      
      <div className="absolute top-20 right-0 w-80 h-80 rounded-full bg-primary-elevated/30 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{
            opacity: 0,
            x: -30
          }}
          whileInView={{
            opacity: 1,
            x: 0
          }}
          viewport={{
            once: true,
            margin: '-80px'
          }}
          transition={{
            duration: 0.9
          }}
          className="relative">
          
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-md">
            <img
              src="/Jenta-Plan-Post-9-4k-1771002557370.png"
              alt="Fyonka collection on marble"
              className="w-full h-full object-cover" />
            
          </div>
          <div className="absolute -bottom-8 -right-8 w-44 h-44 rounded-full bg-secondary border border-primary-elevated/40 flex flex-col items-center justify-center text-center px-4 shadow-sm">
            <span className="font-heading italic text-2xl text-primary leading-none">
              Est.
            </span>
            <span className="font-heading text-3xl text-foreground mt-1">
              2024
            </span>
            <span className="font-body text-[10px] tracking-[0.2em] uppercase text-foreground-muted mt-1">
              Cairo · Egypt
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            x: 30
          }}
          whileInView={{
            opacity: 1,
            x: 0
          }}
          viewport={{
            once: true,
            margin: '-80px'
          }}
          transition={{
            duration: 0.9,
            delay: 0.1
          }}>
          
          <span className="font-body text-xs uppercase tracking-[0.3em] text-primary">
            Our Story
          </span>
          <h2 className="mt-4 font-heading text-4xl md:text-5xl leading-tight text-foreground">
            Quiet luxury for{' '}
            <span className="italic text-primary font-normal">
              every strand
            </span>
            .
          </h2>
          <p className="mt-6 font-body text-base text-foreground-muted leading-relaxed max-w-xl">
            Fyonka was born in Cairo from a simple belief — that softness is a
            form of strength. Each product in our collection is a small love
            letter to women who choose themselves, blending salon-grade
            performance with the calm of a slow morning ritual.
          </p>
          <p className="mt-4 font-lora italic text-lg text-foreground leading-relaxed max-w-xl">
            Healthy, shiny, confident hair — wrapped in a ribbon of pink.
          </p>

          <div className="mt-10 grid sm:grid-cols-3 gap-6">
            {pillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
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
                    duration: 0.6,
                    delay: 0.2 + i * 0.1
                  }}
                  className="group">
                  
                  <div className="w-11 h-11 rounded-full bg-secondary border border-primary-elevated/40 flex items-center justify-center text-primary mb-3 transition-all duration-500 group-hover:bg-primary group-hover:text-white group-hover:scale-110">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-lg text-foreground mb-1">
                    {p.title}
                  </h3>
                  <p className="font-body text-xs text-foreground-muted leading-relaxed">
                    {p.description}
                  </p>
                </motion.div>);

            })}
          </div>
        </motion.div>
      </div>
    </section>);

}
export default AboutSection;
