import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import promocion from "../assets/promocion.jpg";

function Promociones() {
  return (
    <article className="page-card">
      <Helmet>
        <title>Promociones de Temporada en Viajes | TravelBol</title>
        <meta
          name="description"
          content="Aprovecha las promociones de temporada en TravelBol: paquetes a Uyuni, Cusco y Machu Picchu, Río de Janeiro y Cartagena de Indias válidos hasta fin de mes."
        />
        <meta
          name="keywords"
          content="promociones de viajes, ofertas turismo, Uyuni, Machu Picchu, Río de Janeiro, Cartagena"
        />
        <meta name="author" content="Victor Mancilla" />
        <meta
          property="og:title"
          content="Promociones de Temporada | TravelBol"
        />
        <meta
          property="og:description"
          content="Ofertas exclusivas de viaje a Uyuni, Cusco, Río de Janeiro y Cartagena válidas hasta fin de mes."
        />
        <meta property="og:image" content={promocion} />
        <meta property="og:type" content="website" />
      </Helmet>

      <h1>Promociones de Temporada</h1>

      <img
        src={promocion}
        alt="Afiche promocional de viajes con descuentos de hasta el 50 por ciento en destinos internacionales"
        width={520}
        height={520}
        className="promo-img"
        decoding="async"
      />

      <section className="content-block" aria-label="Lista de paquetes promocionales">
        <ul className="promo-list">
          <li>Uyuni 3 días y 2 noches</li>
          <li>Cusco y Machu Picchu</li>
          <li>Río de Janeiro</li>
          <li>Cartagena de Indias</li>
        </ul>

        <p className="promo-note">
          Promociones válidas hasta fin de mes.
        </p>
      </section>

      <div className="actions">
        <Link to="/destino" className="btn-primary">
          Ver Salar de Uyuni
        </Link>
        <Link to="/" className="btn-secondary">
          ← Volver al Inicio
        </Link>
      </div>
    </article>
  );
}

export default Promociones;