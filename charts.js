"use strict";

// Chart.js draws these charts. The numbers still come from data.js.
var sociqCharts = {
  draw: function (id, type, labels, datasets, options) {
    var canvas = document.getElementById(id);
    if (typeof Chart !== "function") {
      canvas.hidden = true;
      var note = document.createElement("p");
      note.className = "chart-unavailable";
      note.textContent = "The chart is unavailable. Values are listed in the report.";
      canvas.parentElement.appendChild(note);
      return;
    }
    Chart.defaults.color = "#F4F6F3";
    Chart.defaults.font.family = '"Segoe UI", system-ui, sans-serif';
    options.responsive = true;
    options.maintainAspectRatio = false;
    options.animation = false;
    options.plugins.tooltip = {
      backgroundColor: "#101C2C",
      titleColor: "#FFFFFF",
      bodyColor: "#F4F6F3",
      borderColor: "#20B8A5",
      borderWidth: 1
    };
    return new Chart(canvas, {
      type: type,
      data: { labels: labels, datasets: datasets },
      options: options
    });
  },

  axes: function () {
    return {
      x: { grid: { display: false }, ticks: { maxRotation: 0 } },
      y: { beginAtZero: true, grid: { color: "#101C2C" } }
    };
  },

  history: function (id, topic, controlId) {
    var labels = [];
    var totals = { volume: [], engagement: [], views: [] };
    var titles = { volume: "Discussions", engagement: "Interactions", views: "Views" };
    for (var i = 0; i < topic.history.length; i++) {
      var day = topic.history[i];
      labels.push(formatDay(day.date));
      totals.volume.push(day.volume);
      totals.engagement.push(day.engagement);
      totals.views.push(day.views);
    }
    var chart = this.draw(id, "line", labels, [{
      label: titles.volume,
      data: totals.volume,
      borderColor: "#20B8A5",
      backgroundColor: "#101C2C",
      borderWidth: 2,
      pointRadius: 3,
      tension: 0.26,
      fill: true
    }], { scales: this.axes(), plugins: { legend: { display: false } } });
    if (chart && controlId) {
      document.getElementById(controlId).onchange = function () {
        chart.data.datasets[0].label = titles[this.value];
        chart.data.datasets[0].data = totals[this.value];
        chart.canvas.setAttribute("aria-label", titles[this.value] + " by day for " + topic.name);
        chart.update();
      };
    }
  },

  sentiment: function (id, topic) {
    this.draw(id, "doughnut", ["Positive", "Neutral", "Negative"], [{
      data: topic.sentiment,
      backgroundColor: ["#20B8A5", "#FFFFFF", "#101C2C"],
      borderColor: ["#183B4E", "#183B4E", "#F4F6F3"], borderWidth: 2, hoverOffset: 7
    }], { cutout: "70%", plugins: { legend: { display: false } } });
  },

  platformNames: function (topic) {
    var names = [];
    for (var i = 0; i < topic.breakdown.length; i++) {
      var platform = topic.breakdown[i];
      names.push(platform.id === "x" ? "X" : platform.name);
    }
    return names;
  },

  platforms: function (id, topic, controlId) {
    var volumes = [];
    var interactions = [];
    for (var i = 0; i < topic.breakdown.length; i++) {
      volumes.push(topic.breakdown[i].volume);
      interactions.push(topic.breakdown[i].engagement);
    }
    var chart = this.draw(id, "bar", this.platformNames(topic), [{
      label: "Discussions", data: volumes,
      backgroundColor: "#20B8A5",
      maxBarThickness: 48, borderRadius: 5
    }], { scales: this.axes(), plugins: { legend: { display: false } } });
    if (chart) {
      document.getElementById(controlId).onchange = function () {
        var discussion = this.value === "volume";
        var label = discussion ? "Discussions" : "Interactions";
        chart.data.datasets[0].label = label;
        chart.data.datasets[0].data = discussion ? volumes : interactions;
        chart.canvas.setAttribute("aria-label", label + " by platform for " + topic.name);
        chart.update();
      };
    }
  },

  platformSentiment: function (id, topic) {
    var positive = [];
    var neutral = [];
    var negative = [];
    for (var i = 0; i < topic.breakdown.length; i++) {
      positive.push(topic.breakdown[i].sentiment[0]);
      neutral.push(topic.breakdown[i].sentiment[1]);
      negative.push(topic.breakdown[i].sentiment[2]);
    }
    var axes = this.axes();
    axes.x.stacked = true;
    axes.y.stacked = true;
    axes.y.max = 100;
    this.draw(id, "bar", this.platformNames(topic), [
      { label: "Positive %", data: positive, backgroundColor: "#20B8A5", maxBarThickness: 43 },
      { label: "Neutral %", data: neutral, backgroundColor: "#FFFFFF", maxBarThickness: 43 },
      { label: "Negative %", data: negative, backgroundColor: "#101C2C", borderColor: "#F4F6F3", borderWidth: 1, maxBarThickness: 43 }
    ], { scales: axes, plugins: { legend: { position: "bottom" } } });
  }
};
