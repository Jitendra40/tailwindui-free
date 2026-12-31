<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<section class="bg-gray-50 dark:bg-zinc-950 py-14 px-4 sm:px-6">
  <div class="group/pricing mx-auto max-w-4xl space-y-8">
    <!-- Header + Pure CSS Monthly/Annual Switch -->
    <div class="text-center space-y-4">
      <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Simple, predictable pricing</h2>
      <p class="text-sm text-gray-600 dark:text-zinc-400">Switch billing frequency live with zero JavaScript.</p>

      <div class="inline-flex items-center rounded-full border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-1 shadow-xs">
        <label class="cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold text-gray-600 dark:text-zinc-400 transition-all hover:text-gray-900 dark:hover:text-white has-[:checked]:bg-indigo-600 has-[:checked]:text-white has-[:checked]:shadow-xs">
          <input type="radio" name="pricing-billing-cycle" value="monthly" checked class="sr-only" />
          Monthly
        </label>
        <label class="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-gray-600 dark:text-zinc-400 transition-all hover:text-gray-900 dark:hover:text-white has-[:checked]:bg-indigo-600 has-[:checked]:text-white has-[:checked]:shadow-xs">
          <input type="radio" name="pricing-billing-cycle" value="annual" class="sr-only" />
          <span>Yearly</span>
          <span class="rounded-full bg-emerald-100 dark:bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">-20%</span>
        </label>
      </div>
    </div>

    <!-- Pricing Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
      <!-- Pro Plan -->
      <div class="flex flex-col justify-between rounded-3xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-7 shadow-xs">
        <div>
          <div class="flex items-center justify-between">
            <h3 class="text-base font-semibold text-gray-900 dark:text-white">Pro Builder</h3>
            <span class="hidden group-has-[input[value=annual]:checked]/pricing:inline-flex rounded-full bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">Save $72/yr</span>
          </div>
          <p class="mt-2 text-xs text-gray-500 dark:text-zinc-400">For solo makers shipping AI-powered SaaS products.</p>

          <div class="mt-6 flex items-baseline gap-1.5">
            <span class="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white group-has-[input[value=annual]:checked]/pricing:hidden">$29</span>
            <span class="hidden text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white group-has-[input[value=annual]:checked]/pricing:inline">$23</span>
            <span class="text-xs font-medium text-gray-500 dark:text-zinc-400">/month</span>
          </div>
          <p class="mt-1 text-[11px] text-gray-400 dark:text-zinc-500 group-has-[input[value=annual]:checked]/pricing:hidden">Billed monthly · cancel anytime</p>
          <p class="mt-1 hidden text-[11px] text-emerald-600 dark:text-emerald-400 group-has-[input[value=annual]:checked]/pricing:block">Billed $276 annually</p>

          <ul class="mt-6 space-y-2.5 text-xs text-gray-600 dark:text-zinc-300">
            <li class="flex items-center gap-2">
              <svg class="h-4 w-4 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              2M monthly AI reasoning tokens
            </li>
            <li class="flex items-center gap-2">
              <svg class="h-4 w-4 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              Unlimited projects &amp; registry exports
            </li>
          </ul>
        </div>
        <button type="button" class="mt-8 w-full cursor-pointer rounded-xl border border-gray-200 dark:border-zinc-700 bg-gray-900 dark:bg-white py-2.5 text-xs font-semibold text-white dark:text-zinc-900 hover:opacity-90 transition-opacity">
          Start Pro Plan
        </button>
      </div>

      <!-- Team Plan -->
      <div class="flex flex-col justify-between rounded-3xl border-2 border-indigo-600 dark:border-indigo-500 bg-white dark:bg-zinc-900 p-7 shadow-xl shadow-indigo-500/10">
        <div>
          <div class="flex items-center justify-between">
            <h3 class="text-base font-semibold text-gray-900 dark:text-white">Team Studio</h3>
            <span class="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[10px] font-semibold text-white">Most Popular</span>
          </div>
          <p class="mt-2 text-xs text-gray-500 dark:text-zinc-400">Shared agent workflows, SSO, and priority throughput.</p>

          <div class="mt-6 flex items-baseline gap-1.5">
            <span class="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white group-has-[input[value=annual]:checked]/pricing:hidden">$79</span>
            <span class="hidden text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white group-has-[input[value=annual]:checked]/pricing:inline">$63</span>
            <span class="text-xs font-medium text-gray-500 dark:text-zinc-400">/month</span>
          </div>
          <p class="mt-1 text-[11px] text-gray-400 dark:text-zinc-500 group-has-[input[value=annual]:checked]/pricing:hidden">Billed monthly · up to 10 seats</p>
          <p class="mt-1 hidden text-[11px] text-emerald-600 dark:text-emerald-400 group-has-[input[value=annual]:checked]/pricing:block">Billed $756 annually · save $192/yr</p>

          <ul class="mt-6 space-y-2.5 text-xs text-gray-600 dark:text-zinc-300">
            <li class="flex items-center gap-2">
              <svg class="h-4 w-4 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              15M monthly tokens + prompt caching
            </li>
            <li class="flex items-center gap-2">
              <svg class="h-4 w-4 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              Audit logs, RBAC &amp; dedicated support
            </li>
          </ul>
        </div>
        <button type="button" class="mt-8 w-full cursor-pointer rounded-xl bg-indigo-600 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors">
          Upgrade to Team
        </button>
      </div>
    </div>
  </div>
</section>
`
</script>

<template>
  <PreviewWrapper
    title="Interactive Billing Toggle Pricing"
    description="Working Monthly/Yearly pricing table using pure CSS :has() state to swap prices and annual savings."
    :html-block="htmlBlock"
  />
</template>
