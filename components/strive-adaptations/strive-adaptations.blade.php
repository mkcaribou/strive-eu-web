<div class="strive-adaptations w-full text-plum-midnight" x-data="striveAdaptations" x-id="['adapt-theme', 'adapt-story']">
  <ul class="list-none pl-0 mb-0 border-t-2 border-plum">
    <template x-for="t in themes" :key="t.key">
      <li class="border-b border-pebble">
        {{-- Theme header --}}
        <button type="button" class="flex w-full min-h-11 items-center justify-between gap-4 py-5 text-left transition-colors hover:bg-white-off-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vivid-red" @click="toggleTheme(t.key)" :aria-expanded="(openTheme === t.key).toString()" :aria-controls="$id('adapt-theme', t.key)">
          <span class="flex min-w-0 items-center gap-4">
            <span class="block w-4 h-4 shrink-0" :style="'background:' + t.color" aria-hidden="true"></span>
            <span class="min-w-0 md:flex md:items-baseline md:gap-6">
              <span class="block font-serif text-2xl lg:text-1.5xl 2xl:text-3.5xl" x-text="t.label"></span>
              <span class="block text-sm text-plum-light md:text-base" x-text="t.hint"></span>
            </span>
          </span>
          <span class="flex shrink-0 items-center gap-4">
            <span class="hidden text-sm text-plum-light md:block" x-text="inTheme(t.key).length + ' innovators'"></span>
            <span class="flex h-7 w-7 items-center justify-center border border-plum text-plum" aria-hidden="true">
              <svg viewBox="0 0 12 12" class="w-3 h-3"><path d="M1 6h10" stroke="currentColor" stroke-width="1.5"/><path d="M6 1v10" stroke="currentColor" stroke-width="1.5" x-show="openTheme !== t.key"/></svg>
            </span>
          </span>
        </button>

        {{-- Innovators that made this type of change --}}
        <div x-show="openTheme === t.key" x-collapse :id="$id('adapt-theme', t.key)">
          <ul class="list-none pl-0 mb-0 pb-6">
            <template x-for="item in inTheme(t.key)" :key="t.key + item.letter">
              <li class="border-l-4 bg-white-off-white mt-2 first:mt-0" :style="'border-color:' + t.color">
                <button type="button" class="grid w-full min-h-11 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 text-left transition-colors hover:bg-chalk focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vivid-red lg:px-6" @click="toggleStory(t.key + item.letter)" :aria-expanded="(openStory === t.key + item.letter).toString()" :aria-controls="$id('adapt-story', t.key + item.letter)">
                  <span class="min-w-0">
                    <span class="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span class="font-semibold text-base" x-text="item.title"></span>
                      <span class="text-sm text-plum-light" x-show="item.meta" x-text="item.meta"></span>
                      <template x-for="o in others(item, t.key)" :key="o.key">
                        <span class="flex items-center gap-1.5 text-xs text-plum-light">
                          <span class="block w-2.5 h-2.5" :style="'background:' + o.color" aria-hidden="true"></span>
                          <span x-text="'Also ' + o.label.toLowerCase()"></span>
                        </span>
                      </template>
                    </span>
                    <span class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                      <span class="text-plum-light" x-text="item.from"></span>
                      <span class="flex items-baseline gap-2">
                        <svg viewBox="0 0 16 12" class="w-4 h-3 shrink-0" fill="none" stroke="#FF5533" stroke-width="1.75" aria-hidden="true"><path d="M1 6h13M9 1l5 5-5 5"/></svg>
                        <span class="font-semibold" x-text="item.to"></span>
                      </span>
                    </span>
                  </span>
                  <span class="flex h-7 w-7 items-center justify-center border border-plum text-plum" aria-hidden="true">
                    <svg viewBox="0 0 12 12" class="w-3 h-3"><path d="M1 6h10" stroke="currentColor" stroke-width="1.5"/><path d="M6 1v10" stroke="currentColor" stroke-width="1.5" x-show="openStory !== t.key + item.letter"/></svg>
                  </span>
                </button>

                {{-- The full story --}}
                <div x-show="openStory === t.key + item.letter" x-collapse :id="$id('adapt-story', t.key + item.letter)">
                  <div class="grid gap-2 px-4 pb-4 lg:grid-cols-3 lg:px-6 lg:pb-6">
                    <template x-for="(text, s) in item.steps" :key="s">
                      <div class="min-w-0 p-5" :class="s === 0 ? 'bg-white text-plum-midnight' : (s === 1 ? 'bg-tangerine text-plum-midnight' : 'bg-plum text-white')">
                        <span class="accent-sm block" :class="s === 2 ? 'text-white/70' : 'text-plum-midnight/70'" x-text="stages[s]"></span>
                        <p class="body-sm mt-2" x-text="text"></p>
                      </div>
                    </template>
                  </div>
                </div>
              </li>
            </template>
          </ul>
        </div>
      </li>
    </template>
  </ul>
</div>
