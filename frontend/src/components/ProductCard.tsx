import { Product, categoryColors } from '../types/product';
import { ShoppingCart, Heart } from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [liked, setLiked] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const colors = categoryColors[product.category];

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-brand card-hover group border-2 border-transparent hover:border-brand-lime">
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden bg-brand-light">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.isNew && (
            <span className="bg-brand-lime text-brand-dark text-xs font-bold px-2 py-1 rounded-full shadow-brand">
              🌟 NEW
            </span>
          )}
          {product.isBestseller && (
            <span className="bg-brand-coral text-white text-xs font-bold px-2 py-1 rounded-full shadow-brand">
              ❤️ LOVED
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={() => setLiked(!liked)}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-brand ${
            liked
              ? 'bg-brand-hotpink text-white scale-110'
              : 'bg-white/90 text-brand-dark hover:bg-brand-hotpink hover:text-white'
          }`}
          aria-label="Add to wishlist"
        >
          <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Card content */}
      <div className="p-4">
        {/* Category badge */}
        <span
          className={`inline-block ${colors.bg} ${colors.text} text-xs font-bold px-3 py-1 rounded-full mb-2`}
        >
          {product.category}
        </span>

        {/* Product name */}
        <h3 className="font-display text-lg text-brand-dark leading-tight mb-1">
          {product.name}
        </h3>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-3">
          <span className="font-display text-2xl text-brand-coral">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
              addedToCart
                ? 'bg-brand-lime text-brand-dark scale-95'
                : 'bg-brand-dark text-white hover:bg-brand-coral'
            }`}
          >
            <ShoppingCart size={14} />
            {addedToCart ? 'Added! ✓' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
}
