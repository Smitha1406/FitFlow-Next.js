export default function Home() {
  return (
    <div className="px-6 py-10">

      <section className="max-w-5xl mx-auto">
        <div className="p-8 rounded-2xl bg-gradient-to-br from-white/60 via-emerald-50 to-cyan-50 card-glow border border-cyan-100 text-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Welcome to FitFlow
            </h1>
            <p className="text-gray-600 text-lg mb-8">
              Your all-in-one fitness companion — track workouts, follow routines, and stay motivated.
            </p>
          </div>

          {/* Hero Image — full width, not cropped on desktop; limited height on mobile */}
          <div className="rounded-2xl overflow-hidden mb-8 border border-cyan-100 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1400&q=60"
              alt="Fitness Training"
              className="responsive-hero hero-mobile-limit w-full"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-6">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#e6fff8] to-white border border-cyan-100 shadow-md hover:shadow-xl t-smooth">
              <h3 className="font-semibold text-xl mb-2">Personalized Workouts</h3>
              <p className="text-gray-600 text-sm">
                Build custom routines tailored to your goals and track progress easily.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-white to-[#e8f6ff] border border-sky-100 shadow-md hover:shadow-xl t-smooth">
              <h3 className="font-semibold text-xl mb-2">Track Your Progress</h3>
              <p className="text-gray-600 text-sm">
                Visualize your journey and monitor improvements week by week.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-white to-[#f0fff7] border border-teal-100 shadow-md hover:shadow-xl t-smooth">
              <h3 className="font-semibold text-xl mb-2">Stay Motivated</h3>
              <p className="text-gray-600 text-sm">
                Daily reminders, streaks, and community challenges boost your consistency.
              </p>
            </div>
          </div>
        </div>

        {/* NEW — Colorful Fitness Section (keeps original text, but it's inside an attractive panel) */}
        <section className="mt-10">
          <div className="p-8 rounded-2xl bg-gradient-to-r from-cyan-50 via-white to-purple-50 border border-transparent card-glow">
            {/* Heading left-aligned; paragraph also left-aligned and starts straight under the Y */}
            <h2 className="text-3xl font-bold mb-3 text-gray-800">Your Fitness Journey Starts Here</h2>

            {/* IMPORTANT: left-aligned start — removed mx-auto / centering */}
            <p className="text-gray-600 mb-6">
              FitFlow brings structure to your training with guided routines, workout logs,
              transformation tracking, and motivation-focused tools crafted for every fitness level.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-white rounded-xl shadow-md border border-cyan-100 hover:shadow-xl t-smooth">
                <h3 className="text-xl font-semibold mb-2">💪 Strength & Conditioning</h3>
                <p className="text-gray-600">
                  Build muscle, increase endurance, and follow structured programs designed to maximize your results.
                </p>
              </div>

              <div className="p-6 bg-white rounded-xl shadow-md border border-blue-100 hover:shadow-xl t-smooth">
                <h3 className="text-xl font-semibold mb-2">🔥 Fat Loss Programs</h3>
                <p className="text-gray-600">
                  Access fat-burning routines, cardio plans, and calorie tracking to accelerate your transformation.
                </p>
              </div>
            </div>
          </div>
        </section>
      </section>
    </div>
  );
}
