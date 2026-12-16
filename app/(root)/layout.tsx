export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="rw">
      <body>{children}</body>
    </html>
  );
}
