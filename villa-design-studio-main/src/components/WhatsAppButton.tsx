import { motion } from "framer-motion";

const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    className="w-7 h-7 text-white"
    aria-hidden="true"
  >
    <path
      fill="currentColor"
      d="M16 5.333c-5.12 0-9.28 4.053-9.28 9.067 0 1.6.427 3.147 1.24 4.507L7 25l6.24-1.92a9.6 9.6 0 0 0 2.747.4c5.12 0 9.28-4.053 9.28-9.067 0-5.013-4.16-9.08-9.28-9.08Zm0 16.32c-.96 0-1.92-.24-2.773-.693l-.2-.107-3.707 1.147 1.2-3.52-.133-.213a6.8 6.8 0 0 1-1.067-3.627c0-3.733 3.067-6.773 6.68-6.773 3.627 0 6.693 3.04 6.693 6.773 0 3.72-3.066 6.747-6.693 6.747Z"
    />
    <path
      fill="currentColor"
      d="M19.547 17.227c-.2-.107-1.2-.6-1.387-.667-.187-.08-.32-.107-.453.107-.133.213-.52.667-.64.8-.107.107-.24.12-.453.013-1.2-.56-1.987-1.987-2.053-2.133-.053-.16 0-.24.08-.32.08-.08.2-.213.293-.32.093-.107.12-.187.187-.32.067-.133.04-.24-.013-.347-.053-.107-.453-1.093-.627-1.493-.16-.4-.32-.347-.453-.347h-.387c-.133 0-.347.053-.533.24-.187.187-.707.667-.707 1.627 0 .96.72 1.893.827 2.027.107.133 1.414 2.16 3.44 3.04 1.28.547 1.787.6 2.427.507.387-.053 1.2-.48 1.373-.96.173-.48.173-.893.12-.96-.053-.08-.187-.133-.387-.24Z"
    />
  </svg>
);

const WhatsAppButton = () => {
  const phoneNumber = "917093939312";
  const message = encodeURIComponent(
    "Hello! I am interested in booking La Rosa Villanova."
  );
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      aria-label="Contact on WhatsApp"
    >
      <WhatsAppIcon />
    </motion.a>
  );
};

export default WhatsAppButton;
