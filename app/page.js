"use client";
import SplitIntro from "@/components/SplitIntro";
export default function Home() {
  return (
    <>
      <div className="top-tag mono">001 - Creativity, on the ground</div>

      <nav>
        <div className="logo">Find your Sound</div>
        <div className="nav-links">
          <a href="#meaning">Meaning</a>
          <a href="#pillars">Pillars</a>
          <a href="#founders">Founders</a>
          <a href="#join">Join</a>
        </div>
      </nav>
<SplitIntro />
  
      <section className="meaning" id="meaning">
        <div className="wrap meaning-grid">
          <div className="meaning-item">
            <div className="mono label">A Little</div>
            <h2>Small, on purpose.</h2>
            <p>We don&apos;t chase scale for its own sake. Every session happens inside a real neighbourhood, with real kids, close enough that a parent could walk over and watch.</p>
          </div>
          <div className="meaning-item">
            <div className="mono label">Hum</div>
            <h2>A sound that stays.</h2>
            <p>Not a loud campaign. A quiet, steady presence in a community&apos;s week — the kind of thing kids look forward to without needing to be told to.</p>
          </div>
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <span className="mono label">What we are</span>
          <p>A Little Hum is an independent, founder-led studio building creativity and learning programs <em>inside</em> the communities kids already live in - not somewhere they have to be driven to.</p>
        </div>
      </section>

      <section className="pillars" id="pillars">
        <div className="wrap">
          <div className="pillar-row">
            <div className="pillar-idx mono">01</div>
            <h3>Curiosity</h3>
            <p>We start every session with a question, not a worksheet - and let kids chase the answer their own way.</p>
          </div>
          <div className="pillar-row">
            <div className="pillar-idx mono">02</div>
            <h3>Consistency</h3>
            <p>Same time, same place, every week. Trust with a community is built in repetition, not one big launch.</p>
          </div>
          <div className="pillar-row">
            <div className="pillar-idx mono">03</div>
            <h3>Closeness</h3>
            <p>No commute, no drop-off stress. If it&apos;s not walkable from home, it&apos;s not the experience we want to build.</p>
          </div>
          <div className="pillar-row">
            <div className="pillar-idx mono">04</div>
            <h3>Craft</h3>
            <p>Every program is designed, not improvised — with a clear skill a child is actually building week over week.</p>
          </div>
        </div>
      </section>

      <section className="lineage" id="founders">
        <div className="wrap">
          <div className="section-head">
            <span className="mono label" style={{ color: "var(--red)" }}>Who&apos;s building this</span>
            <h2>Founded by people who&apos;ve built categories before.</h2>
            <p>A Little Hum is led by operators who&apos;ve spent their careers building things from scratch inside much bigger companies — now doing it independently, on the ground, in Bangalore.</p>
          </div>
          <div className="founder-grid">
            <div className="founder-card">
              <div className="mono role">Co-founder</div>
              <h4>Paridhi Agarwal</h4>
              <p>MBA, IIM Lucknow. Spent close to five years at Unilever driving skincare revenue across General Trade and Modern Trade, then built lifestyle categories from scratch at Flipkart — including beauty, fragrance, and kidswear.</p>
            </div>
            <div className="founder-card">
              <div className="mono role">Co-founder</div>
              <h4>Divya Singh</h4>
              <p>MBA, IIM Ahmedabad. A decade in the e-tail industry, building and scaling category businesses before turning to build A Little Hum from the ground up.</p>
            </div>
          </div>
        </div>
      </section>

<section className="programs" id="programs">
  <div className="wrap">
    <div className="section-head">
      <span className="mono label" style={{ color: "var(--amber)" }}>Our Studio Lab</span>
      <h2>Designed for the neighbourhood.</h2>
    </div>
    <div className="programs-grid">
      <div className="program-card">
        <h3>Creative Literacy</h3>
        <p>Turning abstract thoughts into stories and visuals. We help kids map their community through drawing, writing, and observation.</p>
      </div>
      <div className="program-card">
        <h3>System Thinking</h3>
        <p>Understanding how their neighbourhood works. From local ecology to the architecture of their streets, we build perspective.</p>
      </div>
      <div className="program-card">
        <h3>Community Craft</h3>
        <p>Hands-on building sessions using local materials. If it can be imagined in a basement or park, we build it there.</p>
      </div>
    </div>
  </div>
</section>

<section className="impact" id="impact">
  <div className="wrap">
    <div className="section-head">
      <span className="mono label" style={{ color: "var(--amber)" }}>Our Impact</span>
      <h2>A quiet change in the neighbourhood.</h2>
      <p>Data from our active clusters shows how consistency transforms curiosity into craft.</p>
    </div>
    
    <div className="impact-grid">
      <div className="impact-card">
        <h3>15+</h3>
        <p>Active Societies across Bangalore</p>
      </div>
      <div className="impact-card">
        <h3>30+</h3>
        <p>Joining us weekly</p>
      </div>
      <div className="impact-card">
        <h3>100%</h3>
        <p>Building community trust</p>
      </div>
    </div>
  </div>
</section>


      <section className="batch" id="join">
        <span className="mono label">Batch 002 — Now enrolling</span>
        <h2>Bring the hum<br />to your society.</h2>
        <a href="#contact" className="batch-cta">Start a conversation →</a>
      </section>

      <footer id="contact">
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <span className="mono label" style={{ color: "var(--amber)", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>Say hello</span>
              <form className="contact-form" style={{ marginTop: 24 }} onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Your email" required />
                <textarea rows={3} placeholder="Tell us about your community" />
                <button className="contact-submit" type="submit">Send</button>
              </form>
            </div>
            <div className="foot-links-col">
              <span className="mono label" style={{ color: "var(--amber)", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>Explore</span>
              <a href="#meaning">Meaning</a>
              <a href="#pillars">Pillars</a>
              <a href="#founders">Founders</a>
              <a href="mailto:hello@alittlehum.com">hello@alittlehum.com</a>
              <a href="#">@alittlehum_official</a>
            </div>
          </div>
          <div className="foot-bottom">
            <span>© 2026 A Little Hum — Concept design, not an official company property.</span>
            <span>Bangalore, India</span>
          </div>
        </div>
      </footer>
    </>
  );
}