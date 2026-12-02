
export default function MaventicaLogo({ className = "" }) {
  return (
    <span
      className={`inline-flex flex-col items-center select-none shrink-0 ${className}`}
      aria-label="Maventica Solutions"
    >
      <svg
        viewBox="0 0 192 66"
        className="h-9 sm:h-11 w-auto block overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="maventicaArcGrad"
            x1="34"
            y1="14"
            x2="162"
            y2="14"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#E67312" />
            <stop offset="55%" stopColor="#F29938" />
            <stop offset="100%" stopColor="#F6C88A" />
          </linearGradient>
        </defs>

        {/* Top curved arc */}
        <path
          d="M34 15.5C72 2.5 124 2.5 162 14.5C124 5.5 72 5.5 34 15.5Z"
          fill="url(#maventicaArcGrad)"
        />

        {/* Capital M with orange center triangle */}
        <path
          d="M14 47V17.5C14 16.4 15.3 15.9 16.1 16.6L28.5 28L40.9 16.6C41.7 15.9 43 16.4 43 17.5V47H37.4V25.6L29.6 32.8C29 33.4 28 33.4 27.4 32.8L19.6 25.6V47H14Z"
          fill="#0A1942"
        />
        <polygon points="28.5,35.5 23.2,47 33.8,47" fill="#EC7A16" />

        {/* Wordmark text: aventica */}
        <text
          x="47"
          y="46.5"
          fill="#0A1942"
          fontFamily="Inter, Poppins, system-ui, -apple-system, sans-serif"
          fontSize="30"
          fontWeight="700"
          letterSpacing="-0.5"
        >
          aventica
        </text>
        {/* Orange dot over 'i' */}
        <circle cx="145.2" cy="23.2" r="2.5" fill="#EC7A16" />

        {/* Bottom line: — SOLUTIONS — with wider clearance */}
        <line
          x1="14"
          y1="57.5"
          x2="54"
          y2="57.5"
          stroke="#94A3B8"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <text
          x="96"
          y="60.5"
          textAnchor="middle"
          fill="#64748B"
          fontFamily="Inter, Poppins, system-ui, -apple-system, sans-serif"
          fontSize="8.5"
          fontWeight="500"
          letterSpacing="3"
        >
          SOLUTIONS
        </text>
        <line
          x1="138"
          y1="57.5"
          x2="178"
          y2="57.5"
          stroke="#94A3B8"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}