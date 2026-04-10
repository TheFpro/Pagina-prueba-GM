import Header from "@/components/Header";
import Hero from "@/components/Hero";
import QueIncluye from "@/components/QueIncluye";
import ComoFunciona from "@/components/ComoFunciona";
import Juegos from "@/components/Juegos";
import Dinamicas from "@/components/Dinamicas";
import Paquetes from "@/components/Paquetes";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => (
  <div className="min-h-screen">
    <Header />
    <Hero />
    <QueIncluye />
    <ComoFunciona />
    <Juegos />
    <Dinamicas />
    <Paquetes />
    <FinalCTA />
    <Footer />
    <WhatsAppButton />
  </div>
);

export default Index;
