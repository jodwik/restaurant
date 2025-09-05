import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Star, Clock, Leaf } from 'lucide-react';
import { FoodItem } from '../types';
import { useCart } from '../context/CartContext';

interface FoodCardProps {
  food: FoodItem;
}

const FoodCard: React.FC<FoodCardProps> = ({ food }) => {
  const { dispatch } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch({ type: 'ADD_ITEM', payload: food });
  };

  const getSpiceLevelColor = (level: string) => {
    switch (level) {
      case 'mild': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'spicy': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <Link to={`/food/${food.id}`} className="block">
      <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group">
        <div className="relative">
          <img 
            src={food.image} 
            alt={food.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {food.isVeg && (
            <div className="absolute top-3 left-3 bg-green-600 text-white px-2 py-1 rounded-full flex items-center space-x-1 text-xs">
              <Leaf className="w-3 h-3" />
              <span>Veg</span>
            </div>
          )}
          <div className="absolute top-3 right-3 bg-white text-gray-800 px-2 py-1 rounded-full flex items-center space-x-1 text-xs font-medium">
            <Star className="w-3 h-3 text-yellow-500 fill-current" />
            <span>{food.rating}</span>
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-lg text-gray-900 mb-2">{food.name}</h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{food.description}</p>
          
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>{food.preparationTime}</span>
              <span className={`ml-2 ${getSpiceLevelColor(food.spiceLevel)} capitalize`}>
                {food.spiceLevel}
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-gray-900">₹{food.price}</span>
            <button
              onClick={handleAddToCart}
              className="bg-orange-400 hover:bg-orange-500 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors duration-200 group"
            >
              <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200" />
              <span className="font-medium">Add</span>
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default FoodCard;