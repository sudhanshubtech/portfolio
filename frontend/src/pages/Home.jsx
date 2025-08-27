import React from "react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, Download, MapPin, Mail, Phone, Linkedin, Github, Award, Users, TrendingUp } from "lucide-react";
import { mockData } from "../data/mockData";

const Home = () => {
  const profileImageUrl = "https://customer-assets.emergentagent.com/job_profile-wizard-7/artifacts/sgnzkycf_Sudhanshu_pic.jpeg";

  return (
    <div className="bg-slate-950 text-white overflow-hidden">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 opacity-50"></div>
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-6">
                <Badge className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-400 border-blue-600/30 backdrop-blur-sm">
                  <span className="animate-pulse">●</span> Senior Java Developer
                </Badge>
                
                <div className="space-y-4">
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                    <span className="text-white hover:text-slate-300 transition-colors duration-300">Sudhanshu</span>
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500 animate-gradient-x">
                      Srivastava
                    </span>
                  </h1>
                  
                  <p className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-2xl">
                    Microservices Architect with <span className="text-blue-400 font-semibold">13+ years</span> of experience building 
                    enterprise-scale applications. Specializing in <span className="text-purple-400">Spring Boot</span>, 
                    <span className="text-green-400"> Cloud Technologies</span>, and <span className="text-yellow-400">Generative AI</span> integration.
                  </p>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center group hover:scale-105 transition-transform duration-300">
                  <div className="text-3xl md:text-4xl font-bold text-blue-400 group-hover:text-blue-300">13+</div>
                  <div className="text-sm text-slate-400">Years Experience</div>
                </div>
                <div className="text-center group hover:scale-105 transition-transform duration-300">
                  <div className="text-3xl md:text-4xl font-bold text-purple-400 group-hover:text-purple-300">15+</div>
                  <div className="text-sm text-slate-400">Projects Delivered</div>
                </div>
                <div className="text-center group hover:scale-105 transition-transform duration-300">
                  <div className="text-3xl md:text-4xl font-bold text-green-400 group-hover:text-green-300">12</div>
                  <div className="text-sm text-slate-400">Team Members Led</div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  <Download size={20} className="mr-2" />
                  Download Resume
                </Button>
                <Link to="/contact">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-800 hover:border-blue-500 transform hover:scale-105 transition-all duration-300 w-full sm:w-auto"
                  >
                    Get In Touch
                    <ArrowRight size={20} className="ml-2" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Content - Enhanced Profile Card */}
            <div className="relative flex justify-center lg:justify-end animate-fade-in delay-300">
              <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700 backdrop-blur-md p-8 transform hover:scale-105 transition-all duration-500 shadow-2xl hover:shadow-blue-500/20">
                <CardContent className="space-y-6 p-0">
                  {/* Professional Photo */}
                  <div className="relative group">
                    <div className="w-56 h-56 mx-auto rounded-2xl overflow-hidden border-4 border-gradient-to-r from-blue-500 to-purple-500 shadow-2xl">
                      <img 
                        src={profileImageUrl}
                        alt="Sudhanshu Srivastava"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-4 text-center">
                    <div className="flex items-center justify-center space-x-2 text-slate-300 hover:text-blue-400 transition-colors group">
                      <MapPin size={18} className="group-hover:animate-bounce" />
                      <span>Pune, Maharashtra</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-slate-300 hover:text-green-400 transition-colors group">
                      <Mail size={18} className="group-hover:animate-bounce" />
                      <span className="text-sm">sudhanshubtech@gmail.com</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-slate-300 hover:text-purple-400 transition-colors group">
                      <Phone size={18} className="group-hover:animate-bounce" />
                      <span>+91-7507373573</span>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="flex justify-center space-x-4">
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="border-slate-700 hover:bg-blue-600 hover:border-blue-600 hover:text-white transform hover:scale-110 transition-all duration-300"
                    >
                      <Linkedin size={20} />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="border-slate-700 hover:bg-gray-800 hover:border-gray-600 hover:text-white transform hover:scale-110 transition-all duration-300"
                    >
                      <Github size={20} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto max-w-6xl relative z-10">
          <h2 className="text-4xl font-bold text-center mb-16">
            Key <span className="text-blue-400">Highlights</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-600 transition-all duration-500 hover:scale-105 backdrop-blur-sm group">
              <CardContent className="p-8 text-center space-y-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-600/20 to-blue-800/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Award className="text-blue-400" size={40} />
                </div>
                <h3 className="text-xl font-semibold group-hover:text-blue-400 transition-colors">Leadership Excellence</h3>
                <p className="text-slate-300 leading-relaxed">
                  Led microservices transformation resulting in <span className="text-green-400 font-semibold">40% improved scalability</span> and mentored 12+ developers
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:border-green-600 transition-all duration-500 hover:scale-105 backdrop-blur-sm group">
              <CardContent className="p-8 text-center space-y-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-600/20 to-green-800/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="text-green-400" size={40} />
                </div>
                <h3 className="text-xl font-semibold group-hover:text-green-400 transition-colors">Performance Impact</h3>
                <p className="text-slate-300 leading-relaxed">
                  Built systems handling <span className="text-blue-400 font-semibold">10M+ daily transactions</span> with 99.9% uptime and 60% improved response times
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:border-purple-600 transition-all duration-500 hover:scale-105 backdrop-blur-sm group">
              <CardContent className="p-8 text-center space-y-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-600/20 to-purple-800/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Users className="text-purple-400" size={40} />
                </div>
                <h3 className="text-xl font-semibold group-hover:text-purple-400 transition-colors">AI Innovation</h3>
                <p className="text-slate-300 leading-relaxed">
                  Integrated Generative AI capabilities achieving <span className="text-yellow-400 font-semibold">90% customer satisfaction</span> and 60% faster resolution
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Technologies */}
      <section className="py-20 px-6 relative">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-16">
            Core <span className="text-purple-400">Technologies</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {mockData.coreSkills.map((skill, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className="px-6 py-3 text-base border-blue-600/30 text-blue-400 hover:bg-blue-600/20 hover:border-blue-500 hover:scale-105 transition-all duration-300 backdrop-blur-sm"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="py-20 px-6 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl font-bold text-center mb-16">
            Explore <span className="text-green-400">More</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Link to="/experience" className="group">
              <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-600 transition-all duration-500 hover:scale-105 cursor-pointer backdrop-blur-sm h-full">
                <CardContent className="p-8 h-full flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-semibold mb-4 group-hover:text-blue-400 transition-colors">Professional Experience</h3>
                    <p className="text-slate-300 mb-6 leading-relaxed">
                      13+ years journey from Software Engineer to Senior Architect at leading tech companies
                    </p>
                  </div>
                  <div className="flex items-center text-blue-400 group-hover:text-blue-300">
                    <span>View Details</span>
                    <ArrowRight size={20} className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link to="/projects" className="group">
              <Card className="bg-slate-800/50 border-slate-700 hover:border-purple-600 transition-all duration-500 hover:scale-105 cursor-pointer backdrop-blur-sm h-full">
                <CardContent className="p-8 h-full flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-semibold mb-4 group-hover:text-purple-400 transition-colors">Featured Projects</h3>
                    <p className="text-slate-300 mb-6 leading-relaxed">
                      AI-powered platforms, microservices architectures, and enterprise-scale applications
                    </p>
                  </div>
                  <div className="flex items-center text-purple-400 group-hover:text-purple-300">
                    <span>View Projects</span>
                    <ArrowRight size={20} className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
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