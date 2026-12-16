import { Routes, Route } from 'react-router-dom';
import Navigacija from './components/Navigacija';

function App() {
  return (
    <>
      <Navigacija />

      <main className="sadrzaj">
        <Routes>
          <Route path="/" element={<p className="napomena">Izložbe još nisu unete.</p>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
