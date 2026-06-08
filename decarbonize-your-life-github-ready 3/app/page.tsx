const learningCards = [
  "Climate Science Foundations",
  "Carbon Footprint Analysis",
  "Air Quality & Environmental Justice",
  "Ethics and Carbon Inequality",
  "Food Systems and Consumption",
  "Renewable Energy Technologies",
  "Climate Policy and Economics",
  "Environmental Anthropology",
  "Personal and Community Action"
];

const journey = [
  "Climate systems and warming mechanisms",
  "Carbon footprint lab",
  "Air, health, and environmental justice",
  "Delhi and Los Angeles case studies",
  "Ethics: Peter Singer and Naomi Klein",
  "Per-capita emissions lab",
  "Renewable energy labs: solar, wind, hydro",
  "Food systems and waste audit",
  "Environmental archaeology",
  "Indigenous knowledge and green energy",
  "Policy and advocacy",
  "Final Decarbonization Strategy"
];

const labs = [
  "Personal carbon audit",
  "Air quality monitoring",
  "Energy-use modeling",
  "Solar/wind/hydro lab",
  "Waste audit",
  "Food systems analysis",
  "Net-zero home design",
  "Community decarbonization planning"
];

const speakers = [
  "Climate scientist",
  "Environmental anthropologist",
  "Physician/public health expert",
  "Economist",
  "Policy advocate",
  "Sustainability practitioner"
];

const projectRequirements = [
  "No written paper required",
  "Visual presentation required",
  "Speaking component",
  "Q&A defense",
  "Conditional and ethical use of AI",
  "Must be realistic, evidence-based, and locally grounded"
];

const assessment = [
  "Participation",
  "Lab engagement",
  "Reflection",
  "Collaboration",
  "Applied problem-solving",
  "Public presentation"
];

function SectionHeading({
  eyebrow,
  title,
  children
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-4xl leading-tight text-ink md:text-5xl">{title}</h2>
      {children ? <div className="mt-4 text-lg leading-8 text-ink/75">{children}</div> : null}
    </div>
  );
}

function Card({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-lg border border-forest/10 bg-white/90 p-6 shadow-sm shadow-forest/5 ${className}`}>
      {children}
    </div>
  );
}

function PlaceholderImage({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`climate-image relative overflow-hidden rounded-lg text-white shadow-soft ${className}`}>
      <div className="field-pattern absolute inset-0 opacity-70" />
      <div className="relative flex h-full min-h-[inherit] flex-col justify-between p-6 md:p-8">
        <span className="w-fit rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur">
          {label}
        </span>
        <div className="max-w-sm">
          <div className="mb-4 h-1 w-24 rounded-full bg-ochre" />
          <p className="text-2xl font-semibold leading-8">
            Local evidence, field observation, and student-designed action.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="sticky top-0 z-40 border-b border-forest/10 bg-paper/92 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#home" className="font-serif text-xl text-forest">
            Decarbonize Your Life
          </a>
          <div className="hidden gap-6 text-sm font-semibold text-ink/75 md:flex">
            {["Home", "Course Journey", "Labs", "Final Project", "Instructor"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
                className="transition hover:text-forest"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <section id="home" className="overflow-hidden px-5 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-moss/40 bg-white px-4 py-2 text-sm font-bold uppercase tracking-[0.16em] text-forest shadow-sm">
              High School Senior Course
            </p>
            <h1 className="max-w-3xl font-serif text-6xl leading-none text-ink md:text-7xl">
              Decarbonize Your Life
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-9 text-ink/78">
              Climate science, ethics, technology, economics, and action for a livable future.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="rounded-md bg-forest px-6 py-3 text-center font-bold text-white shadow-sm transition hover:bg-ink focus:outline-none focus:ring-4 focus:ring-moss/35"
                href="#course-mission"
              >
                Explore the Course
              </a>
              <a
                className="rounded-md border border-forest/25 bg-white px-6 py-3 text-center font-bold text-forest transition hover:border-forest hover:bg-moss/10 focus:outline-none focus:ring-4 focus:ring-moss/35"
                href="#final-project"
              >
                View Final Project
              </a>
            </div>
          </div>
          <PlaceholderImage label="Climate imagery placeholder" className="min-h-[360px] md:min-h-[520px]" />
        </div>
      </section>

      <section id="course-mission" className="px-5 py-16">
        <div className="mx-auto max-w-5xl rounded-lg bg-forest p-8 text-white shadow-soft md:p-12">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-ochre">Course Mission</p>
          <blockquote className="mt-5 font-serif text-3xl leading-tight md:text-5xl">
            “To offer students an intellectual, ethical, and practical grounding in how to reduce their carbon
            emissions and contribute to global sustainability goals.”
          </blockquote>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/82">
            The course aligns with climate literacy principles: understanding climate systems, human impacts,
            mitigation, adaptation, justice, and informed action. Following NOAA climate literacy framing, students
            learn that climate literacy means understanding one’s influence on climate and climate’s influence on
            society.
          </p>
        </div>
      </section>

      <section className="px-5 py-16">
        <SectionHeading eyebrow="What Students Learn" title="A Liberal Arts Toolkit For Climate Action">
          Students connect scientific mechanisms with moral reasoning, local choices, and public consequences.
        </SectionHeading>
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {learningCards.map((card) => (
            <Card key={card}>
              <div className="mb-5 h-2 w-16 rounded-full bg-ochre" />
              <h3 className="text-xl font-bold leading-7 text-forest">{card}</h3>
            </Card>
          ))}
        </div>
      </section>

      <section id="course-journey" className="px-5 py-16">
        <SectionHeading eyebrow="Course Journey" title="From Climate Systems To Local Strategy" />
        <div className="mx-auto max-w-5xl">
          {journey.map((item, index) => (
            <div key={item} className="grid grid-cols-[3rem_1fr] gap-4">
              <div className="flex flex-col items-center">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ochre font-bold text-ink">
                  {index + 1}
                </span>
                {index < journey.length - 1 ? <span className="h-full w-px bg-forest/18" /> : null}
              </div>
              <Card className="mb-4">
                <p className="text-lg font-semibold text-ink">{item}</p>
              </Card>
            </div>
          ))}
        </div>
      </section>

      <section id="labs" className="bg-white px-5 py-16">
        <SectionHeading eyebrow="Labs and Activities" title="Hands-On, Evidence-Based Learning">
          Students work with local data, everyday systems, design constraints, and community-facing choices.
        </SectionHeading>
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {labs.map((lab) => (
            <Card key={lab} className="bg-paper">
              <p className="font-bold leading-7 text-forest">{lab}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="px-5 py-16">
        <SectionHeading eyebrow="Guest Speakers" title="Expert Voices Across Disciplines" />
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {speakers.map((speaker) => (
            <Card key={speaker}>
              <p className="text-lg font-bold text-ink">{speaker}</p>
              <p className="mt-3 text-sm leading-6 text-ink/65">
                A practitioner perspective that helps students test ideas against real evidence and real communities.
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section id="final-project" className="px-5 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <PlaceholderImage label="Final presentation placeholder" className="min-h-[340px]" />
          <Card className="p-8 md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">Final Mini-Project</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight text-ink">Final Decarbonization Strategy</h2>
            <p className="mt-5 text-lg leading-8 text-ink/75">
              Students design a personal or community-based decarbonization strategy for their hometown, integrating
              scientific understanding, technology choices, economic reasoning, and social and ethical considerations.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {projectRequirements.map((item) => (
                <p key={item} className="rounded-md bg-moss/12 px-4 py-3 font-semibold leading-6 text-forest">
                  {item}
                </p>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="bg-forest px-5 py-16 text-white">
        <SectionHeading eyebrow="Assessment Philosophy" title="Serious Work, Human Measures">
          Evaluation emphasizes growth, practice, collaboration, and public communication.
        </SectionHeading>
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
          {assessment.map((item) => (
            <span key={item} className="rounded-full bg-white/14 px-5 py-3 font-bold text-white">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section id="instructor" className="px-5 py-16">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[0.72fr_1.28fr]">
          <PlaceholderImage label="Instructor image placeholder" className="min-h-64" />
          <Card className="p-8">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">About the Instructor</p>
            <h2 className="mt-3 font-serif text-4xl text-ink">Marilyn Lord</h2>
            <p className="mt-5 text-lg leading-8 text-ink/75">
              Marilyn Lord is a senior educator, curriculum designer, and longtime Kimball Union Academy teacher with
              expertise in anthropology, climate education, experiential learning, and game-based curriculum design.
            </p>
          </Card>
        </div>
      </section>
    </main>
  );
}
