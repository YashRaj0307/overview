import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Overview from "../components/Overview"
import Footer from "../components/Footer"
import Sidebar from "../components/Sidebar"

export default function Home() {
  return (
    <main className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <div className="flex-1 ml-64">
          <Hero/>
          <Overview/>
          <Footer/>
        </div>
      </div>
    </main>
  )
}
