export default function Architecture() {
  return (
    <section id="architecture" className="py-16 px-6">

      <h2 className="text-3xl font-bold mb-6 text-center text-gray-900 dark:text-white">
        🏗️ System Architecture
      </h2>

      <p className="max-w-3xl mx-auto text-gray-700 dark:text-gray-300 mb-6">
        QuickFitAI uses a microservice architecture where each domain
        is handled by a dedicated service.
      </p>

      <ul className="space-y-3 text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">

        <li>userservices → PostgreSQL user data</li>

        <li>activityService → MongoDB activity tracking</li>

        <li>AiSuggestionService → Gemini LLM recommendations</li>

        <li>apiGateway → request routing</li>

        <li>eureka → service discovery</li>

        <li>configServer → centralized configuration</li>

      </ul>

      <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
        Activity events are published to RabbitMQ and consumed by
        the AI recommendation service asynchronously.
      </p>

    </section>
  )
}
