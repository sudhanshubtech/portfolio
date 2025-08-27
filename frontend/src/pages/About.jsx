import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { BookOpen, Award, Languages, MapPin, Calendar, Heart } from "lucide-react";
import { mockData } from "../data/mockData";

const About = () => {
  return (
    <div className="bg-slate-950 text-white pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-blue-400">Me</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Passionate technology leader with a proven track record of building scalable enterprise solutions 
            and mentoring high-performing development teams.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Professional Summary */}
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl">Professional Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-300 leading-relaxed">
                  Senior Java Developer with 13+ years of extensive experience in designing and developing 
                  enterprise-level applications using the Java ecosystem. Proven expertise in Spring Boot, 
                  Microservices Architecture, and Generative AI integration.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Successfully delivered 15+ complex projects across telecom, fintech, and media domains. 
                  Strong background in full-stack development, cloud technologies, and DevOps practices.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Passionate about mentoring teams, implementing best practices, and staying at the forefront 
                  of technology trends including AI/ML integration and cloud-native architectures.
                </p>
              </CardContent>
            </Card>

            {/* Technical Skills */}
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl">Technical Expertise</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  {mockData.skillCategories.map((category, index) => (
                    <div key={index} className="space-y-4">
                      <h3 className="text-lg font-semibold text-blue-400">{category.name}</h3>
                      <div className="space-y-3">
                        {category.skills.map((skill, skillIndex) => (
                          <div key={skillIndex} className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300">{skill.name}</span>
                              <span className="text-sm text-slate-400">{skill.level}%</span>
                            </div>
                            <Progress 
                              value={skill.level} 
                              className="h-2 bg-slate-700"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Education */}
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <BookOpen className="mr-2 text-blue-400" size={24} />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-4 border-blue-600 pl-6">
                    <h3 className="text-xl font-semibold">Bachelor of Technology (B.Tech)</h3>
                    <p className="text-blue-400">Computer Science Engineering</p>
                    <p className="text-slate-300">UP Technical University</p>
                    <p className="text-slate-400">CGPA: 7.5/10 | 2011</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Personal Info */}
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-xl">Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3 text-slate-300">
                  <MapPin size={18} className="text-blue-400" />
                  <span>Pune, Maharashtra, India</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-300">
                  <Calendar size={18} className="text-blue-400" />
                  <span>13+ Years Experience</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-300">
                  <Languages size={18} className="text-blue-400" />
                  <div className="space-y-1">
                    <div>English (Fluent)</div>
                    <div>Hindi (Native)</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Certifications */}
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-xl flex items-center">
                  <Award className="mr-2 text-blue-400" size={20} />
                  Certifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockData.certifications.map((cert, index) => (
                    <div key={index} className="space-y-1">
                      <Badge className="bg-blue-600/20 text-blue-400 border-blue-600/30 w-full justify-start">
                        {cert.name}
                      </Badge>
                      <p className="text-xs text-slate-400 ml-2">{cert.year} - {cert.issuer}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Interests */}
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-xl flex items-center">
                  <Heart className="mr-2 text-blue-400" size={20} />
                  Interests
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {mockData.interests.map((interest, index) => (
                    <Badge 
                      key={index} 
                      variant="outline" 
                      className="border-slate-600 text-slate-300"
                    >
                      {interest}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Awards */}
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-xl">Recent Awards</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-4 border-yellow-500 pl-4">
                    <h4 className="font-semibold text-yellow-400">Innovation Award</h4>
                    <p className="text-sm text-slate-300">AI Integration Project</p>
                    <p className="text-xs text-slate-400">Amdocs - 2023</p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-semibold text-green-400">Outstanding Performance</h4>
                    <p className="text-sm text-slate-300">Microservices Leadership</p>
                    <p className="text-xs text-slate-400">Amdocs - 2022</p>
                  </div>
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-semibold text-blue-400">Outstanding Performance</h4>
                    <p className="text-sm text-slate-300">Team Excellence</p>
                    <p className="text-xs text-slate-400">Amdocs - 2020</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;