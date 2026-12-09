import Head from 'next/head';
import App from '../src/App';
import projects from '../src/data/projects';

export default function Home({ availability, updatedAt, projects, catalogError }) {
  return (
    <>
      <Head><title>andrei.dev | DevOps Portfolio</title></Head>
      <App availability={availability} updatedAt={updatedAt} projects={projects} catalogError={catalogError} />
    </>
  );
}

export async function getServerSideProps({ res }) {
  res.setHeader('Cache-Control', 'no-store');
  let catalog = projects;
  let catalogError = false;
  try {
    const response = await fetch((process.env.PORTFOLIO_API_URL || 'http://127.0.0.1:4108') + '/api/projects', {
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) throw new Error('Project API returned ' + response.status);
    catalog = await response.json();
  } catch {
    catalogError = true;
  }
  return {
    props: {
      availability: process.env.PORTFOLIO_AVAILABILITY || 'Open to work',
      updatedAt: new Date().toISOString(),
      catalogError,
      projects: catalog.map(project => ({
        id: project._id ?? project.id,
        ...project,
        imageUrl: typeof project.imageUrl === 'string' ? project.imageUrl : project.imageUrl.src,
      })),
    },
  };
}

