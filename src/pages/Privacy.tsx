import { SEO } from "@/components/SEO";

const UPDATED = "1 dicembre 2026";

const sections: { h: string; p: (string | JSX.Element)[] }[] = [
  {
    h: "Titolare del trattamento",
    p: [
      "Studio Miller, P.IVA 02662900022, con sede a Vercelli (VC), Italia.",
      <>Per qualsiasi richiesta sui tuoi dati puoi scrivere a <a href="mailto:studio@studiomiller.it" className="link-underline text-foreground">studio@studiomiller.it</a>.</>,
    ],
  },
  {
    h: "Quali dati trattiamo",
    p: [
      "Dati di navigazione. Come ogni sito, i sistemi che fanno funzionare studiomiller.it registrano alcuni dati tecnici durante la visita: indirizzo IP, tipo di browser e dispositivo, pagine visitate, data e ora della richiesta. Servono a far funzionare il sito e a garantirne la sicurezza.",
      "Dati statistici. Usiamo Google Analytics 4 per capire, in forma aggregata, come viene usato il sito: quali pagine vengono lette, da dove arrivano le visite, quanto tempo si resta. Non usiamo questi dati per identificarti né per pubblicità.",
      "Dati che ci fornisci tu. Se ci scrivi via email, trattiamo il tuo nome, il tuo indirizzo email e quello che decidi di raccontarci nel messaggio.",
      "Contenuti di terze parti. Alcuni casi studio contengono video incorporati da YouTube e il sito usa caratteri tipografici caricati da Google Fonts. Quando questi contenuti vengono caricati, il tuo browser si collega ai server di Google, che può raccogliere dati come l'indirizzo IP secondo la propria informativa.",
    ],
  },
  {
    h: "Perché li trattiamo e su quale base",
    p: [
      "Per far funzionare il sito e proteggerlo: legittimo interesse del titolare (art. 6.1.f GDPR).",
      "Per rispondere alle tue richieste e, se lo vuoi, preparare una proposta: esecuzione di misure precontrattuali su tua richiesta (art. 6.1.b GDPR).",
      "Per le statistiche di Google Analytics: il tuo consenso (art. 6.1.a GDPR), che puoi negare o revocare in qualsiasi momento senza conseguenze sulla navigazione.",
    ],
  },
  {
    h: "A chi li affidiamo",
    p: [
      "Non vendiamo né cediamo i tuoi dati. Per far funzionare il sito ci appoggiamo a fornitori che li trattano per nostro conto come responsabili del trattamento: Vercel Inc. per l'hosting, Google Ireland Limited e Google LLC per Analytics, YouTube e Google Fonts, il nostro fornitore di posta elettronica per le email.",
      "Alcuni di questi fornitori hanno sede o server negli Stati Uniti. Il trasferimento avviene sulla base dell'EU-U.S. Data Privacy Framework o delle clausole contrattuali standard approvate dalla Commissione Europea.",
    ],
  },
  {
    h: "Per quanto tempo li conserviamo",
    p: [
      "Dati di navigazione: per il tempo strettamente necessario alla sicurezza e al funzionamento del servizio, secondo le politiche del fornitore di hosting.",
      "Dati statistici: al massimo 14 mesi, secondo le impostazioni di conservazione di Google Analytics.",
      "Email e messaggi: per il tempo necessario a gestire la tua richiesta e l'eventuale rapporto che ne nasce, e comunque non oltre 24 mesi dall'ultimo contatto se non nasce una collaborazione.",
    ],
  },
  {
    h: "Cookie",
    p: [
      "Cookie tecnici: necessari al funzionamento del sito, non richiedono consenso.",
      "Cookie statistici di Google Analytics (_ga e _ga_*): installati solo se clicchi Accetta nel banner. Se rifiuti o chiudi il banner, Google Analytics non viene caricato. La scelta viene ricordata per circa sei mesi e puoi cambiarla quando vuoi dal link Preferenze cookie in fondo a ogni pagina.",
      "Cookie di terze parti di YouTube: possono essere installati quando riproduci un video incorporato.",
      "Puoi in ogni caso cancellare o bloccare i cookie dalle impostazioni del tuo browser.",
    ],
  },
  {
    h: "I tuoi diritti",
    p: [
      "Puoi chiederci in qualsiasi momento di accedere ai tuoi dati, correggerli, cancellarli, limitarne il trattamento, opporti al trattamento o riceverli in un formato portabile (artt. 15-22 GDPR). Puoi revocare il consenso dato, senza che questo tocchi la liceità di quanto fatto prima.",
      <>Basta scrivere a <a href="mailto:studio@studiomiller.it" className="link-underline text-foreground">studio@studiomiller.it</a>. Se ritieni che il trattamento non sia corretto, puoi presentare reclamo al <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener" className="link-underline text-foreground">Garante per la protezione dei dati personali</a>.</>,
    ],
  },
];

const Privacy = () => (
  <>
    <SEO
      title="Privacy e cookie | Studio Miller"
      description="Informativa privacy e cookie di studiomiller.it: quali dati trattiamo, perché, per quanto tempo e come esercitare i tuoi diritti."
      path="/privacy"
    />
    <section className="container-editorial pt-16 md:pt-24 pb-12">
      <p className="eyebrow mb-8">Informativa</p>
      <h1 className="font-display font-black text-foreground tracking-tightest leading-[0.88] text-[14vw] md:text-[9vw] lg:text-[7rem]">
        Privacy e cookie
      </h1>
      <p className="mt-10 max-w-2xl text-lg text-foreground/75 leading-relaxed">
        Questa pagina spiega come trattiamo i dati di chi visita studiomiller.it, ai sensi del Regolamento UE 2016/679 (GDPR).
        Ultimo aggiornamento: {UPDATED}.
      </p>
    </section>
    <section className="container-editorial pb-24 md:pb-32">
      <div className="border-t border-border">
        {sections.map((s) => (
          <article key={s.h} className="border-b border-border py-10 md:py-12 grid md:grid-cols-12 gap-6 md:gap-12 items-start">
            <h2 className="md:col-span-4 font-display font-bold text-2xl md:text-3xl tracking-tightest leading-tight">{s.h}</h2>
            <div className="md:col-span-8 space-y-4">
              {s.p.map((para, i) => (
                <p key={i} className="text-lg text-foreground/75 leading-relaxed">{para}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  </>
);

export default Privacy;
