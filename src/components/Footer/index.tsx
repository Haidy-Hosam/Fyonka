import React from 'react';
import {
  InstagramIcon,
  FacebookIcon,
  TwitterIcon,
  MailIcon,
  SendIcon } from
'lucide-react';
const columns = [
{
  title: 'Shop',
  links: ['Shampoo', 'Conditioner', 'Hair Serum', 'Cream Bath', 'Ritual Set']
},
{
  title: 'About',
  links: ['Our Story', 'Ingredients', 'Sustainability', 'Press', 'Journal']
},
{
  title: 'Care',
  links: ['Shipping', 'Returns', 'FAQ', 'Contact', 'WhatsApp Orders']
}];

function Footer() {
  return (
    <footer className="relative w-full bg-foreground text-background overflow-hidden">
      <div className="absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full bg-primary/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full bg-accent-rose-gold/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-10">
        {/* newsletter */}
        <div className="grid lg:grid-cols-2 gap-10 pb-14 border-b border-white/10">
          <div>
            <h3 className="font-heading text-4xl md:text-5xl leading-tight">
              Join the{' '}
              <span className="italic text-primary-elevated">
                Fyonka circle
              </span>
            </h3>
            <p className="mt-4 font-body text-sm text-background/70 max-w-md leading-relaxed">
              Soft launches, dreamy tips, and an exclusive 10% off your first
              ritual.
            </p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-3 lg:self-end">
            
            <label className="font-body text-xs uppercase tracking-[0.25em] text-background/60">
              Your email
            </label>
            <div className="flex items-center gap-2 bg-white/5 border border-white/15 rounded-full pl-5 pr-1 py-1 backdrop-blur-sm focus-within:border-primary-elevated transition-colors duration-300">
              <MailIcon className="w-4 h-4 text-background/50" />
              <input
                type="email"
                placeholder="you@email.com"
                className="flex-1 bg-transparent font-body text-sm text-background placeholder:text-background/40 py-3 focus:outline-none" />
              
              <button
                type="submit"
                className="group inline-flex items-center gap-2 h-11 px-5 rounded-full bg-primary text-white font-body text-xs font-medium tracking-wider uppercase hover:bg-primary-hover transition-all duration-300">
                
                Subscribe
                <SendIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </div>
          </form>
        </div>

        {/* main grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 py-14 border-b border-white/10">
          <div className="lg:col-span-2">
            <a
              href="#home"
              className="font-heading text-4xl text-primary-elevated italic">
              
              Fyonka
            </a>
            <p className="mt-4 font-lora italic text-base text-background/70 leading-relaxed max-w-xs">
              A delicate ritual of softness, shine, and strength — for women who
              choose themselves.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
              {
                Icon: InstagramIcon,
                label: 'Instagram'
              },
              {
                Icon: FacebookIcon,
                label: 'Facebook'
              },
              {
                Icon: TwitterIcon,
                label: 'Twitter'
              }].
              map(({ Icon, label }) =>
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-background/80 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300">
                
                  <Icon className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {columns.map((col) =>
          <div key={col.title}>
              <h4 className="font-body text-xs uppercase tracking-[0.25em] text-primary-elevated">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) =>
              <li key={l}>
                    <a
                  href="#"
                  className="font-body text-sm text-background/70 hover:text-primary-elevated transition-colors duration-300">
                  
                      {l}
                    </a>
                  </li>
              )}
              </ul>
            </div>
          )}
        </div>

        <div className="pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="font-body text-xs text-background/50">
            © {new Date().getFullYear()} Fyonka Store. Crafted with love in
            Cairo.
          </p>
          <div className="flex items-center gap-6 font-body text-xs text-background/50">
            <a
              href="#"
              className="hover:text-primary-elevated transition-colors">
              
              Privacy
            </a>
            <a
              href="#"
              className="hover:text-primary-elevated transition-colors">
              
              Terms
            </a>
            <a
              href="#"
              className="hover:text-primary-elevated transition-colors">
              
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>);

}
export default Footer;