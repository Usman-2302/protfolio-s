// How a project runs, four steps (EXPERIENCE.md Home 5). Working copy; final words in the content round.
// No durations or promises that Samra has not confirmed.
export type Step = {
  key: "brief" | "plan" | "make" | "launch";
  title: string;
  line: string;
  text: string;
  /** What the client sends or does at this step. */
  you: string;
  /** What the client has at the end of it. */
  get: string;
};

export const process: Step[] = [
  {
    key: "brief",
    title: "Brief",
    line: "Tell me about the business",
    text: "A short call or a WhatsApp chat about what you sell, who buys it and what a good month would look like.",
    you: "Your page link, your offer and any clips or photos you already have.",
    get: "A straight answer on whether I can help, and a quote.",
  },
  {
    key: "plan",
    title: "Plan",
    line: "Agree what we make and why",
    text: "Content ideas and hooks, the posting dates, and for ads the audience, the offer and how the budget is split.",
    you: "A yes, or changes to the plan.",
    get: "A one-page plan and a content calendar.",
  },
  {
    key: "make",
    title: "Make",
    line: "Edit, write and design",
    text: "Reels edited from your clips, captions and ad copy written, posts designed. Each piece comes to you for review first.",
    you: "Raw clips when we need new ones, and your notes on each draft.",
    get: "Finished pieces in the right format for feed, stories and ads.",
  },
  {
    key: "launch",
    title: "Launch and report",
    line: "Go live, then measure",
    text: "Posts scheduled, ads launched and watched every week. Then a report in plain words: what came in, what it cost, what changes next.",
    you: "Replies to the inquiries that come in.",
    get: "A monthly report and the next month's plan.",
  },
];
