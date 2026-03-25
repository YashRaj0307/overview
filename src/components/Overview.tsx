export default function Overview() {
  return (
    <section id="overview" className="py-16 px-6">

      <h1 className="text-4xl font-bold mb-6 text-center">
        🚀 Overview: What is QuickFitAI
      </h1>

      <p className="text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto mb-12">
        QuickFitAI is an AI-powered fitness tracking microservice platform.
        It provides activity tracking, intelligent fitness suggestions,
        and secure authentication using OAuth2 and Keycloak.

        The system is built using a distributed microservice architecture
        powered by Spring Boot and connected through RabbitMQ for
        asynchronous event-driven communication.
      </p>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">🔐 Secure Authentication</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Implemented using Keycloak with OAuth2 integration, providing secure user authentication and authorization.
            Supports Google Login for seamless user experience.
          </p>
          <h3 className="text-lg font-medium mb-2">How it's implemented:</h3>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
            <li>Keycloak server configured as identity provider</li>
            <li>Spring Security integration for microservices</li>
            <li>JWT tokens for stateless authentication</li>
            <li>Role-based access control (RBAC)</li>
          </ul>
        </div>

        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">🏃 Activity Tracking</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Comprehensive fitness activity monitoring including duration, calories burned, and performance metrics.
          </p>
          <h3 className="text-lg font-medium mb-2">How it's implemented:</h3>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
            <li>RESTful APIs for activity data submission</li>
            <li>MongoDB for flexible activity data storage</li>
            <li>Real-time data processing with RabbitMQ</li>
            <li>Integration with wearable devices via APIs</li>
          </ul>
        </div>

        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">🤖 AI-Powered Recommendations</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Intelligent workout suggestions using Google's Gemini LLM based on user activity and goals.
          </p>
          <h3 className="text-lg font-medium mb-2">How it's implemented:</h3>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
            <li>Gemini API integration for natural language processing</li>
            <li>Machine learning models for personalized recommendations</li>
            <li>User profile analysis for goal-oriented suggestions</li>
            <li>Continuous learning from user feedback</li>
          </ul>
        </div>

        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">⚡ Event-Driven Architecture</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Asynchronous communication between microservices using RabbitMQ for scalability and reliability.
          </p>
          <h3 className="text-lg font-medium mb-2">How it's implemented:</h3>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
            <li>RabbitMQ message broker for event publishing</li>
            <li>Spring AMQP for message handling</li>
            <li>Event sourcing for audit trails</li>
            <li>Circuit breaker pattern for fault tolerance</li>
          </ul>
        </div>

      </div>

    </section>
  )
}
