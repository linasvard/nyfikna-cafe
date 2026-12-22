import { useEffect, useState } from 'react';
import { frame } from '../styles';
import Icon from './ui/Icon';
import { menuPath, navigation } from '../data/site';

const scrollThreshold = 10;
const hasScrolled = () => window.scrollY > scrollThreshold;

type HeaderProps = { isMenuPage: boolean; isHomePage: boolean };

const Header = ({ isMenuPage, isHomePage }: HeaderProps) => {
  const homePrefix = isHomePage ? '' : '/';
  const [isScrolled, setIsScrolled] = useState(hasScrolled);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(hasScrolled());

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-10 border-b transition-colors duration-300 ${
        isScrolled
          ? 'border-espresso/20 bg-espresso text-cream'
          : 'border-espresso/20 bg-cream text-espresso'
      }`}>
      <div
        className={`${frame} flex min-h-19 flex-wrap items-center justify-between gap-x-5 py-2 sm:grid sm:grid-cols-[1fr_auto_1fr]`}>
        <a
          href="/"
          aria-label="Nyfikna – startsida"
          className="inline-flex min-h-11 w-fit items-center gap-1.5 font-display text-[34px] leading-none font-bold tracking-[-0.065em]">
          Nyfikna
          <span
            className={`-mt-4 ml-0.5 transition-colors duration-300 ${isScrolled ? 'text-peach' : 'text-rust'}`}>
            <Icon name="spark" size={15} />
          </span>
        </a>
        <nav
          aria-label="Huvudmeny"
          className="order-last flex w-full items-center justify-between gap-x-3 sm:order-0 sm:w-auto sm:gap-x-7">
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
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-current px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-honey hover:text-espresso sm:justify-self-end">
          <Icon name="pin" size={16} /> Hitta hit
        </a>
      </div>
    </header>
  );
};

export default Header;
