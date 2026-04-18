import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/51989680006?text=Hola%2C%20deseo%20informaci%C3%B3n.";

const WhatsAppButton = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Contactar por WhatsApp"
    className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-2xl transition-transform hover:scale-110"
    style={{ backgroundColor: "#25D366" }}
  >
    <MessageCircle size={28} className="text-foreground" />
  </a>
);

export default WhatsAppButton;
