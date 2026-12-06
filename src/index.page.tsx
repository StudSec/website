export const layout = "layouts/main.tsx";

type EventItem = {
  date: string;
  month: string;
  title: string;
  type: string;
  location: string;
  tone: string;
};

const events: EventItem[] = [
  {
    date: "12",
    month: "SEP",
    title: "Web exploitation 101",
    type: "Workshop",
    location: "VU Amsterdam · W&N building",
    tone: "lime",
  },
  {
    date: "19",
    month: "SEP",
    title: "Hack N' Chill #24",
    type: "Community",
    location: "Online · Discord",
    tone: "blue",
  },
  {
    date: "03",
    month: "OCT",
    title: "Team VUBar CTF tryouts",
    type: "CTF",
    location: "VU Amsterdam · Lab 3",
    tone: "orange",
  },
];

const products = [
  {
    name: "StudSec patch",
    price: "€4.50",
    image:
      "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Community tee",
    price: "€18.00",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80",
  },
];

const board = [
  { name: 'Ugne "Nox" Ubartaite', role: "Chair", email: "ugne@studsec.nl" },
  { name: "Elena Toderascu", role: "Secretary", email: "elena@studsec.nl" },
  { name: "Dace Kebzere", role: "Treasurer", email: "dace@studsec.nl" },
  {
    name: "Franck Leijen",
    role: "External Affairs",
    email: "franck@studsec.nl",
  },
  {
    name: "Kieran Smith",
    role: "Internal Affairs",
    email: "kieran@studsec.nl",
  },
];

const recentEvents = [
  {
    title: "Hack N' Chill",
    detail: "Build, break, and learn together.",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Workshop",
    detail: "Practical skills, beginner friendly.",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Team VUBar at the CTF",
    detail: "Competition, collaboration, community.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85",
  },
];

const committees = [
  "WorkshopCie",
  "InfraCie",
  "EventsCie",
  "PromoCie",
  "ScroogeCie",
  "VUCTF team",
  "CTF team",
];

const googleCalendarId =
  "c_e549343504837a8adaaa6db669a128f563ada1ad2587f0c0c1f0814db2606ba7@group.calendar.google.com";
const googleCalendarEmbed = googleCalendarId
  ? `https://calendar.google.com/calendar/embed?src=${
    encodeURIComponent(googleCalendarId)
  }&ctz=Europe%2FAmsterdam`
  : "https://calendar.google.com/calendar/";
const googleCalendarSubscribe =
  "https://calendar.google.com/calendar/u/5?cid=Y19lNTQ5MzQzNTA0ODM3YThhZGFhYTZkYjY2OWExMjhmNTYzYWRhMWFkMjU4N2YwYzBjMWYwODE0ZGIyNjA2YmE3QGdyb3VwLmNhbGVuZGFyLmdvb2dsZS5jb20";

function App() {
  return (
    <div className="site-shell" id="home">
      {/* TOP BAR */}
      <header className="topbar">
        <a
          className="brand"
          href="#home"
          aria-label="StudSec home"
        >
          <img src="/assets/Logo_background.svg" alt="" />
          <span>STUDSEC</span>
        </a>
        <nav aria-label="Main navigation">
          {["home", "calendar", "about", "board", "shop"].map((item) => (
            <a
              className={
                //activeSection === item ? "nav-link active" : "nav-link"
                "nav-link"
              }
              key={item}
              href={`#${item}`}
            >
              {item === "calendar"
                ? "Events"
                : item[0].toUpperCase() + item.slice(1)}
            </a>
          ))}
        </nav>
        <div className="top-actions">
          <button className="top-action" data-open-modal="signup">
            Join us
          </button>
          <a className="top-action" href="#contact">
            Contact
          </a>
          <a
            className="top-action wiki-action"
            href="https://wiki.studsec.nl/"
            target="_blank"
            rel="noreferrer"
          >
            Wiki
          </a>
        </div>
      </header>

      <main>
        {/* INTRO PAGE */}
        <section className="hero-section">
          <div className="hero-copy">
            <img
              className="hero-logo-image"
              src="/assets/Logo_no_background.svg"
              alt="StudSec"
            />
            <div className="eyebrow hero-readable">
              <span className="status-dot" />{" "}
              Student association · VU Amsterdam · system online
            </div>
            <h1>
              LOWERING THE BARRIER
              <br />
              <em>OF ENTRY TO CYBERSECURITY</em>
            </h1>
            <p className="hero-intro hero-readable">
              StudSec is a student-led cybersecurity association for curious
              minds. Hands-on workshops, open CTFs, and the people to figure it
              out with.
            </p>
            <div className="hero-actions">
              <button
                className="button button-primary"
                data-open-modal="signup"
              >
                Join the community <span>↗</span>
              </button>
              <a
                className="button button-primary"
                href="#calendar"
              >
                See upcoming events <span>↓</span>
              </a>
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Animated terminal-style illustration"
          >
            <div className="art-grid" />
            <div className="terminal-card">
              <div className="terminal-top">
                <span>studsec@community:~</span>
                <span>● ● ●</span>
              </div>
              <div className="terminal-line">
                <b>$</b> whoami
              </div>
              <div className="terminal-answer">curious_student</div>
              <div className="terminal-line">
                <b>$</b> what_we_do
              </div>
              <div className="terminal-answer">
                learn · build · share
                <span className="cursor" />
              </div>
            </div>
            <button
              className="terminal-signup"
              data-open-modal="signup"
            >
              Sign up <span>↗</span>
            </button>
          </div>
        </section>
        {/* STATS */}
        <section className="proof-strip" aria-label="StudSec by the numbers">
          <div>
            <strong>420+</strong>
            <span>members</span>
          </div>
          <div>
            <strong>26</strong>
            <span>workshops</span>
          </div>
          <div>
            <strong>24</strong>
            <span>Hack N' Chills</span>
          </div>
          <div>
            <strong>∞</strong>
            <span>ways to learn</span>
          </div>
        </section>
        {/* EVENTS AND CALENDAR */}
        <section className="section calendar-section" id="calendar">
          <div className="section-heading">
            <div>
              <p className="kicker">Put it in your calendar</p>
              <h2>What's happening</h2>
            </div>
            <a
              className="outline-button"
              href={googleCalendarSubscribe}
              target="_blank"
              rel="noreferrer"
            >
              Subscribe in Google Calendar <span>↗</span>
            </a>
          </div>
          <div className="calendar-layout">
            <div className="event-list">
              {events.map((event) => (
                <article className="event-row" key={event.title}>
                  <div className={`date-block ${event.tone}`}>
                    <strong>{event.date}</strong>
                    <span>{event.month}</span>
                  </div>
                  <div className="event-main">
                    <span className="event-type">{event.type}</span>
                    <h3>{event.title}</h3>
                    <p>{event.location}</p>
                  </div>
                  <button
                    className="round-arrow"
                    aria-label={`View ${event.title}`}
                  >
                    ↗
                  </button>
                </article>
              ))}
            </div>
            <div className="calendar-embed">
              <div className="calendar-embed-header">
                <span>STUDSEC CALENDAR</span>
                <span>GOOGLE</span>
              </div>
              {googleCalendarId
                ? (
                  <iframe
                    title="StudSec Google Calendar"
                    src={googleCalendarEmbed}
                  />
                )
                : (
                  <div className="calendar-setup">
                    <strong>Calendar ready to connect</strong>
                    <span>
                      Add the StudSec calendar ID to load the live schedule
                      here.
                    </span>
                  </div>
                )}
              <p>
                Subscribe to stay in sync with workshops, CTFs, and community
                events.
              </p>
            </div>
          </div>
        </section>
        {/* ABOUT */}
        <section className="section split-section" id="about">
          <figure className="about-visual founders-visual">
            <img
              src="/assets/FOUNDERS.jpg"
              alt="Aidan, Philip, and Pahal, StudSec founders"
            />
            <figcaption>OUR FOUNDERS AND THEIR ROOMBA</figcaption>
          </figure>
          <div className="about-copy">
            <p className="kicker"></p>
            <h2>Learning Together</h2>
            <p>
              StudSec was founded by Aidan, Philip, and Pahal with a simple
              belief: the field gets better when more people get to participate.
              No experience required, no jargon at the door.
            </p>
            <p>
              Come for a workshop. Stay for the community. Find your people,
              learn at your pace, and make something safer together.
            </p>
            <button className="text-button">
              Our story <span>↗</span>
            </button>
          </div>
        </section>
        {/* CONTACT AND COMMUNITY */}
        <section className="community-actions" id="contact">
          <div>
            <p className="kicker">Find your people</p>
            <h2>Join the conversation.</h2>
            <p>
              StudSec is a student association. Meet other students, ask
              questions, and hear about the next event where you already spend
              time.
            </p>
          </div>
          <div className="community-links">
            <a
              className="community-link discord"
              href="https://discord.gg/Ce5mrVBzqP"
              target="_blank"
              rel="noreferrer"
            >
              <strong>Discord</strong>
              <span>Join the StudSec server ↗</span>
            </a>
            <a
              className="community-link whatsapp"
              href="https://chat.whatsapp.com/"
              target="_blank"
              rel="noreferrer"
            >
              <strong>WhatsApp</strong>
              <span>Join the student group ↗</span>
            </a>
            <button
              className="community-link join-link"
              data-open-modal="signup"
            >
              <strong>Sign up</strong>
              <span>Open the signup placeholder ↗</span>
            </button>
            <button
              className="community-link business-link"
              data-open-modal="business"
            >
              <strong>Business inquiries</strong>
              <span>Contact us for partnerships ↗</span>
            </button>
          </div>
        </section>
        {/* BOARD INFO */}
        <section className="section board-section" id="board">
          <div className="section-heading">
            <div>
              <p className="kicker">The people behind the pixels</p>
              <h2>Meet the board</h2>
            </div>
          </div>
          <figure className="board-photo">
            <img src="/assets/board.jpg" alt="StudSec board" />
            <figcaption>
              Left to right: Elena, Franck, Nox, Kieran, Dace
            </figcaption>
          </figure>
          <div className="board-list">
            {board.map((member) => (
              <article className="board-member" key={member.email}>
                <div>
                  <span className="member-role">{member.role}</span>
                  <h3>{member.name}</h3>
                </div>
                <a href={`mailto:${member.email}`}>{member.email} ↗</a>
              </article>
            ))}
          </div>
        </section>
        {/* COMMITTEES */}
        <section className="section committees-section" id="committees">
          <div className="section-heading">
            <div>
              <p className="kicker">Build with us</p>
              <h2>Our committees</h2>
            </div>
            <p className="section-note">
              There is a place for every kind of curious.
            </p>
          </div>
          <div className="committee-grid">
            {committees.map((committee, index) => (
              <article className="committee-item" key={committee}>
                <span>0{index + 1}</span>
                <h3>{committee}</h3>
                <b>↗</b>
              </article>
            ))}
          </div>
        </section>
        <section className="section carousel-section" id="recent">
          <div className="section-heading">
            <div>
              <p className="kicker">From the community</p>
              <h2>Recent transmissions</h2>
            </div>
            <div className="carousel-controls">
              <button
                type="button"
                className="round-arrow"
                data-carousel-previous
                aria-label="Previous event"
              >
                ←
              </button>
              <span data-carousel-count>
                01 / {String(recentEvents.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                className="round-arrow"
                data-carousel-next
                aria-label="Next event"
              >
                →
              </button>
            </div>
          </div>
          <article
            className="carousel-feature"
            data-carousel-items={JSON.stringify(recentEvents)}
          >
            <img src={recentEvents[0].image} alt="" data-carousel-image />
            <div>
              <span className="event-type">Recent event</span>
              <h3 data-carousel-title>{recentEvents[0].title}</h3>
              <p data-carousel-detail>{recentEvents[0].detail}</p>
            </div>
          </article>
        </section>
        {/* RECENT EVENTS */}
        {/* SHOP */}
        <section className="section shop-section" id="shop">
          <div className="section-heading">
            <div>
              <p className="kicker">Small merch, big signal</p>
              <h2>From the shop</h2>
              <h3>Visit an event, or reach out to the board to get your merchandise</h3>
            </div>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.name}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-details">
                  <h3>{product.name}</h3>
                  <span>{product.price}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
        {/* WIKI PLACEHOLDER */}
        <section className="wiki-placeholder" id="wiki">
          <p className="kicker">Knowledge base</p>
          <h2>StudSec Wiki</h2>
          <p>Guides, notes, and shared knowledge for the community.</p>
          <a
            className="outline-button"
            href="https://wiki.studsec.nl/"
            target="_blank"
            rel="noreferrer"
          >
            Open Wiki <span>↗</span>
          </a>
        </section>
      </main>
      <div
        className="modal-backdrop"
        role="presentation"
        data-modal="signup"
        hidden
      >
        <section
          className="signup-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="signup-title"
        >
          <button
            type="button"
            className="modal-close"
            aria-label="Close signup dialog"
            data-close-modal
          >
            ×
          </button>
          <p className="kicker">Become a member.</p>
          <h2 id="signup-title">Sign up for StudSec.</h2>
          <form id="signup-form">
            <label>
              Full name
              <input className="text-input" name="full_name" type="text" placeholder="John Doe" required></input>
            </label>
            <label>
              Email
              <input className="text-input" name="email" type="email" placeholder="johndoe@example.com"
                     required></input>
            </label>
            <label>
              Educational institute
              <select name="educational_institute" id="educational-institute" required>
                <option value="VU Amsterdam (Vrije Universiteit Amsterdam)">VU Amsterdam (Vrije Universiteit Amsterdam)
                </option>
                <option value="UvA (Universiteit van Amsterdam)">UvA (Universiteit van Amsterdam)</option>
                <option value="HvA (Hogeschool van Amsterdam)">HvA (Hogeschool van Amsterdam)</option>
                <option value="Other">Other</option>
              </select>
            </label>
            <label id="student-number-block">
              Student number
              <input className="text-input" name="student_number" type="text" placeholder="1234567" required></input>
            </label>
            <p>At StudSec, we value your privacy. Before each event, we kindly ask attendees for permission to take
              photographs for social media promotions.</p>
            <label>
              <input className="consent-radio" name="permission_to_post_pictures" type="radio" value="true" required/>
              Yes, I consent to having pictures of me on social media.
            </label>
            <label>
              <input className="consent-radio" name="permission_to_post_pictures" type="radio" value="false" required/>
              No, I do not consent to having any pictures of me on social media.
            </label>
            <div id="error-message" className="error-message" style="display:none;"></div>
            <button
                type="submit"
                className="button button-dark"
            >
              Sign up <span>↗</span>
            </button>
          </form>
        </section>
      </div>
      <div
          className="modal-backdrop"
          role="presentation"
          data-modal="business"
          hidden
      >
        <section
            className="business-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="business-title"
        >
          <button
              type="button"
              className="modal-close"
              aria-label="Close business dialog"
              data-close-modal
          >
            ×
          </button>
          <p className="kicker">Business contact</p>
          <h2 id="business-title">Business inquiries.</h2>
          <p>
            Contact us for partnerships at <strong>info.at.studsec.nl</strong>
          </p>
          <button
            type="button"
            className="button button-dark"
            data-close-modal
          >
            Got it <span>↗</span>
          </button>
        </section>
      </div>
      <script type="module" src="scripts/interactions.js"></script>
      <footer>
        <span>© StudSec · VU Amsterdam</span>
        <span>Learn openly. Build responsibly.</span>
        <a
          href="https://discord.gg/Ce5mrVBzqP"
          target="_blank"
          rel="noreferrer"
        >
          Discord ↗
        </a>
      </footer>
    </div>
  );
}

export default App;
