import { getBooking } from "@/lib/content";

/* One line offering a call instead of the form. Hidden when there is no Cal.com link. */
export default function BookingPrompt({ className }: { className: string }) {
  const b = getBooking();
  if (!b.calLink) return null;
  return (
    <p className={className}>
      {b.promptText} <a href="/book">{b.promptLink}</a>
    </p>
  );
}
