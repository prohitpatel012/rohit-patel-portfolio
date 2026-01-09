'use client';

export default function Footer() {
    return (
        <footer className="py-8 bg-black border-t border-white/10 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Rohit Patel. All rights reserved.</p>
        </footer>
    );
}
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const socialLinks = [
    { icon: Github, href: 'https://github.com/alexmorgan', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/alexmorgan', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com/alexmorgan', label: 'Twitter' },
    { icon: Mail, href: 'mailto:hello@alexmorgan.com', label: 'Email' },
];

const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
];


