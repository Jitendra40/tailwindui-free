<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<div class="bg-white py-24 sm:py-32">
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">FAQ</h2>
      <p class="mt-6 text-lg leading-8 text-gray-600">Clear answers about licensing, integrations, and enterprise readiness.</p>
    </div>
    <div class="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
      <dl class="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
        <div>
          <dt class="text-base font-semibold leading-7 text-gray-900">Is there a free tier for side projects?</dt>
          <dd class="mt-2 text-base leading-7 text-gray-600">Yes. Our starter plan is free forever for solo builders and open-source teams with full access to core components.</dd>
        </div>
        <div>
          <dt class="text-base font-semibold leading-7 text-gray-900">Which frameworks are supported out of the box?</dt>
          <dd class="mt-2 text-base leading-7 text-gray-600">Copy clean semantic HTML or export ready-to-use Vue 3 and React TypeScript components with Tailwind CSS v4 tokens.</dd>
        </div>
        <div>
          <dt class="text-base font-semibold leading-7 text-gray-900">Where is customer data stored and backed up?</dt>
          <dd class="mt-2 text-base leading-7 text-gray-600">Workspaces are hosted in your choice of US or EU regions with encrypted daily snapshots and multi-zone failover.</dd>
        </div>
        <div>
          <dt class="text-base font-semibold leading-7 text-gray-900">Can we export all workspace data anytime?</dt>
          <dd class="mt-2 text-base leading-7 text-gray-600">Yes. Administrators can export audit logs, configuration files, and project archives in standard JSON or CSV formats.</dd>
        </div>
      </dl>
    </div>
  </div>
</div>
`
</script>

<template>
  <PreviewWrapper title="Simple FAQ" description="Two column FAQ grid." :html-block="htmlBlock" />
</template>
