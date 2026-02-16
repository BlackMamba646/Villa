import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const VillaBreeze = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast({
      title: "You're on the list!",
      description: "We'll notify you when La Rosa Breeze launches.",
    });
    setEmail("");
    setIsSubmitting(false);
  };

  return (
    <main className="min-h-screen bg-dark relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(200,60%,15%)] via-[hsl(200,50%,10%)] to-[hsl(210,40%,8%)]" />
      
      {/* Animated Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-primary/10 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full bg-[hsl(200,70%,50%)]/10 blur-3xl"
        />
      </div>

      {/* Back to La Rosa */}
      <Link
        to="/"
        className="absolute top-6 left-6 z-50 flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        La Rosa Villanova
      </Link>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        {/* Coming Soon Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-primary/20 border border-primary/40 text-primary px-4 py-1.5 rounded-full text-xs uppercase tracking-widest font-medium mb-8"
        >
          Coming Summer 2026
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="heading-hero text-white mb-4"
        >
          La Rosa Breeze
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-2xl md:text-3xl font-serif text-white/80 mb-6"
        >
          A Fresh Breeze of Luxury
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="gold-divider mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="body-text text-white/70 max-w-xl mb-12"
        >
          Our newest coastal retreat is under development. Be the first to 
          experience ocean-view luxury when La Rosa Breeze opens its doors.
        </motion.p>

        {/* Email Signup */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          onSubmit={handleNotifySubmit}
          className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
        >
          <div className="relative flex-1">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/20 text-white placeholder-white/50 focus:border-primary focus:bg-white/10 transition-all outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-gold whitespace-nowrap disabled:opacity-50"
          >
            {isSubmitting ? "Joining..." : "Notify Me"}
          </button>
        </motion.form>

        {/* Feature Teasers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-3xl"
        >
          {[
            { icon: "🏖️", label: "Beachfront" },
            { icon: "🌊", label: "Ocean Views" },
            { icon: "✨", label: "Modern Design" },
            { icon: "🌴", label: "Tropical Gardens" },
          ].map((item, index) => (
            <div key={item.label} className="text-center">
              <span className="text-4xl mb-2 block">{item.icon}</span>
              <span className="text-white/60 text-sm">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 left-0 right-0 text-center text-white/40 text-xs">
        © {new Date().getFullYear()} La Rosa Villanova. All rights reserved.
      </div>
    </main>
  );
};

export default VillaBreeze;
