import { Shield, Database, Brain, Lock } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const solutions = [
  {
    icon: Database,
    title: "Data Protection",
    description: "Advanced backup solutions, disaster recovery, and continuous data protection to ensure business continuity and zero data loss.",
    gradient: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-50 to-cyan-50"
  },
  {
    icon: Brain,
    title: "Data & AI Services",
    description: "Intelligent data analytics, AI-powered insights, and machine learning solutions to transform your data into actionable intelligence.",
    gradient: "from-purple-500 to-pink-500",
    bgGradient: "from-purple-50 to-pink-50"
  },
  {
    icon: Shield,
    title: "Security Intelligence",
    description: "Real-time threat detection, security analytics, and AI-driven threat intelligence to protect against evolving cyber threats.",
    gradient: "from-indigo-500 to-blue-500",
    bgGradient: "from-indigo-50 to-blue-50"
  },
  {
    icon: Lock,
    title: "Infrastructure Security",
    description: "Zero-trust architecture, secure cloud infrastructure, and comprehensive security frameworks to safeguard your IT environment.",
    gradient: "from-green-500 to-teal-500",
    bgGradient: "from-green-50 to-teal-50"
  }
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Security Solutions
          </h2>
          <p className="text-lg text-gray-600">
            End-to-end protection powered by cutting-edge technology and AI-driven intelligence
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <Card 
                key={index} 
                className={`bg-gradient-to-br ${solution.bgGradient} border-2 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2`}
              >
                <CardContent className="pt-8 pb-8 px-6 text-center">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${solution.gradient} mb-6 shadow-lg`}>
                    <Icon className="text-white" size={32} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {solution.title}
                  </h3>
                  
                  <p className="text-gray-700 leading-relaxed">
                    {solution.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
