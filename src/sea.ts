/** A moving wireframe wake in front of the masthead illustration. */
export function initSea(scene: HTMLElement) {
  const canvas = scene.querySelector("canvas");
  const button = scene.querySelector("button");
  const ship = scene.querySelector<HTMLElement>(".ship-scene");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx || !button || !ship) return;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  let active = false, paused = media.matches, frame = 0;
  let width = 0, height = 0, time = 0, last = 0;
  let target = 0, drift = 0;

  function surface(u: number, layer: number, t: number) {
    const rise = Math.sin(9*u + 1.5*layer - t)*.083 + Math.sin(18*u - 2*layer + t*.66)*.045;
    return height*(.70 - .22*u + layer*.24 + rise);
  }

  const paint = () => {
    ctx.clearRect(0,0,width,height);
    const t = time * .00058;
    const stroke = ctx.createLinearGradient(0,0,width,0);
    stroke.addColorStop(0,"#21bfbe70");
    stroke.addColorStop(.32,"#26c2bd22");
    stroke.addColorStop(.46,"#1ec8bc69");
    stroke.addColorStop(.64,"#affffed0");
    stroke.addColorStop(1,"#21c5cbb5");
    ctx.strokeStyle = stroke;
    const lines = width < 800 ? 15 : 24;
    for (let i = 0; i <= lines; i++) {
      const depth = i/lines;
      ctx.beginPath();
      ctx.lineWidth = i % 6 === 0 ? 1.2 : .65;
      ctx.globalAlpha = .68 - depth*.42;
      for (let j = 0; j <= 116; j++) {
        const u = j/116;
        const y = surface(u, depth, t);
        ctx.lineTo(width*u,y);
      }
      ctx.stroke();
    }
    // Points travel along the same curves, brightest at the bow.
    for (let i=0; i<95; i++) {
      const u=(i*.618 + t*(.028+(i%5)*.007))%1;
      const y=surface(u,(i%7)/7,t);
      const glow=(1+Math.sin(t*3+i))*.5;
      ctx.globalAlpha=glow*.8;
      ctx.fillStyle = u > .6 ? "#fff" : "#019b9a";
      const r = (i%4 === 0 ? 2 : 1) * (1+glow);
      ctx.fillRect(u*width,y,r,r);
    }
    ctx.globalAlpha=1;
    ship.style.transform = 'translate3d('+drift+'px,'+(Math.sin(t*1.6)*4)+'px,0)';
  };
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio,2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width*ratio;
    canvas.height = height*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    paint();
  };
  const tick = (now:number) => {
    if (now-last >= 32) {
      time += Math.min(60,now-last);
      drift += (target-drift)*.08;
      last = now;
      paint();
    }
    frame = requestAnimationFrame(tick);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    scene.classList.toggle("paused",paused);
    button.setAttribute("aria-label",paused ? "Play animation" : "Pause animation");
    if (active && !document.hidden && !paused) frame=requestAnimationFrame(tick);
  };
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {active=entry.isIntersecting; sync();}).observe(scene);
  scene.parentElement?.addEventListener("pointermove", event => {
    if (!paused && event.pointerType === "mouse") target=(event.clientX/window.innerWidth-.5)*17;
  });
  scene.parentElement?.addEventListener("pointerleave", () => {target=0;});
  document.addEventListener("visibilitychange",sync);
  media.addEventListener("change", () => { paused=media.matches; sync(); });
  button.addEventListener("click", () => {paused=!paused; sync();});
  button.hidden=false;
  sync();
}
