const test = require("node:test");
const assert = require("node:assert/strict");
const { createCampaignPlan, createProviderConfig, exportMarkdown, summarizeWorkload } = require("../src/orchestrator");

test("createCampaignPlan creates a complete task system", () => {
  const plan = createCampaignPlan({
    goal: "Launch an AI automation service",
    audience: "small business owners",
    channels: ["youtube", "email"]
  });

  assert.equal(plan.tasks.length, 8);
  assert.equal(summarizeWorkload(plan).youtube, 4);
  assert.equal(plan.promptPack.length, 2);
  assert.equal(plan.risks.length, 2);
  assert.equal(plan.roadmap.length, 4);
  assert.equal(plan.provider.name, "mock");
  assert.match(plan.tasks[0].prompt, /Launch an AI automation service/);
});

test("createCampaignPlan validates core brief fields", () => {
  assert.throws(() => createCampaignPlan({ goal: "Launch" }), /goal and audience/);
});

test("exportMarkdown creates an execution brief", () => {
  const plan = createCampaignPlan({
    goal: "Launch a creator analytics product",
    audience: "YouTube creators",
    channels: ["shortform"]
  });

  const markdown = exportMarkdown(plan);

  assert.match(markdown, /# Launch a creator analytics product/);
  assert.match(markdown, /Provider: mock/);
  assert.match(markdown, /Review Gates/);
});

test("createProviderConfig supports API-ready provider modes", () => {
  assert.deepEqual(createProviderConfig({ name: "openai", model: "gpt-4.1-mini" }), {
    name: "openai",
    model: "gpt-4.1-mini",
    mode: "api-ready",
    env: ["OPENAI_API_KEY"]
  });
});
