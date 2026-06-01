import type { User, Recipe } from './types';
export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Editorial Curator' }
];
export const MOCK_RECIPES: Recipe[] = [
  {
    id: 'editorial-1',
    title: 'Miso-Maple Roasted Squash',
    description: 'A sophisticated autumn side dish where the deep umami of white miso meets the woody sweetness of maple syrup.',
    imageUrl: 'https://images.unsplash.com/photo-1506459225024-1428097a7e18?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      '2 lbs Honeynut or Butternut squash, halved and seeded',
      '2 tbsp White Miso paste',
      '3 tbsp Grade A Maple Syrup',
      '2 tbsp Neutral oil (Grapeseed or Avocado)',
      '1 tbsp Rice vinegar',
      '1/4 cup Toasted pumpkin seeds (pepitas)',
      'Flaky sea salt and black pepper'
    ],
    instructions: [
      'Preheat your oven to 400°F (200°C). Line a large rimmed baking sheet with parchment paper.',
      'In a small bowl, whisk together the miso, maple syrup, oil, and rice vinegar until a smooth emulsion forms.',
      'Score the flesh of the squash in a crosshatch pattern, being careful not to cut through the skin.',
      'Brush the miso-maple glaze generously over the cut sides of the squash. Season lightly with black pepper.',
      'Roast for 35-45 minutes, brushing with more glaze halfway through, until the squash is tender and the edges are caramelized and slightly charred.',
      'Remove from oven, sprinkle with toasted pumpkin seeds and a pinch of flaky salt before serving hot.'
    ],
    category: 'Side Dish',
    cuisine: 'Modern American',
    cookingTime: '55 mins',
    difficulty: 'easy',
    sourceName: 'NYT Cooking',
    sourceUrl: 'https://cooking.nytimes.com',
    servings: '4 servings',
    notes: 'The key to the depth of flavor is the caramelization. If your oven runs cool, give it an extra 5 minutes to ensure the miso glaze turns a dark, rich brown.'
  },
  {
    id: 'editorial-2',
    title: 'Saffron & Garlic Shrimp Orzo',
    description: 'A vibrant, one-pan Mediterranean masterpiece featuring aromatics steeped in golden saffron-infused stock.',
    imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      '1 lb Large shrimp, peeled and deveined',
      '1.5 cups Orzo pasta',
      '3 cups Chicken or Seafood stock',
      'A generous pinch of Saffron threads',
      '4 cloves Garlic, thinly sliced',
      '1 Shallot, finely minced',
      '1/2 cup Dry white wine',
      'Fresh parsley and Lemon wedges'
    ],
    instructions: [
      'Warm the stock in a small saucepan and add the saffron threads. Let steep for at least 10 minutes until the liquid is deep gold.',
      'In a wide skillet, heat olive oil over medium heat. Sauté the shallots and garlic until translucent and fragrant (about 3 minutes).',
      'Add the dry orzo to the skillet. Toast the grains, stirring constantly, for 2-3 minutes until they smell nutty and turn golden-brown.',
      'Deglaze the pan with white wine, scraping up any browned bits. Let the wine reduce by half.',
      'Pour in the saffron stock. Bring to a gentle simmer, cover, and cook for 8-10 minutes, stirring occasionally to prevent sticking.',
      'Once the orzo is nearly tender, nestle the shrimp into the pasta. Cover and cook for another 3-4 minutes until the shrimp are pink and opaque.',
      'Finish with a squeeze of fresh lemon and a handful of chopped parsley.'
    ],
    category: 'Dinner',
    cuisine: 'Mediterranean',
    cookingTime: '30 mins',
    difficulty: 'medium',
    sourceName: 'Bon Appétit',
    sourceUrl: 'https://www.bonappetit.com',
    servings: '3 servings',
    notes: 'The key to the orzo is toastiness—don’t skip browning the dry grains in the skillet; it provides a structural integrity and nutty flavor that defines the dish.'
  },
  {
    id: 'editorial-3',
    title: 'Classic Shakshuka with Marinated Feta',
    description: 'Poached eggs in a rich, spiced tomato and bell pepper sauce, elevated with herb-marinated feta cheese.',
    imageUrl: 'https://images.unsplash.com/photo-1590412200988-a436bb7050a8?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      '6 Large eggs',
      '1 can (28oz) Whole peeled tomatoes, crushed by hand',
      '2 Red bell peppers, sliced into strips',
      '1 Large onion, diced',
      '2 tsp Smoked Paprika',
      '1 tsp Cumin seeds',
      '1/2 tsp Cayenne pepper',
      '200g Feta cheese, cubed and tossed with olive oil and oregano'
    ],
    instructions: [
      'In a heavy cast-iron skillet, sauté onions and bell peppers in olive oil until soft and starting to brown (about 8-10 minutes).',
      'Add the cumin, paprika, and cayenne. Toast the spices for 1 minute until highly aromatic.',
      'Pour in the hand-crushed tomatoes and their juices. Simmer uncovered for 15-20 minutes until the sauce thickens significantly.',
      'Using the back of a spoon, create 6 small wells in the sauce. Carefully crack an egg into each well.',
      'Cover the skillet and cook for 5-8 minutes. You want the whites to be set but the yolks to remain beautifully runny.',
      'Remove from heat. Scatter the marinated feta cubes and fresh cilantro over the top. Serve immediately with crusty sourdough bread.'
    ],
    category: 'Breakfast',
    cuisine: 'Middle Eastern',
    cookingTime: '40 mins',
    difficulty: 'medium',
    sourceName: 'The Modern Pantry',
    sourceUrl: 'https://www.themodernpantry.com',
    servings: '2-4 servings',
    notes: 'For a truly professional finish, hand-crush the whole tomatoes. This results in a sauce with varied textures rather than the uniform mush of canned crushed tomatoes.'
  }
];