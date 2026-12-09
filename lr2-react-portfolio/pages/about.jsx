import Head from 'next/head';
import Link from 'next/link';

export default function About({ profile }) {
  return (
    <main className="container py-5">
      <Head><title>About | andrei.dev</title></Head>
      <h1>About Me</h1>
      <p>{profile}</p>
      <Link href="/">Back to portfolio</Link>
    </main>
  );
}

export function getStaticProps() {
  return {
    props: {
      profile: 'I am a database administrator moving into DevOps. I work with Linux, Kubernetes, infrastructure automation and CI/CD.',
    },
  };
}
