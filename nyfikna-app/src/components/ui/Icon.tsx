type SymbolName = 'spark' | 'arrow' | 'cup' | 'pin' | 'clock' | 'mail';

function Icon({ name, size = 20 }: { name: SymbolName; size?: number }) {
  const paths: Record<SymbolName, React.ReactNode> = {
    spark: (
      <path d="M12 1.5v21M1.5 12h21M4.6 4.6l14.8 14.8M19.4 4.6 4.6 19.4" />
    ),
    arrow: <path d="M3 12h17m-7-7 7 7-7 7" />,
    cup: (
      <>
        <path d="M3 9h14v5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V9Zm14 1h2a2.5 2.5 0 0 1 0 5h-2M2 22h19M8 6c-2-2 2-2 0-4m5 4c-2-2 2-2 0-4" />
      </>
    ),
    pin: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.4" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3.5 7 8.5 6 8.5-6" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0">
      {paths[name]}
    </svg>
  );
}

export default Icon;
