import { frame } from '../styles';
import Icon from './ui/Icon';

const isMenuPage = window.location.pathname.replace(/\/$/, '') === '/meny';

const Footer = () => {
  return (
    <footer className="bg-espresso text-cream">
      <div
        className={`${frame} flex flex-wrap items-center justify-between gap-4 py-6`}>
        <a
          href={isMenuPage ? '/' : '#'}
          className="inline-flex min-h-11 items-center gap-2 font-display text-3xl font-bold tracking-[-0.06em]">
          Nyfikna <Icon name="spark" size={14} />
        </a>
        <p className="text-sm">Kaffe, kardemumma och lite nyfikenhet.</p>
      </div>
    </footer>
  );
};

export default Footer;
