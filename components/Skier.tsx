/** The small skier of the loader and the forecast. Drawn from the point under the boots, about 40 units tall. */
export function Skier() {
  return (
    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path strokeWidth="2" d="M-17 -1 H13 Q17 -1.2 19 -5" />
      <path strokeWidth="1.4" d="M13 -19 L-13 -9" />
      <path strokeWidth="4.6" d="M-1 -4 L6 -12 L-4 -18" />
      <path stroke="#ffcb1f" strokeWidth="7.5" d="M-3 -20 L4 -27" />
      <path stroke="#ffcb1f" strokeWidth="3.4" d="M4 -26 L8 -20 L13 -19" />
      <circle cx="8.5" cy="-33.5" r="4.4" fill="currentColor" stroke="none" />
    </g>
  );
}
