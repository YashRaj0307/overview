import Navbar from "../../../components/Navbar"
import Sidebar from "../../../components/Sidebar"

export default function SecureAuthPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">🔐 Secure Authentication</h1>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Overview</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                QuickFitAI implements robust authentication and authorization using Keycloak as the identity provider,
                integrated with OAuth2 and Google Login for seamless user experience.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Key Components</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>Keycloak Identity Provider</li>
                  <li>OAuth2 Integration</li>
                  <li>Google OAuth Login</li>
                  <li>JWT Token Management</li>
                  <li>Role-Based Access Control</li>
                </ul>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Security Features</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>Stateless Authentication</li>
                  <li>Token Expiration Handling</li>
                  <li>Secure Password Policies</li>
                  <li>Multi-Factor Authentication</li>
                  <li>Session Management</li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Implementation Details</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">1. Keycloak Server Setup</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Keycloak is configured as a separate service with realms, clients, and user management.
                    The server handles user registration, login, and token issuance.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">2. Spring Security Integration</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Each microservice uses Spring Security with OAuth2 resource server configuration.
                    JWT tokens are validated at the gateway level and passed to downstream services.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">3. Google OAuth Integration</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Google OAuth2 is configured as an identity provider in Keycloak, allowing users to
                    authenticate using their Google accounts seamlessly.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">4. Token Management</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    JWT tokens contain user information and roles. Tokens are validated on each request
                    and refreshed automatically before expiration.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-semibold mb-4">Architecture Flow</h2>
              <div className="text-gray-600 dark:text-gray-400">
                <p className="mb-4">
                  1. User initiates login through the frontend application
                </p>
                <p className="mb-4">
                  2. Request is redirected to Keycloak authentication server
                </p>
                <p className="mb-4">
                  3. User authenticates via Keycloak or Google OAuth
                </p>
                <p className="mb-4">
                  4. Keycloak issues JWT access and refresh tokens
                </p>
                <p className="mb-4">
                  5. Tokens are stored securely in the client application
                </p>
                <p className="mb-4">
                  6. Subsequent API requests include the JWT token in Authorization header
                </p>
                <p className="mb-4">
                  7. API Gateway validates the token and forwards the request
                </p>
                <p>
                  8. Microservices receive authenticated user context
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}