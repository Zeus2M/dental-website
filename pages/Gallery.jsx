
import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../data';

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="fade-in max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Gallery</h2>
        <p className="text-slate-600">Take a look inside Belleville Dental through our lens.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {GALLERY_IMAGES.map(img => (
          <div 
            key={img.id}    
            onClick={() => setSelectedImg(img.url)}
            className="aspect-square rounded-2xl overflow-hidden shadow-sm cursor-zoom-in group relative"
          >
            <img src={img.url} alt={img.caption} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
              <p className="text-white text-sm font-bold">{img.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedImg && (
        <div 
          className="fixed inset-0 bg-black/90 z-[200] flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setSelectedImg(null)}
        >
          <img src={selectedImg} className="max-w-full max-h-[90vh] rounded-lg shadow-2xl" alt="Large Preview" />
          <button className="absolute top-8 right-8 text-white text-4xl">&times;</button>
        </div>
      )}
    </div>
  );
};

export default Gallery;
