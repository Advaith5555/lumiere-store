import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container>
      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
        <p className="text-[11px] uppercase tracking-widest-2 text-ink-500">
          404 — page not found
        </p>
        <h1 className="mt-6 font-display text-7xl leading-[0.98] tracking-tightest md:text-9xl">
          This page
          <br />
          <span className="italic text-ink-500">slipped away.</span>
        </h1>
        <p className="mt-8 max-w-md text-ink-600">
          The page you are looking for no longer exists — or perhaps it never
          did. Let&apos;s find you something to read instead.
        </p>
        <div className="mt-10 flex gap-3">
          <Button href="/">Return home</Button>
          <Button href="/shop" variant="secondary">
            Browse shop
          </Button>
        </div>
      </div>
    </Container>
  );
}
