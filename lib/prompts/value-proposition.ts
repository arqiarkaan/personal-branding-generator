import type { UserProfile } from "@/types/brand";

export function generateValuePropositionPrompt(userData: UserProfile): string {
  const {
    major,
    technicalSkills,
    softSkills,
    achievements,
    careerGoals,
    targetIndustry,
    values,
  } = userData;

  return `Anda adalah seorang personal branding expert yang mengkhususkan diri dalam menciptakan unique value proposition (UVP) untuk profesional muda di pasar kerja Indonesia.

Buatkan personal value proposition untuk profil berikut:

**Latar Belakang:**
- Jurusan: ${major}

**Keahlian:**
- Teknis: ${technicalSkills.join(", ") || "Tidak disebutkan"}
- Soft Skills: ${softSkills.join(", ") || "Tidak disebutkan"}

**Pencapaian:**
${achievements.length > 0 ? achievements.map((a) => `- ${a}`).join("\n") : "- Tidak disebutkan"}

**Tujuan Karir:**
${careerGoals || "Tidak disebutkan"}

**Industri Target:**
${targetIndustry || "Tidak disebutkan"}

**Nilai-nilai yang Dipegang:**
${values.join(", ") || "Tidak disebutkan"}

**Instruksi:**
1. Tulis UVP dalam Bahasa Indonesia
2. Panjang: 2-3 kalimat (maksimal 50 kata)
3. Harus menjawab:
   - APA yang Anda tawarkan
   - SIAPA target/audiens Anda
   - BAGAIMANA cara unik Anda memberikan value
   - MENGAPA Anda berbeda dari yang lain
4. Gunakan formula: "Saya membantu [target] untuk [outcome] melalui [unique approach/capability]"
5. Karakteristik UVP yang baik:
   - Spesifik, bukan generik
   - Menyebutkan kombinasi unik keahlian
   - Relevan dengan industri target
   - Menunjukkan impact, bukan hanya aktivitas
6. Hindari klaim yang tidak dapat dibuktikan

**Contoh format (jangan copy):**
"Saya membantu startup teknologi mengoptimalkan product development melalui kombinasi keahlian data analytics dan design thinking, membawa perspektif fresh graduate yang mengerti kebutuhan Gen-Z users."

**Format Output:**
Hanya tulis UVP-nya saja, 2-3 kalimat, tanpa judul atau penjelasan tambahan.`;
}
