import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ALPHABET, type Letter } from '../lib/foundations'
import { recordActivity } from '../lib/daily'
import { Button, Confetti, PhoneFrame } from '../components/ui'

// ── Web Speech API (speak + listen), same approach as the vocab speak game ────
function speak(text: string, rate = 0.8) {
  if (!('speechSynthesis' in window)) return
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'
  u.rate = rate
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(u)
}

interface SpeechResultEvent {
  results: ArrayLike<ArrayLike<{ transcript: string }>>
}
interface Recognition {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: (e: SpeechResultEvent) => void
  onerror: () => void
  onend: () => void
  start: () => void
  stop: () => void
}
type RecognitionCtor = new () => Recognition
function getRecognitionCtor(): RecognitionCtor | null {
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor
    webkitSpeechRecognition?: RecognitionCtor
  }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

type Phase = 'learn' | 'quiz' | 'done'

export default function AlphabetPage() {
  const nav = useNavigate()
  const [phase, setPhase] = useState<Phase>('learn')
  const [i, setI] = useState(0) // index in learn deck
  const recCtor = useMemo(getRecognitionCtor, [])

  const letter = ALPHABET[i]

  // Auto-play the letter name + example word whenever the card changes, so a
  // zero-level learner hears the sound without having to hunt for a button.
  useEffect(() => {
    if (phase !== 'learn') return
    speak(`${letter.upper}. ${letter.word}`)
  }, [i, phase, letter])

  // ── speaking check (mic) ────────────────────────────────────────────────
  const [listening, setListening] = useState(false)
  const [heard, setHeard] = useState<'yes' | 'no' | null>(null)
  const recRef = useRef<Recognition | null>(null)

  const startListen = useCallback(() => {
    if (!recCtor) return
    const rec = new recCtor()
    recRef.current = rec
    rec.lang = 'en-US'
    rec.interimResults = false
    rec.maxAlternatives = 5
    setHeard(null)
    setListening(true)
    rec.onresult = (e: SpeechResultEvent) => {
      const alts = Array.from(e.results[0] ?? []).map((r) =>
        r.transcript.toLowerCase().replace(/[^a-z]/g, ''),
      )
      const ok = alts.some(
        (t) =>
          t === letter.lower ||
          t === letter.word.toLowerCase() ||
          t.startsWith(letter.lower),
      )
      setHeard(ok ? 'yes' : 'no')
    }
    rec.onerror = () => setListening(false)
    rec.onend = () => setListening(false)
    rec.start()
  }, [recCtor, letter])

  function next() {
    setHeard(null)
    if (i < ALPHABET.length - 1) setI(i + 1)
    else setPhase('quiz')
  }
  function prev() {
    setHeard(null)
    if (i > 0) setI(i - 1)
  }

  // ── listen-and-choose quiz (reading recognition) ────────────────────────
  if (phase === 'quiz') return <AlphabetQuiz onDone={() => setPhase('done')} onBack={() => setPhase('learn')} />

  if (phase === 'done') {
    return (
      <PhoneFrame>
        <Confetti />
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
          <span className="text-6xl">🎉</span>
          <h1 className="text-2xl font-black text-brand">เก่งมาก! จบ A–Z แล้ว</h1>
          <p className="text-slate-600">
            พี่รู้จักตัวอักษรและเสียงครบ 26 ตัวแล้ว ขั้นต่อไปคือเอาเสียงมาผสมเป็นคำ
          </p>
          <div className="flex w-full flex-col gap-3">
            <Button variant="primary" onClick={() => { setPhase('learn'); setI(0) }}>
              ทบทวน A–Z อีกรอบ
            </Button>
            <Button variant="ghost" onClick={() => nav('/home')}>
              กลับหน้าหลัก
            </Button>
          </div>
        </div>
      </PhoneFrame>
    )
  }

  // ── learn deck ──────────────────────────────────────────────────────────
  return (
    <PhoneFrame>
      <header className="flex items-center gap-3 px-5 pb-3 pt-5">
        <button onClick={() => nav('/home')} className="text-xl text-slate-500" aria-label="กลับ">←</button>
        <div className="flex-1">
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-brand transition-all"
              style={{ width: `${((i + 1) / ALPHABET.length) * 100}%` }}
            />
          </div>
        </div>
        <span className="text-sm font-semibold text-slate-500">{i + 1}/{ALPHABET.length}</span>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 pb-6">
        <div className="flex w-full flex-col items-center rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <div className="flex items-end gap-2 leading-none">
            <span className="text-[7rem] font-black text-brand">{letter.upper}</span>
            <span className="text-[4rem] font-black text-accent">{letter.lower}</span>
          </div>
          <p className="mt-2 text-lg text-slate-500">
            อ่านว่า <span className="font-bold text-slate-700">“{letter.nameTh}”</span>
          </p>
          <p className="text-base text-slate-500">
            เสียง <span className="font-bold text-success">“{letter.soundTh}”</span>
          </p>

          <div className="mt-5 flex w-full items-center gap-3 rounded-2xl bg-brand-light/60 p-4">
            <span className="text-4xl">{letter.emoji}</span>
            <div className="flex-1">
              <p className="text-xl font-bold text-slate-800">{letter.word}</p>
              <p className="text-sm text-slate-500">{letter.wordTh}</p>
            </div>
            <button
              onClick={() => speak(`${letter.upper}. ${letter.word}`)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white"
              aria-label="ฟังเสียง"
            >
              🔊
            </button>
          </div>
        </div>

        {/* speak-along */}
        {recCtor ? (
          <div className="flex w-full flex-col items-center gap-2">
            <button
              onClick={startListen}
              disabled={listening}
              className={`flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white ${listening ? 'bg-rose-500' : 'bg-success'}`}
            >
              🎤 {listening ? 'กำลังฟัง…' : 'พูดตาม'}
            </button>
            {heard === 'yes' && <p className="text-sm font-semibold text-success">เยี่ยม! ออกเสียงชัดเลย ✅</p>}
            {heard === 'no' && <p className="text-sm font-semibold text-rose-500">ลองอีกครั้งนะ กดฟัง 🔊 ก่อนก็ได้</p>}
          </div>
        ) : (
          <p className="text-xs text-slate-400">* อุปกรณ์นี้ยังพูดตามไม่ได้ (เปิดบน Chrome มือถือจะพูดตามได้)</p>
        )}

        <div className="flex w-full gap-3">
          <Button variant="ghost" onClick={prev} disabled={i === 0} className="flex-1">
            ← ก่อนหน้า
          </Button>
          <Button variant="primary" onClick={next} className="flex-[2]">
            {i < ALPHABET.length - 1 ? 'ถัดไป →' : 'ไปเล่นเกมฟัง →'}
          </Button>
        </div>
      </div>
    </PhoneFrame>
  )
}

// ── listen → choose the letter you heard (5 rounds) ─────────────────────────
function AlphabetQuiz({ onDone, onBack }: { onDone: () => void; onBack: () => void }) {
  const rounds = useMemo(() => shuffle(ALPHABET).slice(0, 5), [])
  const [r, setR] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [correct, setCorrect] = useState(0)

  const target = rounds[r]
  const options = useMemo<Letter[]>(() => {
    const others = shuffle(ALPHABET.filter((l) => l.upper !== target.upper)).slice(0, 3)
    return shuffle([target, ...others])
  }, [target])

  useEffect(() => {
    const t = setTimeout(() => speak(target.upper, 0.7), 350)
    return () => clearTimeout(t)
  }, [target])

  function pick(l: Letter) {
    if (picked) return
    setPicked(l.upper)
    if (l.upper === target.upper) setCorrect((c) => c + 1)
    setTimeout(() => {
      if (r < rounds.length - 1) {
        setR(r + 1)
        setPicked(null)
      } else {
        recordActivity(correct + (l.upper === target.upper ? 1 : 0))
        onDone()
      }
    }, 900)
  }

  return (
    <PhoneFrame>
      <header className="flex items-center gap-3 px-5 pb-3 pt-5">
        <button onClick={onBack} className="text-xl text-slate-500" aria-label="กลับ">←</button>
        <h1 className="font-bold text-slate-700">ฟังแล้วเลือกตัวอักษร</h1>
        <span className="ml-auto text-sm font-semibold text-slate-500">{r + 1}/{rounds.length}</span>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center gap-8 px-6 pb-8">
        <button
          onClick={() => speak(target.upper, 0.7)}
          className="flex h-28 w-28 items-center justify-center rounded-full bg-brand text-5xl text-white shadow-lg"
          aria-label="ฟังอีกครั้ง"
        >
          🔊
        </button>
        <p className="text-sm text-slate-500">แตะปุ่มเพื่อฟังอีกครั้ง แล้วเลือกตัวที่ได้ยิน</p>

        <div className="grid w-full grid-cols-2 gap-3">
          {options.map((l) => {
            const isTarget = l.upper === target.upper
            const show = picked != null
            return (
              <button
                key={l.upper}
                onClick={() => pick(l)}
                className={`rounded-2xl py-6 text-4xl font-black ring-1 transition ${
                  show && isTarget
                    ? 'bg-success text-white ring-success'
                    : show && picked === l.upper
                      ? 'bg-rose-500 text-white ring-rose-500'
                      : 'bg-white text-brand ring-black/5'
                }`}
              >
                {l.upper}
              </button>
            )
          })}
        </div>
      </div>
    </PhoneFrame>
  )
}
