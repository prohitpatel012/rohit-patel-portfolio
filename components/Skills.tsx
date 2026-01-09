'use client';

import { motion } from 'motion/react';

interface Skill {
    name: string;
    level: number;
    category: string;
}

interface SkillsProps {
    skills: Skill[];
}

export default function Skills({ skills }: SkillsProps) {
    // Group details (not strictly necessary but nicer for layout if we wanted)

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
                <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-white/20 transition-all"
                >
                    <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-white">{skill.name}</span>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{skill.category}</span>
                    </div>
                    <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 + (index * 0.05), ease: "easeOut" }}
                            className="h-full bg-linear-to-r from-indigo-500 to-purple-500 rounded-full"
                        />
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
