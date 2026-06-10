import type { BlogBlock } from "@/lib/blog-content";

export default function BlogArticleBody({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="blog-article-body">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          return (
            <h2
              key={`${block.content}-${index}`}
              className="mt-10 font-heading text-[22px] font-[500] leading-[1.25] tracking-[-0.02em] text-[color:var(--color-charcoal)] first:mt-0 sm:text-[26px]"
            >
              {block.content}
            </h2>
          );
        }

        if (block.type === "list") {
          return (
            <ul
              key={`list-${index}`}
              className="mt-5 space-y-2.5 border-l-2 border-[color:var(--color-gold)]/35 pl-5"
            >
              {block.items.map((item) => (
                <li
                  key={item}
                  className="font-body text-[15px] leading-[1.85] text-[color:var(--color-charcoal)]/82 sm:text-[16px]"
                >
                  {item}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p
            key={`${block.content.slice(0, 24)}-${index}`}
            className="mt-5 font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/82 sm:text-[16px] sm:leading-[1.92]"
          >
            {block.content}
          </p>
        );
      })}
    </div>
  );
}
