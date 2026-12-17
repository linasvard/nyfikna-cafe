import { frame, heading, eyebrow } from '../../styles';
import Icon from '../ui/Icon';
import { mapLink } from '../../data/site';

const Visit = () => {
  return (
    <section
      id="besok"
      aria-labelledby="visit-title"
      className="bg-sage py-14 sm:py-18">
      <div className={frame}>
        <p className={`${eyebrow} mb-4 flex items-center gap-2.5`}>
          <Icon name="spark" size={15} /> Besök oss
        </p>
        <h2 id="visit-title" className={heading}>
          Välkommen in!
        </h2>
        <div className="mt-7 grid gap-x-8 gap-y-6 border-t border-espresso/30 pt-6 sm:grid-cols-3">
          <div>
            <h3 className="flex items-center gap-2 font-display text-2xl font-semibold">
              <Icon name="clock" /> Öppettider
            </h3>
            <dl className="mt-3 grid max-w-60 grid-cols-[1fr_auto] gap-x-4 gap-y-1.5 text-base">
              <dt>Måndag–fredag</dt>
              <dd>08.00–17.00</dd>
              <dt>Lördag–söndag</dt>
              <dd>09.00–16.00</dd>
            </dl>
          </div>
          <div>
            <h3 className="flex items-center gap-2 font-display text-2xl font-semibold">
              <Icon name="pin" /> Hitta hit
            </h3>
            <address className="mt-3 text-base not-italic">
              Viktoriagatan 7
              <br />
              411 25 Göteborg
            </address>
            <a
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold underline underline-offset-4"
              href={mapLink}>
              Visa på karta <Icon name="arrow" size={15} />
            </a>
          </div>
          <div>
            <h3 className="flex items-center gap-2 font-display text-2xl font-semibold">
              <Icon name="mail" /> Kontakt
            </h3>
            <p className="mt-3 text-base">Frågor om fika eller allergier?</p>
            <a
              className="inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4"
              href="mailto:hej@nyfikna.example">
              hej@nyfikna.example
            </a>
          </div>
        </div>
        <p className="mt-5 text-sm text-brown">
          Adress, öppettider och e-post är exempeluppgifter.
        </p>
      </div>
    </section>
  );
};

export default Visit;
