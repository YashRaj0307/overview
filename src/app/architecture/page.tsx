import Navbar from "../../components/Navbar"
import Sidebar from "../../components/Sidebar"
import Footer from "../../components/Footer"

export default function ArchitecturePage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">🏗️ System Architecture</h1>

            <div className="mb-8">
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                QuickFitAI is built on a modern microservices architecture that ensures scalability,
                maintainability, and high availability. The system is designed to handle millions of users
                while maintaining low latency and high reliability.
              </p>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-6">Microservices Overview</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold mb-2 text-green-400">🔐 Auth Service</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Handles user authentication, authorization, and token management using Keycloak.
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold mb-2 text-blue-400">👤 User Service</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Manages user profiles, preferences, and personal data with GDPR compliance.
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold mb-2 text-purple-400">🏃 Activity Service</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Processes fitness activities, calculates metrics, and stores workout data.
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold mb-2 text-orange-400">🤖 AI Service</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Provides intelligent workout recommendations using Gemini AI integration.
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold mb-2 text-red-400">📊 Analytics Service</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Processes data for insights, reports, and performance analytics.
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold mb-2 text-indigo-400">🌐 API Gateway</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Single entry point for all client requests with routing and load balancing.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h2 className="text-xl font-semibold mb-4">Infrastructure Components</h2>
                <div className="space-y-4">
                  <div className="border-l-4 border-green-400 pl-4">
                    <h3 className="font-medium">🔍 Eureka Server</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Service discovery and registration for dynamic scaling.
                    </p>
                  </div>
                  <div className="border-l-4 border-blue-400 pl-4">
                    <h3 className="font-medium">🐰 RabbitMQ</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Message broker for event-driven communication.
                    </p>
                  </div>
                  <div className="border-l-4 border-purple-400 pl-4">
                    <h3 className="font-medium">⚙️ Config Server</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Centralized configuration management.
                    </p>
                  </div>
                  <div className="border-l-4 border-orange-400 pl-4">
                    <h3 className="font-medium">🍃 MongoDB</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      NoSQL database for flexible data storage.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h2 className="text-xl font-semibold mb-4">Data Flow Architecture</h2>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">1</div>
                    <span className="text-gray-600 dark:text-gray-400">Client requests enter through API Gateway</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">2</div>
                    <span className="text-gray-600 dark:text-gray-400">Authentication validated via Auth Service</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-purple-400 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">3</div>
                    <span className="text-gray-600 dark:text-gray-400">Requests routed to appropriate microservice</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">4</div>
                    <span className="text-gray-600 dark:text-gray-400">Events published to RabbitMQ for async processing</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-red-400 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">5</div>
                    <span className="text-gray-600 dark:text-gray-400">Data stored in MongoDB with proper indexing</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-6">Deployment Architecture</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🐳</span>
                  </div>
                  <h3 className="font-semibold mb-2">Containerization</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Each microservice runs in its own Docker container for isolation and portability.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">☸️</span>
                  </div>
                  <h3 className="font-semibold mb-2">Orchestration</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Kubernetes manages container deployment, scaling, and service discovery.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔄</span>
                  </div>
                  <h3 className="font-semibold mb-2">CI/CD Pipeline</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Automated testing, building, and deployment with rollback capabilities.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg">
              <h2 className="text-2xl font-semibold mb-6">Scalability & Performance</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-medium mb-3">Horizontal Scaling</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                    <li>Stateless microservices can be scaled independently</li>
                    <li>Load balancing distributes traffic across instances</li>
                    <li>Auto-scaling based on CPU and memory usage</li>
                    <li>Database read replicas for high-traffic queries</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-3">Performance Optimizations</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                    <li>Redis caching for frequently accessed data</li>
                    <li>Database indexing and query optimization</li>
                    <li>CDN for static assets and API responses</li>
                    <li>Asynchronous processing for heavy computations</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </main>
  )
}