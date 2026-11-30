import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import travel from "../assets/travel.jpg";

function Home() {
  return (
    <article className="page-card">
      <Helmet>
        <title>TravelBol | Agencia de Viajes y Turismo en Bolivia</title>
        <meta
          name="description"
          content="Descubre destinos turísticos nacionales e internacionales con TravelBol. Paquetes turísticos, hospedaje y asesoramiento personalizado para tus vacaciones."
        />
        <meta
          name="keywords"
          content="TravelBol, viajes Bolivia, turismo, paquetes vacacionales, hospedaje"
        />
        <meta name="author" content="Victor Mancilla" />
        <meta
          property="og:title"
          content="TravelBol | Agencia de Viajes y Turismo en Bolivia"
        />
        <meta
          property="og:description"
          content="Descubre destinos turísticos nacionales e internacionales con paquetes, hospedaje y promociones."
        />
        <meta property="og:image" content={travel} />
        <meta property="og:type" content="website" />
      </Helmet>

      <h1>TravelBol</h1>

      <img
        src={travel}
        alt="Cartel de madera en la playa con la frase Time to Travel apuntando al horizonte"
        width={800}
        height={500}
        className="hero-img"
        decoding="async"
      />

      <section className="content-block" aria-label="Presentación de la agencia">
        <p>
          Descubre destinos turísticos nacionales e internacionales.
        </p>
        <p>
          Nuestra agencia ofrece paquetes turísticos, hospedaje y asesoramiento
          para tus vacaciones.
        </p>
      </section>

      <div className="actions">
        <Link to="/destino" className="btn-primary">
          Ver destino destacado
        </Link>
        <Link to="/promociones" className="btn-secondary">
          Ver promociones
        </Link>
      </div>
    </article>
  );
}

export default Home;