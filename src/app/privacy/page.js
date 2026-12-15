import Link from "next/link";

export const metadata = {
  title: "Privacy",
  description: "Privacy and analytics information for Saroj Bartaula’s personal archive.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-16 text-secondary">
      <h1 className="text-3xl font-bold text-primary">Privacy</h1>
      <p className="mt-6 leading-8">This site stores language preference locally. Optional analytics load only after consent and receive event names and non-identifying context; email addresses and form values are not sent to analytics.</p>
      <p className="mt-4 leading-8">Newsletter and contact details are used only to respond or deliver requested posts. You can request removal by emailing <a className="underline" href="mailto:sarojbartaula152@gmail.com">sarojbartaula152@gmail.com</a>.</p>
      <Link className="mt-8 inline-block underline" href="/">Back home</Link>
    </main>
  );
}
