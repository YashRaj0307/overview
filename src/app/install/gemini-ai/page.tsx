import Navbar from "../../../components/Navbar"
import Sidebar from "../../../components/Sidebar"
import Footer from "../../../components/Footer"

export default function GeminiAIInstallPage() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-green-400">🤖 Gemini AI Integration Guide</h1>

            <div className="mb-8">
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                Google's Gemini AI provides intelligent workout recommendations and personalized fitness insights
                for QuickFitAI. This guide covers API setup, authentication, and integration with your Spring Boot application.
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
                    <strong>Requirements:</strong> Google Cloud Project, API Key, Java 11+
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🔑 Google Cloud Setup</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 1: Create Google Cloud Project</h3>
                    <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
                      <li>Go to <a href="https://console.cloud.google.com/" className="text-green-400 hover:underline">Google Cloud Console</a></li>
                      <li>Create a new project or select existing one</li>
                      <li>Enable the Vertex AI API</li>
                      <li>Note your Project ID</li>
                    </ol>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Step 2: Generate API Key</h3>
                    <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
                      <li>Go to APIs & Credentials → Credentials</li>
                      <li>Click "Create Credentials" → API Key</li>
                      <li>Copy and securely store your API key</li>
                      <li>Restrict the key to Vertex AI API only</li>
                    </ol>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">📦 Dependencies</h2>
                <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    Add Google Cloud AI dependencies to your Spring Boot project:
                  </p>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                    <code>{`<!-- Maven dependencies -->
<dependency>
    <groupId>com.google.cloud</groupId>
    <artifactId>google-cloud-aiplatform</artifactId>
    <version>3.25.0</version>
</dependency>

<dependency>
    <groupId>com.google.auth</groupId>
    <artifactId>google-auth-library-oauth2-http</artifactId>
    <version>1.20.0</version>
</dependency>`}</code>
                  </pre>

                  <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto mt-4">
                    <code>{`// Gradle dependencies
implementation 'com.google.cloud:google-cloud-aiplatform:3.25.0'
implementation 'com.google.auth:google-auth-library-oauth2-http:1.20.0'`}</code>
                  </pre>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">⚙️ Configuration</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Application Properties</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`# Gemini AI Configuration
gemini.api.key=your-api-key-here
gemini.project.id=your-project-id
gemini.location=us-central1
gemini.model.name=gemini-pro

# Optional: Rate limiting
gemini.requests.per.minute=60
gemini.requests.per.day=1000`}</code>
                    </pre>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Environment Variables (Recommended)</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`export GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account-key.json
export GEMINI_API_KEY=your-api-key-here
export GEMINI_PROJECT_ID=your-project-id`}</code>
                    </pre>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🔧 Service Implementation</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Gemini AI Service Class</h3>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto">
                      <code>{`@Service
public class GeminiAIService {

    @Value("\${gemini.api.key}")
    private String apiKey;

    @Value("\${gemini.project.id}")
    private String projectId;

    public String generateWorkoutRecommendation(UserProfile profile) {
        try {
            // Initialize Vertex AI
            VertexAI vertexAI = new VertexAI(projectId, "us-central1");

            // Create generative model
            GenerativeModel model = new GenerativeModel("gemini-pro", vertexAI);

            // Generate prompt
            String prompt = buildWorkoutPrompt(profile);

            // Generate response
            GenerateContentResponse response = model.generateContent(prompt);

            return response.getCandidates().get(0).getContent().getParts().get(0).getText();

        } catch (Exception e) {
            throw new RuntimeException("Failed to generate AI recommendation", e);
        }
    }

    private String buildWorkoutPrompt(UserProfile profile) {
        return String.format(
            "Generate a personalized workout plan for a %d year old %s with %s fitness level. " +
            "They have %s available equipment and %s minutes per session. " +
            "Focus on %s goals.",
            profile.getAge(), profile.getGender(), profile.getFitnessLevel(),
            profile.getEquipment(), profile.getSessionDuration(), profile.getGoals()
        );
    }
}`}</code>
                    </pre>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🎯 Usage Examples</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                    <h3 className="text-lg font-medium mb-3">Basic Recommendation</h3>
                    <pre className="bg-gray-800 text-green-400 p-3 rounded text-sm">
                      <code>{`@RestController
public class WorkoutController {

    @Autowired
    private GeminiAIService aiService;

    @PostMapping("/recommend")
    public ResponseEntity<String> getRecommendation(
            @RequestBody UserProfile profile) {

        String recommendation = aiService
            .generateWorkoutRecommendation(profile);

        return ResponseEntity.ok(recommendation);
    }
}`}</code>
                    </pre>
                  </div>

                  <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                    <h3 className="text-lg font-medium mb-3">Progress Tracking</h3>
                    <pre className="bg-gray-800 text-green-400 p-3 rounded text-sm">
                      <code>{`public String analyzeProgress(
            List<Workout> completedWorkouts) {

    String prompt = "Analyze this workout history and " +
        "suggest improvements: " + completedWorkouts;

    return aiService.generateAnalysis(prompt);
}`}</code>
                    </pre>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🧪 Testing</h2>
                <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-400 p-4">
                  <h3 className="text-lg font-medium mb-2">Test Gemini AI Integration</h3>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto mb-3">
                    <code>{`# Test API key
curl -X POST http://localhost:8080/api/workout/recommend \\
  -H "Content-Type: application/json" \\
  -d '{
    "age": 30,
    "gender": "male",
    "fitnessLevel": "intermediate",
    "equipment": "dumbbells,barbell",
    "sessionDuration": 45,
    "goals": "muscle gain"
  }'`}</code>
                  </pre>
                  <ul className="list-disc list-inside space-y-1 text-green-700 dark:text-green-300">
                    <li>API key is valid and has proper permissions</li>
                    <li>Vertex AI API is enabled in Google Cloud</li>
                    <li>Service can generate workout recommendations</li>
                    <li>Error handling works for API failures</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-green-400">🔒 Security Best Practices</h2>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 p-4">
                  <ul className="list-disc list-inside space-y-2 text-yellow-700 dark:text-yellow-300">
                    <li>Never commit API keys to version control</li>
                    <li>Use environment variables or secret management</li>
                    <li>Implement rate limiting to prevent API abuse</li>
                    <li>Validate and sanitize user inputs before sending to AI</li>
                    <li>Monitor API usage and costs</li>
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