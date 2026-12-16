import { useEffect, useState } from 'react'
import './App.css'

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'call-for-paper', label: 'Call for Paper' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'speakers', label: 'Speaker Bio' },
  { id: 'organizers', label: 'Organizers' },
]

const SCHEDULE = [
  { time: '09:00–09:15', title: 'Welcome, Introductions, and Workshop Goals' },
  { time: '09:15–09:45', title: 'Invited Talk 1', kind: 'invited' },
  { time: '09:45–10:15', title: 'Breakout session 1' },
  { time: '10:15–10:30', title: 'Refreshment Break' },
  { time: '10:30–11:30', title: 'Paper Presentations' },
  { time: '11:30–12:00', title: 'Breakout session 2' },
  { time: '12:00–13:00', title: 'Lunch' },
  { time: '13:00–13:30', title: 'Invited Talk 2', kind: 'invited' },
  { time: '13:30–14:30', title: 'Poster Session' },
  { time: '14:30–15:00', title: 'Breakout session 3' },
  { time: '15:00–15:15', title: 'Refreshment Break' },
  { time: '15:15–15:45', title: 'Invited Talk 3', kind: 'invited' },
  { time: '15:45–16:45', title: 'Community Board and Group Discussion' },
  { time: '16:45–17:00', title: 'Closing Remarks' },
]

const SPEAKERS = [
  {
    name: 'Hae Won Park',
    role: 'Massachusetts Institute of Technology',
    bio: 'Dr. Hae Won Park is a Principal Research Scientist in the Personal Robots Group at the MIT Media Lab and a Principal Investigator of' +
    ' the Social Robot Companions for Aging Program. Her research focuses on developing socially interactive robots and AI systems that personalize' + 
    ' to individuals\' unique needs and goals through long-term interactions. She received her Ph.D. from Georgia Tech, where she also co-founded ' + 
    'Zyrobotics, a spin-off company translating her doctoral research into assistive technologies.',
  },
  {
    name: 'TBD',
    role: 'TBD',
    bio: 'TBD',
  },
  {
    name: 'TBD',
    role: 'TBD',
    bio: 'TBD',
  },
]

const ORGANIZERS = [
  {
    name: 'Zhonghao Shi',
    role: 'Postdoctoral Fellow · Harvard University',
    bio: 'Zhonghao earned his PhD in Computer Science from the University of Southern California and is currently a postdoctoral fellow at Harvard University. He was the lead organizer of the 2025 AAAI Spring Symposium on Child-AI Interaction in the Era of Foundation Models.',
  },
  {
    name: 'Xiajie Zhang',
    role: 'PhD Candidate · MIT',
    bio: 'Xiajie is a final-year PhD candidate at MIT studying longitudinal child–robot interaction, working on designing socially situated robots to support children’s autonomy and self-regulated learning over time. He co-organized the “Jibo Community Social Robot Research Platform @Scale” tutorial at ACM HRI 2024.',
  },
  {
    name: 'Kaleen Shrestha',
    role: 'PhD Candidate · USC',
    bio: 'Kaleen is a fourth-year PhD candidate at USC, studying child-robot and computer interaction, focusing on communication dynamics between children and others through multimodal cues.',
  },
  {
    name: "A'di Dust",
    role: 'PhD Candidate · USC',
    bio: "A'di is a fourth-year PhD candidate at USC. Their work focuses on analyzing the relationship between mothers and their children using signal processing.",
  },
  {
    name: 'Leigh Levinson',
    role: 'Postdoctoral Researcher · University of Illinois Urbana-Champaign',
    bio: 'Leigh is a postdoctoral researcher at the School of Information Science at the University of Illinois Urbana-Champaign. She is a techno-sociologist and interdisciplinary researcher with training in cognitive science, design, psychology, data science, informatics, and information systems. She researches the cultural history of social robots and AI with a focus on developing safer, sociable systems for youth.',
  },
  {
    name: 'Siddhant Bikram Shah',
    role: 'PhD Student · Northeastern University',
    bio: 'Siddhant is a third-year PhD student at NEU, investigating communication dynamics in non- and minimally-speaking children diagnosed with complex neurodevelopmental disorders.',
  },
  {
    name: 'Safinah Ali',
    role: 'Assistant Professor · New York University',
    bio: 'Safinah is an Assistant Professor at New York University. Her work focuses on designing inclusive co-creative child-AI interactions, and making AI literacy and public advocacy accessible to all youth. Her previous work in HRI has focused on developing low-cost robotic toolkits for creative learning, and using social robots as a creativity fostering medium for young children.',
  },
  {
    name: 'Vicky Charisi',
    role: 'Research Scientist · MIT',
    bio: 'Vicky is a Research Scientist at MIT, based at the Singapore-MIT Alliance for Research and Technology and a Research Affiliate at Harvard, Berkman Klein Centre working on Human-AI Interaction. She is interested in designing and evaluating digital technology that aligns with human values and positively transforms our society. In the past, she has co-organized four HRI workshops (HRI 2016, 2017, 2019, 2026) focusing on a variety of topics on child-robot interaction.',
  },
  {
    name: 'Micol Spitale',
    role: 'Assistant Professor · Politecnico di Milano',
    bio: 'Micol is an Assistant Professor (tenure-track) at the Department of Electronics, Information and Bioengineering at the Politecnico di Milano. She focuses on Social Signal Processing, Human-Robot Interaction, and Affective Computing, developing robots that are socio-emotionally adaptive in different contexts, aiming for a positive impact on society.',
  },
  {
    name: 'Maja Matarić',
    role: 'Distinguished Professor · University of Southern California',
    bio: 'Maja is a Distinguished Professor of Computer Science with appointments in Neuroscience and Pediatrics at the University of Southern California. Her research develops personalized support for a wide range of users and needs, including autism, stroke, dementia, anxiety, among others.',
  },
]

function App() {
  const [active, setActive] = useState('home')
  const [navOpen, setNavOpen] = useState(false)

  useEffect(() => {
    const observers = []
    const options = { rootMargin: '-40% 0px -50% 0px', threshold: 0 }

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) setActive(id)
      }, options)
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const scrollTo = (id) => {
    setNavOpen(false)
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="page">
      <header className="site-header">
        <div className="site-header__inner">
          <button
            type="button"
            className="brand"
            onClick={() => scrollTo('home')}
          >
            <span className="brand__name">Growing Up With Robots</span>
            <span className="brand__meta">Workshop at ACM/IEEE HRI 2027</span>
          </button>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={navOpen}
            aria-controls="site-nav"
            onClick={() => setNavOpen((open) => !open)}
          >
            <span className="sr-only">Menu</span>
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>

          <nav
            id="site-nav"
            className={`site-nav${navOpen ? ' is-open' : ''}`}
            aria-label="Page sections"
          >
            {SECTIONS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className={active === id ? 'is-active' : undefined}
                onClick={() => scrollTo(id)}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="hero__backdrop" aria-hidden="true">
            <img
              className="hero__image"
              src="/growing_up_with_robots_2.png"
              alt=""
            />
            <div className="hero__veil" />
          </div>

          <div className="hero__content">
            <p className="hero__brand">Growing Up With Robots</p>
            <h1>Bridging Disciplines for Responsible Child-Robot Interaction in the Age of Generative AI</h1>
            <div className="hero__lede">
              <p>
                As children increasingly grow up alongside AI and robots, how can
                we ensure that these technologies empower, rather than
                undermine, their development and learning? The emergence of
                generative AI-powered social robots presents unprecedented
                opportunities for personalized child–robot interaction (CRI),
                while introducing new challenges in theoretical foundations,
                interaction design, and evaluation.
              </p>
              <p>
                This workshop aims to critically examine these challenges and
                explore how we can design, develop, and validate robots that
                support children’s long-term development and learning in
                real-world contexts. We organize a full-day workshop with invited 
                speakers from diverse disciplines, and interactive breakout sessions 
                to discuss open research questions and exchange perspectives. We also invite
                submissions for work-in-progress and full papers to give presentations/posters
                on the day of the workshop. Although submission is not required to attend the workshop,
                we encourage you to submit your work and join us for the discussion.
              </p>
            </div>
            <div className="hero__actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => scrollTo('call-for-paper')}
              >
                Submit a paper
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => scrollTo('schedule')}
              >
                View schedule
              </button>
            </div>
          </div>
        </section>

        <section id="call-for-paper" className="section section--pad">
          <div className="section__intro">
            <h2>Call for Paper</h2>
            <p>
              We invite recent work-in-progress and full papers on robots and
              AI in childhood contexts. This submission is non-archival.
              We are particularly interested in papers that
              address the following topics:
            </p>
          </div>

          <div className="cfp">
            <div className="cfp__block">
              <h3>Topics of interest</h3>
              <ul>
                <li>Empirical studies of child–robot interaction and long-term interaction</li>
                <li>Theory or methods for designing and evaluating child–robot interaction</li>
                <li>Ethics, privacy, and safety for young users with robots</li>
                <li>Design methods for developing socially situated robots for children, including</li>
                <li>Evaluation of child–robot interaction, such as datasets</li>
              </ul>
            </div>

            <div className="cfp__block">
              <h3>Submission details</h3>
              <dl className="meta-list">
                <div>
                  <dt>Format</dt>
                  <dd>
                    <ul className="meta-list__sub">
                      <li>Work-in-progress (4-6 pages, excluding references, anonymized)</li>
                      <li>Full paper (under 8 pages, excluding references, anonymized)</li>
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>Deadline</dt>
                  <dd>TBD</dd>
                </div>
                <div>
                  <dt>Notification</dt>
                  <dd>TBD</dd>
                </div>
                {/* <div>
                  <dt>Contact</dt>
                  <dd>
                    <a href="mailto:workshop@growingupwithrobots.com">
                      workshop@growingupwithrobots.com
                    </a>
                  </dd>
                </div> */}
              </dl>
              <a
                className="btn btn--primary"
                href="placeholder"
              >
                Submit paper at OpenReview
              </a>
            </div>
          </div>
        </section>

        <section id="schedule" className="section section--pad section--tint">
          <div className="section__intro">
            <h2>Schedule</h2>
            <p>A full-day program of talks, papers, and discussion.</p>
          </div>

          <ol className="timeline">
            {SCHEDULE.map((item) => (
              <li
                key={item.time + item.title}
                className={
                  item.kind === 'invited'
                    ? 'timeline__item timeline__item--invited'
                    : 'timeline__item'
                }
              >
                <time dateTime={item.time.split('–')[0]}>{item.time}</time>
                <div>
                  <h3>{item.title}</h3>
                  {item.detail ? <p>{item.detail}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="speakers" className="section section--pad">
          <div className="section__intro">
            <h2>Speaker Bio</h2>
            <p>Meet the invited speakers who will frame the day.</p>
          </div>

          <ul className="speakers">
            {SPEAKERS.map((speaker, index) => (
              <li key={speaker.name + index} className="speaker">
                <div className="speaker__avatar" aria-hidden="true">
                  {speaker.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <div>
                  <h3>{speaker.name}</h3>
                  <p className="speaker__role">{speaker.role}</p>
                  <p>{speaker.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="organizers" className="section section--pad section--tint">
          <div className="section__intro">
            <h2>Organizers</h2>
            <p>Meet the team putting this workshop together.</p>
          </div>

          <ul className="speakers">
            {ORGANIZERS.map((organizer, index) => (
              <li key={organizer.name + index} className="speaker">
                <div className="speaker__avatar" aria-hidden="true">
                  {organizer.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <div>
                  <h3>{organizer.name}</h3>
                  <p className="speaker__role">{organizer.role}</p>
                  <p>{organizer.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <p>Growing Up With Robots · Workshop at ACM/IEEE HRI 2027</p>
        {/* <p> */}
          {/* Questions?{' '} */}
          {/* <a href="mailto:workshop@growingupwithrobots.com">
            workshop@growingupwithrobots.com
          </a> */}
        {/* </p> */}
      </footer>
    </div>
  )
}

export default App
