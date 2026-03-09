import { useParams } from 'react-router-dom';
import { StateBlock } from '../components/StateBlock';
import { api } from '../lib/api';
import { useAsync } from '../lib/hooks';

export const UserPage = () => {
  const params = useParams();
  const userId = params.id ?? '';
  const { data, error, loading, setData } = useAsync(() => api.getUserProfile(userId), [userId]);

  if (loading) return <StateBlock message="Loading user..." />;
  if (error || !data) return <StateBlock message={error ?? 'User not found'} />;

  const toggleFollow = async () => {
    if (data.following) {
      await api.unfollowUser(userId);
      setData({ ...data, following: false });
      return;
    }

    await api.followUser(userId);
    setData({ ...data, following: true });
  };

  return (
    <div className="stack-lg">
      <section className="card profile-hero">
        <img alt={data.user.displayName} className="avatar-lg" src={data.user.avatarUrl ?? ''} />
        <div>
          <p className="eyebrow">User profile</p>
          <h1>{data.user.displayName}</h1>
          <p>{data.user.bio}</p>
          <button className="button primary" onClick={toggleFollow}>
            {data.following ? 'Unfollow' : 'Follow'}
          </button>
        </div>
      </section>
      <section className="grid-two">
        <article className="card">
          <h2>Shared artist context</h2>
          <ul className="list">
            {data.topArtists.map((artist) => (
              <li key={artist.artistId}>
                <strong>{artist.name}</strong>
                <span>{artist.genres.join(', ')}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className="card">
          <h2>Top track context</h2>
          <ul className="list">
            {data.topTracks.map((track) => (
              <li key={track.trackId}>
                <strong>{track.name}</strong>
                <span>{track.artistName}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
};
