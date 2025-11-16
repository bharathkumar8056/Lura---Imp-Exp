export default function CTA() {
  return (
    <section id="contact" className="section-padding bg-gradient-to-r from-primary to-primary/80">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Get in Touch
          </h2>
          <p className="text-lg sm:text-xl text-primary-foreground/90">
            Ready to partner with Lura? Our team is here to help with your bulk egg requirements.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Email Contact */}
          <a
            href="mailto:luraimportexportcompany@gmail.com"
            className="group p-6 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all duration-300 border border-primary-foreground/20 hover:border-primary-foreground/40"
          >
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-secondary/20 mb-4 group-hover:bg-secondary/30 transition-colors">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-primary-foreground/70 text-sm mb-2">Email</p>
              <p className="text-primary-foreground font-semibold text-sm whitespace-nowrap">
                luraimportexportcompany<br />
                @gmail.com
              </p>
            </div>
          </a>

          {/* Phone Contact */}
          <a
            href="tel:+919952891947"
            className="group p-6 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all duration-300 border border-primary-foreground/20 hover:border-primary-foreground/40"
          >
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-secondary/20 mb-4 group-hover:bg-secondary/30 transition-colors">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <p className="text-primary-foreground/70 text-sm mb-2">Phone</p>
              <p className="text-primary-foreground font-semibold text-sm">+91 9952891947</p>
            </div>
          </a>

          {/* WhatsApp Contact */}
          <a
            href="https://wa.me/8870594749"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all duration-300 border border-primary-foreground/20 hover:border-primary-foreground/40"
          >
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-secondary/20 mb-4 group-hover:bg-secondary/30 transition-colors">
                <svg className="w-6 h-6 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-9.746 9.798c0 2.734.743 5.401 2.152 7.697L2.885 22l2.352-.746a9.83 9.83 0 007.38 2.897h.009c5.368 0 9.746-4.37 9.746-9.798 0-2.611-.957-5.066-2.697-6.936-1.674-1.71-3.897-2.65-6.23-2.65" />
                </svg>
              </div>
              <p className="text-primary-foreground/70 text-sm mb-2">WhatsApp Business</p>
              <p className="text-primary-foreground font-semibold text-sm">+91 8870594749</p>
            </div>
          </a>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/8870594749"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-8 py-3 rounded-md font-bold text-base hover:bg-accent transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Chat on WhatsApp
          </a>
          <a
            href="mailto:luraimportexportcompany@gmail.com"
            className="inline-flex items-center justify-center gap-2 border-2 border-primary-foreground text-primary-foreground px-8 py-3 rounded-md font-bold text-base hover:bg-primary-foreground/10 transition-all duration-300"
          >
            Email Us
          </a>
        </div>
      </div>
    </section>
  )
}
