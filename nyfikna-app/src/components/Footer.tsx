import { frame } from '../styles';
import NewsletterForm from './NewsletterForm';
import Icon from './ui/Icon';

const Footer = () => {
  return (
    <footer className="bg-espresso text-cream">
      <div className="bg-honey text-espresso">
        <div className={frame}>
          <NewsletterForm />
        </div>
      </div>
      <div
        className={`${frame} flex flex-wrap items-center justify-between gap-4 py-6`}>
        <a
          href="/"
          className="inline-flex min-h-11 items-center gap-2 font-display text-3xl font-bold tracking-[-0.06em]">
          Nyfikna <Icon name="spark" size={14} />
        </a>
        <p className="text-sm">Kaffe, kardemumma och lite nyfikenhet.</p>
      </div>
    </footer>
  );
};

export default Footer;
