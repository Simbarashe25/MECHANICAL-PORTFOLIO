'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Wrench, Zap, Cpu, Award, Download, Mail, Linkedin, Github, ArrowRight, ExternalLink } from 'lucide-react'

export default function PortfolioPage() {
  const [activeSection, setActiveSection] = useState('hero')

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(id)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navigation activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
        {/* Hero Section */}
        <section id="hero" className="py-20 md:py-32 px-4 md:px-8 border-b border-slate-200 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="mb-6">
              <span className="font-mono text-blue-600 font-semibold text-lg">
                Design decisions {'>'} Blind simulation.
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
              Mechanical Engineering Student<br />
              <span className="text-slate-600">Applied Design & Systems Integration</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-3xl leading-relaxed">
              3rd Year Mechanical Engineering student at JNTUK University. Focused on practical applications in UAV design, manufacturing constraints, and systems validation. Transferring skills to Mining, HVAC, and Industrial sectors.
            </p>
            <Button
              size="lg"
              onClick={() => scrollToSection('projects')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-mono"
            >
              VIEW ENGINEERING WORK
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-4 md:px-8 border-b border-slate-200 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center">
              <span className="font-mono text-blue-600 text-xl mr-3">##</span>
              Profile
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-4">
                <p className="text-slate-700 leading-relaxed">
                  I am a mechanical engineering student who prefers hands-on engineering over presentations. My focus is on understanding how things are actually built, not just how they appear on screen.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  I designed a modular UAV from scratch involving complex fuselage lofting, wiring validation, and CFD simulations with practical manufacturing constraints in mind.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  Actively seeking internship opportunities in mining, HVAC, and industrial systems where reliability and efficiency take precedence over trends.
                </p>
              </div>

              <div className="space-y-6">
                <div className="relative w-full aspect-square bg-slate-200 rounded-lg overflow-hidden">
                  <img
                    src="https://picsum.photos/seed/simbarashe/400/400"
                    alt="Simbarashe Joworingo"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>

                <Card>
                  <CardContent className="p-4 font-mono text-sm space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-600">University:</span>
                      <span className="font-semibold">JNTUK</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Year:</span>
                      <span className="font-semibold">3rd Year B.Tech</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Focus:</span>
                      <span className="font-semibold">Mechanical Design</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Location:</span>
                      <span className="font-semibold">India</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 px-4 md:px-8 border-b border-slate-200 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center">
              <span className="font-mono text-blue-600 text-xl mr-3">##</span>
              Technical Competency
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Wrench className="h-5 w-5 text-blue-600" />
                    <CardTitle className="text-lg">CAD & Design</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">▹</span>
                      <span><strong className="text-slate-900">Solid Modeling:</strong> Part design, complex assemblies, parametric constraints.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">▹</span>
                      <span><strong className="text-slate-900">Surface Modeling:</strong> Lofted fuselage design for aerodynamics.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">▹</span>
                      <span><strong className="text-slate-900">Drafting:</strong> Technical drawings, GD&T basics, tolerance stack-up.</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="h-5 w-5 text-blue-600" />
                    <CardTitle className="text-lg">Analysis (CFD/FEA)</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">▹</span>
                      <span><strong className="text-slate-900">CFD Tools:</strong> ANSYS Fluent, OpenVSP.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">▹</span>
                      <span><strong className="text-slate-900">Critical Approach:</strong> Mesh independence studies, turbulence model selection.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">▹</span>
                      <span><strong className="text-slate-900">Validation:</strong> Comparing theoretical results with standard data sets.</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Cpu className="h-5 w-5 text-blue-600" />
                    <CardTitle className="text-lg">Manufacturing & Mindset</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">▹</span>
                      <span><strong className="text-slate-900">Design for Additive Mfg:</strong> Modular splitting for 3D printing, orientation for strength.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">▹</span>
                      <span><strong className="text-slate-900">Systems Thinking:</strong> Wiring routing, component placement, weight distribution.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">▹</span>
                      <span><strong className="text-slate-900">Tradeoffs:</strong> Balancing performance vs. manufacturability vs. cost.</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Certificates Section */}
        <section id="certificates" className="py-20 px-4 md:px-8 border-b border-slate-200 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 flex items-center">
              <span className="font-mono text-blue-600 text-xl mr-3">##</span>
              Verified Certifications
            </h2>
            <p className="text-slate-600 mb-8">Third-party verification of technical proficiency via Coursera.</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="hover:border-blue-600 hover:shadow-lg transition-all duration-200">
                <CardHeader>
                  <Award className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle className="text-base">CATIA - Perform as a Mechanical Designer</CardTitle>
                  <CardDescription>Dassault Systèmes (Specialization)</CardDescription>
                  <Badge className="w-fit font-mono text-xs">Sep 2025</Badge>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm" className="w-full font-mono text-xs" asChild>
                    <a href="https://coursera.org/verify/specialization/C7STOSLBWUG2" target="_blank" rel="noopener noreferrer">
                      VERIFY CREDENTIAL <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:border-blue-600 hover:shadow-lg transition-all duration-200">
                <CardHeader>
                  <Award className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle className="text-base">Intro to Siemens NX: Engineering Essentials</CardTitle>
                  <CardDescription>Siemens Digital Industries</CardDescription>
                  <Badge className="w-fit font-mono text-xs">Aug 2025</Badge>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm" className="w-full font-mono text-xs" asChild>
                    <a href="https://coursera.org/verify/E4KLR3FLPE32" target="_blank" rel="noopener noreferrer">
                      VERIFY CREDENTIAL <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:border-blue-600 hover:shadow-lg transition-all duration-200">
                <CardHeader>
                  <Award className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle className="text-base">Practice CATIA Assembly Design</CardTitle>
                  <CardDescription>Dassault Systèmes</CardDescription>
                  <Badge className="w-fit font-mono text-xs">Sep 2025</Badge>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm" className="w-full font-mono text-xs" asChild>
                    <a href="https://coursera.org/verify/H7QXD6NVA9SJ" target="_blank" rel="noopener noreferrer">
                      VERIFY CREDENTIAL <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:border-blue-600 hover:shadow-lg transition-all duration-200">
                <CardHeader>
                  <Award className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle className="text-base">Modeling and Simulation with Simulink</CardTitle>
                  <CardDescription>MathWorks</CardDescription>
                  <Badge className="w-fit font-mono text-xs">Sep 2025</Badge>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm" className="w-full font-mono text-xs" asChild>
                    <a href="https://coursera.org/verify/JDHZ6UNFIZFK" target="_blank" rel="noopener noreferrer">
                      VERIFY CREDENTIAL <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:border-blue-600 hover:shadow-lg transition-all duration-200">
                <CardHeader>
                  <Award className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle className="text-base">SOLIDWORKS Advanced Sketching</CardTitle>
                  <CardDescription>Dassault Systèmes</CardDescription>
                  <Badge className="w-fit font-mono text-xs">Sep 2025</Badge>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm" className="w-full font-mono text-xs" asChild>
                    <a href="https://coursera.org/verify/LNUHNIV3FCTL" target="_blank" rel="noopener noreferrer">
                      VERIFY CREDENTIAL <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 px-4 md:px-8 border-b border-slate-200 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center">
              <span className="font-mono text-blue-600 text-xl mr-3">##</span>
              Projects
            </h2>

            {/* Primary Project */}
            <Card className="mb-12 border-l-4 border-l-blue-600">
              <CardHeader>
                <Badge className="w-fit font-mono text-xs mb-4">PRIMARY PROJECT | AEROSPACE / SYSTEMS ENGINEERING</Badge>
                <CardTitle className="text-2xl">Modular UAV Design & Aerodynamic Validation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <p className="text-slate-700">
                      <strong className="text-slate-900">Problem Statement:</strong> Design a fixed-wing UAV fuselage optimized for desktop 3D printing while maintaining aerodynamic efficiency and accommodating internal electronics (battery, ESC, receiver).
                    </p>

                    <div className="space-y-2">
                      <img
                        src="https://picsum.photos/seed/uavcad/800/450"
                        alt="UAV CAD Model Wireframe"
                        className="w-full border border-slate-200 rounded"
                      />
                      <p className="font-mono text-xs text-slate-500 text-center">FIG 1.0: Modular Lofted Fuselage Assembly (CAD Render)</p>
                    </div>

                    <div>
                      <h3 className="font-mono text-sm font-semibold text-slate-600 mb-3 uppercase">Design Approach (CAD)</h3>
                      <p className="text-slate-700">
                        Given the volume constraints of standard desktop FDM printers, I utilized surface modeling to create a lofted fuselage split into modular sections. This approach minimized support material and allowed for pre-assembly of wiring harnesses before joining the modules.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-mono text-sm font-semibold text-slate-600 mb-3 uppercase">Aerodynamics & Simulation (CFD)</h3>
                      <p className="text-slate-700 mb-3">
                        I utilized OpenVSP for initial sizing and ANSYS Fluent for detailed flow analysis.
                      </p>
                      <p className="text-slate-700 mb-4">
                        <em>Simulation Strategy:</em> Rather than aiming for photo-realistic flow visualization, I focused on pressure distribution over the wing root and drag coefficient estimation at varying angles of attack. I identified early on that running a full transient DES simulation was unnecessary for this velocity regime; steady-state RANS provided sufficient data for design iteration.
                      </p>
                      <div className="space-y-2">
                        <img
                          src="https://picsum.photos/seed/uavcfd/800/400"
                          alt="CFD Pressure Contour"
                          className="w-full border border-slate-200 rounded"
                        />
                        <p className="font-mono text-xs text-slate-500 text-center">FIG 1.1: Pressure Contour Analysis (Fluent)</p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-1">
                    <div className="bg-slate-50 border border-slate-200 border-dashed p-4 rounded font-mono text-sm">
                      <h4 className="font-bold mb-3">Constraints & Tradeoffs</h4>
                      <ul className="space-y-2 text-xs text-slate-600 mb-6">
                        <li className="flex gap-2">
                          <span className="text-blue-600">▹</span>
                          <span><strong>Print Bed Size:</strong> Required splitting fuselage into 3 segments, increased structural seams.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-blue-600">▹</span>
                          <span><strong>Electronics Cooling:</strong> Had to design NACA duct inlets without disrupting laminar flow.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-blue-600">▹</span>
                          <span><strong>Weight:</strong> PLA material density limited flight endurance; had to shell internal geometries aggressively.</span>
                        </li>
                      </ul>

                      <Separator className="my-4" />

                      <h4 className="font-bold mb-3">Tools Used</h4>
                      <ul className="space-y-1 text-xs text-slate-600 mb-6">
                        <li>• SolidWorks</li>
                        <li>• ANSYS Fluent</li>
                        <li>• OpenVSP</li>
                        <li>• Cura (Slicing)</li>
                      </ul>

                      <Separator className="my-4" />

                      <h4 className="font-bold mb-3">Outcome</h4>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        Designed a validated airframe structure. While full flight testing is pending due to hardware access, the CAD/CFD phase confirmed the aerodynamic stability of the chosen airfoil (NACA 2412) for the target Reynolds number.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Future Project */}
            <Card className="border-l-4 border-l-slate-400">
              <CardHeader>
                <Badge className="w-fit font-mono text-xs mb-4 bg-slate-600">FUTURE FOCUS | INDUSTRIAL / HVAC</Badge>
                <CardTitle className="text-2xl">Industrial Systems Simulation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-2">
                    <p className="text-slate-700 mb-4">
                      As I progress in my degree, I am focusing my elective projects on HVAC load estimation and industrial material handling systems.
                    </p>
                    <p className="text-slate-700">
                      <em>Goal:</em> To demonstrate that the systems engineering skills learned in UAV design (fluids, thermodynamics, structural loads) are directly transferable to heavy industry.
                    </p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded font-mono text-xs text-slate-700">
                    <div className="mb-2"><strong>STATUS:</strong> PLANNING</div>
                    <div><strong>TOOLS:</strong> MATLAB, HAP (Load Estimation)</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4 md:px-8 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center">
              <span className="font-mono text-blue-600 text-xl mr-3">##</span>
              Resume & Contact
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Download className="h-5 w-5 text-blue-600" />
                    <CardTitle>Download CV</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">
                    Download a PDF version of my resume containing my skills, certifications, and project experience.
                  </CardDescription>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700" asChild>
                    <a href="/resume.pdf" download>
                      DOWNLOAD PDF (RESUME)
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-blue-600" />
                    <CardTitle>Get in Touch</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">
                    I am currently open to internship opportunities for the upcoming semester break.
                  </CardDescription>
                  <div className="space-y-3 font-mono text-sm">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-slate-500" />
                      <span className="text-slate-700">joworingosimbarashe6@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Linkedin className="h-4 w-4 text-slate-500" />
                      <span className="text-slate-700">linkedin.com/in/simbarashe</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Github className="h-4 w-4 text-slate-500" />
                      <span className="text-slate-700">github.com/simbarashe</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <span>Location:</span>
                      <span className="text-slate-600">Andhra Pradesh, India</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
