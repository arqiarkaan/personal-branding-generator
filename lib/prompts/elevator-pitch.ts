import type { UserProfile } from "@/types/brand";

export function generateElevatorPitchPrompt(userData: UserProfile): string {
  const {
    university,
    major,
    degreeLevel,
    technicalSkills,
    softSkills,
    achievements,
    careerGoals,
    targetIndustry,
  } = userData;

  return `Anda adalah seorang communication specialist dan public speaking coach yang ahli dalam membantu profesional muda Indonesia menyusun pitch yang memorable.

Buatkan elevator pitch 30-detik untuk profil berikut:

**Latar Belakang:**
- Universitas: ${university}
- Jurusan: ${major}
- Jenjang: ${degreeLevel}

**Keahlian Utama:**
- Teknis: ${technicalSkills.slice(0, 3).join(", ") || "Tidak disebutkan"}
- Soft Skills: ${softSkills.slice(0, 3).join(", ") || "Tidak disebutkan"}

**Pencapaian Unggulan:**
${achievements.length > 0 ? achievements[0] : "Tidak disebutkan"}

**Tujuan Karir:**
${careerGoals || "Tidak disebutkan"}

**Industri Target:**
${targetIndustry || "Tidak disebutkan"}

**Instruksi:**
1. Tulis pitch dalam Bahasa Indonesia yang conversational dan natural
2. Durasi: sekitar 30 detik saat diucapkan (~75-90 kata)
3. Struktur:
   - Hook: Pernyataan pembuka yang attention-grabbing
   - Value: Apa yang Anda tawarkan dan apa keunikan Anda
   - Evidence: Satu pencapaian atau keahlian yang relevan
   - CTA: Call-to-action yang jelas namun tidak pushy
4. Gunakan bahasa yang:
   - Mudah diucapkan dan didengar
   - Authentic dan tidak scripted
   - Professional namun approachable
5. Hindari:
   - Kalimat terlalu panjang
   - Jargon teknis yang tidak umum
   - Klaim berlebihan
6. Cocok untuk situasi networking, job fair, atau interview singkat

**Format Output:**
Hanya tulis pitch-nya saja, dalam 1-2 paragraf, tanpa judul atau penjelasan tambahan.`;
}
