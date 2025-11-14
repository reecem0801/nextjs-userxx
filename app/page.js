import Counter from '../components/Counter';
import RepoLink from '../components/RepoLink';
import Store from '../components/Store';

export default function Home() {
  const repoUrl = 'https://github.com/reecem0801/nextjs-userXX';
  const topicText = `My final project will explore blockchain concepts, especially how blocks and
transactions can be visualized on the web. I plan to build a simple blockchain
simulator where users can submit fake transactions, see them grouped into blocks,
and view how those blocks link together in a chain.

The goal is to show core ideas like hashes and block linking with an interactive
React/NextJS interface, using API routes or mock data on the backend and a clean,
responsive frontend to let users inspect each block and transaction.`;

  return (
    <main style={{ padding: '2rem', maxWidth: 1000, margin: '0 auto' }}>
      <h1 style={{ margin: 0 }}>NextJS Homework – user24</h1>
      <p style={{ color: '#555', marginTop: 4 }}>
        Two counters, a repo link paragraph, and a FakeStore search UI.
      </p>

      <section>
        <h2>Counters</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Counter step={1} color="#2563eb" />
          <Counter step={2} color="#16a34a" />
        </div>
      </section>

      <hr style={{ margin: '2rem 0' }} />

      <section>
        <h2>About & GitHub Repo</h2>
        <RepoLink repoUrl={repoUrl} topicText={topicText} />
      </section>

      <hr style={{ margin: '2rem 0' }} />

      <section>
        <h2>Store (FakeStore API)</h2>
        <Store />
      </section>
    </main>
  );
}
