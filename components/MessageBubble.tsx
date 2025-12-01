import React from 'react';
import { Message, Restaurant, Dish } from '../types';
import { Bot, User, ShoppingBag, Info, Flame, Wheat, Drumstick } from 'lucide-react';
import { Button } from './Button';

interface MessageBubbleProps {
  message: Message;
  onSelectRestaurant?: (restaurant: Restaurant) => void;
  onAddToCart?: (dish: Dish) => void;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ 
  message, 
  onSelectRestaurant,
  onAddToCart 
}) => {
  const isBot = message.sender === 'bot';

  return (
    <div className={`flex w-full ${isBot ? 'justify-start' : 'justify-end'} mb-6 animate-fade-in-up`}>
      <div className={`flex max-w-[90%] md:max-w-[80%] ${isBot ? 'flex-row' : 'flex-row-reverse'} gap-3`}>
        
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center ${isBot ? 'bg-white border border-gray-100 shadow-sm' : 'bg-ifood'}`}>
          {isBot ? <Bot size={20} className="text-ifood" /> : <User size={20} className="text-white" />}
        </div>

        {/* Content Container */}
        <div className="flex flex-col gap-2">
          
          {/* Text Bubble */}
          <div className={`p-4 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed whitespace-pre-line
            ${isBot 
              ? 'bg-white text-gray-700 rounded-tl-none border border-gray-100' 
              : 'bg-ifood text-white rounded-tr-none'
            }`}>
            {message.text}
          </div>

          {/* RICH UI: Restaurant List */}
          {isBot && message.restaurantOptions && (
            <div className="flex flex-col gap-3 mt-1 w-full">
              {message.restaurantOptions.map((rest) => (
                <div 
                  key={rest.id}
                  onClick={() => onSelectRestaurant?.(rest)}
                  className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-ifood/30 transition-all cursor-pointer group"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-gray-900 group-hover:text-ifood transition-colors">{rest.name}</h3>
                      <p className="text-xs text-gray-500 mt-1">{rest.style}</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded-full group-hover:bg-red-50 transition-colors">
                      <Bot size={16} className="text-gray-400 group-hover:text-ifood" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* RICH UI: Dish Details */}
          {isBot && message.dishOptions && (
            <div className="flex flex-col gap-6 mt-2 w-full">
              {message.dishOptions.map((dish) => (
                <div key={dish.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-md">
                  {/* Visual Simulation */}
                  <div className="relative h-48 w-full bg-gray-200 group">
                    <img 
                      src={dish.imagePlaceholder} 
                      alt={dish.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                      <p className="text-white text-xs italic opacity-90">
                        <span className="font-bold">Simulação Visual:</span> {dish.visualDescription}
                      </p>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-lg font-bold text-gray-900">{dish.name} 🥘</h3>
                    </div>
                    
                    <div className="flex items-start gap-2 mb-4 text-sm text-gray-600">
                      <Info size={16} className="mt-0.5 text-ifood flex-shrink-0" />
                      <p><strong>O que vem:</strong> {dish.description}</p>
                    </div>

                    {/* Nutrition Grid */}
                    <div className="grid grid-cols-3 gap-2 mb-5 bg-gray-50 p-3 rounded-lg border border-gray-100">
                      <div className="flex flex-col items-center justify-center text-center">
                         <Flame size={18} className="text-orange-500 mb-1" />
                         <span className="text-xs text-gray-500">Calorias</span>
                         <span className="font-bold text-gray-800">{dish.calories}</span>
                      </div>
                      <div className="flex flex-col items-center justify-center text-center border-l border-gray-200">
                         <Drumstick size={18} className="text-red-500 mb-1" />
                         <span className="text-xs text-gray-500">Proteína</span>
                         <span className="font-bold text-gray-800">{dish.protein}g</span>
                      </div>
                      <div className="flex flex-col items-center justify-center text-center border-l border-gray-200">
                         <Wheat size={18} className="text-yellow-600 mb-1" />
                         <span className="text-xs text-gray-500">Carbo</span>
                         <span className="font-bold text-gray-800">{dish.carbs}g</span>
                      </div>
                    </div>

                    <Button 
                      className="w-full"
                      onClick={() => onAddToCart?.(dish)}
                    >
                      <ShoppingBag size={18} />
                      Adicionar à Sacola Fit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};