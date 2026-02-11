// components/ExperienceSection.tsx
import { Building, Calendar, MapPin, TrendingUp } from 'lucide-react';

const experiences = [
  {
    company: "Intel Corporation",
    period: "Junio 2022 – Present",
    location: "Costa Rica",
    positions: [
      {
        title: "CRAT Test Line Controller",
        period: "Febrero 2025 - Present",
        achievements: [
          "Primary incident coordinator maintaining >95% availability in automated test cells",
          "Performed root cause analysis and standardized playbooks to reduce repeat incidents",
          "Monitored real-time queues/signals and prioritized fixes to protect SLAs",
          "Partnered with engineers to streamline workflows and coach L1/L2 technicians"
        ]
      },
      {
        title: "Manufacturing Technician L2",
        period: "Junio 2022 – Febrero 2025",
        achievements: [
          "Improved repair workflows and automation lifting availability from ~70% → ~95%",
          "Analyzed logs/data to detect patterns and improve diagnostics",
          "Used internal apps and scripts for data capture and reporting",
          "Supported real-time, event-driven systems in high-volume environment"
        ]
      }
    ]
  },
  {
    company: "Infotree Global Solutions",
    period: "Octubre 2020 – Junio 2022",
    location: "Costa Rica",
    positions: [
      {
        title: "Engineering Area Team Lead",
        period: "Noviembre 2021 – Junio 2022",
        achievements: [
          "Led 30-person technical team managing case queues and KPI reviews",
          "Drove documentation consistency aligned with ITIL-style support practices",
          "Coordinated with engineering and business stakeholders for operational continuity"
        ]
      },
      {
        title: "Manufacturing Technician",
        period: "Octubre 2020 – Noviembre 2021",
        achievements: [
          "Troubleshot software/hardware/network issues in high-availability environments",
          "Contributed procedures that improved fault detection and recovery speed"
        ]
      }
    ]
  }
];

export default function ExperienceSection() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white font-playfair">
          Professional Experience
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          5+ years driving excellence in manufacturing, automation, and system optimization
        </p>
        
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div key={index} className="mb-12 last:mb-0">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-lg p-6 mb-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div className="flex items-center gap-3 mb-2 md:mb-0">
                    <Building className="text-blue-600 dark:text-blue-400" size={24} />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {exp.company}
                    </h3>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      {exp.location}
                    </div>
                  </div>
                </div>
              </div>
              
              {exp.positions.map((position, posIndex) => (
                <div key={posIndex} className="ml-0 md:ml-8 mb-8 last:mb-0">
                  <div className="border-l-4 border-blue-500 pl-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                      <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {position.title}
                      </h4>
                      <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        <Calendar size={14} />
                        {position.period}
                      </span>
                    </div>
                    
                    <ul className="space-y-2">
                      {position.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                          <TrendingUp className="text-green-500 mt-1 flex-shrink-0" size={16} />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}