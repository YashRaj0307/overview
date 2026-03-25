import Navbar from "../../../components/Navbar"
import Sidebar from "../../../components/Sidebar"
import Footer from "../../../components/Footer"

export default function KeycloakInstallPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">🗝️ Keycloak Installation Guide</h1>

            <div className="mb-8">
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                Keycloak is an open-source identity and access management solution that provides secure authentication
                and authorization for your applications. This guide will help you set up Keycloak for QuickFitAI.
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
                    <strong>Prerequisites:</strong> Java 11+, Docker (recommended for quick setup)
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🚀 Quick Start with Docker</h2>
                <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    The fastest way to get Keycloak running is using Docker:
                  </p>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                    <code>{`# Pull and run Keycloak
docker run -p 8080:8080 -e KEYCLOAK_ADMIN=admin -e KEYCLOAK_ADMIN_PASSWORD=admin quay.io/keycloak/keycloak:latest start-dev

# Access Keycloak admin console at: http://localhost:8080
# Username: admin
# Password: admin`}</code>
                  </pre>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">📦 Manual Installation</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 1: Download Keycloak</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Download the latest Keycloak release
wget https://github.com/keycloak/keycloak/releases/download/22.0.1/keycloak-22.0.1.zip
unzip keycloak-22.0.1.zip
cd keycloak-22.0.1`}</code>
                    </pre>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 2: Start Keycloak</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Start Keycloak in development mode
./bin/kc.sh start-dev --http-port=8080

# For production, use:
# ./bin/kc.sh start`}</code>
                    </pre>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">⚙️ Configuration</h2>
                <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="text-lg font-medium mb-3">Create QuickFitAI Realm</h3>
                  <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
                    <li>Access the admin console at <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">http://localhost:8080</code></li>
                    <li>Login with admin/admin credentials</li>
                    <li>Click "Create realm" in the top-left dropdown</li>
                    <li>Name it "quickfitai" and click Create</li>
                  </ol>
                </div>

                <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mt-4">
                  <h3 className="text-lg font-medium mb-3">Create Client</h3>
                  <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
                    <li>Go to Clients → Create client</li>
                    <li>Client ID: "quickfitai-client"</li>
                    <li>Client type: OpenID Connect</li>
                    <li>Capability config: Standard flow, Direct access grants</li>
                    <li>Login settings: Valid redirect URIs: "http://localhost:3000/*"</li>
                  </ol>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🔗 Integration with QuickFitAI</h2>
                <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    Add these environment variables to your Spring Boot application:
                  </p>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                    <code>{`# Keycloak Configuration
KEYCLOAK_URL=http://localhost:8080
KEYCLOAK_REALM=quickfitai
KEYCLOAK_CLIENT_ID=quickfitai-client
KEYCLOAK_CLIENT_SECRET=your-client-secret-here`}</code>
                  </pre>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🧪 Testing</h2>
                <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-400 p-4">
                  <h3 className="text-lg font-medium mb-2">Verify Installation</h3>
                  <ul className="list-disc list-inside space-y-1 text-green-700 dark:text-green-300">
                    <li>Admin console accessible at http://localhost:8080</li>
                    <li>QuickFitAI realm created</li>
                    <li>Client configured with correct redirect URIs</li>
                    <li>Users can authenticate through Keycloak</li>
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