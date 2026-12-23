import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap grid min-h-[70vh] content-center py-20">
      <h1 className="loud max-w-[12ch] text-[clamp(2.8rem,8vw,7.4rem)]">Lost your words?</h1>
      <p className="mt-6 max-w-[34rem] text-xl">This page doesn&apos;t exist. It happens to every speaker.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="bubble bubble-gel">Back to the start</Link>
        <Link href="/explore" className="bubble bubble-line">Find your circle</Link>
      </div>
    </section>
  );
}
