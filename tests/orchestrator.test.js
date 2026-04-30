const test = require("node:test");
const assert = require("node:assert/strict");
const { createCampaignPlan, summarizeWorkload } = require("../src/orchestrator");

test("createCampaignPlan creates strategy and production tasks", () => {
  const plan = createCampaignPlan({
    goal: "Launch an AI automation service",
    audience: "small business owners",
    channels: ["youtube", "email"]
  });

  assert.equal(plan.tasks.length, 4);
  assert.equal(summarizeWorkload(plan).youtube, 2);
  assert.match(plan.tasks[0].prompt, /Launch an AI automation service/);
});

test("createCampaignPlan validates core brief fields", () => {
  assert.throws(() => createCampaignPlan({ goal: "Launch" }), /goal and audience/);
});

