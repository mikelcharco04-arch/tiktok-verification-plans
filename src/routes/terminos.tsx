import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft } from "@/components/FlexIcons";

export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: [
      { title: "Términos y condiciones — Verificado TikTok" },
      { name: "description", content: "Condiciones del servicio de preparación y gestión de verificación para TikTok." },
      { property: "og:title", content: "Términos y condiciones — Verificado TikTok" },
      { property: "og:description", content: "Condiciones del servicio de preparación y gestión de verificación para TikTok." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Terms,
});

const sections = [
  ["1. Objeto del servicio", "Verificado TikTok ofrece un servicio de asesoría, preparación de perfil y gestión de la solicitud de verificación ante TikTok. No somos parte de TikTok ni estamos afiliados, patrocinados o aprobados por TikTok o ByteDance."],
  ["2. Resultado no garantizado", "La concesión de la insignia de verificado depende exclusivamente de TikTok y de sus criterios. No garantizamos la obtención de la insignia; el servicio contratado consiste en el trabajo de preparación y gestión descrito en cada plan."],
  ["3. Datos de la cuenta", "Solo solicitamos tu nombre de usuario público. Nunca te pediremos tu contraseña ni códigos de acceso. Si alguien te los pide en nuestro nombre, no los compartas."],
  ["4. Precios y pago", "Los precios se muestran en euros e incluyen los impuestos aplicables. El pago es único y se realiza por adelantado a través de un proveedor de pagos seguro."],
  ["5. Plazos de entrega", "Los plazos indicados en cada plan comienzan desde la confirmación del pago y se refieren a la entrega de nuestro trabajo, no a la respuesta de TikTok."],
  ["6. Cancelaciones y reembolsos", "Puedes cancelar y solicitar el reembolso íntegro antes de que comencemos el trabajo. Una vez iniciado, el reembolso será proporcional al trabajo pendiente."],
  ["7. Obligaciones del usuario", "Te comprometes a facilitar información veraz y a cumplir las Normas de la comunidad y los Términos de servicio de TikTok."],
  ["8. Privacidad", "Tratamos tus datos únicamente para prestar el servicio contratado y no los cedemos a terceros salvo obligación legal o al proveedor de pagos."],
  ["9. Contacto", "Para cualquier consulta sobre estos términos puedes escribirnos desde los canales de soporte indicados en tu plan."],
];

function Terms() {
  return (
    <main className="min-h-dvh bg-background px-5 pb-16 pt-6 text-foreground">
      <div className="mx-auto w-full max-w-md">
        <Link to="/" className="-ml-1 inline-flex h-10 items-center text-[17px] text-primary">
          <ChevronLeft className="h-6 w-6" /> Volver
        </Link>
        <h1 className="mt-6 text-[32px] font-semibold tracking-[-0.02em]">Términos y condiciones</h1>
        <p className="mt-2 text-[13px] text-muted-foreground">Última actualización: noviembre de 2026</p>
        <div className="mt-8 divide-y divide-border rounded-[22px] border border-border bg-card">
          {sections.map(([t, b]) => (
            <section key={t} className="p-5">
              <h2 className="text-[16px] font-semibold">{t}</h2>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{b}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
