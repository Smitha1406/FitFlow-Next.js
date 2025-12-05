export default function Contact() {
  return (
    <div className="px-6 py-10 max-w-5xl mx-auto">
      <div className="p-8 rounded-2xl bg-gradient-to-br from-white/60 via-emerald-50 to-cyan-50 card-glow border border-cyan-100">
        <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Contact Us</h2>
        <p className="text-gray-600 text-lg max-w-2xl">
          Have questions or feedback about FitFlow? We're here to help. Reach out to
          us anytime — your suggestions help us improve and bring better features to
          the platform.
        </p>

        <div className="p-6 bg-white rounded-xl shadow-lg max-w-md border border-teal-100 mt-4">
          <h3 className="text-xl font-semibold mb-2">📬 Get in Touch</h3>
          <p className="text-gray-700"><strong>Email:</strong> support@fitflow.com</p>
          <p className="text-gray-700 mt-2">
            <strong>Working Hours:</strong> 9:00 AM – 6:00 PM (Mon–Fri)
          </p>
          <p className="text-gray-600 mt-4">
            We usually respond within 24 hours.
          </p>
        </div>

        <div className="p-6 rounded-xl shadow mt-6 bg-gradient-to-r from-teal-50 via-blue-50 to-purple-50">
          <h3 className="text-xl font-semibold mb-3">💡 Need Fitness Guidance?</h3>
          <p className="text-gray-600 mb-2">
            Whether you're confused about workout plans, progress tracking, or feature usage,
            our support team is here to guide you.
          </p>
          <p className="text-gray-600">
            We believe in helping every user stay consistent, confident, and motivated.
          </p>
        </div>
      </div>
    </div>
  );
}
