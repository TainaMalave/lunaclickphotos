<div align="center">

<img src="assets/brand/luna-mark.png" alt="LunaClick Photos logo: a corgi peeking over a camera" width="160">

<h1>LunaClick Photos</h1>

<p><em>Fast paws. Fleeting moments. Forever memories.</em></p>

<p>A photography website dedicated to capturing dogs in their element.</p>

<p>
  <img src="https://img.shields.io/badge/HUGO-703F42?style=flat-square&logo=hugo&logoColor=white" alt="Hugo">
  <img src="https://img.shields.io/badge/DOG%20SPORT%20PHOTOGRAPHY-BB7F71?style=flat-square" alt="Dog sport photography">
  <img src="https://img.shields.io/badge/IN%20DEVELOPMENT-6B5B4E?style=flat-square" alt="In development">
</p>

<p>
  <a href="https://lunaclickphotos.com">Visit Website</a>
  &nbsp;·&nbsp;
  <a href="#features">Features</a>
  &nbsp;·&nbsp;
  <a href="#getting-started">Getting Started</a>
</p>

</div>

---

## About the Project

LunaClick Photos celebrates the speed, spirit, and personality of canine athletes through action photography.

I'm Taina, a dog sports photographer in the Hudson Valley, NY, and this is the website for my business. It's named after my corgi, Luna: very opinionated, my favorite model, and the reason I picked my camera back up. These days you'll usually find me dockside at dock diving events or trackside at FastCAT, plus the occasional holiday portrait session.

I built the site so handlers can find their event photos fast, browse my portfolio, and book a session, and so I can keep it updated without touching code. It's a hand-built Hugo site: no theme, no framework, just templates, one stylesheet and a little plain JavaScript.

## A Glimpse Through the Lens

<p align="center">
  <img src=".github/readme/dock-catch-pink-toy.png" alt="A black dog leaps high off the dock, catching a pink toy mid-air" width="32%">
  <img src=".github/readme/fastcat-puppy-lure.png" alt="A black puppy charges across the grass toward the lure, ears flying" width="32%">
  <img src=".github/readme/portrait-luna-bows.png" alt="Luna the corgi peeks out from a pile of shiny gift bows" width="32%">
</p>

<p align="center"><sub>Celebrating every leap, sprint, and unforgettable moment.</sub></p>

## Features

<table>
  <tr>
    <td width="50%" valign="top">
      <img src=".github/readme/icons/camera.svg" width="16" alt=""> <b>Photography portfolio</b><br>
      <sub>An image-first experience, filterable by sport, with a lightbox</sub>
    </td>
    <td width="50%" valign="top">
      <img src=".github/readme/icons/gallery.svg" width="16" alt=""> <b>Event galleries</b><br>
      <sub>Browse captured moments, with links straight to Pixieset</sub>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src=".github/readme/icons/calendar.svg" width="16" alt=""> <b>Upcoming events</b><br>
      <sub>Past events drop off the list automatically</sub>
    </td>
    <td valign="top">
      <img src=".github/readme/icons/pen.svg" width="16" alt=""> <b>Markdown blog</b><br>
      <sub>Categories, read times and related posts, no extra work</sub>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src=".github/readme/icons/phone.svg" width="16" alt=""> <b>Responsive design</b><br>
      <sub>Beautiful on every screen, and built to be accessible</sub>
    </td>
    <td valign="top">
      <img src=".github/readme/icons/bolt.svg" width="16" alt=""> <b>Built for speed</b><br>
      <sub>Powered by Hugo, with responsive WebP images and lazy loading</sub>
    </td>
  </tr>
</table>

## Getting Started

Want to poke around, or use this as a starting point for your own photography site? Here's how to get it running.

### What you'll need

- [Hugo **extended**](https://gohugo.io/installation/), version 0.171 or newer (the extended build handles the WebP image processing)
- [Git](https://git-scm.com/)

On a Mac with Homebrew, `brew install hugo` gets you the extended version.

### Run it locally

```sh
git clone https://github.com/TainaMalave/lunaclickphotos.git
cd lunaclickphotos
hugo server
```

Then open [http://localhost:1313](http://localhost:1313). The page reloads as you save changes. Use `hugo server -D` to include draft blog posts.

### Build it

```sh
hugo --gc --minify
```

The finished site lands in `public/`, ready to upload to any static host.

### How it's organized

Almost everything I update day to day lives in a data file, so I never have to dig through templates:

| To change… | Edit |
|---|---|
| Upcoming events | `data/events.yaml` |
| Recent event galleries | `data/galleries.yaml` |
| Portfolio photos and categories | `data/portfolio.yaml` |
| Home page slideshow and favorites | `data/home.yaml` |
| Alt text for every photo | `data/photos.yaml` |
| About page fun facts | `data/funfacts.yaml` |
| About page story | `content/about.md` |
| Email, Instagram, Pixieset and booking links | `hugo.toml` → `[params]` |
| Page titles and share descriptions | front matter in `content/` |
| Colors, fonts and spacing | `assets/css/main.css` (design tokens at the top) |
| Page layouts | `layouts/` |

### Adding photos

1. Drop a full-size JPG (around 1600–2000px wide, 3:2) into `assets/images/`.
2. Give it alt text in `data/photos.yaml`.
3. Use its file name in whichever data file it belongs in.

Hugo makes the smaller WebP sizes for you.

### Writing a blog post

```sh
hugo new content blog/my-post-name/index.md
```

That makes a folder with a draft post. Put the post's photos in the same folder, fill in `cover`, `coverAlt`, `excerpt` and a category (Event recaps, Session tips, Featured dogs or Behind the lens), then set `draft: false` when it's ready. The folder name becomes the URL. Inside a post:

```md
![Describe the photo for screen readers](photo.jpg "Optional caption")

> A pull quote
```

### Upcoming events

Each event in `data/events.yaml` has an `ends` date. Once that day is over (New York time), the event drops off the page on the next build. With the deploy workflow's nightly schedule turned on (see [Deploying](#deploying)), the site rebuilds just after midnight Eastern, so it happens on its own.

### Hidden portfolio categories

Categories in `data/portfolio.yaml` can be switched on and off with `visible`. Action sessions is waiting there for its first photos.

### The inquiry form

The booking form has validation, a honeypot spam trap and a success message. To have it actually send email, sign up for a static-site form service (like [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com)) and paste its endpoint into `hugo.toml`:

```toml
[params.form]
  endpoint = "https://formspree.io/f/yourFormId"
  honeypot = "_gotcha"   # Web3Forms uses "botcheck"
```

Until there's an endpoint, the form asks visitors to email directly instead.

### Deploying

The site isn't hosted yet while I decide where it'll live. The repo includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds and publishes to GitHub Pages. For now it only runs when started by hand. To switch it on:

1. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
2. In `deploy.yml`, uncomment the `push` and `schedule` triggers, so the site deploys on every push to `main` and rebuilds nightly.
3. For a custom domain, add it under **Settings → Pages → Custom domain** and point your DNS at GitHub Pages ([GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)).

Using it for your own site? Update `baseURL` in `hugo.toml`, and change or delete `static/CNAME`, which points at my domain.

It runs anywhere else that serves static files too. On Netlify or Cloudflare Pages, use `hugo --gc --minify` as the build command, `public` as the output folder, and set `HUGO_VERSION` to `0.171.1`.

### A note on the photos

If you build your own site from this, please swap in your own photos and branding. The photos and the LunaClick Photos logo are mine, and they aren't licensed for reuse.

---

<div align="center">

<p><em>For the love of dogs, the thrill of the sport, and the art of capturing both.</em></p>

<p><sub>© 2026 LunaClick Photos</sub></p>

</div>
