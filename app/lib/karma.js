// Single source of truth for HACK Karma Points, 10-Stage Evolution Progression,
// and Environmental Attribution (10 Lifetime Karma Points = 1 Tree Funded).

export const KARMA_CONFIG = {
  // Earning & redemption rates remain intentionally disabled until business rules are approved.
  earningEnabled: false,
  earningRatePerCurrencyUnit: null, // Pending approval
  redemptionEnabled: false,
  redemptionCurrencyValuePerPoint: null, // Pending approval
  karmaPerTree: 10,
  treeRatioLabel: "10 KARMA = 1 TREE",
};

export const EVOLUTION_LEVELS = [
  {
    level: 1,
    name: "Abyssal Fin",
    archetype: "DEEP ORIGIN",
    threshold: 250,
    trees: 25,
    description:
      "First awakening beneath the cosmic tide — sensing quiet currents before breaking the surface.",
    artwork: "/evolution/level-01.jpg",
  },
  {
    level: 2,
    name: "Amphiblaze",
    archetype: "THRESHOLD",
    threshold: 500,
    trees: 50,
    description:
      "Moving fluidly between water and air, carrying spark and adaptability onto new terrain.",
    artwork: "/evolution/level-02.jpg",
  },
  {
    level: 3,
    name: "Reptilith",
    archetype: "GROUNDED",
    threshold: 1000,
    trees: 100,
    description:
      "Ancient stone-tempered resilience — observing cycles with calm, unhurried precision.",
    artwork: "/evolution/level-03.jpg",
  },
  {
    level: 4,
    name: "Avian Ember",
    archetype: "BIRD",
    threshold: 2000,
    trees: 200,
    description:
      "Represents freedom, exploration, and transcending boundaries — choices rippling above the canopy toward distant lands.",
    artwork: "/evolution/level-04.jpg",
  },
  {
    level: 5,
    name: "Metamorphix",
    archetype: "SHIFT",
    threshold: 3000,
    trees: 300,
    description:
      "Transformation embraced as a permanent state — outgrowing old shells to test bolder forms.",
    artwork: "/evolution/level-05.jpg",
  },
  {
    level: 6,
    name: "Primate Sage",
    archetype: "INQUIRY",
    threshold: 4000,
    trees: 400,
    description:
      "Curiosity sharpened into craft, shared language, and collective problem-solving.",
    artwork: "/evolution/level-06.jpg",
  },
  {
    level: 7,
    name: "Homo Terraformus",
    archetype: "STEWARD",
    threshold: 5000,
    trees: 500,
    description:
      "Building living shelters in harmony with soil, climate, and planetary memory.",
    artwork: "/evolution/level-07.jpg",
  },
  {
    level: 8,
    name: "Technobotanist",
    archetype: "SYNTHESIS",
    threshold: 7500,
    trees: 750,
    description:
      "Bridging ancient botanical wisdom with clean future instruments and open systems.",
    artwork: "/evolution/level-08.jpg",
  },
  {
    level: 9,
    name: "Cognitron",
    archetype: "HORIZON",
    threshold: 10000,
    trees: 1000,
    description:
      "Expanded perception tracing patterns across species, cultures, and celestial orbits.",
    artwork: "/evolution/level-09.jpg",
  },
  {
    level: 10,
    name: "Gaiaforge",
    archetype: "PINNACLE",
    threshold: 20000,
    trees: 2000,
    description:
      "Complete ecological and creative synthesis — shaping regenerative worlds for future travellers.",
    artwork: "/evolution/level-10.jpg",
  },
];

export const VALID_TRANSACTION_TYPES = [
  "purchase_reward",
  "redemption",
  "promotional_reward",
  "manual_adjustment",
  "refund_reversal",
];

/**
 * Compute authoritative Karma metrics from the transaction ledger.
 * CRITICAL RULE:
 * - Redeeming Karma reduces ONLY availableKarma.
 * - Lifetime Karma NEVER decreases on redemption.
 * - Evolution Level and Trees Funded are calculated strictly from lifetimeKarma.
 */
export function computeKarmaStats(transactions = []) {
  let lifetimeKarma = 0;
  let totalRedeemed = 0;
  let reversals = 0;

  for (const tx of transactions) {
    if (tx.status && tx.status !== "completed" && tx.status !== "credited" && tx.status !== "redeemed") {
      continue;
    }
    const amt = Number(tx.amount) || 0;
    if (tx.type === "redemption") {
      totalRedeemed += Math.abs(amt);
    } else if (tx.type === "refund_reversal") {
      reversals += Math.abs(amt);
    } else if (amt > 0) {
      lifetimeKarma += amt;
    } else if (amt < 0 && tx.type === "manual_adjustment") {
      reversals += Math.abs(amt);
    }
  }

  const netEarned = Math.max(0, lifetimeKarma - reversals);
  const availableKarma = Math.max(0, netEarned - totalRedeemed);
  const treesFunded = Math.floor(netEarned / KARMA_CONFIG.karmaPerTree);

  return {
    availableKarma,
    lifetimeKarma: netEarned,
    totalRedeemed,
    treesFunded,
  };
}

/**
 * Compute Evolution progression strictly from lifetimeKarma (never availableKarma).
 */
export function computeEvolutionState(lifetimeKarma = 0) {
  const safeKarma = Math.max(0, Number(lifetimeKarma) || 0);
  let currentLevel = null;

  for (const lvl of EVOLUTION_LEVELS) {
    if (safeKarma >= lvl.threshold) {
      currentLevel = lvl;
    } else {
      break;
    }
  }

  // Before Level 1 (0–249 Lifetime Karma)
  if (!currentLevel) {
    const nextLevel = EVOLUTION_LEVELS[0];
    const progressPercent = Math.min(100, Math.round((safeKarma / nextLevel.threshold) * 100));
    return {
      hasStartedLevel: false,
      currentLevel: null,
      nextLevel,
      progressPercent,
      karmaToNext: Math.max(0, nextLevel.threshold - safeKarma),
      isMaxLevel: false,
    };
  }

  // Level 10 reached
  if (currentLevel.level >= EVOLUTION_LEVELS.length) {
    return {
      hasStartedLevel: true,
      currentLevel,
      nextLevel: null,
      progressPercent: 100,
      karmaToNext: 0,
      isMaxLevel: true,
    };
  }

  const nextLevel = EVOLUTION_LEVELS[currentLevel.level]; // 0-indexed next level
  const span = nextLevel.threshold - currentLevel.threshold;
  const gained = safeKarma - currentLevel.threshold;
  const progressPercent = Math.max(0, Math.min(100, Math.round((gained / span) * 100)));

  return {
    hasStartedLevel: true,
    currentLevel,
    nextLevel,
    progressPercent,
    karmaToNext: Math.max(0, nextLevel.threshold - safeKarma),
    isMaxLevel: false,
  };
}

/**
 * Compute Environmental Attribution strictly from lifetimeKarma.
 * Does NOT claim unverified physical planting or carbon offsets.
 */
export function computeEnvironmentalImpact(lifetimeKarma = 0) {
  const safeKarma = Math.max(0, Number(lifetimeKarma) || 0);
  const treesFunded = Math.floor(safeKarma / KARMA_CONFIG.karmaPerTree);
  const remainder = safeKarma % KARMA_CONFIG.karmaPerTree;
  const nextMilestone =
    EVOLUTION_LEVELS.find((l) => l.trees > treesFunded)?.trees || 2000;

  return {
    treesFunded,
    treesPlanted: null, // Populated only when planting partner API is integrated
    treesVerified: null, // Populated only when planting partner API is integrated
    karmaPerTree: KARMA_CONFIG.karmaPerTree,
    karmaToNextTree: remainder === 0 ? KARMA_CONFIG.karmaPerTree : KARMA_CONFIG.karmaPerTree - remainder,
    nextMilestone,
    partnerIntegrationStatus: "pending_partner_integration",
  };
}
