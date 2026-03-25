import Navbar from "../../../components/Navbar"
import Sidebar from "../../../components/Sidebar"

export default function ServiceDiscoveryPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">🔍 Service Discovery</h1>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Overview</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Dynamic service registration and discovery system using Netflix Eureka that enables microservices
                to locate and communicate with each other automatically, supporting horizontal scaling and dynamic deployment.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Eureka Components</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>Eureka Server</li>
                  <li>Service Registry</li>
                  <li>Client Libraries</li>
                  <li>Health Checks</li>
                  <li>Load Balancing</li>
                </ul>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Key Features</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>Dynamic Registration</li>
                  <li>Service Health Monitoring</li>
                  <li>Client-Side Load Balancing</li>
                  <li>Fault Tolerance</li>
                  <li>Service Metadata</li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Implementation Details</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">1. Eureka Server Configuration</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Standalone Eureka server deployed as a separate service with high availability setup.
                    Server maintains registry of all active service instances and their metadata.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">2. Service Registration</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Each microservice registers itself with Eureka server on startup using service discovery client.
                    Registration includes service name, IP address, port, and health check URLs.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">3. Health Monitoring</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Continuous health checks ensure only healthy service instances are available for requests.
                    Unhealthy instances are automatically removed from the registry.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">4. Client-Side Discovery</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Services use Eureka client to discover available instances of other services.
                    Load balancing distributes requests across multiple instances of the same service.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Service Communication Flow</h2>
              <div className="text-gray-600 dark:text-gray-400">
                <p className="mb-4">
                  1. Microservice starts up and registers with Eureka server
                </p>
                <p className="mb-4">
                  2. Service sends periodic heartbeats to maintain registration
                </p>
                <p className="mb-4">
                  3. When service A needs to call service B, it queries Eureka for available instances
                </p>
                <p className="mb-4">
                  4. Eureka returns list of healthy service B instances
                </p>
                <p className="mb-4">
                  5. Service A uses client-side load balancer to select an instance
                </p>
                <p className="mb-4">
                  6. Request is made to the selected service B instance
                </p>
                <p className="mb-4">
                  7. If instance fails, load balancer automatically tries another instance
                </p>
                <p>
                  8. Failed instances are reported back to Eureka for removal from registry
                </p>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-semibold mb-4">High Availability & Scaling</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium mb-2">Eureka Server Clustering</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Multiple Eureka servers form a cluster for high availability.
                    Servers replicate registry data among themselves.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Service Scaling</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    New service instances automatically register and become available.
                    Load balancers distribute traffic across all healthy instances.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Zone Awareness</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Services can be grouped by availability zones for disaster recovery.
                    Traffic routing prefers local zone instances for lower latency.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Self-Preservation Mode</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Eureka enters self-preservation when network issues cause mass deregistrations.
                    Protects against false positives during network partitions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}