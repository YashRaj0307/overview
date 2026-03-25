import Navbar from "../../components/Navbar"
import Sidebar from "../../components/Sidebar"
import Footer from "../../components/Footer"

export default function FeaturesPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">⭐ Key Features</h1>

            <div className="mb-8">
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                QuickFitAI offers a comprehensive suite of features designed to provide intelligent fitness tracking,
                personalized recommendations, and seamless user experience. Explore each feature in detail below.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-4">🔐</div>
                <h3 className="text-xl font-semibold mb-3">Secure Authentication</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Robust authentication system with Keycloak OAuth2 and Google Login integration.
                </p>
                <a href="/features/secure-auth" className="text-green-400 hover:text-green-300 font-medium">
                  Learn More →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-4">👤</div>
                <h3 className="text-xl font-semibold mb-3">User Management</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Comprehensive user profile management with privacy controls and data management.
                </p>
                <a href="/features/user-management" className="text-green-400 hover:text-green-300 font-medium">
                  Learn More →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-4">🏃</div>
                <h3 className="text-xl font-semibold mb-3">Activity Tracking</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Advanced fitness activity monitoring with real-time tracking and performance analytics.
                </p>
                <a href="/features/activity-tracking" className="text-green-400 hover:text-green-300 font-medium">
                  Learn More →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-4">🤖</div>
                <h3 className="text-xl font-semibold mb-3">AI Recommendations</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Intelligent workout suggestions powered by Google's Gemini AI based on your fitness data.
                </p>
                <a href="/features/ai-recommendations" className="text-green-400 hover:text-green-300 font-medium">
                  Learn More →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-4">⚡</div>
                <h3 className="text-xl font-semibold mb-3">Event-Driven Architecture</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Asynchronous communication between microservices using RabbitMQ for scalability.
                </p>
                <a href="/features/event-driven-architecture" className="text-green-400 hover:text-green-300 font-medium">
                  Learn More →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-3">Service Discovery</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Dynamic service registration and discovery using Netflix Eureka for microservices.
                </p>
                <a href="/features/service-discovery" className="text-green-400 hover:text-green-300 font-medium">
                  Learn More →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow md:col-span-2 lg:col-span-1">
                <div className="text-3xl mb-4">⚙️</div>
                <h3 className="text-xl font-semibold mb-3">Centralized Configuration</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Externalized configuration management using Spring Cloud Config for all services.
                </p>
                <a href="/features/centralized-configuration" className="text-green-400 hover:text-green-300 font-medium">
                  Learn More →
                </a>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg">
              <h2 className="text-2xl font-semibold mb-4">Why Choose QuickFitAI Features?</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium mb-2">🔬 Research-Backed</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    All features are designed based on fitness science and user experience research.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2">⚡ High Performance</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Built with modern technologies ensuring fast, reliable, and scalable performance.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2">🔒 Enterprise Security</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Bank-level security with OAuth2, JWT tokens, and encrypted data storage.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2">📱 Cross-Platform</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Seamless experience across web, mobile, and wearable devices.
                  </p>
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