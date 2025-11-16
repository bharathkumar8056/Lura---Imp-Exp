import { ChevronRight } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background with luxury gradient */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(212, 165, 116, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(201, 152, 92, 0.1) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary rounded-full text-sm font-semibold mb-6 border border-secondary/40">
            ✨ Premium Quality Export Partner
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-balance text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-black text-black mb-6 leading-tight drop-shadow-lg">
              Global Excellence in Premium Egg Export
            </h1>

            <p className="text-balance text-lg sm:text-xl text-gray-900 mb-8 font-medium leading-relaxed">
              Lura Import Export Company delivers premium quality eggs worldwide. With MOQ of 1000 eggs, flexible payment options, and guaranteed 20-25 day lead times, we're your trusted partner for bulk egg exports.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/8870594749"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-md font-semibold hover:bg-accent transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Start WhatsApp Chat
                <ChevronRight className="w-5 h-5" />
              </a>
              <a
                href="/about"
                className="inline-flex items-center justify-center gap-2 border-2 border-secondary text-black px-8 py-4 rounded-md font-semibold hover:bg-secondary/10 transition-all duration-300"
              >
                Learn About Us
              </a>
            </div>
          </div>

          {/* Right Egg Visual - Half Cut Egg Design */}
          <div className="relative h-80 md:h-96 flex items-center justify-center">
            <svg
              viewBox="0 0 300 400"
              className="w-full h-full max-w-sm mx-auto"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Egg Shell - Right Half */}
              <ellipse cx="150" cy="200" rx="80" ry="120" fill="#f5e6d3" stroke="#c9985c" strokeWidth="2" />
              
              {/* Egg White */}
              <ellipse cx="150" cy="210" rx="70" ry="100" fill="#fffbf0" stroke="none" />
              
              {/* Yolk - Left Half */}
              <circle cx="130" cy="200" r="45" fill="#ffd580" stroke="#d4a574" strokeWidth="2" />
              
              {/* Yolk Highlight */}
              <circle cx="125" cy="185" r="12" fill="#ffeb99" opacity="0.8" />
              
              {/* Shell Cracks for Detail */}
              <path d="M 110 110 Q 115 120 110 135" stroke="#c9985c" strokeWidth="1.5" opacity="0.6" />
              <path d="M 190 115 Q 185 125 190 140" stroke="#c9985c" strokeWidth="1.5" opacity="0.6" />
              
              {/* Cut Line - Right side */}
              <line x1="150" y1="80" x2="150" y2="320" stroke="#d4a574" strokeWidth="2" strokeDasharray="5,5" opacity="0.5" />
            </svg>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-12 border-t border-secondary/30">
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-bold text-secondary">1000+</p>
            <p className="text-xs sm:text-sm text-gray-900 mt-2 font-medium">Minimum Order</p>
          </div>
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-bold text-secondary">20-25</p>
            <p className="text-xs sm:text-sm text-gray-900 mt-2 font-medium">Days Lead Time</p>
          </div>
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-bold text-secondary">100%</p>
            <p className="text-xs sm:text-sm text-gray-900 mt-2 font-medium">Fresh Quality</p>
          </div>
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-bold text-secondary">3+</p>
            <p className="text-xs sm:text-sm text-gray-900 mt-2 font-medium">Payment Options</p>
          </div>
        </div>
      </div>
    </section>
  )
}
