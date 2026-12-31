<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

defineProps<{ isFullScreen?: boolean }>()

const htmlBlock = `
<section class="min-h-full bg-gray-50 dark:bg-zinc-950 py-14 px-4 sm:px-6 flex items-center justify-center">
  <div class="w-full max-w-md rounded-3xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-7 shadow-xl shadow-black/5 dark:shadow-black/40 space-y-6">
    <!-- Header -->
    <div class="text-center space-y-2">
      <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-200/80 dark:ring-indigo-500/30">
        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M7.864 4.243A7.5 7.5 0 0119.5 10.5c0 2.92-.556 5.709-1.568 8.268M5.742 6.364A7.465 7.465 0 004.5 10.5a7.464 7.464 0 01-1.15 3.993m1.989 3.559A11.209 11.209 0 008.25 10.5a3.75 3.75 0 117.5 0c0 .527-.021 1.049-.064 1.565M12 10.5a14.94 14.94 0 01-3.6 9.75m6.633-4.596a18.666 18.666 0 01-2.485 5.33" />
        </svg>
      </div>
      <h2 class="text-xl font-bold tracking-tight text-gray-900 dark:text-white">Passwordless Sign In</h2>
      <p class="text-xs text-gray-500 dark:text-zinc-400">Use your device passkey, Face ID, or receive a one-click magic link.</p>
    </div>

    <!-- Primary Passkey Button -->
    <div class="space-y-3">
      <button type="button" class="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-indigo-600 px-4 py-3 text-xs font-semibold text-white shadow-md shadow-indigo-500/20 hover:bg-indigo-500 active:scale-[0.99] transition-all">
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
        </svg>
        Continue with Passkey
      </button>

      <div class="flex items-center justify-center gap-2 text-[11px] text-gray-500 dark:text-zinc-400">
        <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
        WebAuthn FIDO2 hardware &amp; biometric ready
      </div>
    </div>

    <!-- Divider -->
    <div class="relative">
      <div class="absolute inset-0 flex items-center">
        <div class="w-full border-t border-gray-200 dark:border-zinc-800"></div>
      </div>
      <div class="relative flex justify-center text-[11px]">
        <span class="bg-white dark:bg-zinc-900 px-2.5 text-gray-400 dark:text-zinc-500">or send a magic link</span>
      </div>
    </div>

    <!-- Magic Link Form -->
    <form class="space-y-3" action="#" method="POST">
      <div>
        <label for="magic-email" class="sr-only">Work email</label>
        <input
          id="magic-email"
          type="email"
          placeholder="alex@company.com"
          required
          class="w-full rounded-xl border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-950 px-3.5 py-2.5 text-xs text-gray-900 dark:text-zinc-100 placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
      </div>
      <button type="submit" class="w-full cursor-pointer rounded-xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 py-2.5 text-xs font-semibold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors">
        Email Magic Link
      </button>
    </form>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Passkey & Magic Link Sign In"
    description="Passwordless WebAuthn passkey and biometric authentication card with magic-link email fallback."
    :html-block="htmlBlock"
    :fullScreen="isFullScreen"
  >
    <template #extra-nav>
      <slot name="extra-nav" />
    </template>
  </PreviewWrapper>
</template>
