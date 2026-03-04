import type { UserProfile } from "@/types/brand";

export function generateLinkedInBioPrompt(userData: UserProfile): string {
  const {
    university,
    major,
    degreeLevel,
    technicalSkills,
    softSkills,
    achievements,
    certifications,
    careerGoals,
    interests,
    values,
  } = userData;

  return `Anda adalah seorang ahli personal branding dan career coach profesional yang mengkhususkan diri dalam membantu mahasiswa dan fresh graduate Indonesia membangun profil profesional mereka.

Buatkan LinkedIn bio profesional untuk profil berikut:

**Latar Belakang Akademik:**
- Universitas: ${university}
- Jurusan: ${major}
- Jenjang: ${degreeLevel}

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

**Minat:**
${interests.length > 0 ? interests.map((i) => `- ${i}`).join("\n") : "- Tidak disebutkan"}

**Nilai-nilai:**
${values.length > 0 ? values.map((v) => `- ${v}`).join("\n") : "- Tidak disebutkan"}

**Instruksi:**
1. Tulis bio dalam Bahasa Indonesia yang profesional namun hangat
2. Gunakan sudut pandang orang pertama (saya)
3. Panjang: 150-200 kata
4. Sertakan:
   - Hook yang menarik di awal
   - Latar belakang pendidikan
   - Keahlian utama dengan konteks
   - Pencapaian signifikan (jika ada)
   - Passion dan tujuan karir
   - Call-to-action yang subtle
5. Gunakan kata kerja aktif dan bahasa yang meyakinkan
6. Hindari klise dan jargon berlebihan
7. Sesuaikan tone untuk budaya profesional Indonesia

**Format Output:**
Hanya tulis bio-nya saja, tanpa judul atau penjelasan tambahan.`;
}
