import Image from "next/image";
import {
  BadgeCheck,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Droplets,
  Home,
  Instagram,
  Mail,
  MapPin,
  PaintRoller,
  Phone,
  ShieldCheck,
  Sparkles,
  Sprout,
  Store,
  Truck,
  Wand2,
} from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeading } from "@/components/SectionHeading";

const whatsappPrimary = "56962571151";
const whatsappText = encodeURIComponent(
  "Hola, quiero pedir un presupuesto para un servicio de Tael."
);
const whatsappLink = `https://wa.me/${whatsappPrimary}?text=${whatsappText}`;

const navItems = [
  ["Inicio", "#inicio"],
  ["Servicios", "#servicios"],
  ["Nosotros", "#nosotros"],
  ["Galería", "#galeria"],
  ["Preguntas", "#preguntas"],
  ["Contacto", "#contacto"],
];

const services = [
  {
    title: "Limpieza de hogares",
    description: "Cuidado integral para casas habitadas, con orden, detalle y trato cercano.",
    icon: Home,
  },
  {
    title: "Departamentos",
    description: "Limpieza para departamentos, entregas, arriendos y mantenciones puntuales.",
    icon: Building2,
  },
  {
    title: "Oficinas y locales",
    description: "Espacios comerciales limpios, presentables y listos para recibir clientes.",
    icon: Store,
  },
  {
    title: "Limpieza profunda",
    description: "Intervención detallada para cocinas, baños, superficies y rincones exigentes.",
    icon: Sparkles,
  },
  {
    title: "Limpieza post obra",
    description: "Retiro de polvo y residuos livianos despues de remodelaciones o trabajos.",
    icon: Truck,
  },
  {
    title: "Limpieza por mudanza",
    description: "Preparacion del lugar antes de entrar o despues de entregar una propiedad.",
    icon: Wand2,
  },
  {
    title: "Limpieza de vidrios",
    description: "Vidrios, ventanales y superficies transparentes con acabado prolijo.",
    icon: Droplets,
  },
  {
    title: "Patios",
    description: "Orden y limpieza exterior para patios, terrazas y zonas de transito.",
    icon: Sprout,
  },
  {
    title: "Mantenimiento semanal o mensual",
    description: "Plan recurrente para mantener espacios impecables sin preocupaciones.",
    icon: CalendarCheck,
  },
  {
    title: "Jardineria",
    description: "Corte, orden, mantención y cuidado general de áreas verdes.",
    icon: Sprout,
  },
  {
    title: "Pintura",
    description: "Terminaciones de pintura y mantencion para renovar ambientes.",
    icon: PaintRoller,
  },
];

const reasons = [
  ["Atención personalizada", "Escuchamos tus necesidades y ajustamos el servicio a tu espacio."],
  ["Servicio premium", "Cuidamos el trato, la presentacion y el resultado final."],
  ["Puntualidad y responsabilidad", "Coordinamos horarios claros y trabajamos con compromiso."],
  ["Limpieza detallista", "Nos enfocamos en zonas visibles y tambien en los detalles que importan."],
  ["Presupuestos claros", "Cotizamos segun servicio, tamano y nivel de detalle requerido."],
  ["Equipo segun necesidad", "Definimos personas, herramientas e insumos para cada caso."],
];

const steps = [
  "Nos escribes por WhatsApp o Instagram",
  "Evaluamos el servicio con fotos o visita previa",
  "Te enviamos un presupuesto personalizado",
  "Coordinamos día y horario",
  "Realizamos el servicio con revisión final",
];

const gallery = [
  {
    label: "Limpieza de hogar",
    src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Cocina limpia",
    src: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Baño limpio",
    src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Jardin",
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Oficina o local",
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Pintura o mantenimiento",
    src: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=80",
  },
];

const testimonials = [
  "Excelente servicio, muy responsables y detallistas. Dejaron todo impecable.",
  "Contraté limpieza profunda para mi departamento y superó mis expectativas.",
  "Muy buena atención y puntualidad. Ideal para mantenimiento de Airbnb.",
];

const faqs = [
  ["¿Llevan productos?", "Algunos productos están incluidos; otros pueden coordinarse según el servicio."],
  ["¿Cuánto tarda el servicio?", "Depende del tipo de limpieza, tamaño del lugar y nivel de detalle requerido."],
  ["¿Trabajan fines de semana?", "Sí, trabajamos de lunes a sábado."],
  ["¿Cómo se paga?", "Efectivo o transferencia bancaria."],
  ["¿Cómo se cotiza?", "Según el tipo de servicio, por fotografías o visita previa cuando sea necesario."],
  ["¿En qué zonas trabajan?", "Concepción, Talcahuano, Hualpén y Chiguayante."],
];

export default function HomePage() {
  const year = new Date().getFullYear();

  return (
    <main id="inicio" className="overflow-hidden">
      <header className="sticky top-0 z-50 border-b border-white/70 bg-white/90 backdrop-blur-xl">
        <nav className="section-shell flex min-h-20 items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center gap-3" aria-label="Ir al inicio">
            <Image
              src="/tael-logo.png"
              alt="Logo de Tael Servicios Integrales"
              width={54}
              height={54}
              className="rounded-2xl"
              priority
            />
            <div>
              <p className="text-sm font-black leading-tight text-slate-950 sm:text-base">
                Tael Servicios
              </p>
              <p className="text-xs font-semibold text-cyan-700">Integrales</p>
            </div>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-full px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-cyan-50 hover:text-slate-950"
              >
                {label}
              </a>
            ))}
          </div>

          <ButtonLink href={whatsappLink} ariaLabel="Pedir presupuesto por WhatsApp">
            <Phone size={18} /> Pedir presupuesto
          </ButtonLink>
        </nav>
        <div className="border-t border-slate-100 lg:hidden">
          <div className="section-shell flex gap-1 overflow-x-auto py-3">
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="shrink-0 rounded-full px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-cyan-50 hover:text-slate-950"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <section className="relative bg-[linear-gradient(130deg,#f7fbff_0%,#eefcff_48%,#f7f2ff_100%)] py-16 sm:py-24">
        <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-cyan-200 bg-white/80 px-4 py-2 text-sm font-bold text-cyan-800">
              Cuidamos tu hogar como si fuera el nuestro
            </p>
            <h1 className="max-w-4xl text-4xl font-black leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Servicios integrales de limpieza, jardinería y pintura para hogares y espacios comerciales
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
              En Tael cuidamos cada detalle para que tu casa, departamento, oficina o local luzca impecable, cómodo y listo para disfrutar.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappLink} ariaLabel="Pedir presupuesto por WhatsApp">
                <Phone size={18} /> Pedir presupuesto por WhatsApp
              </ButtonLink>
              <ButtonLink href="#servicios" variant="secondary" ariaLabel="Ver servicios">
                Ver servicios
              </ButtonLink>
            </div>
            <div className="mt-8 grid gap-3 text-sm font-semibold text-slate-700 sm:grid-cols-3">
              <span className="flex items-center gap-2">
                <MapPin size={18} className="text-cyan-700" /> Gran Concepción
              </span>
              <span className="flex items-center gap-2">
                <Clock size={18} className="text-cyan-700" /> Lun a sab, 9 a 18
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-cyan-700" /> Trato cercano
              </span>
            </div>
          </div>

          <div className="relative min-h-[420px]">
            <div className="absolute inset-0 rounded-[2rem] bg-slate-950" />
            <Image
              src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1100&q=85"
              alt="Limpieza profesional en un hogar moderno"
              fill
              priority
              className="rounded-[2rem] object-cover opacity-90"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-3xl bg-white/92 p-5 shadow-xl backdrop-blur">
              <p className="text-sm font-bold text-slate-950">
                Limpieza, jardinería y pintura
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Un solo equipo para mantener tu espacio impecable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Servicios"
            title="Soluciones para cada espacio"
            description="Cotizamos según el tipo de servicio, tamaño del lugar y nivel de detalle que necesites."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-950/10"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-black text-slate-950">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="nosotros" className="bg-white py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 premium-shadow">
            <Image
              src="/tael-logo.png"
              alt="Isotipo de Tael Servicios Integrales"
              width={140}
              height={140}
              className="mb-8 rounded-[2rem]"
            />
            <h2 className="text-3xl font-black text-slate-950">Sobre Tael</h2>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              Tael Servicios Integrales nació en 2024 como un emprendimiento familiar dedicado inicialmente a la limpieza de hogares. Gracias a la responsabilidad, el detalle y la recomendación de nuestros clientes, el proyecto fue creciendo e incorporando nuevos servicios como jardinería, pintura, sanitización y limpieza profunda con máquina de vapor.
            </p>
            <p className="mt-5 rounded-2xl bg-white p-5 text-base font-semibold leading-7 text-slate-800">
              En 2025 fuimos reconocidos con el Premio Potencia Biobío de Walmart, una iniciativa que destaca emprendimientos chilenos con potencial de crecimiento e impacto local.
            </p>
          </div>

          <div>
            <SectionHeading
              eyebrow="Por qué elegirnos"
              title="Confianza, detalle y servicio claro"
              align="left"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {reasons.map(([title, description]) => (
                <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <CheckCircle2 className="mb-3 text-cyan-700" size={24} />
                  <h3 className="font-black text-slate-950">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Cómo trabajamos"
            title="Un proceso simple para cotizar sin vueltas"
          />
          <div className="grid gap-4 md:grid-cols-5">
            {steps.map((step, index) => (
              <div key={step} className="rounded-2xl bg-slate-950 p-5 text-white">
                <span className="mb-6 flex h-10 w-10 items-center justify-center rounded-full bg-cyan-300 text-sm font-black text-slate-950">
                  {index + 1}
                </span>
                <p className="font-bold leading-7">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="galeria" className="bg-white py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Galería"
            title="Referencias visuales para el MVP"
            description="Estas imágenes son placeholders gratuitos. Luego se deben reemplazar por fotos reales de trabajos de Tael."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Reemplazar estas imagenes por fotografias reales de servicios Tael cuando esten disponibles. */}
            {gallery.map(({ label, src }) => (
              <figure
                key={label}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={src}
                    alt={label}
                    fill
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <figcaption className="p-4 text-sm font-bold text-slate-700">
                  {label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Testimonios"
            title="Textos de muestra para validar la landing"
            description="Estos comentarios son placeholders para MVP y no deben presentarse como testimonios verificados definitivos."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {/* Reemplazar estos textos por testimonios reales y autorizados cuando existan. */}
            {testimonials.map((quote) => (
              <blockquote key={quote} className="rounded-2xl border border-slate-200 bg-white p-6">
                <BadgeCheck className="mb-5 text-cyan-700" size={26} />
                <p className="leading-8 text-slate-700">"{quote}"</p>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="preguntas" className="bg-white py-20">
        <div className="section-shell">
          <SectionHeading eyebrow="Preguntas" title="Respuestas rápidas antes de cotizar" />
          <div className="mx-auto grid max-w-4xl gap-4">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <summary className="cursor-pointer list-none font-black text-slate-950">
                  {question}
                </summary>
                <p className="mt-3 leading-7 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="bg-slate-950 py-20 text-white">
        <div className="section-shell grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">
              Contacto
            </p>
            <h2 className="text-4xl font-black">¿Quieres cotizar un servicio?</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Escríbenos y cuéntanos qué necesitas. Te responderemos con una propuesta personalizada.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappLink} variant="light" ariaLabel="Contactar por WhatsApp principal">
                <Phone size={18} /> WhatsApp principal
              </ButtonLink>
              <ButtonLink href="https://www.instagram.com/taelservicios" variant="light" ariaLabel="Visitar Instagram de Tael">
                <Instagram size={18} /> Instagram
              </ButtonLink>
              <ButtonLink href="mailto:taelservicios@gmail.com" variant="light" ariaLabel="Enviar email a Tael">
                <Mail size={18} /> Email
              </ButtonLink>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/10 p-6">
            <p className="font-black">Tael Servicios Integrales</p>
            <div className="mt-5 space-y-4 text-slate-300">
              <p>Concepción, Talcahuano, Hualpén y Chiguayante, Chile</p>
              <p>Horario: lunes a sábado, 9:00 a 18:00</p>
              <p>WhatsApp principal: +56 9 6257 1151</p>
              <p>WhatsApp secundario: +56 9 5083 4559</p>
              <p>Instagram: @taelservicios</p>
              <p>Email: taelservicios@gmail.com</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-white py-8">
        <div className="section-shell flex flex-col gap-4 text-sm text-slate-600 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-bold text-slate-950">Tael Servicios Integrales</p>
          <p>Zonas: Concepción, Talcahuano, Hualpén y Chiguayante</p>
          <p>WhatsApp: +56 9 6257 1151 | Instagram: @taelservicios | taelservicios@gmail.com</p>
          <p>{year}</p>
        </div>
      </footer>
    </main>
  );
}
