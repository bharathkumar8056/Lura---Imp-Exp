import { Award, Users, Zap, Shield } from 'lucide-react'

export default function WhyChooseUs() {
  const features = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Fresh, hygienic eggs with strict quality control measures',
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description: 'Dedicated support team for all your requirements',
    },
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Quick turnaround with reliable 20-25 day lead time',
    },
    {
      icon: Shield,
      title: 'Trustworthy',
      description: 'Years of experience in international egg trade',
    },
  ]

  return (
    <section className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Why Choose <span className="text-secondary">Lura</span>?
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            We deliver excellence in every aspect of our business
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group bg-background rounded-lg p-8 border border-border hover:border-secondary hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 bg-secondary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors">
                  <Icon className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
