import Link from 'next/link';
import { Stethoscope, History, Smartphone, User } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-white border-b border-slate-200 h-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
                <div className="flex justify-between items-center h-full">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <div className="p-1 bg-blue-50 rounded-lg">
                            <Stethoscope className="w-6 h-6 text-blue-600" />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-cyan-500">
                            MediVoice AI
                        </span>
                    </div>

                    {/* Nav Links */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
                            Home
                        </Link>
                        <Link href="/history" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
                            History
                        </Link>
                        <Link href="/pricing" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
                            Pricing
                        </Link>
                    </div>

                    {/* Profile */}
                    <div className="flex items-center gap-4">
                        <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                            <User className="w-5 h-5 text-slate-600" />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
