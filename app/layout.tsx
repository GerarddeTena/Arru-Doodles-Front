import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';

import React from 'react';
import { Metadata } from 'next';
import { ColorSchemeScript, mantineHtmlProps, MantineProvider } from '@mantine/core';

import './globals.css';

import Header from '@app/shared/components/header/Header';
import Footer from '@/app/shared/components/footer/Footer';
import { caveat, inter, nunito } from '@/utils/fonts';
import { retroTheme } from '@/utils/theming-mantine/theme';

export const metadata: Metadata = {
  title: 'Arru Doodles',
  description: 'Project Developed With lot of Love and Next + Mantine too ;)',
  icons: {
    icon: '/NunHada.svg',
  },
  authors: [
    { name: 'Gerard', url: 'https://github.com/GerarddeTena' },
    { name: 'Elisabet', url: 'https://artstation.com/artisabet' },
  ],
};

export default function RootLayout({ children }: { children: any }) {
  return (
    <html lang="en-es-cat" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, user-scalable=no"
        />
      </head>
      <body className={`${nunito.className}${caveat.className}${inter.className} `}>
        <MantineProvider theme={retroTheme}>
          <Header />
          {children}
          <Footer />
        </MantineProvider>
      </body>
    </html>
  );
}
