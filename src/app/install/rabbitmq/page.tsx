import Navbar from "../../../components/Navbar"
import Sidebar from "../../../components/Sidebar"

export default function RabbitMQInstallPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">🐰 RabbitMQ Installation Guide</h1>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Overview</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                RabbitMQ is the message broker that enables event-driven communication between QuickFitAI microservices.
                This guide covers installation, configuration, and management for development and production environments.
              </p>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Installation Methods</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Using Docker (Recommended for Development)</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Pull RabbitMQ image with management plugin</p>
                    <p>docker pull rabbitmq:3-management</p>
                    <p><br/># Run RabbitMQ container</p>
                    <p>docker run -d --name rabbitmq \</p>
                    <p>  -p 5672:5672 -p 15672:15672 \</p>
                    <p>  -e RABBITMQ_DEFAULT_USER=admin \</p>
                    <p>  -e RABBITMQ_DEFAULT_PASS=password \</p>
                    <p>  rabbitmq:3-management</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Ubuntu/Debian Installation</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Update package index</p>
                    <p>sudo apt update</p>
                    <p><br/># Install Erlang (RabbitMQ dependency)</p>
                    <p>sudo apt install erlang</p>
                    <p><br/># Add RabbitMQ repository</p>
                    <p>echo &quot;deb [signed-by=/usr/share/keyrings/rabbitmq.gpg] https://dl.cloudsmith.io/public/rabbitmq/rabbitmq-erlang/gpg.E495BB49CC4BBE5B.key&quot; | sudo gpg --dearmor &gt; /usr/share/keyrings/rabbitmq.gpg</p>
                    <p>echo "deb https://dl.cloudsmith.io/public/rabbitmq/rabbitmq-server/deb/ubuntu focal main" | sudo tee /etc/apt/sources.list.d/rabbitmq.list</p>
                    <p><br/># Install RabbitMQ</p>
                    <p>sudo apt update</p>
                    <p>sudo apt install rabbitmq-server</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">CentOS/RHEL Installation</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Install Erlang</p>
                    <p>sudo yum install erlang</p>
                    <p><br/># Download RabbitMQ</p>
                    <p>wget https://github.com/rabbitmq/rabbitmq-server/releases/download/v3.12.0/rabbitmq-server-3.12.0-1.el8.noarch.rpm</p>
                    <p><br/># Install RabbitMQ</p>
                    <p>sudo rpm -ivh rabbitmq-server-3.12.0-1.el8.noarch.rpm</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Service Management</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Starting RabbitMQ</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Systemd service (Ubuntu/CentOS)</p>
                    <p>sudo systemctl start rabbitmq-server</p>
                    <p>sudo systemctl enable rabbitmq-server</p>
                    <p><br/># Check status</p>
                    <p>sudo systemctl status rabbitmq-server</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Enable Management Plugin</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Enable web management interface</p>
                    <p>sudo rabbitmq-plugins enable rabbitmq_management</p>
                    <p><br/># The management interface will be available at:</p>
                    <p># http://localhost:15672</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">User Management</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Create Admin User</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Create admin user</p>
                    <p>sudo rabbitmqctl add_user admin password</p>
                    <p><br/># Set admin permissions</p>
                    <p>sudo rabbitmqctl set_user_tags admin administrator</p>
                    <p><br/># Grant permissions</p>
                    <p>sudo rabbitmqctl set_permissions -p / admin ".*" ".*" ".*"</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Application User</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Create application user</p>
                    <p>sudo rabbitmqctl add_user quickfitai_app quickfitai_pass</p>
                    <p><br/># Set permissions for application</p>
                    <p>sudo rabbitmqctl set_permissions -p / quickfitai_app ".*" ".*" ".*"</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Configuration</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Environment Variables</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
{`# RabbitMQ Environment Variables
RABBITMQ_DEFAULT_USER=admin
RABBITMQ_DEFAULT_PASS=password
RABBITMQ_DEFAULT_VHOST=/

# Memory and Disk Limits
RABBITMQ_VM_MEMORY_HIGH_WATERMARK=0.6
RABBITMQ_DISK_FREE_LIMIT=1GB`}
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">rabbitmq.conf</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
{`# /etc/rabbitmq/rabbitmq.conf
listeners.tcp.default = 5672
management.tcp.port = 15672

# Security
ssl_options.verify = verify_peer
ssl_options.fail_if_no_peer_cert = false

# Clustering (for production)
cluster_formation.peer_discovery_backend = rabbit_peer_discovery_k8s
cluster_formation.k8s.host = kubernetes.default.svc.cluster.local`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Queue Configuration</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Exchange Types</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">QuickFitAI uses different exchange types for various event types:</p>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    <li><strong>Direct Exchange:</strong> For point-to-point messaging (activity events)</li>
                    <li><strong>Topic Exchange:</strong> For pub/sub with routing keys (user notifications)</li>
                    <li><strong>Fanout Exchange:</strong> For broadcast messaging (system announcements)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Queue Setup</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Create exchanges</p>
                    <p>rabbitmqadmin declare exchange name=quickfitai.direct type=direct</p>
                    <p>rabbitmqadmin declare exchange name=quickfitai.topic type=topic</p>
                    <p><br/># Create queues</p>
                    <p>rabbitmqadmin declare queue name=activity.events durable=true</p>
                    <p>rabbitmqadmin declare queue name=ai.recommendations durable=true</p>
                    <p><br/># Create bindings</p>
                    <p>rabbitmqadmin declare binding source=quickfitai.direct destination=activity.events routing_key=activity</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-semibold mb-4">Monitoring & Troubleshooting</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Management Interface</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    Access the web management interface at <code>http://localhost:15672</code> to monitor queues, connections, and exchanges.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Common Commands</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Check service status</p>
                    <p>sudo rabbitmqctl status</p>
                    <p><br/># List queues</p>
                    <p>sudo rabbitmqctl list_queues name messages consumers</p>
                    <p><br/># List exchanges</p>
                    <p>sudo rabbitmqctl list_exchanges</p>
                    <p><br/># View logs</p>
                    <p>sudo tail -f /var/log/rabbitmq/rabbit@localhost.log</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Troubleshooting</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    <li><strong>Connection refused:</strong> Check if RabbitMQ is running and ports are open</li>
                    <li><strong>Authentication failed:</strong> Verify username/password and permissions</li>
                    <li><strong>High memory usage:</strong> Monitor memory watermark settings</li>
                    <li><strong>Messages not consumed:</strong> Check consumer connections and queue bindings</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}