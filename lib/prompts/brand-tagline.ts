import type { UserProfile } from "@/types/brand";

export function generateBrandTaglinePrompt(userData: UserProfile): string {
  const {
    major,
    technicalSkills,
    softSkills,
    careerGoals,
    targetIndustry,
    values,
    interests,
  } = userData;

  return `Anda adalah seorang copywriter profesional dan branding specialist yang ahli menciptakan tagline yang memorable dan impactful untuk personal branding.

Buatkan personal brand tagline untuk profil berikut:

**Latar Belakang:**
- Jurusan: ${major}

**Keahlian Utama:**
- Teknis: ${technicalSkills.slice(0, 3).join(", ") || "Tidak disebutkan"}
- Soft Skills: ${softSkills.slice(0, 2).join(", ") || "Tidak disebutkan"}

**Tujuan Karir:**
${careerGoals || "Tidak disebutkan"}

**Industri Target:**
${targetIndustry || "Tidak disebutkan"}

**Nilai-nilai:**
${values.join(", ") || "Tidak disebutkan"}

**Minat:**
${interests.join(", ") || "Tidak disebutkan"}

**Instruksi:**
1. Buat tagline dalam Bahasa Indonesia atau bilingual (Indonesia-Inggris)
2. Panjang: 5-10 kata
3. Karakteristik tagline yang baik:
   - Memorable dan mudah diingat
   - Mencerminkan identitas unik
   - Professional dan authentic
   - Relevan dengan tujuan karir
   - Menginspirasi atau memberi insight
4. Hindari:
   - Klise seperti "Changing the world" atau "Making a difference"
   - Claim berlebihan
   - Kata-kata terlalu generik
5. Bisa berupa:
   - Statement of value
   - Unique combination
   - Personal mantra
   - Professional promise

**Contoh (jangan copy):**
- "Bridging Data and Creativity for Impact"
- "Code with Purpose, Lead with Heart"
- "Membangun Masa Depan Digital Indonesia"

**Format Output:**
Hanya tulis SATU tagline terbaik, tanpa penjelasan atau alternatif.`;
}
