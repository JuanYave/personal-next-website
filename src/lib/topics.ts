import type { Language } from "@/components/language/language-provider";

const labels: Record<string, [string,string]> = {
  ai:["IA","AI"], architecture:["arquitectura","architecture"], authorization:["autorización","authorization"],
  "amazon-bedrock":["Amazon Bedrock","Amazon Bedrock"], apis:["API","APIs"], debugging:["depuración","debugging"],
  design:["diseño","design"], "data-pipelines":["procesamiento de datos","data pipelines"],
  "event-driven":["arquitectura basada en eventos","event-driven"], leadership:["liderazgo","leadership"],
  mcp:["MCP","MCP"], microservices:["microservicios","microservices"], observability:["observabilidad","observability"],
  performance:["rendimiento","performance"], productivity:["productividad","productivity"], slack:["Slack","Slack"],
  sql:["SQL","SQL"], "team-enablement":["capacitación del equipo","team enablement"], workflow:["flujo de trabajo","workflow"],
};
export function topic(tag:string, lang:Language) {
  return labels[tag]?.[lang === "es" ? 0 : 1] ?? tag;
}
