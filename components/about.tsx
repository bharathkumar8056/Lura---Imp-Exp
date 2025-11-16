export default function About() {
  return (
    <section id="about" className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-secondary/20 to-accent/20 rounded-lg p-8 h-80 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🥚</div>
                <p className="text-lg font-semibold text-foreground">Premium Fresh Eggs</p>
                <p className="text-sm text-muted-foreground mt-2">100% Natural & Hygienic</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              About <span className="text-secondary">Lura</span>
            </h2>

            <p className="text-lg text-foreground/80 mb-6 leading-relaxed font-light">
              Lura Import Export Company is a trusted name in the international egg export market. With years of expertise and commitment to excellence, we provide premium quality eggs to buyers worldwide.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-secondary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Consistent Quality</h3>
                  <p className="text-sm text-foreground/70">Rigorous quality control standards</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-secondary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Reliable Logistics</h3>
                  <p className="text-sm text-foreground/70">On-time delivery guaranteed</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-secondary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Professional Service</h3>
                  <p className="text-sm text-foreground/70">Dedicated support & consultation</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/8870594749"
              target="_blank"
              rel="noopener noreferrer"
              className="premium-button inline-block"
            >
              Connect With Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
