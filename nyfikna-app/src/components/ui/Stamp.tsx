function Stamp() {
  return (
    <svg
      viewBox="0 0 128 128"
      aria-hidden="true"
      className="pointer-events-none absolute -right-2 -bottom-4 w-[92px] rotate-12 rounded-full bg-peach text-espresso shadow-sm sm:-right-4 sm:-bottom-5 sm:w-[126px]">
      <defs>
        <path id="stamp-top" d="M 25,64 A 39,39 0 0,1 103,64" />
        <path id="stamp-bottom" d="M 21,66 A 43,43 0 0,0 107,66" />
      </defs>
      <circle
        cx="64"
        cy="64"
        r="59"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <g fill="currentColor" fontSize="11" fontWeight="700" letterSpacing="2">
        <text>
          <textPath href="#stamp-top" startOffset="50%" textAnchor="middle">
            BAKAT MED
          </textPath>
        </text>
        <text>
          <textPath href="#stamp-bottom" startOffset="50%" textAnchor="middle">
            VÄRME
          </textPath>
        </text>
      </g>
      <g
        stroke="currentColor"
        fill="none"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round">
        <path d="M47 59h29v8a11 11 0 0 1-11 11h-7a11 11 0 0 1-11-11v-8Zm29 2h4a5 5 0 0 1 0 10h-4M43 82h40" />
        <path d="M61 55s-8-4-8-8a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 4-8 8-8 8Z" />
        <path d="M24 63v7m-3.5-3.5h7M104 63v7m-3.5-3.5h7" />
      </g>
    </svg>
  );
}

export default Stamp;
