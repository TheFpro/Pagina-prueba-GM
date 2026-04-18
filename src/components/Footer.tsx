import logo from "@/assets/logo-gm.png";
import { Phone, Mail, MapPin, Instagram } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-gm-darker px-4 py-12">
    <div className="container-main">
      <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
        <div className="flex items-center gap-3">
          <img src={logo} alt="GM Gymkhanas" className="h-8 w-auto" />
          <span className="heading-display text-xl text-foreground">
            GM <span className="text-gm-red">GYMKHANAS</span>
          </span>
        </div>
        <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground md:flex-row md:gap-6">
          <a href="tel:+51989680006" className="flex items-center gap-2 hover:text-foreground transition-colors">
            <Phone size={14} /> +51 989 680 006
          </a>
          <span className="flex items-center gap-2">
            <MapPin size={14} /> Lima, Perú
          </span>
        </div>
      </div>
      <div className="mt-6 flex justify-center">
        <a
          href="https://www.instagram.com/prod.goldenmade/?utm_source=ig_web_button_share_sheet"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <Instagram size={20} />
          <span className="text-sm">@prod.goldenmade</span>
        </a>
      </div>
      <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} GM Gymkhanas. Todos los derechos reservados.
      </div>
    </div>
  </footer>
);

export default Footer;
