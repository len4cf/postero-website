import portrait from "../../assets/images/portrait.webp";
import logo from "../../assets/images/postero-logo.webp";
import { contact } from "../../data/content";
import { phoneLink, primaryLinks } from "../../data/links";
import { Container } from "../ui/Container";
import { Eyebrow } from "../ui/Eyebrow";
import { ThemeToggle } from "../ui/ThemeToggle";

export function LinksPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
      <Container className="grid grid-cols-[1fr_auto_1fr] items-center pt-3">
        <a href="/" aria-label="Postero, início" className="col-start-2 flex">
          <img src={logo} alt="Postero" width={272} height={56} className="brand-art block h-5 w-auto" />
        </a>
        <div className="justify-self-end">
          <ThemeToggle />
        </div>
      </Container>

      <main className="flex flex-1 flex-col">
        <Container className="pt-10 pb-16">
          <div className="mx-auto flex max-w-[480px] flex-col gap-10">
            <header className="flex flex-col items-center gap-6 text-center">
              <img
                src={portrait}
                alt={contact.name}
                width={112}
                height={112}
                className="size-28 rounded-full border border-accent-line object-cover object-top [filter:var(--photo-filter)]"
              />
              <div className="flex flex-col items-center gap-4">
                <h1 className="m-0 font-display text-[28px] leading-[1.15] font-light text-heading">{contact.name}</h1>
                <Eyebrow>Postero Consultoria</Eyebrow>
              </div>
            </header>

            <nav aria-label="Links de contato">
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {primaryLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="group relative isolate flex min-h-16 items-center justify-between gap-4 overflow-hidden rounded-full border border-accent-line px-6 no-underline transition-colors duration-500 ease-out-soft hover:border-accent focus-visible:border-accent"
                    >
                      <span
                        aria-hidden
                        className="absolute inset-0 -z-10 origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out-soft group-hover:scale-x-100 motion-reduce:transition-none"
                      />
                      <span className="flex min-w-0 flex-col gap-0.5">
                        <span className="text-label tracking-label text-heading uppercase transition-colors duration-500 group-hover:text-background">
                          {link.label}
                        </span>
                        <span className="truncate text-sm text-muted transition-colors duration-500 group-hover:text-background">
                          {link.detail}
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className="text-accent transition-[color,transform] duration-500 ease-out-soft group-hover:translate-x-1 group-hover:text-background"
                      >
                        {link.external ? "↗" : "→"}
                      </span>
                      {link.external && <span className="sr-only"> (abre em nova aba)</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <p className="m-0 text-center text-sm text-muted">
              Prefere ligar?{" "}
              <a
                href={phoneLink.href}
                className="text-accent underline decoration-accent-line underline-offset-4 transition-colors duration-300 hover:text-accent-hover"
              >
                {phoneLink.label}
              </a>
            </p>
          </div>
        </Container>
      </main>
    </div>
  );
}
