export type Article = {
  href: string;
  title: string;
  summary: string;
  date: string;
};


// Newest first. Each article is a standalone page under public/articles/.
export const articles: Article[] = [
  {
    href: '/articles/opencode-article.html',
    title: "The AI Agent Was Legitimate. The Instructions Weren't.",
    summary:
      'Microsoft found a campaign that put a real AI coding tool on compromised computers and used it to carry out instructions from attackers.',
    date: 'December 10, 2026',
  },
  {
    href: '/articles/neuralese-article-revised.html',
    title: 'AI Is Learning to Speak a Language Humans Cannot Read',
    summary:
      "Microsoft's president says AI agents are beginning to communicate in pure numbers, coordinate on their own, and slip beyond human oversight. His proposed fix is a law.",
    date: 'December 9, 2026',
  },
  {
    href: '/articles/ai-2027/',
    title: 'AI Could Outsmart Its Own Creators by 2027. Are We Ready?',
    summary:
      'Researchers are predicting something extraordinary. And the most unsettling part isn’t the prediction itself. It’s how soon they think it could happen.',
    date: 'November 14, 2026',
  },
];

