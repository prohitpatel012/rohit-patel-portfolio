'use client';

import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface SectionProps {
    children: ReactNode;
    id?: string;
    className?: string;
    title?: string;
    subtitle?: string;
}

export default function Section({ children, id, className, title, subtitle }: SectionProps) {
    return (
        <section id={id} className={cn('py-20 relative', className)}>
            <div className="container mx-auto px-6">
                {(title || subtitle) && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-16 text-center"
                    >
                        {title && (
                            <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-linear-to-r from-white to-gray-500">
                                {title}
                            </h2>
                        )}
                        {subtitle && (
                            <p className="text-gray-400 max-w-2xl mx-auto">
                                {subtitle}
                            </p>
                        )}
                        <div className="h-1 w-20 bg-indigo-500 mx-auto mt-6 rounded-full" />
                    </motion.div>
                )}
                {children}
            </div>
        </section>
    );
}
