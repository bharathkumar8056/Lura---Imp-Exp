export default function BulkEggsSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-background to-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4 text-balance">
            Premium Bulk Egg Supply
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
            High-quality, fresh eggs in bulk quantities perfect for your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image 1 */}
          <div className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <img
              src="/bulk-eggs-farm-fresh-production.jpg"
              alt="Bulk fresh eggs production"
              className="w-full h-64 sm:h-80 md:h-96 object-cover hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end">
              <div className="p-6 text-white">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">Farm Fresh Production</h3>
                <p className="text-sm sm:text-base text-white/90">Direct from our certified farms with strict quality control</p>
              </div>
            </div>
          </div>

          {/* Image 2 */}
          <div className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <img
              src="/eggs-packaging-logistics-export-shipment.jpg"
              alt="Eggs packaging and logistics"
              className="w-full h-64 sm:h-80 md:h-96 object-cover hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end">
              <div className="p-6 text-white">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">Secure Packaging & Logistics</h3>
                <p className="text-sm sm:text-base text-white/90">Professional packaging ensuring eggs arrive fresh and intact</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-card p-6 rounded-xl border border-border text-center">
            <p className="text-2xl sm:text-3xl font-bold text-secondary mb-2">50K+</p>
            <p className="text-xs sm:text-sm text-foreground/70">Daily Production</p>
          </div>
          <div className="bg-card p-6 rounded-xl border border-border text-center">
            <p className="text-2xl sm:text-3xl font-bold text-secondary mb-2">100%</p>
            <p className="text-xs sm:text-sm text-foreground/70">Quality Assured</p>
          </div>
          <div className="bg-card p-6 rounded-xl border border-border text-center">
            <p className="text-2xl sm:text-3xl font-bold text-secondary mb-2">20+</p>
            <p className="text-xs sm:text-sm text-foreground/70">Countries Export</p>
          </div>
          <div className="bg-card p-6 rounded-xl border border-border text-center">
            <p className="text-2xl sm:text-3xl font-bold text-secondary mb-2">24/7</p>
            <p className="text-xs sm:text-sm text-foreground/70">Customer Support</p>
          </div>
        </div>
      </div>
    </section>
  )
}
