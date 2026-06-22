import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DashboardLayout from './components/layouts/DashboardLayout';
import AuthLayout from './components/layouts/AuthLayout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/dashboard/Dashboard';
import StartupSetup from './pages/startup/StartupSetup';
import BusinessPlan from './pages/business-plan/BusinessPlan';
import MarketResearch from './pages/market-research/MarketResearch';
import Competitors from './pages/competitors/Competitors';
import PitchDeck from './pages/pitch-deck/PitchDeck';
import FinancialForecast from './pages/financial-forecast/FinancialForecast';
import KnowledgeBase from './pages/knowledge-base/KnowledgeBase';
import TeamManagement from './pages/team/TeamManagement';
import Settings from './pages/settings/Settings';

function App() {
  const { token } = useSelector((state) => state.auth);

  const ProtectedRoute = ({ children }) => {
    return token ? children : <Navigate to="/login" />;
  };

  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Protected Routes */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Dashboard />} />
          <Route path="/startup/setup" element={<StartupSetup />} />
          <Route path="/business-plan" element={<BusinessPlan />} />
          <Route path="/market-research" element={<MarketResearch />} />
          <Route path="/competitors" element={<Competitors />} />
          <Route path="/pitch-deck" element={<PitchDeck />} />
          <Route path="/financial-forecast" element={<FinancialForecast />} />
          <Route path="/knowledge-base" element={<KnowledgeBase />} />
          <Route path="/team" element={<TeamManagement />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
