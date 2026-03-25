import Navbar from "../../../components/Navbar"
import Sidebar from "../../../components/Sidebar"

export default function EventDrivenArchitecturePage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">⚡ Event-Driven Architecture</h1>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Overview</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Asynchronous communication system using RabbitMQ message broker to enable loose coupling between microservices,
                ensuring scalability, reliability, and real-time data processing across the QuickFitAI platform.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Core Components</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>RabbitMQ Message Broker</li>
                  <li>Event Publishers</li>
                  <li>Event Consumers</li>
                  <li>Message Queues</li>
                  <li>Dead Letter Queues</li>
                </ul>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Benefits</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>Loose Coupling</li>
                  <li>High Scalability</li>
                  <li>Fault Tolerance</li>
                  <li>Asynchronous Processing</li>
                  <li>Real-time Capabilities</li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Implementation Details</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">1. Message Broker Setup</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    RabbitMQ cluster deployment with high availability configuration.
                    Exchanges, queues, and bindings configured for different event types.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">2. Event Publishing</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Microservices publish events using Spring AMQP. Events include user activities,
                    workout completions, AI recommendations, and system notifications.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">3. Event Consumption</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Event listeners consume messages asynchronously. Dead letter queues handle
                    failed message processing with retry mechanisms.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">4. Event Sourcing</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    All domain events are stored for audit trails and system reconstruction.
                    Event store enables temporal queries and system debugging.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Event Types & Flows</h2>
              <div className="space-y-4">
                <div className="border-l-4 border-green-400 pl-4">
                  <h3 className="text-lg font-medium mb-2">User Activity Events</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Workout started, exercise completed, calories burned, heart rate data.
                    Consumed by analytics service for performance tracking.
                  </p>
                </div>

                <div className="border-l-4 border-blue-400 pl-4">
                  <h3 className="text-lg font-medium mb-2">AI Recommendation Events</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    New workout suggestions generated, user feedback received.
                    Triggers notification service for user alerts.
                  </p>
                </div>

                <div className="border-l-4 border-purple-400 pl-4">
                  <h3 className="text-lg font-medium mb-2">System Health Events</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Service status changes, performance metrics, error conditions.
                    Monitored by operations dashboard for system reliability.
                  </p>
                </div>

                <div className="border-l-4 border-orange-400 pl-4">
                  <h3 className="text-lg font-medium mb-2">User Profile Events</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Profile updates, goal changes, preference modifications.
                    Triggers AI service to recalculate recommendations.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-semibold mb-4">Fault Tolerance & Reliability</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium mb-2">Circuit Breaker Pattern</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Prevents cascade failures by monitoring service health and temporarily
                    stopping requests to failing services.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Message Persistence</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Critical messages are persisted to disk to survive broker restarts.
                    Message acknowledgments ensure delivery guarantees.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Retry Mechanisms</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Failed message processing triggers exponential backoff retry logic
                    before moving messages to dead letter queues.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Monitoring & Alerting</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Comprehensive monitoring of queue depths, message rates, and processing times
                    with automated alerts for system issues.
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