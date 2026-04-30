const campaign = {
  goal: "Launch an AI automation service",
  audience: "small business owners",
  offer: "save five hours per week with practical automation",
  channels: ["youtube", "shortform", "email", "telegram"]
};

const tasks = campaign.channels.flatMap((channel) => [
  { channel, type: "strategy", title: `Define ${channel} angle` },
  { channel, type: "production", title: `Produce ${channel} asset` }
]);

document.querySelector("#brief").innerHTML = `
  <span>Campaign brief</span>
  <h2>${campaign.goal}</h2>
  <p>Audience: ${campaign.audience}</p>
  <p>Offer: ${campaign.offer}</p>
  <div class="metric"><b>${tasks.length}</b><small>AI-ready tasks</small></div>
`;

document.querySelector("#tasks").innerHTML = `
  <span>Execution timeline</span>
  ${tasks.map((task, index) => `
    <div class="task">
      <i>${String(index + 1).padStart(2, "0")}</i>
      <div>
        <strong>${task.title}</strong>
        <small>${task.channel} / ${task.type}</small>
      </div>
    </div>
  `).join("")}
`;
