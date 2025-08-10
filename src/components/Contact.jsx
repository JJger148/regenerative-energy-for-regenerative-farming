import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Mail, Phone, MapPin, Calendar, MessageSquare, FileText } from 'lucide-react'

const Contact = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  })

  const [assessmentForm, setAssessmentForm] = useState({
    name: '',
    email: '',
    farmType: '',
    farmSize: '',
    currentEnergyCost: '',
    energyGoals: [],
    biomassAvailable: false,
    hasRenewables: false,
    timeframe: ''
  })

  const handleContactSubmit = (e) => {
    e.preventDefault()
    // Handle contact form submission
    console.log('Contact form submitted:', contactForm)
    alert('Thank you for your message! I will get back to you within 24 hours.')
  }

  const handleAssessmentSubmit = (e) => {
    e.preventDefault()
    // Handle assessment form submission
    console.log('Assessment form submitted:', assessmentForm)
    alert('Thank you for your assessment request! I will prepare a customized analysis and contact you soon.')
  }

  const handleEnergyGoalChange = (goal, checked) => {
    if (checked) {
      setAssessmentForm({
        ...assessmentForm,
        energyGoals: [...assessmentForm.energyGoals, goal]
      })
    } else {
      setAssessmentForm({
        ...assessmentForm,
        energyGoals: assessmentForm.energyGoals.filter(g => g !== goal)
      })
    }
  }

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Get In Touch</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Start Your Energy
              <span className="text-primary block">Transformation Today</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to reduce energy costs and increase farm profitability? Let's discuss your specific 
              needs and create a customized energy strategy for your operation.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* Contact Information */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-primary" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <div className="font-medium text-foreground">Email</div>
                      <div className="text-sm text-muted-foreground">info@energytech-solutions.de</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <div className="font-medium text-foreground">Phone</div>
                      <div className="text-sm text-muted-foreground">+49 (0) 123 456 7890</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <div className="font-medium text-foreground">Location</div>
                      <div className="text-sm text-muted-foreground">Serving farms across Germany</div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border">
                  <h4 className="font-semibold text-foreground mb-4">Response Time</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div>• Email inquiries: Within 24 hours</div>
                    <div>• Phone consultations: Same day</div>
                    <div>• Site visits: Within 1 week</div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border">
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Calendar Appointment
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Contact Forms */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="contact" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="contact" className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Quick Contact
                  </TabsTrigger>
                  <TabsTrigger value="assessment" className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Energy Assessment
                  </TabsTrigger>
                </TabsList>

                {/* Quick Contact Form */}
                <TabsContent value="contact">
                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle>Send a Message</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleContactSubmit} className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Name *</Label>
                            <Input
                              id="name"
                              required
                              value={contactForm.name}
                              onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">Email *</Label>
                            <Input
                              id="email"
                              type="email"
                              required
                              value={contactForm.email}
                              onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                            />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone</Label>
                            <Input
                              id="phone"
                              value={contactForm.phone}
                              onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="company">Farm/Company</Label>
                            <Input
                              id="company"
                              value={contactForm.company}
                              onChange={(e) => setContactForm({...contactForm, company: e.target.value})}
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message">Message *</Label>
                          <Textarea
                            id="message"
                            required
                            rows={5}
                            placeholder="Tell me about your farm and energy goals..."
                            value={contactForm.message}
                            onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                          />
                        </div>

                        <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                          Send Message
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Energy Assessment Form */}
                <TabsContent value="assessment">
                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle>Request Energy Assessment</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleAssessmentSubmit} className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="assessmentName">Name *</Label>
                            <Input
                              id="assessmentName"
                              required
                              value={assessmentForm.name}
                              onChange={(e) => setAssessmentForm({...assessmentForm, name: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="assessmentEmail">Email *</Label>
                            <Input
                              id="assessmentEmail"
                              type="email"
                              required
                              value={assessmentForm.email}
                              onChange={(e) => setAssessmentForm({...assessmentForm, email: e.target.value})}
                            />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="farmType">Farm Type *</Label>
                            <Select value={assessmentForm.farmType} onValueChange={(value) => setAssessmentForm({...assessmentForm, farmType: value})}>
                              <SelectTrigger>
                                <SelectValue placeholder="Select farm type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="dairy">Dairy</SelectItem>
                                <SelectItem value="crops">Crop Production</SelectItem>
                                <SelectItem value="mixed">Mixed Agriculture</SelectItem>
                                <SelectItem value="livestock">Livestock</SelectItem>
                                <SelectItem value="greenhouse">Greenhouse</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="farmSize">Farm Size (hectares)</Label>
                            <Input
                              id="farmSize"
                              value={assessmentForm.farmSize}
                              onChange={(e) => setAssessmentForm({...assessmentForm, farmSize: e.target.value})}
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="currentEnergyCost">Current Annual Energy Cost (€)</Label>
                          <Input
                            id="currentEnergyCost"
                            placeholder="e.g., 15000"
                            value={assessmentForm.currentEnergyCost}
                            onChange={(e) => setAssessmentForm({...assessmentForm, currentEnergyCost: e.target.value})}
                          />
                        </div>

                        <div className="space-y-4">
                          <Label>Energy Goals (select all that apply)</Label>
                          <div className="grid sm:grid-cols-2 gap-3">
                            {[
                              'Reduce energy costs',
                              'Achieve energy independence',
                              'Use farm waste productively',
                              'Add revenue streams',
                              'Improve sustainability',
                              'Backup power security'
                            ].map((goal) => (
                              <div key={goal} className="flex items-center space-x-2">
                                <Checkbox
                                  id={goal}
                                  checked={assessmentForm.energyGoals.includes(goal)}
                                  onCheckedChange={(checked) => handleEnergyGoalChange(goal, checked)}
                                />
                                <Label htmlFor={goal} className="text-sm">{goal}</Label>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="biomassAvailable"
                              checked={assessmentForm.biomassAvailable}
                              onCheckedChange={(checked) => setAssessmentForm({...assessmentForm, biomassAvailable: checked})}
                            />
                            <Label htmlFor="biomassAvailable" className="text-sm">Biomass/wood waste available</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="hasRenewables"
                              checked={assessmentForm.hasRenewables}
                              onCheckedChange={(checked) => setAssessmentForm({...assessmentForm, hasRenewables: checked})}
                            />
                            <Label htmlFor="hasRenewables" className="text-sm">Existing solar/wind systems</Label>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="timeframe">Implementation Timeframe</Label>
                          <Select value={assessmentForm.timeframe} onValueChange={(value) => setAssessmentForm({...assessmentForm, timeframe: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select timeframe" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="immediate">Immediate (0-3 months)</SelectItem>
                              <SelectItem value="short">Short-term (3-6 months)</SelectItem>
                              <SelectItem value="medium">Medium-term (6-12 months)</SelectItem>
                              <SelectItem value="long">Long-term (1+ years)</SelectItem>
                              <SelectItem value="planning">Just planning/researching</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                          Request Assessment
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Additional Information */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-4">What to Expect</h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div>• Initial consultation to understand your needs</div>
                  <div>• Site assessment and energy audit</div>
                  <div>• Custom solution design and ROI analysis</div>
                  <div>• Implementation planning and support</div>
                  <div>• Ongoing monitoring and optimization</div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-accent/5 to-primary/5 border-accent/20">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-4">Free Consultation Includes</h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div>• Energy consumption analysis</div>
                  <div>• Technology recommendations</div>
                  <div>• Preliminary ROI calculations</div>
                  <div>• Implementation roadmap</div>
                  <div>• Financing options discussion</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

