import Link from 'next/link'

export default function HomeProducts() {
  return (
    <section className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">Our Premium Product</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg">Grade A fresh eggs - the foundation of nutrition and health</p>
        </div>

        {/* Single Product Card */}
        <div className="max-w-2xl mx-auto">
          <div className="rounded-lg overflow-hidden border border-border hover:shadow-xl transition-all duration-300 bg-background/50 hover:bg-background">
            <div className="h-64 bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center p-8">
              <svg
                viewBox="0 0 200 250"
                className="w-40 h-48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Egg Shell - Right Half */}
                <ellipse cx="100" cy="130" rx="50" ry="80" fill="#f5e6d3" stroke="#c9985c" strokeWidth="2" />
                {/* Egg White */}
                <ellipse cx="100" cy="140" rx="42" ry="68" fill="#fffbf0" />
                {/* Yolk */}
                <circle cx="100" cy="130" r="30" fill="#ffd580" stroke="#d4a574" strokeWidth="1.5" />
                {/* Yolk Highlight */}
                <circle cx="95" cy="120" r="8" fill="#ffeb99" opacity="0.8" />
              </svg>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-primary mb-4">Premium Fresh Eggs</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Grade A fresh eggs, carefully selected and packaged for international export. Sourced from certified, hygiene-conscious farms. Each egg is guaranteed to be fresh, nutrient-rich, and meets international quality standards.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-lg bg-background border border-border">
                  <p className="text-sm text-foreground/70">Minimum Order</p>
                  <p className="text-lg font-bold text-primary">1000 Eggs</p>
                </div>
                <div className="p-4 rounded-lg bg-background border border-border">
                  <p className="text-sm text-foreground/70">Lead Time</p>
                  <p className="text-lg font-bold text-primary">20-25 Days</p>
                </div>
              </div>
              <Link href="/products" className="premium-button inline-block w-full text-center">
                View Full Details & Nutrients
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
