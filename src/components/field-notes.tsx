import Image from "next/image";
import Link from "next/link";
import { FieldNoteReveal } from "@/components/article-motion";
import { articles } from "@/data/articles";
import styles from "./field-notes.module.css";

export function FieldNotes() {
  return <section id="field-notes" className={styles.section} aria-labelledby="field-notes-heading">
    <div className={styles.inner}>
      <h2 id="field-notes-heading">Just sharing what<br />I’ve picked up!</h2>
      <div className={styles.grid}>
        {articles.map((article, index) => <FieldNoteReveal key={article.slug} index={index} className={index === 2 ? "sm:col-span-2" : undefined}>
          <Link className={index === 2 ? `${styles.note} ${styles.noteFeatured}` : styles.note} href={`/articles/${article.slug}`}>
            <div className={styles.image}><Image src={article.image} alt="" fill sizes={index === 2 ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 640px) 100vw, 25vw"} /></div>
            <div className={styles.copy}>
              <h3>{article.title}</h3>
              <p>{article.topic} · 5 min read</p>
            </div>
          </Link>
        </FieldNoteReveal>)}
      </div>
    </div>
  </section>;
}

