export default function Services() {
  const services = [
    {
      title: 'Machine Learning Solutions',
      description: 'Custom ML models tailored to your specific business needs and objectives.',
    },
    {
      title: 'Natural Language Processing',
      description: 'Advanced NLP systems for text analysis, sentiment analysis, and more.',
    },
    {
      title: 'Computer Vision',
      description: 'Image and video analysis for automation, quality control, and insights.',
    },
    {
      title: 'Data Analytics',
      description: 'Transform raw data into actionable insights with advanced analytics.',
    },
    {
      title: 'AI Consulting',
      description: 'Expert guidance on implementing AI strategies for your organization.',
    },
    {
      title: 'Custom Integration',
      description: 'Seamless integration of AI solutions into your existing systems.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center text-balance">
          Our Services
        </h2>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          AS Global AI offers comprehensive solutions powered by the latest in artificial intelligence technology.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
