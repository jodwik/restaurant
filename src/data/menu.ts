import { FoodItem } from '../types';

export const menuItems: FoodItem[] = [
  // North Indian Specialties
  {
    id: '1',
    name: 'Butter Chicken',
    description: 'Tender chicken in rich tomato-based creamy sauce with aromatic spices',
    price: 320,
    image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg',
    category: 'North Indian',
    isVeg: false,
    rating: 4.8,
    preparationTime: '25 mins',
    ingredients: ['Chicken', 'Tomatoes', 'Cream', 'Butter', 'Garam Masala', 'Garlic'],
    spiceLevel: 'medium'
  },
  {
    id: '2',
    name: 'Paneer Makhani',
    description: 'Cottage cheese cubes in velvety tomato gravy with cashews and cream',
    price: 280,
    image: 'https://images.pexels.com/photos/12737659/pexels-photo-12737659.jpeg',
    category: 'North Indian',
    isVeg: true,
    rating: 4.6,
    preparationTime: '20 mins',
    ingredients: ['Paneer', 'Tomatoes', 'Cashews', 'Cream', 'Fenugreek'],
    spiceLevel: 'mild'
  },
  {
    id: '3',
    name: 'Biryani (Chicken)',
    description: 'Aromatic basmati rice layered with tender chicken and traditional spices',
    price: 450,
    image: 'https://images.pexels.com/photos/8879227/pexels-photo-8879227.jpeg',
    category: 'Biryani',
    isVeg: false,
    rating: 4.9,
    preparationTime: '45 mins',
    ingredients: ['Basmati Rice', 'Chicken', 'Yogurt', 'Saffron', 'Fried Onions'],
    spiceLevel: 'medium'
  },
  {
    id: '4',
    name: 'Dal Tadka',
    description: 'Yellow lentils tempered with cumin, garlic and aromatic spices',
    price: 180,
    image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg',
    category: 'Lentils',
    isVeg: true,
    rating: 4.5,
    preparationTime: '20 mins',
    ingredients: ['Yellow Lentils', 'Cumin', 'Garlic', 'Tomatoes', 'Turmeric'],
    spiceLevel: 'mild'
  },
  {
    id: '5',
    name: 'Tandoori Roti',
    description: 'Freshly baked whole wheat bread in traditional tandoor oven',
    price: 25,
    image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg',
    category: 'Breads',
    isVeg: true,
    rating: 4.4,
    preparationTime: '10 mins',
    ingredients: ['Whole Wheat Flour', 'Salt', 'Water'],
    spiceLevel: 'mild'
  },
  {
    id: '6',
    name: 'Masala Chai',
    description: 'Traditional Indian spiced tea with milk and aromatic herbs',
    price: 40,
    image: 'https://images.pexels.com/photos/1438444/pexels-photo-1438444.jpeg',
    category: 'Beverages',
    isVeg: true,
    rating: 4.7,
    preparationTime: '5 mins',
    ingredients: ['Tea Leaves', 'Milk', 'Cardamom', 'Ginger', 'Sugar'],
    spiceLevel: 'mild'
  },
  {
    id: '7',
    name: 'Aloo Gobi',
    description: 'Dry curry made with potatoes and cauliflower with traditional spices',
    price: 220,
    image: 'https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg',
    category: 'Vegetables',
    isVeg: true,
    rating: 4.3,
    preparationTime: '25 mins',
    ingredients: ['Potatoes', 'Cauliflower', 'Turmeric', 'Cumin', 'Coriander'],
    spiceLevel: 'medium'
  },
  {
    id: '8',
    name: 'Chicken Tikka',
    description: 'Chargrilled chicken marinated in yogurt and traditional spices',
    price: 380,
    image: 'https://images.pexels.com/photos/4331491/pexels-photo-4331491.jpeg',
    category: 'Starters',
    isVeg: false,
    rating: 4.8,
    preparationTime: '30 mins',
    ingredients: ['Chicken', 'Yogurt', 'Red Chili', 'Garam Masala', 'Lemon'],
    spiceLevel: 'spicy'
  },
  {
    id: '9',
    name: 'Gulab Jamun',
    description: 'Soft milk dumplings soaked in rose-flavored sugar syrup',
    price: 120,
    image: 'https://images.pexels.com/photos/4331491/pexels-photo-4331491.jpeg',
    category: 'Desserts',
    isVeg: true,
    rating: 4.6,
    preparationTime: '5 mins',
    ingredients: ['Milk Powder', 'Sugar', 'Rose Water', 'Cardamom'],
    spiceLevel: 'mild'
  },
  {
    id: '10',
    name: 'Vegetable Biryani',
    description: 'Fragrant basmati rice with mixed vegetables and aromatic spices',
    price: 350,
    image: 'https://images.pexels.com/photos/8879227/pexels-photo-8879227.jpeg',
    category: 'Biryani',
    isVeg: true,
    rating: 4.5,
    preparationTime: '40 mins',
    ingredients: ['Basmati Rice', 'Mixed Vegetables', 'Saffron', 'Yogurt'],
    spiceLevel: 'medium'
  }
];

export const categories = [
  'All',
  'North Indian',
  'Biryani',
  'Starters',
  'Vegetables',
  'Lentils',
  'Breads',
  'Beverages',
  'Desserts'
];

export const getRelatedItems = (item: FoodItem): FoodItem[] => {
  return menuItems
    .filter(menuItem => 
      menuItem.id !== item.id && 
      (menuItem.category === item.category || menuItem.isVeg === item.isVeg)
    )
    .slice(0, 4);
};