import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en" style={{ backgroundColor: '#0f1f1a', overscrollBehavior: 'none' }}>
      <Head>
        <meta charSet="UTF-8" />
        <meta name="theme-color" content="#0f1f1a" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700&display=swap" rel="stylesheet" />
      </Head>
      <body style={{ backgroundColor: '#0f1f1a', overscrollBehavior: 'none' }}>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
