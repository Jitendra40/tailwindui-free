<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

defineProps<{ isFullScreen?: boolean }>()

const htmlBlock = `
<section class="min-h-full bg-gray-50 dark:bg-zinc-950 py-14 px-4 sm:px-6 flex items-center justify-center">
  <div class="w-full max-w-md rounded-3xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-7 shadow-xl shadow-black/5 dark:shadow-black/40 space-y-6">
    <div class="text-center space-y-2">
      <div class="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      </div>
      <h2 class="text-xl font-bold tracking-tight text-gray-900 dark:text-white">Enter 6-digit code</h2>
      <p class="text-xs text-gray-500 dark:text-zinc-400">Sent to <span class="font-medium text-gray-900 dark:text-zinc-200">a***@company.com</span></p>
    </div>

    <form class="space-y-5" action="#" method="POST">
      <div class="grid grid-cols-6 gap-2">
        <input type="text" inputmode="numeric" maxlength="1" aria-label="Digit 1" placeholder="4" class="h-12 w-full rounded-xl border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-950 text-center font-mono text-lg font-bold text-gray-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
        <input type="text" inputmode="numeric" maxlength="1" aria-label="Digit 2" placeholder="8" class="h-12 w-full rounded-xl border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-950 text-center font-mono text-lg font-bold text-gray-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
        <input type="text" inputmode="numeric" maxlength="1" aria-label="Digit 3" placeholder="2" class="h-12 w-full rounded-xl border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-950 text-center font-mono text-lg font-bold text-gray-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
        <input type="text" inputmode="numeric" maxlength="1" aria-label="Digit 4" placeholder="•" class="h-12 w-full rounded-xl border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-950 text-center font-mono text-lg font-bold text-gray-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
        <input type="text" inputmode="numeric" maxlength="1" aria-label="Digit 5" placeholder="•" class="h-12 w-full rounded-xl border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-950 text-center font-mono text-lg font-bold text-gray-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
        <input type="text" inputmode="numeric" maxlength="1" aria-label="Digit 6" placeholder="•" class="h-12 w-full rounded-xl border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-950 text-center font-mono text-lg font-bold text-gray-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
      </div>

      <button type="submit" class="w-full cursor-pointer rounded-xl bg-indigo-600 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors">
        Verify &amp; Continue
      </button>
    </form>

    <div class="flex items-center justify-between text-[11px] text-gray-500 dark:text-zinc-400">
      <span>Code expires in 04:32</span>
      <button type="button" class="cursor-pointer font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">Resend code</button>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="6-Digit OTP Verification"
    description="Responsive dark-mode 6-slot numeric OTP verification card with expiration status."
    :html-block="htmlBlock"
    :fullScreen="isFullScreen"
  >
    <template #extra-nav>
      <slot name="extra-nav" />
    </template>
  </PreviewWrapper>
</template>
