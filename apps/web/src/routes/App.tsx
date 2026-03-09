import { Route, Routes } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { HomePage } from './HomePage';
import { MatchesPage } from './MatchesPage';
import { MePage } from './MePage';
import { UserPage } from './UserPage';

export const App = () => (
  <Layout>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/me" element={<MePage />} />
      <Route path="/matches" element={<MatchesPage />} />
      <Route path="/users/:id" element={<UserPage />} />
    </Routes>
  </Layout>
);
