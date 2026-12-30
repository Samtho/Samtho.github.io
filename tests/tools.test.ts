import { existsSync, readdirSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { publicProjects } from "@/data/projects";
import { toolGroups, toolWorks } from "@/data/tools";

const tools = toolGroups.flatMap((group) => group.tools);

describe("herramientas", () => {
  it("cada una tiene su logo y no sobra ninguno", () => {
    expect(tools.filter((tool) => !existsSync(`public/tools/${tool.id}.svg`))).toEqual([]);
    expect(readdirSync("public/tools").sort()).toEqual(tools.map((tool) => `${tool.id}.svg`).sort());
  });

  it("ningun logo pesa mas de 12 KB", () => {
    expect(readdirSync("public/tools").filter((file) => statSync(`public/tools/${file}`).size > 12_288)).toEqual([]);
  });

  it("no se repiten", () => {
    expect(new Set(tools.map((tool) => tool.id)).size).toBe(tools.length);
  });

  it("los trabajos son apps publicadas, con su nombre, el master o esta pagina", () => {
    const names = new Map(publicProjects().map((project) => [project.id, project.name]));
    const apps = toolWorks.filter((work) => work.id !== "master" && work.id !== "site");
    expect(apps.filter((work) => names.get(work.id) !== work.name.es)).toEqual([]);
  });

  it("elegir un trabajo siempre enciende algo", () => {
    expect(toolWorks.filter((work) => !tools.some((tool) => tool.works.includes(work.id)))).toEqual([]);
  });

  // Si la ficha de una app dice que usa algo que esta en la caja, aqui tambien.
  it("cuadran con el stack de cada app", () => {
    const chosen = publicProjects().filter((project) => toolWorks.some((work) => work.id === project.id));
    const missing = chosen.flatMap((project) =>
      tools
        .filter((tool) => project.stack.some((item) => item === tool.name || item.startsWith(`${tool.name} `)))
        .filter((tool) => !tool.works.some((work) => work === project.id))
        .map((tool) => `${project.id}: ${tool.name}`),
    );
    expect(missing).toEqual([]);
  });
});
