export default function Hero() {
  return (
    <section className="text-center py-20 px-6 bg-gradient-to-r from-blue-500 to-purple-600 dark:from-blue-700 dark:to-purple-800">
      <h1 className="text-5xl font-bold mb-6 text-white">
        AI Powered Fitness Platform
      </h1>

      <p className="max-w-2xl mx-auto text-gray-100">
        QuickFitAI is a microservice-based AI fitness platform
        that tracks activities, generates AI workout suggestions,
        and provides secure authentication.
      </p>

      <button className="mt-6 px-6 py-3 bg-green-500 hover:bg-green-600 rounded-xl text-white font-semibold transition-colors">
        View Documentation
      </button>
    </section>
  )
}
