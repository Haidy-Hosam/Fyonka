import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, SparklesIcon } from 'lucide-react';
function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen overflow-hidden bg-background pt-28 lg:pt-20">
      
      {/* decorative blobs */}
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-primary-elevated/40 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-[520px] h-[520px] rounded-full bg-secondary/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[360px] h-[360px] rounded-full bg-accent-rose-gold-elevated/40 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-5rem)]">
        {/* text */}
        <motion.div
          initial={{
            opacity: 0,
            y: 24
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.9,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
          className="relative z-10">
          
          <motion.div
            initial={{
              opacity: 0,
              y: 12
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.7,
              delay: 0.1
            }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary border border-primary-elevated/40 mb-8">
            
            <SparklesIcon className="w-3.5 h-3.5 text-accent-rose-gold" />
            <span className="font-body text-xs tracking-[0.2em] uppercase text-foreground">
              Luxury Hair Care
            </span>
          </motion.div>

          <motion.h1
            initial={{
              opacity: 0,
              y: 16
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.9,
              delay: 0.2
            }}
            className="font-heading text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-foreground">
            
            Your Hair
            <br />
            Deserves{' '}
            <span className="italic text-primary font-normal">Luxury</span>
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 16
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.9,
              delay: 0.35
            }}
            className="mt-6 max-w-lg font-lora italic text-lg text-foreground-muted leading-relaxed">
            
            A delicate ritual of softness, shine, and strength — crafted for
            women who choose to love themselves a little more each day.
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
              y: 16
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.9,
              delay: 0.5
            }}
            className="mt-10 flex flex-wrap gap-3">
            
            <a
              href="#products"
              className="group inline-flex items-center gap-2 h-13 px-8 rounded-full bg-primary text-white font-body text-sm font-medium tracking-wide shadow-md hover:bg-primary-hover hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
              
              Shop Now
              <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center h-13 px-8 rounded-full bg-transparent text-foreground font-body text-sm font-medium tracking-wide border border-tertiary hover:bg-secondary hover:border-primary transition-all duration-300">
              
              Explore Collection
            </a>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              duration: 1,
              delay: 0.7
            }}
            className="mt-12 flex items-center gap-8">
            
            <div>
              <div className="font-heading text-3xl text-foreground">10k+</div>
              <div className="font-body text-xs tracking-wider uppercase text-foreground-muted mt-1">
                Happy Women
              </div>
            </div>
            <div className="w-px h-10 bg-primary-elevated" />
            <div>
              <div className="font-heading text-3xl text-foreground">4.9</div>
              <div className="font-body text-xs tracking-wider uppercase text-foreground-muted mt-1">
                Avg. Rating
              </div>
            </div>
            <div className="w-px h-10 bg-primary-elevated" />
            <div>
              <div className="font-heading text-3xl text-foreground">100%</div>
              <div className="font-body text-xs tracking-wider uppercase text-foreground-muted mt-1">
                Sulfate Free
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* image */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.96
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            duration: 1.1,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
          className="relative">
          
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-lg">
            <img
              src="/Jenta-Plan-Post-1-4k-1771002474690.png"
              alt="Fyonka luxury hair care collection"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1.2s] ease-out" />
            
          </div>

          {/* floating badge */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              delay: 0.9
            }}
            className="absolute -bottom-6 -left-6 bg-background rounded-lg shadow-md p-5 border border-primary-elevated/40 max-w-[200px]">
            
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-accent-rose-gold animate-pulse" />
              <span className="font-body text-xs uppercase tracking-wider text-foreground-muted">
                Bestseller
              </span>
            </div>
            <p className="font-heading text-base text-foreground leading-snug">
              The Complete Ritual Set
            </p>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              delay: 1.05
            }}
            className="absolute -top-6 -right-6 lg:right-0 bg-primary rounded-full shadow-md w-28 h-28 flex flex-col items-center justify-center text-white">
            
            <span className="font-heading text-2xl italic">New</span>
            <span className="font-body text-[10px] tracking-[0.2em] uppercase mt-1">
              Collection
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>);

}
export default Hero;
