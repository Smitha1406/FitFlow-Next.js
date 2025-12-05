export default function About() {
  return (
    <div className="px-6 py-10 max-w-5xl mx-auto">
      <div className="p-8 rounded-2xl bg-gradient-to-br from-white/60 via-emerald-50 to-cyan-50 card-glow border border-cyan-100 " >
        <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">About</h1>
        <p className="text-gray-600 text-lg mb-6">
          FitFlow helps you manage workouts, track your transformation, and stay committed to your fitness journey.
        </p>

        {/* About Image — mobile constrained, desktop natural */}
        <div className="rounded-xl overflow-hidden mb-8 border border-blue-100 shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=1400&q=60"
            alt="About Fitness"
            className="responsive-hero hero-mobile-limit w-full"
          />
        </div>

        <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
        <p className="text-gray-600 mb-6">
          To empower individuals to take charge of their fitness with simple, effective tools.
        </p>

        <h2 className="text-2xl font-semibold mb-3">Why Choose FitFlow?</h2>
        <ul className="text-gray-600 list-disc ml-5 space-y-2">
          <li>Clean and intuitive workout tracking</li>
          <li>Smart progress insights</li>
          <li>Custom routines for all goals</li>
          <li>Motivation-driven design to keep you consistent</li>
        </ul>

        {/* Extra colorful content block */}
        <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-blue-50 to-teal-50 border border-transparent">
          <h3 className="text-xl font-semibold mb-2">Built for Every Fitness Level</h3>
          <p className="text-gray-600">
            Whether you're starting your fitness journey or are an experienced athlete,
            FitFlow adapts to your needs and supports long-term transformation.
          </p>

          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <div className="p-4 bg-white rounded-lg shadow-sm border border-cyan-100">
              <h4 className="font-semibold">🏋️ Progress Tracking</h4>
              <p className="text-gray-600 text-sm">Monitor strength, endurance, personal records, and overall improvements.</p>
            </div>

            <div className="p-4 bg-white rounded-lg shadow-sm border border-blue-100">
              <h4 className="font-semibold">🥗 Wellness Support</h4>
              <p className="text-gray-600 text-sm">Stay consistent with suggested nutrition habits and lifestyle goals.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
