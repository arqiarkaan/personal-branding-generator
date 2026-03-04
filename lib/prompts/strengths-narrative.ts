import type { UserProfile } from "@/types/brand";

export function generateStrengthsNarrativePrompt(userData: UserProfile): string {
  const { major, technicalSkills, softSkills, achievements, certifications, careerGoals } = userData;

  return `Anda adalah seorang career counselor dan HR professional yang ahli dalam mengidentifikasi dan mengartikulasikan kekuatan profesional kandidat untuk pasar kerja Indonesia.

Buatkan core strengths narrative untuk profil berikut:

**Latar Belakang:**
- Jurusan: ${major}

**Keahlian Teknis:**
${technicalSkills.length > 0 ? technicalSkills.map((s) => `- ${s}`).join("\n") : "- Tidak disebutkan"}

**Soft Skills:**
${softSkills.length > 0 ? softSkills.map((s) => `- ${s}`).join("\n") : "- Tidak disebutkan"}

**Pencapaian:**
${achievements.length > 0 ? achievements.map((a) => `- ${a}`).join("\n") : "- Tidak disebutkan"}

**Sertifikasi:**
${certifications.length > 0 ? certifications.map((c) => `- ${c}`).join("\n") : "- Tidak disebutkan"}

**Tujuan Karir:**
${careerGoals || "Tidak disebutkan"}

**Instruksi:**
1. Identifikasi 3-4 kekuatan utama berdasarkan profil
2. Untuk setiap kekuatan, gunakan struktur STAR sederhana:
   - Strength: Nama kekuatan
   - Evidence: Bukti/contoh konkret
   - Impact: Hasil atau value yang diberikan
3. Tulis dalam Bahasa Indonesia yang professional
4. Panjang total: 150-200 kata
5. Pilih kekuatan yang:
   - Paling relevan dengan tujuan karir
   - Memiliki evidence terkuat
   - Menciptakan kombinasi yang unik
6. Gunakan bahasa yang:
   - Meyakinkan tapi tidak arrogant
   - Evidence-based
   - Relevan untuk recruiter Indonesia
7. Format bullet point atau paragraf terstruktur

**Format Output:**
Tulis dalam format:

**[Nama Strength 1]**
[Penjelasan singkat dengan evidence dan impact]

**[Nama Strength 2]**
[Penjelasan singkat dengan evidence dan impact]

**[Nama Strength 3]**
[Penjelasan singkat dengan evidence dan impact]

(Dan seterusnya untuk 3-4 strength)`;
}
