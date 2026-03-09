import Link from 'next/link';

interface Job {
  id: number;
  title: string;
  location: string;
  type: string;
  description: string;
}

export default function JobListing({ job }: { job: Job }) {
  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h3>
          <div className="flex flex-wrap gap-4 text-sm">
            <span className="text-gray-600">
              📍 {job.location}
            </span>
            <span className="text-blue-600 font-semibold">
              {job.type}
            </span>
          </div>
        </div>
      </div>

      <p className="text-gray-600 mb-6">{job.description}</p>

      <Link
        href={`mailto:contact@asglobalservicesai.com?subject=Application for ${job.title}`}
        className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
      >
        Apply Now
      </Link>
    </div>
  );
}
