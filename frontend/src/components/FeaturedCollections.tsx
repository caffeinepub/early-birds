const collections = [
  {
    name: 'Trending Outfits',
    emoji: '👗',
    description: 'Colorful, comfy clothes kids love to wear every day',
    bg: 'bg-brand-coral',
    textColor: 'text-white',
    count: '60+ styles',
    rotation: '-rotate-2',
  },
  {
    name: 'Cool Shoes',
    emoji: '👟',
    description: 'Sneakers & boots built for little adventurers on the go',
    bg: 'bg-brand-orange',
    textColor: 'text-white',
    count: '35 styles',
    rotation: 'rotate-1',
  },
  {
    name: 'Fun Accessories',
    emoji: '🎒',
    description: 'Bags, caps, clips & more to complete every look',
    bg: 'bg-brand-hotpink',
    textColor: 'text-white',
    count: '50+ styles',
    rotation: '-rotate-1',
  },
  {
    name: 'Seasonal Picks',
    emoji: '🌈',
    description: 'Season-ready outfits for every weather and occasion',
    bg: 'bg-brand-teal',
    textColor: 'text-white',
    count: '40 styles',
    rotation: 'rotate-2',
  },
];

export default function FeaturedCollections() {
  const handleClick = () => {
    const el = document.querySelector('#collections');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-brand-yellow/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-2 gradient-rainbow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="inline-block bg-brand-lime text-brand-dark px-4 py-1 rounded-full text-sm font-bold mb-4 shadow-brand">
            🌈 Browse by Category
          </div>
          <h2 className="font-display text-5xl sm:text-6xl text-brand-dark mb-4">
            Shop Collections
          </h2>
          <p className="font-body text-lg text-brand-dark/70 max-w-xl mx-auto">
            Discover our curated kids' fashion categories for ages 3–14
          </p>
        </div>

        {/* Collection cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {collections.map((col) => (
            <button
              key={col.name}
              onClick={handleClick}
              className={`${col.bg} ${col.textColor} ${col.rotation} rounded-3xl p-6 sm:p-8 text-left card-hover shadow-brand-lg group cursor-pointer border-2 border-white/20`}
            >
              <div className="text-5xl mb-4 group-hover:animate-bounce inline-block">
                {col.emoji}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl mb-1">{col.name}</h3>
              <p className="font-body text-sm opacity-90 mb-3">{col.description}</p>
              <span className="inline-block bg-white/25 px-3 py-1 rounded-full text-xs font-bold">
                {col.count}
              </span>
            </button>
          ))}
        </div>

        {/* Promo banner */}
        <div className="mt-12 bg-brand-dark rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-brand-xl">
          <div>
            <p className="font-body text-brand-yellow text-sm font-bold mb-1">🎉 SPECIAL OFFER FOR PARENTS</p>
            <h3 className="font-display text-3xl sm:text-4xl text-white">
              Get 20% Off Your First Order!
            </h3>
            <p className="font-body text-white/70 mt-1">Use code: <span className="text-brand-lime font-bold">EARLYBIRD20</span></p>
          </div>
          <button
            onClick={handleClick}
            className="bg-brand-coral text-white px-8 py-3 rounded-full font-display text-xl hover:bg-brand-orange transition-colors shadow-brand whitespace-nowrap"
          >
            Claim Offer 🎈
          </button>
        </div>
      </div>
    </section>
  );
}
