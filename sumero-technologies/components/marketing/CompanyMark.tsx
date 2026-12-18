import Image from "next/image";

// Brand symbol suspended over three translucent planes.
export function CompanyMark() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-[6/5] w-full max-w-[320px] md:max-w-[570px]"
    >
      <svg
        viewBox="0 0 600 500"
        fill="none"
        className="absolute inset-0 w-full"
      >
        <defs>
          <linearGradient id="edge">
            <stop stopColor="#357cff" />
            <stop offset=".5" stopColor="#c1faff" />
            <stop offset="1" stopColor="#00dec8" />
          </linearGradient>
          <linearGradient id="glass" x2=".8" y2=".6">
            <stop stopColor="#347aff" stopOpacity=".55" />
            <stop offset=".55" stopColor="#135fd3" stopOpacity=".2" />
            <stop offset="1" stopColor="#03e4de" stopOpacity=".43" />
          </linearGradient>
          <radialGradient id="light">
            <stop stopColor="#78ffff" />
            <stop offset="1" stopColor="#00c8ff" stopOpacity="0" />
          </radialGradient>
          <path
            id="plane"
            d="M113 302 Q92 291 113 280 L275 201 Q300 189 325 201 L487 280 Q508 291 487 302 L325 383 Q300 395 275 383Z"
          />
          <g id="layer" stroke="url(#edge)" strokeWidth="1.5">
            <use href="#plane" y="10" fill="#0a3476" />
            <use href="#plane" fill="url(#glass)" />
            <use
              href="#plane"
              transform="translate(30 29) scale(.9)"
              opacity=".4"
              strokeWidth="1"
            />
          </g>
        </defs>
        {[0, 1].map((i) => (
          <g key={i} transform={i ? "translate(600 0) scale(-1 1)" : ""}>
            <path
              stroke="#56caff"
              opacity=".38"
              d="M12 157l100 50h56l110 55M2 338l80-40 70 35M65 438l140-70M172 71v119l56 28"
              strokeDasharray="4 5"
            />
            {[
              [12, 157],
              [112, 207],
              [82, 298],
              [65, 438],
              [172, 71],
            ].map(([x, y]) => (
              <g key={x}>
                <circle cx={x} cy={y} r="16" fill="url(#light)" opacity=".4" />
                <circle cx={x} cy={y} r="3" fill="#8fffff" />
              </g>
            ))}
          </g>
        ))}
        <use href="#layer" y="64" opacity=".42" />
        <use href="#layer" y="32" opacity=".72" />
        <use href="#layer" />
        <ellipse
          cx="300"
          cy="290"
          rx="156"
          ry="56"
          fill="url(#light)"
          opacity=".7"
        />
      </svg>
      <Image
        src="/brand/sumero-symbol.png"
        width={300}
        height={300}
        sizes="(max-width:767px) 140px, 245px"
        priority
        alt=""
        className="absolute left-[28%] top-[6%] h-auto w-[44%] drop-shadow-[0_0_24px_#42baff88]"
      />
    </div>
  );
}
