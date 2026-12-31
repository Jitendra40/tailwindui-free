<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<div class="bg-white">
  <div class="mx-auto max-w-7xl px-6 py-24 sm:pt-32 lg:px-8 lg:py-40">
    <div class="lg:grid lg:grid-cols-12 lg:gap-8">
      <div class="lg:col-span-5">
        <h2 class="text-2xl font-bold leading-10 tracking-tight text-gray-900">Frequently asked questions</h2>
        <p class="mt-4 text-base leading-7 text-gray-600">Can&rsquo;t find the answer you&rsquo;re looking for? Reach out to our <a href="javascript:void(0)" class="font-semibold text-indigo-600 hover:text-indigo-500">customer support</a> team.</p>
      </div>
      <div class="mt-10 lg:col-span-7 lg:mt-0">
        <dl class="space-y-10">
          <div>
            <dt class="text-base font-semibold leading-7 text-gray-900">How do annual contracts and team seats work?</dt>
            <dd class="mt-2 text-base leading-7 text-gray-600">Annual plans include a 20% discount and flexible seat pooling so you can reassign licenses whenever team roles shift.</dd>
          </div>
          <div>
            <dt class="text-base font-semibold leading-7 text-gray-900">Can we deploy inside our own private cloud?</dt>
            <dd class="mt-2 text-base leading-7 text-gray-600">Dedicated VPC and self-hosted container deployments are available on Enterprise plans with automated helm charts.</dd>
          </div>
          <div>
            <dt class="text-base font-semibold leading-7 text-gray-900">Do you offer custom security questionnaires?</dt>
            <dd class="mt-2 text-base leading-7 text-gray-600">Yes. Our compliance team provides pre-filled SIG/CAIQ packages, penetration test summaries, and signed DPAs on request.</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</div>
`
</script>

<template>
  <PreviewWrapper title="Two Column FAQ" description="Sidebar with questions on right." :html-block="htmlBlock" />
</template>
