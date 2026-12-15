import { ExternalLink } from "./icons/external-link";

export function WrapperComponent({
  children,
  title,
  url,
}: {
  children: React.ReactNode;
  title: string;
  url: string;
}) {
  return (
    <article className="h-max w-full min-w-0 rounded-lg border border-dashed border-white/50 bg-transparent">
      <header
        className="flex justify-between border-b border-dashed border-white/50 p-4 py-3"
        data-pan-handle
      >
        <h4 className="font-bold italic">{title}</h4>
        <a href={url} target="_blank">
          <ExternalLink className="size-5" />
        </a>
      </header>
      <section className="p-4">{children}</section>
    </article>
  );
}
