import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { BookOpen, Award, Languages, MapPin, Calendar, Heart } from "lucide-react";
import { mockData } from "../data/mockData";

const About = () => {
  const profileImageUrl = "https://customer-assets.emergentagent.com/job_profile-wizard-7/artifacts/sgnzkycf_Sudhanshu_pic.jpeg";

  return (
    <div className="bg-slate-950 text-white pt-32 pb-20 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 opacity-50"></div>
      <div className="absolute top-20 right-20 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Me</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            Passionate technology leader with a proven track record of building scalable enterprise solutions 
            and mentoring high-performing development teams.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Professional Summary with Photo */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-md hover:border-blue-500 transition-all duration-300">
              <CardHeader>
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-32 h-32 rounded-xl overflow-hidden border-2 border-blue-500/30 shadow-lg">
                      <img 
                        src={profileImageUrl}
                        alt="Sudhanshu Srivastava"
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-3xl mb-4 text-blue-400">Professional Summary</CardTitle>
                    <div className="space-y-4 text-slate-300 leading-relaxed">
                      <p>
                        Senior Java Developer with <span className="text-blue-400 font-semibold">13+ years</span> of extensive experience in designing and developing 
                        enterprise-level applications using the Java ecosystem. Proven expertise in <span className="text-purple-400">Spring Boot</span>, 
                        <span className="text-green-400"> Microservices Architecture</span>, and <span className="text-yellow-400">Generative AI integration</span>.
                      </p>
                      <p>
                        Successfully delivered <span className="text-blue-400 font-semibold">15+ complex projects</span> across telecom, fintech, and media domains. 
                        Strong background in full-stack development, cloud technologies, and DevOps practices.
                      </p>
                      <p>
                        Passionate about mentoring teams, implementing best practices, and staying at the forefront 
                        of technology trends including AI/ML integration and cloud-native architectures.
                      </p>
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Technical Skills */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-md hover:border-purple-500 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-3xl text-purple-400">Technical Expertise</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  {mockData.skillCategories.map((category, index) => (
                    <div key={index} className="space-y-6 group">
                      <h3 className="text-xl font-semibold text-blue-400 group-hover:text-blue-300 transition-colors">{category.name}</h3>
                      <div className="space-y-4">
                        {category.skills.map((skill, skillIndex) => (
                          <div key={skillIndex} className="space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-slate-300 font-medium">{skill.name}</span>
                              <span className="text-sm text-slate-400 bg-slate-700 px-2 py-1 rounded">{skill.level}%</span>
                            </div>
                            <div className="relative">
                              <Progress 
                                value={skill.level} 
                                className="h-3 bg-slate-700/50 rounded-full overflow-hidden"
                              />
                              <div 
                                className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                                style={{ width: `${skill.level}%` }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Education */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-md hover:border-green-500 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-3xl flex items-center text-green-400">
                  <BookOpen className="mr-3" size={32} />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-4 border-blue-600 pl-8 bg-slate-700/30 p-6 rounded-r-lg hover:bg-slate-700/50 transition-all duration-300">
                    <h3 className="text-2xl font-semibold text-white">Bachelor of Technology (B.Tech)</h3>
                    <p className="text-blue-400 text-lg font-medium">Computer Science Engineering</p>
                    <p className="text-slate-300 text-lg">UP Technical University</p>
                    <p className="text-slate-400">CGPA: 7.5/10 | 2011</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Personal Info */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-md hover:border-blue-500 transition-all duration-300 hover:scale-105">
              <CardHeader>
                <CardTitle className="text-xl text-blue-400">Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3 text-slate-300 hover:text-blue-400 transition-colors group">
                  <MapPin size={20} className="text-blue-400 group-hover:animate-bounce" />
                  <span>Pune, Maharashtra, India</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-300 hover:text-green-400 transition-colors group">
                  <Calendar size={20} className="text-green-400 group-hover:animate-bounce" />
                  <span>13+ Years Experience</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-300 hover:text-purple-400 transition-colors group">
                  <Languages size={20} className="text-purple-400 group-hover:animate-bounce" />
                  <div className="space-y-1">
                    <div>English (Fluent)</div>
                    <div>Hindi (Native)</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Certifications */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-md hover:border-yellow-500 transition-all duration-300 hover:scale-105">
              <CardHeader>
                <CardTitle className="text-xl flex items-center text-yellow-400">
                  <Award className="mr-2" size={24} />
                  Certifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockData.certifications.map((cert, index) => (
                    <div key={index} className="space-y-2 group">
                      <Badge className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-400 border-blue-600/30 w-full justify-start hover:scale-105 transition-transform duration-300">
                        {cert.name}
                      </Badge>
                      <p className="text-xs text-slate-400 ml-2">{cert.year} - {cert.issuer}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Interests */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-md hover:border-pink-500 transition-all duration-300 hover:scale-105">
              <CardHeader>
                <CardTitle className="text-xl flex items-center text-pink-400">
                  <Heart className="mr-2" size={24} />
                  Interests
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {mockData.interests.map((interest, index) => (
                    <Badge 
                      key={index} 
                      variant="outline" 
                      className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:border-pink-400 hover:text-pink-400 transition-all duration-300 hover:scale-105"
                    >
                      {interest}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Awards */}
            <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700 backdrop-blur-md hover:border-orange-500 transition-all duration-300 hover:scale-105">
              <CardHeader>
                <CardTitle className="text-xl text-orange-400">Recent Awards</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="border-l-4 border-yellow-500 pl-4 hover:pl-6 transition-all duration-300 bg-yellow-500/5 rounded-r p-3">
                    <h4 className="font-semibold text-yellow-400">Innovation Award</h4>
                    <p className="text-sm text-slate-300">AI Integration Project</p>
                    <p className="text-xs text-slate-400">Amdocs - 2023</p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4 hover:pl-6 transition-all duration-300 bg-green-500/5 rounded-r p-3">
                    <h4 className="font-semibold text-green-400">Outstanding Performance</h4>
                    <p className="text-sm text-slate-300">Microservices Leadership</p>
                    <p className="text-xs text-slate-400">Amdocs - 2022</p>
                  </div>
                  <div className="border-l-4 border-blue-500 pl-4 hover:pl-6 transition-all duration-300 bg-blue-500/5 rounded-r p-3">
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