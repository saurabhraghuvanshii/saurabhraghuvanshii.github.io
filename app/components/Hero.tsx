export default function Hero() {
  return (
    <div className="hero">
      <h1>
        <span>Saurabh</span>
        <span className="o">Raghuvanshi</span>
      </h1>
      <p className="lede">
        I&apos;m an engineer and a part-time dreamer footballer. I&apos;ve been coding for 2 years and started with
        open source contributions. I can spend a whole day listening to songs and not remember a single lyric. I like
        observing people and the psychology behind them. I learn everything by myself.
      </p>
      <figure className="verse">
        <blockquote>
          Arjuna had Krishna to answer his doubts. I have to go and find my answers myself.
        </blockquote>
        <figcaption>
          <span lang="sa">उद्धरेदात्मनात्मानं</span>
          <span className="mono">
            Lift yourself by yourself. <cite>Gita 6.5</cite>{" "}
            <a href="/posters/kurukshetra-ink.png" target="_blank" rel="noopener">
              Poster ↗
            </a>
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
