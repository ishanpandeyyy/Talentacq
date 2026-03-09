import JobListing from '@/components/JobListing';

const jobs = [
  {
    id: 1,
    title: 'Senior AI Engineer',
    location: 'Remote',
    type: 'Full-time',
    description: 'Lead AI development projects and mentor junior team members. We\'re looking for experienced engineers with expertise in machine learning and neural networks.',
  },
  {
    id: 2,
    title: 'Machine Learning Researcher',
    location: 'New York, NY',
    type: 'Full-time',
    description: 'Conduct cutting-edge research in machine learning and publish findings. Collaborate with our innovation team on next-generation AI solutions.',
  },
  {
    id: 3,
    title: 'Product Manager - AI Solutions',
    location: 'San Francisco, CA',
    type: 'Full-time',
    description: 'Drive product strategy for our AI solutions. Partner with engineering and design teams to deliver world-class products to our customers.',
  },
  {
    id: 4,
    title: 'Data Engineer',
    location: 'Remote',
    type: 'Full-time',
    description: 'Build scalable data pipelines and infrastructure. Work with large datasets to enable machine learning and analytics initiatives.',
  },
  {
    id: 5,
    title: 'Solutions Architect',
    location: 'London, UK',
    type: 'Full-time',
    description: 'Design and implement AI solutions for enterprise clients. Provide technical guidance and ensure successful project delivery.',
  },
];

export default function Careers() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Header Section */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Join AS Global AI
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Build the future of AI with us. We're looking for talented individuals passionate about artificial intelligence and innovation.
          </p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Why Join AS Global AI</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Innovative Culture</h3>
              <p className="text-gray-600">
                Work on cutting-edge AI projects that shape the future of technology and business.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Global Team</h3>
              <p className="text-gray-600">
                Collaborate with talented professionals from around the world in a diverse environment.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Growth Opportunities</h3>
              <p className="text-gray-600">
                Continuous learning and development in the rapidly evolving field of artificial intelligence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Open Positions</h2>
          {jobs.length > 0 ? (
            <div className="grid gap-6">
              {jobs.map((job) => (
                <JobListing key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-600 py-12">
              No open positions at the moment. Check back soon!
            </p>
          )}
        </div>
      </section>

      {/* Application CTA */}
      <section className="bg-blue-600 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Make an Impact?</h2>
          <p className="text-lg mb-6 text-blue-100">
            Send your resume and application to{' '}
            <a href="mailto:contact@asglobalservicesai.com" className="underline hover:text-white">
              contact@asglobalservicesai.com
            </a>
          </p>
          <p className="text-blue-100">
            We're excited to hear from talented professionals like you!
          </p>
        </div>
      </section>
    </div>
  );
}
