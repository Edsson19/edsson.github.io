import React, { useEffect, useMemo, useState } from "react";

// ---------------------------------------------------------
// HOGAR IDEAL — Single-file React App (TailwindCSS styling)
// ---------------------------------------------------------
// Características incluidas:
// - Header sticky con logo y navegación
// - Hero con imagen de fondo + buscador central (ciudad, precio, habitaciones)
// - Carrusel de propiedades destacadas
// - Listado de propiedades con filtros
// - Detalle de propiedad (modal) con galería + mapa (iframe Google Maps)
// - Sobre nosotros
// - Contacto con formulario y datos
// - Botón flotante de WhatsApp
// - Módulo de "Admin" simple para agregar propiedades (demo local)
// - Diseño responsive y colores blanco, azul marino, dorado
// ---------------------------------------------------------

// Utilidades de formato
const currency = (n) => new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(n);

// Datos de ejemplo (puedes reemplazar por datos reales o API)
const INITIAL_PROPERTIES = [
  {
    id: 1,
    title: "Residencial Marina Azul",
    price: 3850000,
    city: "Veracruz",
    size: 165,
    beds: 3,
    baths: 2,
    type: "Casa",
    featured: true,
    agent: { name: "Laura Gómez", phone: "+52 229 123 4567", whatsapp: "522291234567", email: "laura@hogarideal.mx" },
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505692794403-34d4982f88aa?q=80&w=1600&auto=format&fit=crop",
    ],
    location: { query: "Boca del Río, Veracruz" },
    description:
      "Casa moderna a 5 min de la playa, con acabados premium, cocina integral y terraza. Fraccionamiento con seguridad 24/7 y áreas verdes.",
  },
  {
    id: 2,
    title: "Casa Bosques del Valle",
    price: 4850000,
    city: "CDMX",
    size: 210,
    beds: 4,
    baths: 3,
    type: "Casa",
    featured: true,
    agent: { name: "Diego Pérez", phone: "+52 55 5555 5555", whatsapp: "525555555555", email: "diego@hogarideal.mx" },
    images: [
      "https://images.unsplash.com/photo-1613977257593-65e814d2b477?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576941089067-2de3c901e126?q=80&w=1600&auto=format&fit=crop",
    ],
    location: { query: "Bosques del Valle, CDMX" },
    description:
      "Amplia residencia con jardín y family room. Ubicación privilegiada cerca de escuelas y centros comerciales.",
  },
  {
    id: 3,
    title: "Loft Vista Centro",
    price: 1890000,
    city: "Guadalajara",
    size: 72,
    beds: 1,
    baths: 1,
    type: "Departamento",
    featured: true,
    agent: { name: "María Ruiz", phone: "+52 33 1234 7890", whatsapp: "523312347890", email: "maria@hogarideal.mx" },
    images: [
      "https://images.unsplash.com/photo-1600607687920-4ce8c559d8df?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521783988139-893ce3174e4a?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1600&auto=format&fit=crop",
    ],
    location: { query: "Centro, Guadalajara" },
    description:
      "Loft ideal para inversionistas o primera vivienda. Vista panorámica y amenidades del edificio: gym y rooftop.",
  },
  {
    id: 4,
    title: "Casa Jardines del Mar",
    price: 2590000,
    city: "Tecolutla",
    size: 140,
    beds: 3,
    baths: 2,
    type: "Casa",
    featured: false,
    agent: { name: "Ana Torres", phone: "+52 232 324 5678", whatsapp: "522323245678", email: "ana@hogarideal.mx" },
    images: [
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c52f?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1565183928294-7063f23ce0f8?q=80&w=1600&auto=format&fit=crop",
    ],
    location: { query: "Tecolutla, Veracruz" },
    description:
      "Casa iluminada cerca del río y el mar. Patio trasero con área para asador y estacionamiento para dos autos.",
  },
];

function Header({ onOpenAdmin }) {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur bg-white/80 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <span className="text-2xl">🏡</span>
          <span className="font-bold text-xl tracking-wide text-slate-900">Hogar <span className="text-amber-500">Ideal</span></span>
        </a>
        <nav className="hidden md:flex items-center gap-6">
          <a href="#home" className="hover:text-amber-600 text-slate-700">Inicio</a>
          <a href="#properties" className="hover:text-amber-600 text-slate-700">Propiedades</a>
          <a href="#about" className="hover:text-amber-600 text-slate-700">Sobre nosotros</a>
          <a href="#contact" className="hover:text-amber-600 text-slate-700">Contacto</a>
        </nav>
        <div className="flex items-center gap-2">
          <a href="#properties" className="px-4 py-2 rounded-2xl bg-amber-500 text-white font-semibold shadow hover:bg-amber-600 transition">Ver propiedades</a>
          <button onClick={onOpenAdmin} className="px-3 py-2 rounded-xl border text-slate-700 hover:bg-slate-50">Admin</button>
        </div>
      </div>
    </header>
  );
}

function Hero({ onSearch, filters, setFilters }) {
  return (
    <section id="home" className="relative min-h-[70vh] grid place-items-center">
      <img
        src="https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=2000&auto=format&fit=crop"
        alt="Casas modernas"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-slate-900/60" />
      <div className="relative max-w-4xl mx-auto px-4 text-center text-white space-y-6">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">Encuentra tu <span className="text-amber-400">Hogar Ideal</span></h1>
        <p className="text-lg md:text-xl opacity-90">Busca por ciudad, rango de precio y número de habitaciones.</p>
        <div className="bg-white/95 rounded-2xl p-4 md:p-6 shadow-xl grid md:grid-cols-4 gap-3 text-left">
          <input
            className="px-3 py-2 rounded-xl border w-full"
            placeholder="Ciudad (ej. Veracruz)"
            value={filters.city}
            onChange={(e) => setFilters({ ...filters, city: e.target.value })}
          />
          <select
            className="px-3 py-2 rounded-xl border w-full"
            value={filters.beds}
            onChange={(e) => setFilters({ ...filters, beds: e.target.value })}
          >
            <option value="">Habitaciones</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
          <select
            className="px-3 py-2 rounded-xl border w-full"
            value={filters.price}
            onChange={(e) => setFilters({ ...filters, price: e.target.value })}
          >
            <option value="">Precio máximo</option>
            <option value="2000000">$2,000,000</option>
            <option value="3000000">$3,000,000</option>
            <option value="4000000">$4,000,000</option>
            <option value="5000000">$5,000,000</option>
          </select>
          <button
            onClick={onSearch}
            className="px-4 py-3 rounded-xl bg-amber-500 text-white font-semibold shadow hover:bg-amber-600"
          >
            Buscar
          </button>
        </div>
      </div>
    </section>
  );
}

function FeaturedCarousel({ items, onOpenDetail }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), 4500);
    return () => clearInterval(id);
  }, [items.length]);

  if (!items.length) return null;

  const current = items[index];
  return (
    <section className="bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Propiedades destacadas</h2>
          <div className="text-sm text-slate-600">{index + 1} / {items.length}</div>
        </div>
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <div className="relative rounded-2xl overflow-hidden shadow">
            <img src={current.images[0]} alt={current.title} className="w-full h-80 object-cover" />
          </div>
          <div className="flex flex-col justify-between p-2 md:p-4">
            <div>
              <h3 className="text-xl md:text-2xl font-semibold text-slate-900">{current.title}</h3>
              <p className="text-amber-600 font-bold text-lg md:text-xl mt-1">{currency(current.price)}</p>
              <p className="text-slate-600 mt-2">{current.city} • {current.size} m² • {current.beds} hab • {current.baths} baños</p>
              <p className="text-slate-700 mt-3 line-clamp-3">{current.description}</p>
            </div>
            <div className="mt-4 flex gap-3">
              <button
                onClick={() => onOpenDetail(current)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
              >Ver detalles</button>
              <a
                href={`https://wa.me/${current.agent.whatsapp}?text=${encodeURIComponent("Hola, me interesa la propiedad: " + current.title)}`}
                target="_blank" rel="noreferrer"
                className="px-4 py-2 rounded-xl border border-amber-500 text-amber-700 hover:bg-amber-50"
              >WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Filters({ filters, setFilters, types }) {
  return (
    <div className="bg-white border rounded-2xl p-4 flex flex-wrap gap-3">
      <input
        className="px-3 py-2 rounded-xl border"
        placeholder="Ciudad"
        value={filters.city}
        onChange={(e) => setFilters({ ...filters, city: e.target.value })}
      />
      <select
        className="px-3 py-2 rounded-xl border"
        value={filters.type}
        onChange={(e) => setFilters({ ...filters, type: e.target.value })}
      >
        <option value="">Tipo</option>
        {types.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>
      <select
        className="px-3 py-2 rounded-xl border"
        value={filters.beds}
        onChange={(e) => setFilters({ ...filters, beds: e.target.value })}
      >
        <option value="">Habitaciones</option>
        <option value="1">1+</option>
        <option value="2">2+</option>
        <option value="3">3+</option>
        <option value="4">4+</option>
      </select>
      <select
        className="px-3 py-2 rounded-xl border"
        value={filters.price}
        onChange={(e) => setFilters({ ...filters, price: e.target.value })}
      >
        <option value="">Precio máx</option>
        <option value="2000000">$2,000,000</option>
        <option value="3000000">$3,000,000</option>
        <option value="4000000">$4,000,000</option>
        <option value="5000000">$5,000,000</option>
      </select>
      <button onClick={() => setFilters({ city: "", type: "", beds: "", price: "" })} className="px-3 py-2 rounded-xl border hover:bg-slate-50">Limpiar</button>
    </div>
  );
}

function PropertyCard({ p, onOpenDetail }) {
  return (
    <div className="rounded-2xl overflow-hidden border bg-white hover:shadow-lg transition flex flex-col">
      <div className="relative">
        <img src={p.images[0]} alt={p.title} className="w-full h-48 object-cover" />
        {p.featured && (
          <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs px-3 py-1 rounded-full shadow">Destacada</span>
        )}
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h4 className="font-semibold text-slate-900 line-clamp-1">{p.title}</h4>
        <div className="text-amber-600 font-bold mt-1">{currency(p.price)}</div>
        <div className="text-sm text-slate-600 mt-1">{p.city} • {p.size} m² • {p.beds} hab • {p.baths} baños</div>
        <div className="mt-auto pt-3 flex gap-2">
          <button onClick={() => onOpenDetail(p)} className="px-3 py-2 rounded-xl bg-slate-900 text-white text-sm hover:bg-slate-800">Ver detalles</button>
          <a
            href={`https://wa.me/${p.agent.whatsapp}?text=${encodeURIComponent("Hola, me interesa la propiedad: " + p.title)}`}
            target="_blank" rel="noreferrer"
            className="px-3 py-2 rounded-xl border text-sm border-amber-500 text-amber-700 hover:bg-amber-50"
          >WhatsApp</a>
        </div>
      </div>
    </div>
  );
}

function PropertiesSection({ items, filters, setFilters, onOpenDetail }) {
  const types = useMemo(() => Array.from(new Set(items.map((i) => i.type))), [items]);
  const filtered = useMemo(() => items.filter((p) => {
    if (filters.city && !p.city.toLowerCase().includes(filters.city.toLowerCase())) return false;
    if (filters.type && p.type !== filters.type) return false;
    if (filters.beds && p.beds < Number(filters.beds)) return false;
    if (filters.price && p.price > Number(filters.price)) return false;
    return true;
  }), [items, filters]);

  return (
    <section id="properties" className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Propiedades</h2>
          <span className="text-sm text-slate-600">{filtered.length} resultados</span>
        </div>
        <Filters filters={filters} setFilters={setFilters} types={types} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <PropertyCard key={p.id} p={p} onOpenDetail={onOpenDetail} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery({ images }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="rounded-2xl overflow-hidden">
        <img src={images[active]} alt={`foto-${active}`} className="w-full h-72 object-cover" />
      </div>
      <div className="flex gap-3 mt-3 overflow-x-auto">
        {images.map((src, i) => (
          <button key={i} onClick={() => setActive(i)} className={`h-16 w-28 rounded-xl overflow-hidden border ${active===i?"border-amber-500":"border-slate-200"}`}>
            <img src={src} alt={`mini-${i}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

function PropertyDetailModal({ property, onClose }) {
  if (!property) return null;
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 grid place-items-center p-4">
      <div className="bg-white max-w-5xl w-full rounded-2xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <h3 className="font-bold text-lg">{property.title}</h3>
          <button onClick={onClose} className="px-3 py-1 rounded-lg border hover:bg-slate-50">Cerrar</button>
        </div>
        <div className="grid lg:grid-cols-2 gap-6 p-4">
          <Gallery images={property.images} />
          <div className="space-y-4">
            <div>
              <div className="text-2xl font-bold text-amber-600">{currency(property.price)}</div>
              <div className="text-slate-600 mt-1">{property.city} • {property.size} m² • {property.beds} hab • {property.baths} baños</div>
            </div>
            <p className="text-slate-700">{property.description}</p>
            <div>
              <h4 className="font-semibold mb-2">Ubicación</h4>
              <div className="rounded-2xl overflow-hidden border">
                <iframe
                  title="mapa"
                  width="100%"
                  height="220"
                  loading="lazy"
                  style={{ border: 0 }}
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(property.location.query)}&output=embed`}
                />
              </div>
            </div>
            <div className="rounded-2xl border p-4">
              <h4 className="font-semibold">Agente</h4>
              <p className="text-slate-700">{property.agent.name}</p>
              <div className="text-sm text-slate-600">Tel: <a className="underline" href={`tel:${property.agent.phone}`}>{property.agent.phone}</a></div>
              <div className="text-sm text-slate-600">Email: <a className="underline" href={`mailto:${property.agent.email}`}>{property.agent.email}</a></div>
              <div className="mt-3 flex gap-2">
                <a
                  href={`https://wa.me/${property.agent.whatsapp}?text=${encodeURIComponent("Hola, me interesa la propiedad: " + property.title)}`}
                  target="_blank" rel="noreferrer"
                  className="px-3 py-2 rounded-xl bg-emerald-500 text-white text-sm hover:bg-emerald-600"
                >WhatsApp</a>
                <a
                  href="#contact"
                  className="px-3 py-2 rounded-xl border text-sm hover:bg-slate-50"
                >Agendar visita</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-14">
      <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
        <img
          src="https://images.unsplash.com/photo-1600585154340-1e04c83f2d1d?q=80&w=1600&auto=format&fit=crop"
          alt="Equipo"
          className="rounded-2xl shadow object-cover h-72 w-full"
        />
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">Sobre nosotros</h2>
          <p className="text-slate-700">En Hogar Ideal ayudamos a familias y a inversionistas a encontrar propiedades con alto valor. Nuestro equipo combina tecnología y experiencia para ofrecer una búsqueda rápida y segura.</p>
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="rounded-2xl border p-4 text-center">
              <div className="text-2xl font-bold text-amber-600">+8</div>
              <div className="text-xs text-slate-600">Años de experiencia</div>
            </div>
            <div className="rounded-2xl border p-4 text-center">
              <div className="text-2xl font-bold text-amber-600">+500</div>
              <div className="text-xs text-slate-600">Propiedades vendidas</div>
            </div>
            <div className="rounded-2xl border p-4 text-center">
              <div className="text-2xl font-bold text-amber-600">4.9★</div>
              <div className="text-xs text-slate-600">Satisfacción</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { name: "Carlos & Sofía", text: "Encontramos nuestra casa perfecta en menos de 2 semanas. Excelente atención.", city: "CDMX" },
    { name: "Mariana R.", text: "El proceso fue súper claro y rápido. Muy recomendable.", city: "Guadalajara" },
    { name: "Familia Torres", text: "Nos ayudaron a vender y comprar con una estrategia impecable.", city: "Veracruz" },
  ];
  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">Testimonios</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <div key={i} className="rounded-2xl border p-6 bg-slate-50">
              <div className="text-slate-700">“{t.text}”</div>
              <div className="mt-4 text-sm text-slate-600">— {t.name} • {t.city}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const submit = (e) => {
    e.preventDefault();
    alert("¡Gracias! Te contactaremos muy pronto.");
    // Aquí conectarías con tu backend o servicio (Formspree, EmailJS, etc.)
    setForm({ name: "", email: "", message: "" });
  };
  return (
    <section id="contact" className="py-14 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">Contacto</h2>
          <p className="text-slate-700 mb-4">Escríbenos y un asesor se pondrá en contacto contigo.</p>
          <form onSubmit={submit} className="rounded-2xl border bg-white p-5 space-y-3">
            <input className="px-3 py-2 rounded-xl border w-full" placeholder="Nombre" value={form.name} onChange={(e)=>setForm({ ...form, name: e.target.value })} required />
            <input type="email" className="px-3 py-2 rounded-xl border w-full" placeholder="Email" value={form.email} onChange={(e)=>setForm({ ...form, email: e.target.value })} required />
            <textarea className="px-3 py-2 rounded-xl border w-full h-28" placeholder="Mensaje" value={form.message} onChange={(e)=>setForm({ ...form, message: e.target.value })} required />
            <button type="submit" className="px-4 py-3 rounded-xl bg-amber-500 text-white font-semibold hover:bg-amber-600">Enviar mensaje</button>
          </form>
          <div className="mt-6 space-y-1 text-slate-700">
            <div>📞 <a className="underline" href="tel:+525512345678">+52 55 1234 5678</a></div>
            <div>✉️ <a className="underline" href="mailto:contacto@hogarideal.mx">contacto@hogarideal.mx</a></div>
            <div>💬 <a className="underline" href="https://wa.me/521234567890" target="_blank" rel="noreferrer">WhatsApp</a></div>
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden border min-h-[320px]">
          <iframe
            title="oficina"
            width="100%"
            height="100%"
            loading="lazy"
            style={{ minHeight: 320, border: 0 }}
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent("Oficinas Hogar Ideal, CDMX")}&output=embed`}
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-100 py-8">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-6 items-center">
        <div className="space-y-2">
          <div className="font-bold text-lg">🏡 Hogar <span className="text-amber-400">Ideal</span></div>
          <div className="text-sm text-slate-400">© {new Date().getFullYear()} Hogar Ideal. Todos los derechos reservados.</div>
        </div>
        <nav className="flex gap-4 justify-center md:justify-start">
          <a href="#home" className="hover:text-amber-400">Inicio</a>
          <a href="#properties" className="hover:text-amber-400">Propiedades</a>
          <a href="#about" className="hover:text-amber-400">Sobre nosotros</a>
          <a href="#contact" className="hover:text-amber-400">Contacto</a>
        </nav>
        <div className="flex gap-4 justify-end">
          <a className="hover:text-amber-400" href="#" aria-label="Facebook">Facebook</a>
          <a className="hover:text-amber-400" href="#" aria-label="Instagram">Instagram</a>
          <a className="hover:text-amber-400" href="#" aria-label="TikTok">TikTok</a>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFloating() {
  return (
    <a
      href="https://wa.me/521234567890?text=Hola,%20me%20gustaría%20más%20información%20sobre%20propiedades"
      target="_blank" rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 rounded-full shadow-lg bg-emerald-500 text-white px-5 py-3 hover:bg-emerald-600"
    >
      WhatsApp
    </a>
  );
}

function AdminPanel({ open, onClose, onAdd }) {
  const [f, setF] = useState({
    title: "", price: "", city: "", size: "", beds: "", baths: "", type: "Casa", image: "", description: "", location: "",
  });
  const submit = (e) => {
    e.preventDefault();
    const newProp = {
      id: Date.now(),
      title: f.title,
      price: Number(f.price),
      city: f.city,
      size: Number(f.size),
      beds: Number(f.beds),
      baths: Number(f.baths),
      type: f.type,
      featured: false,
      agent: { name: "Equipo Hogar Ideal", phone: "+52 55 1234 5678", whatsapp: "521234567890", email: "contacto@hogarideal.mx" },
      images: [f.image || "https://images.unsplash.com/photo-1505691723518-36a5ac3b2d52?q=80&w=1600&auto=format&fit=crop"],
      location: { query: f.location || f.city },
      description: f.description || "Propiedad añadida desde el panel de administración (demo).",
    };
    onAdd(newProp);
    onClose();
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 grid place-items-center p-4">
      <div className="bg-white max-w-3xl w-full rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <h3 className="font-bold">Panel de administración (demo)</h3>
          <button onClick={onClose} className="px-3 py-1 rounded-lg border hover:bg-slate-50">Cerrar</button>
        </div>
        <form onSubmit={submit} className="grid md:grid-cols-2 gap-4 p-4">
          <input className="px-3 py-2 rounded-xl border" placeholder="Título" value={f.title} onChange={(e)=>setF({...f, title:e.target.value})} required />
          <input className="px-3 py-2 rounded-xl border" type="number" placeholder="Precio (MXN)" value={f.price} onChange={(e)=>setF({...f, price:e.target.value})} required />
          <input className="px-3 py-2 rounded-xl border" placeholder="Ciudad" value={f.city} onChange={(e)=>setF({...f, city:e.target.value})} required />
          <input className="px-3 py-2 rounded-xl border" type="number" placeholder="Tamaño (m²)" value={f.size} onChange={(e)=>setF({...f, size:e.target.value})} required />
          <input className="px-3 py-2 rounded-xl border" type="number" placeholder="Habitaciones" value={f.beds} onChange={(e)=>setF({...f, beds:e.target.value})} required />
          <input className="px-3 py-2 rounded-xl border" type="number" placeholder="Baños" value={f.baths} onChange={(e)=>setF({...f, baths:e.target.value})} required />
          <select className="px-3 py-2 rounded-xl border" value={f.type} onChange={(e)=>setF({...f, type:e.target.value})}>
            <option>Casa</option>
            <option>Departamento</option>
            <option>Terreno</option>
          </select>
          <input className="px-3 py-2 rounded-xl border" placeholder="URL imagen principal" value={f.image} onChange={(e)=>setF({...f, image:e.target.value})} />
          <input className="px-3 py-2 rounded-xl border md:col-span-2" placeholder="Ubicación / Google Maps query" value={f.location} onChange={(e)=>setF({...f, location:e.target.value})} />
          <textarea className="px-3 py-2 rounded-xl border md:col-span-2" placeholder="Descripción" value={f.description} onChange={(e)=>setF({...f, description:e.target.value})} />
          <div className="md:col-span-2 flex items-center justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border hover:bg-slate-50">Cancelar</button>
            <button type="submit" className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800">Añadir propiedad</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function App() {
  const [allProps, setAllProps] = useState(INITIAL_PROPERTIES);
  const [filters, setFilters] = useState({ city: "", beds: "", price: "", type: "" });
  const [searchTrigger, setSearchTrigger] = useState(0);
  const [detail, setDetail] = useState(null);
  const [adminOpen, setAdminOpen] = useState(false);

  // Simula scroll suave con hash links
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const featured = useMemo(() => allProps.filter((p) => p.featured), [allProps]);

  const handleAddProperty = (p) => setAllProps((prev) => [p, ...prev]);

  return (
    <div className="font-sans text-slate-800 bg-white">
      <Header onOpenAdmin={() => setAdminOpen(true)} />
      <Hero onSearch={() => setSearchTrigger((n) => n + 1)} filters={filters} setFilters={setFilters} />
      <FeaturedCarousel items={featured} onOpenDetail={setDetail} />
      <PropertiesSection items={allProps} filters={filters} setFilters={setFilters} onOpenDetail={setDetail} />
      <Testimonials />
      <AboutSection />
      <ContactSection />
      <Footer />

      <WhatsAppFloating />

      <PropertyDetailModal property={detail} onClose={() => setDetail(null)} />
      <AdminPanel open={adminOpen} onClose={() => setAdminOpen(false)} onAdd={handleAddProperty} />

      {/* --- INTEGRACIÓN DE CHAT EN VIVO (EJEMPLO):
        Para Tawk.to pega el script en tu HTML principal (public/index.html):
        <script type="text/javascript">
          var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
          (function(){
          var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
          s1.async=true;
          s1.src='https://embed.tawk.to/TU_PROP_ID/DEFAULT';
          s1.charset='UTF-8';
          s1.setAttribute('crossorigin','*');
          s0.parentNode.insertBefore(s1,s0);
          })();
        </script>
      --- */}

      {/* SEO (meta tags) y SSL se configuran fuera de este componente, en hosting/dominio. */}

      {/* NOTA: Este demo usa Tailwind. En tu proyecto real, asegúrate de tener Tailwind configurado.
        Para una versión sin Tailwind, reemplaza las clases por CSS propio.
      */}
    </div>
  );
}
