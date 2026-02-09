
import React from 'react';
import { COURSES } from '../data';

const ProfessionalEducation = () => {
  return (
    <div className="fade-in max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Professional Education</h2>
        <p className="text-lg text-slate-600">Empowering dental practitioners and students with world-class academic resources.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h3 className="text-2xl font-bold text-blue-800 mb-6 flex items-center gap-2">
              <i className="fas fa-book-open"></i> Featured Courses
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {COURSES.map(course => (
                <div key={course.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-blue-300 transition-colors">
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full mb-3">{course.faculty}</span>
                  <h4 className="text-xl font-bold mb-2">{course.title}</h4>
                  <p className="text-slate-600 text-sm mb-4">{course.description}</p>
                  <div className="flex justify-between items-center text-xs font-semibold text-slate-500">
                    <span><i className="far fa-clock mr-1"></i> {course.duration}</span>
                    <button className="text-blue-600 hover:underline">Apply Now &rarr;</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-2xl font-bold text-blue-800 mb-6 flex items-center gap-2">
              <i className="fas fa-file-medical"></i> Case Studies
            </h3>
            <div className="space-y-4">
              {[1, 2].map(i => (
                <div key={i} className="flex gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded border border-slate-300 flex items-center justify-center text-red-500">
                    <i className="fas fa-file-pdf text-2xl"></i>
                  </div>
                  <div>
                    <h5 className="font-bold">Complex Root Canal Surgery Case #{i * 102}</h5>
                    <p className="text-sm text-slate-500">Analysis of procedural challenges and long-term outcomes.</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-8">
          <div className="bg-blue-900 text-white p-8 rounded-2xl shadow-xl">
            <h4 className="text-xl font-bold mb-4">Faculty Portal</h4>
            <p className="text-blue-200 text-sm mb-6">Access teaching materials, grading systems, and internal research databases.</p>
            <button className="w-full py-3 bg-white text-blue-900 rounded-lg font-bold hover:bg-blue-50 transition">Login to Portal</button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="text-xl font-bold mb-4">Help Documents</h4>
            <ul className="space-y-3">
              {['Enrollment Guide', 'Scholarship Terms', 'Lab Safety Protocol', 'Library Usage'].map(doc => (
                <li key={doc} className="flex items-center gap-3 text-slate-600 hover:text-blue-600 cursor-pointer text-sm font-medium">
                  <i className="fas fa-chevron-right text-[10px] text-blue-400"></i> {doc}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ProfessionalEducation;
