export default function Features() {
  return (
    <section id="features" className="py-16 px-6">

      <h2 className="text-3xl font-bold mb-6 text-center text-gray-900 dark:text-white">
        ⭐ Key Features
      </h2>

      <ul className="space-y-4 text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">

        <li>🔐 Secure authentication using Keycloak OAuth2 + Google Login</li>

        <li>👤 User registration and profile management</li>

        <li>🏃 Activity tracking including duration, calories and metrics</li>

        <li>🤖 AI-powered workout recommendations using Gemini LLM</li>

        <li>⚡ Event-driven architecture using RabbitMQ</li>

        <li>🔍 Service discovery using Eureka</li>

        <li>⚙️ Centralized configuration with Spring Cloud Config</li>

      </ul>

    </section>
  )
}
