// EDIT THIS FILE to add, remove, or update product cards.
// Duplicate one object and change its fields to add another product.
// Photo files go in public/images/ and the image path should start with /images/
//
// Fields:
// id: unique URL-safe identifier
// name: product title
// category: category label
// desc: short description
// image: photo path
// fallback: emoji shown if the photo is missing
// featured: true to show on Home page, false to keep only on Products page

export const products = [
  {
    id: 'red-chilli',
    name: 'Red Chilli Powder',
    category: 'Spices',
    desc: 'Bold colour, rich aroma and authentic spicy taste.',
    image: '/images/red-chilli.jpg',
    fallback: '🌶️',
    featured: true
  },
  {
    id: 'turmeric',
    name: 'Turmeric Powder',
    category: 'Spices',
    desc: 'Golden colour and earthy flavour for everyday cooking.',
    image: '/images/turmeric.jpg',
    fallback: '🟡',
    featured: true
  },
  {
    id: 'coriander',
    name: 'Coriander Powder',
    category: 'Spices',
    desc: 'Fragrant, fresh and carefully processed for flavour.',
    image: '/images/coriander.jpg',
    fallback: '🌿',
    featured: true
  },
  {
    id: 'detergent-powder',
    name: 'Detergent Powder',
    category: 'FMCG',
    desc: 'Effective cleaning powder for everyday laundry and fresh, clean clothes.',
    image: '/images/garam-masala.jpg',
    fallback: '🧺',
    featured: true
  },
  {
    id: 'besan',
    name: 'Besan (Gram Flour)',
    category: 'Food Products',
    desc: 'Quality gram flour for traditional recipes, snacks and everyday cooking.',
    image: '/images/besan.jpg',
    fallback: '🌾',
    featured: false
  },
  {
    id: 'tea-leaves',
    name: 'Tea Leaves',
    category: 'FMCG',
    desc: 'A refreshing tea blend for a rich aroma and enjoyable everyday tea.',
    image: '/images/tea-leaves.jpg',
    fallback: '🍵',
    featured: false
  },
  {
    id: 'dishwash',
    name: 'Dishwash',
    category: 'FMCG',
    desc: 'Dishwashing product for cleaning utensils and removing everyday grease.',
    image: '/images/dishwash.jpg',
    fallback: '🧽',
    featured: false
  },
  {
    id: 'wheat-flour',
    name: 'Wheat Flour (Gehu Aata)',
    category: 'Food Products',
    desc: 'Everyday wheat flour for chapatis, rotis and home cooking.',
    image: '/images/wheat-flour.jpg',
    fallback: '🌾',
    featured: false
  },
  {
    id: 'cooking-oil',
    name: 'Cooking Oil',
    category: 'Food Products',
    desc: 'Cooking oil for everyday food preparation and household kitchens.',
    image: '/images/cooking-oil.jpg',
    fallback: '🫗',
    featured: false
  },
  {
    id: 'rice',
    name: 'Rice',
    category: 'Food Products',
    desc: 'Everyday rice for delicious meals and traditional Indian cooking.',
    image: '/images/rice.jpg',
    fallback: '🍚',
    featured: false
  },
  {
    id: 'shampoo',
    name: 'Shampoo',
    category: 'FMCG',
    desc: 'Hair care product for everyday cleansing and personal care.',
    image: '/images/shampoo.jpg',
    fallback: '🧴',
    featured: false
  },
  {
    id: 'soap',
    name: 'Soap',
    category: 'FMCG',
    desc: 'Everyday personal hygiene and cleansing product.',
    image: '/images/soap.jpg',
    fallback: '🧼',
    featured: false
  },
  {
    id: 'fmcg-products',
    name: 'FMCG Products',
    category: 'FMCG',
    desc: 'A growing range of everyday products for retail partners.',
    image: '/images/fmcg.jpg',
    fallback: '🛍️',
    featured: false
  },
  {
    id: 'retail-bulk-packs',
    name: 'Retail & Bulk Packs',
    category: 'Business Supply',
    desc: 'Supply and pack options tailored to business requirements.',
    image: '/images/bulk-packs.jpg',
    fallback: '📦',
    featured: false
  }
];