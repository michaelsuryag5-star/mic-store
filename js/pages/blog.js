import { STORE_CONFIG } from '../config.js';
import { BLOG_CATEGORIES, BLOG_POSTS, getBlogPostBySlug } from '../data/blog.js';
import { ICONS } from '../components/icons.js';
import { escapeHtml } from '../utils/format.js';

const blogState = {
  category: 'all',
  sort: 'popular',
  visibleCount: 6
};

export function renderBlogPage() {
  const filtered = BLOG_POSTS.filter(
    (post) => blogState.category === 'all' || post.category === blogState.category
  ).sort((a, b) => {
    if (blogState.sort === 'latest') {
      return b.date.localeCompare(a.date);
    }
    return b.popularity - a.popularity;
  });

  const featured = filtered.find((p) => p.featured) || filtered[0];
  const others = filtered.filter((p) => p.slug !== featured?.slug);
  const visibleOthers = others.slice(0, blogState.visibleCount);
  const remaining = Math.max(0, others.length - visibleOthers.length);

  const grouped = {
    Tutorial: BLOG_POSTS.filter((p) => p.category === 'Tutorial').sort((a, b) => a.title.localeCompare(b.title)),
    'Tips & Trik': BLOG_POSTS.filter((p) => p.category === 'Tips & Trik').sort((a, b) => a.title.localeCompare(b.title)),
    Perbandingan: BLOG_POSTS.filter((p) => p.category === 'Perbandingan').sort((a, b) => a.title.localeCompare(b.title))
  };

  return `
    <div class="container section-block">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Beranda</a>
        <span aria-hidden="true">›</span>
        <strong style="color:var(--text-primary);">Blog</strong>
      </nav>

      <div style="margin-bottom:1.5rem;">
        <span style="color:var(--accent-teal);font-size:0.85rem;font-weight:700;">Blog ${escapeHtml(STORE_CONFIG.shortName)}</span>
        <h1 style="font-size:clamp(1.7rem,3.4vw,2.45rem);margin:0.25rem 0 0.45rem;">Tips & Trik Digital</h1>
        <p class="text-secondary" style="max-inline-size:62ch;">Pelajari cara memaksimalkan aplikasi AI, strategi hemat langganan premium, serta panduan pemakaian terbaru.</p>
      </div>

      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.85rem;margin-bottom:1.5rem;">
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
          ${BLOG_CATEGORIES.map(
            (cat) => `
            <button type="button" class="chip ${blogState.category === cat.id ? 'is-active' : ''}" data-blog-cat="${cat.id}">
              ${escapeHtml(cat.label)}
            </button>
          `
          ).join('')}
        </div>

        <div style="display:flex;align-items:center;gap:0.45rem;">
          <span class="text-muted" style="font-size:0.82rem;">Urutkan:</span>
          <button type="button" class="chip ${blogState.sort === 'popular' ? 'is-active' : ''}" data-blog-sort="popular">Paling dicari</button>
          <button type="button" class="chip ${blogState.sort === 'latest' ? 'is-active' : ''}" data-blog-sort="latest">Terbaru</button>
        </div>
      </div>

      ${
        featured
          ? `
        <article class="blog-featured-card" style="margin-bottom:2rem;">
          <div style="background:${featured.gradient};color:#ffffff;padding:2rem;display:flex;flex-direction:column;justify-content:space-between;min-block-size:230px;">
            <span class="badge" style="background:rgba(15,23,42,0.55);color:#ffffff;inline-size:fit-content;">${ICONS.bolt} Paling banyak dicari</span>
            <div style="text-align:center;margin:1rem 0;">
              <strong style="font-size:1.35rem;display:block;font-family:var(--font-display);">${escapeHtml(featured.badgeTitle)}</strong>
              <span class="mono" style="font-size:0.78rem;padding:0.2rem 0.65rem;border-radius:var(--radius-pill);border:1px solid rgba(255,255,255,0.35);display:inline-block;margin-top:0.4rem;">${escapeHtml(featured.badgeSub)}</span>
            </div>
            <span style="font-size:0.78rem;opacity:0.85;">${escapeHtml(featured.readTime)}</span>
          </div>
          <div style="padding:1.75rem;display:flex;flex-direction:column;justify-content:center;gap:0.75rem;">
            <div style="display:flex;flex-wrap:wrap;gap:0.65rem;font-size:0.8rem;" class="text-muted">
              <span style="color:var(--accent-teal);font-weight:700;">${escapeHtml(featured.category)}</span>
              <span>• ${escapeHtml(featured.date)}</span>
              <span>• ${escapeHtml(featured.author)}</span>
            </div>
            <h2 style="font-size:clamp(1.2rem,2.2vw,1.55rem);">
              <a href="#/blog/${featured.slug}">${escapeHtml(featured.title)}</a>
            </h2>
            <p class="text-secondary" style="font-size:0.9375rem;">${escapeHtml(featured.excerpt)}</p>
            <a href="#/blog/${featured.slug}" style="color:var(--accent-indigo);font-weight:700;font-size:0.9rem;margin-top:0.25rem;">Baca artikel →</a>
          </div>
        </article>
      `
          : ''
      }

      <h2 style="font-size:1.25rem;margin-bottom:1rem;">Artikel lainnya</h2>
      <div class="blog-grid">
        ${visibleOthers
          .map(
            (post) => `
          <article class="brand-card">
            <div style="background:${post.gradient};color:#ffffff;padding:1.5rem 1.25rem;text-align:center;">
              <strong style="font-size:1.1rem;display:block;font-family:var(--font-display);">${escapeHtml(post.badgeTitle)}</strong>
              <span class="mono" style="font-size:0.72rem;padding:0.15rem 0.55rem;border-radius:var(--radius-pill);border:1px solid rgba(255,255,255,0.35);display:inline-block;margin-top:0.35rem;">${escapeHtml(post.badgeSub)}</span>
            </div>
            <div class="brand-card-body">
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem;font-size:0.76rem;" class="text-muted">
                <span style="color:var(--accent-teal);font-weight:700;">${escapeHtml(post.category)}</span>
                <span>• ${escapeHtml(post.date)}</span>
              </div>
              <h3 style="font-size:1rem;line-height:1.35;">
                <a href="#/blog/${post.slug}">${escapeHtml(post.title)}</a>
              </h3>
              <p class="text-secondary" style="font-size:0.85rem;">${escapeHtml(post.excerpt)}</p>
            </div>
            <div class="brand-card-footer">
              <span class="text-muted" style="font-size:0.76rem;">${escapeHtml(post.readTime)}</span>
              <a href="#/blog/${post.slug}" style="color:var(--accent-indigo);font-weight:700;font-size:0.84rem;">Baca selengkapnya →</a>
            </div>
          </article>
        `
          )
          .join('')}
      </div>

      ${
        remaining > 0
          ? `
        <div style="text-align:center;margin-top:1.75rem;">
          <button type="button" class="btn btn-outline" id="blog-load-more">
            Muat lebih banyak • ${remaining} artikel lagi
          </button>
        </div>
      `
          : ''
      }

      <section style="margin-top:3rem;" aria-labelledby="all-articles-dir">
        <h2 id="all-articles-dir" style="font-size:1.35rem;margin-bottom:0.25rem;">Daftar semua artikel</h2>
        <p class="text-muted" style="font-size:0.875rem;margin-bottom:1.15rem;">${BLOG_POSTS.length} artikel, urut abjad per kategori.</p>

        <div class="accordion">
          ${Object.entries(grouped)
            .map(
              ([catName, posts]) => `
            <details>
              <summary style="justify-content:space-between;">
                <span>${escapeHtml(catName)}</span>
                <span class="count-pill" style="margin-inline-start:auto;">${posts.length} artikel</span>
              </summary>
              <div class="accordion-body">
                <ul style="display:flex;flex-direction:column;gap:0.55rem;">
                  ${posts
                    .map(
                      (p) => `
                    <li style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;padding:0.35rem 0;border-bottom:1px dashed var(--border-subtle);">
                      <a href="#/blog/${p.slug}" style="color:var(--text-primary);font-weight:500;">${escapeHtml(p.title)}</a>
                      <span class="text-muted mono" style="font-size:0.78rem;">${escapeHtml(p.date)}</span>
                    </li>
                  `
                    )
                    .join('')}
                </ul>
              </div>
            </details>
          `
            )
            .join('')}
        </div>
      </section>
    </div>
  `;
}

export function renderBlogDetailPage(slug) {
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return `
      <div class="container section-block">
        <div class="surface-card" style="text-align:center;padding:3rem 1.5rem;">
          <h1 style="margin-bottom:0.5rem;">Artikel Tidak Ditemukan</h1>
          <a href="#/blog" class="btn btn-primary">Kembali ke Blog</a>
        </div>
      </div>
    `;
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return `
    <div class="container section-block">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Beranda</a>
        <span aria-hidden="true">›</span>
        <a href="#/blog">Blog</a>
        <span aria-hidden="true">›</span>
        <strong style="color:var(--text-primary);">${escapeHtml(post.category)}</strong>
      </nav>

      <article class="surface-card" style="max-inline-size:820px;margin:0 auto;padding:clamp(1.5rem,4vw,2.5rem);">
        <div style="display:flex;flex-wrap:wrap;gap:0.65rem;font-size:0.84rem;margin-bottom:0.75rem;" class="text-muted">
          <span class="badge badge-cepat">${escapeHtml(post.category)}</span>
          <span>${escapeHtml(post.date)}</span>
          <span>• ${escapeHtml(post.readTime)}</span>
          <span>• ${escapeHtml(post.author)}</span>
        </div>

        <h1 style="font-size:clamp(1.55rem,3vw,2.15rem);margin-bottom:1.25rem;">${escapeHtml(post.title)}</h1>

        <div style="border-radius:var(--radius-lg);padding:1.75rem;background:${post.gradient};color:#ffffff;margin-bottom:1.5rem;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <strong style="font-size:1.35rem;font-family:var(--font-display);display:block;">${escapeHtml(post.badgeTitle)}</strong>
            <span class="mono" style="font-size:0.8rem;opacity:0.9;">${escapeHtml(post.badgeSub)} • Panduan ${escapeHtml(STORE_CONFIG.name)}</span>
          </div>
          <a href="#/pricelist" class="btn btn-amber btn-sm">Cek Harga Paket →</a>
        </div>

        <div style="display:flex;flex-direction:column;gap:1.1rem;font-size:1rem;line-height:1.75;" class="text-secondary">
          <p style="font-weight:600;color:var(--text-primary);">${escapeHtml(post.excerpt)}</p>
          ${post.content.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
        </div>

        <div style="margin-top:2rem;padding-top:1.25rem;border-top:1px solid var(--border-subtle);display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;">
          <a href="#/blog" class="btn btn-outline btn-sm">‹ Semua Artikel</a>
          <a href="#/" class="btn btn-primary btn-sm">Jelajahi Katalog Produk</a>
        </div>
      </article>

      <section style="max-inline-size:820px;margin:2rem auto 0;">
        <h2 style="font-size:1.2rem;margin-bottom:1rem;">Bacaan Terkait</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem;">
          ${related
            .map(
              (r) => `
            <article class="surface-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.65rem;">
              <div>
                <span style="font-size:0.75rem;color:var(--accent-teal);font-weight:700;">${escapeHtml(r.category)}</span>
                <h3 style="font-size:0.95rem;margin-top:0.25rem;"><a href="#/blog/${r.slug}">${escapeHtml(r.title)}</a></h3>
              </div>
              <a href="#/blog/${r.slug}" style="font-size:0.82rem;color:var(--accent-indigo);font-weight:600;">Baca →</a>
            </article>
          `
            )
            .join('')}
        </div>
      </section>
    </div>
  `;
}

export function bindBlogEvents(rerender) {
  const main = document.getElementById('app-main');
  if (!main) return;

  main.querySelectorAll('[data-blog-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      blogState.category = btn.dataset.blogCat;
      blogState.visibleCount = 6;
      rerender();
    });
  });

  main.querySelectorAll('[data-blog-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      blogState.sort = btn.dataset.blogSort;
      rerender();
    });
  });

  main.querySelector('#blog-load-more')?.addEventListener('click', () => {
    blogState.visibleCount += 6;
    rerender();
  });
}
