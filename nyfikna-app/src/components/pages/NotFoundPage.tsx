import { useEffect } from 'react';
import { eyebrow, frame } from '../../styles';
import Icon from '../ui/Icon';

function NotFoundPage() {
  useEffect(() => {
    document.title = 'Sidan kunde inte hittas – Nyfikna';
  }, []);

  return (
    <main id="innehall" className="flex-1">
      <section className="bg-cream py-12 text-center sm:py-16">
        <div className={frame}>
          <p
            className={`${eyebrow} mb-4 flex items-center justify-center gap-2.5 text-rust`}>
            <Icon name="spark" size={16} /> Åh nej! Något gick snett.
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-[-0.03em]">
            404 - Sidan finns inte
          </h1>
          <p className="text-base mt-3 text-brown">
            Vi hittar tyvärr inte sidan du letar efter. Kanske har den flyttats
            eller tagits bort.
          </p>
          <a
            href="/"
            className="inline-flex min-h-11 mt-6 items-center gap-2 rounded-full border border-current px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-honey hover:text-espresso">
            Tillbaka till startsidan
          </a>
        </div>
      </section>
    </main>
  );
}

export default NotFoundPage;
