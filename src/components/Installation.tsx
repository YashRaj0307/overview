export default function Installation() {
  return (
    <section id="install" className="py-16 px-6">

      <h2 className="text-3xl font-bold mb-6 text-center text-gray-900 dark:text-white">
        🛠️ Installation
      </h2>

      <pre className="bg-gray-900 dark:bg-black p-6 rounded-xl text-green-400 max-w-2xl mx-auto overflow-x-auto">

{`Prerequisites

Java 17+
Maven 3.9+
Docker

Run Services

mvn spring-boot:run

Postgres:
jdbc:postgresql://localhost:5432/fitness_db

MongoDB:
mongodb://localhost:27017/fitnessactivity
`}

      </pre>

    </section>
  )
}
