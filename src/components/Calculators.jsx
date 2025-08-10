import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Calculator, TrendingUp, Battery, Zap, Euro } from 'lucide-react'

const Calculators = () => {
  // Battery Storage Calculator State
  const [batteryInputs, setBatteryInputs] = useState({
    capacity: 10,
    cost: 8000,
    lowPrice: 0.15,
    highPrice: 0.35,
    efficiency: 90
  })

  // Gasifier Calculator State
  const [gasifierInputs, setGasifierInputs] = useState({
    power: 25,
    hours: 10,
    days: 300,
    cost: 40000,
    electricityPrice: 0.25,
    heatPrice: 0.12,
    biocharPrice: 250
  })

  // Battery Calculator Logic
  const calculateBattery = () => {
    const dailyProfit = (batteryInputs.capacity * (batteryInputs.efficiency / 100) * batteryInputs.highPrice) - 
                       (batteryInputs.capacity * batteryInputs.lowPrice)
    const annualProfit = dailyProfit * 365
    const paybackYears = batteryInputs.cost / annualProfit
    const roi = (annualProfit / batteryInputs.cost) * 100

    return {
      dailyProfit: dailyProfit.toFixed(2),
      annualProfit: annualProfit.toFixed(0),
      paybackYears: paybackYears.toFixed(1),
      roi: roi.toFixed(1)
    }
  }

  // Gasifier Calculator Logic
  const calculateGasifier = () => {
    const annualElectricity = gasifierInputs.power * gasifierInputs.hours * gasifierInputs.days
    const electricitySavings = annualElectricity * gasifierInputs.electricityPrice
    
    const thermalOutput = gasifierInputs.power * 2.4 // Typical thermal to electrical ratio
    const annualHeat = thermalOutput * gasifierInputs.hours * gasifierInputs.days
    const heatSavings = annualHeat * gasifierInputs.heatPrice
    
    const biocharProduction = (gasifierInputs.hours * gasifierInputs.days * 12.5) / 1000 // tonnes
    const biocharValue = biocharProduction * gasifierInputs.biocharPrice
    
    const totalAnnualValue = electricitySavings + heatSavings + biocharValue
    const paybackYears = gasifierInputs.cost / totalAnnualValue
    const roi = (totalAnnualValue / gasifierInputs.cost) * 100

    return {
      annualElectricity: annualElectricity.toFixed(0),
      electricitySavings: electricitySavings.toFixed(0),
      annualHeat: annualHeat.toFixed(0),
      heatSavings: heatSavings.toFixed(0),
      biocharProduction: biocharProduction.toFixed(1),
      biocharValue: biocharValue.toFixed(0),
      totalAnnualValue: totalAnnualValue.toFixed(0),
      paybackYears: paybackYears.toFixed(1),
      roi: roi.toFixed(1)
    }
  }

  const batteryResults = calculateBattery()
  const gasifierResults = calculateGasifier()

  return (
    <section id="calculators" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Interactive Calculators</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Calculate Your
              <span className="text-primary block">Energy Investment Returns</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Use these interactive calculators to estimate the financial performance of different 
              energy solutions for your specific farm operation.
            </p>
          </div>

          {/* Calculator Tabs */}
          <Tabs defaultValue="battery" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="battery" className="flex items-center gap-2">
                <Battery className="w-4 h-4" />
                Battery Storage ROI
              </TabsTrigger>
              <TabsTrigger value="gasifier" className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Gasifier Profitability
              </TabsTrigger>
            </TabsList>

            {/* Battery Storage Calculator */}
            <TabsContent value="battery">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Input Panel */}
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calculator className="w-5 h-5 text-primary" />
                      Battery Storage Parameters
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="capacity">Battery Capacity (kWh)</Label>
                      <Input
                        id="capacity"
                        type="number"
                        value={batteryInputs.capacity}
                        onChange={(e) => setBatteryInputs({...batteryInputs, capacity: parseFloat(e.target.value) || 0})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="cost">System Cost (€)</Label>
                      <Input
                        id="cost"
                        type="number"
                        value={batteryInputs.cost}
                        onChange={(e) => setBatteryInputs({...batteryInputs, cost: parseFloat(e.target.value) || 0})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="lowPrice">Low Price (€/kWh)</Label>
                      <Input
                        id="lowPrice"
                        type="number"
                        step="0.01"
                        value={batteryInputs.lowPrice}
                        onChange={(e) => setBatteryInputs({...batteryInputs, lowPrice: parseFloat(e.target.value) || 0})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="highPrice">High Price (€/kWh)</Label>
                      <Input
                        id="highPrice"
                        type="number"
                        step="0.01"
                        value={batteryInputs.highPrice}
                        onChange={(e) => setBatteryInputs({...batteryInputs, highPrice: parseFloat(e.target.value) || 0})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="efficiency">Round-trip Efficiency (%)</Label>
                      <Input
                        id="efficiency"
                        type="number"
                        value={batteryInputs.efficiency}
                        onChange={(e) => setBatteryInputs({...batteryInputs, efficiency: parseFloat(e.target.value) || 0})}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Results Panel */}
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      Financial Results
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-secondary/30 rounded-lg">
                        <div className="text-2xl font-bold text-primary">€{batteryResults.dailyProfit}</div>
                        <div className="text-sm text-muted-foreground">Daily Profit</div>
                      </div>
                      <div className="text-center p-4 bg-secondary/30 rounded-lg">
                        <div className="text-2xl font-bold text-primary">€{batteryResults.annualProfit}</div>
                        <div className="text-sm text-muted-foreground">Annual Profit</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-accent/20 rounded-lg">
                        <div className="text-2xl font-bold text-foreground">{batteryResults.paybackYears} years</div>
                        <div className="text-sm text-muted-foreground">Payback Period</div>
                      </div>
                      <div className="text-center p-4 bg-accent/20 rounded-lg">
                        <div className="text-2xl font-bold text-foreground">{batteryResults.roi}%</div>
                        <div className="text-sm text-muted-foreground">Annual ROI</div>
                      </div>
                    </div>

                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        <strong>Note:</strong> This calculation assumes daily arbitrage trading. 
                        Actual results depend on price volatility and market conditions.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Gasifier Calculator */}
            <TabsContent value="gasifier">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Input Panel */}
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calculator className="w-5 h-5 text-primary" />
                      Gasifier System Parameters
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="power">Power Output (kW)</Label>
                      <Input
                        id="power"
                        type="number"
                        value={gasifierInputs.power}
                        onChange={(e) => setGasifierInputs({...gasifierInputs, power: parseFloat(e.target.value) || 0})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="hours">Operating Hours/Day</Label>
                      <Input
                        id="hours"
                        type="number"
                        value={gasifierInputs.hours}
                        onChange={(e) => setGasifierInputs({...gasifierInputs, hours: parseFloat(e.target.value) || 0})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="days">Operating Days/Year</Label>
                      <Input
                        id="days"
                        type="number"
                        value={gasifierInputs.days}
                        onChange={(e) => setGasifierInputs({...gasifierInputs, days: parseFloat(e.target.value) || 0})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="systemCost">System Cost (€)</Label>
                      <Input
                        id="systemCost"
                        type="number"
                        value={gasifierInputs.cost}
                        onChange={(e) => setGasifierInputs({...gasifierInputs, cost: parseFloat(e.target.value) || 0})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="electricityPrice">Electricity Price (€/kWh)</Label>
                      <Input
                        id="electricityPrice"
                        type="number"
                        step="0.01"
                        value={gasifierInputs.electricityPrice}
                        onChange={(e) => setGasifierInputs({...gasifierInputs, electricityPrice: parseFloat(e.target.value) || 0})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="heatPrice">Heat Price (€/kWh)</Label>
                      <Input
                        id="heatPrice"
                        type="number"
                        step="0.01"
                        value={gasifierInputs.heatPrice}
                        onChange={(e) => setGasifierInputs({...gasifierInputs, heatPrice: parseFloat(e.target.value) || 0})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="biocharPrice">Biochar Value (€/tonne)</Label>
                      <Input
                        id="biocharPrice"
                        type="number"
                        value={gasifierInputs.biocharPrice}
                        onChange={(e) => setGasifierInputs({...gasifierInputs, biocharPrice: parseFloat(e.target.value) || 0})}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Results Panel */}
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      Annual Value Generation
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-secondary/30 rounded-lg">
                        <span className="text-sm text-muted-foreground">Electricity ({gasifierResults.annualElectricity} kWh)</span>
                        <span className="font-semibold text-primary">€{gasifierResults.electricitySavings}</span>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-secondary/30 rounded-lg">
                        <span className="text-sm text-muted-foreground">Heat ({gasifierResults.annualHeat} kWh)</span>
                        <span className="font-semibold text-primary">€{gasifierResults.heatSavings}</span>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-secondary/30 rounded-lg">
                        <span className="text-sm text-muted-foreground">Biochar ({gasifierResults.biocharProduction} tonnes)</span>
                        <span className="font-semibold text-primary">€{gasifierResults.biocharValue}</span>
                      </div>
                    </div>

                    <div className="border-t border-border pt-4">
                      <div className="text-center p-4 bg-primary/10 rounded-lg mb-4">
                        <div className="text-3xl font-bold text-primary">€{gasifierResults.totalAnnualValue}</div>
                        <div className="text-sm text-muted-foreground">Total Annual Value</div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-accent/20 rounded-lg">
                          <div className="text-xl font-bold text-foreground">{gasifierResults.paybackYears} years</div>
                          <div className="text-xs text-muted-foreground">Payback Period</div>
                        </div>
                        <div className="text-center p-3 bg-accent/20 rounded-lg">
                          <div className="text-xl font-bold text-foreground">{gasifierResults.roi}%</div>
                          <div className="text-xs text-muted-foreground">Annual ROI</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Ready for a Detailed Analysis?
                </h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  These calculators provide estimates based on typical conditions. For a comprehensive 
                  analysis tailored to your specific farm, let's schedule a consultation.
                </p>
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Get Professional Assessment
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Calculators

