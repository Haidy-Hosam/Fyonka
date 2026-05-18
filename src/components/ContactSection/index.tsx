import React from 'react';
import { motion } from 'framer-motion';
import {
  InstagramIcon,
  MessageCircleIcon,
  TruckIcon,
  MapPinIcon,
  SendIcon } from
'lucide-react';
const channels = [
{
  icon: InstagramIcon,
  label: 'Instagram DM',
  value: '@fyonkastore',
  href: 'https://instagram.com',
  note: 'Slide into our DMs for styling tips and orders.'
},
{
  icon: MessageCircleIcon,
  label: 'WhatsApp orders',
  value: '+20 100 000 0000',
  href: 'https://wa.me/201000000000',
  note: 'Place a quick order and we will confirm in minutes.'
},
{
  icon: TruckIcon,
  label: 'Delivery',
  value: 'Across Egypt',
  href: '#',
  note: 'Same-week shipping nationwide, GCC soon.'
},
{
  icon: MapPinIcon,
  label: 'Based in',
  value: 'Cairo, Egypt',
  href: '#',
  note: 'Expanding to the GCC throughout 2026.'
}];

function ContactSection() {
  return (
    <section
      id="contact"
      className="relative w-full bg-background py-24 lg:py-32 overflow-hidden">
      
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-primary-elevated/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-secondary/70 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16">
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
          }}>
          
          <span className="font-body text-xs uppercase tracking-[0.3em] text-primary">
            Stay in touch
          </span>
          <h2 className="mt-4 font-heading text-4xl md:text-5xl leading-tight text-foreground">
            Let&apos;s talk{' '}
            <span className="italic text-primary font-normal">softly</span>.
          </h2>
          <p className="mt-5 font-body text-base text-foreground-muted leading-relaxed max-w-md">
            Our team is one message away — for orders, styling advice, or a
            little pink chat. We&apos;re here every day from 10am to 10pm Cairo
            time.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {channels.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                  c.href.startsWith('http') ?
                  'noopener noreferrer' :
                  undefined
                  }
                  initial={{
                    opacity: 0,
                    y: 16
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
                    delay: i * 0.1
                  }}
                  className="group block bg-background rounded-lg p-5 border border-primary-elevated/30 hover:border-primary hover:shadow-md transition-all duration-500 hover:-translate-y-0.5">
                  
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="mt-4 font-body text-[10px] uppercase tracking-[0.25em] text-foreground-muted">
                    {c.label}
                  </div>
                  <div className="mt-1 font-heading text-lg text-foreground">
                    {c.value}
                  </div>
                  <p className="mt-1 font-body text-xs text-foreground-muted leading-relaxed">
                    {c.note}
                  </p>
                </motion.a>);

            })}
          </div>
        </motion.div>

        <motion.form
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
          }}
          onSubmit={(e) => e.preventDefault()}
          className="bg-secondary/40 backdrop-blur-sm rounded-lg p-8 lg:p-10 border border-primary-elevated/40 shadow-sm">
          
          <h3 className="font-heading text-2xl text-foreground">
            Send a sweet note
          </h3>
          <p className="mt-2 font-body text-sm text-foreground-muted">
            We&apos;ll get back to you within a few hours.
          </p>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div>
              <label className="font-body text-xs uppercase tracking-[0.2em] text-foreground-muted">
                Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="mt-2 w-full h-12 px-4 rounded-md bg-background border border-background-subtle font-body text-sm text-foreground placeholder:text-foreground-subtle focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all duration-300" />
              
            </div>
            <div>
              <label className="font-body text-xs uppercase tracking-[0.2em] text-foreground-muted">
                Email
              </label>
              <input
                type="email"
                placeholder="you@email.com"
                className="mt-2 w-full h-12 px-4 rounded-md bg-background border border-background-subtle font-body text-sm text-foreground placeholder:text-foreground-subtle focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all duration-300" />
              
            </div>
          </div>

          <div className="mt-4">
            <label className="font-body text-xs uppercase tracking-[0.2em] text-foreground-muted">
              Message
            </label>
            <textarea
              rows={5}
              placeholder="Tell us what you'd love…"
              className="mt-2 w-full px-4 py-3 rounded-md bg-background border border-background-subtle font-body text-sm text-foreground placeholder:text-foreground-subtle focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all duration-300 resize-none" />
            
          </div>

          <button
            type="submit"
            className="mt-6 group w-full inline-flex items-center justify-center gap-2 h-13 px-8 rounded-full bg-primary text-white font-body text-sm font-medium tracking-wide shadow-md hover:bg-primary-hover hover:shadow-lg transition-all duration-300">
            
            Send message
            <SendIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </motion.form>
      </div>
    </section>);

}
export default ContactSection;