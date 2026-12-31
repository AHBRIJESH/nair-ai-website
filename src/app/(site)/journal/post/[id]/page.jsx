import { notFound } from 'next/navigation';
import ArticleView from '@/components/site/ArticleView';
import { findArticle } from '@/server/services/site';
import { buildMetadata } from '@/server/site/metadata';
import SitePage from '@/server/site/SitePage';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const article = findArticle(id);
  if (!article) return {};
  return buildMetadata({
    path: `/journal/post/${id}`,
    title: `${article.seoT || article.t} | NAIR.AI`,
    description: article.seoD || article.sum,
    type: 'article',
    image: article.img,
  });
}

export default async function ArticlePage({ params }) {
  const { id } = await params;
  const article = findArticle(id);
  if (!article) notFound();
  return (
    <SitePage path={`/journal/post/${id}`}>
      <ArticleView article={article} />
    </SitePage>
  );
}
