export default function CTA() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
          Ready to Transform Your Business?
        </h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto text-blue-100">
          Let AS Global AI help you unlock the power of artificial intelligence. Get in touch with our team today.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:contact@asglobalservicesai.com"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors font-semibold inline-block"
          >
            Contact Us
          </a>
          <a
            href="mailto:contact@asglobalservicesai.com"
            className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-colors font-semibold inline-block"
          >
            Schedule Demo
          </a>
        </div>
      </div>
    </section>
  );
}
