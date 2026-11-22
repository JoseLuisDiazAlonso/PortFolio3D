const Background = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
  >
    {/* Halos difuminados (mockup: cian arriba-izq, violeta derecha, magenta abajo) */}
    <div className="absolute -left-40 -top-40 size-[36rem] rounded-full bg-neon-cyan/20 blur-3xl" />
    <div className="absolute -right-48 top-1/4 size-[40rem] rounded-full bg-neon-violet/25 blur-3xl" />
    <div className="absolute -bottom-56 left-1/3 size-[32rem] rounded-full bg-fuchsia-600/15 blur-3xl" />

    {/* Rejilla sutil, desvanecida hacia los bordes */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
  </div>
);

export default Background;