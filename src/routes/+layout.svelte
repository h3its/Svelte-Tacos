<svelte:head>
  <style>
    body {
      @apply font-sans;
    }
  </style>
</svelte:head>
<script>
  import '../app.css';
  import { page } from '$app/stores';

  // active link helper
  $: current = $page.url.pathname;
  const isActive = (path) => current === path || current.startsWith(path + '/');

  // OPTIONAL: if you already made a ThemeToggle component, uncomment this:
  // import ThemeToggle from '$lib/components/ThemeToggle.svelte';
</script>

<div class="min-h-screen flex flex-col font-helvetica">

  <!-- Navbar (DaisyUI template, adapted) -->
  <header class="navbar bg-neutral shadow-sm min-h-[5vh]">
    <div class="flex-1">
      <!-- Mobile dropdown (unchanged) -->
      <div class="dropdown lg:hidden">
        <button tabindex="0" aria-label="Open menu" class="btn btn-ghost">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
        <ul tabindex="0" class="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52 z-[60]">
          <li><a href="/" class:active={isActive('/')}>Home</a></li>
          <li><a href="/blog" class:active={isActive('/blog')}>Blog</a></li>
          <li><a href="/about" class:active={isActive('/about')}>About</a></li>
          <li><a href="/contact" class:active={isActive('/contact')}>Contact</a></li>
        </ul>
      </div>

      <!-- Brand (plain link, tight footprint) -->
      <a href="/" class="inline-flex items-center gap-2 text-xl font-semibold px-2">
        <img src="/logo.svg" alt="Tacos on Mars Logo" class="h-8 w-8" />
        <span>Tacos on Mars</span>
      </a>
    </div>

    <div class="flex-none">
      <ul class="menu menu-horizontal px-1 hidden lg:flex">
        <li><a href="/" class:active={isActive('/')}>Home</a></li>
        <li><a href="/blog" class:active={isActive('/blog')}>Blog</a></li>
        <li>
          <details>
            <summary class:active={isActive('/about') || isActive('/contact')}>More</summary>
            <ul class="bg-base-100 rounded-t-none p-2">
              <li><a href="/about" class:active={isActive('/about')}>About</a></li>
              <li><a href="/contact" class:active={isActive('/contact')}>Contact</a></li>
            </ul>
          </details>
        </li>
      </ul>
    </div>
  </header>

  <!-- Main content -->
  <main class="flex-grow">
    <slot />
  </main>

  <!-- Footer -->
  <footer class="footer sm:footer-horizontal bg-neutral text-neutral-content items-center p-4">
    <aside class="grid-flow-col items-center gap-2">
      <img src="/logo.svg" alt="Logo" class="w-8 h-8" />
      <p>
        <strong>Tacos on Mars</strong><br />
        Copyright © {new Date().getFullYear()} - All rights reserved
      </p>
    </aside>
    <nav class="grid-flow-col gap-4 md:place-self-center md:justify-self-end">
        <!-- Instagram -->
      <a href="https://instagram.com/_heits732" target="_blank" rel="noopener" aria-label="Instagram" class="hover:text-accent">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zm9.25 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>
        </svg>
      </a>

      <!-- YouTube -->
      <a href="https://youtu.be/dQw4w9WgXcQ?si=UaED0AgdJzHAKdWP" target="_blank" rel="noopener" aria-label="YouTube" class="hover:text-accent">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.6 3.2H4.4C2.5 3.2 1 4.7 1 6.6v10.8c0 1.9 1.5 3.4 3.4 3.4h15.2c1.9 0 3.4-1.5 3.4-3.4V6.6c0-1.9-1.5-3.4-3.4-3.4zM10 15.5v-7l6 3.5-6 3.5z"/>
        </svg>
      </a>
    </nav>
  </footer>
</div>

  


