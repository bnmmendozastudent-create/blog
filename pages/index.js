import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hi, I'm Brian Noel M. Mendoza, a 21-year-old basketball enthusiast who loves playing the sport and running 5 to 10 kilometers after each session, with a goal to have a stable life in five years where I can afford my needs and wants, maintain good health, continue doing what I love, and see my lola in great health, all while enjoying my favorite seafood, especially oysters.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}