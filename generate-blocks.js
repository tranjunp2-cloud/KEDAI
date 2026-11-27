// Port of src/lib/ai/generate-blocks.ts (rule-based fallback used when OPENAI_API_KEY is absent)
(function () {
  const TYPE_KEYWORDS = {
    restaurant: ['restaurant', 'cafe', 'coffee', 'bakery', 'food', 'dining', 'bistro', 'pizza', 'sushi', 'bar', 'kedai makan', 'restoran'],
    ecommerce: ['shop', 'store', 'fashion', 'beauty', 'cosmetic', 'ecommerce', 'retail', 'boutique', 'kedai', 'online store'],
    portfolio: ['portfolio', 'freelance', 'photographer', 'designer', 'artist', 'personal', 'cv', 'resume', 'creative'],
    blog: ['blog', 'news', 'magazine', 'content', 'journal', 'editorial'],
    business: ['company', 'agency', 'service', 'startup', 'tech', 'consulting', 'marketing', 'spa', 'gym', 'fitness', 'clinic', 'dental', 'real estate', 'property']
  };
  const THEME_PALETTES = {
    restaurant: { primaryColor: '#D97706', secondaryColor: '#92400E', fontHeading: 'Playfair Display', fontBody: 'Inter', colorMode: 'light' },
    ecommerce: { primaryColor: '#0EA5E9', secondaryColor: '#6366F1', fontHeading: 'DM Sans', fontBody: 'Inter', colorMode: 'light' },
    portfolio: { primaryColor: '#F43F5E', secondaryColor: '#8B5CF6', fontHeading: 'Outfit', fontBody: 'DM Sans', colorMode: 'dark' },
    blog: { primaryColor: '#10B981', secondaryColor: '#3B82F6', fontHeading: 'Outfit', fontBody: 'Inter', colorMode: 'light' },
    business: { primaryColor: '#3B82F6', secondaryColor: '#8B5CF6', fontHeading: 'Outfit', fontBody: 'Inter', colorMode: 'light' }
  };
  function parseIntent(prompt) {
    const lower = prompt.toLowerCase();
    let name = 'My Website';
    const pats = [/(?:called|named|for)\s+["']?([^"'\n,]+)/i, /["']([^"']+)["']/, /^([A-Z][a-zA-Z]+(?:\s+[A-Z][a-zA-Z]+)*)/];
    for (const p of pats) { const m = prompt.match(p); if (m && m[1]) { name = m[1].trim(); break; } }
    let type = 'business', max = 0;
    for (const [t, kws] of Object.entries(TYPE_KEYWORDS)) { const sc = kws.filter(k => lower.includes(k)).length; if (sc > max) { max = sc; type = t; } }
    return { name, type };
  }
  const CONTENT = {
    restaurant: { heroHeadline: 'Authentic Flavours, Unforgettable Experiences', heroSub: 'Savour dishes crafted from the freshest ingredients in a warm, elegant setting that makes every meal memorable.', aboutHeadline: 'Our Story', aboutBody: 'With a passion for culinary excellence and over 10 years of experience, we bring you unforgettable dining moments. Every dish is meticulously prepared with hand-selected ingredients.',
      features: [{ icon: '🍳', title: 'Expert Chefs', description: 'Our team of chefs brings over a decade of experience from award-winning restaurants.' }, { icon: '🥬', title: 'Fresh Ingredients', description: 'Carefully sourced ingredients from trusted local and international suppliers.' }, { icon: '🎵', title: 'Elegant Ambience', description: 'Modern design with soothing music — the perfect setting for any occasion.' }],
      testimonials: [{ quote: 'Absolutely amazing food! The atmosphere is beautiful and the staff is incredibly attentive.', name: 'Sarah L.', title: 'Food Blogger', rating: 5 }, { quote: 'Every visit is a delight. Consistent quality and great value for money.', name: 'James T.', title: 'Entrepreneur', rating: 5 }],
      contactSubtext: 'Book a table or contact us today to host your special event.' },
    ecommerce: { heroHeadline: 'Quality Products, Best Prices', heroSub: 'Explore our diverse collection of thousands of authentic products. Fast delivery, hassle-free returns.', aboutHeadline: 'About Us', aboutBody: 'We are committed to delivering the best shopping experience.',
      features: [{ icon: '🚚', title: 'Fast Delivery', description: 'Free shipping on orders above RM150. Receive your items within 1-3 business days.' }, { icon: '🔄', title: 'Easy Returns', description: 'Hassle-free returns within 30 days if you are not completely satisfied.' }, { icon: '💎', title: '100% Authentic', description: 'Guaranteed authentic products with verified origins and certifications.' }],
      testimonials: [{ quote: 'Shopping here is stress-free. Products look exactly like the photos, delivery is fast.', name: 'Aina R.', title: 'VIP Customer', rating: 5 }, { quote: 'Excellent customer service and great product advice. Will definitely return!', name: 'Ahmad K.', title: 'Customer', rating: 5 }],
      contactSubtext: 'Need help? Get in touch with our support team anytime.' },
    portfolio: { heroHeadline: 'Creative Work That Inspires', heroSub: 'I create meaningful digital experiences through thoughtful design and clean code.', aboutHeadline: 'About Me', aboutBody: '',
      features: [{ icon: '🎨', title: 'UI/UX Design', description: 'Creating intuitive user interfaces with a focus on user experience and visual appeal.' }, { icon: '💻', title: 'Web Development', description: 'Building responsive, performant websites using modern frameworks and best practices.' }, { icon: '📱', title: 'Mobile Apps', description: 'Designing and developing cross-platform mobile applications.' }],
      testimonials: [{ quote: 'Absolutely outstanding work. Delivered beyond expectations and was great to collaborate with.', name: 'Sarah Chen', title: 'CEO, TechStart', rating: 5 }, { quote: 'Professional, creative, and incredibly talented. Highly recommended!', name: 'James Wilson', title: 'Marketing Director', rating: 5 }],
      contactSubtext: "Got a project in mind? Let's chat and bring your vision to life." },
    blog: { heroHeadline: 'Discover Knowledge Every Day', heroSub: 'A space for sharing stories, insights, and inspiration for a better life and career.', aboutHeadline: 'About This Blog', aboutBody: '',
      features: [{ icon: '📝', title: 'Quality Articles', description: 'Well-researched content that stays current with the latest trends and insights.' }, { icon: '🎯', title: 'Diverse Topics', description: 'From technology and marketing to personal development and productivity.' }, { icon: '💡', title: 'Practical Knowledge', description: 'Real-world experience you can apply immediately to your work and life.' }],
      testimonials: [{ quote: 'The articles are insightful and practical. I can apply them right away!', name: 'Daniel W.', title: 'Developer', rating: 5 }, { quote: 'One of the best blogs I follow for tech and productivity content.', name: 'Lisa M.', title: 'Content Creator', rating: 5 }],
      contactSubtext: 'Want to collaborate or contribute articles? Get in touch!' },
    business: { heroHeadline: 'Professional Solutions for Your Business', heroSub: 'We help your business grow with innovative, effective, and scalable solutions tailored to your needs.', aboutHeadline: 'Why Choose Us', aboutBody: '',
      features: [{ icon: '🚀', title: 'Rapid Growth', description: 'Effective growth strategies with measurable results within 30 days.' }, { icon: '🛡️', title: 'Safe & Reliable', description: 'Absolute data security, compliant with international standards and best practices.' }, { icon: '🤝', title: '24/7 Support', description: 'Our support team is always ready to assist you anytime, anywhere.' }],
      testimonials: [{ quote: 'Revenue increased 40% within 3 months of using the service. Highly professional!', name: 'David H.', title: 'CEO, TechCo', rating: 5 }, { quote: 'The consulting team really understands our needs. Solutions that fit perfectly.', name: 'Maya L.', title: 'Marketing Director', rating: 5 }],
      contactSubtext: 'Contact us today for a free consultation and detailed quote.' }
  };
  function generateBlocks(prompt) {
    const intent = parseIntent(prompt), c = CONTENT[intent.type], theme = { ...THEME_PALETTES[intent.type] };
    const blocks = [
      { blockType: 'navigation', style: 'fixed', logoText: intent.name, links: [{ label: 'Home', url: '#' }, { label: 'About', url: '#about' }, { label: 'Services', url: '#features' }, { label: 'Contact', url: '#contact' }], ctaButton: { show: true, label: 'Get in Touch', url: '#contact' } },
      { blockType: 'hero', variant: 'centered', headline: c.heroHeadline, subheadline: c.heroSub, ctaButtons: [{ label: 'Get Started', url: '#contact', style: 'primary' }, { label: 'Learn More', url: '#about', style: 'outline' }], badge: { show: true, text: '✨ ' + intent.name } },
      { blockType: 'about', layout: 'image-right', sectionLabel: 'About', headline: c.aboutHeadline, body: { root: { children: [{ type: 'paragraph', children: [{ text: c.aboutBody }] }] } } },
      { blockType: 'features', sectionLabel: 'Services', headline: 'What We Offer', subheadline: 'The core values we deliver to you', layout: 'grid-3', features: c.features.map(f => ({ ...f })) },
      { blockType: 'testimonials', headline: 'What Our Clients Say', variant: 'grid', testimonials: c.testimonials.map(t => ({ ...t })) },
      { blockType: 'contact', headline: 'Get in Touch', subtext: c.contactSubtext, email: 'hello@' + intent.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '') + '.com', phone: '(+60) 12-345 6789',
        formFields: [{ fieldName: 'name', fieldType: 'text', label: 'Full Name', required: true }, { fieldName: 'email', fieldType: 'email', label: 'Email', required: true }, { fieldName: 'message', fieldType: 'textarea', label: 'Message', required: true }] },
      { blockType: 'footer', logoText: intent.name, tagline: c.heroSub.substring(0, 60) + '...', columns: [{ title: 'Links', links: [{ label: 'Home', url: '#' }, { label: 'About', url: '#about' }, { label: 'Services', url: '#features' }] }, { title: 'Support', links: [{ label: 'Contact', url: '#contact' }, { label: 'FAQ', url: '#' }, { label: 'Privacy Policy', url: '#' }] }],
        copyrightText: `© ${new Date().getFullYear()} ${intent.name}. All rights reserved.`, showSocialLinks: true }
    ];
    return { siteName: intent.name, siteType: intent.type, blocks, seo: { title: `${intent.name} — ${c.heroHeadline}`, description: c.heroSub }, theme };
  }
  window.PWGenerate = { generateBlocks };
})();
