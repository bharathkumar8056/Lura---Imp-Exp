import { Star } from 'lucide-react'

export default function TestimonialSection() {
  const testimonials = [
    {
      name: 'Ahmed Hassan',
      company: 'Middle East Trading LLC',
      content: 'Lura provided consistent quality eggs with reliable delivery. Their professional approach made business seamless.'
    },
    {
      name: 'Elena Rodriguez',
      company: 'European Import Co.',
      content: 'Excellent communication and flexible payment terms. We've been ordering from Lura for 2+ years now.'
    },
    {
      name: 'David Singh',
      company: 'Asia Pacific Foods',
      content: 'Premium quality, competitive pricing, and on-time delivery. Highly recommended for bulk egg imports.'
    }
  ]

  return (
    <section className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">What Our Clients Say</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg">Trusted by importers and traders worldwide</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 rounded-lg bg-background border border-border hover:shadow-lg transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-foreground/80 mb-6 leading-relaxed">"{testimonial.content}"</p>
              <div>
                <p className="font-bold text-primary">{testimonial.name}</p>
                <p className="text-sm text-foreground/60">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
