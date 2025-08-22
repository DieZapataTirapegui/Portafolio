import React from "react";
import CV_ES from "../files/Curriculum_Vitae_Diego_ZT_Español.pdf";
import CV_EN from "../files/Curriculum_Vitae_Diego_ZT_Ingles.pdf";

const CVSection: React.FC = () => {
    return (
        <section
            id="cv"
            className="py-20 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-500"
        >
            <div className="container mx-auto px-6 md:px-12 lg:px-24 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
                    Descarga mi CV
                </h2>
                <p className="text-lg md:text-xl mb-12 text-gray-700 dark:text-gray-300">
                    Puedes descargar mi currículum en español o en inglés según prefieras.
                </p>

                <div className="flex flex-col md:flex-row justify-center gap-6">
                    {/* CV Español */}
                    <a
                        href={CV_ES}
                        download
                        className="px-6 py-4 bg-blue-500 text-white rounded-lg font-semibold shadow-md hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors duration-300"
                    >
                        Descargar CV Español
                    </a>

                    {/* CV Inglés */}
                    <a
                        href={CV_EN}
                        download
                        className="px-6 py-4 bg-green-500 text-white rounded-lg font-semibold shadow-md hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-500 transition-colors duration-300"
                    >
                        Descargar CV Inglés
                    </a>
                </div>
            </div>
        </section>
    );
};

export default CVSection;
