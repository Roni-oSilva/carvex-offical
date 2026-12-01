import type { SiteData } from "@/lib/types";

export function Footer({ data }: { data: SiteData }) {
  return (
    <p className="copyright">
      © {data.footer.copyright} · {data.footer.text}
    </p>
  );
}
