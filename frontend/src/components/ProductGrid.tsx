import { useState } from 'react';
import { sampleProducts } from '../data/sampleProducts';
import { ProductCategory } from '../types/product';
import ProductCard from './ProductCard';

const categories = ['All', ...Object.values(ProductCategory)];

const categoryFilterColors: Record<string, string> = {
  All: 'bg-brand-dark text-white',
  Clothes: 'bg-brand-coral text-white',
  Shoes: 'bg-brand-orange text-white',
  Accessories: 'bg-brand-hotpink text-white',
};

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered = activeCategory === 'All'
    ? sampleProducts
    : sampleProducts.filter((p) => p.category === activeCategory);

  return (
    <section id="collections" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative top */}
      <div className="absolute top-0 left-0 w-full h-2 gradient-rainbow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-brand-hotpink text-white px-4 py-1 rounded-full text-sm font-bold mb-4 shadow-brand">
            🛍️ Fresh Arrivals
          </div>
          <h2 className="font-display text-5xl sm:text-6xl text-brand-dark mb-4">
            Our Collection
          </h2>
          <p className="font-body text-lg text-brand-dark/60 max-w-xl mx-auto">
            Handpicked trending styles for kids aged 3–14 — clothes, shoes & accessories
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-bold text-sm transition-all duration-200 shadow-brand ${
                activeCategory === cat
                  ? `${categoryFilterColors[cat]} scale-105 shadow-brand-lg`
                  : 'bg-brand-light text-brand-dark hover:bg-brand-yellow border-2 border-brand-dark/10'
              }`}
            >
              {cat === 'All' && '✨ '}
              {cat === 'Clothes' && '👗 '}
              {cat === 'Shoes' && '👟 '}
              {cat === 'Accessories' && '🎒 '}
              {cat}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Load more */}
        <div className="text-center mt-12">
          <button className="bg-brand-yellow text-brand-dark px-10 py-4 rounded-full font-display text-xl hover:bg-brand-orange hover:text-white transition-all duration-200 shadow-brand-lg hover:-translate-y-1">
            Explore More Styles 🌈
          </button>
        </div>
      </div>
    </section>
  );
}
