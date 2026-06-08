const PILLARS = [
  {
    num: 'PILLAR I',
    title: 'Aim First. Apologise Never.',
    body: 'If the shot was there, you should have already taken it. If you missed, do not mention it. We have all watched the demo.',
  },
  {
    num: 'PILLAR II',
    title: 'Ping is a Personality.',
    body: '187ms is not a problem, it is a playstyle. Peek wider, pray harder, blame the router emotionally.',
  },
  {
    num: 'PILLAR III',
    title: 'Munshi Keeps the Books.',
    body: 'Every clutch, every grief, every \'my bad\' — logged. The ledger does not forget. tuff pigeon does not appear in the ledger.',
  },
]

export default function Lore() {
  return (
    <section className="section light lore-section" id="lore">
      <div className="shell">

        {/* ── Masthead ── */}
        <header className="ns-masthead">
          <div className="ns-mast-top">
            <span className="ns-mast-side">EST. VALENCIA TOWN &middot; EP.1 ACT.1</span>
            <div className="ns-mast-title">THE VALENCIA TOWN CHRONICLE</div>
            <span className="ns-mast-side ns-mast-right">VOL. CLXXXVII &middot; NO. 187 &middot; FREE</span>
          </div>
          <div className="ns-rule ns-rule-thick" />
          <div className="ns-mast-sub">&ldquo;All The Chaos That&rsquo;s Fit To Print&rdquo;</div>
          <div className="ns-rule" />
        </header>

        {/* ── Headline block ── */}
        <div className="ns-headline-block">
          <div className="ns-kicker">
            EXCLUSIVE &nbsp;&middot;&nbsp; DYNASTY BEAT &nbsp;&middot;&nbsp; SPECIAL REPORT
            &nbsp;&middot;&nbsp; <em>By MUNSHI, Staff Correspondent &nbsp;|&nbsp; TUFF PIGEON, Unavailable</em>
          </div>
          <h2 className="ns-headline">
            LOCAL TEAM CLAIMS DYNASTY STATUS;<br />
            ACCOUNTABILITY STILL AT LARGE
          </h2>
          <p className="ns-deck">
            White is shig. Black is nig. Both are the bird. Valencia Town investigators confirm dynasty is
            &lsquo;pending&rsquo; for fourth consecutive act. tuff pigeon could not be reached for comment.
            tuff pigeon has never been reached for comment.
          </p>
        </div>

        <div className="ns-rule ns-rule-thick" />

        {/* ── 3-column body ── */}
        <div className="ns-body-grid">

          {/* Col 1: Origin story */}
          <div className="ns-col">
            <p className="ns-drop-cap">
              <span className="ns-cap">N</span>ig Shig is a dynasty. <b>White</b> is
              shig &mdash; the bird that drops 30, the carry, the spark. <b>Black</b> is
              nig &mdash; the bird in the cope, the IGL at 187 ping, the soul of the comeback.
              Two phoenixes, one yin-yang, one queue.
            </p>
            <p>
              The dynasty rose from <b>Valencia Town</b> &mdash; once occupied by the
              Lahoris, now liberated, now ours. The plaque is the logo. The throne
              is the lobby. The crown is rotational and Kiwi has not earned it.
            </p>
            <p>
              We do not have a manifesto. We have a group chat. We have one (1)
              functioning crosshair and we share it round-robin. If you queue with
              us, you become the seventh bird. Sorry.
            </p>
            <div className="ns-correction">
              <span className="ns-corr-label">CORRECTION</span>
              Kiwi did not found a kill. Kiwi founded the team. These are different things.
              The Chronicle regrets the confusion. Kiwi does not.
            </div>
          </div>

          {/* Col 2: Logo + pull quote */}
          <div className="ns-col ns-col-center">
            <figure className="ns-logo-box">
              <img src="/assets/logo.jpg" alt="Nig Shig seal" className="ns-logo-img" />
              <figcaption className="ns-img-caption">
                Official Seal of the Nig Shig Dynasty &middot; Valencia Town, est. EP.1
              </figcaption>
            </figure>

            <blockquote className="ns-pull-quote">
              <span className="ns-pq-open">&ldquo;</span>
              <p>
                when Accountability was taking birth, tuff pigeon was out roaming the streets.
              </p>
              <cite className="ns-pq-attr">
                &mdash; Team Founding Record &middot; Filed by Munshi &middot; Contested by nobody
              </cite>
            </blockquote>
          </div>

          {/* Col 3: The Three Pillars */}
          <div className="ns-col">
            <div className="ns-sidebar-head">THE THREE PILLARS</div>
            <div className="ns-sidebar-rule" />
            {PILLARS.map((p, i) => (
              <div key={i} className="ns-pillar">
                <div className="ns-pillar-num">{p.num}</div>
                <div className="ns-pillar-title">{p.title}</div>
                <p className="ns-pillar-body">{p.body}</p>
              </div>
            ))}
            <div className="ns-advert">
              <div className="ns-advert-label">PAID ADVERTISEMENT</div>
              <div className="ns-advert-body">
                <b>SHERIFF &mdash; FOR EVERY OCCASION</b><br />
                &ldquo;Wrong angle? Buy Sheriff.
                Right angle? Buy Sheriff.
                No angle? Still Sheriff.&rdquo;<br />
                <span>— Munshi, Customer for Life</span>
              </div>
            </div>
          </div>
        </div>

        <div className="ns-rule ns-rule-thick" />

        {/* ── Breaking news footer ── */}
        <div className="ns-breaking">
          <span className="ns-breaking-tag">BREAKING</span>
          <div className="ns-breaking-text">
            TUFF PIGEON UNDETECTED FOR THIRD CONSECUTIVE SEASON &nbsp;&middot;&nbsp;
            MUNSHI DENIES SHERIFF PROBLEM, IMMEDIATELY BUYS SHERIFF &nbsp;&middot;&nbsp;
            KIWI COACHING SESSION: UNREQUESTED, STILL ONGOING &nbsp;&middot;&nbsp;
            LOLUMAD PING UPDATE: 187ms &nbsp;&middot;&nbsp;
            FEYR MENTAL RESET: IN PROGRESS &nbsp;&middot;&nbsp;
            ACCOUNTABILITY STATUS: MISSING &nbsp;&middot;&nbsp;
            DYNASTY: PENDING &nbsp;&middot;&nbsp; XUN RAGING: CONFIRMED
          </div>
        </div>

      </div>
    </section>
  )
}
