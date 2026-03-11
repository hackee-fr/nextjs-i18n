import "@/styles/globals.css";
import { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from 'next/navigation';
import { routing } from '@/lib/i18n/routing';
import { getMessages } from 'next-intl/server';
import { JetBrains_Mono } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl';

const JetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NextJS - I18N",
  description: "Traduction",
};

interface RootLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as 'en' | 'fr')) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={`${JetBrainsMono.variable} ${JetBrainsMono.className} antialiased`}>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
