"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";

type Props = { action?: string; buttonText: string; sendingText: string; errorText: string; children: ReactNode };

/*
 * Sends the enquiry in the background, then shows the thank-you page. If it
 * can't be sent, everything the visitor typed stays in place. Without
 * JavaScript the form posts normally and the form service does the redirect.
 */
export default function EnquiryForm({ action, buttonText, sendingText, errorText, children }: Props) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!action || state === "sending") return;
    const data = new FormData(e.currentTarget);
    data.delete("redirect");
    setState("sending");
    try {
      const res = await fetch(action, { method: "POST", headers: { Accept: "application/json" }, body: data });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error("Enquiry not accepted");
      router.push("/thank-you");
    } catch {
      setState("error");
    }
  };

  return (
    <form id="enquiry" className="enquiry" action={action} method="post" onSubmit={onSubmit}>
      {children}
      <button type="submit" className="btn btn-accent" disabled={!action || state === "sending"}>
        {state === "sending" ? sendingText : buttonText}
      </button>
      <p className="form-error" role="alert">
        {state === "error" && errorText}
      </p>
    </form>
  );
}
