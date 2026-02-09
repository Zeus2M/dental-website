
import React from 'react';

const Home = () => {
  return (
    <div className="fade-in">
      <section className="relative h-[500px] flex items-center justify-center text-center text-white overflow-hidden bg-blue-900">
        <img 
          src="https://picsum.photos/seed/dentist-hero/1200/600" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
          alt="Clinic Background"
        />
        <div className="relative z-10 max-w-4xl px-6">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">Elevate Your Smile with Modern Care</h2>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl mx-auto font-light">
            Providing industry-leading resources for both patients and professionals. Your journey to perfect oral health starts here.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition shadow-lg">Our Products</button>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition shadow-lg border border-blue-500">Contact Us</button>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">Professional Ed</h3>
            <p className="text-slate-600 leading-relaxed">Curated courses, research papers, and faculty resources for dental professionals and students.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
              <i className="fas fa-heartbeat"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">Patient Care</h3>
            <p className="text-slate-600 leading-relaxed">Comprehensive guides for oral hygiene, preventative measures, and specialized care instructions.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group">
            <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <i className="fas fa-microscope"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">Research</h3>
            <p className="text-slate-600 leading-relaxed">Stay updated with the latest breakthroughs, clinical trials, and dental technology advances.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
