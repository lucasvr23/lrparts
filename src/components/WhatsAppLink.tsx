import { site } from "@/content/site";

export function WhatsAppLink() {
  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-pine-400 bg-pine-500 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-pine-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine-400"
    >
      Per WhatsApp schreiben <span aria-hidden="true">↗</span>
    </a>
  );
}
