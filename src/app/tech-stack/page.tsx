import Navbar from "../../components/Navbar"
import Sidebar from "../../components/Sidebar"
import Footer from "../../components/Footer"

export default function TechStackPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">🛠️ Technology Stack</h1>

            <div className="mb-8">
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                QuickFitAI leverages cutting-edge technologies and frameworks to deliver a robust,
                scalable, and maintainable fitness platform. Our tech stack is carefully chosen to
                ensure high performance, security, and developer productivity.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-semibold mb-2">Spring Boot</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Java framework for building microservices with embedded servers and auto-configuration.
                </p>
                <a href="/install/spring-boot" className="text-green-400 hover:text-green-300 text-sm font-medium">
                  Installation Guide →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🐰</div>
                <h3 className="text-xl font-semibold mb-2">RabbitMQ</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Message broker for reliable, asynchronous communication between microservices.
                </p>
                <a href="/install/rabbitmq" className="text-green-400 hover:text-green-300 text-sm font-medium">
                  Installation Guide →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">Eureka</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Service discovery server for dynamic registration and lookup of microservices.
                </p>
                <a href="/install/eureka" className="text-green-400 hover:text-green-300 text-sm font-medium">
                  Installation Guide →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🗝️</div>
                <h3 className="text-xl font-semibold mb-2">Keycloak</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Identity and access management solution for secure authentication and authorization.
                </p>
                <a href="#install" className="text-green-400 hover:text-green-300 text-sm font-medium">
                  Installation Guide →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🍃</div>
                <h3 className="text-xl font-semibold mb-2">MongoDB</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  NoSQL document database for flexible, scalable data storage and retrieval.
                </p>
                <a href="#install" className="text-green-400 hover:text-green-300 text-sm font-medium">
                  Installation Guide →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🤖</div>
                <h3 className="text-xl font-semibold mb-2">Gemini AI</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Google's AI model for intelligent workout recommendations and personalized insights.
                </p>
                <a href="#install" className="text-green-400 hover:text-green-300 text-sm font-medium">
                  Installation Guide →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🐳</div>
                <h3 className="text-xl font-semibold mb-2">Docker</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Containerization platform for packaging applications and their dependencies.
                </p>
                <a href="#install" className="text-green-400 hover:text-green-300 text-sm font-medium">
                  Installation Guide →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">☸️</div>
                <h3 className="text-xl font-semibold mb-2">Kubernetes</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Container orchestration platform for automated deployment and scaling.
                </p>
                <a href="#install" className="text-green-400 hover:text-green-300 text-sm font-medium">
                  Installation Guide →
                </a>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-6">Backend Technologies</h2>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-green-400 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-white font-bold">Java</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">Java 17</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Primary programming language with LTS support and performance optimizations.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-400 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-white font-bold">Spring</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">Spring Cloud</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Suite of tools for building distributed systems and microservices.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-purple-400 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-white font-bold">JWT</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">JWT Tokens</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Stateless authentication tokens for secure API communication.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-6">Frontend Technologies</h2>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-cyan-400 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-white font-bold">React</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">React 18</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Modern JavaScript library for building interactive user interfaces.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-white font-bold">Next.js</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">Next.js 14</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        React framework with server-side rendering and optimized performance.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-indigo-400 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-white font-bold">Tailwind</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">Tailwind CSS</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Utility-first CSS framework for rapid UI development.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-6">Infrastructure & DevOps</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🐳</span>
                  </div>
                  <h3 className="font-semibold mb-2">Docker</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Containerization for consistent deployment across environments.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">☸️</span>
                  </div>
                  <h3 className="font-semibold mb-2">Kubernetes</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Orchestration platform for automated scaling and management.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔄</span>
                  </div>
                  <h3 className="font-semibold mb-2">CI/CD</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Automated pipelines for testing, building, and deployment.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg">
              <h2 className="text-2xl font-semibold mb-6">Why This Tech Stack?</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-medium mb-3 text-green-400">🏆 Industry Standards</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    All technologies are battle-tested in production environments and have strong community support.
                  </p>

                  <h3 className="text-lg font-medium mb-3 text-blue-400">⚡ Performance</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Optimized for high throughput, low latency, and efficient resource utilization.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-3 text-purple-400">🔧 Developer Experience</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Rich ecosystems with excellent tooling, documentation, and learning resources.
                  </p>

                  <h3 className="text-lg font-medium mb-3 text-orange-400">📈 Scalability</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Designed to handle growth from startup to enterprise scale with minimal refactoring.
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