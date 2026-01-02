import React from 'react';
import { motion } from 'framer-motion';
import { Youtube, PlayCircle, Video, Users } from 'lucide-react';

const Content = () => {
    // Placeholder video data
    const videos = [
        {
            title: "Full Stack Roadmap 2025",
            views: "1.2k views",
            thumbnail: "bg-red-100" // using bg color for placeholder
        },
        {
            title: "AI Project Tutorial",
            views: "850 views",
            thumbnail: "bg-blue-100"
        },
        {
            title: "Learn React in 10 Minutes",
            views: "2.5k views",
            thumbnail: "bg-green-100"
        }
    ];

    return (
        <section id="content" className="py-20 bg-white dark:bg-dark-bg transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 font-medium mb-4">
                        <Users size={20} />
                        <span>Freelancing</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Services I Offer</h2>
                    <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        I provide high-quality full-stack development services. From simple websites to complex web applications.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <motion.div
                        whileHover={{ y: -10 }}
                        className="bg-gray-50 dark:bg-dark-card p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
                    >
                        <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6">
                            <Video size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Web Development</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Building responsive and performant websites using modern technologies like React, Tailwind, and Node.js.
                        </p>
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -10 }}
                        className="bg-gray-50 dark:bg-dark-card p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
                    >
                        <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6">
                            <PlayCircle size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">App Development</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Creating user-friendly mobile and web applications with seamless functionality and great UX.
                        </p>
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -10 }}
                        className="bg-gray-50 dark:bg-dark-card p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
                    >
                        <div className="w-14 h-14 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center text-pink-600 dark:text-pink-400 mb-6">
                            <Users size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Consulting</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Providing expert advice on tech stack selection, system architecture, and project planning.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Content;
