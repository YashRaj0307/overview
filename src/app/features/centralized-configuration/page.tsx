import Navbar from "../../../components/Navbar"
import Sidebar from "../../../components/Sidebar"

export default function CentralizedConfigurationPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">⚙️ Centralized Configuration</h1>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Overview</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Externalized configuration management system using Spring Cloud Config that centralizes all application
                settings, environment-specific properties, and runtime configuration across all microservices.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Config Server Features</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>Git Repository Backend</li>
                  <li>Environment Profiles</li>
                  <li>Encrypted Properties</li>
                  <li>Configuration Refresh</li>
                  <li>Version Control Integration</li>
                </ul>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Benefits</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>Centralized Management</li>
                  <li>Environment Consistency</li>
                  <li>Runtime Configuration</li>
                  <li>Security & Encryption</li>
                  <li>Change Tracking</li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Implementation Details</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">1. Config Server Setup</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Spring Cloud Config Server connected to Git repository for configuration storage.
                    Supports multiple formats (YAML, Properties) and environment-specific configurations.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">2. Configuration Hierarchy</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Multi-level configuration with application.properties, application-{"{profile}"}.properties,
                    and {"{application}"}-{"{profile}"}.properties for fine-grained control.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">3. Client Integration</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Microservices use Spring Cloud Config Client to fetch configurations on startup.
                    Bootstrap context loads configuration before application context initialization.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">4. Dynamic Refresh</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Runtime configuration changes can be pushed to running applications using Spring Cloud Bus
                    and RabbitMQ for broadcast messaging.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Configuration Types</h2>
              <div className="space-y-4">
                <div className="border-l-4 border-green-400 pl-4">
                  <h3 className="text-lg font-medium mb-2">Application Configuration</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Core application settings like database connections, API endpoints, service URLs,
                    and business logic parameters shared across all instances.
                  </p>
                </div>

                <div className="border-l-4 border-blue-400 pl-4">
                  <h3 className="text-lg font-medium mb-2">Environment-Specific Settings</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Environment variables for dev, staging, and production including database credentials,
                    external service URLs, and infrastructure-specific configurations.
                  </p>
                </div>

                <div className="border-l-4 border-purple-400 pl-4">
                  <h3 className="text-lg font-medium mb-2">Runtime Configuration</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Dynamic settings that can be changed without application restart, such as feature flags,
                    rate limits, and operational parameters.
                  </p>
                </div>

                <div className="border-l-4 border-orange-400 pl-4">
                  <h3 className="text-lg font-medium mb-2">Encrypted Secrets</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Sensitive data like API keys, database passwords, and certificates are encrypted
                    using symmetric or asymmetric encryption.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-semibold mb-4">Configuration Management Workflow</h2>
              <div className="text-gray-600 dark:text-gray-400">
                <p className="mb-4">
                  1. Configuration changes are made in Git repository with proper versioning
                </p>
                <p className="mb-4">
                  2. Config Server detects changes and updates its cache
                </p>
                <p className="mb-4">
                  3. For static changes, services restart to pick up new configuration
                </p>
                <p className="mb-4">
                  4. For dynamic changes, Spring Cloud Bus publishes refresh events via RabbitMQ
                </p>
                <p className="mb-4">
                  5. Services receive refresh event and reload @RefreshScope beans
                </p>
                <p className="mb-4">
                  6. Configuration changes take effect without service restart
                </p>
                <p className="mb-4">
                  7. Audit logs track all configuration changes for compliance
                </p>
                <p>
                  8. Rollback procedures available for configuration issues
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}