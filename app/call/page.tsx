'use client';

import { useEffect, useState, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { PhoneOff, Mic, MicOff } from 'lucide-react';
import { doctors } from '@/data/doctors';
import { useVoiceAgent } from '@/hooks/use-voice-agent';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export default function CallPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const doctorId = searchParams.get('doctor');
    const symptoms = searchParams.get('symptoms');

    const doctor = doctors.find(d => d.id === doctorId) || doctors[0];

    const [transcript, setTranscript] = useState<{ role: 'user' | 'assistant', text: string }[]>([]);
    const [duration, setDuration] = useState(0);

    const { state, isSupported, startListening, stop, speak } = useVoiceAgent({
        doctorName: doctor.name,
        onTranscriptUpdate: (role, text) => {
            setTranscript(prev => [...prev, { role, text }]);
        }
    });

    // Timer effect
    useEffect(() => {
        const timer = setInterval(() => setDuration(d => d + 1), 1000);
        return () => clearInterval(timer);
    }, []);

    // Format time MM:SS
    const formatTime = (secs: number) => {
        const m = Math.floor(secs / 60).toString().padStart(2, '0');
        const s = (secs % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    // Initial greeting
    const hasStarted = useRef(false);
    useEffect(() => {
        if (!hasStarted.current && isSupported) {
            hasStarted.current = true;
            // Small delay to allow page load
            setTimeout(() => {
                speak(`Hi there. I'm ${doctor.name}. I see you're experiencing symptoms: ${symptoms}. How can I help you?`);
            }, 1000);
        }
    }, [speak, doctor.name, symptoms, isSupported]);

    const handleDisconnect = () => {
        stop();
        router.push('/');
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex flex-col items-center justify-between p-8">

            {/* Top Bar */}
            <div className="w-full flex justify-between items-center max-w-4xl">
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-100">
                    <div className={cn("w-3 h-3 rounded-full", state === 'idle' ? "bg-yellow-400" : "bg-green-500 animate-pulse")}></div>
                    <span className="text-sm font-medium text-slate-600">
                        {state === 'idle' ? 'Ready' : state === 'listening' ? 'Listening...' : state === 'speaking' ? 'Speaking...' : 'Processing...'}
                    </span>
                </div>
                <div className="text-xl font-mono text-slate-400 font-medium">
                    {formatTime(duration)}
                </div>
            </div>

            {/* Main Agent Area */}
            <div className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl gap-12">

                {/* Avatar */}
                <div className="relative">
                    {/* Rings */}
                    {state === 'speaking' && (
                        <div className="absolute inset-0 rounded-full bg-blue-500/20 animate-ping" />
                    )}
                    {state === 'listening' && (
                        <div className="absolute inset-0 rounded-full bg-green-500/20 animate-pulse-slow scale-150" />
                    )}

                    <div className="relative w-40 h-40 rounded-full border-4 border-white shadow-2xl overflow-hidden bg-slate-200 z-10">
                        <div className="w-full h-full flex items-center justify-center bg-slate-300 text-slate-500">
                            {/* Placeholder for now since we don't have real images in public folder yet */}
                            <span className="text-4xl">👨‍⚕️</span>
                        </div>
                    </div>

                    <div className="mt-6 text-center">
                        <h2 className="text-2xl font-bold text-slate-900">{doctor.name}</h2>
                        <p className="text-blue-600 font-medium">{doctor.role}</p>
                    </div>
                </div>

                {/* Transcript / Live Text */}
                <div className="h-32 w-full flex flex-col items-center justify-end gap-2 text-center">
                    {transcript.slice(-2).map((t, i) => (
                        <p key={i} className={cn(
                            "transition-all duration-500",
                            t.role === 'assistant' ? "text-slate-600 text-lg" : "text-slate-900 font-semibold text-xl"
                        )}>
                            {t.text}
                        </p>
                    ))}
                </div>

            </div>

            {/* Controls */}
            <div className="flex items-center gap-6">
                {/* Mute - Visual Only for now */}
                <button className="p-4 rounded-full bg-slate-200 text-slate-600 hover:bg-slate-300 transition-colors">
                    <Mic className="w-6 h-6" />
                </button>

                {/* End Call */}
                <button
                    onClick={handleDisconnect}
                    className="px-8 py-4 bg-red-500 text-white rounded-full font-bold shadow-lg shadow-red-500/30 hover:bg-red-600 transition-all flex items-center gap-2"
                >
                    <PhoneOff className="w-5 h-5" />
                    End Consultation
                </button>
            </div>

        </div>
    );
}
