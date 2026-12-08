import React from 'react'
import { Html, Head, Main, NextScript } from 'next/document'
import HeadElements from '../component/head'

const setThemeBeforePaint = `
(function () {
  try {
    var saved = localStorage.getItem('theme');
    var theme = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'Dark' : 'Light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <HeadElements />
        <script dangerouslySetInnerHTML={{ __html: setThemeBeforePaint }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
