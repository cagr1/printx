import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto | PrintX EC",
  description: "Contacta a PrintX EC por WhatsApp o Instagram. Estamos en Riobamba, Ecuador.",
};

const contactMethods = [
  {
    icon: "whatsapp",
    title: "WhatsApp Principal",
    value: "098 548 2535",
    href: "https://wa.me/593985482535?text=Hola, me interesan los productos de PrintX",
    description: "Respuesta rápida para cotizaciones",
    primary: true,
  },
  {
    icon: "whatsapp",
    title: "WhatsApp Secundario",
    value: "095 927 2361",
    href: "https://wa.me/593959272361?text=Hola, me interesan los productos de PrintX",
    description: "Alternativa de contacto",
    primary: false,
  },
  {
    icon: "instagram",
    title: "Instagram",
    value: "@printx_ec",
    href: "https://instagram.com/printx_ec",
    description: "Síguenos para ver nuestros trabajos",
    primary: false,
  },
];

const businessInfo = [
  {
    icon: "location",
    title: "Ubicación",
    value: "Riobamba, Ecuador",
  },
  {
    icon: "clock",
    title: "Horario de atención",
    value: "Lunes a Sábado: 8:00 - 18:00",
  },
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

function LocationIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

export default function ContactoPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-card border-b border-border">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="max-w-2xl">
            <p className="text-[#d4a843] font-medium tracking-wide uppercase text-sm mb-4">
              Estamos aquí para ayudarte
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Contacto
            </h1>
            <p className="text-lg text-muted-foreground">
              Escríbenos por WhatsApp para cotizaciones personalizadas. 
              Respondemos rápido y podemos asesorarte en tu pedido.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-6 mb-12">
            {contactMethods.map((method) => (
              <a
                key={method.title}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-6 rounded-2xl border transition-all duration-300 group ${
                  method.primary
                    ? "bg-[#d4a843] border-[#d4a843] hover:bg-[#e4c470] hover:border-[#e4c470]"
                    : "bg-card border-border hover:border-[#d4a843]/50"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                      method.primary ? "bg-background/20" : "bg-[#d4a843]/10"
                    }`}
                  >
                    {method.icon === "whatsapp" ? (
                      <WhatsAppIcon className={`w-6 h-6 ${method.primary ? "text-background" : "text-[#d4a843]"}`} />
                    ) : (
                      <InstagramIcon className={`w-6 h-6 ${method.primary ? "text-background" : "text-[#d4a843]"}`} />
                    )}
                  </div>
                  <div>
                    <h3 className={`font-semibold mb-1 ${method.primary ? "text-background" : "text-foreground"}`}>
                      {method.title}
                    </h3>
                    <p className={`text-lg font-medium mb-1 ${method.primary ? "text-background" : "text-[#d4a843]"}`}>
                      {method.value}
                    </p>
                    <p className={`text-sm ${method.primary ? "text-background/80" : "text-muted-foreground"}`}>
                      {method.description}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Info Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {businessInfo.map((info) => (
              <div
                key={info.title}
                className="flex items-center gap-4 p-6 bg-card border border-border rounded-2xl"
              >
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                  {info.icon === "location" ? (
                    <LocationIcon className="w-6 h-6 text-[#d4a843]" />
                  ) : (
                    <ClockIcon className="w-6 h-6 text-[#d4a843]" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                  <p className="text-muted-foreground">{info.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-card border-t border-border py-12 lg:py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Listo para hacer tu pedido?
            </h2>
            <p className="text-muted-foreground mb-8">
              Escríbenos por WhatsApp con los productos que necesitas y te enviamos 
              la cotización en minutos.
            </p>
            <a
              href="https://wa.me/593985482535?text=Hola, quiero hacer un pedido de empaques"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#d4a843] text-background font-semibold rounded-full hover:bg-[#e4c470] transition-colors text-lg"
            >
              <WhatsAppIcon className="w-6 h-6" />
              Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
