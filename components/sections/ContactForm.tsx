"use client";
import { useActionState, useEffect, useRef } from "react";
import { sendContact, type ContactState } from "@/app/[locale]/partner/actions";

const field = "mt-2 w-full min-h-12 rounded-xl border border-line bg-bg px-4 py-3 text-[17px] focus:outline-none focus-visible:border-g aria-[invalid=true]:border-[#c0392b]";

export default function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle", message: "" });
  const statusRef = useRef<HTMLParagraphElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
    if (state.status === "ok") formRef.current?.reset();
  }, [state]);
  const err = (k: string) => state.fields?.[k];

  return (
    <form ref={formRef} action={action} noValidate className="grid gap-5 sm:grid-cols-2">
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div>
        <label htmlFor="c-name" className="font-display font-bold">Name</label>
        <input id="c-name" name="name" required autoComplete="name" className={field} aria-invalid={!!err("name")} aria-describedby={err("name") ? "c-name-e" : undefined} />
        {err("name") && <p id="c-name-e" className="mt-1.5 text-[15px] text-[light-dark(#b3261e,#ff9a8f)]">{err("name")}</p>}
      </div>
      <div>
        <label htmlFor="c-email" className="font-display font-bold">Email</label>
        <input id="c-email" name="email" type="email" required autoComplete="email" className={field} aria-invalid={!!err("email")} aria-describedby={err("email") ? "c-email-e" : undefined} />
        {err("email") && <p id="c-email-e" className="mt-1.5 text-[15px] text-[light-dark(#b3261e,#ff9a8f)]">{err("email")}</p>}
      </div>
      <div>
        <label htmlFor="c-org" className="font-display font-bold">Organisation <span className="font-normal text-mute">(optional)</span></label>
        <input id="c-org" name="org" autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor="c-int" className="font-display font-bold">I&apos;m interested in</label>
        <select id="c-int" name="interest" className={field} defaultValue="funding">
          <option value="funding">Funding or investment</option>
          <option value="health">Health partnership or camps</option>
          <option value="research">Research and evaluation</option>
          <option value="volunteer">Volunteering</option>
          <option value="other">Something else</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-msg" className="font-display font-bold">Message</label>
        <textarea id="c-msg" name="message" required rows={5} className={`${field} resize-y`} aria-invalid={!!err("message")} aria-describedby={err("message") ? "c-msg-e" : undefined} />
        {err("message") && <p id="c-msg-e" className="mt-1.5 text-[15px] text-[light-dark(#b3261e,#ff9a8f)]">{err("message")}</p>}
      </div>
      <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4">
        <button type="submit" disabled={pending} className="btn p disabled:opacity-60">{pending ? "Sending…" : "Send message"}</button>
        <p className="text-[14.5px] text-mute">We only use your details to reply. Please don&apos;t include health information here.</p>
      </div>
      <p ref={statusRef} tabIndex={-1} role="status" aria-live="polite"
        className={`sm:col-span-2 rounded-xl outline-none ${state.status === "ok" ? "bg-[light-dark(#e3f4e9,#173a28)] text-[light-dark(#0b5a37,#9ce0b8)] p-4" : state.status === "error" ? "bg-[light-dark(#fdecea,#3a1916)] text-[light-dark(#8c1d18,#ffb4ab)] p-4" : ""}`}>
        {state.message}
      </p>
    </form>
  );
}
