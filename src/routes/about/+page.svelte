<script>
  import Web3ContactForm from '$lib/components/Web3ContactForm.svelte';
</script>

<!-- About — Tacos on Mars -->
<!-- About — Tacos on Mars -->
<section class="hero bg-base-100 py-16">
  <div class="hero-content w-full max-w-5xl mx-auto flex-col lg:flex-row gap-10">
    <img src="/logo.svg" alt="Tacos on Mars logo" class="w-28 h-28 rounded-md shadow-sm" />
    <div>
      <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight">
        Tacos on Mars
      </h1>
      <p class="mt-3 text-lg opacity-80">
        "Remember how long you have been putting off these things, and how often you receive an oppurtunity, and yet do not use it. You must now at last perceive of what universe
        you are a part, and of what administrator of the universe your existance is an outflowing, and that a limit of time is fixed for you,
        and if you do not use it for clearing away the clouds from your mind, it will go and you will go with it, and it will never return" ~M.A.
      </p>
      <p class="mt-6 text-xl font-semibold italic">“Wake up Sleepyhead!”</p>
      <div class="mt-6 flex flex-wrap gap-2">
        <span class="badge badge-neutral">Essays</span>
        <span class="badge badge-neutral">Code & Projects</span>
        <span class="badge badge-neutral">Systems & Productivity</span>
        <span class="badge badge-neutral">Food</span>
        <span class="badge badge-neutral">Travel</span>
        <span class="badge badge-neutral">Philosophy</span>
      </div>
    </div>
  </div>
</section>

<section class="py-10">
  <div class="max-w-5xl mx-auto px-4 grid lg:grid-cols-3 gap-8">
    <!-- Main -->
    <article class="lg:col-span-2 prose prose-neutral max-w-none">
      <h2>What is Tacos on Mars?</h2>
      <p>
        A personal blog about building a meaningful life through curious work and honest experimentation.
        It’s where code meets kitchen, where notebooks meet long walks, where ideas become projects and projects become lessons.
        This isn’t a niche site; it’s a living index of the things I care about and the tools I’m building to live better.
      </p>

      <h3>Backstory</h3>
      <p>
        I’m a software test engineer and web developer who enjoys clean interfaces, good systems, and meals that taste like home.
        I think in checklists and roadmaps, but I write to make room for ambiguity. I like shipping small, learning fast,
        and leaving maps for future-me (and you) to follow.
      </p>

      <blockquote>
        The mission is simple: pay attention, build useful things, tell the truth, and leave good footprints.
      </blockquote>

      <h3>What you’ll find here</h3>
      <ul>
        <li><strong>Code & projects:</strong> SvelteKit patterns, Tailwind/DaisyUI, Fly.io notes, PHP/MySQL utilities, DevOps setups, home-server tinkering.</li>
        <li><strong>Systems & productivity:</strong> personal “Life OS,” templates, workflows, metrics, and experiments that make life calmer and more intentional.</li>
        <li><strong>Essays & philosophy:</strong> short reflections on attention, momentum, creativity, and how to build a life you actually like.</li>
        <li><strong>Food:</strong> simple recipes, meal prep frameworks, and the occasional kitchen rabbit hole.</li>
        <li><strong>Travel (holistic):</strong> story-first trip write-ups and lessons learned—no gear reviews, just what mattered.</li>
      </ul>

      <h3>Now</h3>
      <ul>
        <li>Refining my writing cadence and post templates.</li>
        <li>Iterating a practical Life OS that stays out of the way.</li>
        <li>Shipping small tools and documenting the process.</li>
        <li>Cooking more, wasting less, and keeping it simple.</li>
      </ul>

      <h3>Principles</h3>
      <ol>
        <li><strong>Lightweight first.</strong> Start simple, earn complexity.</li>
        <li><strong>Truth over polish.</strong> Show the work, not just the screenshot.</li>
        <li><strong>Use what you build.</strong> If it doesn’t help me, it probably won’t help you.</li>
        <li><strong>Leave maps.</strong> Write things future-me can actually follow.</li>
      </ol>

      <h3>Colophon</h3>
      <p>
        Built with <strong>SvelteKit</strong>, <strong>Tailwind CSS</strong>, and <strong>DaisyUI</strong>. Deployed on <strong>Fly.io</strong>.
        Content in Markdown/MDsveX. Typography set in <strong>Epilogue</strong>. Designed to be fast, legible, and quiet.
      </p>
    </article>

    <!-- Sidebar -->
    <aside class="lg:col-span-1 space-y-6">
      <div class="card bg-base-200">
        <div class="card-body">
          <h3 class="card-title">Quick facts</h3>
          <ul class="space-y-2 text-sm">
            <li><span class="opacity-60">Based:</span> East Coast, USA</li>
            <li><span class="opacity-60">Work:</span> Software test engineer & web dev</li>
            <li><span class="opacity-60">Interests:</span> code, systems, writing, food, trails</li>
            <li><span class="opacity-60">Stack:</span> SvelteKit · Tailwind · DaisyUI · Fly.io · PHP · MySQL · Docker</li>
          </ul>
        </div>
      </div>

      <div class="card bg-base-200">
        <div class="card-body">
          <h3 class="card-title">Links</h3>
        <div class="flex gap-3">
            <a class="btn btn-ghost btn-circle" href="https://instagram.com/YOUR_HANDLE" target="_blank" rel="noopener" aria-label="Instagram">
              <!-- Instagram icon -->
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zm9.25 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10z"/></svg>
            </a>
            <a class="btn btn-ghost btn-circle" href="https://youtube.com/YOUR_CHANNEL" target="_blank" rel="noopener" aria-label="YouTube">
              <!-- YouTube icon -->
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.6 3.2H4.4C2.5 3.2 1 4.7 1 6.6v10.8c0 1.9 1.5 3.4 3.4 3.4h15.2c1.9 0 3.4-1.5 3.4-3.4V6.6c0-1.9-1.5-3.4-3.4-3.4zM10 15.5v-7l6 3.5-6 3.5z"/></svg>
            </a>
            <a class="btn btn-ghost btn-circle" href="mailto:hello@tacosonmars.com" aria-label="Email">
              <!-- Mail icon -->
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 2v.01L12 13 4 6.01V6h16zM4 18V8.236l7.386 6.154a1 1 0 0 0 1.228 0L20 8.236V18H4z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div class="card bg-base-200">
        <div class="card-body">
          <h3 class="card-title">Recent &amp; upcoming</h3>
          <ul class="text-sm space-y-2">
            <li>🛠️ Shipping small tools and documenting the why</li>
            <li>🧭 Simpler routines, better defaults</li>
            <li>🍳 Seasonal cooking experiments</li>
            <li>✍️ Essays on attention, momentum, and meaning</li>
          </ul>
        </div>
      </div>
    </aside>
  </div>
</section>

<section class="py-12">
  <div class="max-w-5xl mx-auto px-4">
    <div class="divider">Say hi</div>
    <div class="grid md:grid-cols-3 gap-6">
      <a href="https://instagram.com/YOUR_HANDLE" target="_blank" rel="noopener" class="card bg-base-200 hover:bg-base-300 transition">
        <div class="card-body">
          <h4 class="card-title">Instagram</h4>
          <p>Snapshots from projects, cooking, and the occasional trail.</p>
        </div>
      </a>
      <a href="https://youtube.com/YOUR_CHANNEL" target="_blank" rel="noopener" class="card bg-base-200 hover:bg-base-300 transition">
        <div class="card-body">
          <h4 class="card-title">YouTube</h4>
          <p>Build logs, timelapses, and experiments in public.</p>
        </div>
      </a>
      <a href="mailto:hello@tacosonmars.com" class="card bg-base-200 hover:bg-base-300 transition">
        <div class="card-body">
          <h4 class="card-title">Email</h4>
          <p>Questions, ideas, or just say hello.</p>
        </div>
      </a>
    </div>
  </div>
</section>


<!-- Contact block -->
<section class="bg-base-200 px-6 py-12">
  <div class="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-start">
    <div>
      <h2 class="text-3xl font-bold mb-2">Contact the author</h2>
      <p class="text-base-content/70">
        Use the form to get in touch about article ideas, list coaching, or hobby collabs. We'll respond as soon as we can!
      </p>
    </div>

    <div class="max-w-xl w-full mx-auto md:mx-0">
      <Web3ContactForm
        accessKey="55f05607-0860-41a2-b3ed-4a0b0381a0c7"
        framed={true}
        heading="Send a message"
        description=""
      />
    </div>
  </div>
</section>


