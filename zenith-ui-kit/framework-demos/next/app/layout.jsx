import '../../shared/styles.css';

export const metadata = {
  title: 'میز پشتیبانی — Next.js | دموهای Zenith',
  description: 'دموی SSR میز پشتیبانی Zenith با Next.js App Router و @zenith/mock',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className="dark">
      <body>{children}</body>
    </html>
  );
}
