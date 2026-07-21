'use client';

import { CheckSquare, Newspaper, Wallet, Mail, Github, Linkedin, MessageCircle, Briefcase, FileText, Users, Shield, Building2, TrendingDown, Search, X, ChevronRight, Menu, Monitor, Server, Network, Wrench, Terminal, Braces, Cpu } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageToggle from '@/components/LanguageToggle';

export default function Home() {
    const { t } = useLanguage();
    const [seoModalOpen, setSeoModalOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
            {/* Navigation Bar */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/20 backdrop-blur-md border-b border-gray-700">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo/Brand */}
                        <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                            Rocky.dev
                        </div>

                        {/* Navigation Links - Desktop */}
                        <div className="hidden md:flex space-x-8">
                            <a href="#home" className="text-gray-300 hover:text-white transition-colors">
                                {t.nav.home}
                            </a>
                            <a href="#about" className="text-gray-300 hover:text-white transition-colors">
                                {t.nav.about}
                            </a>
                            <a href="#experience" className="text-gray-300 hover:text-white transition-colors">
                                {t.nav.experience}
                            </a>
                            <a href="#skills" className="text-gray-300 hover:text-white transition-colors">
                                {t.nav.skills}
                            </a>
                            <a href="#projects" className="text-gray-300 hover:text-white transition-colors">
                                {t.nav.projects}
                            </a>
                            <a href="#contact" className="text-gray-300 hover:text-white transition-colors">
                                {t.nav.contact}
                            </a>
                        </div>

                        {/* Language Toggle & Mobile Menu */}
                        <div className="flex items-center gap-3">
                            <LanguageToggle />
                            
                            {/* Mobile Menu Button */}
                            <div className="md:hidden">
                                <button
                                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                    className="text-gray-400 hover:text-white transition-colors"
                                    aria-label="Toggle menu"
                                >
                                    <Menu size={24} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Drawer */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-gray-700 bg-gray-900/95 backdrop-blur-md">
                        <div className="container mx-auto px-4 py-4 flex flex-col space-y-3">
                            <a href="#home" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 hover:text-white transition-colors py-2">
                                {t.nav.home}
                            </a>
                            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 hover:text-white transition-colors py-2">
                                {t.nav.about}
                            </a>
                            <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 hover:text-white transition-colors py-2">
                                {t.nav.experience}
                            </a>
                            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 hover:text-white transition-colors py-2">
                                {t.nav.skills}
                            </a>
                            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 hover:text-white transition-colors py-2">
                                {t.nav.projects}
                            </a>
                            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 hover:text-white transition-colors py-2">
                                {t.nav.contact}
                            </a>
                        </div>
                    </div>
                )}
            </nav>

            {/* Main Container */}
            <div className="container mx-auto px-4 py-16 pt-20">
                {/* Hero Section */}
                <section id="home" className="text-center mb-20 pt-16">
                    <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                        {t.hero.greeting}
                    </h1>
                    <p className="text-xl text-gray-300 mb-2">
                        {t.hero.title}
                    </p>
                    <p className="text-base text-gray-400">
                        {t.hero.subtitle}
                    </p>
                </section>

                {/* About Me Section */}
                <section id="about" className="mb-20">
                    <h2 className="text-3xl font-bold mb-6 text-center">
                        {t.about.title}
                    </h2>
                    <div className="bg-gray-800/50 rounded-lg p-8 backdrop-blur-sm">
                        <p className="text-gray-300 leading-relaxed mb-4">
                            {t.about.description1}
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                            {t.about.description2}
                        </p>
                        <div className="flex gap-4 mt-6">
                            <a
                                href="mailto:RockCher31@proton.me?subject=Request%20CV%20-%20Rocky%20Portfolio&body=Hi%20Rocky,%0A%0AI'm%20interested%20in%20your%20CV%20and%20would%20like%20to%20know%20more%20about%20your%20experience.%0A%0AThank%20you!"
                                className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2 text-center"
                            >
                                <FileText size={18} />
                                {t.about.requestCV}
                            </a>
                            <a
                                href="#contact"
                                className="px-4 py-2 border border-gray-600 rounded-lg hover:border-gray-500 transition-colors inline-flex items-center gap-2 text-center"
                            >
                                <MessageCircle size={18} />
                                {t.about.contact}
                            </a>
                        </div>
                    </div>
                </section>

                {/* Experience Section */}
                <section id="experience" className="mb-20">
                    <h2 className="text-3xl font-bold mb-6 text-center">
                        {t.experience.title}
                    </h2>
                    <div className="bg-gray-800/50 rounded-lg p-6 backdrop-blur-sm border border-blue-600/20">
                        <div className="flex items-start gap-4">
                            <div className="hidden md:flex w-12 h-12 rounded-lg bg-blue-600/20 items-center justify-center shrink-0">
                                <Building2 className="text-blue-400" size={24} />
                            </div>
                            <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                    <h3 className="text-xl font-semibold text-white">{t.experience.company}</h3>
                                    <a href="https://bprdumaikapital.com" target="_blank" className="text-xs px-2 py-1 bg-blue-600/20 text-blue-400 border border-blue-600/30 rounded-full hover:bg-blue-600/40 transition-colors">
                                        {t.experience.sector}
                                    </a>
                                </div>
                                <p className="text-sm text-blue-400/80 font-medium mb-1">{t.experience.role}</p>
                                <p className="text-xs text-gray-500 mb-4">{t.experience.period}</p>
                                <ul className="space-y-2">
                                    {t.experience.responsibilities.map((resp: string, i: number) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                                            <span className="text-green-400 mt-0.5 shrink-0">▹</span>
                                            {resp}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Skills Section */}
                <section id="skills" className="mb-20">
                    <h2 className="text-3xl font-bold mb-6 text-center">
                        {t.skills.title}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {/* Frontend Skills */}
                        <div className="bg-gray-800/50 rounded-lg p-6 backdrop-blur-sm">
                            <h3 className="text-xl font-semibold mb-4 text-blue-400">
                                {t.skills.frontend}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1.5 bg-blue-600/20 text-blue-400 border border-blue-600/30 rounded-lg text-sm font-medium">HTML/CSS</span>
                                <span className="px-3 py-1.5 bg-yellow-600/20 text-yellow-400 border border-yellow-600/30 rounded-lg text-sm font-medium">JavaScript</span>
                                <span className="px-3 py-1.5 bg-cyan-600/20 text-cyan-400 border border-cyan-600/30 rounded-lg text-sm font-medium">React</span>
                                <span className="px-3 py-1.5 bg-cyan-600/20 text-cyan-400 border border-cyan-600/30 rounded-lg text-sm font-medium">Next.js</span>
                                <span className="px-3 py-1.5 bg-blue-600/20 text-blue-400 border border-blue-600/30 rounded-lg text-sm font-medium">Tailwind CSS</span>
                            </div>
                        </div>

                        {/* Backend Skills */}
                        <div className="bg-gray-800/50 rounded-lg p-6 backdrop-blur-sm">
                            <h3 className="text-xl font-semibold mb-4 text-purple-400">
                                {t.skills.backend}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1.5 bg-purple-600/20 text-purple-400 border border-purple-600/30 rounded-lg text-sm font-medium">PHP</span>
                                <span className="px-3 py-1.5 bg-red-600/20 text-red-400 border border-red-600/30 rounded-lg text-sm font-medium">Laravel</span>
                                <span className="px-3 py-1.5 bg-green-600/20 text-green-400 border border-green-600/30 rounded-lg text-sm font-medium">Node.js</span>
                                <span className="px-3 py-1.5 bg-orange-600/20 text-orange-400 border border-orange-600/30 rounded-lg text-sm font-medium">MySQL</span>
                                <span className="px-3 py-1.5 bg-blue-600/20 text-blue-400 border border-blue-600/30 rounded-lg text-sm font-medium">REST API</span>
                            </div>
                        </div>

                        {/* Infrastructure Skills */}
                        <div className="bg-gray-800/50 rounded-lg p-6 backdrop-blur-sm">
                            <h3 className="text-xl font-semibold mb-4 text-orange-400">
                                {t.skills.infrastructure}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1.5 bg-orange-600/20 text-orange-400 border border-orange-600/30 rounded-lg text-sm font-medium">cPanel</span>
                                <span className="px-3 py-1.5 bg-orange-600/20 text-orange-400 border border-orange-600/30 rounded-lg text-sm font-medium">Apache</span>
                                <span className="px-3 py-1.5 bg-orange-600/20 text-orange-400 border border-orange-600/30 rounded-lg text-sm font-medium">.htaccess</span>
                                <span className="px-3 py-1.5 bg-orange-600/20 text-orange-400 border border-orange-600/30 rounded-lg text-sm font-medium">Fail2ban</span>
                                <span className="px-3 py-1.5 bg-orange-600/20 text-orange-400 border border-orange-600/30 rounded-lg text-sm font-medium">mod_evasive</span>
                                <span className="px-3 py-1.5 bg-orange-600/20 text-orange-400 border border-orange-600/30 rounded-lg text-sm font-medium">DNS</span>
                                <span className="px-3 py-1.5 bg-orange-600/20 text-orange-400 border border-orange-600/30 rounded-lg text-sm font-medium">Networking</span>
                                <span className="px-3 py-1.5 bg-orange-600/20 text-orange-400 border border-orange-600/30 rounded-lg text-sm font-medium">Backup & Recovery</span>
                            </div>
                        </div>

                        {/* AI Workflow */}
                        <div className="bg-gray-800/50 rounded-lg p-6 backdrop-blur-sm">
                            <h3 className="text-xl font-semibold mb-4 text-emerald-400">
                                {t.skills.aiWorkflow}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1.5 bg-emerald-600/20 text-emerald-400 border border-emerald-600/30 rounded-lg text-sm font-medium">Prompt Engineering</span>
                                <span className="px-3 py-1.5 bg-teal-600/20 text-teal-400 border border-teal-600/30 rounded-lg text-sm font-medium">AI-Assisted Development</span>
                                <span className="px-3 py-1.5 bg-emerald-600/20 text-emerald-400 border border-emerald-600/30 rounded-lg text-sm font-medium">Claude AI</span>
                                <span className="px-3 py-1.5 bg-emerald-600/20 text-emerald-400 border border-emerald-600/30 rounded-lg text-sm font-medium">ChatGPT</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Projects Section */}
                <section id="projects" className="mb-20">
                    <h2 className="text-3xl font-bold mb-6 text-center">
                        {t.projects.title}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* FEATURED Project: BPR Dumai Kapital Lestari */}
                        <div className="bg-gray-800/50 rounded-lg overflow-hidden backdrop-blur-sm hover:scale-105 transition-transform duration-300 border border-yellow-600/30">
                            <div className="h-48 bg-gradient-to-br from-yellow-600 via-amber-600 to-orange-600 flex items-center justify-center relative">
                                <Building2 className="text-white" size={64} strokeWidth={1.5} />
                                <div className="absolute top-3 right-3">
                                    <Shield className="text-white/80" size={24} strokeWidth={2} />
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex items-center gap-2 mb-2 flex-wrap">
                                    <h3 className="text-xl font-semibold text-transparent bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text">
                                        {t.projects.bpr.title}
                                    </h3>
                                    <span className="text-xs bg-yellow-600/20 text-yellow-400 border border-yellow-600/30 rounded-full">
                                        {t.projects.bpr.confidential}
                                    </span>
                                </div>
                                <p className="text-xs text-yellow-400/80 font-medium mb-3">
                                    🏛️ {t.projects.bpr.subtitle}
                                </p>
                                <div className="space-y-1.5 mb-4">
                                    <p className="flex items-start gap-2 text-sm text-gray-300">
                                        <span className="text-yellow-400 shrink-0 mt-0.5">▹</span>
                                        {t.projects.bpr.desc1}
                                    </p>
                                    <p className="flex items-start gap-2 text-sm text-gray-300">
                                        <span className="text-yellow-400 shrink-0 mt-0.5">▹</span>
                                        {t.projects.bpr.desc2}
                                    </p>
                                    <p className="flex items-start gap-2 text-sm text-gray-300">
                                        <span className="text-yellow-400 shrink-0 mt-0.5">▹</span>
                                        {t.projects.bpr.desc3}
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="text-xs px-2 py-1 bg-cyan-600/20 text-cyan-400 rounded border border-cyan-600/30">React 19</span>
                                    <span className="text-xs px-2 py-1 bg-green-600/20 text-green-400 rounded border border-green-600/30">Vite</span>
                                    <span className="text-xs px-2 py-1 bg-purple-600/20 text-purple-400 rounded border border-purple-600/30">Supabase</span>
                                    <span className="text-xs px-2 py-1 bg-cyan-600/20 text-cyan-400 rounded border border-cyan-600/30">Tailwind CSS</span>
                                    <span className="text-xs px-2 py-1 bg-yellow-600/20 text-yellow-400 rounded border border-yellow-600/30">OJK Compliant</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-gray-500 italic border-t border-gray-700 pt-3">
                                    <Shield size={14} />
                                    <span>{t.projects.bpr.securityNote}</span>
                                </div>
                                <a href="https://bprdumaikapital.com" target="_blank" className="mt-3 inline-flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300 transition-colors">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                                    bprdumaikapital.com
                                </a>
                            </div>
                        </div>

                        {/* Project 1: Todo Free */}
                        <div className="bg-gray-800/50 rounded-lg overflow-hidden backdrop-blur-sm hover:scale-105 transition-transform duration-300">
                            <div className="h-48 bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                                <CheckSquare className="text-white" size={64} strokeWidth={1.5} />
                            </div>
                            <div className="p-6">
                                <div className="flex items-center gap-2 mb-2">
                                    <h3 className="text-xl font-semibold">{t.projects.todoFree.title}</h3>
                                    <span className="text-xs px-2 py-1 bg-green-600/20 text-green-400 border border-green-600/30 rounded-full animate-pulse">
                                        • {t.projects.todoFree.live}
                                    </span>
                                </div>
                                <p className="text-gray-400 text-sm mb-4">
                                    {t.projects.todoFree.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="text-xs px-2 py-1 bg-yellow-600/20 text-yellow-400 rounded">Vanilla Javascript</span>
                                    <span className="text-xs px-2 py-1 bg-orange-600/20 text-orange-400 rounded">HTML & CSS</span>
                                    <span className="text-xs px-2 py-1 bg-blue-600/20 text-blue-400 rounded">Local Storage</span>
                                </div>
                                <div className="flex gap-4">
                                    <a href="https://github.com/Rock-Sole-Engineer/todo-free" target="_blank" className="text-sm text-blue-400 hover:text-blue-300">
                                        {t.projects.todoFree.github}
                                    </a>
                                    <a href="https://todo-free.vercel.app" target="_blank" className="text-sm text-blue-400 hover:text-blue-300">
                                        {t.projects.todoFree.liveDemo}
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Project 2: RockBlog */}
                        <div className="bg-gray-800/50 rounded-lg overflow-hidden backdrop-blur-sm hover:scale-105 transition-transform duration-300">
                            <div className="h-48 bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                                <Newspaper className="text-white" size={64} strokeWidth={1.5} />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-2">{t.projects.rockBlog.title}</h3>
                                <p className="text-gray-400 text-sm mb-4">
                                    {t.projects.rockBlog.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="text-xs px-2 py-1 bg-purple-600/20 text-purple-400 rounded">Laravel</span>
                                    <span className="text-xs px-2 py-1 bg-orange-600/20 text-orange-400 rounded">MySQL</span>
                                    <span className="text-xs px-2 py-1 bg-green-600/20 text-green-400 rounded">Bootstrap</span>
                                    <span className="text-xs px-2 py-1 bg-gray-600/20 text-gray-400 rounded">Backend</span>
                                </div>
                                <div className="flex gap-4">
                                    <a href="https://github.com/Rock-Sole-Engineer/RockBlog" target="_blank" className="text-sm text-blue-400 hover:text-blue-300">
                                        {t.projects.rockBlog.github}
                                    </a>
                                    <span className="text-sm text-gray-500 cursor-not-allowed">
                                        {t.projects.rockBlog.repoOnly}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Project 3: Expense Tracker */}
                        <div className="bg-gray-800/50 rounded-lg overflow-hidden backdrop-blur-sm hover:scale-105 transition-transform duration-300">
                            <div className="h-48 bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
                                <Wallet className="text-white" size={64} strokeWidth={1.5} />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-2">{t.projects.expenseTracker.title}</h3>
                                <p className="text-gray-400 text-sm mb-4">
                                    {t.projects.expenseTracker.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="text-xs px-2 py-1 bg-red-600/20 text-red-400 rounded">Laravel</span>
                                    <span className="text-xs px-2 py-1 bg-green-600/20 text-green-400 rounded">Vue 3</span>
                                    <span className="text-xs px-2 py-1 bg-blue-600/20 text-blue-400 rounded">Chart.js</span>
                                    <span className="text-xs px-2 py-1 bg-yellow-600/20 text-yellow-400 rounded">MySQL</span>
                                    <span className="text-xs px-2 py-1 bg-cyan-600/20 text-cyan-400 rounded">Tailwind CSS</span>
                                </div>
                                <div className="flex gap-4">
                                    <a href="https://github.com/Rock-Sole-Engineer/ExpenseTracker" target="_blank" className="text-sm text-blue-400 hover:text-blue-300">
                                        {t.projects.expenseTracker.github}
                                    </a>
                                    <span className="text-sm text-gray-500 cursor-not-allowed">
                                        {t.projects.expenseTracker.repoOnly}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Project 4: SEO Spam Recovery */}
                        <div className="bg-gray-800/50 rounded-lg overflow-hidden backdrop-blur-sm hover:scale-105 transition-transform duration-300 border border-green-600/30">
                            <div className="h-48 relative overflow-hidden cursor-pointer group" onClick={() => window.open('/gsc.jpeg', '_blank')}>
                                <Image
                                    src="/gsc.jpeg"
                                    alt="GSC spam recovery evidence"
                                    fill
                                    className="object-cover object-top"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                                    <Search className="text-white" size={32} strokeWidth={1.5} />
                                    <span className="text-white text-sm ml-2 font-medium">View Evidence</span>
                                </div>
                                <div className="absolute top-3 right-3 z-10">
                                    <span className="text-xs px-2 py-1 bg-green-500/30 text-green-300 border border-green-500/40 rounded-full font-bold">
                                        {t.projects.seoRecovery.badge}
                                    </span>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-1 text-transparent bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text">
                                    {t.projects.seoRecovery.title}
                                </h3>
                                <p className="text-xs text-green-400/80 font-medium mb-3">
                                    🔍 {t.projects.seoRecovery.subtitle}
                                </p>
                                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                                    {t.projects.seoRecovery.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="text-xs px-2 py-1 bg-green-600/20 text-green-400 rounded border border-green-600/30">Google Search Console</span>
                                    <span className="text-xs px-2 py-1 bg-orange-600/20 text-orange-400 rounded border border-orange-600/30">WordPress</span>
                                    <span className="text-xs px-2 py-1 bg-slate-600/20 text-slate-300 rounded border border-slate-600/30">.htaccess</span>
                                    <span className="text-xs px-2 py-1 bg-red-600/20 text-red-400 rounded border border-red-600/30">Disavow</span>
                                </div>
                                <div className="flex items-center justify-between border-t border-gray-700 pt-3">
                                    <div className="flex items-center gap-2 text-sm font-semibold text-green-400">
                                        <TrendingDown size={16} />
                                        <span>{t.projects.seoRecovery.result}</span>
                                    </div>
                                    <button
                                        onClick={() => setSeoModalOpen(true)}
                                        className="flex items-center gap-1 text-xs px-3 py-1.5 bg-green-600/20 text-green-400 border border-green-600/40 rounded-full hover:bg-green-600/30 transition-colors duration-200"
                                    >
                                        {t.projects.seoRecovery.caseStudyBtn}
                                        <ChevronRight size={12} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="mb-20">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <h2 className="text-3xl font-bold text-center">
                            {t.contact.title}
                        </h2>
                        <Users className="text-blue-400" size={32} />
                    </div>
                    <p className="text-center text-gray-400 mb-8 max-w-2xl mx-auto">
                        {t.contact.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        {/* Email */}
                        <a
                            href="mailto:RockCher31@proton.me"
                            className="bg-gray-800/50 p-6 rounded-lg text-center backdrop-blur-sm hover:scale-105 transition-transform duration-300 group"
                        >
                            <div className="flex justify-center mb-3">
                                <Mail className="text-blue-400 group-hover:animate-bounce" size={48} strokeWidth={1.5} />
                            </div>
                            <h3 className="font-semibold mb-1">{t.contact.email}</h3>
                            <p className="text-sm text-gray-400">RockCher31@proton.me</p>
                        </a>

                        {/* GitHub */}
                        <a
                            href="https://github.com/Rock-Sole-Engineer"
                            target="_blank"
                            className="bg-gray-800/50 p-6 rounded-lg text-center backdrop-blur-sm hover:scale-105 transition-transform duration-300 group"
                        >
                            <div className="flex justify-center mb-3">
                                <Github className="text-purple-400 group-hover:animate-pulse" size={48} strokeWidth={1.5} />
                            </div>
                            <h3 className="font-semibold mb-1">{t.contact.github}</h3>
                            <p className="text-sm text-gray-400">Rock-Sole-Engineer</p>
                        </a>

                        {/* LinkedIn */}
                        <a
                            href="https://www.linkedin.com/in/rocky-kho-75aa40294/"
                            target="_blank"
                            className="bg-gray-800/50 p-6 rounded-lg text-center backdrop-blur-sm hover:scale-105 transition-transform duration-300 group"
                        >
                            <div className="flex justify-center mb-3">
                                <Linkedin className="text-cyan-400 group-hover:animate-bounce" size={48} strokeWidth={1.5} />
                            </div>
                            <h3 className="font-semibold mb-1">{t.contact.linkedin}</h3>
                            <p className="text-sm text-gray-400">{t.contact.linkedinText}</p>
                        </a>

                        {/* WhatsApp */}
                        <a
                            href="https://wa.me/6283167818834"
                            target="_blank"
                            className="bg-gray-800/50 p-6 rounded-lg text-center backdrop-blur-sm hover:scale-105 transition-transform duration-300 group"
                        >
                            <div className="flex justify-center mb-3">
                                <MessageCircle className="text-green-400 group-hover:animate-bounce" size={48} strokeWidth={1.5} />
                            </div>
                            <h3 className="font-semibold mb-1">{t.contact.whatsapp}</h3>
                            <p className="text-sm text-gray-400">{t.contact.whatsappText}</p>
                        </a>
                    </div>
                    {/* CTA Button */}
                    <div className="text-center mt-8">
                        <a
                            href="mailto:RockCher31@proton.me"
                            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
                        >
                            <Briefcase size={20} />
                            {t.contact.cta}
                        </a>
                    </div>

                    {/* Availability */}
                    <div className="text-center mt-8">
                        <p className="text-sm text-gray-400 mb-3">{t.contact.availability}:</p>
                        <div className="flex flex-wrap justify-center gap-2">
                            {t.contact.availableItems.map((item: string, i: number) => (
                                <span key={i} className="px-3 py-1.5 bg-green-600/20 text-green-400 border border-green-600/30 rounded-lg text-sm font-medium">
                                    ✓ {item}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
            {/* SEO Case Study Modal */}
            {seoModalOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
                    onClick={() => setSeoModalOpen(false)}
                >
                    <div
                        className="relative bg-gray-900 border border-green-600/30 rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="sticky top-0 bg-gray-900 border-b border-gray-700 p-5 flex items-start justify-between z-10">
                            <div>
                                <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full font-bold">{t.projects.seoRecovery.badge}</span>
                                <h3 className="text-xl font-bold mt-2 text-transparent bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text">{t.seoModal.title}</h3>
                                <p className="text-xs text-gray-400 mt-1">{t.seoModal.subtitle}</p>
                            </div>
                            <button onClick={() => setSeoModalOpen(false)} className="text-gray-400 hover:text-white transition-colors ml-4 mt-1">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-5 space-y-5">
                            {/* GSC Screenshot */}
                            <div className="relative h-48 rounded-lg overflow-hidden border border-gray-700 cursor-pointer" onClick={() => window.open('/gsc.jpeg', '_blank')}>
                                <Image src="/gsc.jpeg" alt="GSC evidence" fill className="object-cover object-top" />
                                <div className="absolute inset-0 bg-black/30 flex items-end p-3">
                                    <span className="text-xs text-white/70">{t.seoModal.imgCaption}</span>
                                </div>
                            </div>

                            {/* Problem */}
                            <div>
                                <h4 className="text-sm font-bold text-red-400 uppercase tracking-wider mb-2">{t.seoModal.problemTitle}</h4>
                                <div className="bg-red-950/30 border border-red-800/30 rounded-lg p-4 space-y-1">
                                    <p className="text-sm text-gray-300">{t.seoModal.problemDate}</p>
                                    <p className="text-2xl font-black text-red-400">19,979</p>
                                    <p className="text-xs text-gray-400">{t.seoModal.problemDesc}</p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div>
                                <h4 className="text-sm font-bold text-yellow-400 uppercase tracking-wider mb-2">{t.seoModal.actionsTitle}</h4>
                                <ul className="space-y-1.5">
                                    {t.seoModal.actions.map((action: string, i: number) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                                            <span className="text-green-400 mt-0.5 shrink-0">✓</span>
                                            {action}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Security Stats */}
                            <div>
                                <h4 className="text-sm font-bold text-blue-400 uppercase tracking-wider mb-2">{t.seoModal.securityTitle}</h4>
                                <div className="grid grid-cols-2 gap-3">
                                    {t.seoModal.stats.map((stat: {label: string, value: string, sub: string}, i: number) => (
                                        <div key={i} className="bg-gray-800/60 rounded-lg p-3 border border-gray-700">
                                            <p className="text-lg font-black text-green-400">{stat.value}</p>
                                            <p className="text-xs font-semibold text-gray-300">{stat.label}</p>
                                            <p className="text-xs text-gray-500">{stat.sub}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Status */}
                            <div className="bg-green-950/30 border border-green-800/30 rounded-lg p-4">
                                <h4 className="text-sm font-bold text-green-400 uppercase tracking-wider mb-1">{t.seoModal.statusTitle}</h4>
                                <p className="text-sm text-gray-300">{t.seoModal.statusDesc}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </main>
    );
}
