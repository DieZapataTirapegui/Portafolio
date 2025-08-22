import React from "react";
import MiFoto from "../img/miFoto.jpg"; // <- reemplaza con tu foto

const About: React.FC = () => {
    const skills = [
        { name: "React.js", level: "Avanzado", percent: 90 },
        { name: "Laravel", level: "Intermedio", percent: 65 },
        { name: "Angular", level: "Intermedio", percent: 60 },
        { name: "Python (Django, Flask, OpenAI)", level: "Avanzado", percent: 80 },
        { name: "TypeScript", level: "Avanzado", percent: 85 },
        { name: "Node.js", level: "Avanzado", percent: 80 },
        { name: "Tailwind CSS", level: "Avanzado", percent: 90 },
        { name: "MySQL / PostgreSQL", level: "Intermedio", percent: 70 },
        { name: "REST APIs", level: "Avanzado", percent: 85 },
        { name: "Git & GitHub", level: "Avanzado", percent: 90 },
        { name: "Vite / Webpack", level: "Intermedio", percent: 65 },
        { name: "Docker", level: "Intermedio", percent: 60 },
    ];

    return (
        <section
            id="about"
            className="py-20 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-500"
        >
            <div className="container mt-20 mx-auto px-6 md:px-12 lg:px-24">
                {/* Flex principal: texto y foto */}
                <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
                    {/* Izquierda: texto */}
                    <div className="md:w-1/2">
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900 dark:text-white tracking-tight leading-snug">
                            Sobre mí
                        </h2>
                        <p className="text-lg md:text-xl mb-6 leading-relaxed text-gray-700 dark:text-gray-300 first-letter:text-4xl first-letter:font-bold first-letter:text-blue-500">
                            Hola! Soy Diego Zapata, desarrollador Fullstack con experiencia en React,
                            TypeScript, Node.js y bases de datos. Me apasiona construir aplicaciones
                            modernas, eficientes y con interfaces amigables para los usuarios.
                            Me encanta aprender nuevas tecnologías y mejorar mis habilidades constantemente, esto me
                            ha permitido aprender diversas frameworks. <br />
                            Como persona ajena al trabajo, disfruto del deporte, la música, los videojuegos y las series,
                            soy una persona que le encanta relacionarse con los demás, ser aquel que le sube el ánimo al grupo
                            y poder ayudar a todos en lo que pueda, tanto con problemas personales como del trabajo.
                        </p>
                    </div>

                    {/* Derecha: foto */}
                    <div className="md:w-1/2 flex justify-center">
                        <div className="p-1 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 inline-block">
                            <img
                                src={MiFoto}
                                alt="Diego Zapata"
                                className="rounded-2xl shadow-2xl w-64 h-96 object-cover transform hover:scale-105 transition-all duration-500"
                            />
                        </div>
                    </div>
                </div>

                {/* Skills: barras de progreso */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {skills.map((skill) => (
                        <div key={skill.name} className="w-full">
                            <div className="flex justify-between mb-1">
                                <span className="font-medium">{skill.name}</span>
                                <span className="text-sm text-gray-600 dark:text-gray-300">{skill.level}</span>
                            </div>
                            <div className="w-full bg-gray-300 dark:bg-gray-700 h-4 rounded-full">
                                <div
                                    className="bg-blue-500 h-4 rounded-full transition-all duration-500"
                                    style={{ width: `${skill.percent}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
