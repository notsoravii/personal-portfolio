import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "../../../components/header";
import { user } from "../../../lib/data";
import { day, posts } from "../../../lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

async function find({ params }: Props) {
  const { slug } = await params;
  return posts.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, text, date } = await find(props);
  return {
    title: `${title} | ${user.name}`,
    description: text,
    openGraph: { title, description: text, type: "article", publishedTime: date },
  };
}

export default async function Post(props: Props) {
  const post = await find(props);
  return (
    <>
      <Header href="/" label="home" />
      <main>
        <div className="gap" aria-hidden="true"><div className="frame" /></div>
        <article className="band">
          <div className="line"><h1 className="frame">{post.title}</h1></div>
          <div className="frame prose">
            <p className="meta"><time dateTime={post.date}>{day(post.date)}</time></p>
            {post.body}
            <p><Link className="button" href="/#blog"><span aria-hidden="true">←</span> All posts</Link></p>
          </div>
        </article>
      </main>
    </>
  );
}
