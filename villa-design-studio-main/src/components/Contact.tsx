import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    dates: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Inquiry Sent!",
      description: "We'll get back to you within 24 hours.",
    });

    setFormData({ name: "", email: "", dates: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="section-padding bg-dark" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="label-uppercase text-gold mb-4">Get in Touch</p>
            <h2 className="heading-section text-white mb-8">
              Start Your Journey
            </h2>
            <p className="body-text text-white/80 mb-12">
              Ready to experience the luxury of La Rosa Villanova? Contact us to check 
              availability and begin planning your unforgettable stay.
            </p>

            <div className="space-y-8">
              <div>
                <p className="label-uppercase text-gold text-xs mb-2">Email</p>
                <a
                  href="mailto:info@larosa.co.in"
                  className="text-white text-lg hover:text-primary transition-colors flex items-center gap-3"
                >
                  <Mail className="w-5 h-5 text-gold" />
                  info@larosa.co.in
                </a>
              </div>
              <div>
                <p className="label-uppercase text-gold text-xs mb-2">Phone</p>
                <a
                  href="tel:+917093939312"
                  className="text-white text-lg hover:text-primary transition-colors flex items-center gap-3"
                >
                  <Phone className="w-5 h-5 text-gold" />
                  +91 7093939312
                </a>
              </div>
              <div>
                <p className="label-uppercase text-gold text-xs mb-2">
                  Available
                </p>
                <p className="text-white text-lg flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gold" />
                  24/7 for Inquiries
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name *"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 text-white placeholder-white/50 focus:border-primary focus:bg-white/10 transition-all outline-none"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address *"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 text-white placeholder-white/50 focus:border-primary focus:bg-white/10 transition-all outline-none"
                />
              </div>
              <div>
                <input
                  type="text"
                  name="dates"
                  placeholder="Preferred Dates"
                  value={formData.dates}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 text-white placeholder-white/50 focus:border-primary focus:bg-white/10 transition-all outline-none"
                />
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder="Your Message *"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 text-white placeholder-white/50 focus:border-primary focus:bg-white/10 transition-all outline-none resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-gold w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send Inquiry"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
