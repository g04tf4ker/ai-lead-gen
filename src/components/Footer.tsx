export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-xs font-bold text-white">
            P
          </div>
          <span className="font-semibold">ProspectAI</span>
        </div>

        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} ProspectAI. All rights reserved.
        </p>

        <div className="flex gap-6 text-sm text-muted">
          <a href="#" className="transition-colors hover:text-foreground">
            Privacy
          </a>
          <a href="#" className="transition-colors hover:text-foreground">
            Terms
          </a>
          <a href="mailto:hello@prospectai.com" className="transition-colors hover:text-foreground">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
