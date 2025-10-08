import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import "../globals.css";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider, ThemeProvider } from "@/context";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Swipe ERP",
  description: "Swipe ERP Website",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <AuthProvider>
      <html
        lang={locale}
        className="dark"
        suppressHydrationWarning
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        <NextIntlClientProvider>
          <body className={`${roboto.variable}  antialiased  h-full`}>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              {children}
              <Toaster />
            </ThemeProvider>
          </body>
        </NextIntlClientProvider>
      </html>
    </AuthProvider>
  );
}
