import Navbar from "../../../components/Navbar"
import Sidebar from "../../../components/Sidebar"

export default function ActivityTrackingPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">🏃 Activity Tracking</h1>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Overview</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Comprehensive fitness activity monitoring system that tracks workout sessions, calculates calories burned,
                measures performance metrics, and provides detailed analytics for users to monitor their fitness progress.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Tracking Metrics</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>Duration & Distance</li>
                  <li>Calories Burned</li>
                  <li>Heart Rate Zones</li>
                  <li>Workout Intensity</li>
                  <li>Performance Analytics</li>
                </ul>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Supported Activities</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>Running & Jogging</li>
                  <li>Cycling</li>
                  <li>Weight Training</li>
                  <li>Cardio Exercises</li>
                  <li>Custom Workouts</li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Implementation Details</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">1. Activity Data Collection</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Real-time data collection from various sources including mobile apps, wearables,
                    and manual entry. Data is validated and normalized before storage.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">2. Calorie Calculation Engine</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Advanced algorithm using MET (Metabolic Equivalent of Task) values, user weight,
                    age, and activity intensity to calculate accurate calorie expenditure.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">3. Performance Analytics</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Machine learning algorithms analyze workout patterns, track progress over time,
                    and provide insights into training effectiveness and improvement areas.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">4. Data Storage & Retrieval</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Activity data stored in MongoDB with time-series optimization for fast queries.
                    Historical data is aggregated for trend analysis and reporting.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Integration Points</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium mb-2">Wearable Devices</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Integration with popular fitness trackers and smartwatches via APIs.
                    Automatic sync of activity data from devices like Fitbit, Garmin, and Apple Watch.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Mobile Applications</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Native mobile apps for iOS and Android with GPS tracking,
                    offline data collection, and seamless cloud synchronization.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-semibold mb-4">Data Flow Architecture</h2>
              <div className="text-gray-600 dark:text-gray-400">
                <p className="mb-4">
                  1. Activity data captured from multiple sources (mobile app, wearables, manual entry)
                </p>
                <p className="mb-4">
                  2. Data validation and normalization in the Activity Service
                </p>
                <p className="mb-4">
                  3. Calorie calculation using user profile and activity metadata
                </p>
                <p className="mb-4">
                  4. Real-time publishing to RabbitMQ for event-driven processing
                </p>
                <p className="mb-4">
                  5. Storage in MongoDB with indexing for fast retrieval
                </p>
                <p className="mb-4">
                  6. Analytics processing for performance insights
                </p>
                <p>
                  7. Data aggregation for dashboard and reporting views
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}