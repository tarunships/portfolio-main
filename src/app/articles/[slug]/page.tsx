import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArticleImageReveal,
  ArticleProgressBar,
  ArticleReveal,
  ArticleSectionReveal,
} from "@/components/article-motion";
import { articles } from "@/data/articles";
import { jsonLd, origin, pageMetadata, person } from "@/lib/seo";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = articles.find(item => item.slug === slug);
  if (!article) notFound();
  return pageMetadata(
    `${article.title} | ${person.name}`, article.description, "/articles/" + slug, article.image,
  );
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find(item => item.slug === slug);
  if (!article) notFound();
  return <main id="main" className="mx-auto max-w-5xl px-6 py-12 sm:py-20">
    <ArticleProgressBar />
    <ArticleReveal delay={0}>
      <Link href="/#field-notes" className="underline underline-offset-4">Back to field notes</Link>
    </ArticleReveal>
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        "@type": "BlogPosting",
        mainEntityOfPage: origin + "/articles/" + slug,
        headline: article.title,
        description: article.description,
        articleSection: article.topic,
        image: origin + article.image,
        author: person,
      })} />
      <ArticleReveal delay={0.06}>
        <header className="mt-14 max-w-3xl"><p className="mb-4 text-sm uppercase">{article.topic} · 5 min read</p>
          <h1 className="text-balance text-4xl font-medium leading-none tracking-tight sm:text-6xl">{article.title}</h1>
          <p className="mt-4 text-sm">By <Link href="/" rel="author" className="underline underline-offset-4">{person.name}</Link></p>
        </header>
      </ArticleReveal>
      <ArticleImageReveal className="relative my-9 aspect-[2/1] overflow-hidden rounded-sm">
        <Image src={article.image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover object-center" />
      </ArticleImageReveal>
      <div className="mx-auto max-w-prose">
        <ArticleReveal delay={0.18}>
          <p className="text-xl leading-relaxed">{article.intro}</p>
        </ArticleReveal>
        {article.sections.map(([heading, body]) => <ArticleSectionReveal key={heading} className="mt-9"><h2 className="mb-2 text-2xl font-medium">{heading}</h2><p className="leading-7">{body}</p></ArticleSectionReveal>)}
      </div>
    </article>
  </main>;
}

