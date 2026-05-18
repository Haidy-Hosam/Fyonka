import React from 'react';
import { motion } from 'framer-motion';
import { InstagramIcon, HeartIcon } from 'lucide-react';
const posts = [
  "/Jenta-Plan-Post-3-4k-1771000846174.png",
  "/Jenta-Plan-Post-3-4k-1771002207662.png",
  "/Jenta-Plan-Post-3-4k-1771000846174.png",
  "/Jenta-Plan-Post-3-4k-1771002207662.png",
  "/Jenta-Plan-Post-3-4k-1771000846174.png",
  "/Jenta-Plan-Post-3-4k-1771002207662.png"
];







function InstagramSection() {
  return (
    <section className="relative w-full bg-background-muted py-24 lg:py-32 overflow-hidden">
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
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          
          <div>
            <span className="font-body text-xs uppercase tracking-[0.3em] text-primary">
              @fyonkastore
            </span>
            <h2 className="mt-4 font-heading text-4xl md:text-5xl leading-tight text-foreground max-w-xl">
              Step inside our{' '}
              <span className="italic text-primary font-normal">
                pink world
              </span>
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-foreground text-white font-body text-sm font-medium hover:bg-primary transition-all duration-300 self-start">
            
            <InstagramIcon className="w-4 h-4" />
            Follow on Instagram
          </a>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {posts.map((src, i) =>
          <motion.a
            key={i}
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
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
              delay: i * 0.06
            }}
            className="group relative aspect-square overflow-hidden rounded-md bg-secondary">
            
              <img
              src={src}
              alt={`Fyonka Instagram post ${i + 1}`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            
              <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="flex items-center gap-2 text-white">
                  <HeartIcon className="w-5 h-5 fill-current" />
                  <span className="font-body text-sm font-medium">View</span>
                </div>
              </div>
            </motion.a>
          )}
        </div>
      </div>
    </section>);

}
export default InstagramSection;
