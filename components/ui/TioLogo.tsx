export const TIO_NAME = "Tio Dwi Satrio";

export function TioLogo({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 576 576"
      width="32"
      height="32"
      className={className}
    >
      <circle data-logo-part="disc" cx="288" cy="288" r="251" fill="#132160" />
      <circle
        data-logo-part="ring"
        cx="288"
        cy="288"
        r="269"
        pathLength="1"
        transform="rotate(-90 288 288)"
        fill="none"
        stroke="white"
        strokeWidth="38"
        strokeLinecap="round"
      />
      <rect
        data-logo-part="stem"
        x="256"
        y="167"
        width="65"
        height="301"
        rx="32.5"
        fill="white"
      />
      <rect
        data-logo-part="bar"
        x="138"
        y="167"
        width="301"
        height="60"
        rx="30"
        fill="white"
      />
    </svg>
  );
}
