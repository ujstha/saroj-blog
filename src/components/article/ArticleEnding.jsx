import { headingFont } from "@/app/fonts";
import { EmailSignupForm } from "@/components/EmailSignupForm";
import { formatDate } from "@/utils/helpers";
import Link from "next/link";

export function ArticleEnding({ relatedPost }) {
  return (
    <div className="border-primary/10 mt-14 border-t pt-10">
      {relatedPost && (
        <div className="mb-10">
          <p className="text-[11px] uppercase tracking-[0.34em] text-secondary">
            Related
          </p>
          <Link
            href={`/blogs/${relatedPost.slug}`}
            className="animation border-primary/10 bg-background/80 hover:border-accent1/25 mt-4 block rounded-[26px] border p-5 shadow-[0_22px_50px_rgba(10,18,28,0.07)] transition hover:-translate-y-0.5"
          >
            <p className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-secondary">
              {formatDate(relatedPost.publishedAt)}
              <span className="text-secondary/60">·</span>
              <span className="text-secondary">Read next</span>
            </p>
            <h2
              className={`${headingFont.className} text-xl font-bold leading-tight text-primary md:text-2xl`}
            >
              {relatedPost.title}
            </h2>
            {relatedPost.shortDescription && (
              <p className="mt-3 text-sm leading-7 text-secondary md:text-base">
                {relatedPost.shortDescription}
              </p>
            )}
          </Link>
        </div>
      )}

      <div className="border-primary/10 overflow-hidden rounded-[30px] border bg-[linear-gradient(135deg,rgba(var(--primary-text-color-rgb),0.96),rgba(var(--accent-color-1-rgb),0.82))] px-5 py-6 text-white shadow-[0_24px_60px_rgba(10,18,28,0.16)] md:p-8">
        <p className="text-[11px] uppercase tracking-[0.34em] text-white/70">
          Get my next post by email
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
          Email only. I’ll send the next post when it’s published.
        </p>
        <div className="mt-5">
          <EmailSignupForm
            source="article"
            placeholder="Email address"
            buttonLabel="Email me new posts."
          />
        </div>
      </div>
    </div>
  );
}
