import { Zap, Shield, Truck, Award } from 'lucide-react'

export default function HomeFeatures() {
  const features = [
    {
      icon: Zap,
      title: 'Premium Quality',
      description: 'Fresh, high-quality eggs sourced from certified farms'
    },
    {
      icon: Shield,
      title: 'Reliable Partner',
      description: 'Trusted by importers worldwide for consistent delivery'
    },
    {
      icon: Truck,
      title: 'Fast Shipping',
      description: '20-25 days guaranteed lead time with tracking'
    },
    {
      icon: Award,
      title: 'Expert Support',
      description: 'Dedicated team for all your export needs'
    }
  ]

  return (
    <section className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">Why Choose Lura?</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg">Leading egg exporter with proven expertise, quality assurance, and customer satisfaction</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="p-6 rounded-lg border border-border hover:border-secondary hover:shadow-lg transition-all duration-300 bg-background/50 hover:bg-background"
              >
                <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">{feature.title}</h3>
                <p className="text-foreground/70 text-sm">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
