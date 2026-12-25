function App() {

  return (
    <main className="min-h-screen bg-background">

      {/* Header */}

      <header
        className="
                    portfolio-container
                    flex items-center justify-between
                    py-7
                "
      >

        <div
          className="
                        flex items-center gap-3
                        font-heading text-3xl
                        font-bold tracking-tight
                        text-heading
                    "
        >

          <span className="text-primary-light">
            K
          </span>

          Keshav.

        </div>

        <a
          href="/documents/Keshav-Resume.pdf"
          download
          className="
                        rounded-pill border border-white/60
                        px-5 py-3
                        text-sm font-medium text-heading
                        transition-colors duration-300
                        hover:bg-heading hover:text-background
                    "
        >
          Download CV ↓
        </a>

      </header>


      {/* Hero Preview */}

      <section
        className="
                    portfolio-container portfolio-grid
                    min-h-[70vh] items-center
                    py-16
                "
      >

        {/* Left content */}

        <div
          className="
                        col-span-4
                        md:col-span-8
                        lg:col-span-7
                        animate-fade-up
                    "
        >

          <div
            className="
                            technical-label
                            mb-8 flex items-center gap-4
                            text-heading
                        "
          >

            <span
              className="
                                size-2.5 rounded-full
                                bg-secondary animate-status
                            "
            />

            Available for work

          </div>


          <h1 className="hero-heading">

            I build interfaces

            <br />

            that{" "}

            <span className="display-text">
              feel alive.
            </span>

          </h1>


          <p className="body-text mt-8 max-w-xl">

            I'm Keshav, a frontend engineer based in
            New Delhi. I build web apps with Angular,
            React and TypeScript.

          </p>


          <div className="mt-10 flex flex-wrap items-center gap-8">

            <a
              href="#projects"
              className="
                                inline-flex items-center gap-3
                                rounded-pill bg-primary
                                px-7 py-4
                                font-semibold text-white
                                transition-all duration-300
                                hover:-translate-y-1
                                hover:bg-primary-dark
                                hover:shadow-glow
                            "
            >
              Explore my work ↘
            </a>

            <a
              href="https://www.linkedin.com/in/keshavkoli22/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                                font-semibold text-heading
                                transition-colors
                                hover:text-primary-light
                            "
            >
              LinkedIn ↗
            </a>

          </div>

        </div>


        {/* Temporary graphic */}

        <div
          className="
                        relative col-span-4
                        flex min-h-80 items-center justify-center
                        md:col-span-8
                        lg:col-span-5
                    "
        >

          <div
            className="
                            absolute size-60
                            rounded-full bg-primary/25
                            blur-[100px]
                        "
          />

          <div
            className="
                            relative flex size-52
                            animate-floating
                            items-center justify-center
                            rounded-project
                            border border-primary-light/40
                            bg-primary/10
                            shadow-glow
                            backdrop-blur-xl
                            md:size-72
                        "
          >

            <span
              className="
                                font-mono text-6xl
                                font-bold text-primary-light
                            "
            >
              &lt;/&gt;
            </span>

          </div>

        </div>

      </section>


      {/* Overview cards */}

      <section className="portfolio-container portfolio-grid pb-20">

        <article
          className="
                        surface-card col-span-4 p-7
                        hover:-translate-y-1
                    "
        >

          <h2 className="text-lg font-semibold">
            Experience
          </h2>

          <p
            className="
                            mt-5 font-heading
                            text-6xl font-bold
                            tracking-tight text-heading
                        "
          >
            1.5+
          </p>

          <p className="mt-2 text-muted">
            Years at Opkey
          </p>

        </article>


        <article
          className="
                        surface-card col-span-4 p-7
                        hover:-translate-y-1
                    "
        >

          <h2 className="text-lg font-semibold">
            Location
          </h2>

          <p
            className="
                            mt-7 font-heading text-4xl
                            font-bold text-heading
                        "
          >
            New Delhi
          </p>

          <p className="mt-3 text-muted">
            India
          </p>

        </article>


        <article
          className="
                        surface-card col-span-4 p-7
                        hover:-translate-y-1
                        md:col-span-8 lg:col-span-4
                    "
        >

          <h2 className="text-lg font-semibold">
            My toolkit
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">

            {[
              "Angular",
              "React",
              "TypeScript",
              "Tailwind",
              "Node.js"
            ].map((skill) => (

              <span
                key={skill}
                className="
                                    rounded-pill border border-border
                                    px-4 py-2 text-sm text-muted
                                    transition-colors
                                    hover:border-primary-light
                                    hover:text-primary-light
                                "
              >
                {skill}
              </span>

            ))}

          </div>

        </article>

      </section>


      {/* Projects preview */}

      <section
        id="projects"
        className="portfolio-container pb-20"
      >

        <h2 className="section-heading">

          Selected work

          <span className="text-secondary">
            *
          </span>

        </h2>

      </section>

    </main>
  );
}

export default App;