"use strict";

function metric(label, value, note) {
  return `<article class="panel metric"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`;
}

function historyPanel(topic, title) {
  var rows = "";
  for (var i = 0; i < topic.history.length; i++) {
    var day = topic.history[i];
    rows += `<tr><td>${formatDay(day.date)}</td><td>${formatNumber(day.volume)}</td><td>${formatNumber(day.engagement)}</td><td>${formatNumber(day.views)}</td></tr>`;
  }
  return `<section class="panel report-card" aria-labelledby="history-title">
    <div class="chart-title-row"><div><h2 id="history-title">${title}</h2><p>Daily activity across the sample period</p></div>
      <label class="field"><span class="visually-hidden">Chart metric</span><select id="history-metric"><option value="volume">Discussions</option><option value="engagement">Interactions</option><option value="views">Views</option></select></label>
    </div>
    <div class="chart-frame"><canvas id="history-chart" role="img" aria-label="Discussions by day for ${safe(topic.name)}"></canvas></div>
    <details class="chart-values"><summary>View daily values</summary>
      <div class="table-wrap"><table class="stats-table">
        <thead><tr><th scope="col">Date</th><th scope="col">Discussions</th><th scope="col">Interactions</th><th scope="col">Views</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
    </details>
  </section>`;
}

function reportHeading(topic, insights, origin) {
  var dashboard = dashboardLink(origin);
  var analysis = topicLink("topic", topic, origin);
  var detail = topicLink("insights", topic, origin);
  return `<section class="topic-heading">
    <nav class="back-row" aria-label="Report navigation"><a href="${safe(insights ? analysis : dashboard)}">${insights ? "Back to Topic Analysis" : "Back to Dashboard"}</a></nav>
    <div class="detail-title-row"><div>
      <p class="eyebrow"><span class="signal"></span> ${insights ? "Digital insights" : "Topic analysis"}</p>
      <h1>${safe(topic.name)}</h1>
      <p class="muted">${safe(topic.description)}</p>
      <div class="detail-meta"><span class="tag tag-${topic.color || "slate"}">${safe(topic.category)}</span><span>${formatRange(sociqData.firstDate, sociqData.lastDate)}</span><span>· Sample data</span></div>
    </div><div class="heading-actions"><a class="btn ${insights ? "btn-outline" : "btn-primary"}" href="${safe(insights ? dashboard : detail)}">${insights ? "Back to Dashboard" : "View Digital Insights"}</a></div></div>
  </section>`;
}

function showTopic(topic, origin, root) {
  var rate = (topic.totals.engagement / topic.totals.views * 100).toFixed(1);
  var movement = (topic.change >= 0 ? "+" : "−") + Math.abs(topic.change) + "%";
  root.innerHTML = `${reportHeading(topic, false, origin)}
    <section class="metrics-grid" aria-label="Engagement statistics">
      ${metric("Total views", formatNumber(topic.totals.views), "Across the sample period")}
      ${metric("Interactions", formatNumber(topic.totals.engagement), "Reactions, replies, and shares")}
      ${metric("Engagement rate", rate + "%", "Interactions divided by views")}
      ${metric("Discussions", formatNumber(topic.totals.volume), movement + " on the latest day")}
    </section>
    <div class="report-grid">
      ${historyPanel(topic, "Discussion activity")}
      <section class="panel report-card" aria-labelledby="sentiment-title">
        <h2 id="sentiment-title">Sentiment distribution</h2><p>Share of discussions by sentiment</p>
        <div class="chart-frame compact"><canvas id="sentiment-chart" role="img" aria-label="Sentiment distribution for ${safe(topic.name)}"></canvas></div>
        <ul class="sentiment-list">
          <li><i class="key-dot positive" aria-hidden="true"></i> Positive <strong>${topic.sentiment[0]}%</strong></li>
          <li><i class="key-dot neutral" aria-hidden="true"></i> Neutral <strong>${topic.sentiment[1]}%</strong></li>
          <li><i class="key-dot negative" aria-hidden="true"></i> Negative <strong>${topic.sentiment[2]}%</strong></li>
        </ul>
      </section>
    </div>
    <div class="report-grid">
      <section class="panel report-card"><h2>Discussion summary</h2><p>${safe(topic.summary)}</p><ul>
        <li><strong>Positive.</strong> ${safe(topic.opinions.positive)}</li>
        <li><strong>Neutral.</strong> ${safe(topic.opinions.neutral)}</li>
        <li><strong>Negative.</strong> ${safe(topic.opinions.negative)}</li>
      </ul></section>
      <section class="panel report-card"><h2>Historical overview</h2><p>${safe(topic.historyNote)}</p><p>The latest day recorded <strong>${formatNumber(topic.recent.volume)}</strong> discussions, a <strong>${Math.abs(topic.change)}%</strong> ${topic.change >= 0 ? "increase" : "decrease"} from the previous day.</p></section>
    </div>`;
  sociqCharts.history("history-chart", topic, "history-metric");
  sociqCharts.sentiment("sentiment-chart", topic);
}

function showInsights(topic, origin, root) {
  var leader = topic.breakdown[0];
  var engager = leader;
  var supportive = leader;
  var critical = leader;
  var peak = topic.history[0];
  var rows = "";
  var opinions = "";
  for (var i = 0; i < topic.breakdown.length; i++) {
    var platform = topic.breakdown[i];
    if (platform.volume > leader.volume) leader = platform;
    if (platform.engagement > engager.engagement) engager = platform;
    if (platform.sentiment[0] > supportive.sentiment[0]) supportive = platform;
    if (platform.sentiment[2] > critical.sentiment[2]) critical = platform;
    rows += `<tr><th scope="row">${safe(platform.name)}</th>
      <td>${formatNumber(platform.volume)}</td><td>${formatNumber(platform.engagement)}</td>
      <td>${platform.sentiment[0]}%</td><td>${platform.sentiment[1]}%</td><td>${platform.sentiment[2]}%</td></tr>`;
    opinions += `<div><dt>${safe(platform.name)}</dt><dd>${safe(platform.note)}</dd></div>`;
  }
  for (var i = 0; i < topic.history.length; i++) {
    if (topic.history[i].volume > peak.volume) peak = topic.history[i];
  }
  root.innerHTML = `${reportHeading(topic, true, origin)}
    <section class="metrics-grid" aria-label="Platform highlights">
      ${metric("Most active platform", safe(leader.name), formatNumber(leader.volume) + " discussions · " + leader.share + "% share")}
      ${metric("Most interactions", safe(engager.name), formatNumber(engager.engagement) + " interactions")}
      ${metric("Most positive audience", safe(supportive.name), supportive.sentiment[0] + "% positive")}
      ${metric("Peak discussion day", formatDay(peak.date), formatNumber(peak.volume) + " discussions")}
    </section>
    <div class="report-grid even">
      <section class="panel report-card" aria-labelledby="comparison-title">
        <div class="chart-title-row"><div><h2 id="comparison-title">Platform comparison</h2><p>Volume and interactions on each platform</p></div>
          <label class="field"><span class="visually-hidden">Platform comparison metric</span><select id="platform-metric"><option value="volume">Discussions</option><option value="engagement">Interactions</option></select></label>
        </div>
        <div class="chart-frame"><canvas id="platform-chart" role="img" aria-label="Discussions by platform for ${safe(topic.name)}"></canvas></div>
      </section>
      <section class="panel report-card" aria-labelledby="platform-sentiment-title">
        <h2 id="platform-sentiment-title">Sentiment by platform</h2><p>Positive, neutral, and negative shares per platform</p>
        <div class="chart-frame"><canvas id="platform-sentiment-chart" role="img" aria-label="Sentiment by platform for ${safe(topic.name)}"></canvas></div>
      </section>
    </div>
    <section class="panel report-card">
      <h2>Platform references</h2><p>Activity and engagement across the platforms represented for this topic.</p>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Platform statistics table">
        <table class="stats-table">
          <thead><tr><th scope="col">Platform</th><th scope="col">Discussions</th><th scope="col">Interactions</th><th scope="col">Positive</th><th scope="col">Neutral</th><th scope="col">Negative</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </section>
    <div class="report-grid">
      ${historyPanel(topic, "Historical digital trends")}
      <section class="panel report-card"><h2>Analytical findings</h2>
        <p>${safe(leader.name)} carried the largest share of discussion. ${safe(critical.name)} had the highest negative share at ${critical.sentiment[2]}%.</p>
        <p>${safe(topic.historyNote)}</p>
        <dl class="platform-opinions">${opinions}</dl>
      </section>
    </div>
    <section class="panel report-card">
      <h2>Detailed sentiment insights</h2><ul>
        <li><strong>Positive.</strong> ${safe(topic.opinions.positive)} ${safe(supportive.name)} had the highest positive share at ${supportive.sentiment[0]}%.</li>
        <li><strong>Neutral.</strong> ${safe(topic.opinions.neutral)}</li>
        <li><strong>Negative.</strong> ${safe(topic.opinions.negative)} ${safe(critical.note)}</li>
      </ul>
    </section>`;
  sociqCharts.platforms("platform-chart", topic, "platform-metric");
  sociqCharts.platformSentiment("platform-sentiment-chart", topic);
  sociqCharts.history("history-chart", topic, "history-metric");
}
