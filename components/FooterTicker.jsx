
import React, { useState, useEffect } from 'react';

const FooterTicker = () => {
  const [dateTime, setDateTime] = useState(new Date());
  const [location, setLocation] = useState("Detecting location...");

  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation(`Lat: ${pos.coords.latitude.toFixed(2)}, Lng: ${pos.coords.longitude.toFixed(2)}`);
        },
        () => setLocation("Location access denied")
      );
    } else {
      setLocation("Geolocation not supported");
    }

    return () => clearInterval(timer);
  }, []);

  const formattedDate = dateTime.toLocaleDateString();
  const formattedTime = dateTime.toLocaleTimeString();

  return (
    <footer className="fixed bottom-0 left-0 w-full bg-slate-900 text-slate-300 py-1 overflow-hidden z-[100] border-t border-slate-800">
      <div className="whitespace-nowrap animate-ticker inline-block min-w-full pl-[100%]">
        <span className="mx-8 font-mono text-xs uppercase tracking-widest">
          <i className="fas fa-calendar-alt mr-2 text-blue-400"></i> {formattedDate}
        </span>
        <span className="mx-8 font-mono text-xs uppercase tracking-widest">
          <i className="fas fa-clock mr-2 text-blue-400"></i> {formattedTime}
        </span>
        <span className="mx-8 font-mono text-xs uppercase tracking-widest">
          <i className="fas fa-map-marker-alt mr-2 text-blue-400"></i> {location}
        </span>
        <span className="mx-8 font-mono text-xs uppercase tracking-widest text-blue-300 italic">
          Welcome to Belleville Dental - Your trusted partner in oral health awareness.
        </span>
      </div>
    </footer>
  );
};

export default FooterTicker;
