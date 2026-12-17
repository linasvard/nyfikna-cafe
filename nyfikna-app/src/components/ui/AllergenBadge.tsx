import { allergens, type Allergen } from '../../data/menu';

function AllergenBadge({
  allergen,
  iconOnly = false,
}: {
  allergen: Allergen;
  iconOnly?: boolean;
}) {
  const { label, path } = allergens[allergen];

  return (
    <span
      title={iconOnly ? label : undefined}
      className={`inline-flex items-center rounded-full bg-honey text-sm leading-tight text-espresso ${
        iconOnly ? 'p-1.5' : 'gap-1.5 px-2.5 py-1'
      }`}>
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
      {iconOnly ? <span className="sr-only">{label}</span> : label}
    </span>
  );
}
export default AllergenBadge;
