// components/HeroSection.tsx
import { Github, Linkedin, Mail, Download, MapPin, Phone } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="text-center px-6 max-w-5xl mx-auto">
        
        {/* Foto de perfil */}
        <div className="mb-8">
          <img 
            src="images/profile-photo.jpg" 
            alt="Marco Antonio Arrieta Cruz" 
            className="w-36 h-36 rounded-full mx-auto mb-6 border-4 border-indigo-600 shadow-xl hover:scale-105 transition-transform"
          />
        </div>
        
        {/* Nombre y título */}
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4">
          <span className="font-playfair">Marco Antonio</span>
          <br />
          <span className="font-playfair text-indigo-600 dark:text-indigo-400">Arrieta Cruz</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-4 font-source-sans">
          Manufacturing Technician & Full-Stack Developer
        </p>
        
        <p className="text-lg md:text-xl text-indigo-600 dark:text-indigo-400 mb-6 font-source-sans italic">
          Azure Certified | 5+ Years in Advanced Manufacturing & Automation
        </p>
        
        {/* Descripción */}
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
          Technical professional specializing in advanced manufacturing, automation, and cloud technologies. 
          Experienced in Python, JavaScript, C#, Azure, and system optimization in high-tech multinational environments.
        </p>
        
        {/* Información de contacto */}
        <div className="flex flex-wrap justify-center gap-4 mb-10 text-sm">
          <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-5 py-3 rounded-lg shadow-md">
            <Phone size={18} className="text-indigo-600" />
            <span>6022-4167 / 6384-8554</span>
          </div>
          <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-5 py-3 rounded-lg shadow-md">
            <Mail size={18} className="text-indigo-600" />
            <span>marcoarrieta1700@gmail.com</span>
          </div>
          <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-5 py-3 rounded-lg shadow-md">
            <MapPin size={18} className="text-indigo-600" />
            <span>Costa Rica</span>
          </div>
        </div>
        
        {/* Botones principales */}
        <div className="flex flex-wrap justify-center gap-6">
          <a href="mailto:marcoarrieta1700@gmail.com" 
             className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-gray-800 transition">
            <Mail size={20} />
            Contacto
          </a>
          <a href="https://github.com/maarriet?tab=repositories" 
             className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white px-6 py-3 rounded-lg shadow-md hover:bg-gray-200 dark:hover:bg-gray-700 transition">
            <Github size={20} />
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/marco-antonio-arrieta-cruz-b3a54a153" 
             className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition">
            <Linkedin size={20} />
            LinkedIn
          </a>
                    <a href="/Marco_Arrieta_CV.pdf" 
             className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-indigo-700 transition">
            <Download size={20} />
            Descargar CV
          </a>
        </div>
      </div>
    </section>
  );
}

