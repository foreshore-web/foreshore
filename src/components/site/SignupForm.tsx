"use client";

import { useState, type FormEvent } from "react";

type Props = {
  accessKey: string;
  subject: string;
  fromName: string;
  label: string;
  button: string;
  sending: string;
  done: string;
  error: string;
};

/* Footer email sign-up. Sends through Web3Forms like the enquiry form, so each sign-up arrives as an email. */
export default function SignupForm({ accessKey, subject, fromName, label, button, sending, done, error }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.currentTarget),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error("Sign-up not accepted");
      setState("done");
    } catch {
      setState("error");
    }
  };

  if (state === "done") return <p role="status">{done}</p>;

  return (
    <form className="signup" onSubmit={onSubmit}>
      <input type="hidden" name="access_key" value={accessKey} />
      <input type="hidden" name="subject" value={subject} />
      <input type="hidden" name="from_name" value={fromName} />
      <label className="sr-only" htmlFor="signup-email">
        {label}
      </label>
      <input id="signup-email" type="email" name="email" autoComplete="email" required placeholder={label} />
      <button type="submit" className="btn" disabled={state === "sending"}>
        {state === "sending" ? sending || button : button}
      </button>
      {/* Spam trap: hidden from people, bots tick it. */}
      <label className="hp" aria-hidden="true">
        Leave this empty <input type="checkbox" tabIndex={-1} name="botcheck" />
      </label>
      <p className="signup-error" role="alert">
        {state === "error" && error}
      </p>
    </form>
  );
}
