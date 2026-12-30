import './style.css';
import {Footer, Header} from './components';

export const metadata = {
  title: {
    default: 'BridgeWay | Bridging Classrooms to Real-World Possibilities',
    template: '%s | BridgeWay'
  },
  description: 'Hands-on AI, technology, innovation and entrepreneurship experiences for students and institutions.',
  metadataBase: new URL('https://www.bridge-way.in'),
  icons: {
    icon: [{ url: '/logo.png', type: 'image/png' }],
    shortcut: '/logo.png',
    apple: '/logo.png'
  }
};

export default function Layout({children}:{children:React.ReactNode}) {
  return (
    <html lang="en">
      <body><Header />{children}<Footer /></body>
    </html>
  );
}
