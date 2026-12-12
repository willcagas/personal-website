/**
 * Writings: blog posts (/content/blog/*.md) and research papers
 * (/content/research/*.md). A file's frontmatter (title, date, summary, venue,
 * authors) overrides the entry here once the body loads.
 *
 * Post fields:
 *   date        "YYYY-MM-DD", or "YYYY-MM" to show only the month
 *   draft       shown only on localhost; elsewhere its URL is "Not found".
 *               Draft markdown is gitignored, so unfinished prose never ships.
 *   hidden      hidden everywhere, localhost included
 *   unlisted    omit a blog post from listings while keeping its direct link
 *   comingSoon  the page (title, date, hero, overview) is public with "Coming
 *               soon" in place of the article; localhost shows the full text
 *   hero        { kind: "title-card", title, subtitle?, background?: "life" | "frontier" | "latent" | "survey" }
 *               an animated title card above the article (src/js/title-card.js)
 *   overview    { details: [{ label, value, note?, url? }], text }
 *               a Details / Overview block under the hero; a detail with a `url`
 *               links its value, and `text` may contain HTML
 *
 * Research posts are papers' project pages; they're listed under Builds and
 * live at /projects/<slug>.
 *
 * After adding a post or changing one's title, summary or hero, run
 * `node scripts/share-pages.mjs` so its link previews with its own title card.
 */

const BLOG_POSTS = [
  {
    section: "blog",
    slug: "galaxy-morphology",
    title: "Specializing Qwen for Galaxy Morphology",
    date: "2026-12",
    summary:
      "Post-training Qwen3.5-4B to recognize galaxy shapes.",
    file: "/content/blog/galaxy-morphology.md",
    hero: { kind: "title-card", title: "Galaxy Morphology", background: "survey" },
    overview: {
      details: [
        { label: "Model", value: "Qwen3.5-4B" },
        { label: "Code", value: "GitHub", url: "https://github.com/willcagas/galaxy-morphology" },
        { label: "Demo", value: "Galaxy Field Test", url: "https://galaxy-morphology.vercel.app/" }
      ],
      text:
        "I post-trained Qwen3.5-4B with decision training (RLCD) to recognize eight galaxy shapes. On 320 held-out Galaxy Zoo photos, Qwen’s accuracy rose from 28.4% to 67.5%, ahead of GPT-6 Astra, Claude Opus 5.5 and Gemini 4 Carbon."
    }
  },
  {
    section: "blog",
    slug: "reward-only-rl-chess",
    title: "Pure RL Post-Training for Chess LLMs",
    date: "2026-11",
    summary:
      "Post-training an open model on chess with nothing but a reward, on a small budget.",
    file: "/content/blog/reward-only-rl-chess.md",
    draft: true,
    unlisted: true,
    overview: {
      details: [
        { label: "Model", value: "DeepSeek V4.1 Flash" },
        { label: "Platform", value: "Trajectory", url: "https://www.trajectory.ai" },
        { label: "Benchmark", value: "LLM Chess Benchmark", url: "https://chessbenchllm.onrender.com" }
      ],
      text:
        "I trained DeepSeek V4.1 Flash on <a href=\"https://www.trajectory.ai\" target=\"_blank\" rel=\"noopener noreferrer\">Trajectory</a> using Stockfish rewards, with reasoning off. This post covers the gains, the plateau, and what the follow-up experiments revealed."
    }
  },
  {
    section: "blog",
    slug: "deepseek-v3-from-scratch",
    title: "DeepSeek-V3 From Scratch",
    date: "2026-11",
    summary:
      "Building a miniature DeepSeek-V3, piece by piece.",
    file: "/content/blog/deepseek-v3-from-scratch.md",
    hero: { kind: "title-card", title: "DeepSeek-V3", background: "latent" },
    overview: {
      details: [
        { label: "Model", value: "DeepSeek-V3" },
        { label: "Code", value: "GitHub", url: "https://github.com/willcagas/mini-deepseek" },
        { label: "Weights", value: "Hugging Face", url: "https://huggingface.co/willcagas/mini-deepseek-v3" }
      ],
      text:
        "A technical deep dive where I implement a miniature <a href=\"https://arxiv.org/abs/2412.19437\" target=\"_blank\" rel=\"noopener noreferrer\">DeepSeek-V3</a> from scratch. It features multiple parts, including multi-head latent attention (MLA) with compressed KV caching, DeepSeekMoE, multi-token prediction (MTP), and decoupled RoPE. With those in place, I pretrain it from scratch, fine-tune it to follow instructions, and build an interactive demo."
    }
  },
  {
    section: "blog",
    slug: "summer-of-hillclimbing",
    title: "A Summer of Hillclimbing",
    date: "2026-10",
    summary:
      "My work, thoughts, and learnings during my internship at Darwin (YC F25).",
    file: "/content/blog/summer-of-hillclimbing.md",
    hero: { kind: "title-card", title: "Darwin", background: "frontier" },
    overview: {
      details: [
        { label: "Role", value: "Member of Technical Staff (Intern)" },
        { label: "Location", value: "San Francisco" },
        { label: "Dates", value: "March – August 2026" }
      ],
      text:
        "I spent six months at <a href=\"https://darwinrobotics.ai/\" target=\"_blank\" rel=\"noopener noreferrer\">Darwin</a>, formerly Thesis (YC F25), working on autoresearch for scientific discovery. I started in March and then moved to SF in June to go full-time and on-site through August. Darwin has since pivoted to robotics, raising $3.6M to build general-purpose robot technicians. Here, I talk about some of the projects I worked on, thoughts and experiences during the internship, and learnings throughout."
    }
  },
  {
    section: "blog",
    slug: "llm-driven-evolutionary-ai",
    title: "LLM-driven Evolutionary AI",
    date: "2026-08-03",
    summary:
      "An overview of modern evolutionary AI: the LLM as mutation operator, selection, context, evaluation, and the meta-level turn.",
    file: "/content/blog/llm-driven-evolutionary-ai.md",
    draft: true,
    hidden: true
  }
];

const RESEARCH_POSTS = [
  {
    section: "research",
    slug: "medical-imaging-complexity",
    title: "Medical Imaging Complexity and its Effects on GAN Performance",
    date: "2024-12-12",
    summary:
      "GAISynMeD @ ACCV 2024 (oral presentation); cited 14x including ICCV, ACM.",
    venue: "GAISynMeD @ ACCV 2024",
    authors:
      "William Cagas, Chan Ko, Blake Hsiao, Shryuk Grandhi, Rishi Bhattacharya, Michael Lam, Kevin Zhu",
    file: "/content/research/medical-imaging-complexity.md"
  }
];

const ALL_POSTS = [...BLOG_POSTS, ...RESEARCH_POSTS];
const bodyCache = new Map();

// Local development (wcagas.com and Vercel previews are not)
const IS_DEV =
  typeof location !== "undefined" &&
  (location.hostname === "" ||
    /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname));

function visible(posts) {
  return posts.filter((p) => !p.hidden && (IS_DEV || !p.draft));
}

function parseFrontmatter(raw) {
  const match = String(raw || "").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: String(raw || "").trim() };

  const meta = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    if (i === -1) continue;
    const key = line.slice(0, i).trim();
    let value = line.slice(i + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    meta[key] = value;
  }

  return { meta, body: match[2].trim() };
}

function sortByDate(posts) {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogPosts() {
  return sortByDate(visible(BLOG_POSTS).filter((post) => !post.unlisted));
}

export function getResearchPosts() {
  return sortByDate(visible(RESEARCH_POSTS));
}

/** Whether a post's article text is shown here (coming-soon posts show it only on localhost). */
export function showsFullText(post) {
  return IS_DEV || !post.comingSoon;
}

export function getWriting(slug) {
  return visible(ALL_POSTS).find((p) => p.slug === slug) || null;
}

/** A post's address: papers under Builds, everything else under Writings. */
export function postPath(post) {
  return `${post.section === "research" ? "/projects" : "/writings"}/${post.slug}`;
}

/** Fetch markdown body for a writing (cached). */
export async function loadWritingBody(slug) {
  if (bodyCache.has(slug)) return bodyCache.get(slug);

  const post = getWriting(slug);
  if (!post?.file) return "";

  const res = await fetch(post.file, { cache: "no-cache" });
  if (!res.ok) throw new Error(`Failed to load ${post.file} (${res.status})`);

  const { meta, body } = parseFrontmatter(await res.text());
  for (const key of ["title", "date", "summary", "venue", "authors"]) {
    if (meta[key]) post[key] = meta[key];
  }

  bodyCache.set(slug, body);
  return body;
}
