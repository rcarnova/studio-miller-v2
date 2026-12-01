import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>Pagina non trovata | Studio Miller</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <section className="container-editorial pt-16 md:pt-24 pb-32 min-h-[70vh]">
        <p className="eyebrow mb-8">Errore 404</p>
        <h1 className="font-display font-black text-foreground tracking-tightest leading-[0.88] text-[16vw] md:text-[11vw] lg:text-[9rem]">
          Pagina non trovata.
        </h1>
        <p className="mt-10 max-w-2xl text-lg text-foreground/75 leading-relaxed">
          La pagina che cerchi non esiste o è stata spostata. Puoi ripartire dalla home o dai nostri lavori.
        </p>
        <div className="mt-12 flex flex-wrap gap-6">
          <Link
            to="/"
            className="inline-flex items-center gap-3 border border-primary text-primary px-7 py-4 text-sm font-medium uppercase tracking-[0.14em] hover:bg-primary hover:text-primary-foreground transition-colors duration-500"
          >
            Torna alla home →
          </Link>
          <Link to="/lavori" className="self-center link-underline text-foreground">
            Vedi i lavori
          </Link>
        </div>
      </section>
    </>
  );
};

export default NotFound;
