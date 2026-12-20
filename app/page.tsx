import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import LogoutButton from '@/components/LogoutButton';

export default async function HomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <main className="tosic">

      {/* Corner links */}
      <nav className="corner">
        {user ? (
          <LogoutButton />
        ) : (
          <Link href="/login">log in</Link>
        )}
        <Link href="/calculator/profiler">{user ? 'launch app' : 'quick start'}</Link>
      </nav>

      <div className="page">

        {/* Hero logo — the only colour on the page */}
        <div className="logo">
          <svg role="img" aria-label="fueling sense logo" width="120" height="120" viewBox="0 0 120 120">
            <rect x="0" y="14" width="120" height="36" fill="#00a3ff" />
            <rect x="0" y="70" width="120" height="36" fill="#00a3ff" />
          </svg>
          <p className="wordmark">fueling<br />sense</p>
        </div>

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <h1>train and fuel based on your physiology — not guesswork</h1>

        {/* <img className="hero-photo" ... /> only once Graeme supplies a photo */}

        <p>a structured field test — on the bike or on foot, no account needed.</p>
        <p>estimate your metabolic profile.</p>
        <p>turn it into sport-specific training zones, substrate utilisation models, and race-day fueling strategy.</p>

        <p className="actions">
          <Link href="/calculator/profiler">cycling profiler →</Link>
          <Link href="/calculator/running-profiler">running profiler →</Link>
        </p>

        {/* ── Journey ───────────────────────────────────────────────────── */}
        <p className="meta eyebrow">the system</p>
        <h2>from test to race-day execution</h2>

        {/* Step 1 — Profile */}
        <p><b>1. profile.</b> estimate your metabolic profile.</p>
        <p>a short, structured field test.</p>
        <p>estimate your metabolic fingerprint — for cycling or running.</p>
        <ul>
          <li>VO2max (ml/kg/min)</li>
          <li>VLamax (mmol/L/s)</li>
          <li>metabolic thresholds (LT1 · LT2)</li>
          <li>personalised training zones</li>
        </ul>
        <p>&ldquo;understand what your engine can produce&rdquo;</p>
        <p className="actions">
          <Link href="/calculator/profiler">cycling profiler →</Link>
          <Link href="/calculator/running-profiler">running profiler →</Link>
        </p>

        {/* Step 2 — Understand */}
        <p className="step"><b>2. understand.</b> see your physiology.</p>
        <p>go beyond raw numbers.</p>
        <p>see where your aerobic and anaerobic thresholds actually sit.</p>
        <ul>
          <li>LT1 — aerobic threshold</li>
          <li>LT2 — anaerobic threshold</li>
          <li>personalised training zones</li>
          <li>export your profile as a PDF</li>
        </ul>
        <p>&ldquo;train with precision instead of guesswork&rdquo;</p>
        <p className="actions">
          <Link href="/calculator/profiler">see your thresholds →</Link>
        </p>

        {/* Step 3 — Fueling */}
        <p className="step"><b>3. fuel.</b> model your fueling strategy.</p>
        <p>race nutrition modelled on your actual metabolism — for cycling and running.</p>
        <p>not population averages.</p>
        <ul>
          <li>CHO demand at race intensity</li>
          <li>substrate utilisation curves</li>
          <li>glucose–fructose strategy</li>
          <li>complete race fueling plan</li>
        </ul>
        <p>&ldquo;fuel the work your body actually requires&rdquo;</p>
        <p className="actions">
          <Link href="/calculator/fueling">open the fueling calculator →</Link>
        </p>

        {/* ── Connection ────────────────────────────────────────────────── */}
        <p className="meta eyebrow">why it matters</p>
        <h2>your physiology determines everything</h2>

        <p><b>training.</b> your zones define which energy systems you develop — and which you leave undertrained.</p>
        <p><b>pacing.</b> your thresholds define the intensity you can actually sustain across hours of racing.</p>
        <p><b>fueling.</b> your metabolism defines how much carbohydrate you oxidise — and how much you need to take in.</p>
        <p>&ldquo;when these align, performance follows.&rdquo;</p>

        {/* ── Race Execution ────────────────────────────────────────────── */}
        <p className="meta eyebrow">race day</p>
        <h2>turn insight into race-day performance</h2>

        <p><b>pace to your threshold.</b> hold intensity based on your lactate threshold — the effort you can actually sustain, derived from your own physiology.</p>
        <p><b>model the real demand.</b> estimate the carbohydrate your body oxidises at race intensity. use that as the basis for your fueling strategy, not a generic rule.</p>
        <p><b>avoid the two big mistakes.</b> overpacing and underfueling compound each other. accurate models of both give you better decision support on race day.</p>
        <p>&ldquo;execute your race with confidence.&rdquo;</p>

        <div className="pager">
          <Link href="/calculator/profiler">start with cycling profiler →</Link>
          <Link href="/calculator/running-profiler">start with running profiler →</Link>
        </div>

        {/* ── Trust ─────────────────────────────────────────────────────── */}
        <p className="meta trust">
          physiology-driven model · validated against leading metabolic systems
          {' · '}
          <Link href="/support">support</Link>
        </p>

      </div>
    </main>
  );
}
