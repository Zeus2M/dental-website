
import React from 'react';
import { Link } from 'react-router-dom';

const SiteMap = () => {
  const links = [
    { category: "Main", items: [{l: "Home", p: "/"}, {l: "About Us", p: "/about"}, {l: "Contact Us", p: "/contact"}] },
    { category: "Educational Resources", items: [{l: "Professional Education", p: "/prof-ed"}, {l: "Patient Education", p: "/patient-ed"}, {l: "Research Media", p: "/research"}] },
    { category: "Discovery", items: [{l: "Products", p: "/products"}, {l: "Image Gallery", p: "/gallery"}] },
    { category: "Interaction", items: [{l: "Queries & Support", p: "/queries"}] },
  ];

  return (
    <div className="fade-in max-w-4xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold mb-12 text-center text-slate-800">Site Map</h2>
      <div className="grid md:grid-cols-2 gap-12">
        {links.map((group, i) => (
          <div key={i}>
            <h3 className="text-lg font-bold text-blue-600 border-b border-blue-100 pb-2 mb-4 uppercase tracking-wider">{group.category}</h3>
            <ul className="space-y-4">
              {group.items.map((item, j) => (
                <li key={j}>
                  <Link to={item.p} className="text-slate-600 hover:text-blue-600 flex items-center gap-3 font-medium transition-colors">
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                    {item.l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SiteMap;
