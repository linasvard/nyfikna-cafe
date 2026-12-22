import { useEffect } from 'react';
import { frame, heading, eyebrow } from '../../styles';
import Icon from '../ui/Icon';
import AllergenBadge from '../ui/AllergenBadge';
import Checkerboard from '../ui/Checkerboard';
import { menu } from '../../data/menu';

const listedAllergens = [
  ...new Set(
    menu.flatMap((group) => group.items.flatMap((item) => item.allergens)),
  ),
];

function MenuPage() {
  useEffect(() => {
    document.title = 'Meny – Nyfikna';
  }, []);

  return (
    <main id="innehall" className="flex-1">
      <section
        aria-labelledby="full-menu-title"
        className="bg-honey py-12 text-center sm:py-16">
        <div className={frame}>
          <p
            className={`${eyebrow} mb-4 flex items-center justify-center gap-2.5 text-rust`}>
            <Icon name="spark" size={16} /> Fika hos Nyfikna
          </p>
          <h1 id="full-menu-title" className={heading}>
            Hela <em className="font-medium text-rust">menyn</em>
          </h1>
          <p className="mt-4 text-base text-brown sm:text-lg">
            Nybryggt kaffe, bullar från ugnen och något matigare.
          </p>
        </div>
      </section>
      <Checkerboard />
      <div className={`${frame} py-10 sm:py-14`}>
        <section
          aria-labelledby="allergen-title"
          className="mb-6 rounded-2xl border border-espresso/20 bg-sage p-5 lg:p-6">
          <h2
            id="allergen-title"
            className="font-display text-2xl leading-tight font-semibold tracking-[-0.035em]">
            Allergener på menyn
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-brown">
            Allergenuppgifterna är exempel. Fråga personalen före beställning om
            aktuella ingredienser, ändringar och risk för spår av allergener.
          </p>
          <ul
            aria-label="Symbolförklaring"
            className="mt-3 flex flex-wrap gap-2">
            {listedAllergens.map((allergen) => (
              <li key={allergen}>
                <AllergenBadge allergen={allergen} />
              </li>
            ))}
          </ul>
        </section>
        <div className="grid items-start gap-5 md:grid-cols-3 lg:gap-6">
          {menu.map((group) => (
            <section
              key={group.name}
              className="rounded-2xl border border-espresso/20 bg-paper p-5 lg:p-6">
              <h2 className="mb-4 font-display text-3xl leading-tight font-semibold tracking-[-0.035em]">
                {group.name}
              </h2>
              <dl>
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1.5 border-t border-espresso/20 py-3 text-base">
                    <dt className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      {item.name}
                      {item.allergens.length > 0 && (
                        <ul
                          aria-label="Angivna allergener"
                          className="flex flex-wrap gap-1">
                          {item.allergens.map((allergen) => (
                            <li key={allergen}>
                              <AllergenBadge allergen={allergen} iconOnly />
                            </li>
                          ))}
                        </ul>
                      )}
                    </dt>
                    <dd className="font-semibold text-rust">{item.price} kr</dd>
                    <dd className="col-span-2 text-sm leading-snug text-brown">
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <div className="mt-6 text-center">
          <p className="text-sm text-brown">Menyn och priserna är exempel.</p>
          <a
            href="/#meny"
            className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold underline decoration-rust underline-offset-5 hover:text-rust">
            <span className="rotate-180">
              <Icon name="arrow" size={16} />
            </span>{' '}
            Tillbaka till startsidan
          </a>
        </div>
      </div>
    </main>
  );
}

export default MenuPage;
