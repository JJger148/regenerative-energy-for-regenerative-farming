import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { TrendingUp, Euro, Calendar, MapPin } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: "German Mixed Farm - PP30 + RePG Integration",
      location: "Bavaria, Germany",
      farmType: "Mixed Agriculture (Crops + Livestock)",
      duration: "2023-2024",
      investment: "€60,000",
      annualSavings: "€31,075",
      paybackPeriod: "1.9 years",
      description: "Complete energy transformation using All-Power Labs PP30 gasifier combined with RePG thermoelectric modules.",
      results: [
        "84,000 kWh/year electricity generation",
        "180,000 kWh/year heat production", 
        "37.5 tonnes/year biochar production",
        "100% energy independence achieved"
      ],
      technologies: ["PP30 Gasifier", "RePG Modules", "Battery Storage"]
    },
    {
      title: "Dairy Farm Battery Storage Arbitrage",
      location: "Lower Saxony, Germany",
      farmType: "Dairy Operation",
      duration: "2023",
      investment: "€8,000",
      annualSavings: "€602",
      paybackPeriod: "13.3 years",
      description: "10kWh battery system for electricity price arbitrage using dynamic tariffs.",
      results: [
        "Daily arbitrage profit: €1.65",
        "90% round-trip efficiency",
        "Peak demand reduction: 25%",
        "Grid independence during outages"
      ],
      technologies: ["Lithium Battery", "Smart Inverter", "Dynamic Tariff"]
    },
    {
      title: "Greenhouse CHP System",
      location: "North Rhine-Westphalia, Germany",
      farmType: "Greenhouse Vegetables",
      duration: "2022-2023",
      investment: "€45,000",
      annualSavings: "€28,500",
      paybackPeriod: "1.6 years",
      description: "Combined heat and power system using wood gasification for year-round greenhouse operation.",
      results: [
        "50kW thermal output for heating",
        "15kW electrical output",
        "Extended growing season",
        "Premium crop yields increased 40%"
      ],
      technologies: ["Wood Gasifier", "Heat Exchangers", "Climate Control"]
    }
  ]

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Sample Projects</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Real Results from
              <span className="text-primary block">Real Farms</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              See how other farmers have transformed their operations with proven energy solutions. 
              These case studies show actual investments, savings, and payback periods.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="space-y-8">
            {projects.map((project, index) => (
              <Card key={index} className="border-border overflow-hidden">
                <div className="grid lg:grid-cols-3 gap-0">
                  {/* Project Info */}
                  <div className="lg:col-span-2 p-8">
                    <CardHeader className="p-0 mb-6">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <CardTitle className="text-xl text-foreground mb-2">
                            {project.title}
                          </CardTitle>
                          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {project.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {project.duration}
                            </div>
                          </div>
                        </div>
                        <Badge variant="secondary">{project.farmType}</Badge>
                      </div>
                    </CardHeader>

                    <CardContent className="p-0 space-y-6">
                      <p className="text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>

                      <div className="space-y-4">
                        <h4 className="font-semibold text-foreground">Key Results:</h4>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {project.results.map((result, resultIndex) => (
                            <div key={resultIndex} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-sm text-muted-foreground">{result}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-semibold text-foreground">Technologies Used:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIndex) => (
                            <Badge key={techIndex} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </div>

                  {/* Financial Metrics */}
                  <div className="bg-secondary/30 p-8 lg:border-l border-border">
                    <h4 className="font-semibold text-foreground mb-6">Financial Performance</h4>
                    
                    <div className="space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Initial Investment</span>
                          <span className="font-semibold text-foreground">{project.investment}</span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Annual Savings</span>
                          <span className="font-semibold text-primary">{project.annualSavings}</span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Payback Period</span>
                          <span className="font-semibold text-foreground">{project.paybackPeriod}</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-border">
                        <div className="flex items-center gap-2 text-sm">
                          <TrendingUp className="w-4 h-4 text-primary" />
                          <span className="text-muted-foreground">ROI:</span>
                          <span className="font-semibold text-primary">
                            {Math.round((parseFloat(project.annualSavings.replace(/[€,]/g, '')) / parseFloat(project.investment.replace(/[€,]/g, ''))) * 100)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Want Similar Results for Your Farm?
                </h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Every farm has unique opportunities for energy optimization. Let's analyze your specific 
                  situation and create a customized plan that delivers measurable results.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    Get Your Custom Analysis
                  </Button>
                  <Button variant="outline" size="lg">
                    Download Case Studies
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects

