<section class="strive-adaptations bg-white text-plum-midnight py-12 md:py-15 2xl:py-18" x-data="striveAdaptations" x-id="['adapt-story']">
  {{-- Header --}}
  <div class="grid gap-6 lg:grid-cols-2 lg:gap-12 lg:items-end">
    <div class="min-w-0">
      <span class="accent-sm block text-plum-light">What changed during the grant</span>
      <h2 class="mt-3 mb-0">Every innovator in the full grant cycle adapted its solution</h2>
    </div>
    <div class="min-w-0 max-w-200">
      <p class="body-sm text-grey-80">Flexible grant terms let innovators act on what micro-businesses, partners and markets told them. The nine that completed the full grant term made 12 changes between them. Six changed one thing. [Winner E], [Winner H] and [Winner I] changed two.</p>
    </div>
  </div>

  {{-- Column headers: sort by type of change --}}
  <div class="mt-10 grid grid-cols-2 gap-2 border-b-2 border-plum pb-3 lg:grid-cols-[minmax(0,1fr)_repeat(4,9.5rem)_2.75rem] lg:gap-0 lg:items-stretch" role="group" aria-label="Sort innovators by type of change">
    <span class="accent-sm hidden pb-2 text-plum-light lg:block lg:self-end">Innovator and what shifted</span>
    <template x-for="d in dimensions" :key="d.key">
      <button type="button" class="flex min-h-11 flex-col items-start gap-1 border-t-4 p-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vivid-red lg:items-center lg:border-t-0 lg:border-b-4 lg:px-2 lg:py-2 lg:text-center" :class="sortKey === d.key ? 'bg-chalk' : 'border-transparent bg-white-off-white hover:bg-chalk lg:bg-transparent'" :style="sortKey === d.key ? 'border-color:' + d.color : ''" :aria-pressed="(sortKey === d.key).toString()" @click="sortBy(d.key)">
        <span class="flex items-center gap-2 text-sm font-semibold">
          <span class="block w-3 h-3 shrink-0" :style="'background:' + d.color" aria-hidden="true"></span>
          <span x-text="d.label"></span>
        </span>
        <span class="text-xs text-plum-light" x-text="d.hint"></span>
        <span class="text-xs font-semibold text-plum-hazy" x-text="count(d.key) + ' of ' + innovators.length"></span>
      </button>
    </template>
    <span class="hidden lg:block"></span>
  </div>
  <p class="body-sm mt-3 text-plum-hazy" aria-live="polite" x-text="activeDimension ? count(activeDimension.key) + ' of ' + innovators.length + ' innovators changed ' + activeDimension.hint.toLowerCase() + '. Select it again to reset.' : 'Select a type of change to sort the list. Select an innovator to read its full story.'">Select a type of change to sort the list. Select an innovator to read its full story.</p>

  {{-- Matrix rows --}}
  <ul class="list-none pl-0 mb-0 mt-2" x-ref="rows">
    <template x-for="item in rows" :key="item.name">
      <li class="border-b border-pebble motion-safe:transition-opacity motion-safe:duration-300" :data-row="item.name" :class="dimmed(item) ? 'opacity-40' : ''">
        <button type="button" class="grid w-full min-h-11 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-3 py-4 text-left transition-colors hover:bg-white-off-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vivid-red lg:grid-cols-[minmax(0,1fr)_repeat(4,9.5rem)_2.75rem] lg:gap-x-0" @click="toggle(item.name)" :aria-expanded="(open === item.name).toString()" :aria-controls="$id('adapt-story', item.name)">
          <span class="min-w-0 lg:pr-6">
            <span class="flex flex-wrap items-baseline gap-x-2">
              <span class="font-semibold text-base" x-text="item.name"></span>
              <span class="text-sm text-plum-light" x-text="item.area + ' · ' + item.country"></span>
            </span>
            <span class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
              <span class="text-plum-light" x-text="item.from"></span>
              <span class="flex items-baseline gap-2">
                <svg viewBox="0 0 16 12" class="w-4 h-3 shrink-0" fill="none" stroke="#FF5533" stroke-width="1.75" aria-hidden="true"><path d="M1 6h13M9 1l5 5-5 5"/></svg>
                <span class="font-semibold" x-text="item.to"></span>
              </span>
            </span>
          </span>
          {{-- Type markers: compact on mobile, one column per type from lg --}}
          <span class="flex gap-1 lg:hidden" aria-hidden="true">
            <template x-for="d in dimensions" :key="d.key">
              <span class="block w-3.5 h-3.5" :class="item.dims.includes(d.key) ? '' : 'bg-pebble'" :style="item.dims.includes(d.key) ? 'background:' + d.color : ''"></span>
            </template>
          </span>
          <template x-for="d in dimensions" :key="d.key">
            <span class="hidden justify-center lg:flex" aria-hidden="true">
              <span class="block w-5 h-5 motion-safe:transition-transform motion-safe:duration-300" :class="item.dims.includes(d.key) ? (sortKey === d.key ? 'scale-125' : '') : 'border-2 border-pebble'" :style="item.dims.includes(d.key) ? 'background:' + d.color : ''"></span>
            </span>
          </template>
          <span class="flex justify-end" aria-hidden="true">
            <span class="flex h-7 w-7 items-center justify-center border border-plum text-plum">
              <svg viewBox="0 0 12 12" class="w-3 h-3"><path d="M1 6h10" stroke="currentColor" stroke-width="1.5"/><path d="M6 1v10" stroke="currentColor" stroke-width="1.5" x-show="open !== item.name"/></svg>
            </span>
          </span>
          <span class="sr-only" x-text="'Types of change: ' + item.dims.map((k) => dim(k).label).join(', ')"></span>
        </button>

        {{-- Full story --}}
        <div x-show="open === item.name" x-collapse :id="$id('adapt-story', item.name)">
          <div class="grid gap-2 pb-6 lg:grid-cols-3">
            <template x-for="(text, s) in item.steps" :key="s">
              <div class="min-w-0 p-5 lg:p-6" :class="s === 0 ? 'bg-chalk text-plum-midnight' : (s === 1 ? 'bg-tangerine text-plum-midnight' : 'bg-plum text-white')">
                <span class="accent-sm block" :class="s === 2 ? 'text-white/70' : 'text-plum-midnight/70'" x-text="steps[s]"></span>
                <p class="body-sm mt-2" x-text="text"></p>
              </div>
            </template>
          </div>
          <template x-if="item.link">
            <div class="pb-6">
              <a class="underline decoration-tangerine decoration-2 2xl:decoration-3 underline-offset-4 2xl:underline-offset-5 transition-all duration-200 hover:bg-blush text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vivid-red" :href="item.link.href" x-text="item.link.label"></a>
            </div>
          </template>
        </div>
      </li>
    </template>
  </ul>

  <small class="mt-8 block max-w-200 text-sm text-plum-light">Types of change come from Caribou's end of program evaluation, based on each innovator's proposal, impact evaluation, final report and exit interview. The two Romanian innovators joined later under a separate venture support instrument and are not included here.</small>
</section>
