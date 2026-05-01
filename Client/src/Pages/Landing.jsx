import Navbar from "../SubPages/For Landing/Navbar"

import LookBook from "../SubPages/For Landing/LookBook"
import Hero from "../SubPages/For Landing/Hero"
import Trending from "../SubPages/For Landing/Trending"
import About from "../SubPages/For Landing/About"
import Footer from "../SubPages/For Landing/Footer"

const Landing = () => {
  return (
    <section id="Landing">
        <Navbar />
        <Hero />
        <LookBook />
        <Trending />
        <About />
        <Footer />
    </section>
  )
}

export default Landing;