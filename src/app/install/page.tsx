import Navbar from "../../components/Navbar"
import Sidebar from "../../components/Sidebar"
import Footer from "../../components/Footer"

export default function InstallPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">📦 Installation Guides</h1>

            <div className="mb-8">
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                Get QuickFitAI up and running with our comprehensive installation guides.
                Choose from our core services and infrastructure components to set up your development environment.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-semibold mb-2">Spring Boot Microservices</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Set up the core backend services including user management, activity tracking, and AI recommendations.
                </p>
                <a href="/install/spring-boot" className="text-green-400 hover:text-green-300 text-sm font-medium">
                  View Guide →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🐰</div>
                <h3 className="text-xl font-semibold mb-2">RabbitMQ Message Broker</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Configure the message broker for reliable asynchronous communication between services.
                </p>
                <a href="/install/rabbitmq" className="text-green-400 hover:text-green-300 text-sm font-medium">
                  View Guide →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">Eureka Service Discovery</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Deploy the service discovery server for dynamic registration and lookup of microservices.
                </p>
                <a href="/install/eureka" className="text-green-400 hover:text-green-300 text-sm font-medium">
                  View Guide →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🗝️</div>
                <h3 className="text-xl font-semibold mb-2">Keycloak IAM</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Install and configure identity and access management for secure authentication.
                </p>
                <a href="#setup" className="text-green-400 hover:text-green-300 text-sm font-medium">
                  View Guide →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🍃</div>
                <h3 className="text-xl font-semibold mb-2">MongoDB Database</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Set up the NoSQL database for flexible data storage and retrieval.
                </p>
                <a href="#setup" className="text-green-400 hover:text-green-300 text-sm font-medium">
                  View Guide →
                </a>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🤖</div>
                <h3 className="text-xl font-semibold mb-2">Gemini AI Integration</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Configure Google's AI model for personalized workout recommendations.
                </p>
                <a href="#setup" className="text-green-400 hover:text-green-300 text-sm font-medium">
                  View Guide →
                </a>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-6">🚀 Quick Start</h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-white font-bold text-sm">1</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">Prerequisites</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Install Java 17, Docker, and Docker Compose on your system.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-white font-bold text-sm">2</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">Clone Repository</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Download the QuickFitAI source code from GitHub.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-white font-bold text-sm">3</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">Run Setup Script</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Execute the automated setup script to configure all services.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-6">🛠️ Development Setup</h2>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-400 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-white font-bold">IDE</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">IntelliJ IDEA / VS Code</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Recommended IDEs with Spring Boot and React support.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-purple-400 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-white font-bold">Git</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">Version Control</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Git for source code management and collaboration.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-green-400 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-white font-bold">Node.js</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">Frontend Development</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Node.js 18+ for running the Next.js frontend.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-6">📋 System Requirements</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-medium mb-3 text-green-400">💻 Minimum Requirements</h3>
                  <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>• OS: Windows 10+, macOS 10.15+, Ubuntu 18.04+</li>
                    <li>• RAM: 8 GB</li>
                    <li>• Storage: 10 GB free space</li>
                    <li>• CPU: Dual-core processor</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-3 text-blue-400">🚀 Recommended Requirements</h3>
                  <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                    <li>• OS: Windows 11, macOS 12+, Ubuntu 20.04+</li>
                    <li>• RAM: 16 GB</li>
                    <li>• Storage: 20 GB SSD</li>
                    <li>• CPU: Quad-core processor</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg">
              <h2 className="text-2xl font-semibold mb-6">🔧 Troubleshooting</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-medium mb-3">Common Issues</h3>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-red-400">Port Conflicts</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Check if ports 8080, 8761, 5672 are available.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-red-400">Memory Issues</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Increase Docker memory allocation to 4GB+.
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-3">Getting Help</h3>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-blue-400">Documentation</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Check our detailed guides for each component.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-blue-400">Community Support</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Join our Discord server for help and discussions.
                      </p>
                    </div>
                  </div>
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