import { Shield, Lock, Database, Server } from "lucide-react";
import Logo from "./Logo";

export default function Cover() {
  return (
    <section className="relative bg-gradient-to-br from-white via-blue-50 to-indigo-100 py-16 md:py-24 overflow-hidden">
      {/* Animated vault door effect */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]">
          <div className="absolute inset-0 border-8 border-blue-600 rounded-full animate-spin-slow"></div>
          <div className="absolute inset-8 border-8 border-indigo-600 rounded-full animate-spin-reverse"></div>
          <div className="absolute inset-16 border-8 border-purple-600 rounded-full animate-spin-slow"></div>
        </div>
      </div>

      {/* Floating security icons */}
      <div className="absolute inset-0 overflow-hidden">
        <Lock className="absolute top-20 left-10 text-blue-400 opacity-20 animate-float" size={40} />
        <Shield className="absolute top-40 right-20 text-indigo-400 opacity-20 animate-float-delayed" size={48} />
        <Database className="absolute bottom-32 left-1/4 text-purple-400 opacity-20 animate-float" size={44} />
        <Server className="absolute bottom-20 right-1/3 text-cyan-400 opacity-20 animate-float-delayed" size={40} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Logo className="h-16 md:h-20" />
          </div>

          {/* Tagline */}
          <div className="space-y-4">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 backdrop-blur-sm rounded-full text-blue-800 text-sm font-medium border border-blue-300">
              <Shield size={16} className="mr-2" />
              Cybersecurity & Data Resiliency Experts
            </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Secure. Resilient. Always On.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Protecting data. Powering continuity. Modern IT infrastructure solutions designed to protect, 
              optimize, and sustain business-critical operations.
            </p>
          </div>

          {/* Decorative line */}
          <div className="flex items-center justify-center space-x-2 pt-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-blue-400"></div>
            <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></div>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-blue-400"></div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-reverse {
          animation: spin-reverse 15s linear infinite;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}