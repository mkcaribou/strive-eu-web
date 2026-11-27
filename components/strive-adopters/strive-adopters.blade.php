<section class="strive-adopters bg-white text-plum-midnight py-12 md:py-15 2xl:py-18" x-data="striveAdopters">
  <span class="accent-sm block text-plum-light">Uptake</span>
  <h2 class="mt-3 mb-0 max-w-249">About half of the micro-businesses that tried a solution kept using it</h2>

  <figure class="mt-10 mb-0 lg:mt-12">
    <div class="relative h-30 w-full lg:h-37.5" x-ref="bar">
      <div class="absolute inset-0 bg-chalk"></div>

      {{-- Rings that spread from the fill as it lands --}}
      <div class="absolute inset-y-0 left-0 origin-left border-2 border-[#9278DD]" style="opacity:0" :style="ring(0)" aria-hidden="true"></div>
      <div class="absolute inset-y-0 left-0 origin-left border-2 border-[#9278DD]" style="opacity:0" :style="ring(0.3)" aria-hidden="true"></div>

      <div class="absolute inset-y-0 left-0 origin-left bg-[#BC9BCE]" style="width:48.75%" :style="'width:' + front + '%;transform:scaleY(' + (1 + 0.07 * squash) + ')'"></div>

      {{-- First: everyone who tried --}}
      <span class="absolute inset-y-0 left-0 flex flex-col justify-center whitespace-nowrap pl-5 lg:pl-8" style="opacity:0" :style="'opacity:' + triedOpacity" aria-hidden="true">
        <span class="font-serif font-semibold text-4.5xl leading-none lg:text-6.25xl">nearly 1,800</span>
        <span class="mt-1 text-base font-semibold lg:text-xl">tried a solution</span>
      </span>

      {{-- Then: those who kept using it --}}
      <span class="absolute inset-y-0 left-0 flex origin-left flex-col justify-center pl-5 lg:pl-8" :style="'opacity:' + keptOpacity + ';transform:scale(' + keptScale + ')'">
        <span class="font-serif font-semibold text-4.5xl leading-none lg:text-6.25xl">850+</span>
        <span class="mt-1 text-base font-semibold lg:text-xl">kept using it</span>
      </span>
    </div>
  </figure>

  <p class="sr-only">Of nearly 1,800 micro-businesses that tried an innovator's solution by June 2026, more than 850 kept using it.</p>
</section>
