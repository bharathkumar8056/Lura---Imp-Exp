import { Package, TrendingUp, Truck, CreditCard } from 'lucide-react'

export default function BusinessDetails() {
  return (
    <section id="products" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Business <span className="text-secondary">Details</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Everything you need to know about our export operations and terms
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Minimum Order Quantity */}
          <div className="bg-card rounded-lg p-8 border border-border hover:border-secondary transition-colors">
            <Package className="w-12 h-12 text-secondary mb-4" />
            <h3 className="text-2xl font-bold text-primary mb-3">Minimum Order</h3>
            <p className="text-5xl font-bold text-secondary mb-2">1000</p>
            <p className="text-foreground/70">Eggs per order</p>
          </div>

          {/* Lead Time */}
          <div className="bg-card rounded-lg p-8 border border-border hover:border-secondary transition-colors">
            <TrendingUp className="w-12 h-12 text-secondary mb-4" />
            <h3 className="text-2xl font-bold text-primary mb-3">Lead Time</h3>
            <p className="text-5xl font-bold text-secondary mb-2">20-25</p>
            <p className="text-foreground/70">Days from order to shipment</p>
          </div>

          {/* Shipping & Logistics */}
          <div className="bg-card rounded-lg p-8 border border-border hover:border-secondary transition-colors">
            <Truck className="w-12 h-12 text-secondary mb-4" />
            <h3 className="text-2xl font-bold text-primary mb-3">Shipping</h3>
            <p className="text-foreground/70 mb-4">
              We handle complete logistics and ensure fresh delivery to your destination.
            </p>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>✓ Temperature controlled transport</li>
              <li>✓ Proper packaging & handling</li>
              <li>✓ International shipping available</li>
            </ul>
          </div>

          {/* Payment Options */}
          <div className="bg-card rounded-lg p-8 border border-border hover:border-secondary transition-colors">
            <CreditCard className="w-12 h-12 text-secondary mb-4" />
            <h3 className="text-2xl font-bold text-primary mb-3">Payment Options</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-secondary rounded-full" />
                <span className="text-foreground/80">Advance Payment</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-secondary rounded-full" />
                <span className="text-foreground/80">Part Advance (50/50)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-secondary rounded-full" />
                <span className="text-foreground/80">Letter of Credit (LC)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Company Address */}
        <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-8 md:p-12 text-primary-foreground">
          <h3 className="text-2xl font-bold mb-6">Company Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold mb-2 text-secondary">Location</h4>
              <p className="text-primary-foreground/90">
                11 Main Road North
                <br />
                Salaiputhur, Kalakad
                <br />
                Tamil Nadu 627107, India
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-secondary">Get in Touch</h4>
              <p className="text-primary-foreground/90 mb-4">
                <strong>Email:</strong> luraimportexportcompany@gmail.com
              </p>
              <p className="text-primary-foreground/90 mb-4">
                <strong>Mobile:</strong> +91 9952891947
              </p>
              <p className="text-primary-foreground/90">
                <strong>WhatsApp Business:</strong> +91 8870594749
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
