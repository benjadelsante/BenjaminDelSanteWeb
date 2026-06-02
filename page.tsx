const email = "benjamindelsante@gmail.com";

const services = [
  {
    number: "01",
    title: "Estrategia",
    description:
      "Convierto ideas amplias en planes claros, con foco en lo que realmente mueve un proyecto.",
  },
  {
    number: "02",
    title: "Construcción",
    description:
      "Diseño soluciones digitales simples y útiles, cuidando tanto el propósito como la ejecución.",
  },
  {
    number: "03",
    title: "Colaboración",
    description:
      "Trabajo con personas y equipos que valoran la curiosidad, el criterio y las buenas conversaciones.",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden">
      <section className="min-h-screen px-5 py-5 sm:px-8 lg:px-12">
        <div className="mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-7xl flex-col rounded-[2rem] bg-[#17201d] px-6 py-6 text-[#f4f1eb] sm:px-10 sm:py-8 lg:px-14">
          <header className="flex items-center justify-between gap-6">
            <a
              className="text-sm font-semibold tracking-[0.18em] text-[#c7f36b] uppercase"
              href="#inicio"
            >
              BDS.
            </a>
            <a
              className="group flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors hover:border-[#c7f36b] hover:text-[#c7f36b]"
              href={`mailto:${email}`}
            >
              Hablemos
              <ArrowIcon />
            </a>
          </header>

          <div
            className="flex flex-1 flex-col justify-center py-20 sm:py-24"
            id="inicio"
          >
            <p className="mb-6 text-xs font-bold tracking-[0.22em] text-[#c7f36b] uppercase">
              Ideas · Estrategia · Acción
            </p>
            <h1 className="max-w-5xl text-6xl leading-[0.94] font-semibold tracking-[-0.075em] sm:text-8xl lg:text-[8.6rem]">
              Benjamín
              <br />
              <span className="text-[#c7f36b]">Del Sante.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              Me interesa transformar buenas preguntas en proyectos con
              dirección. Construyo, conecto ideas y busco formas más simples de
              avanzar.
            </p>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/15 pt-5 text-xs font-semibold tracking-[0.16em] text-white/60 uppercase sm:flex-row sm:items-center sm:justify-between">
            <span>Santiago, Chile</span>
            <a
              className="transition-colors hover:text-[#c7f36b]"
              href="#enfoque"
            >
              Descubre mi enfoque ↓
            </a>
          </div>
        </div>
      </section>

      <section
        className="px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
        id="enfoque"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-bold tracking-[0.2em] text-[#537269] uppercase">
            Cómo trabajo
          </p>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <h2 className="text-5xl leading-[0.98] font-semibold tracking-[-0.065em] sm:text-7xl">
              Menos ruido.
              <br />
              Más intención.
            </h2>
            <p className="max-w-xl text-base leading-7 text-[#4d5c57] sm:text-lg sm:leading-8 lg:pt-3">
              Los mejores proyectos no parten de una respuesta apurada. Parten
              de entender el problema, elegir bien dónde poner energía y
              construir con criterio.
            </p>
          </div>

          <div className="mt-16 grid border-t border-[#cad1cc] md:grid-cols-3">
            {services.map((service) => (
              <article
                className="border-b border-[#cad1cc] py-8 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0"
                key={service.number}
              >
                <p className="text-xs font-bold tracking-[0.18em] text-[#537269] uppercase">
                  {service.number}
                </p>
                <h3 className="mt-9 text-3xl font-semibold tracking-[-0.05em]">
                  {service.title}
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-6 text-[#60706a]">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#c7f36b] px-6 py-16 text-[#17201d] sm:px-10 sm:py-20 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase">
                Contacto
              </p>
              <h2 className="mt-5 max-w-3xl text-5xl leading-[0.97] font-semibold tracking-[-0.07em] sm:text-7xl">
                Construyamos algo que valga la pena.
              </h2>
            </div>
            <a
              className="group flex w-fit items-center gap-3 rounded-full bg-[#17201d] px-6 py-4 text-sm font-bold tracking-[0.1em] text-[#f4f1eb] uppercase transition-transform hover:-translate-y-1"
              href={`mailto:${email}`}
            >
              Escríbeme
              <ArrowIcon />
            </a>
          </div>
          <footer className="mt-20 flex flex-col gap-3 border-t border-[#17201d]/25 pt-5 text-xs font-bold tracking-[0.14em] uppercase sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Benjamín Del Sante</span>
            <a className="hover:underline" href={`mailto:${email}`}>
              {email}
            </a>
          </footer>
        </div>
      </section>
    </main>
  );
}
