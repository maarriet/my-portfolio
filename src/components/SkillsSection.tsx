// components/SkillsSection.tsx
import { Code, Cloud, Cog, Award, BookOpen, Globe } from 'lucide-react';

const skillCategories = [
  {
    icon: <Code className="w-8 h-8" />,
    title: "Programming & Development",
    color: "bg-blue-500",
    skills: ["Python (Automation)", "JavaScript", "C#", "Java", "Git", "APIs", "SQL"]
  },
  {
    icon: <Cloud className="w-8 h-8" />,
    title: "Cloud & Automation",
    color: "bg-purple-500",
    skills: ["Azure (AZ-900 Certified)", "Power Automate", "Power Apps", "Power BI", "AWS (Exposure)"]
  },
  {
    icon: <Cog className="w-8 h-8" />,
    title: "Manufacturing & Engineering",
    color: "bg-green-500",
    skills: ["Test Operations", "Equipment Diagnostics", "RCA", "Lean Manufacturing", "6S", "KPI Tracking"]
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: "Support & Operations",
    color: "bg-orange-500",
    skills: ["ITIL-like Incident Management", "System Monitoring", "Network Troubleshooting", "Documentation"]
  }
];

const certifications = [
  {
    name: "Microsoft Azure AZ-900",
    issuer: "Microsoft",
    status: "Certified",
    color: "bg-blue-600"
  },
  {
    name: "AZ-204 Developer",
    issuer: "Microsoft",
    status: "In Progress",
    color: "bg-yellow-600"
  },
  {
    name: "LEAN Manufacturing",
    issuer: "Industry Standard",
    status: "Certified",
    color: "bg-green-600"
  },
  {
    name: "COHE & Electrical Safety (NFPA 70E)",
    issuer: "Intel",
    status: "Certified",
    color: "bg-purple-600"
  },
  {
    name: "Medical Device Manufacturing",
    issuer: "SMD School",
    status: "Certified",
    color: "bg-red-600"
  },
  {
    name: "IoT (Internet of Things)",
    issuer: "Omar Dengo Foundation",
    status: "Certified",
    color: "bg-indigo-600"
  }
];

export default function SkillsSection() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white font-playfair">
          Core Competencies
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          Technical expertise spanning manufacturing, cloud technologies, and automation
        </p>
        
        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <div key={index} 
                 className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className={`${category.color} w-16 h-16 rounded-lg flex items-center justify-center text-white mb-4`}>
                {category.icon}
              </div>
              
              <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} 
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Certifications */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8 text-gray-900 dark:text-white flex items-center justify-center gap-2">
            <Award className="text-yellow-500" size={28} />
            Certifications & Learning
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert, index) => (
              <div key={index} 
                   className="bg-white dark:bg-gray-900 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700">
                <div className="flex items-start justify-between mb-2">
                  <div className={`${cert.color} w-3 h-3 rounded-full mt-2`}></div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    cert.status === 'Certified' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  }`}>
                    {cert.status}
                  </span>
                </div>
                
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                  {cert.name}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {cert.issuer}
                </p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Education */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8 text-gray-900 dark:text-white flex items-center justify-center gap-2">
            <BookOpen className="text-blue-500" size={28} />
            Education
          </h3>
          
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                <BookOpen size={24} />
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Bachelor's in Computer Engineering
                </h4>
                <p className="text-gray-600 dark:text-gray-300 mb-2">
                  Universidad Hispanoamericana – Costa Rica
                </p>
                <div className="flex items-center gap-2 mb-3">
                  <div className="bg-blue-100 dark:bg-blue-900 px-3 py-1 rounded-full">
                    <span className="text-blue-800 dark:text-blue-200 text-sm font-medium">
                      80% Completed
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{width: '80%'}}></div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Languages */}
          <div className="mt-8 bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Globe size={20} />
              Languages
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300">Spanish</span>
                <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded text-sm">
                  Native
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300">English</span>
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-sm">
                  B2+
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}