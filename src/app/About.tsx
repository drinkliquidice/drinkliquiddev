export default function About() {
  const passions = [
    "Literature",
    "Gaming",
    "City exploration",
    "Urban design",
    "Transit",
  ];

  return (
    <section className="about-page mx-auto min-h-[calc(100vh-230px)] max-w-[1360px] px-5 py-14 md:px-10 md:py-20">
      <div className="grid gap-14 md:grid-cols-[0.9fr_2fr] md:gap-20">
        <div className="about-profile-column flex flex-col items-center">
          <p className="about-label mb-8 flex w-full max-w-md items-center justify-start gap-3 text-left text-xs uppercase tracking-[0.16em] text-white/55">
            <span className="rounded bg-[#007a33] px-2 py-1 font-semibold text-white">
              Line 2
            </span>
            About me
          </p>
          <div className="about-profile aspect-[4/5] w-full max-w-md border border-[#007a33] bg-[#111414] p-6 text-white">
            <div className="flex h-full flex-col justify-between border border-[#007a33]/60 p-5">
              <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.14em]">
                <span>Passenger profile</span>
                <span className="text-white/35">01</span>
              </div>
              <div className="flex aspect-square items-center justify-center border border-dashed border-white/25 bg-white/[0.025]">
                <div className="text-center">
                  <span className="mx-auto block h-14 w-14 rounded-full border border-white/25 bg-white/5" />
                  <span className="mt-4 block text-[0.65rem] uppercase tracking-[0.14em] text-white/35">
                    Portrait coming soon
                  </span>
                </div>
              </div>
              <span className="text-sm">Engineering student · Developer</span>
            </div>
          </div>
        </div>
        <div>
          <div className="grid gap-10 text-lg leading-relaxed text-white/70 sm:grid-cols-2 md:text-xl">
            <div>
              <h2 className="mb-5 font-display text-3xl tracking-[-0.03em] text-[#ffcc33]">
                Education
              </h2>
              <p>
                I&apos;m a Computer Engineering student at the University of Waterloo, hoping to
                specialize in quantum computing and pursue a minor in Combinatorics and
                Optimization.
              </p>
            </div>
            <div>
              <h2 className="mb-5 font-display text-3xl tracking-[-0.03em] text-[#da291c]">
                Experience
              </h2>
              <p>
                I have experience in web design, 3D mapping algorithms, and physical AI. I hope to
                explore more software spaces and pursue research in quantum computing.
              </p>
            </div>
          </div>
          <section className="about-passions mt-10">
            <h2 className="font-display text-3xl tracking-[-0.03em] text-[#007a33]">Interests</h2>
            <p className="mt-2 max-w-3xl text-lg leading-relaxed text-white/65">
              Outside of technology, I&apos;m drawn to stories, games, and the way cities shape
              everyday life. I like exploring neighbourhoods, noticing the systems that move people,
              and thinking about how urban spaces could feel more human.
            </p>
            <div className="passion-route mt-10 grid gap-7 sm:grid-cols-5">
              {passions.map((passion) => (
                <div className="passion-stop" key={passion}>
                  <span />
                  <p>{passion}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
