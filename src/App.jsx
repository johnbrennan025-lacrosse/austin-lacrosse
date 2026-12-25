import { useEffect, useMemo, useState } from 'react'
import {
  CHECKS,
  CORE_VALUES,
  CORNER_STORE,
  CREDENTIALS,
  DIVISIONS,
  CALENDAR,
  FAQS,
  HISTORY,
  NAV,
  NEWS,
  OPEN_PROGRAMS,
  PATHWAY,
  PHILOSOPHY,
  PLAYMETRICS_SIGNUP,
  PROGRAM_CARDS,
  WINTER_FAST_SIGNUP,
  STAFF,
  STATS,
  TABS,
} from './data.js'

function pageFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '')
  return hash || 'home'
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12.5 9.2 17 19 7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MenuIcon({ open }) {
  return open ? (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function Header({ menuOpen, setMenuOpen }) {
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header>
      <div className="wrap nav">
        <a className="brand" href="#/" onClick={() => setMenuOpen(false)}>
          <img className="brand-logo" src="/assets/austin-lacrosse-logo.png" alt="" />
          <span className="brand-txt">
            <strong>AUSTIN</strong>
            <span>Lacrosse</span>
          </span>
        </a>
        <nav className={`nav-links${menuOpen ? ' open' : ''}`} aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              className="link"
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a className="link nav-more" href="#/calendar" onClick={() => setMenuOpen(false)}>Calendar</a>
          <a className="link nav-more" href="#/sponsors" onClick={() => setMenuOpen(false)}>Sponsors</a>
          <a className="link nav-more" href="#/faqs" onClick={() => setMenuOpen(false)}>FAQs</a>
          <a className="link nav-more" href="#/contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a className="btn btn-maroon btn-sm" href={PLAYMETRICS_SIGNUP} target="_blank" rel="noreferrer">
            Register Now
          </a>
        </nav>
        <a className="btn btn-maroon btn-sm nav-cta" href={PLAYMETRICS_SIGNUP} target="_blank" rel="noreferrer">
          Register
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-main">
          <div className="hero-copy">
            <div className="pill">
              <img src="/assets/austin-lacrosse-logo.png" alt="" />
              Austin Youth Lacrosse <b>·</b> AHS Maroons <b>·</b> Lonestars Austin
            </div>
            <h1 className="display">
              Austin
              <span className="maroon">Lacrosse</span>
            </h1>
            <p className="sub">
              <span>PK to 12th grade</span>
              <span className="sub-sep">·</span>
              <span>Youth · High School · Club · Training</span>
            </p>
            <div className="accent-bar" />
            <p className="lead">
              One program from first stick to varsity and beyond. The same coaches, the same
              language, and The Maroon Way at every level.
            </p>
            <div className="hero-cta">
              <a className="btn btn-maroon" href={PLAYMETRICS_SIGNUP} target="_blank" rel="noreferrer">
                Register for Spring 2027
              </a>
              <a className="btn btn-ghost" href="#/about">
                The Maroon Way
              </a>
            </div>
            <p className="hero-note">
              <span className="live-dot" />
              Spring 2027 registration is open. Deadline: <a href="#/youth">January 15</a>. 3rd–8th starts Monday, February 8. PreK–2nd starts February 9.
            </p>
          </div>
          <div className="hero-polaroid">
            <a className="polaroid" href="#/news">
              <span className="polaroid-back b1" />
              <span className="polaroid-back b2" />
              <span className="polaroid-front">
                <img
                  src="/assets/photo-seniors-skyline-coaches.jpg"
                  alt="Austin High seniors and coaches with the downtown Austin skyline"
                />
                <span className="polaroid-cap">Go Maroons!</span>
              </span>
            </a>
          </div>
        </div>
        <div className="stats">
          {STATS.map((stat) => (
            <div className="stat reveal" key={stat.num}>
              <div className="num">{stat.num}</div>
              <div className="lbl">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Spring({ onOpenFlyer }) {
  const [active, setActive] = useState(DIVISIONS[0].id)
  const selected = useMemo(
    () => DIVISIONS.find((d) => d.id === active) ?? DIVISIONS[0],
    [active],
  )

  return (
    <section className="section spring" id="spring">
      <div className="wrap">
        <div className="spring-grid">
          <div className="reveal">
            <p className="kicker">Spring 2027 · Austin Youth Lacrosse</p>
            <h2 className="title display">
              Train in the winter.
              <span className="maroon"> Compete in the spring.</span>
            </h2>
            <p className="spring-lead">
              Spring is the main youth season. AYL teams compete in the Austin Youth Lacrosse
              League against other central Austin programs, coached in the same systems and
              culture as the AHS Maroons.
            </p>
            <div className="spring-facts">
              <div className="sfact">
                <span className="k">Season</span>
                <span className="v">Feb 8 – May 6</span>
                <span className="n">3rd–8th starts Monday, February 8. PreK–2nd starts February 9.</span>
              </div>
              <div className="sfact">
                <span className="k">Registration deadline</span>
                <span className="v">January 15</span>
                <span className="n">Opened December 10</span>
              </div>
              <div className="sfact">
                <span className="k">Open to</span>
                <span className="v">PK – 8th Grade</span>
                <span className="n">New and returning players</span>
              </div>
            </div>
            <div className="spring-cta">
              <a className="btn btn-maroon" href={PLAYMETRICS_SIGNUP} target="_blank" rel="noreferrer">
                Register for Spring 2027
              </a>
              <button className="btn btn-ghost" type="button" onClick={() => onOpenFlyer('spring')}>
                View the Flyer
              </button>
            </div>
          </div>
          <button
            className="spring-flyer reveal"
            type="button"
            onClick={() => onOpenFlyer('spring')}
            aria-label="Open the Spring 2027 registration flyer"
          >
            <img
              src="/assets/flyer-spring27-registration.png"
              alt="Austin Youth Lacrosse Spring 2027 registration flyer"
            />
            <span className="flyer-zoom">
              <span className="flyer-zoom-ring">+</span>
            </span>
          </button>
        </div>

        <div className="divisions-head reveal">
          <h3>Four divisions. One standard.</h3>
          <p>Spring 2027 flyer rates · weekend games</p>
        </div>
        <div className="divisions">
          {DIVISIONS.map((div) => (
            <div className="reveal" key={div.id}>
              <button
                type="button"
                className={`division ${div.tone}${active === div.id ? ' active' : ''}`}
                onClick={() => setActive(div.id)}
                aria-pressed={active === div.id}
              >
                <div className="div-top">
                  <span className="age">{div.grades}</span>
                  <span className="fee">{div.fee}</span>
                </div>
                <div className="fmt">{div.name}</div>
                <p>{div.blurb}</p>
                <p className="div-meta">
                  {div.field} · {div.days} · {div.time}
                </p>
              </button>
            </div>
          ))}
        </div>
        <p className="division-note">
          Selected: <strong>{selected.name}</strong> ({selected.grades}) practices at{' '}
          {selected.field}, {selected.days}, {selected.time}. Spring 2027 flyer fee {selected.fee}.
          Bantam and Lightning train at McEachern; Juniors and Seniors train at Chalmers after
          high school practice.
        </p>
      </div>
    </section>
  )
}

function Pathway() {
  return (
    <section className="section" id="pathway">
      <div className="wrap mission-grid">
        <div className="mission-copy reveal">
          <p className="kicker">Our Mission</p>
          <h2 className="title display">
            One program.
            <span className="maroon"> One pathway.</span>
          </h2>
          <p>
            Austin Lacrosse builds a direct pathway for players in our community, from PK and
            1st grade through Austin High and on to college. Youth, high school, club, and
            training share The Maroon Way: <strong>Loyalty. Tradition. Toughness.</strong>
          </p>
          <p>
            Our philosophy: the youth program should mirror the high school program, with
            shared terminology, systems, and expectations, so players arrive at AHS ready to
            compete.
          </p>
          <div className="cycle">
            <div>
              <span>Train</span>
              F.A.S.T., lessons, at-home work
            </div>
            <div>
              <span>Deploy</span>
              Fall, spring, and club seasons
            </div>
            <div>
              <span>Reset</span>
              A short break between cycles
            </div>
          </div>
        </div>
        <ol className="pathway reveal">
          {PATHWAY.map((step) => (
            <li className={`step${step.last ? ' last' : ''}`} key={step.title}>
              <h4>{step.title}</h4>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Values() {
  return (
    <section className="section alt" id="values">
      <div className="wrap">
        <div className="reveal">
          <p className="kicker">Core Values · The Maroon Way</p>
          <h2 className="title display">
            Loyalty. Tradition. <span className="maroon">Toughness.</span>
          </h2>
          <p className="lead">
            The Maroon Way is how we play, coach, and show up for each other, from the first
            stick through Austin High and beyond.
          </p>
        </div>
        <div className="value-cards">
          {CORE_VALUES.map((card) => (
            <article className="value-card reveal" key={card.n}>
              <div className="n">{card.n}</div>
              <h3>{card.title}</h3>
              <p className="motto">{card.motto}</p>
              <p>{card.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Philosophy() {
  return (
    <section className="section" id="philosophy">
      <div className="wrap">
        <div className="reveal">
          <p className="kicker">Youth Training Philosophy</p>
          <h2 className="title display">
            Dream. Prepare. <span className="maroon">Expect!</span>
          </h2>
          <p className="lead">
            Our values drive the actions we take, and the actions we take will create the
            results we receive.
          </p>
        </div>
        <div className="pillars">
          {PHILOSOPHY.map((pillar) => (
            <article className="pillar reveal" key={pillar.n}>
              <div className="pillar-head">
                <span className="n">{pillar.n}</span>
                <h3>{pillar.title}</h3>
              </div>
              <p>{pillar.copy}</p>
              <ul>
                {pillar.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Welcome() {
  return (
    <section className="section" id="welcome">
      <div className="wrap">
        <div className="reveal">
          <p className="kicker">Who can play</p>
          <h2 className="title display">Every player has a place</h2>
        </div>
        <div className="checks">
          {CHECKS.map((item) => (
            <div className="check reveal" key={item}>
              <CheckIcon />
              <span>{item}</span>
            </div>
          ))}
        </div>
        <div className="callout reveal">
          <strong>New to lacrosse?</strong> Start with AYL in the spring or a summer camp.
        </div>
      </div>
    </section>
  )
}

function Coaches() {
  return (
    <section className="section" id="coaches">
      <div className="wrap">
        <div className="coach-grid">
          <div className="coach-copy reveal">
            <p className="kicker">Led by</p>
            <h2 className="title display">
              Coach
              <span className="maroon"> Pat Brennan</span>
            </h2>
            <p className="coach-title">Program Director & Head Coach, Austin High Boys Lacrosse</p>
            <p className="big">
              Coach Pat leads Austin Lacrosse from the youngest youth divisions through AHS
              varsity and Lonestars Austin. He played at Army, served in the U.S. Army, and
              coached as an offensive assistant at UT.
            </p>
            <p>
              His stated job is simple: develop great young boys into great young men. Youth
              players learn the same language they will hear on the high school sideline.
            </p>
            <p>
              Contact:{' '}
              <a href="mailto:coachpatbrennan@ahsmaroonslax.org">coachpatbrennan@ahsmaroonslax.org</a>
            </p>
          </div>
          <div className="honors reveal">
            {CREDENTIALS.map((item) => (
              <div className="honor" key={item.strong}>
                <b>{item.strong}</b> <span>{item.rest}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="staff-block">
          <div className="reveal">
            <p className="kicker">2026–27 coaching staff</p>
            <h2 className="title display">Meet the coaches</h2>
            <p className="staff-intro">Austin High coaching staff for the 2026–27 season.</p>
          </div>
          <div className="staff-grid">
            {STAFF.map((coach) => (
              <article className="staff-card reveal" key={coach.name}>
                <div className="monogram" aria-hidden="true">
                  {coach.initials}
                </div>
                <h4>{coach.name}</h4>
                <p>{coach.role}</p>
                <span className="photo-slot">Headshot</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function News() {
  return (
    <section className="section alt" id="news">
      <div className="wrap">
        <div className="reveal">
          <p className="kicker">Program news & heritage</p>
          <h2 className="title display">
            Maroon tradition.
            <span className="maroon"> Since 1989.</span>
          </h2>
        </div>
        <div className="news-grid">
          {NEWS.map((item) => (
            <article className="news-card reveal" key={item.title}>
              <div className="news-thumb">
                <img
                  className={item.fit === 'contain' ? 'is-contain' : undefined}
                  src={item.img}
                  alt={item.alt}
                  style={{ objectFit: item.fit, objectPosition: item.position }}
                />
              </div>
              <div className="news-body">
                <div className="news-meta">
                  <span className="news-source">{item.source}</span>
                  <span className="news-date">{item.date}</span>
                </div>
                <h3 className="news-headline">{item.title}</h3>
                <p className="news-excerpt">{item.copy}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="heritage-grid">
          <figure className="heritage-card reveal">
            <img
              src="/assets/history-1994-state-champs.png"
              alt="1994 Austin High lacrosse state champions team photo"
            />
            <figcaption>1994 state champions</figcaption>
          </figure>
          <figure className="heritage-card reveal">
            <img
              src="/assets/photo-huddle.jpg"
              alt="Austin High lacrosse players in a sideline huddle"
            />
            <figcaption>AHS Maroons on the sideline</figcaption>
          </figure>
        </div>

        <ol className="history-strip reveal">
          {HISTORY.map((item) => (
            <li key={item.year}>
              <strong>{item.year}</strong>
              <span>{item.text}</span>
            </li>
          ))}
        </ol>
        <p className="history-foot">
          Program record also includes 7 All-Americans and 135 academic honors with a 4.0+ GPA.
        </p>
      </div>
    </section>
  )
}

function Sponsors() {
  return (
    <section className="section" id="sponsors">
      <div className="wrap">
        <div className="sponsor-panel reveal">
          <div>
            <p className="kicker on-green">Get involved</p>
            <h2 className="title display">Become a sponsor</h2>
            <p className="sponsor-copy">
              Sponsorship helps Austin Lacrosse provide qualified coaches, safe equipment, and
              community service for young players in The Austin High community, and keeps the
              game growing and accessible for every family.
            </p>
          </div>
          <div className="sponsor-contact">
            <span className="sponsor-label">2026–27 partnerships</span>
            <p className="sponsor-copy tight">
              Families and businesses can start a partnership conversation with the program
              office. Sponsor recognition will appear here as 2027 partners are confirmed.
            </p>
            <a className="btn btn-white" href="mailto:admin@ahsmaroonslax.org">
              Email the program
            </a>
            <p className="sponsor-alt">
              Questions? <a href="mailto:admin@ahsmaroonslax.org">admin@ahsmaroonslax.org</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Register({ onOpenFlyer }) {
  return (
    <section className="register" id="register">
      <div className="wrap">
        <h2>Claim your spot</h2>
        <p className="sub">
          Spring 2027 registration is open through <b>January 15</b>. 3rd–8th starts Monday, February 8. PreK–2nd starts February 9. New and returning players
          welcome.
        </p>
        <div className="reg-actions">
          <a className="btn btn-white" href={PLAYMETRICS_SIGNUP} target="_blank" rel="noreferrer">
            Register for Spring 2027
          </a>
          <a className="btn btn-ghost" href={PLAYMETRICS_SIGNUP} target="_blank" rel="noreferrer">
            Create PlayMetrics Account
          </a>
          <button className="btn btn-green" type="button" onClick={() => onOpenFlyer('spring')}>
            View the Flyer
          </button>
          <a className="btn btn-ghost" href={WINTER_FAST_SIGNUP} target="_blank" rel="noreferrer">
            Register for Winter F.A.S.T.
          </a>
        </div>
        <p className="reg-fine">
          Spring 2027 flyer rates are on the <a href="#/youth">Youth page</a>
        </p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-about">
            <a className="brand" href="#/">
              <img className="brand-logo" src="/assets/austin-lacrosse-logo.png" alt="" />
              <span className="brand-txt">
                <strong>AUSTIN</strong>
                <span>Lacrosse</span>
              </span>
            </a>
            <p>
              Austin Lacrosse (AYL & AHS) is a nonprofit youth lacrosse organization supporting
              the growth and development of lacrosse in the Austin High School community.
            </p>
          </div>
          <div className="foot-col">
            <h5>Programs</h5>
            <a href="#/youth">Youth (AYL)</a>
            <a href="#/high-school">High School</a>
            <a href="#/training">Training & Camps</a>
            <a href="#/club">Lonestars Austin</a>
            <a href="#/about">The Maroon Way</a>
            <a href="#/calendar">Calendar</a>
            <a href="#/coaches">Coaches</a>
            <a href="#/news">News</a>
            <a href="#/faqs">FAQs</a>
          </div>
          <div className="foot-col">
            <h5>Get started</h5>
            <a href={PLAYMETRICS_SIGNUP} target="_blank" rel="noreferrer">
              Register Now
            </a>
            <a href="#/sponsors">Become a Sponsor</a>
            <a href="#/contact">Contact Us</a>
            <a href={CORNER_STORE} target="_blank" rel="noreferrer">
              Corner Store (Fan Gear)
            </a>
          </div>
          <div className="foot-col">
            <h5>Contact</h5>
            <a href="mailto:coachpatbrennan@ahsmaroonslax.org">coachpatbrennan@ahsmaroonslax.org</a>
            <a href="mailto:admin@ahsmaroonslax.org">admin@ahsmaroonslax.org</a>
            <a href="mailto:registration@ahsmaroonslax.org">registration@ahsmaroonslax.org</a>
            <a href="tel:3014816488">301-481-6488</a>
            <h5 className="follow">Follow</h5>
            <a href="https://www.instagram.com/atxlonestars/" target="_blank" rel="noreferrer">
              Lonestars Austin · @atxlonestars
            </a>
            <p className="fields">Fields: McEachern · Dick Chalmers · AHS Turf (Maroons Field)</p>
          </div>
        </div>
        <div className="foot-bottom">
          <p>© 2026–27 Austin Lacrosse. Go Maroons!</p>
          <p>Austin Youth Lacrosse and Austin High School Boys Lacrosse.</p>
        </div>
      </div>
    </footer>
  )
}

function FlyerModal({ flyer, onClose }) {
  useEffect(() => {
    if (!flyer) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [flyer, onClose])

  if (!flyer) return null
  const src =
    flyer === 'winter'
      ? '/assets/flyer-winter-training.png'
      : '/assets/flyer-spring27-registration.png'
  const alt =
    flyer === 'winter'
      ? 'Austin Lacrosse Winter F.A.S.T. Training flyer'
      : 'Austin Youth Lacrosse Spring 2027 registration flyer'

  return (
    <div className="flyer-modal open" role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}>
      <button className="flyer-close" type="button" onClick={onClose} aria-label="Close flyer">
        ×
      </button>
      <div className="flyer-modal-inner" onClick={(e) => e.stopPropagation()}>
        <img src={src} alt={alt} />
      </div>
    </div>
  )
}

function PageHero({ kicker, title, subtitle, copy, maroonTitle }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <h1 className="display">{maroonTitle ? <span className="maroon">{title}</span> : title}</h1>
        {subtitle ? <p className="page-hero-subtitle">{subtitle}</p> : null}
        {copy ? <p className="lead">{copy}</p> : null}
      </div>
    </section>
  )
}

function OpenPrograms() {
  return (
    <section className="section" id="open">
      <div className="wrap">
        <div className="reveal">
          <p className="kicker">Register</p>
          <h2 className="title display">Open programs</h2>
          <p className="lead">
            Spring 2027 youth registration is open through January 15. 3rd–8th starts Monday, February 8. PreK–2nd starts February 9. Winter F.A.S.T. continues
            through January 14, and AHS spring practices start January 19.
          </p>
        </div>
        <div className="open-grid">
          {OPEN_PROGRAMS.map((item) => (
            <article className="open-card reveal" key={item.title}>
              <p className="kicker">{item.kicker}</p>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <a className="text-link" href={item.href}>
                {item.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProgramCards() {
  return (
    <section className="section alt" id="programs">
      <div className="wrap">
        <div className="reveal">
          <p className="kicker">Programs</p>
          <h2 className="title display">Find your player’s place</h2>
        </div>
        <div className="program-cards">
          {PROGRAM_CARDS.map((card) => (
            <a className="program-card reveal" href={card.href} key={card.title}>
              <p className="kicker">{card.kicker}</p>
              <h3>{card.title}</h3>
              <p>{card.copy}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function HomeNews() {
  return (
    <section className="section" id="news">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <p className="kicker">News</p>
            <h2 className="title display">Latest from the program</h2>
          </div>
          <a className="text-link" href="#/news">
            All news
          </a>
        </div>
        <div className="news-grid">
          {NEWS.slice(0, 2).map((item) => (
            <article className="news-card reveal" key={item.title}>
              <div className="news-thumb">
                <img
                  className={item.fit === 'contain' ? 'is-contain' : undefined}
                  src={item.img}
                  alt={item.alt}
                  style={{ objectFit: item.fit, objectPosition: item.position }}
                />
              </div>
              <div className="news-body">
                <div className="news-meta">
                  <span className="news-source">{item.source}</span>
                  <span className="news-date">{item.date}</span>
                </div>
                <h3 className="news-headline">{item.title}</h3>
                <p className="news-excerpt">{item.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function HighSchoolPage() {
  const hs = TABS.find((item) => item.id === 'hs')
  return (
    <>
      <PageHero
        kicker="AHS Maroons"
        title="High School"
        copy="Varsity and JV boys lacrosse in THSLL Class A."
      />
      <section className="section">
        <div className="wrap">
          <div className="facts page-facts">
            {hs.facts.map((fact) => (
              <div className="fact" key={fact.k}>
                <div className="k">{fact.k}</div>
                <div className="v">{fact.v}</div>
              </div>
            ))}
          </div>
          <ul className="page-list">
            {hs.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="page-contact">
            High school registration questions:{' '}
            <a href="mailto:registration@ahsmaroonslax.org">registration@ahsmaroonslax.org</a>
          </p>
        </div>
      </section>
    </>
  )
}

function TrainingPage({ onOpenFlyer }) {
  const fast = TABS.find((item) => item.id === 'fast')
  return (
    <>
      <PageHero
        kicker="F.A.S.T. Training"
        title="Training and Camps"
        copy="Fundamentals, Agility, Speed, and Toughness, with a Next Play mentality."
      />
      <section className="section">
        <div className="wrap fast-grid page-fast">
          <div>
            <div className="fast-cards">
              <article>
                <h4>High School Winter F.A.S.T.</h4>
                <p>Dec 14 – Jan 14 · AHS Turf & Weight Room · Mon–Thu 4:45–6:15 PM</p>
              </article>
              <article>
                <h4>Youth K–8 Winter F.A.S.T.</h4>
                <p>Dec 15 – Jan 14 · Dick Chalmers Field · Tue & Thu 6:00–7:00 PM</p>
              </article>
            </div>
            <ul className="page-list">
              {fast.items.filter((item) => !item.startsWith('Winter F.A.S.T.')).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="spring-cta">
              <a className="btn btn-maroon" href={WINTER_FAST_SIGNUP} target="_blank" rel="noreferrer">
                Register for Winter F.A.S.T.
              </a>
              <button className="btn btn-ghost" type="button" onClick={() => onOpenFlyer('winter')}>
                View Winter Flyer
              </button>
            </div>
          </div>
          <button
            className="spring-flyer"
            type="button"
            onClick={() => onOpenFlyer('winter')}
            aria-label="Open the Winter F.A.S.T. Training flyer"
          >
            <img src="/assets/flyer-winter-training.png" alt="Austin Lacrosse Winter F.A.S.T. Training flyer" />
          </button>
        </div>
      </section>
    </>
  )
}

function ClubPage() {
  const club = TABS.find((item) => item.id === 'lonestars')
  return (
    <>
      <PageHero
        kicker="Lonestars Austin"
        title="Club"
        copy="Select teams by graduation year, with fall and summer competition."
      />
      <section className="section">
        <div className="wrap lonestar-band page-band">
          <div className="lonestar-copy">
            <p>
              Lonestars Austin is the club home for players who want fall and summer
              competition by graduation year. Ownership transferred to Coach Pat in 2026, so
              the club sits inside the same Austin Lacrosse pathway.
            </p>
            <ul className="page-list">
              {club.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="btn btn-ghost" href="https://www.instagram.com/atxlonestars/" target="_blank" rel="noreferrer">
              @atxlonestars
            </a>
          </div>
          <div className="lonestar-badge">
            <img src="/assets/lonestars-austin-logo.png" alt="The Lonestars Austin badge" />
            <p>Lonestars Austin</p>
          </div>
        </div>
      </section>
    </>
  )
}

function CalendarPage() {
  return (
    <>
      <PageHero
        kicker="Season dates"
        title="Calendar"
        copy="Key dates for the current season."
      />
      <section className="section">
        <div className="wrap">
          <ol className="calendar-list">
            {CALENDAR.map((item) => (
              <li key={item.title}>
                <strong>{item.date}</strong>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}

function FaqPage() {
  return (
    <>
      <PageHero kicker="Families" title="FAQs" copy="Short answers for new and returning families." />
      <section className="section">
        <div className="wrap faq-list">
          {FAQS.map((item) => (
            <article key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

function ContactPage() {
  return (
    <>
      <PageHero kicker="Program office" title="Contact" copy="Reach the coaches and the program office." />
      <section className="section">
        <div className="wrap contact-grid">
          <a href="mailto:coachpatbrennan@ahsmaroonslax.org">
            <span>Coach Pat</span>
            coachpatbrennan@ahsmaroonslax.org
          </a>
          <a href="mailto:admin@ahsmaroonslax.org">
            <span>Program office</span>
            admin@ahsmaroonslax.org
          </a>
          <a href="mailto:registration@ahsmaroonslax.org">
            <span>High school registration</span>
            registration@ahsmaroonslax.org
          </a>
          <a href="tel:3014816488">
            <span>Youth program director</span>
            301-481-6488
          </a>
        </div>
      </section>
    </>
  )
}

function PageBody({ page, onOpenFlyer }) {
  if (page === 'youth') {
    return (
      <>
        <PageHero
          kicker="Austin Youth Lacrosse"
          title="Youth"
          copy="Spring is the main youth season, from PK through 8th grade."
        />
        <Spring onOpenFlyer={onOpenFlyer} />
        <Welcome />
      </>
    )
  }
  if (page === 'high-school') return <HighSchoolPage />
  if (page === 'training') return <TrainingPage onOpenFlyer={onOpenFlyer} />
  if (page === 'club') return <ClubPage />
  if (page === 'about') {
    return (
      <>
        <PageHero
          title="The Maroon Way"
          maroonTitle
          subtitle="About the Austin Maroons Lacrosse Program"
          copy="Loyalty, Tradition, and Toughness, and the youth training philosophy behind them."
        />
        <Values />
        <Philosophy />
      </>
    )
  }
  if (page === 'coaches') return <Coaches />
  if (page === 'news') return <News />
  if (page === 'sponsors') return <Sponsors />
  if (page === 'calendar') return <CalendarPage />
  if (page === 'faqs') return <FaqPage />
  if (page === 'contact') return <ContactPage />
  return (
    <>
      <Hero />
      <OpenPrograms />
      <Pathway />
      <Values />
      <ProgramCards />
      <HomeNews />
      <Register onOpenFlyer={onOpenFlyer} />
    </>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [flyer, setFlyer] = useState(null)
  const [page, setPage] = useState(pageFromHash)

  useEffect(() => {
    const onHash = () => {
      setPage(pageFromHash())
      setMenuOpen(false)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((n) => n.classList.add('in'))
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [page])

  return (
    <>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <PageBody page={page} onOpenFlyer={setFlyer} />
      </main>
      <Footer />
      <FlyerModal flyer={flyer} onClose={() => setFlyer(null)} />
    </>
  )
}
