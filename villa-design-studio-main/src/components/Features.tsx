import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: "🏊",
    title: "Private Pool",
    description: "Dive into our stunning pool with crystal-clear waters and ambient lighting for evening swims.",
  },
  {
    icon: "🍽️",
    title: "Gourmet Kitchen",
    description: "A fully-equipped chef's kitchen with premium appliances for culinary adventures.",
  },
  {
    icon: "🌅",
    title: "Panoramic Views",
    description: "Breathtaking vistas of the landscape from multiple terraces and viewing points.",
  },
  {
    icon: "🛏️",
    title: "Luxury Suites",
    description: "Elegantly appointed bedrooms with premium linens and ensuite bathrooms.",
  },
  {
    icon: "🏡",
    title: "Private Gardens",
    description: "Lush, manicured gardens providing a serene sanctuary for relaxation.",
  },
  {
    icon: "🔐",
    title: "24/7 Concierge",
    description: "Dedicated staff available around the clock to cater to your every need.",
  },
];

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-dark" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="label-uppercase text-gold mb-4">
            Villa Highlights
          </p>
          <h2 className="heading-section text-white">
            Exceptional Amenities
          </h2>
          <div className="gold-divider mt-6" />
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="feature-card bg-dark-secondary"
            >
              <span className="text-5xl mb-6 block">{feature.icon}</span>
              <h3 className="heading-card text-white mb-4">{feature.title}</h3>
              <p className="body-text text-white/70">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
