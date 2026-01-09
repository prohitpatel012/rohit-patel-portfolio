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
            className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all duration-300"
        >
            {/* Image */}
            <div className="relative h-48 w-full overflow-hidden">
                {project.image ? (
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="h-full w-full bg-gradient-to-br from-indigo-900 to-slate-900 flex items-center justify-center">
                        <span className="text-white/10 text-3xl font-bold uppercase tracking-widest select-none">
                            {project.title}
                        </span>
                    </div>
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors" />
            </div>

            {/* Content */}
            <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-semibold text-white group-hover:text-indigo-400 transition-colors">
                        {project.title}
                    </h3>

                    <div className="flex gap-3">
                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <Github size={18} />
                            </a>
                        )}
                        {project.link && (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <ExternalLink size={18} />
                            </a>
                        )}
                    </div>
                </div>

                <p className="text-gray-400 mb-5 text-sm leading-relaxed line-clamp-3">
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
