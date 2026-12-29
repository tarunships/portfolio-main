export const articles = [
  {
    slug: "working-alongside-ai",
    title: "Working Alongside AI",
    description: "How I use AI to compare approaches, check assumptions and review work while keeping the final decisions in my hands.",
    topic: "AI and collaboration",
    image: "/images/article-reversible-releases.png",
    intro: "I used to think the best way to work with AI was to ask a clever question and wait for a clever answer. The more I built with it, the more I saw a better pattern: bring a clear goal, invite useful help, and stay responsible for every decision that follows.",
    sections: [
      ["Start with a direction, not a prompt trick", "It is tempting to collect prompt formulas and hope one unlocks consistently good results. I get more value from explaining the actual task: what I am trying to make, who it is for, and what a useful outcome would look like. That context gives the model somewhere to aim. If I cannot describe the problem clearly, a polished answer will not fix that. Often the first useful step is asking AI to help me clarify the question itself."],
      ["Give AI work that benefits from a second pass", "I reach for AI when a task has room for exploration: generating several approaches, finding gaps in an outline, or translating an unfamiliar idea into plain language. It is useful as a fast partner for rough drafts and alternatives. I still prefer to make the final call on product direction, voice, and tradeoffs. The collaboration works best when I can compare suggestions against a real goal instead of treating the first answer as a verdict."],
      ["Keep the work inspectable", "A confident answer can hide a shaky assumption. When the result affects code, users, or an important decision, I break it into pieces I can check. I ask where a claim came from, try examples that could disprove it, and review changes in the context of the surrounding system. Small, inspectable steps make it easier to catch a mistake before it becomes part of a much larger result."],
      ["Use disagreement as a tool", "If an answer feels too neat, I ask for the strongest objection or for another solution with different tradeoffs. That does not guarantee the model will find the right challenge, but it gives me something concrete to consider. I also compare its answer with what I know about the project and the people who will use it. The goal is not to win an argument with a tool; it is to make my reasoning less narrow."],
      ["Make room for the human part", "AI can help me move through repetitive steps, but it does not experience the consequences of the work. People do. That is why I keep human review close to choices involving trust, access, and the way a product feels to use. Speed is helpful when it gives me more time for judgment. It is less helpful when speed becomes a reason to stop paying attention."],
      ["A collaboration I can stand behind", "My approach keeps changing as the tools change, but one principle has held up: AI is most useful when it expands what I can consider while leaving me accountable for what I choose. I bring direction and context, let the model help explore the space, then test and shape the result. That balance makes the work faster without making it feel like someone else made it for me."]
    ]
  },
  {
    slug: "making-sense-of-information-with-ai",
    title: "Mapping Information With AI",
    description: "How I use AI to connect ideas across documents, trace claims back to their sources and check the evidence.",
    topic: "AI and knowledge",
    image: "/images/article-ai-mapping.jpg",
    intro: "When I work with a large set of documents, the hard part is rarely finding words. It is finding the relationship between them. AI can help me trace those connections, but I want every route through the information to lead back to something I can inspect.",
    sections: [
      ["The search box is only the beginning", "A search can return a page that contains the right word and still miss the point. The answer may use different language, or depend on a qualification buried nearby. I think of the task as building a map: identify the ideas in the collection, notice where they connect, and keep enough context to tell similar looking paths apart. AI can help explore that space, especially when the collection is too large to skim from beginning to end."],
      ["Preserve where an idea came from", "Before asking a model to summarize a collection, I want each extracted passage tied to its document and location. That simple connection makes a response easier to check. It also helps reveal when a sentence has been separated from a heading, table, or exception that changes its meaning. The source trail should travel with the information through retrieval and generation, rather than being added after the answer is already written."],
      ["Look for connections, then verify them", "AI is good at proposing relationships between ideas. Two reports may describe the same pattern with different terms, or a later document may update an earlier recommendation. Those connections can save time, but they are starting points. I follow the link back to the relevant passages and check whether they support the same conclusion. Sometimes the useful discovery is that two sources disagree, not that they can be blended into one neat summary."],
      ["Design answers for a reader's next move", "A summary should help someone decide what to do next. I find it more useful when the main point is concise, the supporting passages are easy to open, and uncertainty is visible. A reader should be able to move from a claim to its evidence without restarting the search. When the documents do not answer the question, a clear gap is more helpful than an answer that fills the space with a plausible guess."],
      ["Keep the map legible", "More results do not always make exploration better. A dense network of links can make the collection feel harder to understand than it was before. I would rather surface a few strong connections, explain why they appear related, and let a person expand outward when needed. Good structure gives a reader landmarks: what is central, what is supporting detail, and where different sources take different routes."],
      ["Useful intelligence stays connected to evidence", "I see AI as a way to make a body of knowledge easier to navigate, not as a replacement for the knowledge itself. The model can help summarize, compare, and suggest paths. The documents remain the ground beneath those paths. When the system keeps its sources close and makes its limits clear, people can explore faster while keeping the final interpretation in their own hands."]
    ]
  },
  {
    slug: "building-and-growing-alone",
    title: "Building and Growing Alone",
    description: "How I choose what to build, get useful feedback from users and decide when to ship a product as a solo developer.",
    topic: "Building products",
    image: "/images/article-feature.jpeg",
    intro: "Working alone gives me the freedom to take an idea from a blank page to a working product. It also means I have to find my own feedback, choose what deserves attention, and decide when to stop polishing in private and let other people in.",
    sections: [
      ["Start small enough to finish", "When I have a new idea, it is easy to imagine the complete product all at once. I make progress when I reduce that picture to one useful task someone can actually complete. A small first version gives me a finish line and a way to learn. It might be a focused workflow, a single useful view, or a clear answer to one recurring problem. The point is to make the idea tangible before its edges grow too wide."],
      ["Let a working version teach you", "A prototype helps me notice things that planning tends to hide. A step that sounded obvious may confuse a new user. An integration may be more effort than the central feature. A detail I thought was essential may never come up. I try to put a real version in front of someone early enough that their reaction can still change the plan. Their questions often reveal the product more clearly than my own explanation."],
      ["Choose a pace I can repeat", "Building alone can make every task feel like it belongs to me right now. If I treat every idea as urgent, I trade steady progress for a long list of half finished improvements. I make a short plan around one main outcome, then leave room for maintenance and rest. A pace I can repeat for months is more valuable than a burst of late nights followed by weeks of avoiding the project."],
      ["Make feedback part of the work", "Growth does not happen in isolation just because the building does. I need conversations with users, peers, and people who see the product differently than I do. I try to ask about what they were doing, where they got stuck, and what they expected to happen. Specific stories are easier to act on than a request for a general opinion. Feedback becomes useful when it changes a choice I make."],
      ["Grow without losing the thread", "As interest grows, the temptation is to add features for every new request. I look for a repeated need that fits the original purpose and helps more people get value. Saying yes to every direction can make a product harder to explain and harder to maintain. A clear point of view helps me decide which opportunities support the work and which ones pull it away from what made it useful."],
      ["Solo does not have to mean unsupported", "I may write the code and make the product decisions on my own, but I do not have to do every part without help. Users can reveal rough edges, peers can challenge my assumptions, and good tools can take routine work off my plate. Building alone has taught me to value those connections. The product can be personal in how it begins and still grow through the people who choose to use it."]
    ]
  }
];
