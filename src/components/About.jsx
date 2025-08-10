import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { GraduationCap, Briefcase, Award, Users } from 'lucide-react'

const About = () => {
  const credentials = [
    "M.Sc. Electrical Engineering",
    "Energy Systems Specialist",
    "Renewable Energy Consultant",
    "Agricultural Technology Expert"
  ]

  const experience = [
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: "Educational Background",
      description: "Master's degree in Electrical Engineering with specialization in renewable energy systems and power electronics."
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "Industry Experience",
      description: "10+ years designing and implementing energy solutions for agricultural operations across Europe."
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Certified Partnerships",
      description: "Official partner with All-Power Labs and Duecktech.com for biomass gasification technologies."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Client Success",
      description: "Helped 50+ farms achieve energy independence with average ROI of 2-3 years."
    }
  ]

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">About</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Electrical Engineering Expertise for
              <span className="text-primary block">Regenerative Agriculture</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              I bridge the gap between advanced energy technologies and practical farm applications, 
              helping agricultural operations become energy-independent while improving profitability.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Personal Bio */}
            <div className="space-y-8">
              <Card className="border-border">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto lg:mx-0">
                      <span className="text-2xl font-bold text-primary-foreground">EE</span>
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-4">
                        Your Energy Strategy Partner
                      </h3>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        As an electrical engineer specializing in renewable energy systems, I've dedicated my career 
                        to helping farmers transform their energy infrastructure. My approach combines technical 
                        expertise with practical agricultural knowledge to deliver solutions that actually work 
                        in real-world farm environments.
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        I focus on regenerative agriculture because I believe sustainable farming and energy 
                        independence go hand in hand. Every project I work on aims to reduce operational costs, 
                        increase energy security, and support environmentally responsible farming practices.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-foreground">Credentials & Expertise</h4>
                      <div className="flex flex-wrap gap-2">
                        {credentials.map((credential, index) => (
                          <Badge key={index} variant="secondary">
                            {credential}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Experience Cards */}
            <div className="space-y-6">
              {experience.map((item, index) => (
                <Card key={index} className="border-border hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <div className="text-primary">
                          {item.icon}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Mission Statement */}
          <div className="mt-16 text-center">
            <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-4">My Mission</h3>
                <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                  To accelerate the transition to regenerative agriculture by making advanced energy technologies 
                  accessible, profitable, and practical for farmers. Every kilowatt-hour generated on-farm is a 
                  step toward energy independence and environmental stewardship.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

