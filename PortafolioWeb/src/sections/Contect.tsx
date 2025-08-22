import React from "react";
import { EnvelopeIcon, PhoneIcon, LinkIcon, CodeBracketIcon } from "@heroicons/react/24/outline";

const Contact: React.FC = () => {
    return (
        <section
            id="contact"
            className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white transition-colors duration-500"
        >
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <h2 className="text-4xl font-bold mb-12 text-center">Contacto</h2>

                <div className="flex flex-col md:flex-row gap-12">
                    {/* Información de contacto */}
                    <div className="md:w-1/2 flex flex-col justify-start gap-6">
                        <h3 className="text-2xl font-semibold">Hablemos</h3>
                        <p className="text-white/90 leading-relaxed">
                            Si quieres colaborar en algún proyecto, tienes dudas o quieres decir hola, ¡escríbeme!
                        </p>

                        <div className="space-y-4">
                            <a href="mailto:diego.tirapegui22@gmail.com" className="flex items-center gap-3 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                                <EnvelopeIcon className="w-6 h-6 text-white" />
                                <span>diego.tirapegui22@gmail.com</span>
                            </a>

                            <a href="tel:+56977284382" className="flex items-center gap-3 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                                <PhoneIcon className="w-6 h-6 text-white" />
                                <span>+56 9 7728 4382</span>
                            </a>

                            <a href="https://www.linkedin.com/in/diego-zapata-tirapegui/" target="_blank" className="flex items-center gap-3 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                                <LinkIcon className="w-6 h-6 text-white" />
                                <span>linkedin.com/in/diego-zapata-tirapegui</span>
                            </a>

                            <a href="https://github.com/DieZapataTirapegui?tab=repositories" target="_blank" className="flex items-center gap-3 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                                <CodeBracketIcon className="w-6 h-6 text-white" />
                                <span>github.com/DieZapataTirapegui</span>
                            </a>
                        </div>
                    </div>

                    {/* Formulario de contacto */}
                    <div className="md:w-1/2 bg-white rounded-xl shadow-lg p-8 text-gray-900 dark:bg-gray-800 dark:text-white">
                        <form className="flex flex-col gap-4">
                            <input
                                type="text"
                                placeholder="Nombre"
                                className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            />
                            <textarea
                                placeholder="Mensaje"
                                rows={5}
                                className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            ></textarea>
                            <button
                                type="submit"
                                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors"
                            >
                                Enviar
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
