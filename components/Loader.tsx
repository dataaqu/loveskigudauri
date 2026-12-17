import { InlineScript } from "./InlineScript";
import { Logo } from "./Logo";
import { Skier } from "./Skier";

/**
 * The logo, with a small skier riding the line under it. CSS does the moving, so it stays
 * smooth while the page loads; the inline script only decides when to leave. Without
 * JavaScript, or with reduced motion, it is never shown.
 */

const RUN_MS = 1500;
const MAX_MS = 5000;
const OUT_MS = 350;

const W = 300;
/** The slope: a shoulder, a dip, a small rise and a run-out. */
const height = (x: number) => 20 + 46 * (x / W) - 11 * Math.sin((x / W) * Math.PI * 3);

const round = (n: number) => Math.round(n * 100) / 100;
const line = Array.from({ length: 61 }, (_, i) => `${i * 5},${round(height(i * 5))}`).join(" ");

// Skier and trail are sampled from the same curve, so they cannot drift apart.
const STEPS = 30;
const samples = Array.from({ length: STEPS + 1 }, (_, i) => {
  const t = i / STEPS;
  const x = W * (0.35 * t + 0.65 * t * t * (3 - 2 * t)); // eases in and out, never quite stops
  const slope = (height(x + 1) - height(x - 1)) / 2;
  return { at: round(t * 100), x: round(x), y: round(height(x)), angle: round((Math.atan(slope) * 180) / Math.PI) };
});
const css = `
@keyframes ld-ski{${samples.map((s) => `${s.at}%{transform:translate(${s.x}px,${s.y}px) rotate(${s.angle}deg)}`).join("")}}
@keyframes ld-trail{${samples.map((s) => `${s.at}%{clip-path:inset(0 ${round(W - s.x)}px 0 0)}`).join("")}}
.loader{--run:${RUN_MS}ms}
`;

const boot = `
(function(){
  var h=document.documentElement,t=performance.now(),gone=false;
  if(location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  h.dataset.loader="on";
  function out(){
    if(gone)return;gone=true;
    h.dataset.loader="out";
    setTimeout(function(){delete h.dataset.loader},${OUT_MS});
  }
  addEventListener("load",function(){
    var ran=performance.now()-t;
    setTimeout(out,Math.ceil(ran/${RUN_MS})*${RUN_MS}-ran);
  });
  setTimeout(out,${MAX_MS});
})()`;

export function Loader() {
  return (
    <>
      <InlineScript code={boot} />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="loader" aria-hidden>
        <div className="loader-mark">
          <p className="wordmark">
            <Logo />
          </p>
          <div className="loader-slope">
            <svg width={W} height="84" viewBox={`0 0 ${W} 84`}>
              <polyline points={line} />
            </svg>
            <svg className="loader-trail" width={W} height="84" viewBox={`0 0 ${W} 84`}>
              <polyline points={line} />
            </svg>
            <svg className="loader-skier" width="44" height="44" viewBox="-22 -40 44 44">
              <Skier />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
