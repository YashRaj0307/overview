import Navbar from "../../../components/Navbar"
import Sidebar from "../../../components/Sidebar"

export default function SpringBootInstallPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">🚀 Spring Boot Installation Guide</h1>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Overview</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Spring Boot is the foundation framework for all QuickFitAI microservices. This guide covers
                installation, setup, and configuration for development and production environments.
              </p>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Prerequisites</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Java Development Kit (JDK)</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">Spring Boot requires JDK 17 or higher.</p>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Ubuntu/Debian</p>
                    <p>sudo apt update</p>
                    <p>sudo apt install openjdk-17-jdk</p>
                    <p><br/># Verify installation</p>
                    <p>java -version</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Build Tools</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">Maven or Gradle for dependency management and building.</p>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Install Maven</p>
                    <p>sudo apt install maven</p>
                    <p><br/># Verify installation</p>
                    <p>mvn -version</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Spring Boot CLI Installation</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Using SDKMAN (Recommended)</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Install SDKMAN</p>
                    <p>curl -s "https://get.sdkman.io" | bash</p>
                    <p>source "$HOME/.sdkman/bin/sdkman-init.sh"</p>
                    <p><br/># Install Spring Boot CLI</p>
                    <p>sdk install springboot</p>
                    <p><br/># Verify installation</p>
                    <p>spring --version</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Manual Installation</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Download Spring Boot CLI</p>
                    <p>wget https://repo.spring.io/release/org/springframework/boot/spring-boot-cli/3.2.0/spring-boot-cli-3.2.0-bin.tar.gz</p>
                    <p><br/># Extract and setup</p>
                    <p>tar -xzf spring-boot-cli-3.2.0-bin.tar.gz</p>
                    <p>sudo mv spring-3.2.0 /opt/spring-boot-cli</p>
                    <p>export PATH=$PATH:/opt/spring-boot-cli/bin</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Creating a Spring Boot Project</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Using Spring Initializr</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    Visit <a href="https://start.spring.io" className="text-blue-400 hover:underline">https://start.spring.io</a> and configure:
                  </p>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 mb-4">
                    <li>Project: Maven Project</li>
                    <li>Language: Java</li>
                    <li>Spring Boot: 3.2.0</li>
                    <li>Dependencies: Web, Actuator, Config Client</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Using Spring Boot CLI</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p>spring init --dependencies=web,actuator,cloud-config-client my-microservice</p>
                    <p>cd my-microservice</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Project Structure</h2>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                <p>my-microservice/</p>
                <p>├── src/</p>
                <p>│   ├── main/</p>
                <p>│   │   ├── java/</p>
                <p>│   │   │   └── com/quickfitai/</p>
                <p>│   │   │       └── myservice/</p>
                <p>│   │   │           ├── MyServiceApplication.java</p>
                <p>│   │   │           ├── controller/</p>
                <p>│   │   │           ├── service/</p>
                <p>│   │   │           ├── repository/</p>
                <p>│   │   │           └── config/</p>
                <p>│   │   └── resources/</p>
                <p>│   │       ├── application.yml</p>
                <p>│   │       └── bootstrap.yml</p>
                <p>│   └── test/</p>
                <p>│       └── java/</p>
                <p>├── pom.xml</p>
                <p>└── README.md</p>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Configuration Files</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">bootstrap.yml</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
{`spring:
  application:
    name: my-microservice
  cloud:
    config:
      uri: http://localhost:8888
      fail-fast: true

eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/

management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics`}
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">application.yml</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <pre className="text-sm text-gray-800 dark:text-gray-200">
{`server:
  port: 8080

logging:
  level:
    com.quickfitai: DEBUG
  pattern:
    console: "%d{yyyy-MM-dd HH:mm:ss} - %msg%n"

spring:
  profiles:
    active: development`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-semibold mb-4">Running the Application</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Using Maven</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Development mode</p>
                    <p>./mvnw spring-boot:run</p>
                    <p><br/># Production build</p>
                    <p>./mvnw clean package</p>
                    <p>java -jar target/my-microservice-0.0.1-SNAPSHOT.jar</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Using IDE</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    Most IDEs (IntelliJ IDEA, Eclipse, VS Code) have built-in Spring Boot support.
                    Simply run the main application class.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Verification</h3>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded font-mono text-sm">
                    <p># Check if service is running</p>
                    <p>curl http://localhost:8080/actuator/health</p>
                    <p>&lt;br/&gt;# Should return: &#123;&quot;status&quot;:&quot;UP&quot;&#125;</p>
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