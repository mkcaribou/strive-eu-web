<section id="winner-adventure" class="strive-adventure bg-white text-plum-midnight py-12 md:py-15 2xl:py-18" x-data="striveAdventure">
  {{-- Header --}}
  <div class="grid gap-6 lg:grid-cols-2 lg:gap-12 lg:items-end">
    <div class="min-w-0">
      <span class="accent-sm block text-plum-light">Make [Winner F]'s calls</span>
      <h2 class="mt-3 mb-0">Follow the evidence that shaped [Winner F]</h2>
    </div>
    <div class="min-w-0 max-w-200">
      <p class="body-sm text-grey-80">[Winner F], a Swedish AI sustainability advisor, made six calls during its grant. Make each one yourself and see what [Winner F] did.</p>
    </div>
  </div>

  <div class="mt-10 border-t-2 border-plum pt-5">
    {{-- Progress --}}
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div class="min-w-0 flex-1">
        <span class="text-sm text-plum-light" x-text="stage === 'end' ? 'All six calls made' : 'Call ' + (index + 1) + ' of ' + steps.length"></span>
        <span class="mt-2 grid max-w-113.5 grid-cols-6 gap-1" aria-hidden="true">
          <template x-for="(s, i) in steps" :key="i">
            <span class="block h-1.5 motion-safe:transition-colors motion-safe:duration-300" :class="stage === 'end' || i < index || (i === index && picked) ? 'bg-plum' : (i === index ? 'bg-tangerine' : 'bg-pebble')"></span>
          </template>
        </span>
      </div>
      <div class="flex items-baseline gap-2" aria-live="polite" x-show="stage === 'end' || index > 0 || picked" x-transition.opacity>
        <span class="font-serif font-semibold text-3.5xl text-plum" x-text="stage === 'end' ? steps.reduce((n, s) => n + s.dropped.length, 0) : setAside"></span>
        <span class="text-sm text-plum-light" x-text="stage === 'end' ? 'options set aside' : 'options set aside so far'">options set aside so far</span>
      </div>
    </div>

    {{-- A call --}}
    <template x-if="stage === 'play'">
      <div class="mt-6 grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10">
        <div class="min-w-0">
          <span class="accent-sm block text-plum-light" x-text="step.date + ' · ' + step.lane"></span>
          <h3 class="h4 mt-2 mb-3 outline-none" tabindex="-1" x-ref="heading" x-text="step.question"></h3>
          <p class="body-sm text-grey-80" x-text="step.context"></p>

          <ul class="list-none pl-0 mb-0 mt-6 grid gap-2" role="list">
            <template x-for="(o, i) in step.options" :key="index + '-' + i">
              <li>
                <button type="button" class="flex w-full min-h-11 items-center justify-between gap-4 border-l-4 p-4 text-left motion-safe:transition-all motion-safe:duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vivid-red" :class="{
                    'bg-white-off-white border-pebble hover:border-plum hover:bg-chalk': optionState(i) === 'open',
                    'bg-plum text-white border-vivid-red': optionState(i) === 'taken',
                    'bg-chalk border-tangerine': optionState(i) === 'tested',
                    'bg-chalk text-plum-light border-pebble': optionState(i) === 'dropped',
                    'ring-2 ring-plum-midnight ring-offset-2': picked && viewing === i,
                  }" :aria-pressed="(picked && viewing === i).toString()" @click="choose(i)">
                  <span class="min-w-0">
                    <span class="block font-semibold text-base" :class="optionState(i) === 'dropped' ? 'line-through' : ''" x-text="o.label"></span>
                    <span class="mt-1 block text-sm" x-show="picked" :class="optionState(i) === 'taken' ? 'text-white/70' : 'text-plum-light'" x-text="verdict(o.result)"></span>
                  </span>
                  <span class="flex shrink-0 items-center gap-2">
                    <span class="bg-tangerine px-2 py-0.5 text-xs font-semibold text-plum-midnight" x-show="picks[index] === i">Your call</span>
                    <svg x-show="optionState(i) === 'taken'" viewBox="0 0 16 16" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 8.5l4 4 8-9"/></svg>
                    <svg x-show="optionState(i) === 'tested'" viewBox="0 0 16 16" class="w-5 h-5 text-plum" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
                    <svg x-show="optionState(i) === 'dropped'" viewBox="0 0 16 16" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg>
                  </span>
                </button>
              </li>
            </template>
          </ul>
        </div>

        {{-- Outcome --}}
        <div class="min-w-0 scroll-mt-30" x-ref="outcome" aria-live="polite">
          <div class="bg-chalk p-6" x-show="!picked">
            <span class="block text-base text-plum-light">Make a call to see what [Winner F] did.</span>
          </div>
          <div x-show="picked">
            <template x-if="option">
              <div>
                <div class="px-5 py-3" :class="option.result === 'taken' ? 'bg-plum text-white' : (option.result === 'tested' ? 'bg-tangerine text-plum-midnight' : 'bg-plum-midnight text-white')">
                  <span class="accent-sm block" x-text="verdict(option.result)"></span>
                </div>
                <div class="border border-t-0 border-pebble p-5">
                  <span class="block font-semibold text-base" x-text="option.label"></span>
                  <p class="body-sm mt-2 text-grey-80" x-text="option.text"></p>
                  <span class="mt-3 block text-sm text-plum-light">Select the other options to see what happened to them.</span>
                </div>
              </div>
            </template>
            <div class="mt-4 grid gap-4 sm:grid-cols-2">
              <div class="min-w-0">
                <span class="accent-sm block text-plum-light">What came through</span>
                <ul class="list-none pl-0 mb-0 mt-2 grid gap-1">
                  <template x-for="k in step.kept" :key="k">
                    <li class="flex items-start gap-2"><span class="mt-1.5 block w-2.5 h-2.5 shrink-0 bg-plum" aria-hidden="true"></span><span class="text-sm" x-text="k"></span></li>
                  </template>
                </ul>
              </div>
              <div class="min-w-0">
                <span class="accent-sm block text-plum-light">What was set aside</span>
                <ul class="list-none pl-0 mb-0 mt-2 grid gap-1">
                  <template x-for="d in step.dropped" :key="d">
                    <li class="flex items-start gap-2 text-plum-light"><span class="mt-1.5 block w-2.5 h-2.5 shrink-0 border border-plum-light" aria-hidden="true"></span><span class="text-sm line-through" x-text="d"></span></li>
                  </template>
                </ul>
              </div>
            </div>
            <div class="mt-6">
              <!-- button: plum-sm -->
              <button type="button" class="inline-flex items-center justify-center py-1.5 px-3.75 font-normal transition-all duration-300 border-l-4 no-underline text-base bg-plum text-white border-vivid-red hover:bg-vivid-red focus:bg-vivid-red min-h-11 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vivid-red" @click="next()" x-text="index < steps.length - 1 ? 'Next call' : 'See where [Winner F] landed'"></button>
            </div>
          </div>
        </div>
      </div>
    </template>

    {{-- End --}}
    <template x-if="stage === 'end'">
      <div class="mt-6 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <div class="min-w-0">
          <h3 class="h4 mt-0 mb-3 outline-none" tabindex="-1" x-ref="heading">Where [Winner F] landed</h3>
          <span class="block font-serif font-semibold text-4.5xl lg:text-6.25xl text-plum" x-text="score + ' of ' + steps.length"></span>
          <span class="block text-base text-plum-light">calls made the way the evidence pointed</span>
          <p class="body-sm mt-4 text-grey-80" x-text="message"></p>
          <p class="body-sm text-grey-80">[Winner F]'s original proposal bet on mandatory reporting, a general-purpose AI model and public or financial buyers. None of those made it to the end of the grant.</p>
          <div class="mt-6">
            <!-- button: default-dark -->
            <button type="button" class="inline-flex items-center justify-center py-1.5 px-3.75 font-normal transition-all duration-300 border-l-4 no-underline text-base md:text-sm 2xl:text-xl bg-white text-plum-midnight hover:text-white focus:text-white border-vivid-red hover:bg-vivid-red focus:bg-vivid-red min-h-11 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vivid-red" @click="start()">Make the calls again</button>
          </div>
        </div>
        <ul class="list-none pl-0 mb-0 grid gap-2 sm:grid-cols-2">
          <template x-for="l in landing" :key="l.label">
            <li class="min-w-0 bg-plum p-5 text-white">
              <span class="accent-sm block text-white/70" x-text="l.label"></span>
              <span class="mt-2 block text-base" x-text="l.text"></span>
            </li>
          </template>
        </ul>
      </div>
    </template>

    {{-- [Winner F]'s path so far --}}
    <div class="mt-10 border-t border-pebble pt-5" x-show="stage === 'end' || index > 0 || picked" x-transition.opacity>
      <span class="accent-sm block text-plum-light">[Winner F]'s path</span>
      <ol class="list-none pl-0 mb-0 mt-3 flex flex-wrap items-stretch gap-2">
        <template x-for="(s, i) in steps" :key="i">
          <li class="flex items-center gap-2" x-show="stage === 'end' || i < index || (i === index && picked)">
            <span class="block border-l-4 border-plum bg-white-off-white px-3 py-2">
              <span class="block text-xs text-plum-light" x-text="s.date"></span>
              <span class="block text-sm font-semibold" x-text="s.trail"></span>
            </span>
            <svg x-show="i < steps.length - 1 && (stage === 'end' || i < index)" viewBox="0 0 16 12" class="w-4 h-3 shrink-0" fill="none" stroke="#FF5533" stroke-width="1.75" aria-hidden="true"><path d="M1 6h13M9 1l5 5-5 5"/></svg>
          </li>
        </template>
      </ol>
    </div>
  </div>

</section>
