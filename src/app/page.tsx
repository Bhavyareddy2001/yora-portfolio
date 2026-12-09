import Providers from "@/components/providers";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import SelectedWork from "@/components/selected-work";
import Services from "@/components/services";
import About from "@/components/about";
import Process from "@/components/process";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Page() {
  return (
    <Providers>
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <Services />
        <About />
        {/* <Process /> */}
        <Contact />
      </main>
      <Footer />
    </Providers>
  );
}
