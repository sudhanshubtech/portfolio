import React from "react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, Download, MapPin, Mail, Phone, Linkedin, Github, Award, Users, TrendingUp } from "lucide-react";
import { mockData } from "../data/mockData";

const Home = () => {
  return (
    <div className="bg-slate-950 text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-blue-600/20 text-blue-400 border-blue-600/30">
                  Senior Java Developer
                </Badge>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  <span className="text-white">Sudhanshu</span>
                  <br />
                  <span className="text-blue-400">Srivastava</span>
                </h1>
                <p className="text-xl text-slate-300 leading-relaxed">
                  Microservices Architect with 13+ years of experience building enterprise-scale applications. 
                  Specializing in Spring Boot, Cloud Technologies, and Generative AI integration.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">13+</div>
                  <div className="text-sm text-slate-400">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">15+</div>
                  <div className="text-sm text-slate-400">Projects Delivered</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">12</div>
                  <div className="text-sm text-slate-400">Team Members Led</div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Download size={20} className="mr-2" />
                  Download Resume
                </Button>
                <Button variant="outline" size="lg" className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-800">
                  <Link to="/contact" className="flex items-center">
                    Get In Touch
                    <ArrowRight size={20} className="ml-2" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right Content - Profile Card */}
            <div className="relative">
              <Card className="bg-slate-900 border-slate-800 p-8">
                <CardContent className="space-y-6 p-0">
                  {/* Profile Image Placeholder */}
                  <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                    <span className="text-6xl font-bold text-white">SS</span>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-3 text-center">
                    <div className="flex items-center justify-center space-x-2 text-slate-300">
                      <MapPin size={16} />
                      <span>Pune, Maharashtra</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-slate-300">
                      <Mail size={16} />
                      <span>sudhanshubtech@gmail.com</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-slate-300">
                      <Phone size={16} />
                      <span>+91-7507373573</span>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="flex justify-center space-x-4">
                    <Button variant="outline" size="icon" className="border-slate-700 hover:bg-slate-800">
                      <Linkedin size={20} className="text-blue-400" />
                    </Button>
                    <Button variant="outline" size="icon" className="border-slate-700 hover:bg-slate-800">
                      <Github size={20} className="text-slate-300" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights Section */}
      <section className="py-20 px-6 bg-slate-900">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Key Highlights</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-800 border-slate-700 hover:border-blue-600 transition-colors">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-blue-600/20 rounded-full flex items-center justify-center">
                  <Award className="text-blue-400" size={32} />
                </div>
                <h3 className="text-xl font-semibold">Leadership Excellence</h3>
                <p className="text-slate-300">
                  Led microservices transformation resulting in 40% improved scalability and mentored 12+ developers
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 hover:border-blue-600 transition-colors">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-green-600/20 rounded-full flex items-center justify-center">
                  <TrendingUp className="text-green-400" size={32} />
                </div>
                <h3 className="text-xl font-semibold">Performance Impact</h3>
                <p className="text-slate-300">
                  Built systems handling 10M+ daily transactions with 99.9% uptime and 60% improved response times
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 hover:border-blue-600 transition-colors">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-purple-600/20 rounded-full flex items-center justify-center">
                  <Users className="text-purple-400" size={32} />
                </div>
                <h3 className="text-xl font-semibold">AI Innovation</h3>
                <p className="text-slate-300">
                  Integrated Generative AI capabilities achieving 90% customer satisfaction and 60% faster resolution
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Technologies */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Core Technologies</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {mockData.coreSkills.map((skill, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className="px-4 py-2 text-sm border-blue-600/30 text-blue-400 hover:bg-blue-600/10"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="py-20 px-6 bg-slate-900">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">Explore More</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Link to="/experience">
              <Card className="bg-slate-800 border-slate-700 hover:border-blue-600 transition-all hover:scale-105 cursor-pointer">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">Professional Experience</h3>
                  <p className="text-slate-300 mb-4">
                    13+ years journey from Software Engineer to Senior Architect at leading tech companies
                  </p>
                  <div className="flex items-center text-blue-400">
                    <span>View Details</span>
                    <ArrowRight size={16} className="ml-2" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link to="/projects">
              <Card className="bg-slate-800 border-slate-700 hover:border-blue-600 transition-all hover:scale-105 cursor-pointer">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">Featured Projects</h3>
                  <p className="text-slate-300 mb-4">
                    AI-powered platforms, microservices architectures, and enterprise-scale applications
                  </p>
                  <div className="flex items-center text-blue-400">
                    <span>View Projects</span>
                    <ArrowRight size={16} className="ml-2" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;