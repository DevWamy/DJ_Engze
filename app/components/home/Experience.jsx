import "../../styles/components/experience.css";

export default function Experience() {
  return (
    <section
      className="experience-section"
      aria-labelledby="experience-title"
    >
      <div className="experience-content">
        <p className="experience-eyebrow">
          L'esprit DJ ENGZE
        </p>

        <h2 className="experience-title" id="experience-title">
          Une prestation qui vous ressemble.
        </h2>

        <p className="experience-description">
          Du mariage à la soirée entre amis, du gala à
          l'événement professionnel, DJ ENGZE apporte le son,
          la lumière et la bonne énergie pour faire de votre
          événement un beau moment à partager.
        </p>
      </div>
    </section>
  );
}