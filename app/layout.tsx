import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fueling Sense — Sports Metabolic Calculator",
  description: "Science-based metabolic profiling + personalised substrate fueling recommendations for endurance athletes.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="antialiased"
    >
      <body className="min-h-screen flex flex-col overflow-x-hidden" suppressHydrationWarning>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-9C9LS744E3"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-9C9LS744E3');
            `,
          }}
        />
        {children}
        <footer className="site-footer">
          <div>
            <Link href="/support">support</Link>
            {' · '}
            <Link href="/terms">terms</Link>
            {' · '}
            <Link href="/privacy">privacy</Link>
          </div>
          <div>fueling sense is operated by Stewart Sports Ltd (Company No. 07426879, UK)</div>
        </footer>
      </body>
    </html>
  );
}
