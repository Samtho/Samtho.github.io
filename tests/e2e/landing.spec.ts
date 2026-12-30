import { expect, type Page, test } from "@playwright/test";

const dial = (page: Page) => page.getByRole("slider");
const calm = { reducedMotion: "reduce" } as const;

test.describe("portada", () => {
  test("dice quien es y que hace nada mas abrir", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Soy Samuel Ortega, Product Manager que construye apps con IA",
    );
  });

  test("el dial recorre la trayectoria con el teclado", async ({ page }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    await expect(dial(page)).toHaveAttribute("aria-valuetext", /Giunti Psychometrics/);
    await dial(page).focus();
    await page.keyboard.press("Home");
    await expect(dial(page)).toHaveAttribute("aria-valuetext", /Banco Central de Venezuela/);
  });

  test("los botones pasan por todas las etapas, sin saltarse ninguna", async ({ page }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    const previous = page.getByRole("button", { name: "Etapa anterior" });
    const heard = new Set([await dial(page).getAttribute("aria-valuetext")]);
    while (await previous.isEnabled()) {
      await previous.click();
      heard.add(await dial(page).getAttribute("aria-valuetext"));
    }
    // Once etapas: diez empleos y el master.
    expect(heard.size).toBe(11);
  });

  test("solo se lee una etapa a la vez", async ({ page }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    await expect(page.locator(".dial__station:visible")).toHaveCount(1);
  });
});

test.describe("proyectos", () => {
  // La regla que sostiene el rendimiento de la pagina.
  test("no hay ningun iframe hasta pulsar Usar aqui", async ({ page, isMobile }) => {
    await page.goto("/");
    await expect(page.locator("iframe")).toHaveCount(0);
    const use = page.getByRole("button", { name: "Usar aquí", exact: true });

    if (isMobile) {
      await expect(use).toBeHidden();
      await expect(page.getByRole("link", { name: "Abrir en otra pestaña" })).toBeVisible();
      return;
    }
    await use.click();
    await expect(page.locator("iframe")).toHaveAttribute("src", "https://samtho.github.io/jano-web/");
    await page.getByRole("button", { name: "Cerrar la app" }).click();
    await expect(page.locator("iframe")).toHaveCount(0);
  });

  test("las flechas cambian de app", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("tab", { name: "Jano" }).focus();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("tab", { name: "Aura Closet" })).toBeFocused();
    await expect(page.locator("#apps").getByRole("tabpanel")).toHaveAttribute("id", "aura-closet");
  });
});

test.describe("casos", () => {
  test("se abre uno y los demas quedan plegados", async ({ page }) => {
    await page.goto("/");
    const block = page.locator("#cases");
    const store = block.getByRole("button", { name: "La tienda de Italia" });
    const report = block.getByRole("button", { name: "El reporte mensual" });
    await expect(store).toHaveAttribute("aria-expanded", "true");
    await report.click();
    await expect(report).toHaveAttribute("aria-expanded", "true");
    await expect(store).toHaveAttribute("aria-expanded", "false");
    await expect(block.getByText("Menos de 1 hora")).toBeVisible();
    await expect(block.getByText("Octubre de 2026")).toBeHidden();
    await expect(block.locator(".case__body:visible")).toHaveCount(1);
  });

  test("apilados, el caso que se toca no se mueve de su sitio", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const report = page.locator("#cases").getByRole("button", { name: "El reporte mensual" });
    await report.scrollIntoViewIfNeeded();
    const top = () => report.evaluate((node) => node.getBoundingClientRect().top);
    const before = await top();
    await report.click();
    await page.waitForTimeout(400);
    expect(Math.abs((await top()) - before)).toBeLessThan(3);
  });

  test("el movimiento se puede parar", async ({ page }) => {
    await page.goto("/");
    const block = page.locator("#cases");
    const wire = block.locator(".scene__wire:visible").first();
    const state = () => wire.evaluate((node) => getComputedStyle(node).animationPlayState);
    expect(await state()).toBe("running");
    await block.getByRole("button", { name: "Pausar" }).click();
    expect(await state()).toBe("paused");
    await expect(block.getByRole("button", { name: "Reanudar" })).toBeVisible();
  });

  test("sin movimiento se ve el final, con todo en su sitio", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const block = page.locator("#cases");
    await block.getByRole("button", { name: "El reporte mensual" }).click();
    const opacity = (name: string) => block.locator(name).evaluate((node) => getComputedStyle(node).opacity);
    expect(await opacity(".scene__status--done")).toBe("1");
    expect(await opacity(".scene__status--missing")).toBe("0");
    await expect(block.getByRole("button", { name: /Pausar/ })).toHaveCount(0);
  });
});

test.describe("lo que lee una IA", () => {
  // El HTML tal cual, sin ejecutar nada: es lo que recibe un filtro o un asistente.
  test("el HTML trae todas las habilidades, los usos y lo mas reciente primero", async ({ request }) => {
    const html = (await (await request.get("/")).text()).replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
    for (const text of ["Entender el problema antes de construir", "Convertir datos en decisiones", "Decidir qué hace la IA", "Más de 200 carpetas", "Menos de 1 hora", "Llevar producto a producción", "La tienda de Italia", "Lo uso a diario"]) {
      expect(html).toContain(text);
    }
    expect(html.indexOf("feb 2026 a hoy")).toBeLessThan(html.indexOf("jul 2013 a sept 2013"));
  });
});

test.describe("carnet", () => {
  test("se da la vuelta con el boton, al tocarlo y con el teclado", async ({ page }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    const card = page.locator(".badge__card");
    const front = page.locator(".badge__face").first();
    const back = page.locator(".badge__back");
    await expect(front).toContainText("13 años");
    await expect(back).toHaveAttribute("inert", "");
    await expect(back).toBeHidden();

    await page.getByRole("button", { name: "Dale la vuelta" }).click();
    await expect(card).toHaveAttribute("data-flipped", "true");
    await expect(back).not.toHaveAttribute("inert", "");
    await expect(front).toHaveAttribute("inert", "");
    await expect(front).toBeHidden();
    await expect(back).toBeVisible();

    // Safari no enfoca un boton al tocarlo: aqui se llega con el teclado.
    await page.getByRole("button", { name: "Volver al frente" }).focus();
    await page.keyboard.press("Enter");
    await expect(card).toHaveAttribute("data-flipped", "false");
    await card.click();
    await expect(card).toHaveAttribute("data-flipped", "true");
  });

  test("LinkedIn esta en la portada y en el carnet, y abrirlo no gira el carnet", async ({ page, context }) => {
    await context.route("https://www.linkedin.com/**", (route) => route.fulfill({ body: "ok" }));
    await page.emulateMedia(calm);
    await page.goto("/");
    const url = "https://www.linkedin.com/in/ortegasamuel";
    await expect(page.locator("#overview").getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", url);
    const link = page.locator(".badge__face").first().getByRole("link", { name: "ortegasamuel" });
    await expect(link).toHaveAttribute("href", url);
    const [popup] = await Promise.all([page.waitForEvent("popup"), link.click()]);
    await popup.close();
    await expect(page.locator(".badge__card")).toHaveAttribute("data-flipped", "false");
  });

  test("al pasar por un puesto, el nombre de la empresa no pisa la fecha", async ({ page, isMobile }) => {
    test.skip(isMobile, "sin raton en movil");
    await page.emulateMedia(calm);
    for (const width of [1470, 1280, 1024]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const rows = page.locator("#timeline .fold:has(img[data-symbol='true'])");
      expect(await rows.count()).toBeGreaterThan(0);
      for (const row of await rows.all()) {
        await row.locator(".cv__row").hover();
        const name = row.locator(".cv__org > span");
        await expect(name).toHaveCSS("translate", "40px");
        const org = await name.boundingBox();
        const date = await row.locator(".cv__row > .num").boundingBox();
        expect(org && date && org.x + org.width <= date.x, `${width}: ${await name.textContent()}`).toBe(true);
      }
    }
  });

  test("el enlace del reverso lleva al contacto sin girarlo", async ({ page }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    await page.getByRole("button", { name: "Dale la vuelta" }).click();
    await page.locator(".badge__back a").click();
    await expect(page).toHaveURL(/#contact-title$/);
    await expect(page.locator(".badge__card")).toHaveAttribute("data-flipped", "true");
  });

  test("la cinta forma una V que sale de la raya y se junta en el enganche", async ({ page }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    const sides = await page.locator(".badge__cord").evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).rotate));
    expect(sides).toHaveLength(2);
    expect(Number.parseFloat(sides[0]!)).toBe(-Number.parseFloat(sides[1]!));
  });

  test("la cinta corre y se queda quieta con movimiento reducido", async ({ page }) => {
    await page.goto("/");
    const name = () => page.locator(".badge__cord > div").first().evaluate((node) => getComputedStyle(node).animationName);
    expect(await name()).toBe("strap");
    await page.emulateMedia(calm);
    expect(await name()).toBe("none");
  });
});

test("ninguna palabra de un titular lleva fondo de color", async ({ page }) => {
  await page.goto("/");
  const painted = await page.locator(":is(h1, h2) *").evaluateAll(
    (nodes) => nodes.filter((node) => getComputedStyle(node).backgroundColor !== "rgba(0, 0, 0, 0)").length,
  );
  expect(painted).toBe(0);
});

test.describe("logros", () => {
  const track = (page: Page) => page.locator(".deck__track");
  const active = (page: Page) => page.locator('.deck__card[data-on="true"]');

  test("los botones pasan por las seis tarjetas y cada una llega a verse entera", async ({ page }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    const next = page.getByRole("button", { name: "Logro siguiente" });
    await track(page).scrollIntoViewIfNeeded();
    const seen: string[] = [];
    for (let step = 0; step < 6; step += 1) {
      await expect(page.locator(".deck__nav")).toContainText(`${step + 1} de 6`);
      await expect(active(page)).toHaveCount(1);
      seen.push((await active(page).getAttribute("id")) ?? "");
      const box = await active(page).boundingBox();
      const wide = page.viewportSize()?.width ?? 0;
      expect(box && box.x >= 0 && box.x + box.width <= wide + 1, seen.at(-1)).toBe(true);
      if (step < 5) await next.click();
    }
    expect(new Set(seen).size).toBe(6);
    await expect(next).toBeDisabled();
  });

  test("arrastrar con el raton las mueve; la rueda vertical sigue bajando la pagina", async ({ page, isMobile }) => {
    test.skip(isMobile, "en el telefono se arrastra con el dedo");
    await page.emulateMedia(calm);
    await page.goto("/");
    await track(page).scrollIntoViewIfNeeded();
    const box = await track(page).boundingBox();
    if (!box) throw new Error("sin pista");
    const y = box.y + box.height / 2;
    const left = () => track(page).evaluate((node) => node.scrollLeft);

    const before = await page.evaluate(() => window.scrollY);
    await page.mouse.move(box.x + 500, y);
    await page.mouse.wheel(0, 120);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before);
    expect(await left()).toBe(0);

    await page.mouse.down();
    await page.mouse.move(box.x + 100, y, { steps: 5 });
    await page.mouse.up();
    expect(await left()).toBeGreaterThan(300);
  });

  test("tocar una tarjeta que asoma la trae", async ({ page, isMobile }) => {
    test.skip(isMobile, "en el telefono solo se ve una");
    await page.emulateMedia(calm);
    await page.goto("/");
    await page.locator("#bus-operators h3").click();
    await expect(active(page)).toHaveAttribute("id", "bus-operators");
  });
});

test.describe("competencias", () => {
  test("cambiar la palabra cambia la frase y las pruebas", async ({ page }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    await page.getByRole("radio", { name: "datos" }).check();
    await expect(page.getByRole("heading", { name: "Un Product Manager que sabe de datos" })).toBeVisible();
    await page.locator(".proof").getByRole("link", { name: /Panoplia/ }).click();
    await expect(page.locator("#apps").getByRole("tabpanel")).toHaveAttribute("id", "panoplia");
    await expect(page).toHaveURL(/#panoplia$/);
  });
});

test.describe("mapa de Product Manager", () => {
  test("tocar una parte ensenia su pregunta, y solo la suya", async ({ page }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    const plane = page.getByRole("group", { name: "Partes del mapa" });
    await plane.getByRole("button", { name: "Prototipado" }).click();
    await expect(page.locator(".map__card:visible")).toHaveCount(1);
    await expect(page.locator(".map__card:visible")).toContainText("si la idea funciona");
    await page.getByRole("button", { name: "Siguiente parte" }).click();
    await expect(plane.getByRole("button", { name: "Evaluación" })).toHaveAttribute("aria-pressed", "true");
  });

  for (const width of [320, 375, 1024, 1440]) {
    test(`a ${width} ninguna parte tapa a otra`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const overlaps = await page.locator(".node").evaluateAll((nodes) => {
        const boxes = nodes.map((node) => ({ name: node.textContent, box: node.getBoundingClientRect() }));
        return boxes.flatMap((one, index) =>
          boxes.slice(index + 1).filter(({ box }) =>
            one.box.left < box.right && box.left < one.box.right &&
            one.box.top < box.bottom && box.top < one.box.bottom,
          ).map((two) => `${one.name} y ${two.name}`),
        );
      });
      expect(overlaps).toEqual([]);
    });
  }
});

test.describe("certificados", () => {
  test("se ven al pasar el cursor y se abren al pulsar", async ({ page, isMobile }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    const thumb = page.getByRole("button", { name: "Ver el certificado: Certified OKR Foundation" });
    await thumb.scrollIntoViewIfNeeded();
    if (!isMobile) {
      await thumb.hover();
      await expect(page.locator(".cert__peek:visible")).toHaveCount(1);
    }
    await thumb.click();
    const dialog = page.getByRole("dialog", { name: "Certificado: Certified OKR Foundation" });
    await expect(dialog.getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
});

test.describe("contacto", () => {
  test("ningun enlace abre el programa de correo", async ({ page }) => {
    for (const path of ["/", "/en/"]) {
      await page.goto(path);
      await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
    }
  });

  test("el formulario empieza plegado y se abre en el mismo sitio", async ({ page }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    const card = page.locator(".contact__card");
    const closed = (await card.boundingBox())?.height ?? 0;
    await expect(page.getByLabel("Tu mensaje")).toBeHidden();
    await card.getByRole("button", { name: "Escríbeme" }).click();
    await expect(page.getByLabel("Tu mensaje")).toBeVisible();
    expect((await card.boundingBox())?.height ?? 0).toBeGreaterThan(closed + 200);
    await card.getByRole("button", { name: "Cerrar el formulario" }).click();
    await expect(page.getByLabel("Tu mensaje")).toBeHidden();
  });

  test("el CV no se ofrece mientras Sam no lo publique", async ({ page, request }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Descargar CV" })).toHaveCount(0);
    expect((await request.get("/cv-samuel-ortega.pdf")).status()).toBe(404);
  });

  test("Escribeme de la portada abre el formulario", async ({ page }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    await page.locator(".hero").getByRole("link", { name: "Escríbeme" }).click();
    await expect(page.getByRole("heading", { name: "¿Qué producto quieres hacer crecer?" })).toBeInViewport();
    await expect(page.getByLabel("Tu nombre")).toBeVisible();
  });

  test("no se envia a medias y nunca finge un envio", async ({ page }) => {
    // Nada sale de verdad: cualquier llamada al servicio se corta aqui.
    let calls = 0;
    await page.route("https://api.web3forms.com/**", (route) => {
      calls += 1;
      return route.abort();
    });
    await page.goto("/");
    await page.locator(".contact__card").getByRole("button", { name: "Escríbeme" }).click();
    const send = page.getByRole("button", { name: "Enviar mensaje" });
    await send.click();
    await expect(page.getByLabel("Tu nombre")).toBeFocused();
    expect(calls).toBe(0);

    await page.getByLabel("Tu nombre").fill("Ana");
    await page.getByLabel("Tu correo").fill("ana@example.com");
    await page.getByLabel("Tu mensaje").fill("Hola");
    await send.click();
    await expect(page.locator(".form [role=status]")).toContainText(/copia mi correo/i);
    await expect(page.getByLabel("Tu mensaje")).toHaveValue("Hola");
  });
});

test.describe("skills", () => {
  test("el detector marca y arregla tambien un texto propio", async ({ page }) => {
    await page.goto("/");
    const demo = page.locator(".demo");
    const field = demo.getByLabel("Escribe o pega tu texto");
    await expect(demo.getByRole("status")).toHaveText("Suena a IA. Toca reescribir");
    await demo.getByRole("button", { name: "Limpiar el texto" }).click();
    await expect(demo.getByRole("status")).toHaveText("Suena a persona");
    await expect(demo.locator("mark")).toHaveCount(0);

    await demo.getByRole("button", { name: "Probar con lo mío" }).click();
    await expect(field).toBeFocused();
    await expect(field).toHaveValue("");
    await field.fill("Es una sinergia clara.");
    await expect(demo.locator("mark")).toHaveText("sinergia");
    await demo.getByRole("button", { name: "Limpiar el texto" }).click();
    await expect(field).toHaveValue("Es una colaboración clara.");
    await demo.getByRole("button", { name: "Deshacer" }).click();
    await expect(field).toHaveValue("Es una sinergia clara.");
    await demo.getByRole("button", { name: "Usar el ejemplo" }).click();
    await expect(field).toHaveValue(/^En el mundo actual/);
  });

  test("el texto marcado cae justo debajo del que se escribe", async ({ page }) => {
    await page.goto("/");
    const boxes = await page.locator(".tic").evaluate((node) => {
      const [marks, field] = [...node.children].map((child) => {
        const style = getComputedStyle(child);
        return [style.font, style.padding, style.letterSpacing, child.clientWidth, child.clientHeight];
      });
      const area = node.querySelector("textarea")!;
      return { marks, field, cut: area.scrollHeight - area.clientHeight };
    });
    expect(boxes.field).toEqual(boxes.marks);
    expect(boxes.cut).toBeLessThanOrEqual(0);
  });

  test("el sprint no deja pasarse de dias y compara", async ({ page }) => {
    await page.goto("/");
    const demo = page.locator(".demo");
    await demo.getByRole("button", { name: "Arma el sprint" }).click();
    await expect(demo.getByRole("button", { name: "Comparar con mi skill" })).toBeDisabled();
    const ai = demo.getByRole("button", { name: /Recomendar películas/ });
    await ai.click();
    await demo.getByRole("button", { name: /Modo oscuro/ }).click();
    await expect(demo.getByRole("status")).toContainText("No cabe");
    await demo.getByRole("button", { name: "Comparar con mi skill" }).click();
    await expect(demo.getByText("Elegiste 0 de las 3 que entran")).toBeVisible();
    await ai.click();
    for (const name of [/El pago falla/, /texto legal/, /sin tildes/]) {
      await demo.getByRole("button", { name }).click();
    }
    await expect(demo.getByText("Elegimos lo mismo")).toBeVisible();
  });

  test("el sprint acepta una peticion propia", async ({ page }) => {
    await page.goto("/");
    const demo = page.locator(".demo");
    await demo.getByRole("button", { name: "Arma el sprint" }).click();
    await demo.getByText("Agregar una petición mía").click();
    await demo.getByLabel("Qué te piden").fill("Exportar a Excel");
    await demo.getByLabel(/Días de trabajo/).fill("1");
    await demo.getByRole("button", { name: "Agregar", exact: true }).click();
    const mine = demo.getByRole("button", { name: /Exportar a Excel/ });
    await expect(mine).toContainText("1 día");
    await mine.click();
    await demo.getByRole("button", { name: "Comparar con mi skill" }).click();
    await expect(demo.locator(".ranking")).toContainText("Exportar a Excel");
  });

  test("la peticion funciona con el ejemplo y con una propia", async ({ page }) => {
    await page.goto("/");
    const demo = page.locator(".demo");
    await demo.getByRole("button", { name: "Una petición" }).click();
    await demo.getByRole("button", { name: "Pasar por la skill" }).click();
    await expect(demo.getByText("Criterios de aceptación")).toBeVisible();
    await demo.getByLabel("Escribe la petición como te llegó").fill("El informe sale vacío.");
    await expect(demo.getByText("Criterios de aceptación")).toHaveCount(0);
    await expect(demo.getByText(/Versión básica/)).toBeVisible();
    await demo.getByRole("button", { name: "Pasar por la skill" }).click();
    await expect(demo.getByText("Dónde: «informe»")).toBeVisible();
    await expect(demo.getByText("Falta preguntar")).toBeVisible();
  });

  test("la reunion funciona con una propia", async ({ page }) => {
    await page.goto("/");
    const demo = page.locator(".demo");
    await demo.getByRole("button", { name: "Una reunión" }).click();
    await demo.getByRole("button", { name: "Probar con lo mío" }).click();
    await expect(demo.getByRole("button", { name: "Pasar por la skill" })).toBeDisabled();
    await demo.getByRole("textbox").fill("Eva: yo reviso el contrato el lunes");
    await demo.getByRole("button", { name: "Pasar por la skill" }).click();
    await expect(demo.getByText(/Responsable: Eva\. Fecha: el lunes\./)).toBeVisible();
  });

  test("la foto aconseja segun la skill abierta", async ({ page, isMobile }) => {
    test.skip(isMobile, "en pantallas estrechas no hay consejo");
    await page.goto("/");
    const hint = page.locator(".companion__hint");
    for (const [tab, advice] of [
      ["Arma el sprint", "Elige qué entra"],
      ["Una petición", "Escribe tu petición"],
      ["Una reunión", "Pega tu reunión"],
      ["¿Suena a IA?", "Prueba con tu texto"],
    ] as const) {
      const button = page.getByRole("button", { name: tab });
      await button.click();
      await button.evaluate((node) => node.scrollIntoView({ block: "center", behavior: "instant" }));
      await expect(hint).toHaveText(advice);
    }
  });
});

test("cada etapa del dial ensenia un solo logo, cargado y dentro de la tarjeta", async ({ page }) => {
  await page.emulateMedia(calm);
  await page.goto("/");
  const seen: string[] = [];
  for (;;) {
    const shown = page.locator('.dial__logo[data-on="true"]');
    await expect(shown).toHaveCount(1);
    const state = await shown.evaluate((node: HTMLImageElement) => {
      const logo = node.getBoundingClientRect();
      const card = node.closest(".dial")!.getBoundingClientRect();
      return {
        src: node.getAttribute("src")!,
        ok: node.naturalWidth > 0 && logo.left > card.left && logo.right < card.right,
      };
    });
    expect(state.ok, state.src).toBe(true);
    seen.push(state.src);
    const back = page.getByRole("button", { name: "Etapa anterior" });
    if (await back.isDisabled()) break;
    await back.click();
  }
  expect(seen.length).toBeGreaterThan(9);
  expect(seen[0]).toBe("/logos/giunti.webp");
});

test.describe("la foto que acompania", () => {
  test("baja con la lectura, cambia el consejo y no tapa nada", async ({ page, isMobile }) => {
    test.skip(isMobile, "en pantallas estrechas va fija en la cabecera");
    await page.setViewportSize({ width: 1120, height: 800 });
    await page.goto("/");
    const companion = page.locator(".companion");
    await expect(companion).toContainText("Mueve el dial");
    const start = (await companion.boundingBox())?.y ?? 0;
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(companion).toContainText("¿Hablamos?");
    await expect.poll(async () => (await companion.boundingBox())?.y ?? 0).toBeGreaterThan(start + 300);
    const box = await companion.boundingBox();
    const card = await page.locator(".contact__card").boundingBox();
    expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThan(card?.x ?? 0);
  });

  test("con movimiento reducido se queda en su sitio", async ({ page }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    const companion = page.locator(".companion");
    const start = (await companion.boundingBox())?.y;
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(400);
    expect((await companion.boundingBox())?.y).toBe(start);
  });

  test("lleva al formulario", async ({ page }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    await page.getByRole("link", { name: "Foto de Samuel Ortega. Escríbeme" }).click();
    await expect(page.getByLabel("Tu nombre")).toBeVisible();
  });
});

test.describe("idioma", () => {
  test("cambia a ingles y conserva la seccion", async ({ page }) => {
    await page.goto("/#method");
    await page.getByRole("link", { name: "Ver esta página en inglés" }).click();
    await expect(page).toHaveURL(/\/en\/#method$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("builds apps with AI");
  });
});

test.describe("detalles", () => {
  test("cada seccion abre con su raya, numerada en orden", async ({ page }) => {
    await page.goto("/");
    const marks = await page.locator(".mark .num").allTextContents();
    expect(marks).toEqual(["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"]);
    await expect(page.locator("#timeline .mark")).toHaveText("07Trayectoria");
  });

  test("la cabecera senala la seccion que se lee", async ({ page, isMobile }) => {
    test.skip(isMobile, "los enlaces estan en el menu");
    await page.emulateMedia(calm);
    await page.goto("/");
    const current = page.locator('.nav__links [aria-current="true"]');
    await expect(current).toHaveCount(0);
    for (const [id, name] of [["about", "Sobre mí"], ["timeline", "Trayectoria"]] as const) {
      await page.locator(`#${id}`).evaluate((node) => node.scrollIntoView());
      await expect(current).toHaveText(name);
    }
  });

  test("el dial dice que etapa hay debajo del raton sin moverse", async ({ page, isMobile }) => {
    test.skip(isMobile, "sin raton en movil");
    await page.emulateMedia(calm);
    await page.goto("/");
    const input = page.locator(".dial input");
    await input.scrollIntoViewIfNeeded();
    const before = await input.inputValue();
    const box = await input.boundingBox();
    if (!box) throw new Error("no se ve el dial");
    await page.mouse.move(box.x + box.width * 0.45, box.y + box.height / 2);
    await expect(page.locator(".dial__peek")).toContainText("Chattigo");
    expect(await input.inputValue()).toBe(before);
    await page.mouse.move(5, 5);
    await expect(page.locator(".dial__peek")).toHaveCount(0);
  });

  test("al pasar por un puesto aparece el logo de la empresa", async ({ page, isMobile }) => {
    test.skip(isMobile, "sin raton en movil");
    await page.emulateMedia(calm);
    await page.goto("/");
    const row = page.locator("#timeline summary").first();
    await expect(row.locator("img")).toHaveCSS("opacity", "0");
    await row.hover();
    await expect(row.locator("img")).toHaveCSS("opacity", "1");
    // Tambien en las certificaciones, que no se despliegan.
    const still = page.locator("#timeline .fold--still").first();
    await still.hover();
    await expect(still.locator(".cv__org img")).toHaveCSS("opacity", "1");
  });

  test("el mapa dice de donde es la gente, con la lista o con el raton", async ({ page, isMobile }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    const world = page.locator(".world");
    await expect(world.getByRole("button")).toHaveCount(10);
    await expect(world.locator("path")).toHaveCount(10);
    const peru = world.getByRole("button", { name: "Perú: Chattigo, NTT DATA" });
    if (isMobile) await peru.tap();
    else await peru.focus();
    await expect(world.locator(".peek")).toContainText("Perú");
    await expect(world.locator('[data-country="pe"]')).toHaveAttribute("data-on", "true");
    if (isMobile) return;
    await world.locator('[data-country="in"]').hover();
    await expect(world.locator(".peek")).toHaveText("India Kupos.cl");
  });

  test("la caja de herramientas cabe en una pantalla de portatil y ningun logo se aplasta", async ({ page }) => {
    for (const width of [1440, 1200, 820, 375, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const box = await page.locator("#tools").evaluate((node) => ({
        height: node.getBoundingClientRect().height,
        squeezed: [...node.querySelectorAll(".tool__logo")].filter((logo) => logo.clientWidth !== 24).length,
        outside: [...node.querySelectorAll(".tool")].filter((tool) => tool.getBoundingClientRect().right > innerWidth).length,
      }));
      expect(box.squeezed, `${width}`).toBe(0);
      expect(box.outside, `${width}`).toBe(0);
      if (width >= 1200) expect(box.height, `${width}`).toBeLessThan(860);
    }
  });

  test("ninguna etiqueta de las herramientas se sale de la pantalla", async ({ page }) => {
    await page.emulateMedia(calm);
    for (const width of [1280, 820, 375, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const tools = page.locator("#tools .tool");
      await tools.first().click();
      // El raton fuera: al desplazarse la pagina entraria en otra herramienta.
      await page.mouse.move(0, 0);
      await tools.last().focus();
      for (let i = 0; i < (await tools.count()); i += 1) {
        await tools.nth(i).focus();
        await expect(tools.nth(i)).toBeFocused();
        const box = await page.locator("#tools .peek").boundingBox();
        expect(box && box.x >= 0 && box.x + box.width <= width, `${width}, ${i}`).toBe(true);
      }
    }
  });

  test("las herramientas dicen para que se usan y se encienden por trabajo", async ({ page, isMobile }) => {
    await page.emulateMedia(calm);
    await page.goto("/");
    const box = page.locator("#tools");
    const all = await box.locator(".tool").count();
    if (!isMobile) await expect(box.getByRole("status")).toHaveText(`${all} herramientas`);
    const stripe = box.getByRole("button", { name: /^Stripe:/ });
    if (isMobile) await stripe.tap();
    else await stripe.hover();
    await expect(box.locator(".peek")).toContainText("Map Posters");
    // En el telefono no se elige trabajo: encenderia logos fuera de la vista.
    if (isMobile) return;
    const work = box.getByRole("button", { name: "Map Posters", exact: true });
    await work.click();
    await expect(work).toHaveAttribute("aria-pressed", "true");
    await expect(stripe).toHaveAttribute("data-on", "true");
    await expect(box.getByRole("button", { name: /^Figma:/ })).toHaveAttribute("data-on", "false");
    await expect(box.getByRole("status")).toHaveText(`${await box.locator('.tool[data-on="true"]').count()} de ${all}`);
    await work.click();
    await expect(box.getByRole("status")).toHaveText(`${all} herramientas`);
  });

  test("el contenido deja el mismo aire a los dos lados", async ({ page, isMobile }) => {
    test.skip(isMobile, "en movil la foto va en la cabecera");
    await page.emulateMedia(calm);
    for (const width of [1181, 1470, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const photo = await page.locator(".companion").boundingBox();
      const mark = await page.locator(".about .mark").boundingBox();
      if (!photo || !mark) throw new Error("falta la foto o la raya");
      expect(Math.abs(photo.x - (width - mark.x - mark.width))).toBeLessThanOrEqual(10);
    }
  });

  test("el pie da la hora de Madrid", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".foot__time")).toHaveText(/^\d{2}:\d{2}$/);
  });
});

test.describe("reglas de diseno", () => {
  for (const path of ["/", "/en/"]) {
    // 1181 es el primer ancho con todos los enlaces a la vista.
    for (const width of [320, 375, 768, 1024, 1181, 1440]) {
      test(`${path} a ${width}: nada se sale y ningun boton se parte`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(path);
        const report = await page.evaluate(() => {
          const wide = document.documentElement.clientWidth;
          const inside = [...document.querySelectorAll("main *, header *, footer *")].filter((node) => {
            const box = node.getBoundingClientRect();
            // Las tarjetas de logros se salen a proposito: se recorren de lado en su pista.
            // El texto de la cinta es mas largo que ella, que lo recorta. La cinta si se mide.
            return box.width > 0 && !node.closest("svg, .deck__track, .badge__cord > div") && (box.right > wide + 1 || box.left < -1);
          });
          const broken = [
            ...document.querySelectorAll(// El nombre lleva el cargo debajo: cada una de sus dos lineas se mira por separado.
              ".btn, .chip, .words span, .apps__tabs button, .world button, .nav a:not(.companion__face, .nav__name), .nav__name > *",
            ),
          ].filter((node) => {
            const range = document.createRange();
            range.selectNodeContents(node);
            // Una etiqueta anidada mueve la caja un pixel; un salto de linea, media letra o mas.
            const tops = [...range.getClientRects()].map((box) => box.top);
            return Math.max(...tops) - Math.min(...tops) > 8;
          });
          return {
            scroll: document.documentElement.scrollWidth - wide,
            outside: inside.map((node) => node.className || node.tagName),
            broken: broken.map((node) => node.textContent),
          };
        });
        expect(report).toEqual({ scroll: 0, outside: [], broken: [] });
      });
    }
  }

  test("en el portatil de Sam se ve como al 90 %, y en un monitor a tamano completo", async ({ page, isMobile }) => {
    test.skip(isMobile, "solo escritorio");
    const look = async (width: number) => {
      await page.setViewportSize({ width, height: 853 });
      await page.goto("/");
      return page.evaluate(() => ({
        air: Math.round(document.documentElement.clientWidth - document.querySelector(".dial")!.getBoundingClientRect().right),
        root: Math.round(parseFloat(getComputedStyle(document.documentElement).fontSize) * 10) / 10,
      }));
    };
    expect(await look(1512)).toEqual({ air: 108, root: 14.4 });
    expect(await look(1680)).toEqual({ air: 120, root: 16 });
  });

  test("todo lo que se enfoca ensenia su anillo", async ({ page, isMobile }) => {
    test.skip(isMobile, "sin teclado en movil");
    await page.emulateMedia(calm);
    await page.goto("/");
    const missing: string[] = [];
    for (let step = 0; step < 60; step += 1) {
      await page.keyboard.press("Tab");
      const bare = await page.evaluate(() => {
        const node = document.activeElement;
        if (!node || node === document.body) return null;
        // El radio es transparente: su anillo lo pinta la etiqueta de al lado.
        const shown = node.matches(".words input") ? node.nextElementSibling : node;
        const style = getComputedStyle(shown ?? node);
        return style.outlineStyle === "solid" && parseFloat(style.outlineWidth) >= 3
          ? null
          : node.outerHTML.slice(0, 90);
      });
      if (bare) missing.push(bare);
    }
    expect(missing).toEqual([]);
  });

  test("la vista previa apunta al sitio publicado", async ({ page, request }) => {
    await page.goto("/");
    const image = page.locator('meta[property="og:image"]').first();
    await expect(image).toHaveAttribute("content", "https://samtho.github.io/og.png");
    const response = await request.get("/og.png");
    expect(response.headers()["content-type"]).toBe("image/png");
  });

  test("no queda ningun enlace interno roto", async ({ page }) => {
    await page.goto("/");
    const lost = await page.evaluate(() =>
      [...document.querySelectorAll('a[href^="#"]')]
        .map((link) => link.getAttribute("href") ?? "")
        .filter((href) => !document.getElementById(href.slice(1))),
    );
    expect(lost).toEqual([]);
  });
});
