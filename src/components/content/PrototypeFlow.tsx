export default function PrototypeFlow({ es }: { es: boolean }) {
  const steps = [
    ["Tableau", es ? "Consulta mediante MCP" : "Read via MCP"],
    ["Amazon Bedrock", es ? "Un proceso local solicita etiquetas" : "Local process requests tag suggestions"],
    ["Slack", es ? "Aceptar, rechazar o corregir" : "Accept, reject or correct"],
    [es ? "Base local" : "Local database", es ? "Guarda decisiones" : "Stores decisions"],
  ];
  return (
    <figure className="my-7 rounded-xl bg-[var(--accent-soft)] p-4">
      <figcaption className="font-semibold">{es ? "Flujo del prototipo" : "Prototype flow"}</figcaption>
      <ol role="list" className="mt-3 grid gap-2">
        {steps.map(([name, action], index) => (
          <li key={name} className="flex items-center gap-3 rounded-lg bg-sidebar-bg p-3">
            <span aria-hidden className="text-accent font-bold">{index + 1}</span>
            <div><strong>{name}</strong><br />{action}</div>
          </li>
        ))}
      </ol>
      <p className="mt-3">{es ? "El reporte de Tableau no se modificó." : "The Tableau report remained unchanged."}</p>
    </figure>
  );
}
