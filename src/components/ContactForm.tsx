"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import { sendMessage, type SendResult } from "@/lib/form";
import { fill } from "@/lib/text";

type Props = {
  formKey?: string;
  dictionary: Dictionary["contact"];
};

type State = "idle" | "sending" | SendResult;

export function ContactForm({ formKey, dictionary }: Props) {
  const [state, setState] = useState<State>("idle");
  const [replyTo, setReplyTo] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const data = new FormData(event.currentTarget);
    // Campo trampa: una persona no lo ve, un robot lo marca.
    if (data.get("botcheck")) return;

    const read = (field: string) => String(data.get(field) ?? "").trim();
    const message = { name: read("name"), email: read("email"), message: read("message") };
    setReplyTo(message.email);
    setState("sending");
    setState(await sendMessage(message, formKey));
  }

  if (state === "sent") {
    return (
      <div className="form form--sent" role="status">
        <p>{fill(dictionary.sent, { email: replyTo })}</p>
        <button type="button" className="btn alt" onClick={() => setState("idle")}>
          {dictionary.another}
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      <label className="field">
        {dictionary.name}
        <input className="input" name="name" type="text" autoComplete="name" maxLength={120} required />
      </label>
      <label className="field">
        {dictionary.email}
        <input className="input" name="email" type="email" autoComplete="email" maxLength={200} required />
      </label>
      <label className="field form__wide">
        {dictionary.message}
        <textarea className="input" name="message" rows={5} maxLength={4000} required />
      </label>
      <input name="botcheck" type="checkbox" tabIndex={-1} aria-hidden="true" hidden />
      <div className="form__foot form__wide">
        <button type="submit" className="btn form__send" aria-disabled={state === "sending"}>
          {state === "sending" ? dictionary.sending : dictionary.send}
        </button>
        <p role="status" data-alert={state === "failed" || state === "unconnected"}>
          {state === "failed" || state === "unconnected"
            ? dictionary[state]
            : dictionary.privacy}
        </p>
      </div>
    </form>
  );
}
