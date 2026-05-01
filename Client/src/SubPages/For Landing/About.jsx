import { ArrowRight } from "lucide-react"

const About = () => {
  return (
    <section id='About'>
        <div className="w-1/3">
            <h1 className="text-7xl font-bold">BUILT FOR <br /> THE <span className="text-mauve-700">VOID</span></h1>
            <p>At KINETIC MONOLITH, we believe that the garments of the future should be as resilient as the souls who wear them. Founded in the intersection of digital brutalism and high-performance technical design.</p>
            <p>Every stitch is a statement of intent. Every silhouette is an architectural triumph. We are not just making clothes; we are defining the aesthetic of the new era.</p>
            <a href="/drop" className="flex gap-6 mt-10 text-blue-400">Discover our manifesto <ArrowRight /></a>
        </div>
        <div className="w-1/3 bg-mauve-800 p-6">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuevfAk1_SEWYHHhp4Doccwm1gzFf6AJcYaSArQ9iMcvFKyDbNVx5M22Cz0isdC3ZQBHQDcbFrfiPygqWCkMn8_wC7bCySDVj4waVRpKRIfh68WeLzh7UkRo8rmn6VDtCUjjRgXa2vuDE7_Hu_T1Ke8GjD0KIhvvh819jgHK8w46r1eoNyUIHDCtkXoH6PO1C-Ok3UebsGaWJbxJk6vi0S-L93IXDHg9iZV8JtxV0MqNJj55RIq23rpl-S44pxZZn0Hpi8J15xmQ" />
        </div>
    </section>
  )
}

export default About