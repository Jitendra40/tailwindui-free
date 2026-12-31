<script setup lang="ts">
import GeminiWelcomeCanvas from "@/components/AIChatUI/GeminiWelcomeCanvas.vue"
import ClaudePromptComposer from "@/components/AIChatUI/ClaudePromptComposer.vue"
import ThinkingArtifactResponse from "@/components/AIChatUI/ThinkingArtifactResponse.vue"
import AIModelModeSwitcher from "@/components/AIChatUI/AIModelModeSwitcher.vue"
import SpatialAIPromptDock from "@/components/AIChatUI/SpatialAIPromptDock.vue"
import ToolApprovalCard from "@/components/AIChatUI/ToolApprovalCard.vue"
import MultiAgentTaskTree from "@/components/AIChatUI/MultiAgentTaskTree.vue"
import AICodeDiffCard from "@/components/AIChatUI/AICodeDiffCard.vue"
import VoiceLiveOrbDock from "@/components/AIChatUI/VoiceLiveOrbDock.vue"
import SlashCommandComposer from "@/components/AIChatUI/SlashCommandComposer.vue"

import { useTOC } from '@/composables/useTOC'
import { onMounted } from 'vue'

const { setItems } = useTOC()

onMounted(() => {
  setItems([
    { id: 'gemini-welcome', label: 'Gemini Welcome & Starter Grid' },
    { id: 'claude-composer', label: 'Claude Multimodal Composer' },
    { id: 'thinking-artifact', label: 'Extended Thinking & Artifact' },
    { id: 'model-switcher', label: 'AI Model & Mode Switcher' },
    { id: 'spatial-ai-dock', label: '3D Spatial AI Assistant' },
    { id: 'tool-approval', label: 'Tool Approval Card' },
    { id: 'multi-agent-tree', label: 'Multi-Agent Execution Tree' },
    { id: 'code-diff', label: 'AI Inline Code Diff' },
    { id: 'voice-orb', label: 'Voice & Live Mode Orb' },
    { id: 'slash-command', label: 'Slash Command Composer' },
  ])
})
</script>

<template>
  <div class="space-y-12">
    <div class="space-y-1">
      <div class="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
        NEW • Gemini, Claude &amp; Agentic Workflows
      </div>
      <h1 class="text-2xl font-semibold text-foreground">AI Chat &amp; Agentic UI</h1>
      <p class="text-muted-foreground">Minimal, responsive AI prompt composers, thinking traces, tool approvals, multi-agent trees, code diffs, voice orbs, and 3D assistant panels ready for HTML, Vue 3, and React.</p>
    </div>

    <div class="space-y-10">
      <div id="gemini-welcome" class="scroll-mt-24">
        <GeminiWelcomeCanvas />
      </div>
      <div id="claude-composer" class="scroll-mt-24">
        <ClaudePromptComposer />
      </div>
      <div id="thinking-artifact" class="scroll-mt-24">
        <ThinkingArtifactResponse />
      </div>
      <div id="model-switcher" class="scroll-mt-24">
        <AIModelModeSwitcher />
      </div>
      <div id="spatial-ai-dock" class="scroll-mt-24">
        <SpatialAIPromptDock />
      </div>
      <div id="tool-approval" class="scroll-mt-24">
        <ToolApprovalCard />
      </div>
      <div id="multi-agent-tree" class="scroll-mt-24">
        <MultiAgentTaskTree />
      </div>
      <div id="code-diff" class="scroll-mt-24">
        <AICodeDiffCard />
      </div>
      <div id="voice-orb" class="scroll-mt-24">
        <VoiceLiveOrbDock />
      </div>
      <div id="slash-command" class="scroll-mt-24">
        <SlashCommandComposer />
      </div>
    </div>
  </div>
</template>
