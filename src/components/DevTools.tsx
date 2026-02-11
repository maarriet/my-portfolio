// components/DevTools.tsx
import { Code, Zap, Palette, Database, Globe, Smartphone } from 'lucide-react';

const tools = [
  {
    icon: <Code className="w-8 h-8" />,
    name: "VS Code Extensions",
    description: "Essential extensions for productivity",
    items: ["Prettier", "ESLint", "GitLens", "Thunder Client"],
    color: "bg-blue-500"
  },
  {
    icon: <Zap className="w-8 h-8" />,
    name: "Performance Tools",
    description: "Tools for optimization and monitoring",
    items: ["Lighthouse", "Web Vitals", "Bundle Analyzer", "Vercel Analytics"],
    color: "bg-yellow-500"
  },
  {
    icon: <Palette className="w-8 h-8" />,
    name: "Design Resources",
    description: "UI/UX tools and resources",
    items: ["Figma", "Tailwind UI", "Heroicons", "Unsplash"],
    color: "bg-pink-500"
  },
  {
    icon: <Database className="w-8 h-8" />,
    name: "Backend Tools",
    description: "Server and database management",
    items: ["Prisma", "Supabase", "MongoDB Atlas", "Postman"],
    color: "bg-green-500"
  },
  {
    icon: <Globe className="w-8 h-8" />,
    name: "Deployment",
    description: "Hosting and CI/CD platforms",
    items: ["Vercel", "Netlify", "GitHub Actions", "Docker"],
    color: "bg-purple-500"
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    name: "Mobile Dev",
    description: "Cross-platform development",
    items: ["React Native", "Expo", "Capacitor", "PWA Tools"],
    color: "bg-indigo-500"
  }
];

export default function DevTools() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white font-playfair">
          Development Arsenal
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          Tools and technologies I use to build amazing digital experiences
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool, index) => (
            <div key={index} 
                 className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700">
              <div className={`${tool.color} w-16 h-16 rounded-lg flex items-center justify-center text-white mb-4`}>
                {tool.icon}
              </div>
              
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                {tool.name}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                {tool.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {tool.items.map((item, itemIndex) => (
                  <span key={itemIndex} 
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-full">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}