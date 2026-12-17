export function createPerfGovernor(software=false) {
  const lowHardware = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;
  let tier = lowHardware ? 'low' : software ? 'medium' : 'high';
  let emaMs = 16.0;
  let slowFrames = 0;

  function maxDpr() {
    const raw = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    if (tier === 'high') return Math.min(raw, 1.75);
    if (tier === 'medium') return Math.min(raw, 1.25);
    return 1.0;
  }

  function sample(dtMs, onTierChange) {
    if (dtMs <= 0 || dtMs > 250) return;
    emaMs = emaMs * 0.92 + dtMs * 0.08;

    if (tier === 'high' && emaMs > 20.5) {
      slowFrames++;
      if (slowFrames > 45) {
        tier = 'medium';
        slowFrames = 0;
        onTierChange(tier);
      }
    } else if (tier === 'medium' && emaMs > 27.5) {
      slowFrames++;
      if (slowFrames > 45) {
        tier = 'low';
        slowFrames = 0;
        onTierChange(tier);
      }
    } else {
      slowFrames = Math.max(0, slowFrames - 1);
    }
  }

  return {
    get tier() { return tier; },
    maxDpr,
    sample,
  };
}
