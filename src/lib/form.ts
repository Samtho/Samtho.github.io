/** Lo que escribe quien visita la pagina. */
export type Message = { name: string; email: string; message: string };

export type SendResult = "sent" | "failed" | "unconnected";

const ENDPOINT = "https://api.web3forms.com/submit";

/**
 * Envia el mensaje al correo de Sam a traves de Web3Forms, porque el sitio es
 * estatico y no tiene servidor propio. Solo dice "sent" si el servicio lo
 * confirma: un mensaje perdido en silencio es peor que un error.
 */
export async function sendMessage(
  message: Message,
  key: string | undefined,
  send: typeof fetch = fetch,
): Promise<SendResult> {
  if (!key) return "unconnected";
  try {
    const response = await send(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: key,
        subject: `Mensaje de ${message.name} desde samtho.github.io`,
        from_name: "samtho.github.io",
        ...message,
      }),
    });
    const body: unknown = await response.json();
    const confirmed =
      typeof body === "object" && body !== null && "success" in body && body.success === true;
    return response.ok && confirmed ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
