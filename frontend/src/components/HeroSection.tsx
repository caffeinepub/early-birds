import { ArrowDown, Sparkles, Star } from 'lucide-react';

export default function HeroSection() {
  const handleShopClick = () => {
    const el = document.querySelector('#collections');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/generated/hero-banner.dim_1440x600.png')" }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 gradient-hero opacity-88" />

      {/* Stripe pattern overlay */}
      <div className="absolute inset-0 stripe-pattern opacity-20" />

      {/* Floating decorative elements */}
      <div className="absolute top-24 left-8 md:left-16 animate-float">
        <div className="w-14 h-14 bg-brand-yellow rounded-full flex items-center justify-center shadow-brand-lg text-2xl">
          🎈
        </div>
      </div>
      <div className="absolute top-32 right-8 md:right-20 animate-float" style={{ animationDelay: '1s' }}>
        <div className="w-12 h-12 bg-brand-lime rounded-full flex items-center justify-center shadow-brand text-xl">
          🌈
        </div>
      </div>
      <div className="absolute bottom-32 left-12 md:left-24 animate-float" style={{ animationDelay: '2s' }}>
        <div className="w-10 h-10 bg-brand-hotpink rounded-full flex items-center justify-center shadow-brand text-lg">
          ⭐
        </div>
      </div>
      <div className="absolute bottom-40 right-12 md:right-28 animate-float" style={{ animationDelay: '0.5s' }}>
        <div className="w-16 h-16 bg-brand-teal rounded-full flex items-center justify-center shadow-brand-lg text-2xl">
          🎨
        </div>
      </div>
      <div className="absolute top-1/2 left-4 md:left-8 animate-float" style={{ animationDelay: '1.5s' }}>
        <div className="w-10 h-10 bg-brand-coral rounded-full flex items-center justify-center shadow-brand text-lg">
          🦋
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/40 text-white px-4 py-2 rounded-full text-sm font-bold mb-6">
          <Sparkles size={14} className="text-brand-yellow" />
          New Collection 2026 — Ages 3–14!
          <Star size={14} className="text-brand-yellow fill-brand-yellow" />
        </div>

        {/* Brand name */}
        <h1 className="font-display text-7xl sm:text-8xl md:text-9xl text-white mb-4 drop-shadow-lg leading-none">
          Early Birds
        </h1>

        {/* Tagline */}
        <p className="font-body text-xl sm:text-2xl md:text-3xl text-white/95 font-extrabold mb-4 drop-shadow">
          Dress Bright. Play Hard. Shine Every Day! 🌟
        </p>

        <p className="font-body text-base sm:text-lg text-white/85 mb-10 max-w-xl mx-auto">
          Adorable, comfy & trendy clothes, shoes and accessories for little explorers aged 3–14.
          Let your child's personality shine with every outfit!
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={handleShopClick}
            className="bg-white text-brand-coral px-8 py-4 rounded-full font-display text-xl hover:bg-brand-yellow hover:text-brand-dark transition-all duration-200 shadow-brand-xl hover:shadow-brand-lg hover:-translate-y-1 active:translate-y-0"
          >
            Shop for Kids 🛍️
          </button>
          <button
            onClick={() => {
              const el = document.querySelector('#about');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="border-2 border-white text-white px-8 py-4 rounded-full font-display text-xl hover:bg-white/20 transition-all duration-200"
          >
            Our Story ✨
          </button>
        </div>

        {/* Stats */}
        <div className="mt-16 flex flex-wrap justify-center gap-8">
          {[
            { value: '5K+', label: 'Happy Kids' },
            { value: 'Ages 3–14', label: 'Perfect Fit' },
            { value: '150+', label: 'Fun Styles' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl text-white drop-shadow">{stat.value}</div>
              <div className="font-body text-white/80 text-sm font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 animate-bounce">
        <ArrowDown size={24} />
      </div>
    </section>
  );
}
