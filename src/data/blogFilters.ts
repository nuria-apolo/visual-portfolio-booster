export const blogFilters = [
  { label: "Estrategia", tone: "strategy" },
  { label: "Sistemas", tone: "systems" },
  { label: "IA", tone: "ai" },
  { label: "Branding", tone: "branding" },
  { label: "Marca", tone: "brand" },
  { label: "Dirección", tone: "direction" },
  { label: "Identidad", tone: "identity" },
  { label: "Producto", tone: "product" },
] as const;

export const articleFilters: Record<string, readonly string[]> = {
  "design-tokens-que-son": ["Sistemas", "Producto", "Identidad"],
  "inteligencia-artesanal": ["IA"],
  "posicionamiento-de-marca": ["Estrategia", "Branding", "Marca"],
  "que-es-inteligencia-artificial": ["IA", "Estrategia", "Producto"],
  "una-interfaz-tambien-es-branding": ["Branding", "Identidad", "Producto"],
  "del-brand-system-al-design-system": ["Sistemas", "Branding", "Identidad", "Producto"],
  "una-marca-digital-necesita-reglas-no-aplicaciones": ["Estrategia", "Sistemas", "Marca"],
  "branding-y-producto-deberian-hablar-mas": ["Branding", "Marca", "Producto"],
  "disenar-sistemas-no-pantallas": ["Sistemas", "Producto", "Dirección"],
  "que-cambia-la-ia-en-el-trabajo-de-diseno": ["IA", "Estrategia", "Dirección"],
};
