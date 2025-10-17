import Link from 'next/link'
import Button from '@/components/Button'

export default function Home() {
  return (
    <div className="bg-background text-text-main">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center bg-gradient-to-b from-surface to-background">
        <div className="text-center z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-text-main">
            Gourmet Haven
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-text-subtle">
            Where Culinary Art Meets Excellence
          </p>
          <Link href="/reserve">
            <Button className="text-lg px-8 py-3">
              Reserve a Table
            </Button>
          </Link>
        </div>
        
        {/* Decorative overlay */}
        <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-5"></div>
      </section>

      {/* About Us Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-text-main">Our Story</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-text-subtle mb-4 leading-relaxed">
              Founded in 2010, Gourmet Haven has been delighting food enthusiasts with 
              an extraordinary dining experience that combines innovative cuisine with 
              warm hospitality.
            </p>
            <p className="text-lg text-text-subtle mb-4 leading-relaxed">
              Our award-winning chefs craft each dish with passion and precision, using 
              only the finest locally-sourced ingredients to create memorable flavors 
              that celebrate the art of fine dining.
            </p>
            <p className="text-lg text-text-subtle leading-relaxed">
              Whether you're celebrating a special occasion or simply savoring a night out, 
              Gourmet Haven promises an unforgettable culinary journey.
            </p>
          </div>
          
          <div className="bg-surface p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-6 text-primary">Why Choose Us?</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-primary mr-3">✓</span>
                <span className="text-text-subtle">Award-winning chefs with decades of experience</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3">✓</span>
                <span className="text-text-subtle">Fresh, locally-sourced organic ingredients</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3">✓</span>
                <span className="text-text-subtle">Elegant ambiance perfect for any occasion</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3">✓</span>
                <span className="text-text-subtle">Exceptional service and attention to detail</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Menu Highlights Section */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-text-main">Menu Highlights</h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
            <p className="text-text-subtle">A taste of our signature creations</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Dish 1 */}
            <div className="bg-background p-6 rounded-lg hover:transform hover:scale-105 transition-all duration-200">
              <div className="h-48 bg-gradient-to-br from-primary/20 to-surface rounded-lg mb-4 flex items-center justify-center">
                <span className="text-6xl">🥩</span>
              </div>
              <h3 className="text-xl font-bold mb-2 text-text-main">Grilled Ribeye Steak</h3>
              <p className="text-text-subtle mb-4">
                Prime ribeye grilled to perfection, served with roasted vegetables and 
                truffle butter
              </p>
              <p className="text-primary font-bold text-lg">$42.00</p>
            </div>

            {/* Dish 2 */}
            <div className="bg-background p-6 rounded-lg hover:transform hover:scale-105 transition-all duration-200">
              <div className="h-48 bg-gradient-to-br from-primary/20 to-surface rounded-lg mb-4 flex items-center justify-center">
                <span className="text-6xl">🍤</span>
              </div>
              <h3 className="text-xl font-bold mb-2 text-text-main">Lobster Thermidor</h3>
              <p className="text-text-subtle mb-4">
                Fresh Atlantic lobster in a creamy cognac sauce, gratinated with 
                Gruyère cheese
              </p>
              <p className="text-primary font-bold text-lg">$56.00</p>
            </div>

            {/* Dish 3 */}
            <div className="bg-background p-6 rounded-lg hover:transform hover:scale-105 transition-all duration-200">
              <div className="h-48 bg-gradient-to-br from-primary/20 to-surface rounded-lg mb-4 flex items-center justify-center">
                <span className="text-6xl">🍰</span>
              </div>
              <h3 className="text-xl font-bold mb-2 text-text-main">Chocolate Soufflé</h3>
              <p className="text-text-subtle mb-4">
                Rich Belgian chocolate soufflé with vanilla ice cream and fresh berries
              </p>
              <p className="text-primary font-bold text-lg">$14.00</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/menu">
              <Button variant="secondary" className="text-lg px-8 py-3">
                View Full Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-background to-surface">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-text-main">
            Ready for an Unforgettable Experience?
          </h2>
          <p className="text-xl text-text-subtle mb-8">
            Book your table now and let us create a memorable dining experience for you
          </p>
          <Link href="/reserve">
            <Button className="text-lg px-8 py-3">
              Make a Reservation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
