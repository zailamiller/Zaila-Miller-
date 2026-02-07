<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Zaila Miller</title>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@3.3.2/dist/tailwind.min.css" rel="stylesheet">
</head>
<body class="bg-black text-gold-100 font-sans">

  <!-- Header -->
  <header class="bg-black border-b border-gold-500">
    <div class="max-w-6xl mx-auto flex items-center justify-between p-4">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full border-2 border-gold-400 flex items-center justify-center text-gold-400 font-bold">ZM</div>
        <h1 class="text-2xl font-bold text-gold-400">Zaila Miller</h1>
      </div>
      <nav class="space-x-6 text-gold-200">
        <a href="#services" class="hover:text-gold-400">Services</a>
        <a href="#products" class="hover:text-gold-400">Products</a>
        <a href="#booking" class="hover:text-gold-400">Booking</a>
        <a href="#about" class="hover:text-gold-400">About</a>
        <a href="#contact" class="hover:text-gold-400">Contact</a>
      </nav>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="max-w-6xl mx-auto text-center py-20 px-6">
    <h2 class="text-4xl font-bold text-gold-400 mb-4">Words That Inspire. Excellence That Delivers.</h2>
    <p class="text-gold-200 max-w-2xl mx-auto mb-8">
      Premium writing services, tutoring, and original literary products — crafted for brilliance.
    </p>
    <a href="#booking" class="bg-gold-500 text-black px-6 py-3 rounded hover:bg-gold-400">Work With Me</a>
  </section>

  <!-- Split Section: Services & Products -->
  <section class="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-10">
    <!-- Services -->
    <div id="services">
      <h3 class="text-3xl font-bold text-gold-400 mb-6 text-center">Services</h3>
      <div class="space-y-6">
        <div class="bg-black border border-gold-500 rounded p-6">
          <h4 class="text-xl font-semibold text-gold-300 mb-2">Creative Writing</h4>
          <ul class="text-gold-200 list-disc list-inside">
            <li>Editing short stories & scripts</li>
            <li>Writing original scripts</li>
            <li>Novel writing tutoring</li>
          </ul>
        </div>
        <div class="bg-black border border-gold-500 rounded p-6">
          <h4 class="text-xl font-semibold text-gold-300 mb-2">Academic Tutoring</h4>
          <ul class="text-gold-200 list-disc list-inside">
            <li>Statistics – O Level</li>
            <li>Additional Mathematics – O Level</li>
            <li>Mathematics – IGCSE & AP</li>
            <li>Chemistry, Physics & Biology – IGCSE</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Products -->
    <div id="products">
      <h3 class="text-3xl font-bold text-gold-400 mb-6 text-center">Products</h3>
      <div class="space-y-6">
        <div class="bg-black border border-gold-500 rounded p-6 text-center">
          <h4 class="text-xl font-semibold text-gold-300 mb-2">Original Books</h4>
          <p class="text-gold-200">Exclusive novels written by Zaila Miller.</p>
        </div>
        <div class="bg-black border border-gold-500 rounded p-6 text-center">
          <h4 class="text-xl font-semibold text-gold-300 mb-2">Song Lyrics</h4>
          <p class="text-gold-200">Original lyric pieces available for purchase.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Booking & Pricing Section -->
  <section id="booking" class="bg-neutral-950 py-16">
    <div class="max-w-6xl mx-auto px-6">
      <h3 class="text-3xl font-bold text-gold-400 mb-8 text-center">Book & Pay</h3>
      <div class="grid md:grid-cols-2 gap-10">
        <!-- Pricing -->
        <div>
          <h4 class="text-2xl font-semibold text-gold-300 mb-4">Pricing</h4>
          <ul class="text-gold-200 space-y-3">
            <li><strong>Tutoring (Hourly):</strong> $12</li>
            <li><strong>4-Hour Bundle:</strong> $35</li>
            <li><strong>8-Hour Bundle:</strong> $68</li>
            <li><strong>Light Editing (per 100 words):</strong> $1.00</li>
            <li><strong>Deep Editing (per 100 words):</strong> $2.00</li>
            <li><strong>Script / Story Guidance (per session):</strong> $15</li>
            <li><strong>3-Session Guidance Bundle:</strong> $25</li>
          </ul>
          <a href="https://www.paypal.me/zailamiller" target="_blank" rel="noopener noreferrer">
            <button class="mt-6 bg-gold-500 text-black px-4 py-2 rounded hover:bg-gold-400">Pay with PayPal</button>
          </a>
        </div>
        <!-- Booking -->
        <div>
          <h4 class="text-2xl font-semibold text-gold-300 mb-4">Choose a Time</h4>
          <p class="text-gold-200 mb-4">
            Available Monday, Wednesday–Sunday<br />
            <strong>3:00 PM – 10:00 PM (Botswana Time)</strong><br />
            Time auto-adjusts to your country.
          </p>
          <p class="border border-gold-500 rounded-xl p-6 text-gold-200">📅 Booking calendar integration needed (e.g., Calendly) to prevent double-booking and hide paid slots.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- About Section -->
  <section id="about" class="bg-neutral-950 py-16">
    <div class="max-w-4xl mx-auto px-6 text-center">
      <h3 class="text-3xl font-bold text-gold-400 mb-4">About Zaila Miller</h3>
      <p class="text-gold-200">
        Zaila Miller is a creative writing mentor, editor, and academic tutor dedicated to helping students and writers unlock their full potential. With a passion for storytelling and academic excellence, Zaila delivers premium guidance tailored to each client’s journey.
      </p>
    </div>
  </section>

  <!-- Contact Section -->
  <section id="contact" class="py-16">
    <div class="max-w-4xl mx-auto px-6 text-center">
      <h3 class="text-3xl font-bold text-gold-400 mb-4">Contact</h3>
      <p class="text-gold-200 mb-6">Email: zailamiller@icloud.com</p>
    </div>
  </section>

  <!-- Footer -->
  <footer class="bg-black border-t border-gold-500 py-6 text-center text-gold-200">
    © 2026 Zaila Miller. All rights reserved.
  </footer>

</body>
</html>
