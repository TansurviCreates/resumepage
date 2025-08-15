import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Download, Menu, X } from "lucide-react";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "skills", "experience", "education", "certificates"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMenuOpen(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const navLinks = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "certificates", label: "Certificates" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-md border-b border-blue-100/50 dark:border-blue-800/50 z-50 no-print animate-slide-down" data-testid="navigation">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-xl font-semibold text-primary animate-fade-in-left hover-lift" data-testid="nav-logo">
            Tanmay Chaudhari
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6 animate-fade-in-up delay-200">
            {navLinks.map(({ id, label }, index) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`text-gray-600 hover:text-secondary transition-all hover-lift animate-fade-in-up delay-${300 + index * 100} ${
                  activeSection === id ? "text-secondary font-medium" : ""
                }`}
                data-testid={`nav-link-${id}`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Desktop Download Button */}
          <Button
            onClick={handlePrint}
            className="hidden md:flex bg-gradient-to-r from-slate-600 to-blue-600 text-white hover:from-slate-700 hover:to-blue-700 border-0 hover-lift animate-fade-in-right delay-400"
            data-testid="button-download-pdf"
          >
            <Download className="mr-2 h-4 w-4 animate-float" />
            Download PDF
          </Button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200 animate-fade-in-up" data-testid="mobile-navigation">
            <div className="flex flex-col space-y-3 mt-4">
              {navLinks.map(({ id, label }, index) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`text-left text-gray-600 hover:text-secondary transition-all hover-lift animate-fade-in-up delay-${100 + index * 100} ${
                    activeSection === id ? "text-secondary font-medium" : ""
                  }`}
                  data-testid={`mobile-nav-link-${id}`}
                >
                  {label}
                </button>
              ))}
              <Button
                onClick={handlePrint}
                className="w-full bg-gradient-to-r from-slate-600 to-blue-600 text-white hover:from-slate-700 hover:to-blue-700 border-0 mt-4 hover-lift animate-scale-in delay-400"
                data-testid="button-mobile-download-pdf"
              >
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
