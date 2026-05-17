import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import './styles.css';

import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import CreateGroup from './pages/CreateGroup';
import GroupDetails from './pages/GroupDetails';
import Settlement from './pages/Settlement';
import Settings from './pages/Settings';
import ExportPage from './pages/ExportPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/create-group"
          element={<CreateGroup />}
        />

        <Route
          path="/group/:id"
          element={<GroupDetails />}
        />

        <Route
          path="/settlement/:id"
          element={<Settlement />}
        />

        <Route
          path="/settings/:id"
          element={<Settings />}
        />

        <Route
          path="/export/:id"
          element={<ExportPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;