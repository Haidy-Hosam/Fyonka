import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MenuIcon, XIcon, ShoppingBagIcon } from 'lucide-react';
const links = [
{
  label: 'Home',
  href: '#home'
},
{
  label: 'About',
  href: '#about'
},
{
  label: 'Products',
  href: '#products'
},
{
  label: 'Journal',
  href: '#journal'
},
{
  label: 'Contact',
  href: '#contact'
}];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out ${scrolled ? 'bg-background/85 backdrop-blur-md shadow-sm border-b border-primary-elevated/30' : 'bg-transparent'}`}>
      
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-12 h-20">
        <a
          href="#home"
          className="font-heading text-3xl text-primary tracking-wide italic">
          
          Fyonka
        </a>

        <ul className="hidden lg:flex items-center gap-10">
          {links.map((link) =>
          <li key={link.href}>
              <a
              href={link.href}
              className="font-body text-sm tracking-wide text-foreground hover:text-primary transition-colors duration-300 relative group">
              
                {link.label}
                <span className="absolute left-0 -bottom-1 w-0 h-px bg-primary transition-all duration-500 group-hover:w-full" />
              </a>
            </li>
          )}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <button
            aria-label="Cart"
            className="relative w-10 h-10 inline-flex items-center justify-center rounded-full text-foreground hover:bg-secondary transition-colors">
            
            <ShoppingBagIcon className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-primary text-white text-[10px] font-body font-medium flex items-center justify-center">
              2
            </span>
          </button>
          <a
            href="#products"
            className="inline-flex items-center h-10 px-5 rounded-full bg-primary text-white text-sm font-body font-medium hover:bg-primary-hover transition-all duration-300 shadow-sm hover:shadow-md">
            
            Shop Now
          </a>
        </div>

        <button
          className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-full text-foreground hover:bg-secondary"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}>
          
          {open ?
          <XIcon className="w-5 h-5" /> :

          <MenuIcon className="w-5 h-5" />
          }
        </button>
      </nav>

      {open &&
      <motion.div
        initial={{
          opacity: 0,
          y: -8
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.3
        }}
        className="lg:hidden bg-background border-t border-primary-elevated/30">
        
          <ul className="flex flex-col px-6 py-6 gap-4">
            {links.map((link) =>
          <li key={link.href}>
                <a
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-body text-base text-foreground hover:text-primary">
              
                  {link.label}
                </a>
              </li>
          )}
            <li>
              <a
              href="#products"
              className="inline-flex items-center h-11 px-6 rounded-full bg-primary text-white text-sm font-body font-medium mt-2">
              
                Shop Now
              </a>
            </li>
          </ul>
        </motion.div>
      }
    </header>);

}
export default Navbar;