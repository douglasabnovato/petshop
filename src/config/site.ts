/* Dados do negócio em um só lugar (antes espalhados e com placeholders em vários componentes); preencha com os dados reais */
export const site = {
  name: "Pet Shop Dev",
  description: "Banho e tosa, consulta veterinária, táxi pet e hotel para pets em Campo Grande (MS).",
  url: "https://douglasabnovato.github.io/petshop/",
  /* Número de exemplo, que não existe: com isDemo, o link do WhatsApp abre sem número */
  whatsapp: "5567000000000",
  phoneDisplay: "(67) 00000-0000",
  email: "contato@petshopdev.example",
  address: "Rua X, Centro, Campo Grande - MS",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Centro%2C+Campo+Grande+-+MS",
  openingHours: "Segunda a sábado, das 8h às 18h",
  /* Mesmo horário no formato do schema.org (dados estruturados) */
  openingHoursSchema: ["Mo-Sa 08:00-18:00"],
  addressParts: { street: "Rua X, Centro", city: "Campo Grande", region: "MS", country: "BR" },
  social: [
    { name: "Facebook", url: "" },
    { name: "Instagram", url: "" },
    { name: "YouTube", url: "" },
  ],
  isDemo: true,
} as const;
/* Fim de site.ts */
