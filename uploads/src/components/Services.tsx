import { Shield, Database, Cloud, Lock, Activity, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

const services = [
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security solutions with vulnerability management, network security, endpoint protection, and zero-trust architecture implementation.",
    features: ["Vulnerability Management", "Network Security", "Zero-Trust Architecture"],
    color: "bg-red-500"
  },
  {
    icon: Database,
    title: "Data Resiliency",
    description: "Ensure business continuity with backup and disaster recovery, business continuity planning, and ransomware protection strategies.",
    features: ["Backup & Disaster Recovery", "Business Continuity", "Ransomware Protection"],
    color: "bg-blue-500"
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description: "Build robust cloud and hybrid infrastructure with virtualization solutions, storage optimization, and performance monitoring.",
    features: ["Cloud & Hybrid Solutions", "Virtualization", "Performance Monitoring"],
    color: "bg-indigo-500"
  },
  {
    icon: Lock,
    title: "Threat Prevention",
    description: "Proactive cyber threat reduction with advanced threat detection, security audits, and continuous monitoring systems.",
    features: ["Threat Detection", "Security Audits", "Continuous Monitoring"],
    color: "bg-purple-500"
  },
  {
    icon: Activity,
    title: "Infrastructure Modernization",
    description: "Transform your IT infrastructure with cloud-ready modernization plans, automated processes, and enterprise-grade design.",
    features: ["Cloud Migration", "Infrastructure Design", "Automation"],
    color: "bg-green-500"
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Maximize efficiency with storage and compute optimization, automated backup processes, and infrastructure performance tuning.",
    features: ["Compute Optimization", "Automated Backup", "Performance Tuning"],
    color: "bg-orange-500"
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Cybersecurity & Data Resiliency Solutions
          </h2>
          <p className="text-lg text-gray-600">
            End-to-end solutions including threat prevention, backup and disaster recovery, 
            infrastructure modernization, and secure automation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200 cursor-pointer"
              >
                <CardHeader>
                  <div className={`${service.color} w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="text-white" size={28} />
                  </div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Value Proposition */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Why Choose Tivault Technologies?
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-blue-600 font-semibold mb-2">Security-First</div>
              <p className="text-sm text-gray-600">Zero-trust security architectures</p>
            </div>
            <div className="text-center">
              <div className="text-blue-600 font-semibold mb-2">Resiliency by Design</div>
              <p className="text-sm text-gray-600">Continuous data protection</p>
            </div>
            <div className="text-center">
              <div className="text-blue-600 font-semibold mb-2">Cloud-Native Ready</div>
              <p className="text-sm text-gray-600">Modern infrastructure solutions</p>
            </div>
            <div className="text-center">
              <div className="text-blue-600 font-semibold mb-2">24/7 Support</div>
              <p className="text-sm text-gray-600">Always available monitoring</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">Need a custom security solution?</p>
          <a 
            href="#contact" 
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
          >
            Contact our security experts to discuss your requirements
            <span className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}