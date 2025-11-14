'use client';

export default function RepoLink({ repoUrl, topicText }) {
  return (
    <p>
      This homework’s source code lives at{' '}
      <a href={repoUrl} target="_blank" rel="noreferrer">
        {repoUrl}
      </a>.
      <br />
      {topicText}
    </p>
  );
}
