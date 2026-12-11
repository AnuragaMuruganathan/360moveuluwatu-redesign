/* eslint-disable @next/next/no-img-element */
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import SmoothScroll from "@/components/SmoothScroll";
import Planes from "@/components/Planes";
import Pic from "@/components/Pic";
import Words from "@/components/Words";
import Scrub from "@/components/Scrub";
import ReviewRotator from "@/components/ReviewRotator";
import NavLink from "@/components/NavLink";
import ClassSwitcher from "@/components/ClassSwitcher";
import Timetable from "@/components/Timetable";
import PriceTabs from "@/components/PriceTabs";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { ADDRESS, EMAIL, FACILITIES, MAPS, PHONE, PHONE_HREF, TEAM, WHY, wa } from "@/lib/data";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Home() {
  return (
    <>
      <div className="stage" aria-hidden="true">
        <div className="stage-light" />
      </div>
      <Header />
      <SmoothScroll />
      <Motion />
      <Planes />
      <main id="main" tabIndex={-1}>
        <Hero />

        {/* Community: one statement that lights up as you scroll, the space, a member quote */}
        <section id="about" className="frame sec about">
          <div className="tile ab-state">
            <Scrub text="Come for your workout, stay for the community. Real members, real coaches and one home on the cliffs of Uluwatu." />
            <div className="btn-row" data-reveal>
              <a className="btn btn-sand" href={wa("Hi 360 MOVE, I'd like to join a class.")} {...ext}>Join a class</a>
              <NavLink className="btn btn-ghost" href="#team">Meet the team</NavLink>
            </div>
          </div>
          <figure className="tile ab-a" data-zoom data-plane>
            <Pic name="laughs" alt="Members laughing between sets on the bikes" sizes="(min-width: 1024px) 42vw, 100vw" pos="50% 40%" />
            <figcaption className="cap">Laughs between sets</figcaption>
          </figure>
          <figure className="tile ab-b" data-zoom data-plane>
            <Pic name="space-weights" alt="Weightlifting and functional area" sizes="(min-width: 1024px) 54vw, 120vw" />
            <figcaption className="cap">Weightlifting area</figcaption>
          </figure>
          <figure className="tile ab-c" data-zoom data-plane>
            <Pic name="space-cafe" alt="Cafe bar counter" sizes="(min-width: 1024px) 54vw, 120vw" />
            <figcaption className="cap">Cafe bar</figcaption>
          </figure>
          <div className="tile ab-rev">
            <ReviewRotator />
          </div>
          <div className="tile ab-fac">
            <h3>Everything under one roof</h3>
            <ul>
              {FACILITIES.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="frame sec team">
          <div className="tile team-head">
            <Words text="The people behind the move." />
            <p data-reveal>Coaches and crew who know your name, from the front desk to the floor.</p>
          </div>
          {TEAM.map((t) => (
            <figure className="tile team-p" data-zoom data-plane key={t.name}>
              <Pic name={t.img} alt={`${t.name}, ${t.role}`} sizes="(min-width: 1024px) 52vw, 75vw" pos="50% 22%" />
              <figcaption className="cap">
                <b>{t.name}</b>
                <span>{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </section>

        {/* Classes */}
        <section id="classes" className="frame sec classes">
          <ClassSwitcher />
        </section>

        {/* Schedule */}
        <section id="schedule" className="frame sec schedule">
          <div className="tile sched-main">
            <div className="sched-top">
              <Words text="Weekly schedule" />
              <dl className="hours" data-reveal>
                <div><dt>Open gym</dt><dd>Mon to Sat, 06:00 to 20:00</dd></div>
                <div><dt>Sunday</dt><dd>07:00 to 15:00</dd></div>
              </dl>
            </div>
            <Timetable />
            <div className="btn-row">
              <a className="btn btn-sand" href={wa("Hi 360 MOVE, I'd like to book a class.")} {...ext}>Book your class</a>
              <a className="btn btn-ghost" href={wa("Hi 360 MOVE, I'd like to book open gym.")} {...ext}>Book open gym</a>
            </div>
          </div>
          <div className="tile sched-img" data-zoom data-plane><Pic name="schedule" alt="Member mid-workout" sizes="(min-width: 1024px) 40vw, 100vw" pos="50% 30%" /></div>
        </section>

        {/* Membership */}
        <section id="membership" className="frame sec membership">
          <div className="tile price-head">
            <Words text="Memberships & pricing" />
            <p data-reveal>Drop in, buy a pass or train with a coach. Members get deals at our partners.</p>
          </div>
          <PriceTabs />
        </section>

        {/* Hot Pilates Studio */}
        <section id="pilates" className="frame sec pilates">
          <div className="tile pil-img" data-zoom data-plane><Pic name="pilates-tall" alt="Hot Pilates Studio class" sizes="(min-width: 1024px) 33vw, 100vw" pos="50% 60%" /></div>
          <div className="pil-body">
            <div className="tile pil-top">
              <img className="pil-mark" src="/img/pilates-mark-white.webp" alt="" width={80} height={79} loading="lazy" />
              <Words text="Hot Pilates Studio" />
              <p data-reveal>Pilates plus heat: flexibility, strength and mobility in one session.</p>
            </div>
            <div className="sessions" data-reveal data-stagger>
              <div className="tile"><h3>Hot Pilates Mat</h3><p>Full body, in the heat, for posture and control.</p></div>
              <div className="tile"><h3>Booty & Core</h3><p>Glutes, abs and lower back for a strong base.</p></div>
            </div>
            <div className="tile pil-foot">
              <ul className="meta" data-reveal>
                <li>60 minutes</li>
                <li>Drop-ins welcome</li>
              </ul>
              <a className="btn btn-sand" href={wa("Hi 360 MOVE, I'd like to book Hot Pilates.")} {...ext}>Book your session</a>
            </div>
          </div>
          <div className="tile pil-coach" data-zoom data-plane><Pic name="pilates-class" alt="Hot Pilates class on mats" sizes="(min-width: 1024px) 86vw, 134vw" pos="40% 50%" /></div>
          <div className="tile pil-coach-txt">
            <b>Israel</b>
            <span>Your coach, BA Sports Science</span>
          </div>
        </section>

        {/* Partner recovery */}
        <section id="recover" className="frame sec recover">
          <div className="tile rec-head">
            <Words text="Sweat & recover" />
            <p data-reveal>Train with us, then recover with our partners on a combo deal.</p>
          </div>
          <div className="tile rec-c" data-zoom data-plane><Pic name="istana-spa" alt="Group spa recovery at The Istana" sizes="(min-width: 1024px) 64vw, 165vw" pos="50% 50%" /></div>
          <div className="tile rec-a" data-zoom data-plane><Pic name="istana" alt="HIIT the Cliff group at The Istana" sizes="(min-width: 1024px) 50vw, 131vw" pos="50% 55%" /></div>
          <div className="tile rec-a-txt">
            <h3>The Istana</h3>
            <p>Tue & Thu 08:00 class, then a 60-minute spa.</p>
            <ul className="mini-prices">
              <li><span>Class only</span><b>170K</b></li>
              <li><span>Class + spa 07:00</span><b>250K</b></li>
              <li><span>Class + spa 09:00</span><b>350K</b></li>
            </ul>
            <a className="link-arrow" href={wa("Hi 360 MOVE, I'd like to book the Istana combo.")} {...ext}>Book now</a>
          </div>
          <div className="tile rec-b" data-zoom data-plane><Pic name="byc-sauna" alt="Sauna and ice bath at By The Cliff Uluwatu" sizes="(min-width: 1024px) 46vw, 112vw" pos="50% 50%" /></div>
          <div className="tile rec-b-txt">
            <h3>By The Cliff</h3>
            <p>Sauna and ice bath, daily 08:00 to 20:00.</p>
            <ul className="mini-prices">
              <li><span>Open gym + spa day</span><b>170K</b></li>
              <li><span>Class + spa day</span><b>230K</b></li>
            </ul>
            <a className="link-arrow" href={wa("Hi 360 MOVE, I'd like to book By The Cliff.")} {...ext}>Book now</a>
          </div>
        </section>

        {/* Why */}
        <section id="why" className="frame sec why">
          <div className="tile why-head">
            <Scrub text="Why move with us? Great coaches, honest prices and a place that feels like home." />
          </div>
          {WHY.map((w) => (
            <article className="why-card" key={w.title}>
              <div className="tile why-img" data-zoom data-plane><Pic name={w.img} alt={w.alt} sizes={w.sizes} /></div>
              <div className="tile why-txt">
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            </article>
          ))}
        </section>

        {/* Contact */}
        <section id="contact" className="sec contact">
          <div className="tile contact-form">
            <Words text="Let’s get you moving." />
            <ContactForm />
          </div>
          <div className="tile contact-map">
            <iframe
              title="Map to 360 MOVE Uluwatu"
              src="https://www.google.com/maps?q=360+MOVE+Uluwatu,+Pantai+Suluban+St,+Pecatu&z=15&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="tile contact-info">
            <div>
              <h3>Find us</h3>
              <p>{ADDRESS[0]}<br />{ADDRESS[1]}</p>
              <a className="link-arrow" href={MAPS} {...ext}>Get directions</a>
            </div>
            <div>
              <h3>Opening hours</h3>
              <p>Mon to Sat, 06:00 to 20:00<br />Sunday, 07:00 to 15:00</p>
            </div>
            <div>
              <h3>Contact</h3>
              <p className="contact-links"><a href={PHONE_HREF}>{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            </div>
            <a className="btn btn-sand" href={wa("Hi 360 MOVE!")} {...ext}>Chat on WhatsApp</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
