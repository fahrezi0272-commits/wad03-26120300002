export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <span>© {year} Daylist. Dibuat dengan React.</span>
    </footer>
  );
}