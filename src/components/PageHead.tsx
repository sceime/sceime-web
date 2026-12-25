export default function PageHead({ titulo, texto }: { titulo: string; texto?: string }) {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-6 pt-14">
      <h1 className="text-4xl font-bold">{titulo}</h1>
      {texto && <p className="mt-3 max-w-2xl text-gris">{texto}</p>}
    </div>
  );
}
