import Navbar from "../../../components/Navbar"
import Sidebar from "../../../components/Sidebar"

export default function EurekaInstallPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">🔍 Eureka Installation Guide</h1>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Overview</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Netflix Eureka is the service discovery server used in QuickFitAI for dynamic service registration
                and discovery. This guide covers setting up Eureka Server and configuring client services.
              </p>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Eureka Server Setup</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Create Eureka Server Project</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    Use Spring Initializr to create a new Spring Boot project with Eureka Server dependency.
                  </p>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Using Spring Boot CLI</p>
                    <p>spring init --dependencies=eureka-server eureka-server</p>
                    <p>cd eureka-server</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Enable Eureka Server</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
{`// EurekaServerApplication.java
@SpringBootApplication
@EnableEurekaServer
public class EurekaServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(EurekaServerApplication.class, args);
    }
}`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Configuration</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">application.yml</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
{`server:
  port: 8761

eureka:
  instance:
    hostname: localhost
  client:
    register-with-eureka: false
    fetch-registry: false
    service-url:
      defaultZone: http://localhost:8761/eureka/

spring:
  application:
    name: eureka-server

logging:
  level:
    com.netflix.eureka: OFF
    com.netflix.discovery: OFF`}
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Production Configuration</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
{`eureka:
  server:
    enable-self-preservation: true
    renewal-percent-threshold: 0.85
    renewal-threshold-update-interval-ms: 900000
    peer-eureka-nodes-update-interval-ms: 600000

  instance:
    lease-renewal-interval-in-seconds: 30
    lease-expiration-duration-in-seconds: 90

  client:
    registry-fetch-interval-seconds: 30`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">High Availability Setup</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Peer Awareness Configuration</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
{`# eureka-server-1 application.yml
server:
  port: 8761

eureka:
  instance:
    hostname: eureka-server-1
  client:
    service-url:
      defaultZone: http://eureka-server-2:8762/eureka/,http://eureka-server-3:8763/eureka/

---
# eureka-server-2 application.yml
server:
  port: 8762

eureka:
  instance:
    hostname: eureka-server-2
  client:
    service-url:
      defaultZone: http://eureka-server-1:8761/eureka/,http://eureka-server-3:8763/eureka/

---
# eureka-server-3 application.yml
server:
  port: 8763

eureka:
  instance:
    hostname: eureka-server-3
  client:
    service-url:
      defaultZone: http://eureka-server-1:8761/eureka/,http://eureka-server-2:8762/eureka/`}
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Load Balancer Configuration</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    Configure a load balancer (nginx, haproxy, or cloud load balancer) to distribute requests
                    across Eureka server instances.
                  </p>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
{`# nginx.conf
upstream eureka-cluster {
    server eureka-server-1:8761;
    server eureka-server-2:8762;
    server eureka-server-3:8763;
}

server {
    listen 80;
    location / {
        proxy_pass http://eureka-cluster;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Client Configuration</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Add Eureka Client Dependency</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
{`<!-- pom.xml -->
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-netflix-eureka-client</artifactId>
</dependency>`}
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Enable Eureka Client</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
{`// MicroserviceApplication.java
@SpringBootApplication
@EnableEurekaClient
public class MicroserviceApplication {
    public static void main(String[] args) {
        SpringApplication.run(MicroserviceApplication.class, args);
    }
}`}
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Client Configuration</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
{`eureka:
  instance:
    prefer-ip-address: true
    lease-renewal-interval-in-seconds: 30
    lease-expiration-duration-in-seconds: 90
  client:
    register-with-eureka: true
    fetch-registry: true
    service-url:
      defaultZone: http://localhost:8761/eureka/

spring:
  application:
    name: activity-service`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Service Registration</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Health Check Configuration</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
{`eureka:
  instance:
    health-check-url-path: /actuator/health
    status-page-url-path: /actuator/info
    home-page-url: /

management:
  endpoint:
    health:
      show-details: always
  endpoints:
    web:
      exposure:
        include: health,info,metrics`}
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Metadata Configuration</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
{`eureka:
  instance:
    metadata-map:
      version: 1.0.0
      environment: production
      zone: us-east-1a
    instance-id: &#36;&#123;spring.application.name&#125;&#58;&#36;&#123;random.int&#125;`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-semibold mb-4">Monitoring & Troubleshooting</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Eureka Dashboard</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    Access the Eureka dashboard at <code>http://localhost:8761</code> to view registered services,
                    their status, and health information.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Common Issues</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    <li><strong>Service not registering:</strong> Check network connectivity and Eureka server URL</li>
                    <li><strong>Self-preservation mode:</strong> Occurs when too many services deregister, protects against network issues</li>
                    <li><strong>Heartbeat failures:</strong> Ensure lease renewal interval is appropriate for your environment</li>
                    <li><strong>Zone awareness:</strong> Configure properly for multi-zone deployments</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Debug Commands</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Check registered services via REST API</p>
                    <p>curl http://localhost:8761/eureka/apps</p>
                    <p><br/># View specific service details</p>
                    <p>curl http://localhost:8761/eureka/apps/ACTIVITY-SERVICE</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}