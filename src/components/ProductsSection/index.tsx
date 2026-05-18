import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBagIcon, HeartIcon } from 'lucide-react';
type Size = '300ml' | '500ml' | '1L';
interface Product {
  name: string;
  tagline: string;
  description: string;
  image: string;
  prices: Record<Size, number>;
  benefits: string[];
  badge?: string;
}
const products: Product[] = [
{
  name: 'Shampoo',
  tagline: 'Cleanse · Soften · Shine',
  description:
  'Sulfate-free formula that gently cleanses while preserving natural softness.',
  image: "/Jenta-Plan-Post-2-4k-1771000995879.png",

  prices: {
    '300ml': 24,
    '500ml': 36,
    '1L': 58
  },
  benefits: ['Free from sulfates', 'Strengthens roots', 'Adds glossy shine'],
  badge: 'Bestseller'
},
{
  name: 'Conditioner',
  tagline: 'Hydrate · Detangle · Smooth',
  description:
  'A silky veil of moisture that leaves hair brushable and luminous.',
  image: "/Jenta-Plan-Post-9-4k-1771002255632.png",

  prices: {
    '300ml': 26,
    '500ml': 38,
    '1L': 62
  },
  benefits: ['Deep hydration', 'Anti-frizz finish', 'Silky touch']
},
{
  name: 'Hair Serum',
  tagline: 'Shine · Smooth · Protect',
  description:
  'A weightless drop of luxury — instant shine and heat protection.',
  image: "/Jenta-Plan-Post-3-4k-1771000846174.png",

  prices: {
    '300ml': 32,
    '500ml': 48,
    '1L': 78
  },
  benefits: ['Heat protection', 'Mirror-like shine', 'Lightweight feel'],
  badge: 'New'
},
{
  name: 'Hair Mask',
  tagline: 'Nourish · Repair · Revive',
  description:
  'Weekly hair mask infused with rose botanicals for deep recovery.',
  image: "/Jenta-Plan-Post-3-4k-1771002207662.png",

  prices: {
    '300ml': 30,
    '500ml': 44,
    '1L': 72
  },
  benefits: ['Intense repair', 'Restores elasticity', 'Salon results']
}];

const sizes: Size[] = ['300ml', '500ml', '1L'];
function ProductCard({ product }: {product: Product;}) {
  const [size, setSize] = useState<Size>('500ml');
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 30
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
        duration: 0.8
      }}
      className="group relative bg-background rounded-lg overflow-hidden border border-primary-elevated/30 shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
      
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={`Fyonka ${product.name}`}
          className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
        
        {product.badge &&
        <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-[10px] tracking-[0.2em] uppercase text-primary font-body font-medium border border-primary-elevated/40">
            {product.badge}
          </span>
        }
        <button
          aria-label="Save to wishlist"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-background/90 backdrop-blur-sm text-foreground-muted hover:text-primary hover:bg-background flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-[-4px] group-hover:translate-y-0">
          
          <HeartIcon className="w-4 h-4" />
        </button>
      </div>

      <div className="p-6">
        <span className="font-body text-[10px] tracking-[0.25em] uppercase text-primary">
          {product.tagline}
        </span>
        <h3 className="mt-2 font-heading text-2xl text-foreground">
          {product.name}
        </h3>
        <p className="mt-2 font-body text-sm text-foreground-muted leading-relaxed">
          {product.description}
        </p>

        <ul className="mt-4 space-y-1.5">
          {product.benefits.map((b) =>
          <li
            key={b}
            className="flex items-center gap-2 font-body text-xs text-foreground-muted">
            
              <span className="w-1 h-1 rounded-full bg-accent-rose-gold" />
              {b}
            </li>
          )}
        </ul>

        <div className="mt-5">
          <span className="font-body text-[10px] tracking-[0.25em] uppercase text-foreground-muted">
            Size
          </span>
          <div className="mt-2 flex gap-2">
            {sizes.map((s) =>
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-body font-medium transition-all duration-300 border ${size === s ? 'bg-primary text-white border-primary shadow-sm' : 'bg-background text-foreground-muted border-background-subtle hover:border-primary hover:text-foreground'}`}>
              
                {s}
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-end justify-between gap-3">
          <div>
            <span className="font-body text-[10px] tracking-[0.25em] uppercase text-foreground-muted">
              From
            </span>
            <div className="font-heading text-2xl text-foreground leading-none mt-1">
              ${product.prices[size]}
            </div>
          </div>
          <button className="group/btn inline-flex items-center gap-2 h-11 px-5 rounded-full bg-foreground text-white font-body text-xs font-medium tracking-wider uppercase hover:bg-primary transition-all duration-300">
            <ShoppingBagIcon className="w-4 h-4" />
            Add to bag
          </button>
        </div>
      </div>
    </motion.article>);

}
function ProductsSection() {
  return (
    <section
      id="products"
      className="relative w-full bg-background py-24 lg:py-32 overflow-hidden">
      
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-secondary/70 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-primary-elevated/30 blur-3xl pointer-events-none" />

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
            The Collection
          </span>
          <h2 className="mt-4 font-heading text-4xl md:text-5xl leading-tight text-foreground">
            A delicate{' '}
            <span className="italic text-primary font-normal">four-step</span>{' '}
            ritual
          </h2>
          <p className="mt-5 font-body text-base text-foreground-muted leading-relaxed">
            Four luxurious essentials, available in 300ml, 500ml, and a generous
            1 Liter — so your softest hair days never run out.
          </p>
        </motion.div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p) =>
          <ProductCard key={p.name} product={p} />
          )}
        </div>
      </div>
    </section>);

}
export default ProductsSection;
