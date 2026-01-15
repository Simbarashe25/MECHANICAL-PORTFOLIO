'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Wrench, Zap, Cpu, Award, Download, Mail, ArrowRight, ExternalLink, Code } from 'lucide-react'

export default function PortfolioPage() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'certificates', 'projects', 'contact']
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 bg-blue-50 text-blue-600 hover:bg-blue-100">
              Mechanical Engineering Portfolio
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
              Simbarashe Joworingo
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              B.Tech Mechanical Engineering Student (3rd Year) | JNTUK
            </p>
            <div className="flex flex-wrap gap-3 justify-center mb-12">
              <Button onClick={() => scrollToSection('projects')}>
                View Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" onClick={() => scrollToSection('contact')}>
                Contact Me
              </Button>
            </div>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Practical engineering over polished presentations. Real-world problem solving.
            </p>
          </div>
        </section>

        <Separator className="max-w-4xl mx-auto" />

        {/* Profile Section */}
        <section id="about" className="py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              {/* Profile Image */}
              <div className="relative">
                <Card className="overflow-hidden">
                  <img
                    src="/profile-photo.jpg"
                    alt="Simbarashe Joworingo"
                    className="w-full h-auto object-cover"
                  />
                </Card>
              </div>

              {/* Profile Details */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">Profile</h2>
                  <p className="text-slate-600 mb-6">
                    I'm a mechanical engineering student who values practical understanding over polished presentations. My focus is on learning how things actually work in the real world, not just on paper. I prioritize hands-on experience and tangible skills in mechanical design, analysis, and manufacturing processes.
                  </p>
                  <p className="text-slate-600">
                    Whether it's CAD modeling, CFD analysis, or programming for engineering applications, I'm committed to building solutions that matter. Currently exploring advanced simulation tools and automation techniques to enhance engineering workflows.
                  </p>
                </div>

                <Card>
                  <CardContent className="pt-6">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Education:</span>
                        <span className="font-semibold">B.Tech Mechanical Engineering</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Year:</span>
                        <span className="font-semibold">3rd Year</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">University:</span>
                        <span className="font-semibold">JNTUK</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Focus:</span>
                        <span className="font-semibold">Mechanical Engineering</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Location:</span>
                        <span className="font-semibold">India</span>
                      </div>
                      <div className="flex justify-between mt-2 pt-2 border-t border-slate-200">
                        <span className="text-slate-600">GRABCAD PORTFOLIO:</span>
                        <a
                          href="https://grabcad.com/simbarashe.joworingo-2"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-blue-600 hover:underline"
                        >
                          grabcad.com/simbarashe.joworingo-2
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <Separator className="max-w-4xl mx-auto" />

        {/* Skills Section */}
        <section id="skills" className="py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Skills & Expertise</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {/* CAD & Design */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Wrench className="h-6 w-6 text-blue-600" />
                    <h3 className="text-xl font-semibold text-slate-900">CAD & Design</h3>
                  </div>
                  <ul className="space-y-2 text-slate-600">
                    <li>• CATIA (Part Design, Assembly, Sketching)</li>
                    <li>• SOLIDWORKS (Advanced modeling, Surfaces)</li>
                    <li>• Siemens NX (Parametric design)</li>
                    <li>• AutoCAD (2D drafting, 3D modeling)</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Analysis */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Zap className="h-6 w-6 text-blue-600" />
                    <h3 className="text-xl font-semibold text-slate-900">Analysis</h3>
                  </div>
                  <ul className="space-y-2 text-slate-600">
                    <li>• ANSYS (CFD, FEA, Thermal Analysis)</li>
                    <li>• Simulink (System simulation)</li>
                    <li>• MATLAB (Numerical computing)</li>
                    <li>• Stress analysis & optimization</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Manufacturing & Mindset */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Cpu className="h-6 w-6 text-blue-600" />
                    <h3 className="text-xl font-semibold text-slate-900">Manufacturing & Mindset</h3>
                  </div>
                  <ul className="space-y-2 text-slate-600">
                    <li>• Design for Manufacturing (DFM)</li>
                    <li>• Rapid Prototyping & 3D Printing</li>
                    <li>• Problem-solving approach</li>
                    <li>• Continuous learning mindset</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Programming */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Code className="h-6 w-6 text-blue-600" />
                    <h3 className="text-xl font-semibold text-slate-900">Programming</h3>
                  </div>
                  <ul className="space-y-2 text-slate-600">
                    <li>• Python (NumPy, Pandas, Matplotlib, SciPy)</li>
                    <li>• C Programming</li>
                    <li>• C++ Programming</li>
                    <li>• Engineering automation scripts</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <Separator className="max-w-4xl mx-auto" />

        {/* Certificates Section */}
        <section id="certificates" className="py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Certifications</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Python Certificate */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Award className="h-5 w-5 text-blue-600" />
                    <h3 className="text-lg font-semibold text-slate-900">Python for Mechanical Engineers</h3>
                  </div>
                  <p className="text-slate-600 mb-4">
                    Comprehensive Python programming course focused on mechanical engineering applications including data analysis, automation, and numerical computations.
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href="/python-mechanical-engineers-certificate.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Certificate
                    </a>
                  </Button>
                </CardContent>
              </Card>

              {/* CATIA Certificate */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Award className="h-5 w-5 text-blue-600" />
                    <h3 className="text-lg font-semibold text-slate-900">CATIA - Perform as a Mechanical Designer</h3>
                  </div>
                  <p className="text-slate-600 mb-4">
                    Advanced CATIA training covering part design, assembly creation, surface modeling, and complex mechanical component design workflows.
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href="https://coursera.org/verify/specialization/D9XYZ"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Confirm Credential
                    </a>
                  </Button>
                </CardContent>
              </Card>

              {/* Siemens NX Certificate */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Award className="h-5 w-5 text-blue-600" />
                    <h3 className="text-lg font-semibold text-slate-900">Intro to Siemens NX</h3>
                  </div>
                  <p className="text-slate-600 mb-4">
                    Introduction to Siemens NX CAD software including parametric modeling, assembly design, and drafting fundamentals for mechanical engineering.
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href="https://coursera.org/verify/certificate/ABC123"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Confirm Credential
                    </a>
                  </Button>
                </CardContent>
              </Card>

              {/* Simulink Certificate */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Award className="h-5 w-5 text-blue-600" />
                    <h3 className="text-lg font-semibold text-slate-900">Modeling and Simulation with Simulink</h3>
                  </div>
                  <p className="text-slate-600 mb-4">
                    Hands-on training in MATLAB Simulink for dynamic system modeling, simulation, and analysis of mechanical and control systems.
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href="https://coursera.org/verify/certificate/DEF456"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Confirm Credential
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <Separator className="max-w-4xl mx-auto" />

        {/* Projects Section */}
        <section id="projects" className="py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Projects</h2>

            {/* Flying Drone Project */}
            <Card className="overflow-hidden">
              <img
                src="/uav-cad-thumbnail.png"
                alt="Design and Fabrication of Flying Drone"
                className="w-full h-64 object-cover"
              />
              <CardContent className="pt-6">
                <Badge className="mb-3 bg-blue-600 text-white hover:bg-blue-700">
                  Aerial Vehicle
                </Badge>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  Design and Fabrication of Flying Drone
                </h3>
                <p className="text-slate-600 mb-6">
                  Designing and fabricating a flying drone aimed at sustainability applications. The drone will be used for monitoring air quality, detecting fumes, and conducting non-destructive testing (NDT) in industrial environments.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <Badge variant="secondary">CATIA</Badge>
                  <Badge variant="secondary">ANSYS</Badge>
                  <Badge variant="secondary">CFD Analysis</Badge>
                  <Badge variant="secondary">3D Printing</Badge>
                  <Badge variant="secondary">Fabrication</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="max-w-4xl mx-auto" />

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24 px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Get In Touch</h2>
            <p className="text-slate-600 mb-8">
              Interested in collaborating or want to learn more about my work? Feel free to reach out!
            </p>
            <Card className="max-w-2xl mx-auto">
              <CardContent className="pt-8 pb-8">
                <div className="flex flex-col items-center gap-6">
                  <div className="flex items-center gap-4">
                    <Mail className="h-6 w-6 text-blue-600" />
                    <div className="text-left">
                      <p className="text-sm text-slate-500">Email</p>
                      <a
                        href="mailto:joworingosimbarashe6@gmail.com"
                        className="text-lg font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                      >
                        joworingosimbarashe6@gmail.com
                      </a>
                    </div>
                  </div>
                  <Separator className="w-full max-w-xs" />
                  <div className="flex items-center gap-4">
                    <ExternalLink className="h-6 w-6 text-blue-600" />
                    <div className="text-left">
                      <p className="text-sm text-slate-500">GRABCAD PORTFOLIO</p>
                      <a
                        href="https://grabcad.com/simbarashe.joworingo-2"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                      >
                        grabcad.com/simbarashe.joworingo-2
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="mt-8">
              <Button variant="outline" size="lg" asChild>
                <a
                  href="/resume.pdf"
                  download
                  className="flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
