import { NextResponse } from 'next/server';

// Pre-loaded donor candidate registry representing standard clinical database metrics
const donorRegistry = [
  {
    id: "DON-0294",
    name: "Aravind S.",
    age: 28,
    gender: "Male",
    bloodGroup: "O-",
    organType: "Kidney",
    location: "Mumbai HQ",
    hlaMarkers: ["A*02", "B*07", "DRB1*15"],
    hemoglobin: 14.8,
    bmi: 22.4,
    status: "Ready",
    phone: "+91 98234 10294"
  },
  {
    id: "DON-9403",
    name: "Meera K.",
    age: 34,
    gender: "Female",
    bloodGroup: "A+",
    organType: "Kidney",
    location: "London Center",
    hlaMarkers: ["A*01", "B*08", "DRB1*03"],
    hemoglobin: 13.2,
    bmi: 21.8,
    status: "Ready",
    phone: "+44 7700 900403"
  },
  {
    id: "DON-1029",
    name: "Hassan A.",
    age: 41,
    gender: "Male",
    bloodGroup: "B+",
    organType: "Whole Blood",
    location: "Dubai Medical Zone",
    hlaMarkers: ["A*03", "B*35", "DRB1*01"],
    hemoglobin: 15.6,
    bmi: 24.1,
    status: "Ready",
    phone: "+971 50 102 9384"
  },
  {
    id: "DON-3849",
    name: "Sarah T.",
    age: 25,
    gender: "Female",
    bloodGroup: "O-",
    organType: "Whole Blood",
    location: "Mumbai HQ",
    hlaMarkers: ["A*02", "B*44", "DRB1*04"],
    hemoglobin: 12.9,
    bmi: 19.5,
    status: "On-Call",
    phone: "+91 98450 38492"
  },
  {
    id: "DON-8472",
    name: "John D.",
    age: 52,
    gender: "Male",
    bloodGroup: "AB+",
    organType: "Liver",
    location: "Singapore Hub",
    hlaMarkers: ["A*24", "B*52", "DRB1*12"],
    hemoglobin: 14.1,
    bmi: 26.5,
    status: "Ready",
    phone: "+65 9123 8472"
  },
  {
    id: "DON-2048",
    name: "Priyanka N.",
    age: 30,
    gender: "Female",
    bloodGroup: "O+",
    organType: "Kidney",
    location: "Mumbai HQ",
    hlaMarkers: ["A*02", "B*07", "DRB1*15"],
    hemoglobin: 13.5,
    bmi: 23.2,
    status: "Ready",
    phone: "+91 99341 20485"
  },
  {
    id: "DON-5720",
    name: "Rajesh P.",
    age: 38,
    gender: "Male",
    bloodGroup: "B-",
    organType: "Whole Blood",
    location: "Mumbai HQ",
    hlaMarkers: ["A*03", "B*35", "DRB1*01"],
    hemoglobin: 15.0,
    bmi: 25.0,
    status: "Ready",
    phone: "+91 91720 57201"
  },
  {
    id: "DON-6831",
    name: "Emily W.",
    age: 29,
    gender: "Female",
    bloodGroup: "O-",
    organType: "Liver",
    location: "London Center",
    hlaMarkers: ["A*01", "B*08", "DRB1*03"],
    hemoglobin: 13.0,
    bmi: 20.8,
    status: "On-Call",
    phone: "+44 7700 900831"
  }
];

// Helper to determine ABO compatibility scoring
function checkBloodCompatibility(donorGroup: string, patientGroup: string): number {
  if (donorGroup === patientGroup) return 40; // Perfect match

  // Universal donor rules
  if (donorGroup === "O-") return 25; // Compatible with everyone

  // Universal recipient rules
  if (patientGroup === "AB+") return 25; // Compatible with all donors

  // Standard ABO group compatible matches
  if (patientGroup === "A+") {
    if (["A-", "O+"].includes(donorGroup)) return 25;
  }
  if (patientGroup === "B+") {
    if (["B-", "O+"].includes(donorGroup)) return 25;
  }
  if (patientGroup === "AB-") {
    if (["A-", "B-", "O-"].includes(donorGroup)) return 25;
  }

  return 0; // Incompatible
}

export async function GET() {
  return NextResponse.json({ success: true, donors: donorRegistry });
}

export async function POST(request: Request) {
  try {
    const patient = await request.json();

    const matches = donorRegistry.map((donor) => {
      let score = 0;

      // 1. ABO Blood Compatibility (Max 40 pts)
      const bloodScore = checkBloodCompatibility(donor.bloodGroup, patient.bloodGroup);
      score += bloodScore;

      // 2. Organ Type Compatibility (Max 20 pts)
      const organScore = donor.organType.toLowerCase() === patient.organType.toLowerCase() ? 20 : 0;
      score += organScore;

      // 3. HLA / Tissue Compatibility (Max 15 pts)
      // Check count of matching HLA alleles
      const patientHLA = patient.hlaMarkers || ["A*02", "B*07", "DRB1*15"];
      const hlaMatchCount = donor.hlaMarkers.filter(marker => patientHLA.includes(marker)).length;
      const hlaScore = (hlaMatchCount / 3) * 15;
      score += hlaScore;

      // 4. Geographic Proximity (Max 10 pts)
      const isLocal = donor.location.toLowerCase() === patient.hospitalLocation.toLowerCase();
      const geoScore = isLocal ? 10 : 2; // local gets full score, remote requires cross-border transfer
      const distance = isLocal ? Math.floor(Math.random() * 20) + 2 : Math.floor(Math.random() * 5000) + 1200;
      score += geoScore;

      // 5. Physiological Age/BMI Delta (Max 10 pts)
      const ageDelta = Math.abs(donor.age - parseInt(patient.age || "30"));
      const ageScore = ageDelta <= 15 ? 5 : Math.max(0, 5 - (ageDelta - 15) * 0.2);
      score += ageScore;

      const pHeight = parseFloat(patient.height || "170") / 100;
      const pWeight = parseFloat(patient.weight || "70");
      const patientBMI = pWeight / (pHeight * pHeight);
      const bmiDelta = Math.abs(donor.bmi - patientBMI);
      const bmiScore = bmiDelta <= 5 ? 5 : Math.max(0, 5 - (bmiDelta - 5) * 0.5);
      score += bmiScore;

      // 6. Hemoglobin and Status Vitals (Max 5 pts)
      const healthScore = donor.hemoglobin >= 12.5 && donor.status === "Ready" ? 5 : 3;
      score += healthScore;

      // Normalize match score to integer percentage
      const finalScore = Math.min(100, Math.round(score));

      return {
        id: donor.id,
        name: donor.name,
        age: donor.age,
        gender: donor.gender,
        bloodGroup: donor.bloodGroup,
        organType: donor.organType,
        location: donor.location,
        hlaMatch: `${hlaMatchCount}/3 Markers`,
        distance: `${distance} km`,
        status: donor.status,
        successProbability: `${Math.round(finalScore * 0.95)}%`,
        score: finalScore,
        phone: donor.phone.replace(/(\+\d+\s\d{2})\d+(\d{3})/, "$1*** **$2") // Mask sensitive contact details
      };
    });

    // Sort matches descending by compatibility score
    const rankedMatches = matches.sort((a, b) => b.score - a.score);

    return NextResponse.json({ success: true, matches: rankedMatches });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to process match query' }, { status: 400 });
  }
}
