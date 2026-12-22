import Footer from './components/Footer';
import Header from './components/Header';
import HomePage from './components/pages/HomePage';
import MenuPage from './components/pages/MenuPage';
import { menuPath } from './data/site';
// import NotFoundPage from './components/pages/NotFoundPage';

function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const isHomePage = path === '/';
  const isMenuPage = path === menuPath;

  return (
    <div className="flex min-h-screen flex-col">
      <Header isHomePage={isHomePage} isMenuPage={isMenuPage} />

      {isMenuPage ? <MenuPage /> : <HomePage />}
      {/* {isHomePage && <HomePage />}
      {isMenuPage && <MenuPage />}
      {!isHomePage && !isMenuPage && <NotFoundPage />} */}
      <Footer />
    </div>
  );
}

export default App;
