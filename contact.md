---
layout: default
title: Contact
permalink: /contact/
hero_image: /assets/images/hero-contact.jpg
hero_classes: page-hero--contact
hero_lead: "Start a conversation about your next adventure."
hero_cta:
  text: "Email the Eccentric Nomad"
  href: mailto:hello@example.com
eyebrow: Contact
---

<section class="page-content">
  <div class="container">
    <div class="two-col">
      <div class="content-card">
        <h2>Get in touch</h2>
        <p>If you’re interested in collaborations, itinerary planning, or commissioned stories, send a short note with your timeframe and goals and I’ll get back to you.</p>

        <div style="margin-top:12px">
          <p class="eyebrow">Email</p>
          <p><a href="mailto:hello@example.com">hello@example.com</a></p>
        </div>

        <div style="margin-top:12px">
          <p class="eyebrow">Social</p>
          <p><a href="#">@theeccentricnomad</a></p>
        </div>
      </div>

      <div class="content-card">
        <h2>Send an inquiry</h2>
        <!-- Simple form stub: replace action with your form handler or use Netlify Forms / Formspree -->
        <form method="POST" action="/" netlify>
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" required style="width:100%; padding:10px; margin-top:6px; border-radius:8px; border:1px solid var(--line);" />
          </label>

          <label style="display:block; margin-top:12px">
            Email
            <input type="email" name="email" placeholder="you@example.com" required style="width:100%; padding:10px; margin-top:6px; border-radius:8px; border:1px solid var(--line);" />
          </label>

          <label style="display:block; margin-top:12px">
            Message
            <textarea name="message" placeholder="Tell me about your trip, collaboration, or idea..." required style="width:100%; padding:10px; margin-top:6px; border-radius:8px; border:1px solid var(--line); min-height:120px"></textarea>
          </label>

          <p style="margin-top:12px"><button type="submit" class="btn btn-primary">Send message</button></p>
        </form>
      </div>
    </div>

    <div style="margin-top:20px;">
      <div style="background:var(--accent-soft); padding:18px; border-radius:12px; border:1px solid var(--line)">
        <h3>Need a bespoke itinerary?</h3>
        <p class="text-muted">For private travel plans, cultural guides, or content collaborations, email a short overview of your goals, timing, and destination interest.</p>
        <p><a class="btn btn-primary" href="mailto:hello@example.com">Email the Eccentric Nomad</a></p>
      </div>
    </div>
  </div>
</section>
