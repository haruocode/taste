import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';

export const HomePage = () => {
  const [authorizeUrl, setAuthorizeUrl] = useState<string | null>(null);

  return (
    <div className="hero-grid">
      <section className="hero card hero-panel">
        <p className="eyebrow">Taste graph MVP</p>
        <h1>Meet people through the artists, tracks, and genres you already repeat.</h1>
        <p className="lede">
          Taste keeps the match score explainable. Every recommendation shows the shared artists, shared track count,
          and common genres behind it.
        </p>
        <div className="hero-actions">
          <Link className="button primary" to="/me">
            Enter the app
          </Link>
          <button
            className="button secondary"
            onClick={async () => {
              const result = await api.connectSpotify();
              setAuthorizeUrl(result.authorizeUrl);
            }}
          >
            Connect Spotify
          </button>
        </div>
        {authorizeUrl ? (
          <p className="helper">
            OAuth scaffold ready: <a href={authorizeUrl}>{authorizeUrl}</a>
          </p>
        ) : null}
      </section>
      <section className="card feature-panel">
        <div>
          <p className="eyebrow">What ships in v1</p>
          <ul className="feature-list">
            <li>Spotify connection scaffold</li>
            <li>Top artist and track sync entrypoint</li>
            <li>Persisted explainable matches</li>
            <li>Follow and unfollow flow</li>
          </ul>
        </div>
        <div className="insight-card">
          <span>Sample score logic</span>
          <strong>50% artists</strong>
          <strong>30% tracks</strong>
          <strong>20% genres</strong>
        </div>
      </section>
    </div>
  );
};
