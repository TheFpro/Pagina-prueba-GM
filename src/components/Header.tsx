import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/51989680006?text=Hola%2C%20deseo%20informaci%C3%B3n.";

const Header = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#que-incluye" },
    { label: "Juegos", href: "#juegos" },
    { label: "Paquetes", href: "#paquetes" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-primary shadow-lg">
      <div className="container-main flex items-center justify-between px-4 py-3 md:px-8">
        <a href="#inicio" className="flex items-center gap-2">
          <span className="text-2xl font-extrabold tracking-tight text-primary-foreground">
            GM <span className="text-highlight">Gymkhanas</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-primary-foreground/80 transition-colors hover:text-highlight"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-cta px-5 py-2.5 text-sm font-bold text-cta-foreground shadow-md transition-transform hover:scale-105"
          >
            <MessageCircle size={18} />
            Cotiza por WhatsApp
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="text-primary-foreground md:hidden"
          aria-label="Menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 bg-primary px-6 pb-6 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-primary-foreground/80 transition-colors hover:text-highlight"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-cta px-5 py-3 text-sm font-bold text-cta-foreground"
          >
            <MessageCircle size={18} />
            Cotiza por WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
