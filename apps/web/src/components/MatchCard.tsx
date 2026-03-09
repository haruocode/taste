import { Link } from 'react-router-dom';
import type { UserMatchDto } from '@taste/shared';

export const MatchCard = ({ match }: { match: UserMatchDto }) => (
  <article className="card match-card">
    <div className="match-head">
      <div>
        <p className="eyebrow">Top match</p>
        <h3>{match.matchedUser.displayName}</h3>
        <p>{match.matchedUser.bio ?? 'No bio yet.'}</p>
      </div>
      <div className="score-pill">{Math.round(match.score * 100)}%</div>
    </div>
    <div className="reason-grid">
      <div>
        <span>Common artists</span>
        <strong>{match.reasons.commonArtists.join(', ') || 'None yet'}</strong>
      </div>
      <div>
        <span>Common tracks</span>
        <strong>{match.reasons.commonTracksCount}</strong>
      </div>
      <div>
        <span>Common genres</span>
        <strong>{match.reasons.commonGenres.join(', ') || 'None yet'}</strong>
      </div>
    </div>
    <Link className="text-link" to={`/users/${match.userId}`}>
      View overlap
    </Link>
  </article>
);
