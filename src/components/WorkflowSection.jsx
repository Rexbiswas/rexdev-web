import { TerminalIcon } from './Icons'
import { useReveal } from '../hooks/useReveal'

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Install Rex DevKit',
    description: 'Add @rexbiswas/devkit to your JavaScript or TypeScript project with zero runtime dependencies.',
    snippet: 'npm i @rexbiswas/devkit',
    badge: 'Node >= 20',
    nodeColor: 'from-blue-600 to-sky-500',
  },
  {
    step: '02',
    title: 'Import the required module',
    description: 'Pull helpers from the root package or directly from the @rexbiswas/devkit/core subpath.',
    snippet: "import { slugify, retry } from '@rexbiswas/devkit';",
    badge: 'ESM & CJS',
    nodeColor: 'from-indigo-600 to-blue-500',
  },
  {
    step: '03',
    title: 'Use the utility',
    description: 'Call type-safe, predictable functions with full IDE autocomplete and .d.ts declarations.',
    snippet: "const slug = slugify('Rex DevKit Engine!');",
    badge: 'Strict TS',
    nodeColor: 'from-violet-600 to-indigo-500',
  },
  {
    step: '04',
    title: 'Build and ship your application',
    description: 'Tree-shakeable ESM entry points keep only the utilities your application actually imports.',
    snippet: 'npm run build',
    badge: 'Tree-shakeable',
    nodeColor: 'from-emerald-600 to-teal-500',
  },
]

export default function WorkflowSection() {
  const [ref, visible] = useReveal()

  return (
    <section id="workflow" className="py-16 sm:py-24 relative">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal ${visible ? 'is-visible' : ''}`}
      >
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-blue-600">
            <TerminalIcon className="w-3.5 h-3.5" />
            Developer Workflow
          </span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            From install to production in four steps
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            A clean, predictable workflow built so your team focuses on product logic instead of
            rewriting everyday utilities.
          </p>
        </div>

        {/* Connected Steps Container */}
        <div className="mt-14 relative">
          {/* Desktop Horizontal Connecting Line */}
          <div
            className="hidden lg:block absolute top-7 left-[12.5%] right-[12.5%] h-[2px] rounded-full bg-gradient-to-r from-blue-200 via-violet-300 to-emerald-200"
            aria-hidden="true"
          />

          {/* Mobile Vertical Connecting Line */}
          <div
            className="lg:hidden absolute top-7 bottom-7 left-7 w-[2px] rounded-full bg-gradient-to-b from-blue-200 via-violet-300 to-emerald-200"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-5 relative">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative pl-16 lg:pl-0 flex flex-col lg:items-center"
              >
                {/* Step Node Circle */}
                <div className="absolute left-2 top-2 lg:static lg:mb-6 z-10">
                  <div
                    className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${item.nodeColor} text-white font-mono text-xs font-bold flex items-center justify-center shadow-[0_10px_24px_-6px_rgba(37,99,235,0.38)] ring-4 ring-[#FCFDFF]`}
                  >
                    {item.step}
                  </div>
                </div>

                {/* Step Card */}
                <div className="w-full surface-card surface-card-hover rounded-2xl p-5 bg-white/95 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0">
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 px-3 py-2 rounded-xl bg-gradient-to-r from-slate-50 to-blue-50/50 border border-slate-200/80">
                    <code className="text-[11px] font-mono text-slate-800 block truncate">
                      {item.snippet}
                    </code>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
