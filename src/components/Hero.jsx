import { Button } from '@/components/ui/button'
import { ArrowRight, Leaf, Zap, TrendingUp } from 'lucide-react'

const Hero = () => {
  return (
    <section id="home" className="pt-24 pb-16 bg-gradient-to-br from-background to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 bg-accent/50 px-4 py-2 rounded-full">
                  <Leaf className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-primary">Regenerative Agriculture Energy Solutions</span>
                </div>
                
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                  Transform Your Farm's
                  <span className="text-primary block">Energy Ecosystem</span>
                </h1>
                
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Electrical engineering expertise meets sustainable agriculture. I help farmers implement 
                  profitable energy solutions using biomass gasifiers, battery storage, and renewable systems 
                  that reduce costs and increase independence.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Schedule Free Consultation
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button variant="outline" size="lg">
                  View Sample Projects
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">€31K+</div>
                  <div className="text-sm text-muted-foreground">Annual Savings</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">2 Years</div>
                  <div className="text-sm text-muted-foreground">Avg. Payback</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Energy Independence</div>
                </div>
              </div>
            </div>

            {/* Right Column - Visual */}
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-6">
                  {/* Energy Icons */}
                  <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
                    <Zap className="w-8 h-8 text-primary mb-4" />
                    <h3 className="font-semibold text-foreground mb-2">Biomass Gasifiers</h3>
                    <p className="text-sm text-muted-foreground">Convert farm waste to electricity</p>
                  </div>
                  
                  <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
                    <TrendingUp className="w-8 h-8 text-primary mb-4" />
                    <h3 className="font-semibold text-foreground mb-2">ROI Analysis</h3>
                    <p className="text-sm text-muted-foreground">Detailed financial projections</p>
                  </div>
                  
                  <div className="bg-card rounded-xl p-6 shadow-sm border border-border col-span-2">
                    <Leaf className="w-8 h-8 text-primary mb-4" />
                    <h3 className="font-semibold text-foreground mb-2">Sustainable Solutions</h3>
                    <p className="text-sm text-muted-foreground">
                      Combining All-Power Labs gasifiers, RePG thermoelectric modules, 
                      and smart energy storage for maximum efficiency
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-accent/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

