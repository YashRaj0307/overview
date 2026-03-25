import Navbar from "../../../components/Navbar"
import Sidebar from "../../../components/Sidebar"

export default function UserManagementPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">👤 User Management</h1>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Overview</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Comprehensive user profile management system that handles user registration, profile updates,
                preferences, and data privacy settings within the QuickFitAI platform.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Core Features</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>User Registration & Onboarding</li>
                  <li>Profile Information Management</li>
                  <li>Privacy Settings & Data Control</li>
                  <li>Account Preferences</li>
                  <li>User Data Export/Deletion</li>
                </ul>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Data Management</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>GDPR Compliance</li>
                  <li>Data Retention Policies</li>
                  <li>User Consent Management</li>
                  <li>Profile Data Validation</li>
                  <li>Account Deactivation</li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Implementation Details</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">1. User Profile Service</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Dedicated microservice handling all user-related operations including profile CRUD operations,
                    preference management, and data privacy controls.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">2. Data Storage Architecture</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    User data is stored in MongoDB with proper indexing for fast retrieval.
                    Sensitive data is encrypted and follows data minimization principles.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">3. Privacy & Compliance</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Implements GDPR requirements with user consent management, data export capabilities,
                    and right to erasure functionality.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">4. Integration with Authentication</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Seamlessly integrates with Keycloak for user identity management while maintaining
                    separate profile data for fitness-specific information.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-semibold mb-4">User Journey</h2>
              <div className="text-gray-600 dark:text-gray-400">
                <p className="mb-4">
                  1. User registers through Keycloak authentication system
                </p>
                <p className="mb-4">
                  2. Initial profile setup with basic fitness information
                </p>
                <p className="mb-4">
                  3. Progressive profile completion with goals and preferences
                </p>
                <p className="mb-4">
                  4. Ongoing profile updates and data management
                </p>
                <p className="mb-4">
                  5. Privacy settings and data control options
                </p>
                <p>
                  6. Account management and deactivation options
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}