// =============================================================================
// foundations.ts — the "เริ่มจากศูนย์" (start from zero) track for learners who
// know NO English yet. Everything ships in-app (no database needed) so it works
// the moment the app loads.
//
// Phase 1: the alphabet + the sound each letter makes, with a simple example
// word. Thai readings are deliberate approximations — close enough for a Thai
// beginner to attach a sound to each letter and start listening/speaking.
// =============================================================================

export interface Letter {
  /** Uppercase letter, e.g. "A". */
  upper: string
  /** Lowercase letter, e.g. "a". */
  lower: string
  /** How the letter is NAMED, in Thai sound, e.g. "เอ". */
  nameTh: string
  /** The SOUND the letter makes (phonics), in Thai, e.g. "เสียง แอะ". */
  soundTh: string
  /** A simple example word that starts with the letter. */
  word: string
  /** Thai meaning of the example word. */
  wordTh: string
  /** An emoji for the example word. */
  emoji: string
}

export const ALPHABET: Letter[] = [
  { upper: 'A', lower: 'a', nameTh: 'เอ', soundTh: 'แอะ', word: 'apple', wordTh: 'แอปเปิล', emoji: '🍎' },
  { upper: 'B', lower: 'b', nameTh: 'บี', soundTh: 'เบอะ', word: 'ball', wordTh: 'ลูกบอล', emoji: '⚽' },
  { upper: 'C', lower: 'c', nameTh: 'ซี', soundTh: 'เคอะ', word: 'cat', wordTh: 'แมว', emoji: '🐱' },
  { upper: 'D', lower: 'd', nameTh: 'ดี', soundTh: 'เดอะ', word: 'dog', wordTh: 'หมา', emoji: '🐶' },
  { upper: 'E', lower: 'e', nameTh: 'อี', soundTh: 'เอะ', word: 'egg', wordTh: 'ไข่', emoji: '🥚' },
  { upper: 'F', lower: 'f', nameTh: 'เอฟ', soundTh: 'เฟอะ', word: 'fish', wordTh: 'ปลา', emoji: '🐟' },
  { upper: 'G', lower: 'g', nameTh: 'จี', soundTh: 'เกอะ', word: 'goat', wordTh: 'แพะ', emoji: '🐐' },
  { upper: 'H', lower: 'h', nameTh: 'เอช', soundTh: 'เฮอะ', word: 'hat', wordTh: 'หมวก', emoji: '🎩' },
  { upper: 'I', lower: 'i', nameTh: 'ไอ', soundTh: 'อิ', word: 'ice', wordTh: 'น้ำแข็ง', emoji: '🧊' },
  { upper: 'J', lower: 'j', nameTh: 'เจ', soundTh: 'เจอะ', word: 'juice', wordTh: 'น้ำผลไม้', emoji: '🧃' },
  { upper: 'K', lower: 'k', nameTh: 'เค', soundTh: 'เคอะ', word: 'key', wordTh: 'กุญแจ', emoji: '🔑' },
  { upper: 'L', lower: 'l', nameTh: 'แอล', soundTh: 'เลอะ', word: 'lion', wordTh: 'สิงโต', emoji: '🦁' },
  { upper: 'M', lower: 'm', nameTh: 'เอ็ม', soundTh: 'เมอะ', word: 'moon', wordTh: 'พระจันทร์', emoji: '🌙' },
  { upper: 'N', lower: 'n', nameTh: 'เอ็น', soundTh: 'เนอะ', word: 'nose', wordTh: 'จมูก', emoji: '👃' },
  { upper: 'O', lower: 'o', nameTh: 'โอ', soundTh: 'ออ', word: 'orange', wordTh: 'ส้ม', emoji: '🍊' },
  { upper: 'P', lower: 'p', nameTh: 'พี', soundTh: 'เพอะ', word: 'pig', wordTh: 'หมู', emoji: '🐷' },
  { upper: 'Q', lower: 'q', nameTh: 'คิว', soundTh: 'เขฺวอะ', word: 'queen', wordTh: 'ราชินี', emoji: '👸' },
  { upper: 'R', lower: 'r', nameTh: 'อาร์', soundTh: 'เรอะ', word: 'rain', wordTh: 'ฝน', emoji: '🌧️' },
  { upper: 'S', lower: 's', nameTh: 'เอส', soundTh: 'เซอะ', word: 'sun', wordTh: 'พระอาทิตย์', emoji: '☀️' },
  { upper: 'T', lower: 't', nameTh: 'ที', soundTh: 'เทอะ', word: 'tree', wordTh: 'ต้นไม้', emoji: '🌳' },
  { upper: 'U', lower: 'u', nameTh: 'ยู', soundTh: 'อะ', word: 'umbrella', wordTh: 'ร่ม', emoji: '☂️' },
  { upper: 'V', lower: 'v', nameTh: 'วี', soundTh: 'เฟฺวอะ', word: 'van', wordTh: 'รถตู้', emoji: '🚐' },
  { upper: 'W', lower: 'w', nameTh: 'ดับเบิลยู', soundTh: 'เวอะ', word: 'water', wordTh: 'น้ำ', emoji: '💧' },
  { upper: 'X', lower: 'x', nameTh: 'เอ็กซ์', soundTh: 'คฺสึ', word: 'box', wordTh: 'กล่อง', emoji: '📦' },
  { upper: 'Y', lower: 'y', nameTh: 'วาย', soundTh: 'เยอะ', word: 'yoyo', wordTh: 'โยโย่', emoji: '🪀' },
  { upper: 'Z', lower: 'z', nameTh: 'แซด', soundTh: 'เซอะ(z)', word: 'zebra', wordTh: 'ม้าลาย', emoji: '🦓' },
]
