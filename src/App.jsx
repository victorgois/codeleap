import { useAuth } from './contexts/AuthContext';
import LoginScreen from './components/LoginScreen';
import Header from './components/Header';
import PostForm from './components/PostForm';
import Feed from './components/Feed';
import './App.css';

function App() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="app-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!user) {
    return <LoginScreen />;
  }

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="container">
          <PostForm />
          <Feed />
        </div>
      </main>
    </div>
  );
}

export default App;
