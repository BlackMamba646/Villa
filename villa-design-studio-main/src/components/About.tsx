import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import villaAbout from "@/assets/villa-hero-2.png";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="label-uppercase text-gold mb-4">
              Welcome to Paradise
            </p>
            <h2 className="heading-section text-foreground mb-8">
              A Haven of Elegance
            </h2>
            <div className="space-y-6 text-muted-foreground body-text">
              <p>
                La Rosa Villanova stands as a testament to refined luxury living. 
                This magnificent Mediterranean estate combines traditional architecture 
                with contemporary comfort, creating an unparalleled retreat for the discerning traveler.
              </p>
              <p>
                Set against a backdrop of breathtaking sunsets and lush gardens, 
                our villa offers an intimate escape where every detail has been 
                carefully curated to exceed your expectations. From the moment you 
                arrive, you'll be embraced by an atmosphere of warmth and sophistication.
              </p>
              <p>
                Whether you're seeking a romantic getaway, a family celebration, 
                or simply a space to unwind, La Rosa Villanova provides the perfect setting 
                for creating memories that will last a lifetime.
              </p>
            </div>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-gold mt-8 inline-flex"
            >
              Make an Inquiry
            </a>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              <img
                src={villaAbout}
                alt="La Rosa Villanova exterior with pool"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              {/* Gold Frame Offset */}
              <div className="absolute -bottom-5 -right-5 w-full h-full bg-primary -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
