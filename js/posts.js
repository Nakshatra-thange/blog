/**
 * posts.js — Add your blog posts here.
 *
 * Each post is an object with these fields:
 *
 *   id        {string}  URL-safe slug, e.g. "turbine-deep-dive"
 *   title     {string}  Full post title
 *   excerpt   {string}  One or two sentence teaser shown in post cards
 *   tag       {string}  Category — must be one of:
 *                       "Solana" | "DeFi" | "Systems" |
 *                       "Cryptography" | "Infrastructure" | "Research"
 *   author    {string}  Your name / handle, e.g. "null.eth"
 *   date      {string}  Human-readable date, e.g. "Jan 14, 2025"
 *   readtime  {string}  e.g. "12 min read"
 *   body      {string}  HTML string for the full post body.
 *                       Supported tags: <p> <h2> <h3> <pre><code>
 *                       <blockquote><p> <ul><li> <ol><li> <a> <strong> <em>
 *
 * Posts are displayed in the order they appear in the array.
 * The most recent post should be first (index 0).
 *
 * ─────────────────────────────────────────────
 * EXAMPLE (uncomment and edit to add a post):
 * ─────────────────────────────────────────────
 *
 * {
 *   id:       "turbine-block-propagation",
 *   title:    "How Turbine Propagates Blocks Across 3 000 Validators",
 *   excerpt:  "Erasure coding, shred fanout trees, and why Solana's block propagation is architecturally unlike any other chain.",
 *   tag:      "Solana",
 *   author:   "null.eth",
 *   date:     "Jan 14, 2025",
 *   readtime: "12 min read",
 *   body: `
 *     <p>When a Solana leader produces a block, it doesn't broadcast the full block to every validator...</p>
 *
 *     <h2>What is Turbine?</h2>
 *     <p>Turbine is Solana's block propagation protocol, inspired by BitTorrent's chunked transfer model...</p>
 *
 *     <h3>Shreds</h3>
 *     <p>A block is first split into <strong>shreds</strong> — small ~1 232 byte packets...</p>
 *
 *     <pre><code>// Pseudocode: shred creation
 * let shreds = block
 *   .split_into_chunks(SHRED_SIZE)
 *   .map(|chunk| reed_solomon_encode(chunk));</code></pre>
 *
 *     <blockquote><p>The key insight: you only need 2/3 of shreds to reconstruct the full block.</p></blockquote>
 *
 *     <h2>The Fanout Tree</h2>
 *     <p>Validators are organised into a tree with a fanout factor of ~200...</p>
 *   `
 * },
 */

const POSTS = [
  /* ← your posts go here */
];
