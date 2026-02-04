import Link from "next/link";

export default function Header() {
  return (
    <header className="p-6 bg-white shadow flex gap-6">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/project">Projects</Link>
      <Link href="/contact">Contact</Link>
    </header>
  );
}
