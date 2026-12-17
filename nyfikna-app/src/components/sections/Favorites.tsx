import { frame, heading, eyebrow } from '../../styles';
import Icon from '../ui/Icon';
import Photo from '../ui/Photo';
import { menuPath } from '../../data/site';
import { favorites } from '../../data/menu';

const Favorites = () => {
  return (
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
  );
};

export default Favorites;
