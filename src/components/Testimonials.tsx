import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const testimonials = [
  {
    name: "David Martinez",
    role: "CISO, FinTech Global",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    content: "Tivault's zero-trust security architecture transformed our cybersecurity posture. Their expertise in threat prevention and data resiliency is unmatched.",
    rating: 5
  },
  {
    name: "Jennifer Lee",
    role: "VP of IT, Healthcare Systems Inc",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer",
    content: "The disaster recovery and business continuity solutions from Tivault gave us complete peace of mind. Their 24/7 support is exceptional.",
    rating: 5
  },
  {
    name: "Robert Chen",
    role: "CTO, Enterprise Solutions Corp",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert",
    content: "Outstanding infrastructure modernization and cloud migration services. Tivault's team delivered a secure, resilient, and high-performance solution.",
    rating: 5
  }
];

const clientLogos = [
  { name: "FinTech Global", color: "text-blue-600" },
  { name: "HealthSystems", color: "text-indigo-600" },
  { name: "EnterpriseCorp", color: "text-purple-600" },
  { name: "SecureBank", color: "text-green-600" },
  { name: "DataGuard", color: "text-orange-600" },
  { name: "CloudSecure", color: "text-red-600" }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Security-Conscious Organizations
          </h2>
          <p className="text-lg text-gray-600">
            See how we help organizations achieve security, resiliency, and operational excellence
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white hover:shadow-xl transition-shadow duration-300">
              <CardContent className="pt-6">
                <Quote className="text-blue-600 mb-4" size={32} />
                
                {/* Rating */}
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-yellow-400" size={18} />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center">
                  <Avatar className="h-12 w-12 mr-4">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Client Logos */}
        <div className="border-t border-gray-200 pt-12">
          <p className="text-center text-gray-600 mb-8 font-medium">
            Protecting critical infrastructure for leading organizations
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {clientLogos.map((client, index) => (
              <div 
                key={index} 
                className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity"
              >
                <span className={`text-2xl font-bold ${client.color}`}>
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}