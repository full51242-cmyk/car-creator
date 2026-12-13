import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, LoaderCircle, RotateCcw, Sparkles } from 'lucide-react'
import { carTypes } from '../data/cars'
import type { CarCreatorConfig } from '../data/carCreator'
import { formatCurrency } from '../data/site'
import { EXTRAS, type ExtraKey } from '../lib/booking'

const examples = ['Wedding ride', 'Night drive', 'Airport VIP']
const wheelLabels = { stock: 'Stock', sport: 'Sport', forged: 'Forged' }
const interiorLabels = { black: 'Black leather', red: 'Red leather', tan: 'Tan leather' }
const extraKeys = Object.keys(EXTRAS) as ExtraKey[]

function isCarCreatorConfig(value: unknown): value is CarCreatorConfig {
  if (!value || typeof value !== 'object') return false
  const config = value as Record<string, unknown>
  return (
    typeof config.carId === 'string'
    && typeof config.carName === 'string'
    && carTypes.includes(config.carType as (typeof carTypes)[number])
    && typeof config.color === 'string'
    && /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(config.color)
    && ['stock', 'sport', 'forged'].includes(String(config.wheels))
    && ['black', 'red', 'tan'].includes(String(config.interior))
    && Array.isArray(config.addOns)
    && config.addOns.every((key) => extraKeys.includes(key as ExtraKey))
    && Number.isInteger(config.days)
    && Number(config.days) >= 1
    && Number(config.days) <= 30
    && typeof config.vibe === 'string'
    && Number.isFinite(config.basePricePerDay)
    && Number.isFinite(config.totalPrice)
  )
}

type CarCreatorProps = {
  onBook: (config: CarCreatorConfig) => void
}

function CarCreator({ onBook }: CarCreatorProps) {
  const [prompt, setPrompt] = useState('')
  const [config, setConfig] = useState<CarCreatorConfig | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const createCar = async (value: string) => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch('/api/car-create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: value }),
      })
      const payload: unknown = await response.json()
      if (!response.ok) {
        const message = payload && typeof payload === 'object' && 'error' in payload
          ? String(payload.error)
          : 'We could not create your car. Please try again.'
        throw new Error(message)
      }
      const result = payload && typeof payload === 'object' && 'config' in payload
        ? payload.config
        : null
      if (!isCarCreatorConfig(result)) throw new Error('The server returned an invalid car design. Please try again.')
      setConfig(result)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Something went wrong. Please try again.')
      setConfig(null)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void createCar(prompt)
  }

  return (
    <section className="section bg-[#080a0c] py-20 sm:py-28" id="car-creator">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#83c4ff]">
              <span className="h-px w-8 bg-[#278cff]" /> Your vision, in the driver’s seat
            </span>
            <h2 className="font-display text-3xl font-semibold leading-tight text-[#e7ebef] sm:text-5xl">
              Create your <span className="text-[#83c4ff]">car.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#848d98]">
            Describe the moment. We’ll shape a Noir fleet car around the way you want to arrive.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <form
            className="rounded-2xl border border-[#293038] bg-[#101317] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:p-7"
            onSubmit={handleSubmit}
          >
            <label className="mb-3 block text-xs font-medium uppercase tracking-[0.15em] text-[#c0c6ce]" htmlFor="car-prompt">
              What’s the occasion?
            </label>
            <textarea
              className="min-h-36 w-full resize-y rounded-xl border border-[#293038] bg-[#080a0c] p-4 text-sm leading-6 text-[#e7ebef] outline-none transition placeholder:text-[#69727d] focus:border-[#278cff]"
              id="car-prompt"
              maxLength={500}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="A sleek black car for a late-night anniversary drive..."
              value={prompt}
            />
            <div className="mt-3 flex flex-wrap gap-2" aria-label="Example prompts">
              {examples.map((example) => (
                <button
                  className="rounded-full border border-[#293038] px-3 py-1.5 text-xs text-[#aeb6c0] transition hover:border-[#278cff] hover:text-[#e7ebef]"
                  key={example}
                  onClick={() => setPrompt(example)}
                  type="button"
                >
                  {example}
                </button>
              ))}
            </div>
            <div className="mt-2 flex justify-end text-[11px] text-[#69727d]">{prompt.length}/500</div>
            <button
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#278cff] px-5 py-3.5 text-sm font-semibold text-[#030405] transition hover:bg-[#83c4ff] disabled:cursor-not-allowed disabled:opacity-50"
              disabled={loading || !prompt.trim() || prompt.length > 500}
              type="submit"
            >
              {loading ? <LoaderCircle className="animate-spin" size={17} /> : <Sparkles size={17} />}
              {loading ? 'Creating your car…' : 'Create my car'}
            </button>
            <p aria-live="polite" className="mt-3 min-h-5 text-sm text-[#ff9a9a]" role="alert">{error}</p>
          </form>

          <div
            aria-live="polite"
            className="relative min-h-80 overflow-hidden rounded-2xl border border-[#293038] bg-[radial-gradient(ellipse_at_75%_0%,rgba(39,140,255,0.13),transparent_44%),#101317] p-5 sm:p-7"
          >
            {config ? (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#83c4ff]">{config.vibe}</span>
                    <h3 className="mt-2 text-2xl font-semibold text-[#e7ebef]">{config.carName}</h3>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-[#293038] bg-[#080a0c]/70 px-3 py-2 text-xs text-[#c0c6ce]">
                    <span className="h-4 w-4 rounded-full border border-white/30" style={{ backgroundColor: config.color }} />
                    {config.color.toUpperCase()}
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#293038] bg-[#080a0c]/65 p-4">
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#69727d]">Wheels</span>
                    <p className="mt-1 text-sm font-medium text-[#e7ebef]">{wheelLabels[config.wheels]}</p>
                  </div>
                  <div className="rounded-xl border border-[#293038] bg-[#080a0c]/65 p-4">
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#69727d]">Interior</span>
                    <p className="mt-1 text-sm font-medium text-[#e7ebef]">{interiorLabels[config.interior]}</p>
                  </div>
                </div>

                <div className="mt-5">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#69727d]">Added to your ride</span>
                  <div className="mt-2 flex min-h-8 flex-wrap gap-2">
                    {config.addOns.length ? config.addOns.map((key) => (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#293038] bg-[#181d22] px-3 py-1.5 text-xs text-[#c0c6ce]" key={key}>
                        <Check size={12} className="text-[#83c4ff]" /> {EXTRAS[key].label}
                      </span>
                    )) : <span className="text-xs text-[#848d98]">No add-ons selected</span>}
                  </div>
                </div>

                <div className="mt-6 flex items-end justify-between border-t border-[#293038] pt-5">
                  <div>
                    <span className="block text-xs text-[#848d98]">{config.days} day{config.days === 1 ? '' : 's'} · estimated total</span>
                    <strong className="mt-1 block text-2xl text-[#e7ebef]">{formatCurrency(config.totalPrice)}</strong>
                  </div>
                  <span className="text-[10px] text-[#69727d]">USD · server-priced</span>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#278cff] px-5 py-3 text-sm font-semibold text-[#030405] transition hover:bg-[#83c4ff]"
                    onClick={() => onBook(config)}
                    type="button"
                  >
                    Book this <ArrowRight size={16} />
                  </button>
                  <button
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#293038] px-4 py-3 text-sm text-[#c0c6ce] transition hover:border-[#83c4ff] hover:text-[#e7ebef] disabled:opacity-50"
                    disabled={loading}
                    onClick={() => void createCar(prompt)}
                    type="button"
                  >
                    <RotateCcw size={15} /> Regenerate
                  </button>
                </div>
              </>
            ) : (
              <div className="flex min-h-64 flex-col items-center justify-center text-center">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#293038] bg-[#181d22] text-[#83c4ff]">
                  <Sparkles size={20} />
                </span>
                <h3 className="text-lg font-medium text-[#e7ebef]">Your next favorite ride</h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-[#848d98]">
                  Your custom car design will appear here, ready for the road.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CarCreator
