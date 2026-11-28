import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center gap-space-md px-gutter text-center">
      <span className="font-label-md text-label-md text-secondary uppercase">Signal Lost // 404</span>
      <h1 className="font-headline-xl-mobile text-headline-xl-mobile md:font-headline-xl md:text-headline-xl uppercase">No Audio On This Bus</h1>
      <Link href="/" className="px-space-md py-2 rounded bg-primary-container text-on-primary-container font-label-md text-label-md uppercase">Back to the Hub</Link>
    </section>
  );
}
