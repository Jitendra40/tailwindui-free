<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<div class="bg-white py-24 sm:py-32">
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <div class="mx-auto max-w-2xl lg:mx-0">
      <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">We&rsquo;re here to help</h2>
      <p class="mt-6 text-base leading-7 text-gray-600">Everything you need to know about onboarding, security, and team billing.</p>
    </div>
    <div class="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
      <dl class="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
        <div>
          <dt class="text-base font-semibold leading-7 text-gray-900">How long does workspace setup take?</dt>
          <dd class="mt-2 text-base leading-7 text-gray-600">Most teams connect GitHub, configure environments, and deploy their first production preview in under ten minutes.</dd>
        </div>
        <div>
          <dt class="text-base font-semibold leading-7 text-gray-900">Can we change plans as our team grows?</dt>
          <dd class="mt-2 text-base leading-7 text-gray-600">Upgrade, downgrade, or add usage-based seats anytime from billing settings with automatic prorated invoices.</dd>
        </div>
        <div>
          <dt class="text-base font-semibold leading-7 text-gray-900">What support SLA is included?</dt>
          <dd class="mt-2 text-base leading-7 text-gray-600">Every paid plan includes priority email and Slack support with guaranteed response times and dedicated onboarding.</dd>
        </div>
      </dl>
    </div>
  </div>
</div>
`
</script>

<template>
  <PreviewWrapper title="Offset FAQ" description="Three column grid." :html-block="htmlBlock" />
</template>
