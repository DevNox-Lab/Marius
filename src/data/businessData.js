import { images } from './images';

const baseData = {
  name: 'Marius',
  tagline: 'Mohammédia',
  type: 'Restaurant',
  positioning: 'Dine in, order delivery, and enjoy Marius in Mohammédia.',
  hero: {
    title: 'Marius Mohammédia — dine in, order, and enjoy.',
    subtitle:
      'A modern restaurant experience for breakfast, brunch, lunch, dinner, rooftop seating, delivery, desserts, coffee, cocktails, and family-friendly dining.',
    primaryCta: 'Order Delivery',
    secondaryCta: 'Reserve a Table',
    thirdCta: 'View Menu',
  },
  location: {
    address: 'Rue Bourgogne, Mohammédia, Morocco',
    city: 'Mohammédia',
    country: 'Morocco',
    coordinates: {
      lat: 33.696796,
      lng: -7.3909818,
    },
    googleMapsUrl:
      'https://www.google.com/maps/place/Marius/data=!4m7!3m6!1s0xda7b774c2e42ffb:0xb79e91dca2904041!8m2!3d33.696796!4d-7.3909818!16s%2Fg%2F11h1kdrzkc!19sChIJ-y_kwnS3pw0RQUCQotyRnrc?authuser=0&hl=en&rclk=1',
  },
  contact: {
    phone: '+212 7 03 19 69 69',
    phoneDigits: '+212703196969',
    whatsapp: '+212 707-301030',
    whatsappDigits: '212707301030',
    mobile: '+212 80-8519880',
    mobileDigits: '+21280851988',
  },
  social: {
    instagram: {
      handle: '@mariusmohammedia',
      url: 'https://www.instagram.com/mariusmohammedia',
      followers: '9k',
      followersNumber: 9000,
    },
    facebook: {
      handle: 'mariusmohammedia',
      url: 'https://www.facebook.com/mariusmohammedia',
      followers: '6.2k',
      followersNumber: 6200,
    },
    threads: {
      handle: '@mariusmohammedia',
      url: 'https://www.threads.com/@mariusmohammedia?xmt=AQF0lMMZ_JecyiOmT5bElC93301OeQM5mgiM39yE72K_2Hg',
      followers: '947',
      followersNumber: 947,
    },
  },
  hours: {
    label: 'Open daily',
    open: '9:00 AM',
    close: '11:30 PM',
    range: '9 AM – 11:30 PM',
    peak: '12 PM – 9 PM',
  },
  pricing: {
    range: '39 – 125 MAD',
    currency: 'MAD',
    min: 39,
    max: 125,
  },
  reviews: {
    rating: 4.5,
    total: 1002,
    distribution: {
      5: 750,
      4: 137,
      3: 48,
      2: 25,
      1: 42,
    },
    fiveStar: 750,
    placeholders: [
      {
        name: 'Yasmine B.',
        title: 'Brunch with friends',
        body: 'Great restaurant for brunch, dinner, desserts, and family visits. The rooftop is a lovely spot in Mohammédia.',
        rating: 5,
      },
      {
        name: 'Karim O.',
        title: 'Reliable delivery',
        body: 'Reliable delivery, good food, and a comfortable dining atmosphere. The Marius bikes always arrive on time.',
        rating: 5,
      },
      {
        name: 'Leila R.',
        title: 'Trusted Mohammédia spot',
        body: 'A trusted Mohammédia spot for rooftop meals, coffee, and group dining. Cocktails and desserts are excellent.',
        rating: 4,
      },
    ],
  },
  delivery: {
    ownsBikes: true,
    channels: [
      {
        title: 'Order Direct',
        description: 'Skip third-party fees. Order straight from Marius and pay nothing extra.',
        action: 'Order Now',
        kind: 'order',
      },
      {
        title: 'WhatsApp Order',
        description: 'Send your order on WhatsApp and confirm with our team in seconds.',
        action: 'WhatsApp Us',
        kind: 'whatsapp',
      },
      {
        title: 'Call to Order',
        description: 'Prefer to call? Our team will take your order and dispatch a Marius rider.',
        action: 'Call Now',
        kind: 'call',
      },
    ],
    features: [
      'Delivered by Marius bikes',
      'No-contact delivery',
      'Pickup option',
      'Real-time order updates',
    ],
    trackerSteps: [
      { id: 'received', label: 'Order received', time: 'Just now' },
      { id: 'preparing', label: 'Preparing', time: '+3 min' },
      { id: 'rider', label: 'Rider assigned', time: '+12 min' },
      { id: 'enroute', label: 'On the way', time: '+18 min' },
      { id: 'delivered', label: 'Delivered', time: '~30 min' },
    ],
    eta: '25 – 35 min',
  },
  menu: {
    categories: [
      'All',
      'Breakfast',
      'Brunch',
      'Lunch',
      'Dinner',
      'Burgers',
      'Moroccan Plates',
      'Small Plates',
      'Vegan',
      'Vegetarian',
      'Cocktails',
      'Coffee',
      'Desserts',
      'Kids Menu',
      'Delivery Deals',
    ],
    items: [
      {
        id: 'breakfast-plate',
        name: 'Breakfast Plate',
        category: 'Breakfast',
        description:
          'Eggs your way, msemen, olives, fresh cheese, jam, butter, orange juice, and Moroccan mint tea.',
        price: 65,
        labels: ['Popular', 'Brunch'],
      },
      {
        id: 'rooftop-brunch',
        name: 'Rooftop Brunch Plate',
        category: 'Brunch',
        description:
          'A generous brunch board with pastries, savory bites, fresh fruit, and your choice of coffee or tea.',
        price: 95,
        labels: ['Signature', 'Brunch'],
      },
      {
        id: 'signature-burger',
        name: 'Marius Signature Burger',
        category: 'Burgers',
        description:
          'House beef patty, melted cheese, smoked sauce, crisp lettuce, brioche bun, and golden fries.',
        price: 85,
        labels: ['Signature', 'Popular'],
      },
      {
        id: 'chicken-tagine',
        name: 'Chicken Tagine',
        category: 'Moroccan Plates',
        description:
          'Slow-cooked chicken with preserved lemon, olives, and traditional Moroccan spices.',
        price: 90,
        labels: ['Popular'],
      },
      {
        id: 'moroccan-small-plates',
        name: 'Moroccan Small Plates',
        category: 'Small Plates',
        description:
          'A colorful selection of zaalouk, taktouka, carrots, and seasonal salads to share.',
        price: 60,
        labels: ['Vegetarian'],
      },
      {
        id: 'vegetarian-bowl',
        name: 'Vegetarian Bowl',
        category: 'Vegetarian',
        description:
          'Quinoa, roasted vegetables, hummus, herbs, and a citrus-tahini dressing.',
        price: 70,
        labels: ['Vegetarian', 'Lunch'],
      },
      {
        id: 'vegan-fresh',
        name: 'Vegan Fresh Plate',
        category: 'Vegan',
        description:
          'Crunchy seasonal vegetables, avocado, lentils, sprouts, and a lemon-olive oil dressing.',
        price: 75,
        labels: ['Vegan'],
      },
      {
        id: 'signature-cocktail',
        name: 'Signature Cocktail',
        category: 'Cocktails',
        description:
          'Bartender’s pick of the moment, crafted with fresh herbs, citrus, and premium spirits.',
        price: 95,
        labels: ['Cocktail', 'Signature'],
      },
      {
        id: 'mint-tea',
        name: 'Moroccan Mint Tea',
        category: 'Coffee',
        description:
          'Traditional gunpowder green tea brewed with fresh mint and just-right sweetness.',
        price: 39,
        labels: ['Popular'],
      },
      {
        id: 'fresh-coffee',
        name: 'Fresh Coffee Selection',
        category: 'Coffee',
        description:
          'Espresso, cappuccino, latte, or pour-over from carefully selected beans.',
        price: 42,
        labels: ['Popular'],
      },
      {
        id: 'dessert-trio',
        name: 'Dessert Trio',
        category: 'Desserts',
        description:
          'A trio of house desserts to share — perfect to close a meal with coffee or tea.',
        price: 80,
        labels: ['Signature'],
      },
      {
        id: 'kids-mini-meal',
        name: 'Kids Mini Meal',
        category: 'Kids Menu',
        description:
          'Mini burger or pasta, fries or veggies, and a drink — designed for little appetites.',
        price: 55,
        labels: ['Kids'],
      },
      {
        id: 'delivery-combo',
        name: 'Delivery Combo Box',
        category: 'Delivery Deals',
        description:
          'Burger, fries, drink, and a sweet treat — packed for the perfect Marius delivery.',
        price: 110,
        labels: ['Delivery', 'Popular'],
      },
      {
        id: 'family-meal',
        name: 'Family Sharing Meal',
        category: 'Delivery Deals',
        description:
          'Tagine or grilled platter, sides, salads, breads, and dessert — feeds 3–4 people.',
        price: 320,
        labels: ['Family', 'Delivery'],
      },
      {
        id: 'lunch-set',
        name: 'Marius Lunch Set',
        category: 'Lunch',
        description:
          'Starter, main, and a small dessert — a balanced midday set to keep your day moving.',
        price: 125,
        labels: ['Lunch', 'Popular'],
      },
      {
        id: 'dinner-feature',
        name: 'Chef’s Dinner Feature',
        category: 'Dinner',
        description:
          'A seasonal dinner plate from the chef, paired with a recommended drink.',
        price: 125,
        labels: ['Dinner', 'Signature'],
      },
    ],
  },
  offers: [
    {
      id: 'today-specials',
      title: 'Today’s Specials',
      tag: 'Daily',
      description: 'A rotating chef’s pick available today only — ask your server for details.',
      cta: 'See Today’s Pick',
    },
    {
      id: 'delivery-combo',
      title: 'Delivery Combo',
      tag: 'Delivery',
      description: 'Burger, fries, drink, and a sweet — built for delivery and great value.',
      cta: 'Order Combo',
    },
    {
      id: 'family-meal',
      title: 'Family Meal Offer',
      tag: 'Family',
      description: 'A generous shared meal for 3–4 people — perfect for evenings at home.',
      cta: 'Order Family Meal',
    },
    {
      id: 'dessert-coffee',
      title: 'Dessert & Coffee',
      tag: 'Sweet',
      description: 'A signature dessert paired with coffee — enjoy on the rooftop or at home.',
      cta: 'Add to Order',
    },
    {
      id: 'brunch',
      title: 'Brunch Offer',
      tag: 'Brunch',
      description: 'Weekend brunch board with coffee or tea — slow mornings, sunny rooftop.',
      cta: 'Reserve Brunch',
    },
    {
      id: 'seasonal',
      title: 'Eid / Seasonal Promo',
      tag: 'Seasonal',
      description: 'Seasonal placeholder — perfect for Eid, Ramadan iftar, or summer campaigns.',
      cta: 'Send Campaign Here',
    },
  ],
  reservation: {
    seating: [
      'Rooftop seating',
      'Outdoor seating',
      'Indoor table',
      'Romantic table',
      'Family table',
      'Group table',
    ],
    occasions: [
      'Breakfast',
      'Brunch',
      'Lunch',
      'Dinner',
      'Family meal',
      'Tourist visit',
      'Celebration',
    ],
    peakLine:
      'Peak dining demand runs from 12 PM to 9 PM — reserve ahead for lunch, dinner, rooftop seating, or family tables.',
  },
  features: {
    accessibility: [
      'Wheelchair-accessible car park',
      'Wheelchair-accessible entrance',
      'Wheelchair-accessible seating',
      'Wheelchair-accessible toilet',
    ],
    payments: ['Credit cards', 'Debit cards', 'NFC mobile payments'],
    parking: ['Free street parking', 'Free parking lot'],
    family: ['Good for kids', 'High chairs', 'Kids’ menu'],
    atmosphere: [
      'Casual',
      'Cosy',
      'Quiet',
      'Romantic',
      'Trendy',
    ],
    welcome: ['Solo dining', 'Groups welcome', 'Tourists welcome', 'Accepts reservations'],
    food: [
      'Halal food',
      'Cocktails',
      'Coffee',
      'Great tea selection',
      'Great dessert',
      'Quick bite',
      'Small plates',
      'Vegan options',
      'Vegetarian options',
      'Catering',
    ],
    service: [
      'Outdoor seating',
      'Rooftop seating',
      'Dine-in',
      'Delivery',
      'No-contact delivery',
      'Table service',
      'Breakfast',
      'Brunch',
      'Lunch',
      'Dinner',
      'Dessert',
    ],
  },
  rooftop: {
    headline: 'Rooftop, outdoor, and dining experience',
    body: 'A premium yet approachable Mohammédia spot — rooftop and outdoor seating, romantic and trendy atmosphere, with great coffee, cocktails, and desserts. Welcoming for solo diners, groups, families, and tourists.',
    tags: [
      'Rooftop seating',
      'Outdoor seating',
      'Romantic atmosphere',
      'Trendy atmosphere',
      'Coffee',
      'Cocktails',
      'Great dessert',
      'Breakfast · Brunch · Lunch · Dinner',
      'Tourists welcome',
      'Groups welcome',
    ],
  },
  ads: {
    intro:
      'Marius already invests in promo videos, social media content, and seasonal campaigns. A dedicated website turns every ad click into a direct order, reservation, WhatsApp message, call, or store visit.',
    sources: [
      { title: 'Paid promo traffic', detail: 'Promo videos & seasonal ads' },
      { title: 'Instagram audience', detail: '~9k followers' },
      { title: 'Facebook audience', detail: '~6.2k followers' },
      { title: 'Threads audience', detail: '~947 followers' },
    ],
    funnels: [
      { title: 'Direct delivery orders', detail: 'Own bikes — no third-party fees' },
      { title: 'WhatsApp order funnel', detail: 'Pre-filled order messages' },
      { title: 'Reservation funnel', detail: 'Lunch, dinner, rooftop, family' },
      { title: 'Google Maps / directions', detail: 'Walk-ins from search & Maps' },
    ],
  },
};

export const businessData = {
  ...baseData,
  menu: {
    ...baseData.menu,
    items: baseData.menu.items.map((item) => ({
      ...item,
      image: images.menu[item.id] || null,
    })),
  },
  offers: baseData.offers.map((offer) => ({
    ...offer,
    image: images.offers[offer.id] || null,
  })),
  hero: {
    ...baseData.hero,
    image: images.hero.main,
    imageAlt: images.hero.alt,
  },
  rooftop: {
    ...baseData.rooftop,
    image: images.rooftop.main,
    imageAlt: images.rooftop.alt,
  },
};

const cleanPhone = (digits) => digits.replace(/[^\d+]/g, '');

export const telLink = (phoneOrDigits = businessData.contact.phoneDigits) =>
  `tel:${cleanPhone(phoneOrDigits)}`;

export const waLink = (
  message = 'Hello Marius, I would like to place an order.',
  number = businessData.contact.whatsappDigits
) => `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

export const mapsLink = () => businessData.location.googleMapsUrl;

export const directionsLink = () => {
  const { lat, lng } = businessData.location.coordinates;
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
};

export const formatMad = (value) => `${value} MAD`;
