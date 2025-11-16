import { CheckCircle2 } from 'lucide-react'

export default function HomeBusinessDetails() {
  const details = [
    {
      title: 'Minimum Order Quantity',
      value: '1000 Eggs',
      description: 'Bulk quantities for wholesale buyers'
    },
    {
      title: 'Lead Time',
      value: '20-25 Days',
      description: 'Guaranteed delivery within timeframe'
    },
    {
      title: 'Payment Options',
      value: '3 Flexible Methods',
      items: ['Advance Payment', 'Part Advance', 'Letter of Credit (LC)']
    },
    {
      title: 'Shipping Support',
      value: 'Full Service',
      description: 'We handle logistics and documentation'
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-primary/5 to-primary/2">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">Business Details</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg">Everything you need to know about our export services</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {details.map((detail, index) => (
            <div
              key={index}
              className="p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start gap-3 mb-3">
                <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                <h3 className="text-sm font-semibold text-secondary uppercase tracking-wider">{detail.title}</h3>
              </div>
              <p className="text-2xl font-bold text-primary mb-3">{detail.value}</p>
              {detail.items ? (
                <ul className="space-y-2">
                  {detail.items.map((item, i) => (
                    <li key={i} className="text-sm text-foreground/70 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-foreground/70 text-sm">{detail.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
