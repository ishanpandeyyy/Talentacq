import Link from 'next/link';

export default function Hero() {
  return (
    <section className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">
          Transform Your Business with AI
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto text-pretty">
          AS Global AI provides cutting-edge artificial intelligence solutions tailored to drive innovation and growth for your organization.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:contact@asglobalservicesai.com"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold inline-block"
          >
            Get Started
          </a>
          <Link
            href="/careers"
            className="bg-gray-100 text-gray-900 px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors font-semibold"
          >
            View Careers
          </Link>
        </div>
      </div>
    </section>
  );
}
