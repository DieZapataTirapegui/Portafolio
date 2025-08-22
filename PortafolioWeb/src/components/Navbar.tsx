import React, { useState, useEffect } from "react";
import { SunIcon, MoonIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";

const Navbar: React.FC = () => {
    const [darkMode, setDarkMode] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState("Home");

    const links = [
        { name: "Home", href: "#hero" },
        { name: "Sobre mi", href: "#about" },
        { name: "Proyectos", href: "#projects" },
        { name: "Curriculum", href: "#cv" },
        { name: "Contacto", href: "#contact" },
    ];

    // Detectar dark mode del sistema al cargar
    useEffect(() => {
        document.documentElement.classList.add("dark");
    }, []);

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        document.documentElement.classList.toggle("dark", !darkMode);
        localStorage.setItem("theme", !darkMode ? "dark" : "light");
    };

    // ScrollSpy
    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 100; // offset para activar antes
            let current = "Home";

            links.forEach((link) => {
                const section = document.querySelector(link.href);
                if (section) {
                    const top = section.getBoundingClientRect().top + window.scrollY;
                    if (scrollPosition >= top) {
                        current = link.name;
                    }
                }
            });

            setActiveLink(current);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Scroll suave
    const handleClick = (href: string, name: string) => {
        const section = document.querySelector(href);
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
            setActiveLink(name);
            setMenuOpen(false); // cerrar menú mobile
        }
    };

    return (
        <nav className="fixed w-full bg-white dark:bg-gray-950 shadow-md z-50">
            <div className="container mx-auto flex justify-between items-center px-6 py-4">
                <div className="text-2xl font-bold text-blue-500">Dev Diego</div>

                {/* Desktop Links */}
                <ul className="hidden md:flex gap-8 items-center">
                    {links.map((link) => (
                        <li key={link.name}>
                            <button
                                onClick={() => handleClick(link.href, link.name)}
                                className={`transition-colors duration-300 ${activeLink === link.name
                                    ? "text-blue-500 font-semibold"
                                    : "text-gray-900 dark:text-white hover:text-blue-500 dark:hover:text-blue-400"
                                    }`}
                            >
                                {link.name}
                            </button>
                        </li>
                    ))}
                    <li>
                        <button
                            onClick={toggleDarkMode}
                            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                        >
                            {darkMode ? (
                                <SunIcon className="h-6 w-6 text-yellow-400" />
                            ) : (
                                <MoonIcon className="h-6 w-6 text-gray-800" />
                            )}
                        </button>
                    </li>
                </ul>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center gap-4">
                    <button
                        onClick={toggleDarkMode}
                        className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                    >
                        {darkMode ? (
                            <SunIcon className="h-6 w-6 text-yellow-400" />
                        ) : (
                            <MoonIcon className="h-6 w-6 text-gray-800" />
                        )}
                    </button>

                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                    >
                        {menuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <ul className="md:hidden flex flex-col gap-4 items-center py-4 bg-white dark:bg-gray-900 shadow-md">
                    {links.map((link) => (
                        <li key={link.name}>
                            <button
                                onClick={() => handleClick(link.href, link.name)}
                                className={`transition-colors duration-300 ${activeLink === link.name
                                    ? "text-blue-500 font-semibold"
                                    : "hover:text-blue-500"
                                    }`}
                            >
                                {link.name}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </nav>
    );
};

export default Navbar;
