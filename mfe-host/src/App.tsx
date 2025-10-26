import { lazy, Suspense } from 'react';
const RemoteButton = lazy(() => import('remote1/Button'));

const App = () => {
  return (
    <div style={{ padding: 30, border: '3px dashed blue', fontFamily: 'sans-serif' }}>
      <h1>Host App (port 3000)</h1>

      <Suspense fallback={<div>Loading Remote Components...</div>}>
        <div style={{ display: 'flex', gap: '15px' }}>
          <RemoteButton label='Primary Button' theme='primary' />
          <RemoteButton label='Secondary Button' theme='secondary' />
        </div>
      </Suspense>
    </div>
  );
};

export default App;