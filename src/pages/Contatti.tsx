import { useReveal } from "@/hooks/useReveal";
import { SEO } from "@/components/SEO";

const Contatti = () => {
  useReveal();

  return (
    <>
      <SEO
        title="Contatti | Studio Miller"
        description="Hai un progetto di branding o comunicazione? Scrivici. Studio Miller è a Vercelli, lavoriamo con aziende in tutta Italia."
        path="/contatti"
      />
      <section className="container-editorial pt-16 md:pt-24 pb-12">
        <p className="eyebrow mb-8 reveal">Contatti</p>
        <h1 className="reveal font-display font-black text-foreground tracking-tightest leading-[0.88] text-[16vw] md:text-[11vw] lg:text-[9rem]">
          Parliamoci
        </h1>
        <p className="reveal mt-10 max-w-2xl text-xl md:text-2xl font-display tracking-tightest text-foreground/75 leading-snug">
          Hai un progetto? Vuoi capire se possiamo lavorare insieme? Scrivici.
        </p>
      </section>

      <section className="container-editorial pb-24 md:pb-32 grid lg:grid-cols-12 gap-16 pt-12">
        <div className="reveal lg:col-span-7">
          <p className="eyebrow mb-6">Scrivici</p>
          <a
            href="mailto:studio@studiomiller.it"
            className="font-display font-bold text-[9vw] md:text-6xl lg:text-7xl tracking-tightest leading-none hover:text-primary transition-colors duration-500 break-all md:break-normal"
          >
            studio@studiomiller.it
          </a>
          <p className="mt-8 max-w-xl text-lg text-foreground/75 leading-relaxed">
            Raccontaci in poche righe chi siete e cosa avete in mente.
          </p>
          <a
            href="mailto:studio@studiomiller.it"
            className="mt-10 inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 text-sm font-medium uppercase tracking-[0.14em] hover:bg-primary/90 transition-colors"
          >
            Scrivici una email →
          </a>
        </div>

        <aside className="reveal lg:col-span-5 space-y-10 lg:pl-8 lg:border-l lg:border-border">
          <div>
            <p className="eyebrow mb-3">Sede</p>
            <p className="font-display text-2xl md:text-3xl tracking-tightest">Vercelli, Italia</p>
          </div>
          <div>
            <p className="eyebrow mb-3">Social</p>
            <a href="https://www.linkedin.com/company/studio-miller/" target="_blank" rel="noopener" className="link-underline text-lg">LinkedIn →</a>
          </div>
        </aside>
      </section>
    </>
  );
};

export default Contatti;
