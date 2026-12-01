export const INITIAL_MEDICATIONS = [
  {
    id: "1",
    name: "Warfarin",
    dosage: "5mg",
    type: "Prescription",
    frequency: "Morning",
    notes: "Take with full glass of water",
  },
  {
    id: "2",
    name: "Vitamin K",
    dosage: "100mcg",
    type: "Supplement",
    frequency: "Morning",
    notes: "Daily multivitamin component",
  },
  {
    id: "3",
    name: "Calcium",
    dosage: "600mg",
    type: "Supplement",
    frequency: "Noon",
    notes: "Bone strength supplement",
  },
  {
    id: "4",
    name: "Iron",
    dosage: "65mg",
    type: "Supplement",
    frequency: "Noon",
    notes: "Take for mild anemia",
  },
  {
    id: "5",
    name: "Metformin",
    dosage: "500mg",
    type: "Prescription",
    frequency: "Evening",
    notes: "Take after dinner",
  },
  {
    id: "6",
    name: "Melatonin",
    dosage: "3mg",
    type: "Supplement",
    frequency: "Bedtime",
    notes: "Take 30 mins before sleep",
  },
  {
    id: "7",
    name: "Magnesium",
    dosage: "400mg",
    type: "Supplement",
    frequency: "Evening",
    notes: "Supports muscle and nerve function",
  },
  {
    id: "8",
    name: "Zinc",
    dosage: "25mg",
    type: "Supplement",
    frequency: "Morning",
    notes: "Supports immune function",
  },
];

export const KNOWN_INTERACTIONS = [
  {
    pair: ["Warfarin", "Vitamin K"],
    severity: "High",
    title: "Severe Anticoagulant Blockade",
    description:
      "Vitamin K interferes with the blood-thinning effects of Warfarin (Coumadin), potentially increasing clotting risk.",
    action:
      "Consult doctor before combining. Keep Vitamin K intake consistent.",
  },
  {
    pair: ["Calcium", "Iron"],
    severity: "Moderate",
    title: "Reduced Absorption Timing Conflict",
    description:
      "Calcium binds with Iron supplements in the digestive tract, blocking Iron absorption.",
    action: "Separate dosages by at least 2 hours.",
  },
  {
    pair: ["Magnesium", "Levothyroxine"],
    severity: "Moderate",
    title: "Thyroid Medication Binding",
    description:
      "Magnesium can reduce the absorption of Levothyroxine (Synthroid).",
    action: "Take Levothyroxine at least 4 hours before or after Magnesium.",
  },
  {
    pair: ["Aspirin", "Ginkgo Biloba"],
    severity: "High",
    title: "Increased Bleeding Risk",
    description:
      "Both Aspirin and Ginkgo Biloba inhibit blood clotting, significantly raising risk of internal bleeding.",
    action: "Do not combine without direct physician supervision.",
  },
  {
    pair: ["Lisinopril", "Potassium"],
    severity: "High",
    title: "Hyperkalemia Risk",
    description:
      "ACE inhibitors like Lisinopril retain potassium in the body. Extra potassium supplements can cause dangerous heart rhythms.",
    action: "Avoid high-dose potassium supplements unless prescribed.",
  },
];

export function checkInteractions(medList) {
  const warnings = [];
  const activeNames = medList.map((m) => m.name.trim().toLowerCase());

  KNOWN_INTERACTIONS.forEach((rule) => {
    const itemA = rule.pair[0].toLowerCase();
    const itemB = rule.pair[1].toLowerCase();

    const matchesA = activeNames.filter((n) => n.includes(itemA));
    const matchesB = activeNames.filter((n) => n.includes(itemB));

    if (matchesA.length > 0 && matchesB.length > 0) {
      warnings.push({
        ...rule,
        id: `${rule.pair[0]}-${rule.pair[1]}`,
        detected: [rule.pair[0], rule.pair[1]],
      });
    }
  });

  return warnings;
}
