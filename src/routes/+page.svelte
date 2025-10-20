<script>
  import Web3ContactForm from '$lib/components/Web3ContactForm.svelte';
</script>

<!-- Hero -->
<section class="min-h-[80vh] bg-[url('/Morning.png')] bg-cover bg-center bg-no-repeat text-base-content flex flex-col justify-center px-6 py-16">
  <div class="max-w-4xl mx-auto text-center">
    <img
      src="/logo.svg"
      alt="Tacos On Mars Logo"
      class="mx-auto w-24 h-24 mb-4"
    />
    <h1 class="text-5xl font-extrabold tracking-tight mb-4">Tacos on Mars</h1>
    <p class="text-lg text-secondary mb-8 text-base-content/70">
      Tacos on Mars is my creative outlet. In this economy, I might not be able to afford a house...but I can afford the hundred pesos or so it takes to keep the lights on in here
    </p>
    <div class="flex justify-center gap-4">
      <a href="/blog" class="btn btn-primary btn-lg">Read More</a>
      <a href="/about" class="btn btn-lg">About</a>
    </div>
  </div>
</section>

<!-- Contact CTA band -->
<section id="contact" class="bg-base-100 py-16 px-6 flex justify-center">

    <!-- Left: copy -->
    

    <!-- Right: form (carded) -->
    <div class="max-w-xl w-full mx-auto md:mx-0">
      <Web3ContactForm
        accessKey="55f05607-0860-41a2-b3ed-4a0b0381a0c7"
        framed={true}
        heading="Send a message"
        description=""
      />
    </div>
  
</section>


