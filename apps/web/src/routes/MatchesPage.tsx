import { MatchCard } from '../components/MatchCard';
import { StateBlock } from '../components/StateBlock';
import { api } from '../lib/api';
import { useAsync } from '../lib/hooks';

export const MatchesPage = () => {
  const { data, error, loading } = useAsync(() => api.getMatches(), []);

  if (loading) return <StateBlock message="Loading matches..." />;
  if (error) return <StateBlock message={error} />;

  return (
    <div className="stack-lg">
      <section className="page-header">
        <p className="eyebrow">Similar users</p>
        <h1>Explainable matches</h1>
        <p>Every score is backed by shared artists, track overlap, and common genres.</p>
      </section>
      <div className="stack-md">
        {data && data.length > 0 ? data.map((match) => <MatchCard key={match.userId} match={match} />) : <StateBlock message="No matches yet. Run Spotify sync first." />}
      </div>
    </div>
  );
};
