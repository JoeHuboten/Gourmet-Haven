export default function ContactPage() {
  return (
    <div className="bg-background text-text-main min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-text-main">Contact Us</h1>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-lg text-text-subtle">
            We'd love to hear from you. Reach out to us anytime!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="bg-surface p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-6 text-primary">Get in Touch</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-text-main mb-2 flex items-center">
                  <span className="text-primary mr-2">📍</span> Address
                </h3>
                <p className="text-text-subtle ml-7">
                  123 Fine Dining Street<br />
                  Culinary City, CC 12345
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-text-main mb-2 flex items-center">
                  <span className="text-primary mr-2">📞</span> Phone
                </h3>
                <p className="text-text-subtle ml-7">
                  +1 (555) 123-4567
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-text-main mb-2 flex items-center">
                  <span className="text-primary mr-2">✉️</span> Email
                </h3>
                <p className="text-text-subtle ml-7">
                  info@gourmethaven.com
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-text-main mb-2 flex items-center">
                  <span className="text-primary mr-2">🕐</span> Opening Hours
                </h3>
                <div className="text-text-subtle ml-7 space-y-1">
                  <p>Monday - Friday: 11:00 AM - 10:00 PM</p>
                  <p>Saturday: 10:00 AM - 11:00 PM</p>
                  <p>Sunday: 10:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="bg-surface p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-6 text-primary">Find Us</h2>
            
            {/* Placeholder for map - you can integrate Google Maps here */}
            <div className="w-full h-96 bg-background rounded-lg flex items-center justify-center border border-text-disabled">
              <div className="text-center">
                <p className="text-text-subtle mb-4">
                  📍 Map Location
                </p>
                <p className="text-text-disabled text-sm">
                  Integrate Google Maps API here
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold text-text-main mb-3">
                Directions
              </h3>
              <p className="text-text-subtle mb-2">
                <strong className="text-text-main">By Car:</strong> Free parking available in our lot and on nearby streets.
              </p>
              <p className="text-text-subtle mb-2">
                <strong className="text-text-main">By Public Transport:</strong> Take the subway to Central Station, then bus 42 or 86.
              </p>
              <p className="text-text-subtle">
                <strong className="text-text-main">Walking:</strong> We're located in the heart of the dining district, 5 minutes from City Square.
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 bg-surface p-8 rounded-lg text-center">
          <h2 className="text-2xl font-bold mb-4 text-primary">
            Have Questions?
          </h2>
          <p className="text-text-subtle mb-6">
            For reservations, special requests, or general inquiries, please don't hesitate to contact us. 
            Our team is here to ensure your dining experience is exceptional.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+15551234567"
              className="bg-primary text-background font-bold py-3 px-6 rounded hover:bg-primary-hover transition-colors duration-200"
            >
              Call Us Now
            </a>
            <a
              href="mailto:info@gourmethaven.com"
              className="bg-background text-text-main font-bold py-3 px-6 rounded border border-primary hover:bg-opacity-80 transition-colors duration-200"
            >
              Send Email
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
