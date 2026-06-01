import type { User, Recipe } from './types';
export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Chef PlatePalate' }
];
export const MOCK_RECIPES: Recipe[] = [
  {
    id: 'scraped-1',
    title: 'Honey Harissa Roasted Carrots',
    description: 'Sweet, spicy, and perfectly charred carrots topped with whipped feta and toasted pistachios.',
    imageUrl: 'https://images.unsplash.com/photo-1590779033100-9f60705a2f3b?auto=format&fit=crop&w=800&q=80',
    ingredients: ['1lb Heirloom Carrots', '2 tbsp Harissa Paste', '3 tbsp Honey', '1 cup Feta Cheese', '1/4 cup Pistachios', 'Fresh Mint'],
    instructions: [
      'Preheat your oven to 425°F (220°C). Scrub the heirloom carrots but leave some of the green stems for that rustic aesthetic.',
      'In a small bowl, whisk together the harissa paste, honey, and a glug of olive oil until emulsified.',
      'Toss the carrots in the honey-harissa mixture on a large baking sheet, ensuring every inch is coated.',
      'Roast for 25-30 minutes until the edges are beautifully charred and the centers are tender.',
      'While roasting, whip the feta with a splash of cream or Greek yogurt in a food processor until silky smooth.',
      'Spread the whipped feta on a platter, top with hot carrots, crushed pistachios, and fresh mint leaves.'
    ],
    category: 'Side Dish',
    cuisine: 'Middle Eastern',
    cookingTime: '35 mins',
    difficulty: 'medium',
    authorHandle: '@earthy.eats',
    instagramUrl: 'https://instagram.com/p/placeholder1',
    servings: '4 people',
    notes: 'The char on the carrots is where the flavor lives—don\'t be afraid of those dark edges!'
  },
  {
    id: 'scraped-2',
    title: 'Slow-Roasted Tomato Confit Pasta',
    description: 'A luxurious, velvety pasta made with tomatoes slow-cooked in olive oil, garlic, and thyme.',
    imageUrl: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=800&q=80',
    ingredients: ['2 pints Cherry Tomatoes', '1 cup Extra Virgin Olive Oil', '6 cloves Garlic', 'Fresh Thyme', '500g Rigatoni', 'Burrata Cheese'],
    instructions: [
      'Place tomatoes, smashed garlic cloves, and thyme sprigs in a deep baking dish. Submerge them completely in the olive oil.',
      'Slow roast at 300°F (150°C) for about 45 minutes to an hour. The tomatoes should be bursting and soft, but not browned.',
      'Bring a large pot of salted water to a boil and cook the rigatoni until just shy of al dente.',
      'Reserve a cup of pasta water. Drain the pasta and return to the pot.',
      'Add several generous ladles of the tomato oil and the softened tomatoes to the pasta. Toss vigorously.',
      'Add pasta water as needed to create a glossy emulsion that coats every ridge of the rigatoni.',
      'Serve in deep bowls topped with a cold ball of burrata and a crack of black pepper.'
    ],
    category: 'Dinner',
    cuisine: 'Italian',
    cookingTime: '65 mins',
    difficulty: 'easy',
    authorHandle: '@rost.kitchen',
    instagramUrl: 'https://instagram.com/p/placeholder2',
    servings: '3 people',
    notes: 'Save the leftover tomato oil! It is liquid gold for dipping bread or frying eggs the next morning.'
  },
  {
    id: 'scraped-3',
    title: 'Crispy Miso Butter Salmon',
    description: 'Umami-rich miso butter glaze over perfectly seared salmon with a shatteringly crisp skin.',
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
    ingredients: ['2 Salmon Fillets', '2 tbsp White Miso', '2 tbsp Softened Butter', '1 tsp Grated Ginger', 'Bok Choy', 'Sesame Seeds'],
    instructions: [
      'Pat the salmon skin bone-dry with paper towels. This is the most crucial step for a crispy result.',
      'Mix the miso, butter, and ginger into a smooth paste.',
      'Place salmon skin-side down in a cold non-stick pan. Turn heat to medium-high.',
      'Press down firmly with a spatula for the first 60 seconds to prevent curling.',
      'Sear for 5-6 minutes until the skin is golden and crispy. Flip the fish.',
      'Immediately brush the miso butter generously over the crispy skin side.',
      'Cook for another 2 minutes while the butter melts and glazes the fish.',
      'Serve alongside steamed bok choy and sprinkle with toasted sesame seeds.'
    ],
    category: 'Dinner',
    cuisine: 'Japanese Fusion',
    cookingTime: '15 mins',
    difficulty: 'medium',
    authorHandle: '@the.modern.chef',
    instagramUrl: 'https://instagram.com/p/placeholder3',
    servings: '2 people',
    notes: 'The "cold pan" method ensures the fat renders out slowly, resulting in the crispiest skin imaginable.'
  }
];