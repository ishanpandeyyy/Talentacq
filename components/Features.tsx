export default function Features() {
  const features = [
    {
      title: 'Cutting-Edge Technology',
      description: 'We utilize the latest AI frameworks and technologies to stay ahead of the curve.',
    },
    {
      title: 'Expert Team',
      description: 'Our team of AI specialists brings decades of combined experience to every project.',
    },
    {
      title: 'Scalable Solutions',
      description: 'Solutions designed to grow with your business and adapt to changing needs.',
    },
    {
      title: 'Security First',
      description: 'Enterprise-grade security and privacy protection for all your data and models.',
    },
    {
      title: 'Global Support',
      description: 'Round-the-clock support from our distributed team across multiple time zones.',
    },
    {
      title: 'ROI Focused',
      description: 'We prioritize measurable results and return on investment for every engagement.',
    },
  ];

  return (
    <section id="features" className="py-20 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center text-balance">
          Why Choose AS Global AI
        </h2>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Discover what sets us apart in delivering exceptional AI solutions.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-8 rounded-lg border border-blue-200 bg-blue-50">
              <h3 className="text-xl font-bold text-blue-900 mb-3">{feature.title}</h3>
              <p className="text-blue-700">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
