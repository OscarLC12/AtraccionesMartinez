import { motion } from "framer-motion";
import {
  ArrowRight,
  Camera,
  CirclePlay,
  FerrisWheel,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Ticket,
} from "lucide-react";

import logo from "./assets/logo-martinez-bros.png";
import foto1 from "./assets/foto1.jpeg";
import foto2 from "./assets/foto2.jpeg";
import foto3 from "./assets/foto3.jpeg";
import foto4 from "./assets/foto4.jpeg";
import foto5 from "./assets/foto5.jpeg";
import foto6 from "./assets/foto6.jpeg";
import foto7 from "./assets/foto7.jpeg";
import foto8 from "./assets/foto8.jpeg";
import foto9 from "./assets/foto9.jpeg";
import video1 from "./assets/video1.mp4";
import video2 from "./assets/video2.mp4";
import video3 from "./assets/video3.mp4";

const tags = [
  "Ferias regionales",
  "Fiestas patronales",
  "Eventos privados",
  "Eventos familiares",
  "Atracciones infantiles",
  "Atracciones mecánicas",
  "Montaje profesional",
  "Diversión garantizada",
];

const stats = [
  
];

const highlights = [
  {
    icon: FerrisWheel,
    title: "Atracciones que lucen en grande",
    text: "Llevamos juegos mecánicos que transforman cualquier espacio en una experiencia visual llena de color, emoción y movimiento.",
  },
  {
    icon: ShieldCheck,
    title: "Servicio profesional",
    text: "Trabajamos con montaje, operación y atención para que tu evento proyecte organización, confianza y calidad.",
  },
  {
    icon: Ticket,
    title: "Ideal para ferias y celebraciones",
    text: "Una propuesta perfecta para fiestas patronales, ferias regionales, eventos privados y celebraciones familiares.",
  },
];

const videos = [
  {
    src: video1,
    title: "Ambiente en movimiento",
  },
  {
    src: video2,
    title: "Diversión en acción",
  },
  {
    src: video3,
    title: "Atracciones que impresionan",
  },
];

const gallery = [
  {
    src: foto4,
    title: "Vista general",
    subtitle: "Ambiente completo del evento",
    size: "lg:col-span-2 lg:row-span-2",
  },
  {
    src: foto1,
    title: "Dragoncito",
    subtitle: "Diversión nocturna",
    size: "",
  },
  {
    src: foto6,
    title: "Tornado",
    subtitle: "Color y presencia",
    size: "",
  },
  {
    src: foto7,
    title: "Motocicletas",
    subtitle: "Atracción familiar",
    size: "",
  },
  {
    src: foto9,
    title: "Gusanito",
    subtitle: "Diversión para niños",
    size: "lg:col-span-2",
  },
  {
    src: foto2,
    title: "Rosticero",
    subtitle: "Ideal para ferias",
    size: "",
  },
  {
    src: foto3,
    title: "Rueda de la Fortuna",
    subtitle: "Atracción llamativa",
    size: "",
  },
  {
    src: foto8,
    title: "Navecitas",
    subtitle: "Diversión para todos",
    size: "",
  },
];

const rides = [
  "Rueda de la fortuna",
  "Himalaya",
  "Gusanito",
  "Carrusel",
  "Atracciones infantiles",
  "Pista de motos",
  "Juegos familiares",
  "Ferias y eventos locales",
];

const reveal = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

function Glass({ children, className = "" }) {
  return (
    <div
      className={`rounded-[30px] border border-white/10 bg-white/[0.06] backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.25)] ${className}`}
    >
      {children}
    </div>
  );
}

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

function Kicker({ children }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-amber-200">
      <Sparkles className="h-4 w-4" />
      {children}
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#060812] text-white">
      <div className="fixed inset-0 -z-30 bg-[radial-gradient(circle_at_top,rgba(255,196,0,0.14),transparent_22%),radial-gradient(circle_at_right,rgba(255,0,85,0.12),transparent_22%),radial-gradient(circle_at_left,rgba(255,120,0,0.10),transparent_20%),linear-gradient(180deg,#0a0f1d_0%,#060812_55%,#05070d_100%)]" />
      <div className="fixed left-[-80px] top-10 -z-20 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
      <div className="fixed right-[-80px] top-20 -z-20 h-80 w-80 rounded-full bg-amber-300/10 blur-3xl" />
      <div className="fixed bottom-0 left-1/2 -z-20 h-72 w-[28rem] -translate-x-1/2 rounded-full bg-red-500/10 blur-3xl" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060812]/80 backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-6 py-4 lg:px-8">
         <div />

          <nav className="hidden justify-self-center rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 backdrop-blur-xl md:flex md:items-center md:gap-8">
            <a href="#videos" className="text-sm font-semibold text-white/75 transition duration-300 hover:text-amber-200">
              Videos
            </a>
            <a href="#galeria" className="text-sm font-semibold text-white/75 transition duration-300 hover:text-amber-200">
              Galería
            </a>
            <a href="#atracciones" className="text-sm font-semibold text-white/75 transition duration-300 hover:text-amber-200">
              Atracciones
            </a>
            <a href="#contacto" className="text-sm font-semibold text-white/75 transition duration-300 hover:text-amber-200">
              Contacto
            </a>
          </nav>

         <a
  href="#contacto"
  className="hidden justify-self-end rounded-full bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 px-5 py-3 text-sm font-black text-slate-950 shadow-[0_16px_50px_rgba(255,136,0,0.28)] transition duration-300 hover:scale-[1.03] md:inline-flex"
>
            Solicitar cotización
          </a>
        </div>
      </header>

      <main>
        <section id="inicio" className="relative">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-14 pt-10 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:pb-20 lg:pt-14">
            <div className="flex flex-col justify-center">
              <motion.div
                initial="hidden"
                animate="show"
                variants={reveal}
                transition={{ duration: 0.7 }}
              >
                <div className="mb-8 flex justify-start">
                  <img
                    src={logo}
                    alt="Atracciones Martínez Bros"
                    className="h-32 w-auto object-contain drop-shadow-[0_16px_45px_rgba(255,140,0,0.32)] sm:h-40 lg:h-48"
                  />
                </div>

                <Kicker>Atracciones y eventos</Kicker>

                <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.95] sm:text-6xl xl:text-7xl">
                  Diversión que se ve
                  <span className="block bg-gradient-to-r from-yellow-200 via-amber-300 to-orange-400 bg-clip-text text-transparent">
                    grande, viva y espectacular.
                  </span>
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
                  En Atracciones Martínez Bros llevamos juegos mecánicos, color,
                  ambiente y emoción para ferias regionales, fiestas patronales,
                  eventos privados y celebraciones familiares.
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="#videos"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 px-7 py-4 text-base font-black text-slate-950 shadow-[0_20px_60px_rgba(255,120,0,0.25)] transition hover:scale-[1.03]"
                  >
                    Ver videos
                    <CirclePlay className="h-5 w-5" />
                  </a>

                  <a
                    href="#galeria"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-7 py-4 text-base font-semibold text-white/90 transition hover:bg-white/[0.10]"
                  >
                    Explorar galería
                    <Camera className="h-5 w-5" />
                  </a>
                </div>
              </motion.div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.15 + index * 0.08 }}
                  >
                    <Glass className="p-5">
                      <p className="text-3xl font-black text-amber-300">
                        {item.value}
                      </p>
                      <p className="mt-2 text-sm text-white/60">{item.label}</p>
                    </Glass>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 22 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="relative"
              >
                <div className="absolute inset-0 rounded-[36px] bg-gradient-to-br from-red-500/20 via-orange-400/15 to-yellow-300/10 blur-3xl" />

                <Glass className="relative overflow-hidden p-3">
                  <div className="relative overflow-hidden rounded-[28px]">
                    <img
                      src={foto5}
                      alt="Atracciones Martínez Bros"
                      className="h-[30rem] w-full object-cover sm:h-[36rem]"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,13,0.06),rgba(5,7,13,0.72))]" />

                    <motion.div
                      animate={{ y: [0, 10, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 5.2,
                        ease: "easeInOut",
                      }}
                      className="absolute bottom-5 left-5 max-w-xs rounded-[24px] border border-white/10 bg-black/35 p-5 backdrop-blur-xl"
                    >
                      <p className="mt-3 text-lg font-bold leading-7 text-white">
                        Juegos mecánicos, ambiente nocturno y una imagen fuerte
                        para que tu evento luzca inolvidable.
                      </p>
                    </motion.div>

                    <motion.div
                      animate={{ x: [0, 8, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 4.8,
                        ease: "easeInOut",
                      }}
                      className="absolute right-4 top-6 rounded-[24px] border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl sm:right-6"
                    >
                      <p className="text-sm font-bold text-white">
                        Ferias · Fiestas · Eventos
                      </p>
                    </motion.div>

                    <motion.div
                      animate={{ scale: [1, 1.06, 1] }}
                      transition={{
                        repeat: Infinity,
                        duration: 2.8,
                        ease: "easeInOut",
                      }}
                      className="absolute bottom-6 right-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-xl"
                    >
                      <CirclePlay className="h-8 w-8 text-white" />
                    </motion.div>
                  </div>
                </Glass>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="overflow-hidden py-6">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
            className="flex w-[200%] gap-4"
          >
            {[...tags, ...tags].map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="flex min-w-max items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white/75"
              >
                <Star className="h-4 w-4 text-amber-300" />
                {item}
              </div>
            ))}
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.08}>
                  <motion.div whileHover={{ y: -8, scale: 1.01 }}>
                    <Glass className="h-full p-7">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-300 via-orange-400 to-red-500 text-slate-950 shadow-[0_10px_40px_rgba(255,136,0,0.25)]">
                        <Icon className="h-7 w-7" />
                      </div>
                      <h2 className="mt-6 text-2xl font-black">
                        {item.title}
                      </h2>
                      <p className="mt-4 leading-7 text-white/65">
                        {item.text}
                      </p>
                    </Glass>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section id="videos" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <Kicker>Videos</Kicker>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {videos.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <motion.div whileHover={{ y: -8 }}>
                  <Glass className="overflow-hidden">
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <video
                        src={item.src}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.55))]" />

                      

                      <motion.div
                        animate={{ scale: [1, 1.08, 1] }}
                        transition={{
                          repeat: Infinity,
                          duration: 2.5,
                          ease: "easeInOut",
                        }}
                        className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 backdrop-blur"
                      >
                        <CirclePlay className="h-8 w-8 text-white" />
                      </motion.div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-2xl font-black">{item.title}</h3>
                      <p className="mt-3 leading-7 text-white/65">{item.text}</p>
                    </div>
                  </Glass>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="galeria" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <Kicker>Galería</Kicker>
            </div>
          </Reveal>

          <div className="mt-12 grid auto-rows-[220px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 0.04}
                className={item.size}
              >
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="group relative h-full overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.05]"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.00),rgba(0,0,0,0.15),rgba(0,0,0,0.75))]" />

                  <div className="absolute left-0 right-0 top-0 flex items-center justify-between p-4">
                    <Camera className="h-5 w-5 text-white/75" />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-2xl font-black text-white drop-shadow">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-white/78">
                      {item.subtitle}
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="atracciones" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
            <Reveal>
              <Glass className="overflow-hidden p-3">
                <div className="grid gap-3 rounded-[26px] bg-[#0b1020] p-3 sm:grid-cols-2">
                  <div className="overflow-hidden rounded-[22px]">
                    <img
                      src={foto6}
                      alt="Himalaya"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="grid gap-3">
                    <div className="overflow-hidden rounded-[22px]">
                      <img
                        src={foto4}
                        alt="Rueda de la fortuna"
                        className="h-40 w-full object-cover sm:h-[11.5rem]"
                      />
                    </div>
                    <div className="overflow-hidden rounded-[22px]">
                      <img
                        src={foto7}
                        alt="Carrusel"
                        className="h-40 w-full object-cover sm:h-[11.5rem]"
                      />
                    </div>
                  </div>
                </div>
              </Glass>
            </Reveal>

            <Reveal delay={0.08}>
              <Kicker>Atracciones</Kicker>
              <h2 className="mt-5 text-4xl font-black sm:text-5xl">
                Catálogo visual para ferias y celebraciones.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/68">
                Contamos con atracciones para crear un ambiente llamativo,
                familiar y lleno de emoción en cada evento.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {rides.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.22 }}
                    transition={{ duration: 0.45, delay: index * 0.05 }}
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-4 rounded-[24px] border border-white/10 bg-white/[0.05] px-5 py-4"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-300 to-red-500 text-slate-950">
                      <Star className="h-5 w-5" />
                    </div>
                    <span className="font-semibold text-white/88">{item}</span>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="contacto" className="mx-auto max-w-7xl px-6 pb-24 pt-10 lg:px-8">
          <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,196,0,0.12),rgba(255,95,31,0.16),rgba(255,255,255,0.04))] p-[1px] shadow-[0_30px_80px_rgba(255,120,0,0.18)]">
            <div className="rounded-[35px] bg-[#09101d]/95 px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
              <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                <Reveal>
                  <div>
                    <Kicker>Contacto</Kicker>
                    <h2 className="mt-5 text-4xl font-black sm:text-5xl">
  Comunícate directamente con nosotros.
</h2>
<p className="mt-5 max-w-xl text-lg leading-8 text-white/68">
  Contáctanos por llamada o WhatsApp para cotizar tus atracciones
  y recibir atención inmediata.
</p>

                    <div className="mt-8 space-y-4">
                      {[
                       {
    icon: Phone,
    label: "Llamada directa",
    value: "+52 675 122 7283",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+52 675 122 7283",
  },
                        {
                          icon: MapPin,
                          label: "Ubicación",
                          value: "Durango, México",
                        },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <Glass key={item.label} className="p-4">
                            <div className="flex items-center gap-4">
                              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-300 via-orange-400 to-red-500 text-slate-950">
                                <Icon className="h-6 w-6" />
                              </div>
                              <div>
                                <p className="text-sm text-white/50">
                                  {item.label}
                                </p>
                                <p className="font-bold text-white">
                                  {item.value}
                                </p>
                              </div>
                            </div>
                          </Glass>
                        );
                      })}
                    </div>
                  </div>
                </Reveal>
<Reveal delay={0.08}>
  <Glass className="p-6 sm:p-7">
    <div className="flex h-full flex-col justify-center gap-5">
      <a
        href="tel:+526751227283"
        className="flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 px-6 py-5 text-lg font-black text-slate-950 shadow-[0_16px_50px_rgba(255,136,0,0.26)] transition hover:scale-[1.02]"
      >
        <Phone className="h-6 w-6" />
        Llamar ahora
      </a>

      <a
        href="https://wa.me/526751227283"
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-6 py-5 text-lg font-black text-white transition hover:scale-[1.02] hover:bg-white/[0.08]"
      >
        <MessageCircle className="h-6 w-6" />
        Enviar WhatsApp
      </a>

      <p className="text-center text-sm leading-7 text-white/60">
        Atención rápida para cotizaciones, disponibilidad y detalles del evento.
      </p>
    </div>
  </Glass>
</Reveal>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-white/50 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 Atracciones Martínez Bros. Todos los derechos reservados.</p>
          <p>Ferias, fiestas y eventos especiales.</p>
        </div>
      </footer>
    </div>
  );
}
