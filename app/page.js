import Counter from '../components/Counter';
import RepoLink from '../components/RepoLink';
import Store from '../components/Store';

export default function Home() {
  const repoUrl = 'https://github.com/your-username/nextjs-userXX'; // <-- CHANGE ME
  const topicText = `My final project will explore <PUT TOPIC HERE>.
I plan to showcase it by <brief plan: features / APIs / UI / metrics>.`;

  return (
    <main style={{ padding: '2rem', maxWidth: 1000, margin: '0 auto' }}>
      <h1 style={{ margin: 0 }}>NextJS Homework – userXX</h1>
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
