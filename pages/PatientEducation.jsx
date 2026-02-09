
import React from 'react';

const PatientEducation = () => {
  const articles = [
    { title: "The Hidden Truth about Sugary Drinks", category: "Diet", icon: "fa-wine-glass-alt", color: "text-red-500 bg-red-50" },
    { title: "Proper Brushing Techniques for Seniors", category: "Hygiene", icon: "fa-broom", color: "text-blue-500 bg-blue-50" },
    { title: "Preparing Your Child for Their First Visit", category: "Kids", icon: "fa-child", color: "text-green-500 bg-green-50" },
    { title: "Understanding Wisdom Teeth Extraction", category: "Surgical", icon: "fa-hospital", color: "text-purple-500 bg-purple-50" }
  ];

  return (
    <div className="fade-in max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Patient Education Portal</h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">Knowledge is the first step to a lifelong healthy smile. Explore our guides for every age group.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {articles.map((item, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all text-center group">
            <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center text-2xl mx-auto mb-6 group-hover:scale-110 transition-transform`}>
              <i className={`fas ${item.icon}`}></i>
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">{item.category}</span>
            <h3 className="text-lg font-bold text-slate-800 leading-snug">{item.title}</h3>
            <button className="mt-6 text-sm font-bold text-blue-600 group-hover:underline">Read Article</button>
          </div>
        ))}
      </div>

      <section className="bg-blue-50 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-12 items-center">
        <div className="md:w-1/2">
          <img src="https://picsum.photos/seed/brushing/600/400" alt="Brushing Guide" className="rounded-2xl shadow-2xl" />
        </div>
        <div className="md:w-1/2">
          <h3 className="text-3xl font-bold text-slate-900 mb-6">Daily Oral Care Checklist</h3>
          <ul className="space-y-4">
            {[
              "Brush twice daily for at least 2 minutes.",
              "Floss daily to remove plaque from between teeth.",
              "Use a fluoride toothpaste to strengthen enamel.",
              "Replace your toothbrush every 3 months.",
              "Schedule checkups every 6 months."
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="fas fa-check text-xs"></i>
                </div>
                <span className="text-slate-700 font-medium">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default PatientEducation;
