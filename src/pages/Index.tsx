import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ComoFunciona from "@/components/ComoFunciona";
import Juegos from "@/components/Juegos";
import Servicios from "@/components/Servicios";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <Hero />
    <ComoFunciona />
    <Juegos />
    <Servicios />
    <FinalCTA />
    <Footer />
    <WhatsAppButton />
  </div>
);

export default Index;
