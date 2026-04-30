const playbook = {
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
  }
};

const stages = ["strategy", "production", "distribution", "review"];
let activePlan;

function createPlan(input) {
  const channels = Object.keys(playbook);
  const brief = {
    goal: input.goal,
    audience: input.audience,
    offer: input.offer,
    timelineDays: Number(input.timelineDays),
    brandVoice: "clear, confident, practical, and human"
  };
  const tasks = channels.flatMap((channel) => stages.map((stage, index) => ({
    id: `${channel}-${stage}`,
    channel,
    stage,
    priority: index + 1,
    title: `${playbook[channel].label}: ${stage} task`,
    prompt: createPrompt(stage, channel, brief)
  })));

  return {
    brief,
    channels,
    tasks,
    promptPack: channels.map((channel) => ({
      channel,
      title: `${playbook[channel].label} campaign prompt`,
      prompt: `Build a ${playbook[channel].angle} for ${brief.audience}. Goal: ${brief.goal}. Offer: ${brief.offer}.`
    })),
    reviewGates: [
      "Specific to the audience",
      "Offer is clear in five seconds",
      "One measurable action per asset",
      "Human review before publishing"
    ]
  };
}

function createPrompt(stage, channel, brief) {
  const item = playbook[channel];
  const instructions = {
    strategy: `Define a ${item.angle}.`,
    production: `Create a ${item.asset}.`,
    distribution: `Write a checklist that improves ${item.kpi}.`,
    review: "Review for clarity, audience fit, and one next action."
  };

  return `${instructions[stage]} Goal: ${brief.goal}. Audience: ${brief.audience}. Offer: ${brief.offer}.`;
}

function exportMarkdown(plan) {
  return [
    `# ${plan.brief.goal}`,
    "",
    `Audience: ${plan.brief.audience}`,
    `Offer: ${plan.brief.offer}`,
    `Timeline: ${plan.brief.timelineDays} days`,
    "",
    "## Tasks",
    ...plan.tasks.map((task) => `- [ ] ${task.title}: ${task.prompt}`),
    "",
    "## Review Gates",
    ...plan.reviewGates.map((gate) => `- ${gate}`)
  ].join("\n");
}

function render(plan) {
  activePlan = plan;
  document.querySelector("#brief").innerHTML = `
    <span>Campaign brief</span>
    <h2>${plan.brief.goal}</h2>
    <p>Audience: ${plan.brief.audience}</p>
    <p>Offer: ${plan.brief.offer}</p>
    <div class="metric"><b>${plan.tasks.length}</b><small>AI-ready tasks</small></div>
  `;

  document.querySelector("#tasks").innerHTML = `
    <span>Execution timeline</span>
    ${plan.tasks.slice(0, 12).map((task, index) => `
      <div class="task">
        <i>${String(index + 1).padStart(2, "0")}</i>
        <div>
          <strong>${task.title}</strong>
          <small>${task.channel} / ${task.stage}</small>
        </div>
      </div>
    `).join("")}
  `;

  document.querySelector("#prompts").innerHTML = `
    <span>Prompt pack</span>
    ${plan.promptPack.map((item) => `
      <div class="prompt-card">
        <strong>${item.title}</strong>
        <p>${item.prompt}</p>
      </div>
    `).join("")}
  `;

  document.querySelector("#export-preview").textContent = exportMarkdown(plan);
}

function readForm() {
  return {
    goal: document.querySelector("#goal").value,
    audience: document.querySelector("#audience").value,
    offer: document.querySelector("#offer").value,
    timelineDays: document.querySelector("#timeline").value
  };
}

document.querySelector("#campaign-form").addEventListener("submit", (event) => {
  event.preventDefault();
  render(createPlan(readForm()));
});

document.querySelector("#copy-json").addEventListener("click", () => {
  navigator.clipboard?.writeText(JSON.stringify(activePlan, null, 2));
});

document.querySelector("#copy-md").addEventListener("click", () => {
  navigator.clipboard?.writeText(exportMarkdown(activePlan));
});

render(createPlan(readForm()));
