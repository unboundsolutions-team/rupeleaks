export function Footer() {
  return (
    <footer className="border-t border-line/70 py-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 text-sm text-zinc-600 md:flex-row md:items-center md:justify-between">
        <p>Built by Unbound Solutions</p>
        <a
          className="transition hover:text-amber"
          href="https://unboundsolutions.in"
          rel="noreferrer"
          target="_blank"
        >
          unboundsolutions.in
        </a>
      </div>
    </footer>
  );
}
