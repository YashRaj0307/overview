export default function TechStack() {
  return (
    <section id="stack" className="py-16 px-6">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-900 dark:text-white">
        Technology Stack
      </h2>

      <div className="grid md:grid-cols-4 gap-6">

        <a href="https://spring.io/projects/spring-boot" target="_blank" rel="noopener noreferrer" className="bg-slate-800 dark:bg-slate-700 p-6 rounded-xl hover:bg-slate-700 dark:hover:bg-slate-600 transition-colors text-center text-white">
          Spring Boot
        </a>
        <a href="https://www.mongodb.com/" target="_blank" rel="noopener noreferrer" className="bg-slate-800 dark:bg-slate-700 p-6 rounded-xl hover:bg-slate-700 dark:hover:bg-slate-600 transition-colors text-center text-white">
          MongoDB
        </a>
        <a href="https://www.postgresql.org/" target="_blank" rel="noopener noreferrer" className="bg-slate-800 dark:bg-slate-700 p-6 rounded-xl hover:bg-slate-700 dark:hover:bg-slate-600 transition-colors text-center text-white">
          PostgreSQL
        </a>
        <a href="https://www.rabbitmq.com/" target="_blank" rel="noopener noreferrer" className="bg-slate-800 dark:bg-slate-700 p-6 rounded-xl hover:bg-slate-700 dark:hover:bg-slate-600 transition-colors text-center text-white">
          RabbitMQ
        </a>
        <a href="https://www.keycloak.org/" target="_blank" rel="noopener noreferrer" className="bg-slate-800 dark:bg-slate-700 p-6 rounded-xl hover:bg-slate-700 dark:hover:bg-slate-600 transition-colors text-center text-white">
          Keycloak
        </a>
        <a href="https://ai.google.dev/" target="_blank" rel="noopener noreferrer" className="bg-slate-800 dark:bg-slate-700 p-6 rounded-xl hover:bg-slate-700 dark:hover:bg-slate-600 transition-colors text-center text-white">
          Gemini AI
        </a>
        <a href="https://www.docker.com/" target="_blank" rel="noopener noreferrer" className="bg-slate-800 dark:bg-slate-700 p-6 rounded-xl hover:bg-slate-700 dark:hover:bg-slate-600 transition-colors text-center text-white">
          Docker
        </a>
        <a href="https://nextjs.org/" target="_blank" rel="noopener noreferrer" className="bg-slate-800 dark:bg-slate-700 p-6 rounded-xl hover:bg-slate-700 dark:hover:bg-slate-600 transition-colors text-center text-white">
          React + Next.js
        </a>

      </div>
    </section>
  )
}
