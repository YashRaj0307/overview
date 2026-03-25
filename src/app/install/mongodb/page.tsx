import Navbar from "../../../components/Navbar"
import Sidebar from "../../../components/Sidebar"
import Footer from "../../../components/Footer"

export default function MongoDBInstallPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">🍃 MongoDB Installation Guide</h1>

            <div className="mb-8">
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                MongoDB is a powerful NoSQL document database that provides flexibility and scalability for storing
                QuickFitAI's user data, activity logs, and AI recommendations. This guide covers installation and configuration.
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
                    <strong>System Requirements:</strong> 4GB RAM minimum, 10GB storage recommended
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🐳 Docker Installation (Recommended)</h2>
                <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    Run MongoDB in a Docker container for easy setup and management:
                  </p>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                    <code>{`# Run MongoDB with authentication
docker run -d \\
  --name mongodb \\
  -p 27017:27017 \\
  -e MONGO_INITDB_ROOT_USERNAME=admin \\
  -e MONGO_INITDB_ROOT_PASSWORD=password \\
  -v mongodb_data:/data/db \\
  mongo:latest

# Verify it's running
docker ps | grep mongodb`}</code>
                  </pre>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">📦 Ubuntu/Debian Installation</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 1: Import MongoDB GPG Key</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Import the MongoDB public GPG key
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | \\
   sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg \\
   --dearmor`}</code>
                    </pre>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 2: Add MongoDB Repository</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Add MongoDB repository to sources
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list`}</code>
                    </pre>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 3: Install MongoDB</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Update package list and install
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB service
sudo systemctl start mongod
sudo systemctl enable mongod`}</code>
                    </pre>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🪟 Windows Installation</h2>
                <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                  <ol className="list-decimal list-inside space-y-3 text-gray-700 dark:text-gray-300">
                    <li>Download MongoDB Community Server from <a href="https://www.mongodb.com/try/download/community" className="text-green-400 hover:underline">mongodb.com</a></li>
                    <li>Run the MSI installer as Administrator</li>
                    <li>Choose "Complete" installation</li>
                    <li>Install MongoDB as a Service</li>
                    <li>Add MongoDB bin directory to PATH</li>
                  </ol>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto mt-4">
                    <code>{`# Start MongoDB service
net start MongoDB

# Or run manually
"C:\\Program Files\\MongoDB\\Server\\7.0\\bin\\mongod.exe"`}</code>
                  </pre>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🔐 Security Configuration</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Enable Authentication</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Connect to MongoDB shell
mongosh

# Switch to admin database
use admin

# Create admin user
db.createUser({
  user: "admin",
  pwd: "securepassword",
  roles: ["userAdminAnyDatabase", "dbAdminAnyDatabase", "readWriteAnyDatabase"]
})

# Exit and restart with authentication
exit`}</code>
                    </pre>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Update MongoDB Configuration</h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-2">
                      Edit <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">/etc/mongod.conf</code> (Linux) or <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">mongod.cfg</code> (Windows):
                    </p>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`security:
  authorization: enabled

# For Docker, add to your run command:
# -e MONGO_INITDB_ROOT_USERNAME=admin
# -e MONGO_INITDB_ROOT_PASSWORD=securepassword`}</code>
                    </pre>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🔗 QuickFitAI Integration</h2>
                <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    Configure your Spring Boot application to connect to MongoDB:
                  </p>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                    <code>{`# application.properties or application.yml
spring.data.mongodb.host=localhost
spring.data.mongodb.port=27017
spring.data.mongodb.database=quickfitai
spring.data.mongodb.username=admin
spring.data.mongodb.password=securepassword

# For Docker connection:
spring.data.mongodb.uri=mongodb://admin:securepassword@localhost:27017/quickfitai?authSource=admin`}</code>
                  </pre>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🧪 Testing Connection</h2>
                <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-400 p-4">
                  <h3 className="text-lg font-medium mb-2">Verify MongoDB Installation</h3>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto mb-3">
                    <code>{`# Test connection
mongosh mongodb://admin:securepassword@localhost:27017/quickfitai?authSource=admin

# Create test database
use quickfitai
db.users.insertOne({name: "test", email: "test@example.com"})
db.users.find()`}</code>
                  </pre>
                  <ul className="list-disc list-inside space-y-1 text-green-700 dark:text-green-300">
                    <li>MongoDB service is running</li>
                    <li>Authentication is working</li>
                    <li>QuickFitAI database can be created</li>
                    <li>Spring Boot can connect successfully</li>
                  </ul>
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