import Footer from './components/Footer';
import Header from './components/Header';
import HomePage from './components/pages/HomePage';
import MenuPage from './components/pages/MenuPage';
import { menuPath } from './data/site';

function App() {
  const isMenuPage = window.location.pathname.replace(/\/$/, '') === menuPath;

  return (
    <div className="flex min-h-screen flex-col">
      {/* behåll länken "Hoppa till innehållet" här */}
      <Header isMenuPage={isMenuPage} />
      {isMenuPage ? <MenuPage /> : <HomePage />}
      <Footer isMenuPage={isMenuPage} />
    </div>
  );
}

export default App;
