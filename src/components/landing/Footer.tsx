export default function Footer() {
  return (
    <footer className="border-t px-5 py-8 text-center text-[12px]" style={{ borderColor: "var(--border)", color: "var(--text-tertiary)" }}>
      <p>&copy; {new Date().getFullYear()} ResumeForge. Crafted for job seekers.</p>
    </footer>
  );
}
