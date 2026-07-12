import { Route, Routes } from 'react-router-dom';
import Auth from '@/pages/Auth';
import Dashboard from '@/pages/Dashboard';
import TrackLink from '@/pages/TrackLink';
import EmailPreview from '@/pages/EmailPreview';
import { RequireAuth } from '@/components/RequireAuth';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Auth />} />
      <Route
        path="/dashboard"
        element={
          <RequireAuth>
            <Dashboard />
          </RequireAuth>
        }
      />
      <Route
        path="/track"
        element={
          <RequireAuth>
            <TrackLink />
          </RequireAuth>
        }
      />
      <Route
        path="/email-preview"
        element={
          <RequireAuth>
            <EmailPreview />
          </RequireAuth>
        }
      />
    </Routes>
  );
}

export default App;
