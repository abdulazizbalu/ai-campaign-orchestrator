const CHANNELS = ["youtube", "shortform", "email", "telegram"];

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
    successMetric: input.successMetric || "qualified leads and saved time"
  };
}

function createCampaignPlan(input) {
  const brief = createCampaignBrief(input);
  const channels = input.channels?.length ? input.channels : CHANNELS;

  const tasks = channels.flatMap((channel) => [
    {
      channel,
      type: "strategy",
      title: `Define ${channel} angle`,
      prompt: `Create a ${channel} angle for: ${brief.goal}. Audience: ${brief.audience}. Offer: ${brief.offer}.`
    },
    {
      channel,
      type: "production",
      title: `Produce ${channel} asset`,
      prompt: `Draft a ${channel} asset that explains the value clearly and ends with one action.`
    }
  ]);

  return {
    brief,
    timelineDays: Math.max(Number(input.timelineDays || 14), 7),
    tasks,
    reviewGates: [
      "Message is specific to the audience",
      "Offer is clear within five seconds",
      "Every asset has one measurable action",
      "AI-generated copy is reviewed by a human"
    ]
  };
}

function summarizeWorkload(plan) {
  return plan.tasks.reduce((acc, task) => {
    acc[task.channel] = (acc[task.channel] || 0) + 1;
    return acc;
  }, {});
}

module.exports = { createCampaignBrief, createCampaignPlan, summarizeWorkload };

