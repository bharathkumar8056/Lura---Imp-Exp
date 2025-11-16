import { ArrowRight } from 'lucide-react'

export default function ProcessSection() {
  const steps = [
    {
      number: '01',
      title: 'Inquiry',
      description: 'Send us your bulk egg requirements and specifications'
    },
    {
      number: '02',
      title: 'Quote',
      description: 'Receive competitive pricing and flexible payment terms'
    },
    {
      number: '03',
      title: 'Agreement',
      description: 'Confirm order details and payment arrangement'
    },
    {
      number: '04',
      title: 'Shipment',
      description: 'Eggs packaged and shipped within 20-25 days'
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">Simple Process</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg">Four easy steps to get your premium eggs</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 md:gap-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="p-6 rounded-lg bg-card border border-border h-full">
                <div className="text-4xl font-bold text-secondary/30 mb-4">{step.number}</div>
                <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <ArrowRight className="hidden md:block absolute -right-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-secondary/40" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
