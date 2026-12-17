/** The ski standing in for an "i". Drawn after a GPT-generated image. */
const ski = (
  <svg className="logo-ski" viewBox="0 0 165 500">
    <path
      transform="matrix(-1 0 0 1 165 0)"
      d="M58 0c54 0 97 45 107 112-13-15-29-28-47-28-16 0-26 13-26 32 0 64 67 144 67 259v70a54.5 54.5 0 0 1-109 0v-70C50 235 0 125 0 56 0 25 25 0 58 0Z"
    />
  </svg>
);

/** The wordmark, with a ski for each "i". */
export function Logo() {
  return (
    <>
      <span className="sr-only">Love Ski Gudauri</span>
      <span aria-hidden>
        Love Sk{ski} Gudaur{ski}
      </span>
    </>
  );
}
