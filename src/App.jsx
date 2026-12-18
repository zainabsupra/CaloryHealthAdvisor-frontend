import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/authcontext';
import ProtectedRoute from './components/layout/protectedroute';
import AppShell from './components/layout/appshell';
import Login from './pages/login';
import Home from './pages/home';
import Assistant from './pages/assistant';
import Meals from './pages/meals';
import Exercise from './pages/exercise';
import Profile from './pages/profile';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<AppShell />}>
              <Route path="/" element={<Home />} />
              <Route path="/assistant" element={<Assistant />} />
              <Route path="/meals" element={<Meals />} />
              <Route path="/exercise" element={<Exercise />} />
              <Route path="/profile" element={<Profile />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}