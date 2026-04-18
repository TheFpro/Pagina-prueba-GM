import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import logo from "@/assets/logo-gm.png";

const WHATSAPP_URL = "https://wa.me/51989680006?text=Hola%2C%20deseo%20informaci%C3%B3n.";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Juegos", href: "#juegos" },
  { label: "Contacto", href: "#contacto" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gm-darker/90 backdrop-blur-md border-b border-border">
      <div className="container-main flex items-center justify-between px-4 py-3 md:px-8">
        <a href="#inicio" className="flex items-center gap-3">
          <img src={logo} alt="GM Gymkhanas" className="h-10 w-auto" />
          <span className="heading-display text-2xl text-foreground">
            GM <span className="text-gm-red">GYMKHANAS</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-cta py-2.5 px-6 text-sm">
            <MessageCircle size={16} />
            Cotiza por WhatsApp
          </a>
        </nav>

        <button onClick={() => setOpen(!open)} className="text-foreground md:hidden" aria-label="Menu">
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 bg-gm-darker px-6 pb-6 border-t border-border md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium uppercase tracking-wider text-muted-foreground hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-cta py-3 text-sm">
            <MessageCircle size={16} />
            Cotiza por WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
