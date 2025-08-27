import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { ExternalLink, Github, Calendar, Target, TrendingUp, Users, Zap } from "lucide-react";
import { mockData } from "../data/mockData";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="bg-slate-950 text-white pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-blue-400">Projects</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Showcase of enterprise-scale applications and innovative solutions delivered throughout my career.
            Each project demonstrates technical excellence and measurable business impact.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {mockData.projects.map((project) => (
            <Card 
              key={project.id} 
              className="bg-slate-900 border-slate-800 hover:border-blue-600 transition-all duration-300 hover:scale-105 cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <CardHeader>
                <div className="flex justify-between items-start mb-4">
                  <CardTitle className="text-xl text-blue-400">{project.title}</CardTitle>
                  <Badge className="bg-slate-800 text-slate-300 border-slate-700">
                    {project.duration}
                  </Badge>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  {project.description}
                </p>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Quick Impact Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  {Object.entries(project.impact).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-lg font-bold text-green-400">{value}</div>
                      <div className="text-xs text-slate-400 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Technologies Preview */}
                <div className="flex flex-wrap gap-1">
                  {project.technologies.slice(0, 6).map((tech, index) => (
                    <Badge 
                      key={index}
                      variant="outline" 
                      className="text-xs border-slate-600 text-slate-400"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 6 && (
                    <Badge variant="outline" className="text-xs border-slate-600 text-slate-400">
                      +{project.technologies.length - 6} more
                    </Badge>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-slate-600 hover:bg-slate-800 flex-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                  >
                    <Target size={16} className="mr-2" />
                    View Details
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-slate-600 hover:bg-slate-800"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Github size={16} />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-slate-600 hover:bg-slate-800"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Project Detail Modal/Expanded View */}
        {selectedProject && (
          <Card className="bg-slate-900 border-blue-600 border-2">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-3xl text-blue-400 mb-2">{selectedProject.title}</CardTitle>
                  <div className="flex items-center space-x-4 text-slate-400">
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>{selectedProject.duration}</span>
                    </div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => setSelectedProject(null)}
                  className="border-slate-600"
                >
                  ✕
                </Button>
              </div>
              <p className="text-lg text-slate-300 leading-relaxed mt-4">
                {selectedProject.description}
              </p>
            </CardHeader>

            <CardContent className="space-y-8">
              {/* Detailed Highlights */}
              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <TrendingUp className="mr-2 text-green-400" size={24} />
                  Key Highlights & Achievements
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {selectedProject.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-slate-300 leading-relaxed">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Impact Metrics */}
              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <Zap className="mr-2 text-yellow-400" size={24} />
                  Business Impact
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {Object.entries(selectedProject.impact).map(([key, value]) => (
                    <Card key={key} className="bg-slate-800 border-slate-700 text-center p-4">
                      <div className="text-2xl font-bold text-blue-400">{value}</div>
                      <div className="text-slate-400 mt-1 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Full Technology Stack */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Complete Technology Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, index) => (
                    <Badge 
                      key={index}
                      variant="outline" 
                      className="border-slate-600 text-slate-300 hover:bg-slate-800"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <ExternalLink size={16} className="mr-2" />
                  View Live Project
                </Button>
                <Button variant="outline" className="border-slate-600 hover:bg-slate-800">
                  <Github size={16} className="mr-2" />
                  Source Code
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Additional Project Categories */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-12">Project Categories</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-slate-900 border-slate-800 text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 mx-auto bg-blue-600/20 rounded-full flex items-center justify-center">
                  <Zap className="text-blue-400" size={32} />
                </div>
                <h3 className="text-xl font-semibold">Enterprise Applications</h3>
                <p className="text-slate-300">
                  Large-scale systems handling millions of transactions with high availability requirements.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800 text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 mx-auto bg-green-600/20 rounded-full flex items-center justify-center">
                  <Users className="text-green-400" size={32} />
                </div>
                <h3 className="text-xl font-semibold">AI-Powered Solutions</h3>
                <p className="text-slate-300">
                  Cutting-edge applications integrating machine learning and generative AI capabilities.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800 text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 mx-auto bg-purple-600/20 rounded-full flex items-center justify-center">
                  <TrendingUp className="text-purple-400" size={32} />
                </div>
                <h3 className="text-xl font-semibold">Cloud-Native Architecture</h3>
                <p className="text-slate-300">
                  Microservices-based solutions designed for scalability and cloud deployment.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;