import '@mantine/core/styles.css';
import React from 'react';
import { Metadata } from 'next';
import { ColorSchemeScript, mantineHtmlProps, MantineProvider } from '@mantine/core';
import './globals.css';
import { caveat, inter, nunito } from '@/utils/fonts';
import { retroTheme } from '@/utils/theming-mantine/theme';
import Footer from '@/app/shared/components/footer/Footer';


export const metadata: Metadata = {
  title: 'Mantine Next.js template',
  description: 'I am using Mantine with Next.js!',
};

export default function RootLayout({ children }: { children: any }) {
  return (
    <html lang="en-es-cat" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
        <link rel="shortcut icon" href="/favicon.svg" />
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, user-scalable=no"
        />
      </head>
      <body className={`${nunito.className}${caveat.className}${inter.className} `}>
        <MantineProvider theme={retroTheme}>
          {children}
          <Footer />
        </MantineProvider>
      </body>
    </html>
  );
}
