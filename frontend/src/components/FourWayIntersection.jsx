import React, { useMemo, useEffect, useState, useRef } from 'react';

function FourWayIntersection({ times }) {
  const t = times || { north: 0, south: 0, west: 0, east: 0 };

  // Per-phase directions and their timings for combinations of directions
  const phases = useMemo(() => {
    const north = Math.max(0, parseInt(t.north || 0, 10));
    const south = Math.max(0, parseInt(t.south || 0, 10));
    const east = Math.max(0, parseInt(t.east || 0, 10));
    const west = Math.max(0, parseInt(t.west || 0, 10));
    // Define four different combinations of directions with their timings
    return [
      [['north'], north], // N only
      [['east'], east],   // E only
      [['south'], south], // S only
      [['west'], west],   // W only
    ];
  }, [t]);

  const [phaseIdx, setPhaseIdx] = useState(0);
  const [remaining, setRemaining] = useState(phases[0][1] || 0);
  const [paused, setPaused] = useState(false);
  const [interphase, setInterphase] = useState(false); // all red
  const timerRef = useRef(null);
  const audioCtxRef = useRef(null);

  const ensureAudio = () => {
    if (!audioCtxRef.current) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtxRef.current = new Ctx();
    }
    return audioCtxRef.current;
  };

  const playTone = (freq = 880, ms = 120) => {
    const ctx = ensureAudio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ms / 1000);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + ms / 1000 + 0.02);
  };

  useEffect(() => {
    // Reset cycle on new times
    setPhaseIdx(0);
    setRemaining(phases[0][1] || 0);
    setInterphase(false);
  }, [phases]);

  useEffect(() => {
    if (paused) { if (timerRef.current) clearInterval(timerRef.current); return; }
    if (!phases.some(([, s]) => s > 0)) return; // nothing to cycle
    if (timerRef.current) clearInterval(timerRef.current);
    const intervalMs = 1000;
    timerRef.current = setInterval(() => {
      setRemaining(r => {
        if (interphase) {
          if (r > 1) return r - 1;
          setInterphase(false);
          playTone(660, 80); // green start
          return phases[phaseIdx][1] || 0;
        }
        if (r > 1) return r - 1;
        // enter brief all-red interphase (2s)
        setInterphase(true);
        playTone(440, 80); // amber
        // advance to next non-zero phase
        let next = (phaseIdx + 1) % phases.length;
        for (let i = 0; i < phases.length && phases[next][1] === 0; i++) {
          next = (next + 1) % phases.length;
        }
        setPhaseIdx(next);
        return 2; // interphase seconds
      });
    }, intervalMs);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phaseIdx, phases, paused, interphase]);

  const activeKeys = interphase ? [] : (phases[phaseIdx]?.[0] || []);
  const isActive = (key) => activeKeys.includes(key);
  const stateClass = (key) => {
    if (interphase) return ' state-amber';
    return isActive(key) ? ' state-green' : ' state-red';
  };
  const cls = (key, base) => base + (isActive(key) ? ' active' : '') + stateClass(key);
  const signal = (key) => {
    if (interphase) return 'amber';
    return isActive(key) ? 'green' : 'red';
  };

  const labelFor = (key, total) => (isActive(key) ? `${remaining}s` : `${total}s`);

  const totalActive = phases[phaseIdx]?.[1] || 0;
  const progress = totalActive > 0 && isFinite(totalActive) ? Math.min(100, Math.max(0, Math.round(((totalActive - remaining) / totalActive) * 100))) : 0;

  const getCountFor = (dir) => {
    const val = Math.max(0, parseInt(t[dir] || 0, 10));
    return Math.min(7, Math.max(3, Math.round(val / 10)));
  };

  const renderFlow = (dir) => {
    // Map direction to base animation and lane so flows are in different lanes
    const map = {
      north: { base: 'v-s', lane: 'l1' }, // N -> S top to bottom on lane 1
      south: { base: 'v-n', lane: 'l2' }, // S -> N bottom to top on lane 2
      west:  { base: 'v-e', lane: 'l1' }, // W -> E left to right on lane 1
      east:  { base: 'v-w', lane: 'l2' }, // E -> W right to left on lane 2
    };
    const { base, lane } = map[dir] || { base: '', lane: '' };
    const n = getCountFor(dir);
    const vehicles = ['🚗','🛵','🚕','🚙','🚛','🚌','🚓'];
    const delays = ['', 'delay1', 'delay2', 'delay3', 'delay4'];
    const speeds = ['speed1','speed2','speed3'];
    return (
      <>
        {Array.from({ length: n }).map((_, i) => (
          <span
            key={`${dir}-${i}`}
            className={`vehicle-small ${base} ${lane} ${delays[i % delays.length]} ${speeds[i % speeds.length]}`}
            aria-hidden
          >{vehicles[i % vehicles.length]}</span>
        ))}
      </>
    );
  };

  return (
    <div className="fourway card">
      <h2>Intersection</h2>
      <div className="fourway__wrap">
        <div className="building building-n">🏢</div>
        <div className="building building-s">🏢</div>
        <div className="building building-w">🏢</div>
        <div className="building building-e">🏢</div>
        <div className="building building-n">🏢</div>
        <div className="building building-s">🏢</div>
        <div className="building building-w">🏢</div>
        <div className="building building-e">🏢</div>🏡
        <div className="building building-w">🏡</div>
        <div className="building building-w">🏡</div>
        <div className="building building-w">🏡</div>
        <div className="building building-w">🏡</div>

        <div className="center-info">
          <div className="center-ring">
            {(() => {
              const r = 28; const c = 2 * Math.PI * r;
              const p = interphase ? 0 : progress;
              const offset = c * (1 - (p / 100));
              return (
                <svg width="70" height="70" viewBox="0 0 70 70" aria-hidden>
                  <circle cx="35" cy="35" r={r} className="ring-bg" />
                  <circle cx="35" cy="35" r={r} className={`ring-fg ${interphase ? 'amber' : 'green'}`} style={{ strokeDasharray: c, strokeDashoffset: offset }} />
                </svg>
              );
            })()}
            <div className="center-time">{interphase ? '—' : `${remaining}s`}</div>
          </div>
          <div className={`center-signal ${interphase ? 'amber' : 'green'}`}></div>
          <div className="muted" style={{ fontSize: 12 }}>
            {activeKeys.includes('north') && 'N → S '}
            {activeKeys.includes('south') && 'S → N '}
            {activeKeys.includes('east') && 'E → W '}
            {activeKeys.includes('west') && 'W → E '}
            {!activeKeys.length && 'Interphase'}
          </div>
        </div>
        <div className={cls('north','road road-n')}>
          <div className={`signal ${signal('north')}`} />
          <div className="head head-n">
            <span className={`lamp ${signal('north')==='red'?'on':''} red`} />
            <span className={`lamp ${signal('north')==='amber'?'on':''} amber`} />
            <span className={`lamp ${signal('north')==='green'?'on':''} green`} />
          </div>
          <span>N</span><b>{labelFor('north', t.north)}</b>
          {isActive('north') && renderFlow('north')}
        </div>
        <div className={cls('south','road road-s')}>
          <div className={`signal ${signal('south')}`} />
          <div className="head head-s">
            <span className={`lamp ${signal('south')==='red'?'on':''} red`} />
            <span className={`lamp ${signal('south')==='amber'?'on':''} amber`} />
            <span className={`lamp ${signal('south')==='green'?'on':''} green`} />
          </div>
          <span>S</span><b>{labelFor('south', t.south)}</b>
          {isActive('south') && renderFlow('south')}
        </div>
        <div className={cls('west','road road-w')}>
          <div className={`signal ${signal('west')}`} />
          <div className="head head-w">
            <span className={`lamp ${signal('west')==='red'?'on':''} red`} />
            <span className={`lamp ${signal('west')==='amber'?'on':''} amber`} />
            <span className={`lamp ${signal('west')==='green'?'on':''} green`} />
          </div>
          <span>W</span><b>{labelFor('west', t.west)}</b>
          {isActive('west') && renderFlow('west')}
        </div>
        <div className={cls('east','road road-e')}>
          <div className={`signal ${signal('east')}`} />
          <div className="head head-e">
            <span className={`lamp ${signal('east')==='red'?'on':''} red`} />
            <span className={`lamp ${signal('east')==='amber'?'on':''} amber`} />
            <span className={`lamp ${signal('east')==='green'?'on':''} green`} />
          </div>
          <span>E</span><b>{labelFor('east', t.east)}</b>
          {isActive('east') && renderFlow('east')}
        </div>
        <div className="center" />
      </div>
      <div className="timeline">
        <div className="timeline__bar" style={{ width: `${progress}%` }} />
      </div>
      <div className="row gap" style={{ marginTop: 10 }}>
        <button type="button" onClick={() => setPaused(p => !p)}>{paused ? 'Resume' : 'Pause'}</button>
        <button type="button" onClick={() => { setInterphase(true); setRemaining(2); setPhaseIdx(i => (i + 1) % phases.length); }}>Next</button>
      </div>
      <p className="muted">Green highlights active group (NS or EW). Amber indicates a brief all-red interphase.</p>
    </div>
  );
}

export default FourWayIntersection;
