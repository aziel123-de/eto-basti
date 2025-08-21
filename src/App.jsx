import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Login from './LoginForm/Login.jsx';
import SignUp from './SignUpForm/SignUp.jsx';
import Header from './HomepageForm/Header.jsx';
import Section from './HomepageForm/Section.jsx';
import Footer from './HomepageForm/Footer.jsx';
import UserOverview from './Dashboard/UserOverview.jsx';
import BuilderPage from './BuildingPCPage/BuilderPage.jsx';

function App() {
  const location = useLocation();
  const showHeader = location.pathname === '/';
  return (
    <div className="app-container">
      {showHeader && <Header />}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<>
            <Section />
            <Footer />
          </>} />
          <Route path="/login" element={<LoginWrapper />} />
          <Route path="/signup" element={<SignUpWrapper />} />
          <Route path="/overview" element={<UserOverviewWrapper />} />
          <Route path="/settings" element={<UserSettingsWrapper />} />
          <Route path="/builder" element={<BuilderPage />} />
          {/* Add more routes as needed */}
        </Routes>
      </main>
    </div>
  );
}

function LoginWrapper() {
  const navigate = useNavigate();
  return (
    <Login
      onBackClick={() => navigate('/')}
      onSignUpClick={() => navigate('/signup')}
      onLoginSuccess={() => navigate('/overview')}
    />
  );
}

function UserOverviewWrapper() {
  const navigate = useNavigate();
  return (
    <UserOverview
      onClickSettings={() => navigate('/settings')}
      onLogout={() => navigate('/login')}
      onClickSignIn={() => navigate('/login')}
      onClickSignUp={() => navigate('/signup')}
      onBackClick={() => navigate('/')}
    />
  );
}

function UserSettingsWrapper() {
  const navigate = useNavigate();
  return (
    <UserSettings
      onBack={() => navigate('/overview')}
      onLogout={() => navigate('/login')}
      userId={null}
    />
  );
}

function SignUpWrapper() {
  const navigate = useNavigate();
  return (
    <SignUp
      onBackClick={() => navigate('/')}
      onLoginClick={() => navigate('/login')}
    />
  );
}

export default App;
