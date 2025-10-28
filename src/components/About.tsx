import { Target, Eye, Lightbulb } from "lucide-react";
import { Card, CardContent } from "./ui/card";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            About Tivault Technologies
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Welcome to Tivault Technologies, your go-to experts for backup, restore and stability, and cybersecurity. 
            Based in Egypt, we deliver top solutions to keep your business secure and strong. With solid skills in data care, 
            recovery, and AI setup, we ensure your work is safely backed up, quick restore, and protected from threats.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="border-2 border-blue-200 hover:shadow-xl transition-all duration-300">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-lg mr-4">
                  <Target className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To support businesses with reliable, simple help, enhanced by smart AI tools tailored to your needs.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-indigo-200 hover:shadow-xl transition-all duration-300">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-lg mr-4">
                  <Eye className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To lead Egypt in trusted business security and stability with innovative, top-notch service.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 border-0">
          <CardContent className="p-10 text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full">
                <Lightbulb className="text-white" size={40} />
              </div>
            </div>
            <p className="text-xl text-white leading-relaxed max-w-4xl mx-auto">
              We offer personal, precise support to safeguard your success, using advanced AI to boost your operations. 
              Ready to grow stronger and safer? Contact us today to see how we can transform your business with our technologies.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
