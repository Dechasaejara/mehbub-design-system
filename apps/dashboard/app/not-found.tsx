import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main
      style={{
        maxWidth: 640,
        margin: "12vh auto",
        padding: 24,
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      <p
        style={{
          color: "#638078",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: ".12em",
        }}
      >
        MEHBUB / DESIGN PLATFORM
      </p>
      <h1>That page isn’t here</h1>
      <p style={{ color: "#64748B" }}>
        The address may be out of date, or the page may have moved.
      </p>
      <Link href="/" style={{ color: "#126e68", fontWeight: 650 }}>
        Return to dashboard
      </Link>
    </main>
  );
}
