export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-6">
      <div className="max-w-4xl w-full bg-white shadow-lg rounded-2xl p-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
          About Roommate Finder
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-6">
          Finding the right roommate in big cities like Bangalore can be stressful...
        </p>

        <h2 className="text-2xl font-semibold text-gray-800 mb-3">Our Mission</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          We aim to make shared living simple, safe, and transparent...
        </p>

        <h2 className="text-2xl font-semibold text-gray-800 mb-3">Why Choose Us?</h2>
        <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
          <li>Smart search with filters for budget, location, and lifestyle</li>
          <li>Verified roommate profiles for safer connections</li>
          <li>Easy communication and transparency before you move in</li>
          <li>Designed especially for students and professionals in big cities</li>
        </ul>

        <p className="text-center text-gray-700 font-medium mt-8">
          Together, let’s make finding a roommate easier and stress-free.
        </p>
      </div>
    </div>
  );
}
