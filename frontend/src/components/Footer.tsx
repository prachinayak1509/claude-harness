export default function Footer() {
  return (
    <footer className="font-body mt-16 border-t border-[var(--color-brown)]/10 bg-[var(--color-brown)] text-[var(--color-cream)]">
      <div className="max-w-5xl mx-auto px-4 py-8 text-sm flex flex-col sm:flex-row sm:justify-between gap-4">
        <p>&copy; {new Date().getFullYear()} The Corner Cup. A demo cafe website.</p>
        <p>123 Placeholder St, Sample City, ST 00000 - (555) 010-0100</p>
      </div>
    </footer>
  );
}
