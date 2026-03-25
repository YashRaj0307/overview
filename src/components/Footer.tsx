export default function Footer() {
  return (
    <footer className="py-12 bg-slate-900 dark:bg-slate-800 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">QuickFitAI Platform</h3>
            <p className="text-gray-300">
              AI-powered fitness tracking microservice platform for intelligent workout recommendations and activity monitoring.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Tech Stack Links</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <a href="https://spring.io/projects/spring-boot" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-400">Spring Boot</a>
              <a href="https://www.rabbitmq.com/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-400">RabbitMQ</a>
              <a href="https://spring.io/projects/spring-cloud-netflix" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-400">Eureka</a>
              <a href="https://www.keycloak.org/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-400">Keycloak</a>
              <a href="https://www.mongodb.com/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-400">MongoDB</a>
              <a href="https://ai.google.dev/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-400">Gemini AI</a>
              <a href="https://www.docker.com/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-400">Docker</a>
              <a href="https://kubernetes.io/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-green-400">Kubernetes</a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-700 pt-6 text-center">
          <p>© 2026 QuickFitAI Platform</p>
        </div>
      </div>
    </footer>
  )
}
