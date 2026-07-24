import { FormEvent, useState } from "react";

type Errors = { name?: string; email?: string; message?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot - real visitors never fill this
  const [errors, setErrors] = useState<Errors>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  function validate(): Errors {
    const next: Errors = {};
    if (!name.trim()) next.name = "Please tell us your name.";
    if (!email.trim()) {
      next.email = "Please share an email so we can reply.";
    } else if (!EMAIL_RE.test(email.trim())) {
      next.email = "That doesn't look like a valid email address.";
    }
    if (!message.trim()) next.message = "Please write a short message.";
    else if (message.trim().length > 2000) next.message = "Message is too long (max 2000 characters).";
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Phase 1: intentionally not wired to a backend yet - see spec/roadmap.md Phase 2.
    // This is a clearly-labelled non-functional stub, not a bug.
    setSubmittedNotice(true);
  }

  return (
    <main className="font-body max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl sm:text-4xl font-bold mb-2" style={{ fontFamily: "Georgia, serif" }}>
        Get in Touch
      </h1>
      <p className="text-[var(--color-brown)]/70 mb-8">
        Questions, feedback, or just want to say hi? Send us a note.
      </p>

      {submittedNotice && (
        <div
          role="status"
          className="mb-6 rounded-md border border-amber-400 bg-amber-50 text-amber-900 px-4 py-3"
        >
          <strong>Coming soon:</strong> we're not receiving messages yet - check back soon!
          This form will be fully wired up in the next update.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label htmlFor="name" className="block font-medium mb-1">
            Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-md border border-[var(--color-brown)]/25 px-3 py-2 bg-white/70"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="text-red-700 text-sm mt-1">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block font-medium mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-[var(--color-brown)]/25 px-3 py-2 bg-white/70"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="text-red-700 text-sm mt-1">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="block font-medium mb-1">
            Message
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            className="w-full rounded-md border border-[var(--color-brown)]/25 px-3 py-2 bg-white/70"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <p id="message-error" className="text-red-700 text-sm mt-1">
              {errors.message}
            </p>
          )}
        </div>

        {/* Honeypot field: visually hidden but present in the DOM/tab order removed,
            so real visitors never see or fill it, while simple bots often do. */}
        <div aria-hidden="true" className="absolute left-[-9999px] top-auto w-px h-px overflow-hidden">
          <label htmlFor="website">Leave this field empty</label>
          <input
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="px-5 py-3 rounded-md bg-[var(--color-terracotta)] text-white font-semibold hover:opacity-90"
        >
          Send Message
        </button>
      </form>
    </main>
  );
}
