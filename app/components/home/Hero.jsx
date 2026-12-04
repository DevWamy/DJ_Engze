import "../../styles/components/hero.css";
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-eyebrow">DJ • Son • Lumière</p>

        <h1>
          Vos événements,
          <br />
          notre passion.
        </h1>

        <p className="hero-description">
          DJ ENGZE vous accompagne pour créer des moments inoubliables,
          de la soirée privée au mariage.
        </p>

        <div className="hero-actions">
          <a href="/contact">Demander un devis</a>
          <a href="/prestations">Découvrir nos prestations</a>
        </div>
      </div>

      <div className="hero-gallery">

        <div className="hero-hex hero-hex--top">
          <img src="/images/events/DJ_2.jpg" alt="Animation DJ lors d'un événement" />
        </div>

        <div className="hero-hex hero-hex--upper-left">
          <img src="/images/events/DJ.jpg" alt="Ambiance d'une soirée" />
        </div>

        <div className="hero-hex hero-hex--upper-right">
          <img src="/images/events/lights.jpg" alt="Décoration lumineuse d'un événement" />
        </div>

        <div className="hero-hex hero-hex--center">
          <img src="/images/events/wedding.jpg" alt="Animation de mariage" />
        </div>

        <div className="hero-hex hero-hex--lower-left">
          <img src="/images/events/sunset.jpg" alt="Platines au coucher du soleil" />
        </div>

        <div className="hero-hex hero-hex--lower-right">
          <img src="/images/events/night_1.jpg" alt="Éclairage de soirée" />
        </div>

        <div className="hero-hex hero-hex--bottom">
          <img src="/images/events/night_2.jpg" alt="Ambiance festive" />
        </div>

      </div>
 
    </section>
  );
}