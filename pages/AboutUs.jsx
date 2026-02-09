
import React from 'react';

const AboutUs = () => {
  return (
    <div className="fade-in">
      <div className="bg-slate-900 py-24 text-center px-4">
        <h2 className="text-5xl font-extrabold text-white mb-6">Our Mission</h2>
        <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
          At Belleville Dental, we believe that everyone deserves a healthy, radiant smile. 
          Our portal serves as a bridge between professional excellence and patient awareness, 
          fostering a community dedicated to lifelong oral health.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-3xl font-bold text-slate-900 mb-6 underline decoration-blue-500 underline-offset-8">A Decade of Excellence</h3>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              Founded in 2014, Belleville Dental started as a small local clinic. Today, we have evolved into a global knowledge hub, partnering with top dental schools and research institutions.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <span className="text-4xl font-extrabold text-blue-600">50k+</span>
                <p className="text-sm font-bold text-slate-500 uppercase">Monthly Visitors</p>
              </div>
              <div>
                <span className="text-4xl font-extrabold text-blue-600">120+</span>
                <p className="text-sm font-bold text-slate-500 uppercase">Certified Courses</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-blue-600 rounded-3xl blur-2xl opacity-10"></div>
            <img src="https://picsum.photos/seed/about/600/400" className="relative rounded-3xl shadow-2xl" alt="Our Team" />
          </div>
        </div>

        <section className="mt-24">
          <h3 className="text-3xl font-bold text-center mb-16">Our Core Values</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { t: "Integrity", d: "We maintain the highest ethical standards in our research and advice.", i: "fa-shield-alt" },
              { t: "Innovation", d: "Constantly exploring new tech to improve dental outcomes.", i: "fa-lightbulb" },
              { t: "Compassion", d: "Every patient's journey is unique and deserves gentle care.", i: "fa-hand-holding-heart" }
            ].map((v, i) => (
              <div key={i} className="text-center p-8 border border-slate-100 rounded-2xl bg-white shadow-sm">
                <i className={`fas ${v.i} text-4xl text-blue-500 mb-6`}></i>
                <h4 className="text-xl font-bold mb-4">{v.t}</h4>
                <p className="text-slate-600">{v.d}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;
