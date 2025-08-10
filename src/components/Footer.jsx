import { Zap, Mail, Phone, MapPin, ExternalLink } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const partners = [
    { name: "All-Power Labs", url: "https://www.allpowerlabs.com" },
    { name: "Duecktech.com", url: "https://duecktech.com" },
    { name: "RePG", url: "https://repg.com.tr/en" }
  ]

  const services = [
    "Energy System Design",
    "ROI Analysis & Planning",
    "Installation Support",
    "System Optimization",
    "Maintenance & Monitoring"
  ]

  return (
    <footer className="bg-secondary/30 border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">EnergyTech Solutions</h3>
                  <p className="text-sm text-muted-foreground">Regenerative Agriculture Energy</p>
                </div>
              </div>
              
              <p className="text-muted-foreground leading-relaxed max-w-md">
                Transforming agricultural operations through innovative energy solutions. 
                Specializing in biomass gasification, energy storage, and renewable systems 
                for sustainable farming.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">info@energytech-solutions.de</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">+49 (0) 123 456 7890</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">Serving farms across Germany</span>
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="space-y-6">
              <h4 className="font-semibold text-foreground">Services</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <a href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technology Partners */}
            <div className="space-y-6">
              <h4 className="font-semibold text-foreground">Technology Partners</h4>
              <ul className="space-y-3">
                {partners.map((partner, index) => (
                  <li key={index}>
                    <a 
                      href={partner.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                    >
                      {partner.name}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-border">
                <h5 className="font-medium text-foreground mb-3 text-sm">Quick Links</h5>
                <ul className="space-y-2">
                  <li>
                    <a href="#calculators" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      ROI Calculators
                    </a>
                  </li>
                  <li>
                    <a href="#projects" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      Case Studies
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      Free Consultation
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-sm text-muted-foreground">
                © {currentYear} EnergyTech Solutions. All rights reserved.
              </div>
              
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-primary transition-colors">Imprint</a>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-xs text-muted-foreground">
                Professional electrical engineering consultancy for regenerative agriculture energy systems. 
                Licensed and insured in Germany.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

