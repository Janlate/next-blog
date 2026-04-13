export default {
  beforeCreate(event: { params: { data: Record<string, unknown> } }) {
    validateArticle(event.params.data);
  },
  beforeUpdate(event: { params: { data?: Record<string, unknown> } }) {
    if (event.params.data) {
      validateArticle(event.params.data);
    }
  },
  async afterCreate() {
    await triggerDeploy();
  },
  async afterUpdate() {
    await triggerDeploy();
  },
  async afterDelete() {
    await triggerDeploy();
  },
};

function validateArticle(data: Record<string, unknown>) {
  const publishedAt = data.publishedAt;
  if (!publishedAt) return; // draft — skip validation

  if (!data.excerpt || (typeof data.excerpt === 'string' && data.excerpt.trim().length === 0)) {
    throw new Error('ต้องกรอก excerpt ก่อน publish');
  }
}

async function triggerDeploy() {
  const webhookUrl = process.env.CLOUDFLARE_DEPLOY_HOOK;
  if (!webhookUrl) return;
  try {
    await fetch(webhookUrl, { method: 'POST' });
  } catch (error) {
    console.warn('Failed to trigger deploy:', error);
  }
}
