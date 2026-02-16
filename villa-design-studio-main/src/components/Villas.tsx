import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { BedDouble, Users, Waves } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import villaHero1 from "@/assets/villa-hero-1.png";
import villaHero2 from "@/assets/villa-hero-2.png";
import { villaAquaImages } from "@/assets/villa-aqua-images";

const villas = [
  {
    id: "villanova",
    name: "La Rosa Villanova",
    description: "Our flagship hillside estate with expansive terraces and panoramic views.",
    images: [villaHero1, villaHero2],
    highlights: [
      { icon: BedDouble, label: "5 Bedrooms" },
      { icon: Users, label: "Up to 12 Guests" },
      { icon: Waves, label: "Infinity Pool" },
    ],
  },
  {
    id: "villa-aqua",
    name: "Villa Aqua",
    description: "A serene water-inspired retreat surrounded by lush greenery.",
    images: villaAquaImages,
    highlights: [
      { icon: BedDouble, label: "3 Bedrooms" },
      { icon: Users, label: "Up to 8 Guests" },
      { icon: Waves, label: "Private Pool" },
    ],
  },
];

const Villas = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="villas" className="section-padding bg-secondary" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="label-uppercase text-gold mb-4">Our Villas</p>
          <h2 className="heading-section text-foreground">La Rosa Collection</h2>
          <div className="gold-divider mt-6" />
        </motion.div>

        {/* Villa Cards */}
        <div className="grid gap-10 lg:grid-cols-2">
          {villas.map((villa, index) => (
            <motion.article
              key={villa.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="villa-card bg-card"
            >
              <div className="relative overflow-hidden">
                <Carousel className="w-full">
                  <CarouselContent>
                    {villa.images.map((imageSrc: string, imageIndex: number) => (
                      <CarouselItem key={imageIndex}>
                        <img
                          src={imageSrc}
                          alt={`${villa.name} view ${imageIndex + 1}`}
                          className="w-full h-72 md:h-80 lg:h-96 object-cover"
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden sm:flex bg-white/80 text-foreground border-none shadow-md" />
                  <CarouselNext className="hidden sm:flex bg-white/80 text-foreground border-none shadow-md" />
                </Carousel>
              </div>

              <div className="p-8">
                <p className="label-uppercase text-gold mb-3">
                  {villa.id === "villanova" ? "Flagship Villa" : "Signature Retreat"}
                </p>
                <h3 className="heading-card text-foreground mb-4">
                  {villa.name}
                </h3>
                <p className="body-text text-muted-foreground mb-6">
                  {villa.description}
                </p>

                {/* Info Row */}
                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border text-sm text-muted-foreground">
                  {villa.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-2"
                    >
                      <item.icon className="w-4 h-4 text-gold" />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Villas;

