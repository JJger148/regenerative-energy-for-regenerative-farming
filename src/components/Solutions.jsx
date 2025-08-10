import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExternalLink, Zap, Battery, Thermometer, Sprout, Factory, Sun } from 'lucide-react'

const Solutions = () => {
  const solutions = [
    {
      icon: <Factory className="w-8 h-8" />,
      title: "All-Power Labs PP30 Gasifier",
      partner: "All-Power Labs",
      description: "25kW biomass gasifier that converts agricultural waste into electricity and valuable biochar.",
      benefits: [
        "25kW continuous power output",
        "Uses farm waste as fuel",
        "Produces valuable biochar",
        "~€31K annual value generation"
      ],
      link: "https://www.allpowerlabs.com/product-overview/powerpallet"
    },
    {
      icon: <Thermometer className="w-8 h-8" />,
      title: "RePG Thermoelectric Modules",
      partner: "RePG",
      description: "Harvest waste heat from gasifiers and convert it to additional electricity using thermoelectric technology.",
      benefits: [
        "5-7% additional electricity from waste heat",
        "No moving parts",
        "Extends overall system efficiency",
        "Perfect complement to gasifiers"
      ],
      link: "https://repg.com.tr/en/enerji-uygulamalari"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Wood Gas Generators",
      partner: "Duecktech.com",
      description: "Reliable wood gasification systems for consistent power generation from biomass resources.",
      benefits: [
        "Proven gasification technology",
        "Multiple power output options",
        "Low maintenance requirements",
        "Excellent fuel flexibility"
      ],
      link: "https://duecktech.com"
    },
    {
      icon: <Battery className="w-8 h-8" />,
      title: "Smart Energy Storage",
      partner: "Custom Integration",
      description: "Battery systems optimized for agricultural operations with dynamic pricing arbitrage capabilities.",
      benefits: [
        "Peak shaving and load balancing",
        "Grid arbitrage opportunities",
        "Backup power security",
        "Solar integration ready"
      ],
      link: null
    },
    {
      icon: <Sprout className="w-8 h-8" />,
      title: "Greenhouse Energy Systems",
      partner: "Custom Design",
      description: "Integrated heating and power solutions specifically designed for greenhouse operations.",
      benefits: [
        "Combined heat and power (CHP)",
        "Year-round growing capability",
        "Waste heat utilization",
        "Climate control optimization"
      ],
      link: null
    },
    {
      icon: <Sun className="w-8 h-8" />,
      title: "Solar + Storage Integration",
      partner: "System Integration",
      description: "Hybrid systems combining solar PV, battery storage, and biomass gasification for maximum energy independence.",
      benefits: [
        "24/7 renewable energy",
        "Weather-independent power",
        "Maximum self-consumption",
        "Grid export opportunities"
      ],
      link: null
    }
  ]

  return (
    <section id="solutions" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Energy Solutions</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Proven Technologies for
              <span className="text-primary block">Agricultural Energy Independence</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              I partner with leading technology providers to deliver comprehensive energy solutions 
              that transform agricultural operations into profitable, sustainable enterprises.
            </p>
          </div>

          {/* Solutions Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="pb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <div className="text-primary">
                      {solution.icon}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-xl text-foreground">{solution.title}</CardTitle>
                    <Badge variant="secondary" className="text-xs">
                      {solution.partner}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {solution.description}
                  </p>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground text-sm">Key Benefits:</h4>
                    <ul className="space-y-2">
                      {solution.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="text-sm text-muted-foreground flex items-start">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {solution.link && (
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <a href={solution.link} target="_blank" rel="noopener noreferrer">
                        Learn More
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Ready to Transform Your Farm's Energy System?
                </h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Let's discuss which combination of technologies will deliver the best ROI for your specific operation. 
                  Every farm is unique, and your energy solution should be too.
                </p>
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Schedule Energy Assessment
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Solutions

