import Navbar from "../../../components/Navbar"
import Sidebar from "../../../components/Sidebar"

export default function AIRecommendationsPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">🤖 AI-Powered Recommendations</h1>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Overview</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Intelligent workout recommendation system powered by Google's Gemini LLM that analyzes user activity patterns,
                fitness goals, and performance data to provide personalized workout suggestions and training plans.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">AI Capabilities</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>Personalized Workout Plans</li>
                  <li>Progress Analysis</li>
                  <li>Goal-Based Recommendations</li>
                  <li>Performance Optimization</li>
                  <li>Adaptive Training Programs</li>
                </ul>
              </div>

              <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Data Sources</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                  <li>Historical Activity Data</li>
                  <li>User Fitness Goals</li>
                  <li>Performance Metrics</li>
                  <li>Health & Fitness Profile</li>
                  <li>Training Preferences</li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">Implementation Details</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">1. Gemini AI Integration</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Integration with Google's Gemini 1.5 Pro model through REST API calls.
                    The AI service acts as a bridge between the microservices and Gemini API.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">2. Data Processing Pipeline</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    User data is aggregated and processed to create comprehensive fitness profiles.
                    Machine learning algorithms analyze patterns and generate insights before AI processing.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">3. Recommendation Engine</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Advanced prompt engineering creates context-aware queries for the AI model.
                    Recommendations are validated against safety guidelines and user constraints.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">4. Continuous Learning</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    User feedback on recommendations is collected and used to improve future suggestions.
                    The system learns from successful workout patterns and user preferences.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-semibold mb-4">AI Model Architecture</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium mb-2">Input Processing</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Raw user data is transformed into structured prompts that include:
                    fitness history, goals, current fitness level, preferences, and constraints.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Output Validation</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    AI-generated recommendations are validated for safety, feasibility,
                    and alignment with user's fitness goals before presentation.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-semibold mb-4">Recommendation Types</h2>
              <div className="space-y-4">
                <div className="border-l-4 border-green-400 pl-4">
                  <h3 className="text-lg font-medium mb-2">Daily Workout Plans</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Complete daily workout routines tailored to user's schedule, equipment availability,
                    and current fitness level with progression tracking.
                  </p>
                </div>

                <div className="border-l-4 border-blue-400 pl-4">
                  <h3 className="text-lg font-medium mb-2">Exercise Modifications</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Alternative exercises for injuries, equipment limitations, or skill level adjustments
                    while maintaining workout effectiveness.
                  </p>
                </div>

                <div className="border-l-4 border-purple-400 pl-4">
                  <h3 className="text-lg font-medium mb-2">Goal-Oriented Programs</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Long-term training programs for specific goals like weight loss, muscle gain,
                    endurance building, or sports performance.
                  </p>
                </div>

                <div className="border-l-4 border-orange-400 pl-4">
                  <h3 className="text-lg font-medium mb-2">Recovery & Rest Days</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Intelligent suggestions for rest periods, active recovery activities,
                    and when to push harder vs. when to recover.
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