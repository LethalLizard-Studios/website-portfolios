<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import {
  intro,
  about,
  snapshots,
  resume,
  coding,
  projects,
  artGroups,
  closetApp,
  storePreview,
  instagram,
} from '../data/sarah.js'
import { gameJams } from '../data/sarah-jams.js'
import { snippets } from '../data/sarah-snippets.js'

const skills = [...coding.languages, ...coding.tools]
const activeSkill = ref('JavaScript')
const activeSnippet = computed(() => snippets[activeSkill.value])

// What the code window currently shows, which lags behind while it retypes.
const typedCode = ref(activeSnippet.value.code)
const fileName = ref(activeSnippet.value.file)
let typingTimer

// Backspaces the old code, then types the new one. Picking another skill
// partway through carries on from whatever is on screen.
watch(activeSkill, () => {
  clearTimeout(typingTimer)
  const { code, file } = activeSnippet.value

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typedCode.value = code
    fileName.value = file
    return
  }

  function erase() {
    if (!typedCode.value) {
      fileName.value = file
      typingTimer = setTimeout(type, 180)
      return
    }
    typedCode.value = typedCode.value.slice(0, -3)
    typingTimer = setTimeout(erase, 16)
  }

  function type() {
    typedCode.value = code.slice(0, typedCode.value.length + 1)
    if (typedCode.value.length < code.length) typingTimer = setTimeout(type, 22)
  }

  erase()
})

onBeforeUnmount(() => clearTimeout(typingTimer))

// Splits a snippet into coloured pieces: strings, numbers, keywords and plain text.
const tokenPattern =
  /("[^"\n]*"|'(?:[^'\n]*)'|#[0-9a-f]{6}\b|\b\d+\b|<\/?[A-Za-z][\w.]*|\b(?:const|import|from|export|default|function|return|public|static|void|class|int|using|for|in|print|SELECT|FROM|WHERE|git)\b)/g

const codeTokens = computed(() =>
  typedCode.value.split(tokenPattern).map((text, i) => {
    // split() puts the matched pieces at the odd positions.
    if (i % 2 === 0) return { text, type: '' }
    if (/^["']/.test(text)) return { text, type: 'string' }
    if (/^(#|\d)/.test(text)) return { text, type: 'number' }
    return { text, type: 'keyword' }
  }),
)

const filters = ['All', 'Art', 'Games & Apps', 'Design']
const activeFilter = ref('All')

// The project currently shown in the enlarged view.
const viewer = ref(null)
const selected = ref(null)

function openViewer(project) {
  selected.value = project
  viewer.value.showModal()
}

// Fades an element in the first time it scrolls into view.
const observers = new WeakMap()
const vReveal = {
  mounted(el, { value = 0 }) {
    if (!('IntersectionObserver' in window)) return
    el.dataset.reveal = 'hidden'
    el.style.setProperty('--delay', `${value}ms`)
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      el.dataset.reveal = 'shown'
      observer.disconnect()
    })
    observer.observe(el)
    observers.set(el, observer)
  },
  unmounted(el) {
    observers.get(el)?.disconnect()
  },
}

const activeArtGroup = ref(artGroups[0]?.title)
const visibleArt = computed(
  () => artGroups.find((group) => group.title === activeArtGroup.value)?.pieces ?? [],
)

const visibleProjects = computed(() =>
  activeFilter.value === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter.value),
)

// Turns a normal post link into Instagram's embeddable version.
function toEmbeds(urls) {
  return urls
    .map((url) => url.match(/instagram\.com\/(?:[\w.]+\/)?(p|reel|tv)\/([\w-]+)/))
    .filter(Boolean)
    .map(([, type, code]) => `https://www.instagram.com/${type}/${code}/embed`)
}

const embedGroups = instagram.groups
  .map((group) => ({ title: group.title, embeds: toEmbeds(group.posts) }))
  .filter((group) => group.embeds.length)

// Each embed reports how tall it is, so its frame can fit without scrollbars.
const feed = ref(null)
const embedHeights = ref({})

function fitEmbed(event) {
  if (event.origin !== 'https://www.instagram.com') return
  const frames = [...(feed.value?.querySelectorAll('iframe') ?? [])]
  const frame = frames.find((f) => f.contentWindow === event.source)
  if (!frame) return
  try {
    const { type, details } = JSON.parse(event.data)
    if (type === 'MEASURE' && Number.isFinite(details?.height)) {
      embedHeights.value[frame.getAttribute('src')] = `${details.height}px`
    }
  } catch {
    // Not a message we understand.
  }
}

// Asks search engines not to list this page. The tag is removed on leaving, so
// the rest of the site can still be listed.
const robotsTag = document.createElement('meta')
robotsTag.name = 'robots'
robotsTag.content = 'noindex'
onMounted(() => document.head.appendChild(robotsTag))
onBeforeUnmount(() => robotsTag.remove())

onMounted(() => window.addEventListener('message', fitEmbed))
onBeforeUnmount(() => window.removeEventListener('message', fitEmbed))
</script>

<template>
  <div class="sarah">
    <header class="topbar">
      <RouterLink class="topbar__back" to="/">&larr; LethalLizard Studios</RouterLink>
      <nav class="topbar__nav" aria-label="Page sections">
        <RouterLink to="#about">About</RouterLink>
        <RouterLink to="#work">Work</RouterLink>
        <RouterLink to="#store">Shopify</RouterLink>
        <RouterLink to="#instagram">Design</RouterLink>
        <RouterLink to="#jams">Game jams</RouterLink>
        <RouterLink to="#art">Art</RouterLink>
        <RouterLink to="#resume">Resume</RouterLink>
      </nav>
    </header>

    <main>
      <section v-reveal class="intro">
        <p class="intro__eyebrow">Portfolio &middot; LethalLizard Studios</p>
        <h1 class="intro__name">{{ intro.name }}</h1>
        <div class="flourish" aria-hidden="true">&#10022;</div>
        <p class="intro__tagline">{{ intro.tagline }}</p>
        <RouterLink class="button" to="#work">See my work</RouterLink>
      </section>

      <section id="about" v-reveal class="section about">
        <img v-if="about.photo" class="about__photo" :src="about.photo" :alt="intro.name" />
        <div v-else class="about__photo placeholder">Photo</div>
        <div>
          <h2>About me</h2>
          <p v-for="text in about.paragraphs" :key="text">{{ text }}</p>
        </div>
      </section>

      <section id="work" class="section">
        <h2 v-reveal class="section__title">Selected work</h2>
        <div class="flourish" aria-hidden="true">&#10022;</div>

        <div class="filters" role="group" aria-label="Filter projects">
          <button
            v-for="filter in filters"
            :key="filter"
            type="button"
            class="filter"
            :class="{ 'filter--active': activeFilter === filter }"
            :aria-pressed="activeFilter === filter"
            @click="activeFilter = filter"
          >
            {{ filter }}
          </button>
        </div>

        <div class="gallery">
          <article
            v-for="(project, i) in visibleProjects"
            :key="`${activeFilter}-${i}`"
            v-reveal="(i % 3) * 110"
            class="card"
          >
            <button
              type="button"
              class="card__zoom"
              :aria-label="`Enlarge ${project.title}`"
              @click="openViewer(project)"
            >
              <img v-if="project.image" class="card__image" :src="project.image" :alt="project.title" />
              <span v-else class="card__image placeholder">Image coming soon</span>
              <span class="card__hint" aria-hidden="true">View larger</span>
            </button>
            <div class="card__body">
              <span class="card__tag">{{ project.category }}</span>
              <h3>{{ project.title }}</h3>
              <p>{{ project.description }}</p>
              <a
                v-if="project.link"
                class="card__link"
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
              >
                View project &rarr;
              </a>
              <span v-if="project.linkNote" class="card__note">{{ project.linkNote }}</span>
            </div>
          </article>
        </div>
      </section>

      <section v-if="storePreview.image" id="store" v-reveal class="section">
        <h2 class="section__title">Shopify demo store</h2>
        <div class="flourish" aria-hidden="true">&#10022;</div>
        <p class="feed__intro">A snapshot of the home page. Scroll inside the window to explore.</p>

        <div class="browser">
          <div class="editor__bar browser__bar" aria-hidden="true">
            <span></span><span></span><span></span>
            <p>{{ storePreview.address }}</p>
          </div>
          <div class="browser__screen" tabindex="0" role="region" aria-label="Demo store preview">
            <img
              :src="storePreview.image"
              alt="Home page of the Fresh Tracks Demo snowboard store: a new arrivals banner, a featured snowboard carousel, a wax subscription promo and two collections"
              width="788"
              height="2235"
              loading="lazy"
            />
          </div>
        </div>

        <div class="browser__actions">
          <a class="button" :href="storePreview.url" target="_blank" rel="noopener noreferrer">
            Visit the store
          </a>
          <p v-if="storePreview.note">{{ storePreview.note }}</p>
        </div>
      </section>

      <section id="instagram" v-reveal class="section">
        <h2 class="section__title">Design on Instagram</h2>
        <div class="flourish" aria-hidden="true">&#10022;</div>

        <p class="feed__intro">
          I created the posts shown here for the Dalhousie Southeast Asian Nations Society. Other posts on
          the society&#39;s account aren&#39;t my work.
        </p>

        <div ref="feed" class="feed" tabindex="0" role="region" aria-label="Instagram posts">
          <template v-if="embedGroups.length">
            <div v-for="group in embedGroups" :key="group.title" class="feed__group">
              <h3 class="feed__heading">{{ group.title }}</h3>
              <div class="feed__grid">
                <iframe
                  v-for="src in group.embeds"
                  :key="src"
                  class="feed__post"
                  :src="src"
                  :style="{ height: embedHeights[src] }"
                  :title="`Instagram post: ${group.title}`"
                  scrolling="no"
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </template>
          <div v-else class="feed__grid">
            <div v-for="n in 6" :key="n" class="feed__post placeholder">Instagram post</div>
          </div>
        </div>

        <a
          v-if="instagram.profileUrl"
          class="button feed__link"
          :href="instagram.profileUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          See more on Instagram
        </a>
      </section>

      <section v-if="closetApp.screens.length" v-reveal class="section">
        <h2 class="section__title">Personal closet app</h2>
        <div class="flourish" aria-hidden="true">&#10022;</div>
        <p class="feed__intro">{{ closetApp.intro }}</p>

        <div class="phones" tabindex="0" role="region" aria-label="Closet app screens">
          <figure v-for="screen in closetApp.screens" :key="screen.image" class="phone">
            <img :src="screen.image" :alt="screen.alt" width="375" height="812" loading="lazy" />
            <figcaption>{{ screen.caption }}</figcaption>
          </figure>
        </div>
      </section>

      <section v-if="gameJams.length" id="jams" v-reveal class="section">
        <h2 class="section__title">Game jams</h2>
        <div class="flourish" aria-hidden="true">&#10022;</div>
        <p class="feed__intro">Global Game Jam entries I helped make with LethalLizard Studios.</p>

        <div class="gallery">
          <article v-for="game in gameJams" :key="game.id" class="card">
            <button
              type="button"
              class="card__zoom"
              :aria-label="`Enlarge ${game.title} screenshot`"
              @click="openViewer({ title: game.title, image: game.images[0].src })"
            >
              <img class="card__image" :src="game.images[0].src" :alt="game.images[0].alt" loading="lazy" />
              <span class="card__hint" aria-hidden="true">View larger</span>
            </button>
            <div class="card__body">
              <span class="card__tag">{{ game.subtitle }}</span>
              <h3>{{ game.title }}</h3>
              <p v-if="game.description">{{ game.description }}</p>
              <p class="jam__part">{{ game.part }}</p>
              <a
                v-for="link in game.links"
                :key="link.url"
                class="card__link jam__link"
                :href="link.url"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ link.text === 'GitHub' ? 'GitHub' : 'Game page' }} &rarr;
              </a>
            </div>
          </article>
        </div>
      </section>

      <section v-reveal class="section">
        <h2 class="section__title">My coding toolkit</h2>
        <div class="flourish" aria-hidden="true">&#10022;</div>

        <div class="toolkit">
          <div class="editor">
            <div class="editor__bar" aria-hidden="true">
              <span></span><span></span><span></span>
              <p>{{ fileName }}</p>
            </div>
            <!-- Screen readers get the whole snippet at once, not each keystroke. -->
            <p class="sr-only" aria-live="polite">{{ activeSnippet.code }}</p>
            <!-- Kept on few lines: whitespace inside <pre> is shown on screen. -->
            <pre class="editor__code" aria-hidden="true"><code><span
              v-for="(token, i) in codeTokens"
              :key="i"
              :class="token.type && `token--${token.type}`"
            >{{ token.text }}</span><span class="editor__cursor"></span></code></pre>
          </div>

          <div>
            <ul class="bubbles" aria-label="Programming languages and tools">
              <li v-for="(skill, i) in skills" :key="skill">
                <button
                  type="button"
                  class="bubble"
                  :class="{ 'bubble--active': activeSkill === skill }"
                  :aria-pressed="activeSkill === skill"
                  :style="{ animationDelay: `${i * -0.7}s` }"
                  @click="activeSkill = skill"
                >
                  {{ skill }}
                </button>
              </li>
            </ul>
            <p class="bubbles__hint">Tap a bubble to switch languages</p>
          </div>
        </div>
      </section>

      <section v-if="resume.image" id="resume" v-reveal class="section">
        <h2 class="section__title">Resume</h2>
        <div class="flourish" aria-hidden="true">&#10022;</div>

        <div class="resume">
          <img
            :src="resume.image"
            :width="resume.width"
            :height="resume.height"
            alt="Sarah's resume: experience, education, languages, skills and projects"
            loading="lazy"
          />
        </div>

        <div class="browser__actions">
          <a class="button" :href="resume.image" target="_blank" rel="noopener">Open full size</a>
        </div>
      </section>

      <section v-if="snapshots.length" v-reveal class="section">
        <h2 class="section__title">Outside of work</h2>
        <div class="flourish" aria-hidden="true">&#10022;</div>

        <div class="polaroids">
          <button
            v-for="photo in snapshots"
            :key="photo.image"
            type="button"
            class="polaroid"
            :aria-label="`Enlarge photo: ${photo.title}`"
            @click="openViewer(photo)"
          >
            <img :src="photo.image" :alt="photo.title" loading="lazy" />
            <span>{{ photo.title }}</span>
          </button>
        </div>
      </section>

      <section v-if="artGroups.length" id="art" class="section">
        <h2 v-reveal class="section__title">Artwork</h2>
        <div class="flourish" aria-hidden="true">&#10022;</div>

        <div class="filters" role="group" aria-label="Filter artwork">
          <button
            v-for="group in artGroups"
            :key="group.title"
            type="button"
            class="filter"
            :class="{ 'filter--active': activeArtGroup === group.title }"
            :aria-pressed="activeArtGroup === group.title"
            @click="activeArtGroup = group.title"
          >
            {{ group.title }}
          </button>
        </div>

        <div class="artwall">
          <button
            v-for="(piece, i) in visibleArt"
            :key="piece.image"
            v-reveal="(i % 2) * 110"
            type="button"
            class="artwall__piece"
            :aria-label="`Enlarge ${piece.title}`"
            @click="openViewer(piece)"
          >
            <img :src="piece.image" :alt="piece.title" />
            <span class="artwall__label">{{ piece.title }}</span>
          </button>
        </div>
      </section>
    </main>

    <dialog
      ref="viewer"
      class="viewer"
      aria-label="Enlarged project"
      @click.self="viewer.close()"
      @close="selected = null"
    >
      <div v-if="selected" class="viewer__frame">
        <button type="button" class="viewer__close" aria-label="Close" @click="viewer.close()">
          &times;
        </button>
        <img v-if="selected.image" class="viewer__image" :src="selected.image" :alt="selected.title" />
        <div v-else class="viewer__image viewer__image--empty placeholder">Image coming soon</div>
        <div class="viewer__caption">
          <h3>{{ selected.title }}</h3>
          <p>{{ selected.description }}</p>
        </div>
      </div>
    </dialog>

    <footer class="footer">&copy; {{ new Date().getFullYear() }} {{ intro.name }}</footer>
  </div>
</template>

<style scoped>
.sarah {
  --cream: #fbf6f0;
  --paper: #fffdfa;
  --plum: #46283f;
  --plum-soft: #77596f;
  --rose: #c9808d;
  --rose-deep: #9d5362;
  --blush: #f4e2e1;
  --shadow: 0 10px 30px rgba(70, 40, 63, 0.09);
  --serif: 'Iowan Old Style', 'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif;

  min-height: 100vh;
  background: var(--cream);
  color: var(--plum);
}

h1,
h2,
h3 {
  font-family: var(--serif);
  line-height: 1.2;
}

/* ── Top bar ── */
.topbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
  max-width: 1040px;
  margin: 0 auto;
  padding: 1.25rem 1.5rem;
  font-size: 0.9rem;
}

.topbar__back {
  color: var(--plum-soft);
}

.topbar__nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.topbar a:hover {
  color: var(--rose-deep);
}

/* ── Intro ── */
.intro {
  text-align: center;
  padding: 5rem 1.5rem 6rem;
  background: radial-gradient(ellipse 60% 70% at 50% 40%, var(--blush), transparent 75%);
}

.intro__eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.25em;
  font-size: 0.75rem;
  color: var(--rose-deep);
}

.intro__name {
  font-size: clamp(3.5rem, 12vw, 6.5rem);
  margin: 0.25rem 0 0.75rem;
}

.intro__tagline {
  max-width: 460px;
  margin: 0 auto 2rem;
  font-size: 1.15rem;
  color: var(--plum-soft);
}

.button {
  display: inline-block;
  padding: 0.75rem 1.75rem;
  border-radius: 999px;
  background: var(--rose-deep);
  color: #fff;
  font-size: 0.95rem;
  transition: background-color 0.2s, transform 0.15s;
}

.button:hover {
  background: var(--plum);
  transform: translateY(-2px);
}

/* ── Sections ── */
.section {
  max-width: 1040px;
  margin: 0 auto;
  padding: 3.5rem 1.5rem;
  scroll-margin-top: 1rem;
}

.section h2 {
  font-size: clamp(1.75rem, 4vw, 2.25rem);
  margin-bottom: 1rem;
}

.section__title {
  text-align: center;
}

.about {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 3rem;
  align-items: center;
}

.about p {
  color: var(--plum-soft);
  margin-bottom: 0.9rem;
}

.about__photo {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 50% 50% 1.25rem 1.25rem / 40% 40% 1.25rem 1.25rem;
  box-shadow: var(--shadow);
}

.placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(140deg, var(--blush), #ecdce8);
  color: var(--plum-soft);
  font-size: 0.85rem;
}

/* ── Coding toolkit graphic ── */
.toolkit {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr));
  gap: 2.5rem;
  align-items: center;
}

.editor {
  overflow: hidden;
  border-radius: 1.25rem;
  background: var(--plum);
  color: #f6e9f2;
  box-shadow: 0 18px 40px rgba(70, 40, 63, 0.22);
  transform: rotate(-1.5deg);
}

.editor__bar {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.7rem 1rem;
  background: rgba(255, 255, 255, 0.08);
}

.editor__bar span {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #f0a6b3;
}

.editor__bar span:nth-child(2) {
  background: #f3d49b;
}

.editor__bar span:nth-child(3) {
  background: #b8dcc4;
}

.editor__bar p {
  margin-left: auto;
  font-size: 0.75rem;
  opacity: 0.75;
}

.editor__code {
  min-height: 15rem;
  padding: 1.25rem 1.5rem 1.5rem;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font-size: 0.85rem;
  line-height: 1.8;
}

.editor__code code {
  display: block;
  font-family: var(--font-mono);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.token--keyword {
  color: #f0a6b3;
}

.token--number {
  color: #f3d49b;
}

.token--string {
  color: #b8dcc4;
}

.editor__cursor {
  display: inline-block;
  width: 8px;
  height: 1.1em;
  margin-left: 4px;
  vertical-align: text-bottom;
  background: #f0a6b3;
}

.bubbles {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  list-style: none;
}

.bubble {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 5.5rem;
  height: 5.5rem;
  padding: 0 1rem;
  border: 1px solid rgba(201, 128, 141, 0.35);
  border-radius: 999px;
  background: var(--blush);
  box-shadow: var(--shadow);
  color: var(--plum);
  font: inherit;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, scale 0.2s;
}

.bubbles li:nth-child(3n + 2) .bubble {
  background: #ecdff0;
}

.bubbles li:nth-child(3n) .bubble {
  background: #e2eee4;
}

.bubble:hover {
  scale: 1.07;
}

.bubbles li .bubble.bubble--active {
  background: var(--plum);
  border-color: var(--plum);
  color: #fff;
}

.bubbles__hint {
  margin-top: 1.25rem;
  text-align: center;
  font-size: 0.8rem;
  color: var(--plum-soft);
}

@media (prefers-reduced-motion: no-preference) {
  .bubble {
    animation: bob 5s ease-in-out infinite;
  }

  .bubble:hover {
    animation-play-state: paused;
  }

  .editor__cursor {
    animation: blink 1.1s steps(1) infinite;
  }
}

@keyframes bob {
  50% {
    translate: 0 -9px;
  }
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

/* ── Gallery ── */
.filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 2rem;
}

.filter {
  padding: 0.4rem 1.2rem;
  border: 1px solid var(--rose);
  border-radius: 999px;
  background: transparent;
  color: var(--plum);
  font: inherit;
  font-size: 0.9rem;
  cursor: pointer;
}

.filter:hover {
  background: var(--blush);
}

.filter--active,
.filter--active:hover {
  background: var(--plum);
  border-color: var(--plum);
  color: #fff;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.5rem;
}

.card {
  display: block;
  overflow: hidden;
  border-radius: 1.25rem;
  background: var(--paper);
  box-shadow: var(--shadow);
}

.card {
  border: 1px solid rgba(201, 128, 141, 0.22);
  transition: transform 0.3s, box-shadow 0.3s;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 18px 40px rgba(70, 40, 63, 0.15);
}

.card__zoom {
  display: block;
  position: relative;
  width: 100%;
  overflow: hidden;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  cursor: zoom-in;
}

.card__zoom:focus-visible {
  outline-offset: -3px;
}

.card__zoom .card__image {
  display: flex;
  transition: transform 0.5s;
}

.card__zoom:hover .card__image {
  transform: scale(1.05);
}

.card__hint {
  position: absolute;
  right: 0.75rem;
  bottom: 0.75rem;
  padding: 0.25rem 0.8rem;
  border-radius: 999px;
  background: rgba(70, 40, 63, 0.85);
  color: #fff;
  font-size: 0.75rem;
  opacity: 0;
  transition: opacity 0.25s;
}

.card__zoom:hover .card__hint,
.card__zoom:focus-visible .card__hint {
  opacity: 1;
}

.card__note {
  display: inline-block;
  margin-left: 0.75rem;
  font-size: 0.8rem;
  color: var(--plum-soft);
}

.card__link {
  display: inline-block;
  margin-top: 0.75rem;
  font-size: 0.9rem;
  color: var(--rose-deep);
}

.card__image {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.card__body {
  padding: 1.1rem 1.25rem 1.4rem;
}

.card__tag {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--rose-deep);
}

.card h3 {
  font-size: 1.3rem;
  margin: 0.2rem 0 0.35rem;
}

.card p {
  font-size: 0.92rem;
  color: var(--plum-soft);
}

/* ── Enlarged view ── */
.viewer {
  margin: auto;
  width: min(900px, calc(100vw - 2rem));
  max-height: calc(100vh - 2rem);
  padding: 0;
  border: 0;
  border-radius: 1.25rem;
  background: var(--paper);
  color: var(--plum);
  box-shadow: 0 30px 80px rgba(30, 15, 28, 0.4);
}

.viewer[open] {
  animation: viewer-in 0.3s ease-out;
}

.viewer::backdrop {
  background: rgba(50, 28, 46, 0.7);
  backdrop-filter: blur(4px);
}

.viewer__frame {
  position: relative;
  padding: 0.75rem;
}

.viewer__image {
  display: block;
  width: 100%;
  max-height: 70vh;
  object-fit: contain;
  border-radius: 0.75rem;
}

.viewer__image--empty {
  display: flex;
  aspect-ratio: 4 / 3;
}

.viewer__caption {
  padding: 1rem 0.75rem 0.5rem;
  text-align: center;
}

.viewer__caption h3 {
  font-size: 1.5rem;
}

.viewer__caption p {
  color: var(--plum-soft);
}

.viewer__close {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  z-index: 1;
  width: 2.25rem;
  height: 2.25rem;
  border: 0;
  border-radius: 50%;
  background: var(--plum);
  color: #fff;
  font-size: 1.4rem;
  line-height: 1;
  cursor: pointer;
}

@keyframes viewer-in {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
}

/* ── Finishing touches ── */
.flourish {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  margin-bottom: 1.5rem;
  color: var(--rose);
}

.flourish::before,
.flourish::after {
  content: '';
  width: 70px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--rose));
}

.flourish::after {
  transform: scaleX(-1);
}

.intro__name {
  font-style: italic;
}

.intro .button {
  background-image: linear-gradient(120deg, var(--rose-deep), #84496b);
  box-shadow: 0 8px 20px rgba(157, 83, 98, 0.28);
}

.intro .button:hover {
  background-image: none;
}

.about__photo {
  outline: 1px solid var(--rose);
  outline-offset: 10px;
}

/* ── Scroll fade-ins ── */
@media (prefers-reduced-motion: no-preference) {
  .sarah [data-reveal] {
    transition:
      opacity 0.8s ease var(--delay),
      translate 0.8s ease var(--delay),
      transform 0.3s,
      box-shadow 0.3s;
  }

  .sarah [data-reveal='hidden'] {
    opacity: 0;
    translate: 0 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .viewer[open] {
    animation: none;
  }
}

/* ── Game jams ── */
.card .jam__part {
  margin-top: 0.6rem;
  font-style: italic;
  color: var(--plum);
}

.jam__link {
  margin-right: 1rem;
}

/* ── Art wall ── */
/* Columns keep each piece at its own shape, so nothing is cropped. */
.artwall {
  columns: 2 280px;
  column-gap: 1.25rem;
}

.artwall__piece {
  display: block;
  width: 100%;
  margin-bottom: 1.25rem;
  padding: 0.6rem 0.6rem 0.5rem;
  break-inside: avoid;
  border: 1px solid rgba(201, 128, 141, 0.3);
  border-radius: 1rem;
  background: var(--paper);
  box-shadow: var(--shadow);
  color: var(--plum);
  font: inherit;
  cursor: zoom-in;
  transition: transform 0.3s, box-shadow 0.3s;
}

.artwall__piece:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 40px rgba(70, 40, 63, 0.15);
}

.artwall__piece img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0.6rem;
}

.artwall__label {
  display: block;
  padding-top: 0.45rem;
  font-family: var(--serif);
}

/* ── Resume ── */
.resume {
  max-width: 600px;
  margin: 0 auto;
  padding: 0.75rem;
  border-radius: 1rem;
  background: #fff;
  box-shadow: var(--shadow);
}

.resume img {
  display: block;
  width: 100%;
  height: auto;
}

/* ── Polaroid strip ── */
.polaroids {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem 1.1rem;
}

.polaroid {
  width: 170px;
  padding: 0.55rem 0.55rem 0.65rem;
  border: 0;
  border-radius: 4px;
  background: #fff;
  box-shadow: var(--shadow);
  color: var(--plum);
  font: inherit;
  cursor: zoom-in;
  transform: rotate(-3deg);
  transition: transform 0.25s, box-shadow 0.25s;
}

.polaroid:nth-child(even) {
  transform: rotate(2.5deg);
}

.polaroid:nth-child(3n) {
  transform: rotate(-1deg);
}

.polaroids .polaroid:hover {
  transform: rotate(0) translateY(-6px);
  box-shadow: 0 18px 40px rgba(70, 40, 63, 0.18);
}

.polaroid img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

.polaroid span {
  display: block;
  padding-top: 0.55rem;
  font-family: var(--serif);
  font-style: italic;
}

@media (max-width: 420px) {
  .polaroid {
    width: calc(50% - 0.55rem);
  }
}

/* ── Closet app screens ── */
.phones {
  display: flex;
  gap: 1.75rem;
  overflow-x: auto;
  padding: 0.5rem 0.25rem 1rem;
  scroll-snap-type: x mandatory;
  scrollbar-color: var(--rose) transparent;
}

.phone {
  flex: 1 0 220px;
  max-width: 280px;
  scroll-snap-align: center;
  text-align: center;
}

/* Auto margins centre the row, and still let it scroll when it overflows. */
.phone:first-child {
  margin-left: auto;
}

.phone:last-child {
  margin-right: auto;
}

.phone img {
  display: block;
  width: 100%;
  height: auto;
  border: 7px solid var(--plum);
  border-radius: 2rem;
  box-shadow: var(--shadow);
}

.phone figcaption {
  margin-top: 0.75rem;
  font-family: var(--serif);
  font-size: 1.05rem;
}

/* ── Store preview ── */
.browser {
  max-width: 788px;
  margin: 0 auto;
  overflow: hidden;
  border-radius: 1.25rem;
  background: var(--paper);
  box-shadow: 0 18px 40px rgba(70, 40, 63, 0.18);
}

.browser__bar {
  background: var(--plum);
  color: #fff;
}

.browser__screen {
  max-height: min(540px, 75vh);
  overflow-y: auto;
  scrollbar-color: var(--rose) transparent;
}

.browser__screen:focus-visible {
  outline: 2px solid var(--rose);
  outline-offset: -3px;
}

.browser__screen img {
  display: block;
  width: 100%;
  height: auto;
}

.browser__actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  margin-top: 1.75rem;
  font-size: 0.85rem;
  color: var(--plum-soft);
}

/* ── Instagram feed ── */
.feed__intro {
  margin-bottom: 1.5rem;
  text-align: center;
  color: var(--plum-soft);
}

.feed {
  max-height: 720px;
  overflow-y: auto;
  padding: 1.25rem;
  border-radius: 1.25rem;
  background: var(--paper);
  box-shadow: var(--shadow);
  scrollbar-color: var(--rose) transparent;
}

.feed__group + .feed__group {
  margin-top: 2rem;
}

.feed__heading {
  margin-bottom: 1rem;
  text-align: center;
  font-size: 1.35rem;
}

.feed__grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
  gap: 1rem;
}

.feed__post {
  /* Two across; an odd one out sits in the middle. */
  width: calc(50% - 0.5rem);
  /* Starting size until the post reports its own height. */
  height: 600px;
  border: 0;
  border-radius: 0.75rem;
}

.feed__link {
  display: table;
  margin: 1.75rem auto 0;
}

.footer {
  text-align: center;
  padding: 2.5rem 1.5rem;
  font-size: 0.8rem;
  color: var(--plum-soft);
}

a:focus-visible,
button:focus-visible,
.feed:focus-visible {
  outline: 2px solid var(--plum);
  outline-offset: 2px;
}

@media (max-width: 760px) {
  .feed {
    padding: 1.25rem 0.5rem;
  }

  .feed__post {
    width: 100%;
  }
}

@media (max-width: 640px) {
  .about {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .about__photo {
    max-width: 240px;
    margin: 0 auto;
  }
}
</style>
