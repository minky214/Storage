<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchHealth, type HealthResponse } from '../api/health'

type Status = 'checking' | 'ok' | 'error'

const apiStatus = ref<Status>('checking')
const databaseStatus = ref<Status>('checking')
const apiError = ref('')

onMounted(async () => {
  try {
    const health: HealthResponse = await fetchHealth()
    apiStatus.value = health.status === 'ok' ? 'ok' : 'error'
    databaseStatus.value =
      health.database.status === 'connected' ? 'ok' : 'error'
    if (health.status !== 'ok') {
      apiError.value = '后端或数据库当前不可用'
    }
  } catch (error) {
    apiStatus.value = 'error'
    databaseStatus.value = 'error'
    apiError.value =
      error instanceof Error ? error.message : '无法连接后端服务'
  }
})

function statusText(status: Status): string {
  if (status === 'checking') return '检查中'
  return status === 'ok' ? '正常' : '不可用'
}
</script>

<template>
  <main class="welcome-page">
    <section class="welcome-card" aria-labelledby="page-title">
      <p class="brand">STORAGE</p>
      <h1 id="page-title">Storage</h1>
      <p class="subtitle">家庭物品收纳管理系统</p>

      <div class="divider" />

      <h2 class="status-heading">项目运行状态</h2>
      <dl class="status-list">
        <div class="status-row">
          <dt class="status-label">前端</dt>
          <dd class="status-value" :data-state="apiStatus === 'checking' ? 'checking' : 'ok'">
            运行中
          </dd>
        </div>
        <div class="status-row">
          <dt class="status-label">后端连接</dt>
          <dd class="status-value" :data-state="apiStatus">
            {{ statusText(apiStatus) }}
          </dd>
        </div>
        <div class="status-row">
          <dt class="status-label">数据库连接</dt>
          <dd class="status-value" :data-state="databaseStatus">
            {{ statusText(databaseStatus) }}
          </dd>
        </div>
      </dl>
      <p v-if="apiError" class="status-note" role="status">{{ apiError }}</p>
    </section>
  </main>
</template>
