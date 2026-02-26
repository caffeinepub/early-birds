import { Truck, RefreshCw, Shield, Star, Smile, Heart } from 'lucide-react';

const features = [
  {
    icon: <Smile size={28} />,
    title: 'Kid-Approved Designs',
    description: 'Fun, colorful styles that kids aged 3–14 actually want to wear — tested and loved by little ones.',
    bg: 'bg-brand-coral',
    textColor: 'text-white',
    rotation: '-rotate-1',
  },
  {
    icon: <Truck size={28} />,
    title: 'Fast Delivery',
    description: 'Get your order in 2–3 days. Because excited kids (and parents!) shouldn\'t have to wait.',
    bg: 'bg-brand-teal',
    textColor: 'text-white',
    rotation: 'rotate-1',
  },
  {
    icon: <RefreshCw size={28} />,
    title: 'Easy Returns',
    description: '30-day hassle-free returns. If it doesn\'t fit perfectly, we\'ll make it right.',
    bg: 'bg-brand-lime',
    textColor: 'text-brand-dark',
    rotation: '-rotate-1',
  },
  {
    icon: <Shield size={28} />,
    title: 'Safe & Soft Fabrics',
    description: 'Gentle on sensitive skin — all materials are child-safe, hypoallergenic, and super soft.',
    bg: 'bg-brand-orange',
    textColor: 'text-white',
    rotation: 'rotate-2',
  },
  {
    icon: <Star size={28} />,
    title: 'Age-Right Sizing',
    description: 'Sizes from 3 to 14 years — perfectly proportioned for every stage of growing up.',
    bg: 'bg-brand-hotpink',
    textColor: 'text-white',
    rotation: '-rotate-2',
  },
  {
    icon: <Heart size={28} />,
    title: 'Parent-Friendly Prices',
    description: 'Quality kids\' fashion that doesn\'t break the bank. Great value for every growing wardrobe.',
    bg: 'bg-brand-yellow',
    textColor: 'text-brand-dark',
    rotation: 'rotate-1',
  },
];

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Mom of 2 (ages 5 & 8)',
    text: 'My kids absolutely love Early Birds! The clothes are so soft and the colors are gorgeous. My daughter refuses to wear anything else now 🌈',
    avatar: '🌸',
    bg: 'bg-brand-coral',
  },
  {
    name: 'David T.',
    role: 'Dad of 3 (ages 4, 7 & 11)',
    text: 'Finally a brand that makes durable, stylish clothes for kids. The joggers survived an entire school year — incredible quality!',
    avatar: '⭐',
    bg: 'bg-brand-teal',
  },
  {
    name: 'Priya K.',
    role: 'Mom of 1 (age 12)',
    text: 'My 12-year-old is very picky about fashion, but she loves Early Birds! The shoes are trendy and so comfortable for school. Fast shipping too 💕',
    avatar: '🦋',
    bg: 'bg-brand-hotpink',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-20 bg-brand-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 stripe-pattern opacity-10" />
      <div className="absolute top-0 left-0 w-full h-2 gradient-rainbow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="inline-block bg-brand-yellow text-brand-dark px-4 py-1 rounded-full text-sm font-bold mb-4 shadow-brand">
            💛 Why Parents Love Us
          </div>
          <h2 className="font-display text-5xl sm:text-6xl text-white mb-4">
            Why Early Birds?
          </h2>
          <p className="font-body text-lg text-white/70 max-w-xl mx-auto">
            We're not just a clothing brand — we're a family-friendly fashion destination for kids aged 3–14
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`${feature.bg} ${feature.textColor} ${feature.rotation} rounded-3xl p-6 card-hover shadow-brand-lg`}
            >
              <div className="mb-4 opacity-90">{feature.icon}</div>
              <h3 className="font-display text-2xl mb-2">{feature.title}</h3>
              <p className="font-body text-sm opacity-85 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center mb-10">
          <h3 className="font-display text-4xl text-white mb-2">What Parents Say 💬</h3>
          <p className="font-body text-white/60">Real reviews from happy families</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-6 hover:bg-white/15 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 ${t.bg} rounded-full flex items-center justify-center text-2xl shadow-brand`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-white font-body">{t.name}</p>
                  <p className="text-white/50 text-xs font-body">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-brand-yellow fill-brand-yellow" />
                  ))}
                </div>
              </div>
              <p className="font-body text-white/80 text-sm leading-relaxed italic">"{t.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
