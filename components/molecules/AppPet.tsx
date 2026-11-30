export default function PixelPet() {
  return (
    <svg
      viewBox="0 0 160 160"
      className="h-40 w-40 sm:h-48 sm:w-48"
      shapeRendering="crispEdges"
      fill="none"
      aria-label="Cute pixel webhook mascot"
      role="img"
    >
      {/* Shadow */}
      <rect x="40" y="132" width="80" height="8" fill="#3A2417" />
      <rect x="32" y="124" width="96" height="8" fill="#3A2417" />

      {/* Antenna */}
      <rect x="76" y="20" width="8" height="16" fill="#F28B36" />
      <rect x="68" y="12" width="24" height="8" fill="#F28B36" />
      <rect x="72" y="4" width="16" height="8" fill="#FF9D4D" />

      {/* Body */}
      <rect x="40" y="36" width="80" height="8" fill="#F28B36" />
      <rect x="32" y="44" width="96" height="64" fill="#F28B36" />
      <rect x="40" y="108" width="80" height="8" fill="#F28B36" />
      <rect x="48" y="116" width="64" height="8" fill="#F28B36" />

      {/* Ears */}
      <rect x="20" y="52" width="12" height="24" fill="#F28B36" />
      <rect x="128" y="52" width="12" height="24" fill="#F28B36" />

      {/* Face */}
      <rect x="48" y="52" width="64" height="40" fill="#1B1008" />
      <rect x="56" y="60" width="8" height="8" fill="#FFF1D9" />
      <rect x="96" y="60" width="8" height="8" fill="#FFF1D9" />

      {/* Happy mouth */}
      <rect x="64" y="76" width="8" height="8" fill="#FFF1D9" />
      <rect x="72" y="84" width="16" height="8" fill="#FFF1D9" />
      <rect x="88" y="76" width="8" height="8" fill="#FFF1D9" />

      {/* Cheeks */}
      <rect x="40" y="76" width="8" height="8" fill="#FF9D4D" />
      <rect x="112" y="76" width="8" height="8" fill="#FF9D4D" />

      {/* Feet */}
      <rect x="48" y="124" width="16" height="8" fill="#F28B36" />
      <rect x="96" y="124" width="16" height="8" fill="#F28B36" />

      {/* Pixel sparkle */}
      <rect x="132" y="28" width="8" height="8" fill="#FF9D4D" />
      <rect x="124" y="36" width="24" height="8" fill="#FF9D4D" />
      <rect x="132" y="44" width="8" height="8" fill="#FF9D4D" />

      {/* Tiny pixel */}
      <rect x="16" y="100" width="8" height="8" fill="#F28B36" />
      <rect x="24" y="108" width="8" height="8" fill="#F28B36" />
    </svg>
  );
}