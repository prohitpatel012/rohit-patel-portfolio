'use client';

import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';

interface ProjectProps {
    project: {
        id: number;
        title: string;
        description: string;
        techStack: string[];
        image: string;
        link: string;
        github: string;
    };
    index: number;
}

export default function ProjectCard({ project, index }: ProjectProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all duration-300"
        >
            {/* Image Placeholder */}
            <div className="relative h-48 w-full bg-linear-to-br from-indigo-900 to-slate-900 overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />

                {/* Placeholder text if no image - normally you'd use next/image here */}
                <div className="absolute inset-0 flex items-center justify-center text-white/10 text-4xl font-bold uppercase tracking-widest select-none">
                    {project.title}
                </div>
            </div>

            <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                        {project.title}
                    </h3>
                    <div className="flex gap-3">
                        <a href={project.github} className="text-gray-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                            <Github size={20} />
                        </a>
                        <a href={project.link} className="text-gray-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                            <ExternalLink size={20} />
                        </a>
                    </div>
                </div>

                <p className="text-gray-400 mb-6 line-clamp-3">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                        <span
                            key={tech}
                            className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-gray-300 border border-white/10"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
