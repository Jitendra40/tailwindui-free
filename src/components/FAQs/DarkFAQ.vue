<script setup lang="ts">
import PreviewWrapper from "@/components/PreviewWrapper.vue"

const htmlBlock = `
<div class="bg-indigo-700 py-24 sm:py-32">
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <div class="mx-auto max-w-2xl lg:text-center">
      <h2 class="text-2xl font-bold leading-10 tracking-tight text-white">Frequently asked questions</h2>
      <p class="mt-6 text-base leading-7 text-indigo-200">Have a different question and can&rsquo;t find the answer you&rsquo;re looking for? Reach out to our support team by <a href="javascript:void(0)" class="font-semibold text-white hover:text-indigo-50">sending us an email</a> and we&rsquo;ll get back to you within one business day.</p>
    </div>
    <div class="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
      <dl class="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
        <div>
          <dt class="text-base font-semibold leading-7 text-white">Can we migrate existing teams without downtime?</dt>
          <dd class="mt-2 text-base leading-7 text-indigo-200">Yes. Our guided importer syncs roles, permissions, and audit history in the background before switching DNS or SSO endpoints.</dd>
        </div>
        <div>
          <dt class="text-base font-semibold leading-7 text-white">Which security certifications do you maintain?</dt>
          <dd class="mt-2 text-base leading-7 text-indigo-200">All workspaces run on SOC 2 Type II audited infrastructure with AES-256 encryption at rest and TLS 1.3 in transit.</dd>
        </div>
        <div>
          <dt class="text-base font-semibold leading-7 text-white">Do you support SAML SSO and SCIM provisioning?</dt>
          <dd class="mt-2 text-base leading-7 text-indigo-200">Enterprise plans include out-of-the-box connectors for Okta, Google Workspace, Microsoft Entra ID, and custom SAML providers.</dd>
        </div>
        <div>
          <dt class="text-base font-semibold leading-7 text-white">How does seat-based billing handle contractors?</dt>
          <dd class="mt-2 text-base leading-7 text-indigo-200">You only pay for active editors. Read-only stakeholders and guest reviewers can be invited across unlimited workspaces for free.</dd>
        </div>
      </dl>
    </div>
  </div>
</div>
`
</script>

<template>
  <PreviewWrapper title="Dark FAQ" description="Dark theme FAQs" :html-block="htmlBlock" />
</template>
