import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'  // 👈 importante
import Navbar from './components/Navbar';
import About from './sections/About';
import Projects from './sections/Projects';
import Contact from './sections/Contect';
import CVSection from './sections/CVSection';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Navbar />
    <About />
    <Projects />
    <CVSection />
    <Contact />
  </React.StrictMode>
)

export default App