export default function Help() {
  return (
    <section id="help">

      <h2 className="text-3xl font-bold mb-6">
        🆘 Getting Help
      </h2>

      <p className="text-gray-300 max-w-3xl">

        If you face runtime issues check:

        • application.yml  
        • local database configuration  
        • RabbitMQ and Keycloak services  

      </p>

      <pre className="bg-black p-6 rounded-xl text-green-400 mt-4">
mvn spring-boot:run
      </pre>

    </section>
  )
}
