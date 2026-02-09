import React, { useState } from "react";
import { RESEARCH_MEDIA } from "../data";

const Research = () => {
  const [filter, setFilter] = useState("All");

  const filteredMedia =
    filter === "All"
      ? RESEARCH_MEDIA
      : RESEARCH_MEDIA.filter((m) => m.type === filter);

  return (
    <div className="fade-in max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-bold text-slate-900 mb-2">
            Research & Media Library
          </h2>
          <p className="text-slate-600">
            Cutting-edge studies and educational media for the curious mind.
          </p>
        </div>
        <div className="flex bg-slate-200 p-1 rounded-lg">
          {["All", "Document", "Video"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${filter === type ? "bg-white text-blue-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              {type}s
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredMedia.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="aspect-video bg-slate-100 flex items-center justify-center relative overflow-hidden group">
              <img
                src={`https://picsum.photos/seed/research${item.id}/400/225`}
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform"
                alt="Thumbnail"
              />
              <div className="relative z-10 w-16 h-16 bg-white/90 rounded-full flex items-center justify-center text-blue-600 text-2xl shadow-lg">
                <i
                  className={`fas ${item.type === "Video" ? "fa-play" : "fa-file-alt"}`}
                ></i>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <span
                  className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${item.type === "Video" ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"}`}
                >
                  {item.type}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {item.date}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 leading-tight">
                {item.title}
              </h3>
              <p className="text-slate-500 text-sm mb-6 line-clamp-2">
                {item.summary}
              </p>
              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-400">
                  By {item.author}
                </span>
                <a
                  href={item.url}
                  className="text-blue-600 font-bold text-sm hover:underline"
                >
                  View Source
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Research;
