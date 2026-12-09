import Head from 'next/head';
import App from '../src/App';
import projects from '../src/data/projects';

export default function Home({ availability, updatedAt, projects }) {
  return (
    <>
      <Head><title>andrei.dev | DevOps Portfolio</title></Head>
      <App availability={availability} updatedAt={updatedAt} projects={projects} />
    </>
  );
}

export async function getServerSideProps({ res }) {
  res.setHeader('Cache-Control', 'no-store');
  return {
    props: {
      availability: process.env.PORTFOLIO_AVAILABILITY || 'Open to work',
      updatedAt: new Date().toISOString(),
      projects: projects.map(project => ({
        ...project,
        imageUrl: typeof project.imageUrl === 'string' ? project.imageUrl : project.imageUrl.src,
      })),
    },
  };
}
