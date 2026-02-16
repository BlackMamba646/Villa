import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const amenities = [
  {
    icon: "📶",
    title: "High-Speed WiFi",
    description: "Stay connected with lightning-fast internet throughout the property.",
  },
  {
    icon: "🚗",
    title: "Private Parking",
    description: "Secure gated parking for multiple vehicles.",
  },
  {
    icon: "🎬",
    title: "Home Cinema",
    description: "State-of-the-art entertainment system with large screen.",
  },
  {
    icon: "💪",
    title: "Fitness Area",
    description: "Fully equipped gym with modern exercise equipment.",
  },
  {
    icon: "🧖",
    title: "Spa & Wellness",
    description: "Private spa facilities for ultimate relaxation.",
  },
  {
    icon: "🍷",
    title: "Wine Cellar",
    description: "Curated collection of fine wines for your enjoyment.",
  },
  {
    icon: "❄️",
    title: "Climate Control",
    description: "Individual climate control in every room for perfect comfort.",
  },
  {
    icon: "🌳",
    title: "Outdoor Dining",
    description: "Al fresco dining areas with stunning views.",
  },
];

const Amenities = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="amenities" className="section-padding bg-secondary" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="label-uppercase text-gold mb-4">
            Your Comfort
          </p>
          <h2 className="heading-section text-foreground">
            Villa Amenities
          </h2>
          <div className="gold-divider mt-6" />
        </motion.div>

        {/* Amenities Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {amenities.map((amenity, index) => (
            <motion.div
              key={amenity.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="amenity-card"
            >
              <span className="text-3xl">{amenity.icon}</span>
              <div>
                <h3 className="font-serif text-xl text-foreground mb-1">
                  {amenity.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {amenity.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;
