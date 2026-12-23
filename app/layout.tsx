import './globals.css';
import './project.css';
import './immersive.css';
import type { Metadata } from 'next';
import TvIntro from '@/components/TvIntro';

export const metadata: Metadata = {
  title: 'Fares Ibrahyim — IT Engineer & Front-End Developer',
  description: 'IT Engineer and front-end developer building responsive React and Next.js applications with an interest in 3D and motion.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" dir="ltr" suppressHydrationWarning>
    <body data-theme="dark">
      <script dangerouslySetInnerHTML={{ __html: `(()=>{const l=location.pathname.split('/')[1]==='ar'?'ar':'en';document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';let t;try{t=localStorage.getItem('folio-theme')}catch{}if(!t)t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=t;document.body.setAttribute('data-theme',t)})()` }} />
      <TvIntro />
      {children}
    </body>
  </html>;
}
