import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import villaHero1 from "@/assets/villa-hero-1.png";
import villaHero2 from "@/assets/villa-hero-2.png";
import villaPool from "@/assets/villa-pool.png";

const galleryImages = [
  { src: villaPool, alt: "La Rosa Villanova pool reflection", span: "col-span-2 row-span-2" },
  { src: villaHero1, alt: "La Rosa Villanova night view", span: "" },
  { src: villaHero2, alt: "La Rosa Villanova exterior sunset", span: "" },
  { src: villaHero1, alt: "La Rosa Villanova architecture", span: "" },
  { src: villaPool, alt: "La Rosa Villanova poolside", span: "" },
];

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="section-padding bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="label-uppercase text-gold mb-4">
            Visual Journey
          </p>
          <h2 className="heading-section text-foreground">
            Gallery
          </h2>
          <div className="gold-divider mt-6" />
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`gallery-item h-64 md:h-80 ${image.span}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
