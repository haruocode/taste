import { api } from '../lib/api';
import { useAsync } from '../lib/hooks';
import { StateBlock } from '../components/StateBlock';

export const MePage = () => {
  const { data, error, loading } = useAsync(() => api.getMyProfile(), []);

  if (loading) return <StateBlock message="Loading profile..." />;
  if (error || !data) return <StateBlock message={error ?? 'Profile unavailable'} />;

  return (
    <div className="stack-lg">
      <section className="card profile-hero">
        <img alt={data.user.displayName} className="avatar-lg" src={data.user.avatarUrl ?? ''} />
        <div>
          <p className="eyebrow">My profile</p>
          <h1>{data.user.displayName}</h1>
          <p>{data.user.bio ?? 'Add a bio to describe your taste.'}</p>
          <div className="hero-actions">
            <button className="button primary" onClick={() => api.syncSpotify().then(() => window.location.reload())}>
              Sync Spotify
            </button>
            <span className="badge">{data.spotifyConnected ? 'Spotify connected' : 'Spotify not connected'}</span>
          </div>
        </div>
      </section>
      <section className="grid-two">
        <article className="card">
          <h2>Top artists</h2>
          <ul className="list">
            {data.topArtists.map((artist) => (
              <li key={artist.artistId}>
                <strong>#{artist.rank} {artist.name}</strong>
                <span>{artist.genres.join(', ')}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className="card">
          <h2>Top tracks</h2>
          <ul className="list">
            {data.topTracks.map((track) => (
              <li key={track.trackId}>
                <strong>#{track.rank} {track.name}</strong>
                <span>{track.artistName}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
};
