
export const portfolioData = {
    personalInfo: {
        name: "Alex Morgan",
        role: "Creative Developer & UX Designer",
        tagline: "Building digital experiences that blend art and technology.",
        description: "I am a passionate developer with a knack for creating immersive web applications. With a background in design and engineering, I bridge the gap between aesthetics and functionality.",
        email: "alex.morgan@example.com",
        socials: {
            github: "https://github.com",
            linkedin: "https://linkedin.com",
            twitter: "https://twitter.com",
        }
    },
    skills: [
        { name: "React", level: 95, category: "Frontend" },
        { name: "TypeScript", level: 90, category: "Languages" },
        { name: "Next.js", level: 85, category: "Frameworks" },
        { name: "Node.js", level: 80, category: "Backend" },
        { name: "Tailwind CSS", level: 98, category: "Styling" },
        { name: "Three.js", level: 70, category: "3D" },
        { name: "Figma", level: 85, category: "Design" },
        { name: "PostgreSQL", level: 75, category: "Database" },
    ],
    projects: [
        {
            id: 1,
            title: "Neon Nexus",
            description: "A futuristic dashboard for managing IoT devices with real-time data visualization.",
            techStack: ["React", "D3.js", "WebSockets"],
            image: "/placeholder-project-1.jpg", // You'll need to replace these or I can generate placeholders
            link: "#",
            github: "#"
        },
        {
            id: 2,
            title: "Ethereal Commerce",
            description: "An e-commerce platform focusing on minimalist design and seamless user flows.",
            techStack: ["Next.js", "Stripe", "Prisma"],
            image: "/placeholder-project-2.jpg",
            link: "#",
            github: "#"
        },
        {
            id: 3,
            title: "Audio Phonic",
            description: "A collaborative music production tool specifically for browser-based mixing.",
            techStack: ["Vue", "Web Audio API", "Firebase"],
            image: "/placeholder-project-3.jpg",
            link: "#",
            github: "#"
        }
    ],
    experience: [
        {
            id: 1,
            role: "Senior Frontend Engineer",
            company: "TechFlow Systems",
            duration: "2021 - Present",
            description: "Leading the frontend team in rebuilding the core product dashboard using Micro-frontends architecture."
        },
        {
            id: 2,
            role: "UI/UX Developer",
            company: "Creative Pulse",
            duration: "2019 - 2021",
            description: "Collaborated with designers to implement pixel-perfect user interfaces for high-profile clients."
        }
    ]
};
