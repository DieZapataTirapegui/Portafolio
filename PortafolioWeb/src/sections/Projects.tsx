import React from "react";
import Img1 from "../img/React.png";
import Img2 from "../img/Express.png";
import Img3 from "../img/HTML.png";
import Img4 from "../img/RestApi.png";
import Img5 from "../img/Stripe.png";
import Img6 from "../img/SocketIO.png";
import Img7 from "../img/tailwind.png";
import Img8 from "../img/HTML.png";

const projects = [
    { name: "Proyecto 1", img: Img1, description: "Aplicación web de ejemplo hecha en React y Tailwind CSS.", tech: ["React", "Tailwind", "TypeScript"] },
    { name: "Proyecto 2", img: Img2, description: "Sistema de gestión de tareas con Node.js y MongoDB.", tech: ["Node.js", "Express", "MongoDB"] },
    { name: "Proyecto 3", img: Img3, description: "Landing page interactiva con animaciones modernas.", tech: ["HTML", "CSS", "JavaScript"] },
    { name: "Proyecto 4", img: Img4, description: "Dashboard de analíticas con gráficos dinámicos.", tech: ["React", "Chart.js", "API REST"] },
    { name: "Proyecto 5", img: Img5, description: "E-commerce ficticio con carrito y pagos simulados.", tech: ["React", "Node.js", "Stripe API"] },
    { name: "Proyecto 6", img: Img6, description: "Aplicación de chat en tiempo real.", tech: ["React", "Socket.io", "Node.js"] },
    { name: "Proyecto 7", img: Img7, description: "Blog con sistema de autenticación y administración de contenido.", tech: ["Next.js", "TypeScript", "Tailwind CSS"] },
    { name: "Proyecto 8", img: Img8, description: "Juego web interactivo sencillo.", tech: ["JavaScript", "HTML Canvas", "CSS"] },
];

const Projects: React.FC = () => {
    return (
        <section
            id="projects"
            className="py-20 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-500"
        >
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <h2 className="text-4xl font-bold mb-12 text-center">Proyectos</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden flex flex-col transition-transform duration-500 hover:scale-105 hover:shadow-2xl"
                        >
                            <div className="w-full h-80 flex justify-center items-center bg-gray-200 dark:bg-gray-700 overflow-hidden">
                                <img
                                    src={project.img}
                                    alt={project.name}
                                    className="max-h-full max-w-full object-contain object-center transition-transform duration-500 hover:scale-105"
                                />
                            </div>
                            <div className="p-4 flex flex-col flex-1">
                                <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
                                <p className="text-gray-700 dark:text-gray-300 mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className="bg-blue-500 text-white text-xs font-medium px-2 py-1 rounded-full"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
