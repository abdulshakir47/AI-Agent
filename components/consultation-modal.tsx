'use client';

import { useState } from 'react';
import { X, ArrowRight, Activity, Stethoscope } from 'lucide-react';
import { doctors, Doctor } from '@/data/doctors';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface ConsultationModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
    const router = useRouter();
    const [step, setStep] = useState<1 | 2>(1);
    const [symptoms, setSymptoms] = useState('');
    const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

    if (!isOpen) return null;

    const handleNext = () => {
        if (step === 1 && symptoms.trim()) {
            setStep(2);
        } else if (step === 2 && selectedDoctor) {
            // Navigate to active call page with query params
            const params = new URLSearchParams({
                doctor: selectedDoctor.id,
                symptoms: symptoms
            });
            router.push(`/call?${params.toString()}`);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">

                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-slate-100">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            {step === 1 ? 'Add Basic Details' : 'Select Specialist'}
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            {step === 1 ? 'Describe your symptoms or health concerns' : 'Choose the right doctor for you'}
                        </p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <X className="w-5 h-5 text-slate-400" />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6">
                    {step === 1 ? (
                        <div className="space-y-4">
                            <label className="block text-sm font-medium text-slate-700">
                                Add Symptoms or Any Other Details
                            </label>
                            <textarea
                                value={symptoms}
                                onChange={(e) => setSymptoms(e.target.value)}
                                className="w-full h-40 p-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none resize-none transition-all text-slate-700"
                                placeholder="I have a headache and..."
                            />
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-4 max-h-[400px] overflow-y-auto">
                            {doctors.map((doc) => (
                                <div
                                    key={doc.id}
                                    onClick={() => setSelectedDoctor(doc)}
                                    className={cn(
                                        "cursor-pointer p-4 rounded-xl border-2 transition-all hover:scale-[1.02]",
                                        selectedDoctor?.id === doc.id
                                            ? "border-blue-600 bg-blue-50"
                                            : "border-slate-100 hover:border-blue-200"
                                    )}
                                >
                                    <div className="flex flex-col items-center text-center gap-3">
                                        <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
                                            {/* Placeholder for image */}
                                            <Stethoscope className="w-8 h-8 text-slate-400" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900">{doc.name}</h3>
                                            <p className="text-xs text-blue-600 font-medium">{doc.role}</p>
                                            <p className="text-xs text-slate-500 mt-2 line-clamp-2">{doc.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-slate-100 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-6 py-2.5 rounded-lg border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleNext}
                        disabled={step === 1 ? !symptoms.trim() : !selectedDoctor}
                        className={cn(
                            "px-6 py-2.5 rounded-lg text-white font-medium flex items-center gap-2 transition-all",
                            (step === 1 ? !symptoms.trim() : !selectedDoctor)
                                ? "bg-slate-300 cursor-not-allowed"
                                : "bg-slate-900 hover:bg-slate-800 shadow-lg shadow-slate-900/20"
                        )}
                    >
                        {step === 1 ? 'Next' : 'Start Consultation'}
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>

            </div>
        </div>
    );
}
