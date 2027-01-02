import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "../../components/header";
import { Pulls } from "../../components/pulls";
import { user } from "../../lib/data";
import { getPulls } from "../../lib/pulls";

const title = "Open source";
const description = "My pull requests to other people’s projects: the ones that are in, and the ones in review.";

export const metadata: Metadata = {
  title: `${title} | ${user.name}`,
  description,
  openGraph: { title, description, type: "website" },
};

export default async function OpenSource() {
  const { merged, open } = await getPulls();
  return (
    <>
      <Header href="/" label="home" />
      <main>
        <div className="gap" aria-hidden="true"><div className="frame" /></div>
        <section className="band">
          <div className="line"><h1 className="frame">{title}<sup>({merged.length + open.length})</sup></h1></div>
          <div className="frame">
            <Pulls merged={merged} open={open} />
            <p className="more">
              <Link className="button" href="/#open-source"><span aria-hidden="true">←</span> Back</Link>
              <a className="button" href={`https://github.com/${user.github}/open-source-contributions`}>Full record on GitHub <span aria-hidden="true">→</span></a>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
