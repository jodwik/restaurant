import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, Leaf, Plus, ArrowLeft } from 'lucide-react';
import { menuItems, getRelatedItems } from '../data/menu';
import { useCart } from '../context/CartContext';
import FoodCard from '../components/FoodCard';

const FoodDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { dispatch } = useCart();
  
  const food = menuItems.find(item => item.id === id);
  
  if (!food) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Food item not found</h2>
          <Link to="/menu" className="text-orange-400 hover:text-orange-500 font-medium">
            ← Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  const relatedItems = getRelatedItems(food);

  const getSpiceLevelColor = (level: string) => {
    switch (level) {
      case 'mild': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'spicy': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const handleAddToCart = () => {
    dispatch({ type: 'ADD_ITEM', payload: food });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link 
          to="/menu"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-orange-400 transition-colors duration-200 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Menu</span>
        </Link>

        {/* Food Details */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <img 
              src={food.image} 
              alt={food.name}
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
          
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-3 mb-3">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{food.name}</h1>
                {food.isVeg && (
                  <div className="bg-green-600 text-white px-3 py-1 rounded-full flex items-center space-x-1 text-sm">
                    <Leaf className="w-4 h-4" />
                    <span>Veg</span>
                  </div>
                )}
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">{food.description}</p>
            </div>

            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                <span className="font-semibold text-gray-900">{food.rating}</span>
                <span className="text-gray-600">(127 reviews)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-gray-500" />
                <span className="text-gray-700">{food.preparationTime}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-2xl md:text-3xl font-bold text-gray-900">₹{food.price}</span>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${getSpiceLevelColor(food.spiceLevel)}`}>
                {food.spiceLevel.charAt(0).toUpperCase() + food.spiceLevel.slice(1)} Spice
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Ingredients</h3>
              <div className="flex flex-wrap gap-2">
                {food.ingredients.map((ingredient, index) => (
                  <span 
                    key={index}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full bg-orange-400 hover:bg-orange-500 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 hover:scale-105 flex items-center justify-center space-x-3"
            >
              <Plus className="w-5 h-5" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>

        {/* Related Items */}
        {relatedItems.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedItems.map(item => (
                <FoodCard key={item.id} food={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodDetail;