import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      < Navbar />
      <Hero />
      <About />
      <Certificates />
      <Contact />
    </>
  );
}