import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import uyuni from "../assets/uyuni.jpg";

function Destino() {
  return (
    <article className="page-card">
      <Helmet>
        <title>Salar de Uyuni | Destino Destacado - TravelBol</title>
        <meta
          name="description"
          content="Conoce el Salar de Uyuni, el desierto de sal más grande del mundo en Bolivia. Paquete turístico con transporte, hospedaje y guía incluido."
        />
        <meta
          name="keywords"
          content="Salar de Uyuni, turismo Bolivia, efecto espejo, tour Uyuni, TravelBol"
        />
        <meta name="author" content="Victor Mancilla" />
        <meta
          property="og:title"
          content="Salar de Uyuni | Destino Destacado - TravelBol"
        />
        <meta
          property="og:description"
          content="Visita el desierto de sal más grande del mundo con transporte, hospedaje y guía turístico incluido."
        />
        <meta property="og:image" content={uyuni} />
        <meta property="og:type" content="article" />
      </Helmet>

      <h1>Salar de Uyuni</h1>

      <img
        src={uyuni}
        alt="Vista panorámica del Salar de Uyuni en Bolivia reflejando el cielo azul con efecto espejo"
        width={720}
        height={270}
        className="pano-img"
        decoding="async"
      />

      <section className="content-block" aria-label="Detalles del Salar de Uyuni">
        <p>
          El Salar de Uyuni es el desierto de sal más grande del mundo y uno de
          los principales atractivos turísticos de Bolivia.
        </p>
        <p>
          Durante la temporada de lluvias se produce un espectacular efecto
          espejo que atrae visitantes de todo el mundo.
        </p>
        <p>
          <strong>Incluye:</strong> transporte, hospedaje y guía turístico.
        </p>
      </section>

      <div className="actions">
        <Link to="/promociones" className="btn-primary">
          Ver promociones disponibles
        </Link>
        <Link to="/" className="btn-secondary">
          ← Volver al Inicio
        </Link>
      </div>
    </article>
  );
}

export default Destino;