import { allergens, type Allergen } from '../../data/menu';

function AllergenBadge({ allergen }: { allergen: Allergen }) {
  const { label, path } = allergens[allergen];

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-honey px-2.5 py-1 text-sm leading-tight text-espresso">
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
        aria-hidden="true">
        <path d={path} />
      </svg>
      {label}
    </span>
  );
}
export default AllergenBadge;
