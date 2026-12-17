import { articles } from "../data/articles";
import { rubricLabel } from "../data/issue";
import type { Article, RubricId } from "../data/types";

const slugs = new Set<string>();

for (const article of articles) {
  if (slugs.has(article.slug)) {
    throw new Error(`Повторяющийся slug: ${article.slug}`);
  }
  slugs.add(article.slug);
  const paragraphCount = article.sections.reduce((sum, section) => sum + section.paragraphs.length, 0);
  if (paragraphCount < 4) {
    throw new Error(`Слишком короткий материал: ${article.slug}`);
  }
  for (const related of article.related) {
    if (!articles.some((item) => item.slug === related)) {
      throw new Error(`В «${article.slug}» нет связанного материала «${related}»`);
    }
  }
}

const byDate = (left: Article, right: Article) => right.date.localeCompare(left.date);

export function allArticles(): Article[] {
  return [...articles].sort(byDate);
}

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function articlesByRubric(rubric: RubricId | "all"): Article[] {
  const list = allArticles();
  if (rubric === "all") return list;
  return list.filter((article) => article.rubric === rubric);
}

export function relatedArticles(article: Article): Article[] {
  return article.related
    .map((slug) => getArticle(slug))
    .filter((item): item is Article => Boolean(item));
}

export function labelFor(rubric: RubricId): string {
  return rubricLabel[rubric];
}

export function leadArticle(): Article | undefined {
  return articles.find((article) => article.placement === "lead");
}

export function gridArticles(): Article[] {
  return allArticles().filter((article) => article.placement === "grid");
}

export function stripArticles(): Article[] {
  return allArticles().filter((article) => article.placement === "strip");
}

export function pluralMaterials(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} материал`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} материала`;
  return `${count} материалов`;
}
