// Minimal root layout required by Next.js for pages outside [locale]
// (e.g. the redirect page at the root). The real layout with Navbar/Footer
// lives in [locale]/layout.tsx.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
