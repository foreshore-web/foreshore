"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

type Props = { interest?: string; className?: string; onOpen?: () => void; children: ReactNode };

/*
 * Opens the pop-up enquiry form with `interest` already chosen and a short
 * message written, so the visitor only types a name and email. Where there is
 * no pop-up (the home page) or no JavaScript, it is a plain link to the form.
 */
export default function ContactButton({ interest = "", className, onOpen, children }: Props) {
  const open = (e: MouseEvent<HTMLAnchorElement>) => {
    onOpen?.();
    const dialog = document.getElementById("contact-dialog") as HTMLDialogElement | null;
    if (!dialog) return;
    e.preventDefault();

    const select = dialog.querySelector<HTMLSelectElement>("select[name=package]");
    if (select) select.value = [...select.options].some((o) => o.value === interest) ? interest : "";

    // Only replace a message we wrote ourselves, never one the visitor typed.
    const message = dialog.querySelector<HTMLTextAreaElement>("textarea[name=goal]");
    if (message && (!message.value || message.value === message.dataset.prefilled)) {
      message.value = interest ? (dialog.dataset.prefill ?? "").replaceAll("{item}", interest) : "";
      message.dataset.prefilled = message.value;
    }

    dialog.showModal();
  };

  return (
    <Link href="/#contact" className={className} onClick={open}>
      {children}
    </Link>
  );
}
