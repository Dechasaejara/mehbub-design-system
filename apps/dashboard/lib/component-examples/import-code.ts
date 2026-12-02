export function importCode(name: string, body: string) {
  return `import { ${name} } from "@dechasaejara/react";\n\n${body}`;
}
