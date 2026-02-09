
import React, { useEffect, useState } from 'react';

const Header = () => {
  const [visitorCount, setVisitorCount] = useState(0);

  useEffect(() => {
    const storedCount = localStorage.getItem('belleville_visitors');
    const newCount = storedCount ? parseInt(storedCount) + 1 : 1;
    localStorage.setItem('belleville_visitors', newCount.toString());
    setVisitorCount(newCount);
  }, []);

  return (
    <header className="bg-white border-b border-slate-200 py-4 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center shadow-sm">
      <div className="flex items-center gap-4">
        <div className="bg-blue-600 p-2 rounded-lg">
          <i className="fas fa-tooth text-white text-3xl"></i>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-blue-800 tracking-tight">Belleville Dental</h1>
          <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Excellence in Oral Care</p>
        </div>
      </div>
      
      <div className="mt-4 md:mt-0 flex items-center gap-6">
        <div className="flex -space-x-2">
            {[1,2,3].map(i => (
                <img key={i} src={`https://picsum.photos/seed/face${i}/50/50`} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" alt="Staff" />
            ))}
        </div>
        <div className="bg-blue-50 border border-blue-100 px-4 py-2 rounded-full flex items-center gap-2">
          <i className="fas fa-users text-blue-600"></i>
          <span className="text-sm font-medium text-blue-800">
            Visitors: <span className="font-bold">{visitorCount.toLocaleString()}</span>
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
