export default function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-6">
      <div className="flex flex-col gap-2 border-t border-line py-8 text-sm text-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Andrei</p>
        <p>Built with Next.js, TypeScript and Tailwind CSS, hosted on Vercel</p>
      </div>
    </footer>
  );
}
