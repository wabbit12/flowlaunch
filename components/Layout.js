import Head from "next/head";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <>
      <Head>
        <title>FlowLaunch — Ship conversion-ready funnels in an afternoon</title>
        <meta
          name="description"
          content="FlowLaunch turns a product brief into a live landing page and sales funnel — headlines, layout, analytics, and A/B tests included. Built for creators and SaaS teams."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="FlowLaunch — AI funnel studio" />
        <meta
          property="og:description"
          content="Describe your offer once. Publish a responsive, on-brand funnel without waiting on design or engineering."
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>
      <div className="flex min-h-screen flex-col bg-mist text-ink">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </>
  );
}
