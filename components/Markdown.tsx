import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { fileUrl } from "@/lib/api";

/**
 * Text written in the admin. Raw HTML is not rendered, so nothing typed there
 * can run in a visitor's browser; only http(s), mailto, tel and our own pictures are linked.
 */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="article">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        urlTransform={(url) => (/^(https?:|mailto:|tel:|\/|#)/i.test(url) ? (url.startsWith("/uploads/") ? fileUrl(url) : url) : "")}
        components={{
          a: ({ href, children }) => {
            const external = !!href && /^https?:/i.test(href);
            return (
              <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => (typeof src === "string" && src ? <img src={src} alt={alt ?? ""} loading="lazy" /> : null),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
