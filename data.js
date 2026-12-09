"use strict";

// Demonstration data. Dates, social posts, metrics, and interpretations are fictional.
var sampleDates = ["2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08"];

var platforms = {
  x: "X (Twitter)",
  instagram: "Instagram",
  telegram: "Telegram",
  reddit: "Reddit",
  youtube: "YouTube"
};

var topicProfiles = [
  {
    id: "ai-study-tools", name: "AI study tools", category: "Education", color: "blue",
    description: "Students are comparing AI note-taking, revision, and quiz tools ahead of exams.",
    summary: "Students value quick practice questions and easier revision. Accuracy, academic rules, and the need to verify generated explanations are the main concerns.",
    historyNote: "Discussion rose after study workflows spread online. The highest volume fell on the final day.",
    opinions: {
      positive: "Students like turning lecture notes into searchable outlines and practice questions.",
      neutral: "Comparisons focus on pricing, export formats, and how well prompts carry context.",
      negative: "Incorrect explanations and unclear course policies are recurring concerns."
    },
    activity: [680, 895, 1100, 910, 1370, 1540, 1980], viewsPerDiscussion: 61, interactionsPerDiscussion: 7.8,
    platforms: [
      { id: "x", share: 32, sentiment: [59, 24, 17], note: "Short workflow demos draw attention, with replies questioning accuracy." },
      { id: "instagram", share: 28, sentiment: [73, 19, 8], note: "Revision reels and before-and-after note templates drive supportive reactions." },
      { id: "telegram", share: 17, sentiment: [52, 36, 12], note: "Study groups exchange prompt packs and practical setup tips." },
      { id: "reddit", share: 23, sentiment: [46, 29, 25], note: "Long threads compare policies and surface examples of unreliable answers." }
    ],
    excerpts: [
      "The flashcard generator makes my revision sessions easier to plan.",
      "Has anyone compared the export options for lecture notes?",
      "The explanation sounded confident but used the wrong formula."
    ]
  },
  {
    id: "esports-finals", name: "Esports finals", category: "Gaming", color: "pink",
    description: "Fans are sharing highlights, match predictions, and reactions to the championship broadcast.",
    summary: "Clutch plays and comeback rounds drove the most enthusiastic reactions. Viewers were split on broadcast pacing and the visibility of live statistics.",
    historyNote: "A warm-up spike preceded the final broadcast. Activity dipped on the fifth day before rebounding for the last matches.",
    opinions: {
      positive: "Fans praise the comeback rounds and the quality of the commentary.",
      neutral: "Threads compare roster decisions and predict the next season’s format.",
      negative: "Some viewers report stream delays and crowded graphics."
    },
    activity: [340, 580, 1090, 1240, 690, 1180, 1610], viewsPerDiscussion: 86, interactionsPerDiscussion: 12.3,
    platforms: [
      { id: "youtube", share: 39, sentiment: [77, 14, 9], note: "Highlight clips keep viewers engaged after the live broadcast." },
      { id: "x", share: 31, sentiment: [63, 22, 15], note: "Team predictions and rapid match reactions dominate." },
      { id: "reddit", share: 21, sentiment: [54, 28, 18], note: "Fans break down tactics and debate roster changes." },
      { id: "telegram", share: 9, sentiment: [61, 25, 14], note: "Fan groups share match schedules and stream updates." }
    ],
    excerpts: [
      "That comeback round was the highlight of the whole finals.",
      "What time will the match replay and stats go up?",
      "The broadcast delay made it hard to follow the live chat."
    ]
  },
  {
    id: "urban-clean-energy", name: "Urban clean energy", category: "Sustainability", color: "mint",
    description: "Residents discuss rooftop solar, electric buses, and the cost of local clean-energy projects.",
    summary: "Electric transit and community solar have broad interest. Cost, installation timelines, and who can access incentives explain much of the disagreement.",
    historyNote: "Activity increased through the sample period as questions shifted from project announcements to cost and access.",
    opinions: {
      positive: "Supporters point to quieter buses and lower neighborhood emissions.",
      neutral: "Residents request eligibility details for rooftop and community solar.",
      negative: "Critics raise upfront costs and limited access for renters."
    },
    activity: [310, 390, 450, 510, 700, 915, 1270], viewsPerDiscussion: 53, interactionsPerDiscussion: 5.4,
    platforms: [
      { id: "x", share: 38, sentiment: [49, 27, 24], note: "Discussion centers on funding, timelines, and transport policy." },
      { id: "instagram", share: 25, sentiment: [65, 24, 11], note: "Short explainers on solar access attract the strongest support." },
      { id: "telegram", share: 22, sentiment: [47, 40, 13], note: "Residents ask practical questions about local programs." },
      { id: "reddit", share: 15, sentiment: [36, 38, 26], note: "Long threads question assumptions behind project cost estimates." }
    ],
    excerpts: [
      "The quieter electric buses make this route easier to live near.",
      "Where can renters check their community solar eligibility?",
      "The installation estimate leaves out what older buildings need."
    ]
  },
  {
    id: "short-form-creators", name: "Short-form creator economy", category: "Culture", color: "amber",
    description: "Creators are sharing changes in audience reach, monetization, and collaboration opportunities.",
    summary: "Creators welcome niche communities and new collaborations. Pressure to post frequently and uneven revenue remain common frustrations.",
    historyNote: "Discussion peaked on December 7, then cooled as the conversation shifted from reach to payout comparisons.",
    opinions: {
      positive: "Smaller creators describe finding engaged, niche audiences.",
      neutral: "Creators compare posting schedules, retention, and payout criteria.",
      negative: "Unpredictable distribution and revenue are the leading complaints."
    },
    activity: [460, 530, 590, 750, 920, 1190, 950], viewsPerDiscussion: 103, interactionsPerDiscussion: 9.1,
    platforms: [
      { id: "instagram", share: 41, sentiment: [62, 21, 17], note: "Creator showcases and collaboration advice lead the discussion." },
      { id: "youtube", share: 32, sentiment: [51, 32, 17], note: "Longer tutorials examine growth and payout strategies." },
      { id: "x", share: 17, sentiment: [37, 28, 35], note: "Creators are more vocal about erratic reach and revenue." },
      { id: "reddit", share: 10, sentiment: [42, 31, 27], note: "Threads compare workload and earnings across platforms." }
    ],
    excerpts: [
      "Short videos helped me find an audience for a very specific hobby.",
      "I’m comparing retention at different posting times this week.",
      "A big reach spike made almost no difference to my payout."
    ]
  },
  {
    id: "campus-mobility", name: "Campus mobility", category: "Student life", color: "slate",
    description: "Students exchange ideas about shuttle reliability, cycling access, and safer evening routes.",
    summary: "Extended shuttle hours are popular, while missed pickups and limited bike parking are the most common complaints.",
    historyNote: "Activity rose after route feedback circulated, followed by a smaller increase at the end of the sample.",
    opinions: {
      positive: "Later shuttle hours make evening study sessions easier to plan.",
      neutral: "Students compare stop locations and the frequency of each route.",
      negative: "Missed pickups and overcrowding are the main complaints."
    },
    activity: [205, 260, 315, 590, 490, 610, 760], viewsPerDiscussion: 41, interactionsPerDiscussion: 4.8,
    platforms: [
      { id: "telegram", share: 43, sentiment: [44, 32, 24], note: "Student groups use threads to report delays and share pickup advice." },
      { id: "instagram", share: 25, sentiment: [58, 26, 16], note: "Route maps and safety reminders are frequently shared." },
      { id: "reddit", share: 20, sentiment: [32, 29, 39], note: "Students describe missed pickups and propose better stop spacing." },
      { id: "x", share: 12, sentiment: [38, 34, 28], note: "Short posts request service updates and public feedback channels." }
    ],
    excerpts: [
      "The extra evening shuttle means I can stay at the library later.",
      "Does the route still stop at the sports gate on weekends?",
      "The last pickup was full before it got to our stop."
    ]
  },
  {
    id: "digital-payment-safety", name: "Digital payment safety", category: "Technology", color: "",
    description: "Users discuss safer mobile payments, suspicious messages, and account recovery experiences.",
    summary: "Clear in-app warnings are well received. Frustration centers on slow dispute handling and uncertainty about reporting channels.",
    historyNote: "The discussion grew in stages, with the most activity at the end of the sample period.",
    opinions: {
      positive: "Clear warnings and merchant confirmation screens make users more confident.",
      neutral: "Users compare reporting channels and dispute timelines.",
      negative: "Slow support responses and unclear recovery steps cause frustration."
    },
    activity: [180, 330, 300, 355, 430, 510, 635], viewsPerDiscussion: 64, interactionsPerDiscussion: 6.2,
    platforms: [
      { id: "x", share: 36, sentiment: [31, 26, 43], note: "Users share service complaints and ask for help identifying official support." },
      { id: "telegram", share: 28, sentiment: [36, 39, 25], note: "Groups share safety reminders and discuss reporting procedures." },
      { id: "reddit", share: 23, sentiment: [29, 37, 34], note: "Detailed posts compare recovery and dispute experiences." },
      { id: "youtube", share: 13, sentiment: [55, 32, 13], note: "How-to videos attract more positive responses about safety features." }
    ],
    excerpts: [
      "The confirmation step made the app feel safer when I paid a new merchant.",
      "Which in-app channel should I use to report a suspicious payment request?",
      "I still can’t tell how far along my dispute is after a week."
    ]
  }
];

// Build the reports from the same numbers used by the dashboard.
var sampleTopics = [];
var sampleDiscussions = [];

function buildSamples() {
  var engagementWeights = { x: 0.9, instagram: 1.28, telegram: 0.85, reddit: 0.92, youtube: 1.13 };
  for (var i = 0; i < topicProfiles.length; i++) {
    var topic = topicProfiles[i];
    topic.history = [];
    topic.totals = { volume: 0, engagement: 0, views: 0 };
    topic.breakdown = [];
    for (var day = 0; day < sampleDates.length; day++) {
      var volume = topic.activity[day];
      var engagement = Math.round(volume * topic.interactionsPerDiscussion * (0.88 + (day % 4) * 0.08));
      var views = Math.round(volume * topic.viewsPerDiscussion);
      topic.history.push({ date: sampleDates[day], volume: volume, engagement: engagement, views: views });
      topic.totals.volume += volume;
      topic.totals.engagement += engagement;
      topic.totals.views += views;
    }
    var weight = 0;
    for (var p = 0; p < topic.platforms.length; p++) {
      weight += topic.platforms[p].share * engagementWeights[topic.platforms[p].id];
    }
    var remainingVolume = topic.totals.volume;
    var remainingEngagement = topic.totals.engagement;
    var positive = 0;
    var negative = 0;
    for (var p = 0; p < topic.platforms.length; p++) {
      var platform = topic.platforms[p];
      platform.name = platforms[platform.id];
      var last = p === topic.platforms.length - 1;
      platform.volume = last ? remainingVolume : Math.round(topic.totals.volume * platform.share / 100);
      platform.engagement = last ? remainingEngagement : Math.round(topic.totals.engagement * platform.share * engagementWeights[platform.id] / weight);
      remainingVolume -= platform.volume;
      remainingEngagement -= platform.engagement;
      positive += platform.volume * platform.sentiment[0];
      negative += platform.volume * platform.sentiment[2];
      topic.breakdown.push(platform);
      for (var day = 0; day < sampleDates.length; day++) {
        if ((day + p) % 4 === 0 && day < sampleDates.length - 1) continue;
        sampleDiscussions.push({
          topicId: topic.id, date: sampleDates[day], platform: platform.id,
          text: topic.excerpts[(day + p) % topic.excerpts.length]
        });
      }
    }
    positive = Math.round(positive / topic.totals.volume);
    negative = Math.round(negative / topic.totals.volume);
    topic.sentiment = [positive, 100 - positive - negative, negative];
    topic.recent = topic.history[topic.history.length - 1];
    var previous = topic.history[topic.history.length - 2];
    topic.change = Math.round((topic.recent.volume - previous.volume) / previous.volume * 100);
    sampleTopics.push(topic);
  }
}

buildSamples();

var sociqData = {
  platforms: platforms,
  firstDate: sampleDates[0],
  lastDate: sampleDates[sampleDates.length - 1],
  featured: function () { return sampleTopics[0]; },
  topic: function (id) {
    for (var i = 0; i < sampleTopics.length; i++) {
      if (sampleTopics[i].id === id) return sampleTopics[i];
    }
  },
  trending: function () {
    return sampleTopics.slice().sort(function (a, b) { return b.recent.volume - a.recent.volume; });
  },
  search: function (filters) {
    var keyword = filters.q.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    var results = [];
    for (var i = 0; i < sampleTopics.length; i++) {
      var topic = sampleTopics[i];
      var matches = [];
      for (var j = 0; j < sampleDiscussions.length; j++) {
        var post = sampleDiscussions[j];
        if (post.topicId !== topic.id) continue;
        if (filters.platform && post.platform !== filters.platform) continue;
        if (filters.from && post.date < filters.from) continue;
        if (filters.to && post.date > filters.to) continue;
        var text = (topic.name + " " + topic.category + " " + topic.description + " " + post.text).toLowerCase();
        text = " " + text.replace(/[^a-z0-9]+/g, " ") + " ";
        if (!keyword || text.indexOf(" " + keyword + " ") !== -1) matches.push(post);
      }
      if (matches.length) {
        matches.sort(function (a, b) { return b.date.localeCompare(a.date); });
        results.push({ topic: topic, matches: matches });
      }
    }
    return results.sort(function (a, b) { return b.matches.length - a.matches.length || b.topic.recent.volume - a.topic.recent.volume; });
  }
};
