
import React, { useState } from 'react';
import { PRODUCTS } from '../data';

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Toothpaste', 'Brushes', 'Kids', 'Electrical'];

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const [ratings, setRatings] = useState({});

  const handleRate = (id, rating) => {
    setRatings(prev => ({ ...prev, [id]: rating }));
  };

  return (
    <div className="fade-in max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Belleville Products</h2>
        <div className="flex flex-wrap gap-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-bold border transition-all ${activeCategory === cat ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col group">
            <div className="relative aspect-square overflow-hidden bg-slate-50">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-bold text-blue-900 shadow-sm">
                ${product.price}
              </div>
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-1">{product.category}</span>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{product.name}</h3>
              <p className="text-slate-500 text-sm mb-4 flex-grow">{product.description}</p>
              
              <div className="flex items-center gap-1 mb-6">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    onClick={() => handleRate(product.id, star)}
                    className={`text-lg transition-colors ${star <= (ratings[product.id] || product.rating) ? 'text-yellow-400' : 'text-slate-200'}`}
                  >
                    <i className="fas fa-star"></i>
                  </button>
                ))}
                <span className="ml-2 text-xs font-bold text-slate-400">({ratings[product.id] || product.rating}.0)</span>
              </div>

              <button className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-lg">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
