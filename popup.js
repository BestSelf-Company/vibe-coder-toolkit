'use strict';

const BUILD_IDEAS = [
  {
    type: "Micro SaaS",
    title: "Invoice Generator for Freelancers",
    desc: "One-page tool to create, send, and track invoices. No account required — data stored locally. Upsell to PDF export.",
    tags: ["No-code friendly", "B2B", "Day-1 revenue"]
  },
  {
    type: "Chrome Extension",
    title: "LinkedIn Post Formatter",
    desc: "Paste ugly text → get clean LinkedIn-formatted post with line breaks, emojis, and hook suggestions. Viral potential.",
    tags: ["Viral loop", "B2B", "5 min build"]
  },
  {
    type: "AI Wrapper",
    title: "Cold Email Personalizer",
    desc: "Paste a LinkedIn URL, get a personalized first line. Connect to instantly.ai or Lemlist. Charge per credit.",
    tags: ["B2B", "High LTV", "GPT-4"]
  },
  {
    type: "Niche Tool",
    title: "Pricing Page A/B Tester",
    desc: "Insert a script tag, define variants, track conversions. Simpler than Optimizely. Charge $29/mo.",
    tags: ["Dev tool", "Recurring", "Fast MVP"]
  },
  {
    type: "Content Tool",
    title: "Twitter Thread to Blog Post",
    desc: "Paste a Twitter/X thread URL, get a formatted long-form blog post. Built-in SEO optimization. $9/month.",
    tags: ["Content creators", "SEO", "AI-powered"]
  },
  {
    type: "Developer Tool",
    title: "PR Description Generator",
    desc: "GitHub Action that reads your diff and auto-writes the PR description. Saves 5+ minutes per PR for dev teams.",
    tags: ["Dev tool", "GitHub", "Automation"]
  },
  {
    type: "Productivity App",
    title: "Weekly Review Generator",
    desc: "Connect your calendar + GitHub + Notion. Get an AI-written weekly review summary every Friday. $7/month.",
    tags: ["Productivity", "AI", "API mashup"]
  },
  {
    type: "Micro SaaS",
    title: "Waitlist Landing Page Builder",
    desc: "Build a viral waitlist page in 5 minutes. Built-in referral mechanics, email capture, and analytics. Charge $19/month.",
    tags: ["Founders", "Viral", "No-code"]
  },
  {
    type: "AI Wrapper",
    title: "Meeting Notes → Action Items",
    desc: "Upload a Zoom transcript or paste notes. Get structured action items, owners, and deadlines. Integrate with Notion.",
    tags: ["B2B", "Remote teams", "Automation"]
  },
  {
    type: "Niche Tool",
    title: "Shopify A/B Test Analyzer",
    desc: "Connect Shopify store, input experiment data, get statistical significance and recommendation. For non-data-scientist merchants.",
    tags: ["eCommerce", "Shopify", "Analytics"]
  },
  {
    type: "Chrome Extension",
    title: "Hacker News Job Board Alerts",
    desc: "Get a notification when new 'Who is Hiring' threads match your skills. Filter by stack, remote, salary. Free with pro tier.",
    tags: ["Developers", "Job search", "Freemium"]
  },
  {
    type: "Content Tool",
    title: "YouTube to Newsletter Converter",
    desc: "Paste a YouTube URL → get a clean, readable newsletter issue with key insights. Built for content repurposers.",
    tags: ["Content creators", "AI", "Beehiiv/Ghost"]
  },
  {
    type: "Developer Tool",
    title: "ENV File Manager",
    desc: "Cross-project .env secret manager with team sharing (encrypted). CLI + web interface. Like 1Password but just for .env.",
    tags: ["Dev teams", "Security", "CLI tool"]
  },
  {
    type: "Micro SaaS",
    title: "Screenshot-to-Code Clone Detector",
    desc: "Upload a website screenshot, get the HTML/CSS to rebuild it. Useful for competitive research and inspiration.",
    tags: ["Design", "AI", "Developers"]
  },
  {
    type: "Automation",
    title: "Slack Digest Bot",
    desc: "Summarize overnight Slack messages every morning. Reduces meeting load. Charge per workspace, $15/month.",
    tags: ["Teams", "Slack", "AI"]
  },
  {
    type: "Niche Tool",
    title: "Podcast Show Notes Generator",
    desc: "Upload an audio file or paste a transcript. Get formatted show notes, timestamps, and SEO meta. $19/month.",
    tags: ["Podcasters", "SEO", "Content"]
  },
  {
    type: "Productivity App",
    title: "Focus Block Scheduler",
    desc: "Input your tasks + energy levels → get an optimized daily schedule that matches hard work to peak energy windows.",
    tags: ["Productivity", "Calendar", "AI"]
  },
  {
    type: "AI Wrapper",
    title: "Contract Red Flag Detector",
    desc: "Upload a PDF contract, get highlighted risky clauses with plain English explanations. Not legal advice, but insanely useful.",
    tags: ["B2B", "Legal-adjacent", "High value"]
  },
  {
    type: "Developer Tool",
    title: "API Change Diff Watcher",
    desc: "Monitor a public API's documentation. Alert on breaking changes. For teams integrating third-party APIs.",
    tags: ["Dev tool", "Alerts", "B2B"]
  },
  {
    type: "Micro SaaS",
    title: "Social Proof Collector",
    desc: "Send a one-link form to customers, collect testimonials, display them on any site. Simpler than Testimonial.to at half the price.",
    tags: ["Marketing", "eCommerce", "Recurring"]
  },
];

// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(`panel-${tab.dataset.tab}`).classList.add('active');
  });
});

// Copy prompts
document.querySelectorAll('.prompt-item').forEach(item => {
  item.addEventListener('click', () => {
    const text = item.dataset.prompt;
    navigator.clipboard.writeText(text).catch(() => {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    });
    item.classList.add('copied');
    setTimeout(() => item.classList.remove('copied'), 1500);
  });
});

// Build ideas
let currentIdeaIndex = -1;

function showIdea(idea) {
  document.getElementById('idea-type').textContent = idea.type;
  document.getElementById('idea-title').textContent = idea.title;
  document.getElementById('idea-desc').textContent = idea.desc;
  const tagsEl = document.getElementById('idea-tags');
  tagsEl.innerHTML = idea.tags.map(t => `<span class="idea-tag">${t}</span>`).join('');
}

function loadIdea() {
  const d = new Date();
  const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  const dailyIndex = seed % BUILD_IDEAS.length;

  if (currentIdeaIndex === -1) {
    currentIdeaIndex = dailyIndex;
  } else {
    currentIdeaIndex = (currentIdeaIndex + 1) % BUILD_IDEAS.length;
  }

  showIdea(BUILD_IDEAS[currentIdeaIndex]);
}

document.getElementById('new-idea-btn').addEventListener('click', loadIdea);

// Init
loadIdea();
