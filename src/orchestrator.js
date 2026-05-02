const CHANNELS = ["youtube", "shortform", "email", "telegram"];

const CHANNEL_PLAYBOOK = {
  youtube: {
    label: "YouTube",
    angle: "authority-building long-form story",
    asset: "video outline with hook, proof, demo, and CTA",
    kpi: "watch time and qualified comments"
  },
  shortform: {
    label: "Short-form",
    angle: "fast before/after transformation",
    asset: "30-second script with a visual payoff",
    kpi: "saves, shares, and profile visits"
  },
  email: {
    label: "Email",
    angle: "trust-building problem/solution letter",
    asset: "email sequence with one clear offer",
    kpi: "reply rate and booked calls"
  },
  telegram: {
    label: "Telegram",
    angle: "community-first tactical breakdown",
    asset: "post series with examples and next action",
    kpi: "replies and forwarded posts"
  },
  linkedin: {
    label: "LinkedIn",
    angle: "operator insight with a business lesson",
    asset: "text post with proof and practical takeaway",
    kpi: "saves, comments, and inbound messages"
  }
};

const STAGES = ["strategy", "production", "distribution", "review"];
const PROVIDERS = ["mock", "openai", "anthropic"];

function createCampaignBrief(input) {
  const goal = String(input.goal || "").trim();
  const audience = String(input.audience || "").trim();
  if (!goal || !audience) {
    throw new Error("goal and audience are required");
  }

  return {
    goal,
    audience,
    offer: input.offer || "a useful solution with clear business value",
    positioning: `${audience} should understand why ${goal.toLowerCase()} matters now.`,
    successMetric: input.successMetric || "qualified leads and saved time",
    brandVoice: input.brandVoice || "clear, confident, practical, and human"
  };
}

function createCampaignPlan(input) {
  const brief = createCampaignBrief(input);
  const channels = normalizeChannels(input.channels);
  const provider = createProviderConfig(input.provider);

  const tasks = channels.flatMap((channel) => createChannelTasks(channel, brief));

  return {
    id: input.id || createCampaignId(brief.goal),
    brief,
    timelineDays: Math.max(Number(input.timelineDays || 14), 7),
    channels,
    provider,
    tasks,
    promptPack: createPromptPack(brief, channels),
    risks: createRiskRegister(brief, channels),
    reviewGates: [
      "Message is specific to the audience",
      "Offer is clear within five seconds",
      "Every asset has one measurable action",
      "AI-generated copy is reviewed by a human",
      "The campaign has one main story across every channel"
    ],
    roadmap: createRoadmap(channels, Math.max(Number(input.timelineDays || 14), 7)),
    createdAt: input.createdAt || new Date().toISOString()
  };
}

function createCampaignId(goal) {
  return String(goal || "campaign")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48) || "campaign";
}

function createProviderConfig(provider = {}) {
  const name = String(provider.name || "mock").toLowerCase();
  return {
    name: PROVIDERS.includes(name) ? name : "mock",
    model: provider.model || (name === "mock" ? "local-strategy-simulator" : "provider-default"),
    mode: name === "mock" ? "offline-safe" : "api-ready",
    env: name === "mock" ? [] : [`${name.toUpperCase()}_API_KEY`]
  };
}

function normalizeChannels(channels) {
  const selected = Array.isArray(channels) && channels.length ? channels : CHANNELS;
  return [...new Set(selected.map((channel) => String(channel).toLowerCase().trim()))]
    .filter((channel) => CHANNEL_PLAYBOOK[channel]);
}

function createChannelTasks(channel, brief) {
  const playbook = CHANNEL_PLAYBOOK[channel];
  return STAGES.map((stage, index) => ({
    id: `${channel}-${stage}`,
    channel,
    stage,
    priority: index + 1,
    title: `${playbook.label}: ${stage} task`,
    prompt: createTaskPrompt(stage, channel, brief),
    acceptanceCriteria: [
      `Uses the campaign positioning: ${brief.positioning}`,
      `Matches the brand voice: ${brief.brandVoice}`,
      `Optimizes for ${playbook.kpi}`
    ]
  }));
}

function createTaskPrompt(stage, channel, brief) {
  const playbook = CHANNEL_PLAYBOOK[channel];
  const stageInstructions = {
    strategy: `Define a ${playbook.angle} for ${playbook.label}.`,
    production: `Create a ${playbook.asset}.`,
    distribution: `Write a distribution checklist that improves ${playbook.kpi}.`,
    review: "Review the asset for clarity, audience fit, and one measurable next action."
  };

  return [
    `Campaign goal: ${brief.goal}`,
    `Audience: ${brief.audience}`,
    `Offer: ${brief.offer}`,
    `Brand voice: ${brief.brandVoice}`,
    `Task: ${stageInstructions[stage]}`,
    "Return: action steps, draft copy, and one quality check."
  ].join("\n");
}

function createPromptPack(brief, channels) {
  return channels.map((channel) => {
    const playbook = CHANNEL_PLAYBOOK[channel];
    return {
      channel,
      title: `${playbook.label} campaign prompt`,
      prompt: [
        `You are a campaign strategist for ${brief.audience}.`,
        `Build a ${playbook.angle} for this goal: ${brief.goal}.`,
        `Offer: ${brief.offer}.`,
        `Voice: ${brief.brandVoice}.`,
        `Success metric: ${brief.successMetric}.`
      ].join("\n")
    };
  });
}

function createRiskRegister(brief, channels) {
  const overloadRisk = channels.length > 3
    ? "Too many channels can dilute execution quality."
    : "Channel scope is focused enough for a tight launch.";

  return [
    {
      risk: overloadRisk,
      mitigation: "Keep one core message and adapt only the format per channel."
    },
    {
      risk: `${brief.audience} may not understand the offer fast enough.`,
      mitigation: "Use a before/after hook and show the result in the first five seconds."
    }
  ];
}

function createRoadmap(channels, timelineDays) {
  const midpoint = Math.ceil(timelineDays / 2);
  return [
    { day: 1, milestone: "Campaign brief locked", owner: "strategy" },
    { day: 2, milestone: `${channels.length} channel angles drafted`, owner: "content" },
    { day: midpoint, milestone: "Assets reviewed and scheduled", owner: "ops" },
    { day: timelineDays, milestone: "Launch report and next experiment", owner: "analytics" }
  ];
}

function summarizeWorkload(plan) {
  return plan.tasks.reduce((acc, task) => {
    acc[task.channel] = (acc[task.channel] || 0) + 1;
    return acc;
  }, {});
}

function exportMarkdown(plan) {
  const taskList = plan.tasks
    .map((task) => `- [ ] ${task.title} (${task.stage})\n  - ${task.prompt.split("\n")[4]}`)
    .join("\n");

  return [
    `# ${plan.brief.goal}`,
    "",
    `Audience: ${plan.brief.audience}`,
    `Offer: ${plan.brief.offer}`,
    `Timeline: ${plan.timelineDays} days`,
    `Provider: ${plan.provider.name} (${plan.provider.mode})`,
    "",
    "## Tasks",
    taskList,
    "",
    "## Review Gates",
    ...plan.reviewGates.map((gate) => `- ${gate}`),
    "",
    "## Roadmap",
    ...plan.roadmap.map((item) => `- Day ${item.day}: ${item.milestone} (${item.owner})`)
  ].join("\n");
}

module.exports = {
  CHANNEL_PLAYBOOK,
  createCampaignId,
  createCampaignBrief,
  createCampaignPlan,
  createPromptPack,
  createProviderConfig,
  exportMarkdown,
  summarizeWorkload
};
