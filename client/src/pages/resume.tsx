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
  SiReact, 
  SiNodedotjs, 
  SiMysql, 
  SiGit,
  SiJavascript,
  SiPython,
  SiJava,
  SiCplusplus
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
    { name: "Python", percentage: 85 },
    { name: "JavaScript", percentage: 80 },
    { name: "Java", percentage: 75 },
    { name: "C++", percentage: 70 },
  ];

  const technologies = [
    { name: "HTML5", icon: SiHtml5, color: "text-orange-500" },
    { name: "CSS3", icon: SiCss3, color: "text-blue-500" },
    { name: "React", icon: SiReact, color: "text-cyan-500" },
    { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
    { name: "MySQL", icon: Database, color: "text-blue-600" },
    { name: "Git", icon: GitBranch, color: "text-red-500" },
  ];

  return (
    <div className="font-inter bg-gray-50 text-gray-800 leading-relaxed min-h-screen">
      <Navigation />

      {/* Header */}
      <header className="pt-24 pb-16 bg-gradient-to-br from-primary to-gray-800 text-white" data-testid="hero-section">
        <div className="container mx-auto px-6 text-center">
          <div className="mb-8">
            {/* Professional avatar placeholder */}
            <div className="w-32 h-32 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center text-4xl" data-testid="avatar-placeholder">
              <User className="text-white/80 h-16 w-16" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 fade-in" data-testid="name-heading">
              Tanmay Chaudhari
            </h1>
            <p className="text-xl md:text-2xl text-blue-200 font-light fade-in" data-testid="tagline">
              Aspiring Computer Engineer | Tech innovator & problem solver
            </p>
          </div>

          {/* Contact Information */}
          <div className="flex flex-wrap justify-center gap-6 text-sm md:text-base" data-testid="contact-info">
            <div className="flex items-center space-x-2" data-testid="contact-email">
              <Mail className="text-blue-300 h-4 w-4" />
              <span>tanmay.chaudhari@email.com</span>
            </div>
            <div className="flex items-center space-x-2" data-testid="contact-phone">
              <Phone className="text-blue-300 h-4 w-4" />
              <span>+91 9876543210</span>
            </div>
            <div className="flex items-center space-x-2" data-testid="contact-location">
              <MapPin className="text-blue-300 h-4 w-4" />
              <span>Pune, India</span>
            </div>
            <div className="flex items-center space-x-2" data-testid="contact-linkedin">
              <Linkedin className="text-blue-300 h-4 w-4" />
              <span>linkedin.com/in/tanmay-chaudhari</span>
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
          <Card className="bg-white shadow-sm border border-gray-100">
            <CardContent className="p-8">
              <p className="text-lg leading-relaxed text-gray-700" data-testid="summary-text">
                Passionate computer engineering student with a strong foundation in programming and technology innovation.
                Demonstrated entrepreneurial spirit and problem-solving abilities. Committed to leveraging technology
                to create meaningful solutions and drive digital transformation. Actively pursuing advanced knowledge
                in software development, algorithms, and emerging technologies while building practical experience
                through hands-on projects and continuous learning.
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
          <Card className="bg-white shadow-sm border border-gray-100">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-6 text-gray-800" data-testid="programming-languages-heading">
                    Programming Languages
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
                  <h3 className="text-xl font-semibold mb-6 text-gray-800" data-testid="technologies-heading">
                    Technologies & Tools
                  </h3>
                  <div className="grid grid-cols-2 gap-4" data-testid="technologies-grid">
                    {technologies.map((tech) => {
                      const IconComponent = tech.icon;
                      return (
                        <div
                          key={tech.name}
                          className="bg-gray-50 rounded-lg p-3 text-center hover:bg-gray-100 transition-colors"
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
            <Card className="bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow" data-testid="experience-entrepreneur">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800" data-testid="job-title-entrepreneur">
                      Tech Entrepreneur & Innovator
                    </h3>
                    <p className="text-secondary font-medium" data-testid="company-entrepreneur">
                      Self-Employed
                    </p>
                  </div>
                  <div className="text-gray-600 mt-2 md:mt-0" data-testid="duration-entrepreneur">
                    <span className="text-sm">2023 - Present</span>
                  </div>
                </div>
                <ul className="space-y-2 text-gray-700" data-testid="responsibilities-entrepreneur">
                  <li className="flex items-start">
                    <ChevronRight className="text-accent mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                    Developed and launched innovative tech solutions addressing real-world problems
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="text-accent mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                    Led product development from concept to deployment using agile methodologies
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="text-accent mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                    Collaborated with cross-functional teams to deliver scalable software solutions
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="text-accent mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                    Implemented modern web technologies and best practices for optimal performance
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow" data-testid="experience-freelance">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800" data-testid="job-title-freelance">
                      Freelance Developer
                    </h3>
                    <p className="text-secondary font-medium" data-testid="company-freelance">
                      Various Clients
                    </p>
                  </div>
                  <div className="text-gray-600 mt-2 md:mt-0" data-testid="duration-freelance">
                    <span className="text-sm">2022 - 2023</span>
                  </div>
                </div>
                <ul className="space-y-2 text-gray-700" data-testid="responsibilities-freelance">
                  <li className="flex items-start">
                    <ChevronRight className="text-accent mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                    Created responsive web applications for small businesses and startups
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="text-accent mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                    Provided technical consulting and solution architecture services
                  </li>
                  <li className="flex items-start">
                    <ChevronRight className="text-accent mr-3 mt-1 h-4 w-4 flex-shrink-0" />
                    Maintained 98% client satisfaction rate through quality deliverables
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
          <Card className="bg-white shadow-sm border border-gray-100">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800" data-testid="degree-title">
                    Diploma in Computer Engineering
                  </h3>
                  <p className="text-secondary font-medium" data-testid="institution-name">
                    Dr. Dy Patil College, YB Patil Polytechnic
                  </p>
                  <p className="text-gray-600" data-testid="institution-location">
                    Pune, India
                  </p>
                </div>
                <div className="text-gray-600 mt-2 md:mt-0" data-testid="education-duration">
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
                      className="bg-gray-50 rounded-lg px-3 py-2 text-sm text-center"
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
            <Card className="bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow" data-testid="certificate-math">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-accent/10 rounded-lg p-3 mr-4">
                    <Calculator className="text-accent h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800" data-testid="cert-title-math">
                      Advanced Mathematics
                    </h3>
                    <p className="text-gray-600 text-sm" data-testid="cert-issuer-math">
                      Academic Excellence
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm" data-testid="cert-description-math">
                  Demonstrated proficiency in advanced mathematical concepts including calculus,
                  discrete mathematics, and linear algebra essential for computer engineering.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow" data-testid="certificate-science">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-secondary/10 rounded-lg p-3 mr-4">
                    <FlaskConical className="text-secondary h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800" data-testid="cert-title-science">
                      Science Fundamentals
                    </h3>
                    <p className="text-gray-600 text-sm" data-testid="cert-issuer-science">
                      Academic Excellence
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm" data-testid="cert-description-science">
                  Strong foundation in physics and chemistry principles that support
                  understanding of computer hardware and electronic systems.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow" data-testid="certificate-programming">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-primary/10 rounded-lg p-3 mr-4">
                    <Code className="text-primary h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800" data-testid="cert-title-programming">
                      Programming Fundamentals
                    </h3>
                    <p className="text-gray-600 text-sm" data-testid="cert-issuer-programming">
                      Self-Certification
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm" data-testid="cert-description-programming">
                  Completed comprehensive programming courses covering multiple languages
                  and development frameworks through online platforms.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow" data-testid="certificate-problemsolving">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-orange-100 rounded-lg p-3 mr-4">
                    <Trophy className="text-orange-500 h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800" data-testid="cert-title-problemsolving">
                      Problem Solving
                    </h3>
                    <p className="text-gray-600 text-sm" data-testid="cert-issuer-problemsolving">
                      Competitive Programming
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm" data-testid="cert-description-problemsolving">
                  Active participant in coding competitions and hackathons,
                  developing algorithmic thinking and innovative solution approaches.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center bg-gradient-to-r from-secondary to-blue-600 rounded-xl p-8 text-white no-print" data-testid="cta-section">
          <h2 className="text-2xl font-bold mb-4" data-testid="cta-heading">
            Let's Connect!
          </h2>
          <p className="text-blue-100 mb-6" data-testid="cta-description">
            I'm always excited to discuss new opportunities and innovative projects.
            Feel free to reach out for collaborations or just a tech conversation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              className="bg-white text-secondary hover:bg-gray-100"
              data-testid="button-send-email"
              asChild
            >
              <a href="mailto:tanmay.chaudhari@email.com">
                <Mail className="mr-2 h-4 w-4" />
                Send Email
              </a>
            </Button>
            <Button
              variant="outline"
              className="bg-white/20 text-white border-white/30 hover:bg-white/30"
              data-testid="button-linkedin-profile"
              asChild
            >
              <a href="#" target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-4 w-4" />
                LinkedIn Profile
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
