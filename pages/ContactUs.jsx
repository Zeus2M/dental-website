
import React from 'react';

const ContactUs = () => {
  return (
    <div className="fade-in max-w-7xl mx-auto px-4 py-16">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-12">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Get in Touch</h2>
            <p className="text-lg text-slate-600">We're here to help. Reach out to us through any of the following channels.</p>
          </div>

          <div className="space-y-8">
            <div className="flex gap-6 items-center group">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                <i className="fas fa-envelope"></i>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Us</p>
                <p className="text-xl font-bold text-slate-800">support@bellevilledental.com</p>
              </div>
            </div>

            <div className="flex gap-6 items-center group">
              <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center text-xl group-hover:bg-green-600 group-hover:text-white transition-all">
                <i className="fas fa-phone-alt"></i>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Call Us</p>
                <p className="text-xl font-bold text-slate-800">+1 (555) 234-9876</p>
              </div>
            </div>

            <div className="flex gap-6 items-center group">
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center text-xl group-hover:bg-red-600 group-hover:text-white transition-all">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Our Office</p>
                <p className="text-xl font-bold text-slate-800">123 Health Ave, Belleville, NY 10001</p>
              </div>
            </div>
          </div>

          <div className="p-8 bg-slate-900 text-white rounded-3xl relative overflow-hidden">
            <h4 className="text-2xl font-bold mb-4 relative z-10">Emergency Care</h4>
            <p className="text-slate-400 mb-6 relative z-10">Our trauma line is open 24/7 for urgent dental emergencies.</p>
            <p className="text-3xl font-extrabold text-blue-400 relative z-10">911-TOOTH-HELP</p>
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
          </div>
        </div>

        <div className="h-[600px] bg-slate-100 rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2s!4v1692134567890!5m2!1sen!2s" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
