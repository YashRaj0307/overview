import Navbar from "../../../components/Navbar"
import Sidebar from "../../../components/Sidebar"
import Footer from "../../../components/Footer"

export default function DockerInstallPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">🐳 Docker Installation Guide</h1>

            <div className="mb-8">
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                Docker is essential for containerizing QuickFitAI microservices, ensuring consistent deployment
                across development, testing, and production environments. This guide covers Docker installation and basic usage.
              </p>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-400 p-4 mb-8">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    <strong>System Requirements:</strong> 64-bit processor, 4GB RAM minimum, virtualization enabled
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🪟 Windows Installation</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 1: Download Docker Desktop</h3>
                    <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
                      <li>Visit <a href="https://www.docker.com/products/docker-desktop/" className="text-green-400 hover:underline">Docker Desktop</a></li>
                      <li>Download the Windows installer</li>
                      <li>Ensure WSL 2 is enabled or install it if needed</li>
                      <li>Run the installer as Administrator</li>
                    </ol>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 2: Enable WSL 2</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Open PowerShell as Administrator
dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart
dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart

# Restart your computer, then run:
wsl --set-default-version 2`}</code>
                    </pre>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 3: Verify Installation</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Test Docker installation
docker --version
docker run hello-world`}</code>
                    </pre>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🐧 Ubuntu/Debian Installation</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 1: Update System</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Update package index
sudo apt-get update

# Install required packages
sudo apt-get install \\
    ca-certificates \\
    curl \\
    gnupg \\
    lsb-release`}</code>
                    </pre>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 2: Add Docker GPG Key</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Add Docker's official GPG key
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg`}</code>
                    </pre>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 3: Add Repository</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Add Docker repository
echo \\
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \\
  $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null`}</code>
                    </pre>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 4: Install Docker</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Install Docker Engine
sudo apt-get update
sudo apt-get install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# Start Docker service
sudo systemctl start docker
sudo systemctl enable docker`}</code>
                    </pre>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">👥 User Permissions</h2>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 p-4">
                  <h3 className="text-lg font-medium mb-2">Add User to Docker Group</h3>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto mb-3">
                    <code>{`# Add your user to the docker group
sudo usermod -aG docker $USER

# Apply group changes (or log out and back in)
newgrp docker

# Test without sudo
docker run hello-world`}</code>
                  </pre>
                  <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                    <strong>Security Note:</strong> Adding users to the docker group grants them root-equivalent privileges.
                    Only do this for trusted users in development environments.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🐳 Docker Compose Installation</h2>
                <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    Docker Compose is essential for running multi-container QuickFitAI applications:
                  </p>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                    <code>{`# Check if Docker Compose is installed
docker compose version

# If not installed, install it:
sudo apt-get install docker-compose-plugin

# Or install standalone version:
sudo curl -L "https://github.com/docker/compose/releases/download/v2.24.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose`}</code>
                  </pre>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🚀 QuickFitAI Docker Setup</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Sample docker-compose.yml</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`version: '3.8'
services:
  mongodb:
    image: mongo:latest
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: password
    volumes:
      - mongodb_data:/data/db

  rabbitmq:
    image: rabbitmq:3-management
    ports:
      - "5672:5672"
      - "15672:15672"
    environment:
      RABBITMQ_DEFAULT_USER: admin
      RABBITMQ_DEFAULT_PASS: password

  eureka:
    image: your-registry/quickfitai-eureka:latest
    ports:
      - "8761:8761"

volumes:
  mongodb_data:`}</code>
                    </pre>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Run QuickFitAI Stack</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Start all services
docker compose up -d

# View running containers
docker compose ps

# View logs
docker compose logs -f

# Stop all services
docker compose down`}</code>
                    </pre>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🧪 Testing Docker Installation</h2>
                <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-400 p-4">
                  <h3 className="text-lg font-medium mb-2">Verification Commands</h3>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto mb-3">
                    <code>{`# Check Docker version
docker --version

# Check Docker Compose version
docker compose version

# Test basic functionality
docker run --rm hello-world

# Check system info
docker system info`}</code>
                  </pre>
                  <ul className="list-disc list-inside space-y-1 text-green-700 dark:text-green-300">
                    <li>Docker daemon is running</li>
                    <li>User has proper permissions</li>
                    <li>Docker Compose is installed</li>
                    <li>Basic container operations work</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🔧 Troubleshooting</h2>
                <div className="space-y-4">
                  <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-400 p-4">
                    <h3 className="text-lg font-medium mb-2">Common Issues</h3>
                    <ul className="list-disc list-inside space-y-2 text-red-700 dark:text-red-300">
                      <li><strong>Permission denied:</strong> Add user to docker group or use sudo</li>
                      <li><strong>WSL 2 not enabled:</strong> Enable virtualization in BIOS</li>
                      <li><strong>Port conflicts:</strong> Check if ports 8080, 27017, etc. are available</li>
                      <li><strong>Memory issues:</strong> Increase Docker Desktop memory allocation</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Useful Commands</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Clean up unused resources
docker system prune -a

# View container logs
docker logs <container-name>

# Access running container
docker exec -it <container-name> bash

# Stop all running containers
docker stop $(docker ps -aq)`}</code>
                    </pre>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </main>
  )
}