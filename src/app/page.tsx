import Hero from "@/components/Hero";
import History from "@/components/History";
import Chef from "@/components/Chef";
import Locations from "@/components/Locations";
import Specialities from "@/components/Specialities";

export default function Home() {
  return (
    <main className="min-h-full">
      <div className="relative z-10 bg-rich-black"> {/* Container for Hero/History if we want them to scroll away normally */}
        <section id="home">
          <Hero />
        </section>

        <Specialities />

        <section id="story">
          <History />
        </section>
      </div>

      {/* Chef is Sticky Z-0 */}
      <Chef id="chef" />

      {/* Locations slides over Z-20 */}
      <div id="locations" className="relative z-20 bg-rich-black">
        <Locations />
      </div>
    </main>
  );
}
