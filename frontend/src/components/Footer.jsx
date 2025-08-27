import React from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Mail, Phone, MapPin, Linkedin, Github, Heart, ExternalLink, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-white">
      <div className="container mx-auto max-w-6xl px-6 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">SS</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Sudhanshu Srivastava</h3>
                <p className="text-slate-400">Senior Java Developer & Microservices Architect</p>
              </div>
            </div>
            
            <p className="text-slate-300 leading-relaxed">
              Passionate about building scalable enterprise solutions and mentoring development teams. 
              Specializing in Java ecosystem, microservices architecture, and AI integration with 13+ years of experience.
            </p>

            <div className="flex space-x-4">
              <Button variant="outline" size="icon" className="border-slate-700 hover:bg-slate-800">
                <Linkedin className="text-blue-400" size={20} />
              </Button>
              <Button variant="outline" size="icon" className="border-slate-700 hover:bg-slate-800">
                <Github className="text-slate-300" size={20} />
              </Button>
              <Button variant="outline" size="icon" className="border-slate-700 hover:bg-slate-800">
                <Mail className="text-green-400" size={20} />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <nav className="space-y-3">
              <Link to="/" className="block text-slate-300 hover:text-blue-400 transition-colors">
                Home
              </Link>
              <Link to="/about" className="block text-slate-300 hover:text-blue-400 transition-colors">
                About Me
              </Link>
              <Link to="/experience" className="block text-slate-300 hover:text-blue-400 transition-colors">
                Experience
              </Link>
              <Link to="/projects" className="block text-slate-300 hover:text-blue-400 transition-colors">
                Projects
              </Link>
              <Link to="/contact" className="block text-slate-300 hover:text-blue-400 transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Mail className="text-blue-400 mt-1" size={18} />
                <div>
                  <p className="text-slate-300">sudhanshubtech@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Phone className="text-green-400 mt-1" size={18} />
                <div>
                  <p className="text-slate-300">+91-7507373573</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="text-purple-400 mt-1" size={18} />
                <div>
                  <p className="text-slate-300">Pune, Maharashtra</p>
                  <p className="text-slate-300">India</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Tags */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <h4 className="text-lg font-semibold text-white mb-4">Core Expertise</h4>
          <div className="flex flex-wrap gap-2">
            {[
              "Java", "Spring Boot", "Microservices", "AWS", "Docker", "Kubernetes", 
              "PostgreSQL", "MongoDB", "Redis", "Apache Kafka", "Generative AI", "Jenkins"
            ].map((skill, index) => (
              <span 
                key={index}
                className="px-3 py-1 text-sm bg-slate-800 text-slate-300 rounded-full border border-slate-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2 text-slate-400">
            <span>© {currentYear} Sudhanshu Srivastava. Made with</span>
            <Heart className="text-red-400" size={16} fill="currentColor" />
            <span>using React & Tailwind CSS</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={scrollToTop}
              className="border-slate-700 hover:bg-slate-800"
            >
              <ArrowUp size={16} className="mr-2" />
              Back to Top
            </Button>
            
            <Button 
              variant="outline" 
              size="sm"
              className="border-slate-700 hover:bg-slate-800"
            >
              <ExternalLink size={16} className="mr-2" />
              Download CV
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;