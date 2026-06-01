import type { User, Recipe } from './types';
export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Chef PlatePalate' }
];
export const MOCK_RECIPES: Recipe[] = [
  {
    id: 'r1',
    title: 'Vibrant Avocado Toast',
    description: 'Crispy sourdough topped with smashed avocado, radish, and chili flakes.',
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    ingredients: ['2 slices sourdough', '1 ripe avocado', 'Radishes', 'Chili flakes', 'Lemon juice'],
    instructions: ['Toast sourdough.', 'Mash avocado with lemon.', 'Spread and top with toppings.'],
    category: 'Breakfast',
    cuisine: 'Modern American',
    cookingTime: '10 mins',
    difficulty: 'easy'
  },
  {
    id: 'r2',
    title: 'Fresh Salmon Poke Bowl',
    description: 'Sustainably sourced salmon with sushi rice, edamame, and pickled ginger.',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba959f97edf4?auto=format&fit=crop&w=800&q=80',
    ingredients: ['Sushi rice', 'Fresh salmon', 'Edamame', 'Avocado', 'Soy sauce'],
    instructions: ['Cook rice.', 'Dice salmon.', 'Assemble bowl and season.'],
    category: 'Lunch',
    cuisine: 'Hawaiian',
    cookingTime: '20 mins',
    difficulty: 'medium'
  },
  {
    id: 'r3',
    title: 'Roasted Garlic Pasta',
    description: 'A comforting bowl of linguine tossed in a rich, roasted garlic butter sauce.',
    imageUrl: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=800&q=80',
    ingredients: ['Linguine', 'Garlic', 'Butter', 'Parmesan', 'Parsley'],
    instructions: ['Boil pasta.', 'Roast garlic.', 'Toss together with butter and cheese.'],
    category: 'Dinner',
    cuisine: 'Italian',
    cookingTime: '30 mins',
    difficulty: 'easy'
  },
  {
    id: 'r4',
    title: 'Spiced Chickpea Salad',
    description: 'Crispy chickpeas with fresh herbs, cucumber, and a tahini dressing.',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    ingredients: ['Chickpeas', 'Cucumber', 'Cherry tomatoes', 'Tahini', 'Lemon'],
    instructions: ['Roast chickpeas.', 'Chop vegetables.', 'Whisk dressing and toss.'],
    category: 'Salad',
    cuisine: 'Mediterranean',
    cookingTime: '25 mins',
    difficulty: 'easy'
  },
  {
    id: 'r5',
    title: 'Berry Smoothie Bowl',
    description: 'Thick berry blend topped with granola, chia seeds, and fresh fruit.',
    imageUrl: 'https://images.unsplash.com/photo-1494390248081-4e521a5940db?auto=format&fit=crop&w=800&q=80',
    ingredients: ['Frozen berries', 'Banana', 'Almond milk', 'Granola', 'Chia seeds'],
    instructions: ['Blend fruit and milk.', 'Pour into bowl.', 'Add toppings.'],
    category: 'Breakfast',
    cuisine: 'Healthy',
    cookingTime: '5 mins',
    difficulty: 'easy'
  },
  {
    id: 'r6',
    title: 'Truffle Mushroom Risotto',
    description: 'Creamy arborio rice with wild mushrooms and a touch of truffle oil.',
    imageUrl: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80',
    ingredients: ['Arborio rice', 'Mushrooms', 'Vegetable stock', 'Truffle oil', 'Parmesan'],
    instructions: ['Sauté mushrooms.', 'Add rice and toast.', 'Gradually add stock while stirring.'],
    category: 'Dinner',
    cuisine: 'Italian',
    cookingTime: '45 mins',
    difficulty: 'hard'
  },
  {
    id: 'r7',
    title: 'Thai Green Curry',
    description: 'A fragrant and spicy coconut curry with bamboo shoots and basil.',
    imageUrl: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=80',
    ingredients: ['Coconut milk', 'Green curry paste', 'Chicken/Tofu', 'Basil', 'Bamboo shoots'],
    instructions: ['Simmer curry paste.', 'Add coconut milk and protein.', 'Garnish with basil.'],
    category: 'Dinner',
    cuisine: 'Thai',
    cookingTime: '30 mins',
    difficulty: 'medium'
  },
  {
    id: 'r8',
    title: 'Classic Margherita Pizza',
    description: 'Homemade dough with san marzano tomatoes, fresh mozzarella, and basil.',
    imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?auto=format&fit=crop&w=800&q=80',
    ingredients: ['Pizza dough', 'Mozzarella', 'Basil', 'Tomato sauce'],
    instructions: ['Stretch dough.', 'Add toppings.', 'Bake at high heat.'],
    category: 'Dinner',
    cuisine: 'Italian',
    cookingTime: '20 mins',
    difficulty: 'medium'
  }
];