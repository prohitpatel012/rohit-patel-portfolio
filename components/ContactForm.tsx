'use client';

import { motion } from 'motion/react';
import { Send } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export default function ContactForm() {
    const [submitting, setSubmitting] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        // Simulate sending
        setTimeout(() => {
            setSubmitting(false);
            setStatus('success');
        }, 1500);
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-6">
            <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-300">Full Name</label>
                <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                />
            </div>
            <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-300">Email</label>
                <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="john@example.com"
                />
            </div>
            <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-300">Project Details</label>
                <textarea
                    id="message"
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Tell me about your project..."
                />
            </div>

            <button
                type="submit"
                disabled={submitting || status === 'success'}
                className={cn(
                    "w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all",
                    status === 'success'
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-indigo-600 hover:bg-indigo-700 hover:scale-[1.02]"
                )}
            >
                {status === 'success' ? (
                    "Message Sent!"
                ) : submitting ? (
                    "Sending..."
                ) : (
                    <>Send Message <Send size={18} /></>
                )}
            </button>
        </form>
    );
}
