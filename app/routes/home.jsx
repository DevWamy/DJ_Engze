import Hero from "../components/home/Hero";
import Experience from "../components/home/Experience"

export function meta() {
  return [
    { title: "DJ ENGZE | DJ et location de matériel événementiel" },
    {
      name: "description",
      content:
        "DJ ENGZE accompagne vos événements : mariages, anniversaires, soirées et prestations DJ. Découvrez également notre matériel son et lumière.",
    },
  ];
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Experience />

    </main>
  );
}
