import { frame } from '../styles';
import Icon from './ui/Icon';

const navigation = [
  { label: 'Meny', href: '/meny' },
  { label: 'Vår historia', href: '#var-historia' },
  { label: 'Besök oss', href: '#besok' },
];
const menuPath = navigation[0].href;

const isMenuPage = window.location.pathname.replace(/\/$/, '') === menuPath;
const homePrefix = isMenuPage ? '/' : '';

const Header = () => {
  return (
    <header className="border-b border-espresso/20 bg-cream">
      <div
        className={`${frame} flex min-h-[76px] flex-wrap items-center justify-between gap-x-5 py-2 sm:grid sm:grid-cols-[1fr_auto_1fr]`}>
        <a
          href={isMenuPage ? '/' : '#'}
          aria-label="Nyfikna – startsida"
          className="inline-flex min-h-11 w-fit items-center gap-1.5 font-display text-[34px] leading-none font-bold tracking-[-0.065em]">
          Nyfikna
          <span className="-mt-4 ml-0.5 text-rust">
            <Icon name="spark" size={15} />
          </span>
        </a>
        <nav
          aria-label="Huvudmeny"
          className="order-last flex w-full items-center justify-between gap-x-3 sm:order-none sm:w-auto sm:gap-x-7">
          {navigation.map(({ label, href }) => (
            <a
              key={href}
              href={href.startsWith('#') ? `${homePrefix}${href}` : href}
              aria-current={
                isMenuPage && href === menuPath ? 'page' : undefined
              }
              className="inline-flex min-h-11 items-center px-1.5 text-sm font-semibold underline-offset-4 hover:underline aria-[current=page]:underline">
              {label}
            </a>
          ))}
        </nav>
        <a
          href={`${homePrefix}#besok`}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-espresso px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-honey sm:justify-self-end">
          <Icon name="pin" size={16} /> Hitta hit
        </a>
      </div>
    </header>
  );
};

export default Header;
