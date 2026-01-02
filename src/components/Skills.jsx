import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Terminal, Layout, Wrench, Cpu } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: "Frontend Development",
            icon: <Layout className="w-6 h-6" />,
            skills: [
                { name: "HTML5", logo: "html" },
                { name: "CSS3", logo: "css" },
                { name: "JavaScript", logo: "js" },
                { name: "React.js", logo: "react" },
                { name: "Vue.js", logo: "vue" },
                { name: "Bootstrap", logo: "bootstrap" }
            ]
        },
        {
            title: "Backend Development",
            icon: <Database className="w-6 h-6" />,
            skills: [
                { name: "Node.js", logo: "nodejs" },
                { name: "Express", logo: "express" },
                { name: "Java", logo: "java" },
                { name: "Spring Boot", logo: "spring" },
                { name: "MySQL", logo: "mysql" }
            ]
        },
        {
            title: "Tools & Platforms",
            icon: <Terminal className="w-6 h-6" />,
            skills: [
                { name: "Git", logo: "git" },
                { name: "GitHub", logo: "github" },
                { name: "Docker", logo: "docker" },
                { name: "Postman", logo: "postman" },
                { name: "VS Code", logo: "vscode" },
                { name: "IntelliJ IDEA", logo: "idea" },
                { name: "Android Studio", logo: "androidstudio" }
            ]
        }
    ];

    return (
        <section id="skills" className="py-20 bg-gray-50 dark:bg-dark-card transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Skills & Technologies</h2>
                    <div className="w-20 h-1.5 bg-indigo-600 mx-auto rounded-full"></div>
                    <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        A comprehensive overview of my technical expertise and toolset.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white dark:bg-dark-bg p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800 hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg text-indigo-600 dark:text-indigo-400">
                                    {category.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{category.title}</h3>
                            </div>
                            <div className="flex flex-wrap gap-4">
                                {category.skills.map((skill, idx) => (
                                    <div key={idx} className="flex flex-col items-center gap-2 group">
                                        <div className="relative p-2 bg-gray-100 dark:bg-gray-800 rounded-xl transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-lg group-hover:bg-white dark:group-hover:bg-gray-700">
                                            <img
                                                src={`https://skillicons.dev/icons?i=${skill.logo}`}
                                                alt={skill.name}
                                                className="w-10 h-10 object-contain"
                                                loading="lazy"
                                            />
                                        </div>
                                        <span className="text-xs font-medium text-gray-600 dark:text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                            {skill.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
