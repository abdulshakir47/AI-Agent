'use client';

import { useState } from 'react';
import { Plus, Activity, Calendar } from 'lucide-react';
import ConsultationModal from '@/components/consultation-modal';
import { doctors } from '@/data/doctors';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Dashboard</h1>
          <p className="text-slate-500 mt-1">Manage your health and consultations</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-slate-900 text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          Start a Consultation
        </button>
      </div>

      {/* Main Card - Empty State or Active */}
      <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-12 flex flex-col items-center justify-center text-center space-y-6 min-h-[400px]">
        <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-2">
          <Activity className="w-10 h-10 text-blue-500" />
        </div>
        <div className="max-w-md space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">No Recent Consultations</h2>
          <p className="text-slate-500">
            It looks like you haven't consulted with any doctors yet. Start a new consultation to get medical advice instantly.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-4 px-8 py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors"
        >
          Start a Consultation
        </button>
      </div>

      {/* Specialists Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900">AI Specialist Doctors Agent</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="group relative bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              {/* Badge */}
              {doctor.isPremium && (
                <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded-full z-10">
                  PREMIUM
                </div>
              )}

              {/* Image Area */}
              <div className="h-48 bg-slate-100 relative overflow-hidden group-hover:bg-blue-50 transition-colors">
                <div className="absolute inset-0 flex items-center justify-center text-slate-300">
                  {/* Placeholder for real image */}
                  <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-bold text-lg text-slate-900">{doctor.name}</h3>
                <p className="text-blue-600 text-sm font-medium mb-2">{doctor.role}</p>
                <p className="text-slate-500 text-sm line-clamp-2">{doctor.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </div>
  );
}
