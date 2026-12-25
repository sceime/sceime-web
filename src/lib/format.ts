export const bs = (n: number) => (n > 0 ? `Bs ${n}` : "Precio por definir");
export const fecha = (iso: string) => new Date(iso + "T12:00:00").toLocaleDateString("es-BO", { day: "numeric", month: "long", year: "numeric" });
