const u = (id, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const images = {
  hero: {
    main: u('photo-1517248135467-4c7edcad34c4', 1100),
    alt: 'A warm, dimly lit modern restaurant interior',
  },
  rooftop: {
    main: u('photo-1466978913421-dad2ebd01d17', 1100),
    alt: 'Rooftop dining at sunset with string lights',
  },
  reservation: {
    main: u('photo-1414235077428-338989a2e8c0', 1000),
    alt: 'A beautifully set restaurant table for guests',
  },

  offers: {
    'today-specials': u('photo-1551183053-bf91a1d81141', 900),
    'delivery-combo': u('photo-1568901346375-23c9450c58cd', 900),
    'family-meal': u('photo-1414235077428-338989a2e8c0', 1100),
    'dessert-coffee': u('photo-1488477181946-6428a0291777', 900),
    brunch: u('photo-1533089860892-a7c6f0a88666', 900),
    seasonal: u('photo-1547573854-74d2a71d0826', 900),
  },

  social: {
    facebookPromo: u('photo-1414235077428-338989a2e8c0', 1100),
  },

  menu: {
    'breakfast-plate': u('photo-1525351484163-7529414344d8', 800),
    'rooftop-brunch': u('photo-1533089860892-a7c6f0a88666', 800),
    'signature-burger': u('photo-1568901346375-23c9450c58cd', 800),
    'chicken-tagine': u('photo-1547573854-74d2a71d0826', 800),
    'moroccan-small-plates': u('photo-1565958011703-44f9829ba187', 800),
    'vegetarian-bowl': u('photo-1546069901-ba9599a7e63c', 800),
    'vegan-fresh': u('photo-1540420773420-3366772f4999', 800),
    'signature-cocktail': u('photo-1551024506-0bccd828d307', 800),
    'mint-tea': u('photo-1597318181409-cf64d0b5d8a2', 800),
    'fresh-coffee': u('photo-1509042239860-f550ce710b93', 800),
    'dessert-trio': u('photo-1488477181946-6428a0291777', 800),
    'kids-mini-meal': u('photo-1571091718767-18b5b1457add', 800),
    'delivery-combo': u('photo-1606755962773-d324e0a13086', 800),
    'family-meal': u('photo-1414235077428-338989a2e8c0', 800),
    'lunch-set': u('photo-1551183053-bf91a1d81141', 800),
    'dinner-feature': u('photo-1559339352-11d035aa65de', 800),
  },

  instagramFallback: [
    {
      id: 'fb-1',
      image: u('photo-1568901346375-23c9450c58cd', 600),
      caption: 'Marius signature burger night',
    },
    {
      id: 'fb-2',
      image: u('photo-1509042239860-f550ce710b93', 600),
      caption: 'Slow morning · fresh coffee',
    },
    {
      id: 'fb-3',
      image: u('photo-1466978913421-dad2ebd01d17', 600),
      caption: 'Rooftop sunset',
    },
    {
      id: 'fb-4',
      image: u('photo-1551024506-0bccd828d307', 600),
      caption: 'Cocktail of the week',
    },
    {
      id: 'fb-5',
      image: u('photo-1488477181946-6428a0291777', 600),
      caption: 'New dessert trio',
    },
    {
      id: 'fb-6',
      image: u('photo-1533089860892-a7c6f0a88666', 600),
      caption: 'Weekend brunch board',
    },
    {
      id: 'fb-7',
      image: u('photo-1547573854-74d2a71d0826', 600),
      caption: 'Chicken tagine, slow-cooked',
    },
    {
      id: 'fb-8',
      image: u('photo-1414235077428-338989a2e8c0', 600),
      caption: 'Family table, full house',
    },
    {
      id: 'fb-9',
      image: u('photo-1540420773420-3366772f4999', 600),
      caption: 'Fresh, vegan, ready to deliver',
    },
  ],
};
