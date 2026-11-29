import { profile } from "@/app/data";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-luxe flex flex-col items-center justify-between gap-4 text-[12px] text-faint sm:flex-row">
        <span>
          © {new Date().getFullYear()} {profile.name} · {profile.title}
        </span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-live animate-pulseDot" aria-hidden />
          Available · {profile.notice} notice · {profile.timezone}
        </span>
        <a href="#top" className="no-print transition-colors hover:text-accentlight">Back to top ↑</a>
      </div>
    </footer>
  );
}
