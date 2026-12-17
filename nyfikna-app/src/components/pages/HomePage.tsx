import { frame, heading, eyebrow, primary } from '../../styles';
import Icon from '../ui/Icon';
import Photo from '../ui/Photo';
import Stamp from '../ui/Stamp';
import Checkerboard from '../ui/Checkerboard';
import { menuPath, mapLink } from '../../data/site';
import { favorites } from '../../data/menu';

function HomePage() {
  return (
    <main id="innehall" className="flex-1">
      <section aria-labelledby="hero-title" className="bg-honey">
        <div
          className={`${frame} grid items-center gap-10 pt-12 pb-15 sm:pt-14 sm:pb-16 md:grid-cols-[0.92fr_1fr] lg:gap-15 lg:pt-16 lg:pb-17`}>
          <div>
            <p
              className={`${eyebrow} mb-5 flex items-center gap-2.5 text-rust`}>
              <Icon name="spark" size={16} /> Ditt kvarterscafé på Söder
            </p>
            <h1
              id="hero-title"
              className="max-w-[9ch] font-display text-[clamp(3.5rem,6.4vw,6.25rem)] leading-[0.95] font-semibold tracking-[-0.058em]">
              Fika för <em className="font-medium text-rust">nyfikna.</em>
            </h1>
            <p className="mt-6 max-w-[34ch] text-base leading-relaxed text-brown sm:text-lg">
              Nybakat, nybryggt och alltid plats för en stund till. Välkommen in
              på en fika hos Nyfikna.
            </p>
            <a href={menuPath} className={`${primary} mt-7`}>
              Upptäck menyn <Icon name="arrow" size={17} />
            </a>
          </div>
          <div className="relative">
            <Photo
              image="hero"
              alt="Nybryggd flat white och kardemummabulle på ett solbelyst träbord"
              eager
              className="aspect-[1.34] rounded-[18px] bg-[#d4a66e]"
            />
            <Stamp />
          </div>
        </div>
      </section>

      <Checkerboard />

      <section
        id="meny"
        aria-labelledby="favorites-title"
        className="bg-cream py-14 sm:py-18">
        <div className={frame}>
          <div className="mb-8 text-center sm:mb-10">
            <p
              className={`${eyebrow} mb-3 flex items-center justify-center gap-2.5 text-rust`}>
              <Icon name="spark" size={15} /> Från vår meny
            </p>
            <h2 id="favorites-title" className={heading}>
              Några favoriter
            </h2>
            <p className="mt-3 text-base text-brown">
              Sånt vi gärna tar en till av.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-3 lg:gap-6">
            {favorites.map((item) => (
              <article
                key={item.name}
                className="overflow-hidden rounded-[16px] border border-espresso/20 bg-paper">
                <Photo
                  image={item.image}
                  alt={item.alt}
                  className="aspect-[1.42]"
                />
                <div className="p-4 lg:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="font-display text-[clamp(1.25rem,2.2vw,1.65rem)] leading-tight font-semibold tracking-[-0.035em]">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-sm font-bold text-rust">
                      {item.price} kr
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-brown">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-7 text-center">
            <a
              href={menuPath}
              className="inline-flex min-h-11 items-center gap-2 px-3 text-sm font-bold underline decoration-rust underline-offset-5 hover:text-rust">
              Se hela menyn <Icon name="arrow" size={16} />
            </a>
          </div>
        </div>
      </section>

      <section
        id="var-historia"
        aria-labelledby="story-title"
        className="bg-peach py-14 sm:py-18">
        <div
          className={`${frame} grid items-center gap-9 md:grid-cols-2 lg:gap-20`}>
          <Photo
            image="story"
            alt="En barista förbereder kaffe vid disken i ett soligt kvarterscafé"
            className="aspect-[1.38] rounded-[18px]"
          />
          <div>
            <p className={`${eyebrow} mb-4 flex items-center gap-2.5`}>
              <Icon name="spark" size={15} /> Vår historia
            </p>
            <h2 id="story-title" className={heading}>
              En plats att dröja kvar på.
            </h2>
            <p className="mt-5 max-w-[41ch] text-base leading-relaxed">
              Nyfikna började med en enkel idé: att skapa ett ställe där en
              snabb kaffe lätt får bli en lång fika. Ett andra vardagsrum, mitt
              på Söder.
            </p>
            <p className="mt-3 max-w-[41ch] text-base leading-relaxed">
              Här snurrar vi bullar för hand, brygger kaffe med omsorg och låter
              doften från ugnen sköta resten.
            </p>
            <a
              href="#besok"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold underline underline-offset-5">
              Kom förbi <Icon name="arrow" size={16} />
            </a>
          </div>
        </div>
      </section>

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
    </main>
  );
}

export default HomePage;
