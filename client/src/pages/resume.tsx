import { useEffect } from "react";
import Navigation from "@/components/navigation";
import SkillBar from "@/components/skill-bar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  User, 
  Code, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin,
  ChevronRight,
  Calculator,
  FlaskConical,
  Trophy,
  Database,
  GitBranch,
  Globe
} from "lucide-react";
import { 
  SiHtml5, 
  SiCss3, 
  SiJavascript,
  SiC,
  SiLinux
} from "react-icons/si";

const Resume = () => {
  useEffect(() => {
    // Add fade-in animation on scroll for sections
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll("section");
    sections.forEach((section) => {
      fadeObserver.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        fadeObserver.unobserve(section);
      });
    };
  }, []);

  const skills = [
    { name: "C Programming", percentage: 85 },
    { name: "HTML", percentage: 90 },
    { name: "CSS", percentage: 85 },
    { name: "JavaScript", percentage: 80 },
    { name: "Luau (Lua 5.1)", percentage: 75 },
  ];

  const technologies = [
    { name: "Web Development", icon: Globe, color: "text-green-600" },
    { name: "UI Design", icon: Globe, color: "text-purple-600" },
    { name: "Linux Basics", icon: SiLinux, color: "text-gray-700" },
    { name: "System Management", icon: Database, color: "text-blue-600" },
    { name: "Electronics", icon: GitBranch, color: "text-orange-500" },
    { name: "Problem Solving", icon: ChevronRight, color: "text-green-500" },
  ];

  return (
    <div className="font-inter bg-gray-50 text-gray-800 leading-relaxed min-h-screen">
      <Navigation />

      {/* Header */}
      <header className="pt-24 pb-16 bg-gradient-to-br from-purple-600 via-pink-500 to-blue-600 dark:from-purple-800 dark:via-pink-700 dark:to-blue-800 text-white" data-testid="hero-section">
        <div className="container mx-auto px-6 text-center">
          <div className="mb-8">
            {/* Professional avatar placeholder */}
            <div className="w-32 h-32 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center text-4xl" data-testid="avatar-placeholder">
              <User className="text-white/80 h-16 w-16" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 fade-in" data-testid="name-heading">
              Tanmay Chaudhari
            </h1>
            <p className="text-xl md:text-2xl text-purple-200 dark:text-pink-200 font-light fade-in" data-testid="tagline">
              Aspiring Computer Engineer | Tech innovator & problem solver
            </p>
          </div>

          {/* Contact Information */}
          <div className="flex flex-wrap justify-center gap-6 text-sm md:text-base" data-testid="contact-info">
            <div className="flex items-center space-x-2" data-testid="contact-email">
              <Mail className="text-purple-300 dark:text-pink-300 h-4 w-4" />
              <span>realtanmay2124@gmail.com</span>
            </div>
            <div className="flex items-center space-x-2" data-testid="contact-phone">
              <Phone className="text-purple-300 dark:text-pink-300 h-4 w-4" />
              <span>+91 7020356910</span>
            </div>
            <div className="flex items-center space-x-2" data-testid="contact-location">
              <MapPin className="text-purple-300 dark:text-pink-300 h-4 w-4" />
              <span>Pune, India</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 max-w-4xl">
        {/* Professional Summary */}
        <section id="about" className="mb-16" data-testid="section-about">
          <h2 className="text-3xl font-bold text-primary mb-8 flex items-center" data-testid="heading-about">
            <User className="mr-3 text-secondary h-8 w-8" />
            Professional Summary
          </h2>
          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm shadow-sm border border-purple-100 dark:border-purple-800">
            <CardContent className="p-8">
              <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300" data-testid="summary-text">
                Motivated and detail-oriented diploma student in computer engineering with a passion for software development, 
                electronics, and creative problem solving. Skilled in programming, web development and innovative tech projects. 
                Eager to contribute technical expertise and creativity to impactful projects and continuously expand knowledge 
                in emerging technologies.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Skills */}
        <section id="skills" className="mb-16" data-testid="section-skills">
          <h2 className="text-3xl font-bold text-primary mb-8 flex items-center" data-testid="heading-skills">
            <Code className="mr-3 text-secondary h-8 w-8" />
            Technical Skills
          </h2>
          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm shadow-sm border border-purple-100 dark:border-purple-800">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-6 text-gray-800 dark:text-gray-200" data-testid="programming-languages-heading">
                    Programming & Core Skills
                  </h3>
                  <div className="space-y-4" data-testid="programming-languages-list">
                    {skills.map((skill) => (
                      <SkillBar
                        key={skill.name}
                        skill={skill.name}
                        percentage={skill.percentage}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-6 text-gray-800 dark:text-gray-200" data-testid="technologies-heading">
                    Additional Skills & Areas
                  </h3>
                  <div className="grid grid-cols-2 gap-4" data-testid="technologies-grid">
                    {technologies.map((tech) => {
                      const IconComponent = tech.icon;
                      return (
                        <div
                          key={tech.name}
                          className="bg-purple-50/70 dark:bg-purple-900/30 backdrop-blur-sm rounded-lg p-3 text-center hover:bg-purple-100/70 dark:hover:bg-purple-800/40 transition-colors"
                          data-testid={`tech-${tech.name.toLowerCase().replace(/\./g, '')}`}
                        >
                          <IconComponent className={`text-2xl ${tech.color} mb-2 mx-auto`} />
                          <div className="font-medium text-sm">{tech.name}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Experience */}
        <section id="experience" className="mb-16" data-testid="section-experience">
          <h2 className="text-3xl font-bold text-primary mb-8 flex items-center" data-testid="heading-experience">
            <Briefcase className="mr-3 text-secondary h-8 w-8" />
            Experience
          </h2>
          <div className="space-y-6">
            <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm shadow-sm border border-purple-100 dark:border-purple-800 hover:shadow-md transition-shadow" data-testid="experience-entrepreneur">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200" data-testid="job-title-entrepreneur">
                      Entrepreneur
                    </h3>
                    <p className="text-secondary font-medium" data-testid="company-entrepreneur">
                      Self Employed
                    </p>
                  </div>
                  <div className="text-gray-600 dark:text-gray-400 mt-2 md:mt-0" data-testid="duration-entrepreneur">
                    <span className="text-sm">Present</span>
                  </div>
                </div>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300" data-testid="responsibilities-entrepreneur">
                  <li className="flex items-start">
                    <ChevronRight className="text-accent mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                    Developing innovative technology solutions and exploring entrepreneurial opportunities
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="text-accent mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                    Building projects with modern programming languages and frameworks
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="text-accent mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                    Focusing on creative problem-solving and technical skill development
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="text-accent mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                    Combining technical expertise with innovative thinking for impactful projects
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="mb-16" data-testid="section-education">
          <h2 className="text-3xl font-bold text-primary mb-8 flex items-center" data-testid="heading-education">
            <GraduationCap className="mr-3 text-secondary h-8 w-8" />
            Education
          </h2>
          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm shadow-sm border border-purple-100 dark:border-purple-800">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200" data-testid="degree-title">
                    Diploma in Computer Engineering
                  </h3>
                  <p className="text-secondary font-medium" data-testid="institution-name">
                    Dr. Dy Patil College; YB Patil Polytechnic
                  </p>
                  <p className="text-gray-600 dark:text-gray-400" data-testid="institution-location">
                    Pune, India
                  </p>
                </div>
                <div className="text-gray-600 dark:text-gray-400 mt-2 md:mt-0" data-testid="education-duration">
                  <span className="text-sm">2025 - Present</span>
                </div>
              </div>
              <div className="mt-6">
                <h4 className="font-semibold text-gray-800 mb-3" data-testid="coursework-heading">
                  Relevant Coursework:
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3" data-testid="coursework-grid">
                  {[
                    "Data Structures",
                    "Algorithms", 
                    "Web Development",
                    "Database Systems",
                    "Software Engineering",
                    "Computer Networks"
                  ].map((course) => (
                    <div
                      key={course}
                      className="bg-purple-50/70 dark:bg-purple-900/30 backdrop-blur-sm rounded-lg px-3 py-2 text-sm text-center"
                      data-testid={`course-${course.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {course}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Certificates */}
        <section id="certificates" className="mb-16" data-testid="section-certificates">
          <h2 className="text-3xl font-bold text-primary mb-8 flex items-center" data-testid="heading-certificates">
            <Award className="mr-3 text-secondary h-8 w-8" />
            Certificates & Achievements
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm shadow-sm border border-purple-100 dark:border-purple-800 hover:shadow-md transition-shadow" data-testid="certificate-math">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-accent/10 rounded-lg p-3 mr-4">
                    <Calculator className="text-accent h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200" data-testid="cert-title-math">
                      Basic & Advanced Maths
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm" data-testid="cert-issuer-math">
                      Academic Certification
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-sm" data-testid="cert-description-math">
                  Completed comprehensive mathematics certification covering fundamental and advanced 
                  mathematical concepts essential for computer engineering applications.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm shadow-sm border border-purple-100 dark:border-purple-800 hover:shadow-md transition-shadow" data-testid="certificate-science">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-secondary/10 rounded-lg p-3 mr-4">
                    <FlaskConical className="text-secondary h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200" data-testid="cert-title-science">
                      Basic & Advanced Science
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm" data-testid="cert-issuer-science">
                      Academic Certification
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-sm" data-testid="cert-description-science">
                  Achieved certification in fundamental and advanced science principles including 
                  physics and chemistry concepts supporting computer engineering studies.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 dark:from-purple-800 dark:via-pink-700 dark:to-blue-800 rounded-xl p-8 text-white no-print" data-testid="cta-section">
          <h2 className="text-2xl font-bold mb-4" data-testid="cta-heading">
            Let's Connect!
          </h2>
          <p className="text-purple-100 dark:text-pink-100 mb-6" data-testid="cta-description">
            I'm always excited to discuss new opportunities and innovative projects.
            Feel free to reach out for collaborations or just a tech conversation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              className="bg-white text-purple-600 hover:bg-gray-100"
              data-testid="button-send-email"
              asChild
            >
              <a href="mailto:realtanmay2124@gmail.com">
                <Mail className="mr-2 h-4 w-4" />
                Send Email
              </a>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white py-8 no-print" data-testid="footer">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-300" data-testid="footer-text">
            © 2024 Tanmay Chaudhari. Designed with passion for technology and innovation.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Resume;
