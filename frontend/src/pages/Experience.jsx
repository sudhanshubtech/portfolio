import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Calendar, MapPin, Users, TrendingUp, Award } from "lucide-react";
import { mockData } from "../data/mockData";

const Experience = () => {
  return (
    <div className="bg-slate-950 text-white pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Professional <span className="text-blue-400">Experience</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            13+ years of progressive growth from Software Engineer to Senior Architect, 
            delivering enterprise solutions across telecom, fintech, and media domains.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-px h-full w-0.5 bg-slate-700"></div>

          {/* Experience Items */}
          <div className="space-y-12">
            {mockData.experiences.map((experience, index) => (
              <div key={experience.id} className={`relative flex items-start ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}>
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-slate-950 z-10"></div>

                {/* Content */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <Card className="bg-slate-900 border-slate-800 hover:border-blue-600 transition-colors">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <CardTitle className="text-2xl text-blue-400">{experience.position}</CardTitle>
                          <h3 className="text-xl font-semibold text-white mt-1">{experience.company}</h3>
                        </div>
                        <Badge className="bg-slate-800 text-slate-300 border-slate-700">
                          {experience.duration}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-slate-400">
                        <div className="flex items-center space-x-1">
                          <MapPin size={16} />
                          <span>{experience.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar size={16} />
                          <span>{experience.duration.split(' - ')[1] || 'Present'}</span>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-6">
                      <p className="text-slate-300 leading-relaxed">
                        {experience.description}
                      </p>

                      {/* Key Achievements */}
                      <div>
                        <h4 className="text-lg font-semibold mb-3 flex items-center">
                          <Award className="mr-2 text-yellow-400" size={20} />
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {experience.achievements.map((achievement, achievementIndex) => (
                            <li key={achievementIndex} className="flex items-start space-x-3">
                              <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-slate-300 leading-relaxed">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h4 className="text-lg font-semibold mb-3">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {experience.technologies.map((tech, techIndex) => (
                            <Badge 
                              key={techIndex}
                              variant="outline" 
                              className="border-slate-600 text-slate-300 hover:bg-slate-800"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Metrics Summary */}
        <div className="mt-20">
          <Card className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-slate-800">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Career Impact Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-8 text-center">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-blue-400">13+</div>
                  <div className="text-slate-300">Years Experience</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-green-400">15+</div>
                  <div className="text-slate-300">Projects Delivered</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-purple-400">12</div>
                  <div className="text-slate-300">Team Members Led</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-yellow-400">3</div>
                  <div className="text-slate-300">Awards Won</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Experience;