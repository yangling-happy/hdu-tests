(() => {
  const TABS = {
    exams: { type: "md", path: "docs/exams.md", title: "期末试卷", navTab: "exams", baseDir: "docs/" },
    review: { type: "md", path: "docs/review/index.md", title: "精排复习资料", navTab: "review", baseDir: "docs/review/", showSwitcher: true },
    "review-os-guide": { type: "md", path: "docs/review/os-guide.md", title: "操作系统复习资料", navTab: "review", baseDir: "docs/review/", reading: true, showSwitcher: true },
    "review-se-guide": { type: "md", path: "docs/review/se-guide.md", title: "软件工程复习资料", navTab: "review", baseDir: "docs/review/", reading: true, showSwitcher: true },
    "review-compiler-guide": { type: "md", path: "docs/review/compiler-guide.md", title: "编译原理复习资料", navTab: "review", baseDir: "docs/review/", reading: true, showSwitcher: true },
    "review-os-exams": { type: "md", path: "docs/review/os-exams.md", title: "操作系统历年真题卷合集", navTab: "review", baseDir: "docs/review/", reading: true, showSwitcher: true },
    "review-se-exams": { type: "md", path: "docs/review/se-exams.md", title: "软件工程历年真题卷合集", navTab: "review", baseDir: "docs/review/", reading: true, showSwitcher: true },
    "review-compiler-exams": { type: "md", path: "docs/review/compiler-exams.md", title: "编译原理历年真题卷合集", navTab: "review", baseDir: "docs/review/", reading: true, showSwitcher: true },
    cs: { type: "md", path: "docs/cs.md", title: "计算机学院", navTab: "cs", baseDir: "docs/" },
    courses: { type: "md", path: "docs/courses.md", title: "按课程反查", navTab: "courses", baseDir: "docs/" },
    repos: { type: "json", path: "data/catalog.json", title: "全部仓库", navTab: "repos", baseDir: "" },
    readme: { type: "md", path: "README.md", title: "总览", navTab: "readme", baseDir: "" },
  };

  const MD_ROUTE_MAP = {
    "readme.md": "readme",
    "docs/exams.md": "exams",
    "docs/cs.md": "cs",
    "docs/courses.md": "courses",
    "docs/review/index.md": "review",
    "docs/review/os-guide.md": "review-os-guide",
    "docs/review/se-guide.md": "review-se-guide",
    "docs/review/compiler-guide.md": "review-compiler-guide",
    "docs/review/os-exams.md": "review-os-exams",
    "docs/review/se-exams.md": "review-se-exams",
    "docs/review/compiler-exams.md": "review-compiler-exams",
  };

  const META_HEADERS = new Set(["Star", "更新", "年份", "最新年份", "答案", "分类"]);
  const TAG_HEADERS = new Set(["标签"]);
  const DESC_HEADERS = new Set(["说明", "重点科目"]);

  const cache = {};
  let currentTab = "exams";
  let catalogData = null;
  let activeCategory = "全部";
  let searchHits = [];
  let activeHitIdx = -1;
  let tocHeadingEls = [];
  let activeTocId = "";
  let tocJump = null;
  let scrollSpyRaf = 0;

  const $topbar = document.querySelector(".topbar");
  const $brand = document.querySelector(".topbar-row .brand");
  const $navLinks = document.querySelectorAll(".nav a[data-tab]");
  const $layout = document.querySelector(".layout");
  const $sidebar = document.getElementById("sidebar");
  const $toc = document.getElementById("toc");
  const $tocMobile = document.getElementById("toc-mobile");
  const $desktopTocBtn = document.getElementById("desktop-toc-btn");
  const $mobileTocBtn = document.getElementById("mobile-toc-btn");
  const $drawer = document.getElementById("mobile-drawer");
  const $backdrop = document.getElementById("drawer-backdrop");
  const $drawerClose = document.getElementById("drawer-close");
  const $content = document.getElementById("content");
  const $input = document.getElementById("filter-input");
  const $matchCount = document.getElementById("match-count");
  const $searchNav = document.getElementById("search-nav");
  const $searchPrev = document.getElementById("search-prev");
  const $searchNext = document.getElementById("search-next");
  const $clearBtn = document.getElementById("clear-filter");
  const $reviewSwitcher = document.getElementById("review-switcher");
  const $repoControls = document.getElementById("repo-controls");
  const $chips = document.getElementById("category-chips");
  const $sortSelect = document.getElementById("sort-select");
  const $themeBtn = document.getElementById("theme-toggle");
  const $lightbox = document.getElementById("lightbox");
  const $lightboxImg = document.getElementById("lightbox-img");
  const $lightboxCap = document.getElementById("lightbox-cap");
  const $lightboxClose = document.getElementById("lightbox-close");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    $themeBtn.textContent = theme === "dark" ? "浅色" : "深色";
  }
  const savedTheme = localStorage.getItem("hdu-theme");
  const preferDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (preferDark ? "dark" : "light"));
  $themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("hdu-theme", next);
    applyTheme(next);
  });

  // Silent double-click / double-tap on the top title bar row to scroll smoothly to top.
  const DOUBLE_TAP_MS = 320;
  let brandNavTimer = null;
  let topbarTouchStart = null;
  let topbarLastTap = null;
  let topbarLastTouchEnd = 0;

  function isTopbarScrollTarget(target) {
    if (!target || target.closest(".nav-mobile") || target.closest("button")) return false;
    const link = target.closest("a");
    if (!link) return true;
    if (link === $brand) return true;
    return link.closest(".nav-desktop") !== null && link.getAttribute("href") === `#${currentTab}`;
  }

  function scrollPageToTop() {
    clearTimeout(brandNavTimer);
    brandNavTimer = null;
    tocJump = null;
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  if ($brand) {
    $brand.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      if (e.detail >= 2) {
        clearTimeout(brandNavTimer);
        brandNavTimer = null;
        return;
      }
      clearTimeout(brandNavTimer);
      brandNavTimer = setTimeout(() => {
        brandNavTimer = null;
        if (location.hash !== "#exams") {
          location.hash = "#exams";
        }
      }, DOUBLE_TAP_MS + 20);
    });
  }

  if ($topbar) {
    $topbar.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1 || !isTopbarScrollTarget(e.target)) {
          topbarTouchStart = null;
          topbarLastTap = null;
          return;
        }
        const t = e.touches[0];
        topbarTouchStart = { x: t.clientX, y: t.clientY, time: Date.now() };
      },
      { passive: true }
    );

    $topbar.addEventListener(
      "touchcancel",
      () => {
        topbarTouchStart = null;
      },
      { passive: true }
    );

    $topbar.addEventListener(
      "touchend",
      (e) => {
        topbarLastTouchEnd = Date.now();
        if (!topbarTouchStart || e.changedTouches.length !== 1 || !isTopbarScrollTarget(e.target)) {
          topbarTouchStart = null;
          return;
        }
        const t = e.changedTouches[0];
        const moveDist = Math.hypot(t.clientX - topbarTouchStart.x, t.clientY - topbarTouchStart.y);
        const holdTime = topbarLastTouchEnd - topbarTouchStart.time;
        topbarTouchStart = null;
        if (moveDist > 16 || holdTime > 300) {
          topbarLastTap = null;
          return;
        }
        if (
          topbarLastTap &&
          topbarLastTouchEnd - topbarLastTap.time <= DOUBLE_TAP_MS &&
          Math.hypot(t.clientX - topbarLastTap.x, t.clientY - topbarLastTap.y) <= 48
        ) {
          topbarLastTap = null;
          e.preventDefault();
          scrollPageToTop();
          return;
        }
        topbarLastTap = { x: t.clientX, y: t.clientY, time: topbarLastTouchEnd };
      },
      { passive: false }
    );

    $topbar.addEventListener("dblclick", (e) => {
      if (Date.now() - topbarLastTouchEnd < 600) return;
      if (!isTopbarScrollTarget(e.target)) return;
      e.preventDefault();
      if (window.getSelection) {
        const sel = window.getSelection();
        if (sel && sel.rangeCount) sel.removeAllRanges();
      }
      scrollPageToTop();
    });
  }

  // Leave wheel and touch scrolling native. Capture only vertical mouse drags,
  // so releasing after a drag doesn't also activate a chapter link.
  let sidebarDrag = null;
  $sidebar.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || event.ctrlKey || event.shiftKey ||
        event.altKey || event.metaKey || $sidebar.scrollHeight <= $sidebar.clientHeight) return;
    event.preventDefault();
    sidebarDrag = { id: event.pointerId, y: event.clientY, top: $sidebar.scrollTop };
  });
  $sidebar.addEventListener("pointermove", (event) => {
    if (sidebarDrag?.id !== event.pointerId) return;
    const delta = sidebarDrag.y - event.clientY;
    if (!$sidebar.hasPointerCapture(event.pointerId)) {
      if (Math.abs(delta) < 5) return;
      $sidebar.setPointerCapture(event.pointerId);
      $sidebar.classList.add("is-dragging");
    }
    $sidebar.scrollTop = sidebarDrag.top + delta;
  });
  function endSidebarDrag(event) {
    if (sidebarDrag?.id !== event.pointerId) return;
    sidebarDrag = null;
    $sidebar.classList.remove("is-dragging");
  }
  for (const type of ["pointerup", "pointercancel", "pointerleave", "lostpointercapture"]) {
    $sidebar.addEventListener(type, endSidebarDrag);
  }

  function setTocCollapsed(collapsed) {
    $layout.classList.toggle("toc-collapsed", collapsed);
    $desktopTocBtn.setAttribute("aria-expanded", String(!collapsed));
    $desktopTocBtn.title = collapsed ? "展开目录" : "收起目录";
    $desktopTocBtn.setAttribute("aria-label", $desktopTocBtn.title);
  }

  setTocCollapsed(localStorage.getItem("hdu-toc-collapsed") === "true");
  $desktopTocBtn.addEventListener("click", () => {
    const destination = tocJump?.y === window.scrollY ? tocJump.heading : null;
    // Keep the current paragraph or table row in view when the text reflows.
    const box = $content.getBoundingClientRect();
    const y = window.innerHeight / 3;
    const hit = document.elementFromPoint(box.left + box.width / 2, y);
    const anchor = hit?.closest("tr, li, #content > *") ||
      Array.from($content.children).find(el => el.getBoundingClientRect().bottom >= y);
    const top = anchor?.getBoundingClientRect().top;
    const collapsed = !$layout.classList.contains("toc-collapsed");
    setTocCollapsed(collapsed);
    activeTocId = "";
    if (destination) {
      jumpToHeading(destination);
    } else {
      if (anchor && box.top < 0) {
        window.scrollBy({ top: anchor.getBoundingClientRect().top - top, behavior: "instant" });
      }
      updateActiveToc();
    }
    localStorage.setItem("hdu-toc-collapsed", String(collapsed));
  });

  function openDrawer() {
    $drawer.hidden = false;
    $backdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    $drawer.hidden = true;
    $backdrop.hidden = true;
    document.body.style.overflow = "";
  }

  function openLightbox(src, alt) {
    $lightboxImg.src = src;
    $lightboxImg.alt = alt || "";
    $lightboxCap.textContent = alt || "";
    $lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if ($lightbox.hidden) return;
    $lightbox.hidden = true;
    $lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  $mobileTocBtn.addEventListener("click", openDrawer);
  $drawerClose.addEventListener("click", closeDrawer);
  $backdrop.addEventListener("click", closeDrawer);
  $lightboxClose.addEventListener("click", closeLightbox);
  $lightbox.addEventListener("click", (e) => {
    if (e.target === $lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  function escHtml(s) {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function resolveRelative(baseDir, rel) {
    const clean = rel.trim();
    if (/^(?:https?:|mailto:|data:|#)/i.test(clean)) return clean;
    const parts = (baseDir ? baseDir.replace(/\/+$/, "").split("/") : []).concat(clean.split("/"));
    const stack = [];
    for (const part of parts) {
      if (!part || part === ".") continue;
      if (part === "..") {
        if (stack.length) stack.pop();
      } else {
        stack.push(part);
      }
    }
    return stack.join("/");
  }

  // Keep slide citations and image references in the article only.
  function headingLabel(text) {
    return text
      .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
      .replace(/，?\[[^\]]+\]\([^)]+\.pptx?(?:[?#][^)]*)?\)/gi, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/（\s*）/g, "")
      .trim();
  }

  function slugify(title) {
    let out = "";
    for (const ch of title.trim().toLowerCase()) {
      if (/[a-z0-9 _\-\u4e00-\u9fff]/.test(ch)) out += ch;
    }
    return out.replace(/ /g, "-") || "sec";
  }

  function dedentLines(lines) {
    let minIndent = Infinity;
    for (const ln of lines) {
      if (!ln.trim()) continue;
      const m = ln.match(/^(\s*)/);
      if (m && m[1].length < minIndent) minIndent = m[1].length;
    }
    if (!Number.isFinite(minIndent) || minIndent === 0) return lines;
    return lines.map((ln) => (ln.trim() ? ln.slice(minIndent) : ""));
  }

  function renderInline(raw, baseDir = "") {
    const tokens = [];
    const stash = (htmlStr) => {
      tokens.push(htmlStr);
      return `\x00TOK${tokens.length - 1}\x00`;
    };

    // 1. Inline code spans (atomic)
    let s = raw.replace(/`([^`]+)`/g, (_, code) => stash(`<code>${escHtml(code)}</code>`));

    // 2. Preserve <br> / <br/> in table cells & prose
    s = s.replace(/<br\s*\/?>/gi, () => stash("<br>"));

    // 3. Escaped markdown punctuation like \* \_ \|
    s = s.replace(/\\([*_`|])/g, (_, ch) => stash(escHtml(ch)));

    // 4. Escape HTML
    s = escHtml(s);

    // 5. Inline images ![alt](src) BEFORE links
    s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => {
      const resolved = resolveRelative(baseDir, src);
      return stash(`<img class="md-inline-img" src="${escHtml(resolved)}" alt="${alt}" loading="lazy">`);
    });

    // 6. Links [label](href)
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
      const cleanHref = href.trim();
      if (cleanHref.startsWith("#")) {
        return stash(`<a href="${cleanHref}" data-anchor="1">${label}</a>`);
      }
      if (/^https?:\/\//i.test(cleanHref)) {
        return stash(`<a href="${cleanHref}" target="_blank" rel="noopener">${label}</a>`);
      }
      const resolved = resolveRelative(baseDir, cleanHref);
      const lower = resolved.toLowerCase();
      if (MD_ROUTE_MAP[lower]) {
        return stash(`<a href="#${MD_ROUTE_MAP[lower]}" data-route="${MD_ROUTE_MAP[lower]}">${label}</a>`);
      }
      if (/\.docx$/i.test(resolved)) {
        return stash(`<a href="${escHtml(resolved)}" download>${label}</a>`);
      }
      const ghUrl = `https://github.com/yangling-happy/hdu-tests/blob/main/${resolved}`;
      return stash(`<a href="${escHtml(ghUrl)}" target="_blank" rel="noopener">${label}</a>`);
    });

    // 7. Bold **...** (works seamlessly even with stashed code/links inside!)
    s = s.replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>");

    // 8. Italic *...* (only non-whitespace boundaries, skipping math like L=*R)
    s = s.replace(/(^|[\s(（“])\*([^\s*][^*\n]*?[^\s*]|[^\s*])\*(?=[\s)）”，。；：,.;:!?]|$)/g, "$1<em>$2</em>");

    // 9. Restore stashed tokens (run twice in case links contained code)
    const restore = (str) => str.replace(/\x00TOK(\d+)\x00/g, (_, idx) => tokens[Number(idx)]);
    return restore(restore(s));
  }

  function splitTableRow(line) {
    let s = line.trim();
    if (s.startsWith("|")) s = s.slice(1);
    if (s.endsWith("|")) s = s.slice(0, -1);
    const cells = [];
    let buf = "";
    let inCode = false;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === "\\" && i + 1 < s.length && s[i + 1] === "|") {
        buf += "|";
        i++;
        continue;
      }
      if (ch === "`") {
        inCode = !inCode;
        buf += ch;
        continue;
      }
      if (ch === "|" && !inCode) {
        cells.push(buf.trim());
        buf = "";
        continue;
      }
      buf += ch;
    }
    cells.push(buf.trim());
    return cells;
  }

  function cellAttrs(headerText, alignCls, reading) {
    const attrs = [];
    if (alignCls) attrs.push(`class="${alignCls}"`);
    if (!reading) {
      const cleanLabel = headerText.replace(/<br\s*\/?>/gi, " ").replace(/[`*]/g, "").trim();
      attrs.push(`data-label="${escHtml(cleanLabel)}"`);
      if (META_HEADERS.has(headerText)) attrs.push('data-meta="1"');
      else if (TAG_HEADERS.has(headerText)) attrs.push('data-tags="1"');
      else if (DESC_HEADERS.has(headerText)) attrs.push('data-desc="1"');
    }
    return attrs.length ? " " + attrs.join(" ") : "";
  }

  function computeTableAligns(sepCells, rows, reading) {
    return sepCells.map((cell, colIdx) => {
      if (cell.startsWith(":") && cell.endsWith(":")) return "center-col";
      if (cell.endsWith(":")) return "num-col";
      if (cell.startsWith(":")) return "";
      if (!reading) return "";
      // Consistent column-level auto alignment for reading tables without explicit colons
      const vals = rows
        .map((r) => (r[colIdx] || "").replace(/[`*]/g, "").trim())
        .filter(Boolean);
      if (!vals.length) return "center-col";
      const hasLong = vals.some((v) => v.length > 22 || v.includes("。") || /<br/i.test(v));
      const avg = vals.reduce((acc, v) => acc + v.length, 0) / vals.length;
      return !hasLong && avg <= 12 ? "center-col" : "";
    });
  }

  const TABLE_SEP_RE = /^\|?[\s:\-]+\|[\s:\-|]+$/;
  const STANDALONE_IMG_RE = /^!\[([^\]]*)\]\(([^)]+)\)$/;

  function renderMarkdown(md, baseDir = "", reading = false) {
    const lines = md.replace(/\r\n/g, "\n").split("\n");
    const html = [];
    const headings = [];
    const slugCounts = {};
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      // Skip HTML comments
      if (/^<!--[\s\S]*-->$/.test(trimmed)) {
        i++;
        continue;
      }

      // Fenced code blocks (supports indented fences)
      if (trimmed.startsWith("```")) {
        const lang = trimmed.slice(3).trim().split(/\s+/)[0] || "";
        const buf = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          buf.push(lines[i]);
          i++;
        }
        i++;
        const cleanCode = dedentLines(buf).join("\n");
        const langHtml = lang
          ? `<span class="code-lang">${escHtml(lang)}</span>`
          : `<span class="code-lang"></span>`;
        html.push(
          `<div class="code-block"><div class="code-block-bar">${langHtml}<button type="button" class="copy-btn" aria-label="复制代码">复制</button></div><pre><code>${escHtml(cleanCode)}</code></pre></div>`
        );
        continue;
      }

      // Horizontal rule
      if (/^(?:---+|___+|\*\*\*+)$/.test(trimmed)) {
        html.push("<hr>");
        i++;
        continue;
      }

      // Headings H1-H6
      const hm = trimmed.match(/^(#{1,6})\s+(.+)$/);
      if (hm) {
        const level = hm[1].length;
        const text = hm[2].trim();
        const label = headingLabel(text);
        const baseSlug = slugify(label);
        slugCounts[baseSlug] = (slugCounts[baseSlug] || 0) + 1;
        const id = slugCounts[baseSlug] === 1 ? baseSlug : `${baseSlug}-${slugCounts[baseSlug]}`;
        if (label && (level === 2 || level === 3)) {
          headings.push({ level, text: label.replace(/[`*]/g, ""), id });
        }
        html.push(`<h${level} id="${id}">${renderInline(text, baseDir)}</h${level}>`);
        i++;
        continue;
      }

      // Standalone image figure
      const im = trimmed.match(STANDALONE_IMG_RE);
      if (im) {
        const alt = im[1].trim();
        const resolved = resolveRelative(baseDir, im[2]);
        const capHtml = alt ? `<figcaption>${escHtml(alt)}</figcaption>` : "";
        html.push(
          `<figure class="md-figure"><img src="${escHtml(resolved)}" alt="${escHtml(alt)}" loading="lazy">${capHtml}</figure>`
        );
        i++;
        continue;
      }

      // Blockquote & GitHub-style Callouts ([!EXAMPLE] / [!TIP] / [!WARNING] / [!IMPORTANT] / [!NOTE])
      if (trimmed.startsWith(">")) {
        const qbuf = [];
        while (i < lines.length && lines[i].trim().startsWith(">")) {
          qbuf.push(lines[i].trim().replace(/^>\s?/, ""));
          i++;
        }
        const CALLOUT_META = {
          EXAMPLE: { label: "例题", cls: "callout-example", dupRe: /^(?:例题|随堂例题)/ },
          TIP: { label: "提示", cls: "callout-tip", dupRe: /^提示/ },
          WARNING: { label: "易错", cls: "callout-warning", dupRe: /^(?:易错|注意|警告)/ },
          IMPORTANT: { label: "重点", cls: "callout-important", dupRe: /^(?:重点|核心)/ },
          NOTE: { label: "说明", cls: "callout-note", dupRe: /^(?:说明|概念|注)/ },
          CAUTION: { label: "警告", cls: "callout-warning", dupRe: /^(?:警告|注意)/ },
        };
        const cm = qbuf.length ? qbuf[0].match(/^\[!(EXAMPLE|TIP|WARNING|IMPORTANT|NOTE|CAUTION)\]\s*(.*)$/i) : null;
        if (cm) {
          const type = cm[1].toUpperCase();
          const meta = CALLOUT_META[type] || CALLOUT_META.NOTE;
          const customTitle = cm[2].trim();
          const needBadge = !customTitle || !meta.dupRe.test(customTitle);
          const badgeHtml = needBadge ? `<span class="callout-badge">${meta.label}</span>` : "";
          const titleHtml = customTitle ? `<span class="callout-title">${renderInline(customTitle, baseDir)}</span>` : "";
          const bodyLines = qbuf.slice(1);
          const qParas = [];
          let cur = [];
          for (const ql of bodyLines) {
            if (!ql.trim()) {
              if (cur.length) {
                qParas.push(cur);
                cur = [];
              }
            } else {
              cur.push(ql);
            }
          }
          if (cur.length) qParas.push(cur);
          const bodyHtml = qParas.length
            ? `<div class="callout-body">${qParas
                .map((qp) => `<p>${qp.map((x) => renderInline(x, baseDir)).join("<br>")}</p>`)
                .join("")}</div>`
            : "";
          html.push(
            `<div class="callout ${meta.cls}"><div class="callout-head">${badgeHtml}${titleHtml}</div>${bodyHtml}</div>`
          );
          continue;
        }
        // Regular blockquote: split into paragraphs on empty '>' lines
        const qParas = [];
        let cur = [];
        for (const ql of qbuf) {
          if (!ql.trim()) {
            if (cur.length) {
              qParas.push(cur);
              cur = [];
            }
          } else {
            cur.push(ql);
          }
        }
        if (cur.length) qParas.push(cur);
        const inner = qParas
          .map((qp) => `<p>${qp.map((x) => renderInline(x, baseDir)).join("<br>")}</p>`)
          .join("");
        html.push(`<blockquote>${inner}</blockquote>`);
        continue;
      }

      // Table (supports indented tables too)
      if (
        trimmed.includes("|") &&
        i + 1 < lines.length &&
        TABLE_SEP_RE.test(lines[i + 1].trim())
      ) {
        const headers = splitTableRow(trimmed);
        const sepCells = splitTableRow(lines[i + 1].trim());
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim() && lines[i].trim().includes("|")) {
          rows.push(splitTableRow(lines[i].trim()));
          i++;
        }
        const aligns = computeTableAligns(sepCells, rows, reading);
        let t = '<div class="table-wrap"><table><thead><tr>';
        headers.forEach((h, idx) => {
          const cls = aligns[idx] ? ` class="${aligns[idx]}"` : "";
          t += `<th${cls}>${renderInline(h, baseDir)}</th>`;
        });
        t += "</tr></thead><tbody>";
        rows.forEach((row) => {
          t += "<tr>";
          headers.forEach((h, idx) => {
            t += `<td${cellAttrs(h, aligns[idx], reading)}>${renderInline(row[idx] || "", baseDir)}</td>`;
          });
          t += "</tr>";
        });
        t += "</tbody></table></div>";
        html.push(t);
        continue;
      }

      // Unordered list
      if (/^\s*[-*+]\s+/.test(line)) {
        let u = "<ul>";
        let inSub = false;
        while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
          const isSub = /^\s{2,}[-*+]\s+/.test(lines[i]);
          const itemText = lines[i].replace(/^\s*[-*+]\s+/, "");
          if (isSub && !inSub) {
            u += "<ul>";
            inSub = true;
          } else if (!isSub && inSub) {
            u += "</ul>";
            inSub = false;
          }
          u += `<li>${renderInline(itemText, baseDir)}</li>`;
          i++;
        }
        if (inSub) u += "</ul>";
        u += "</ul>";
        html.push(u);
        continue;
      }

      // Ordered list (supports indented bullet sub-items like options A/B/C/D)
      if (/^\s*\d+\.\s+/.test(line)) {
        const startNum = Number((line.match(/^\s*(\d+)\./) || [])[1] || 1);
        let o = startNum !== 1 ? `<ol start="${startNum}">` : "<ol>";
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          const itemText = lines[i].replace(/^\s*\d+\.\s+/, "");
          i++;
          const subBullets = [];
          while (i < lines.length && /^\s{2,}[-*+]\s+/.test(lines[i])) {
            subBullets.push(lines[i].replace(/^\s*[-*+]\s+/, ""));
            i++;
          }
          let liInner = renderInline(itemText, baseDir);
          if (subBullets.length) {
            liInner += "<ul>" + subBullets.map((sb) => `<li>${renderInline(sb, baseDir)}</li>`).join("") + "</ul>";
          }
          o += `<li>${liInner}</li>`;
        }
        o += "</ol>";
        html.push(o);
        continue;
      }

      // Paragraph
      const pbuf = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !lines[i].trim().startsWith("```") &&
        !/^#{1,6}\s+/.test(lines[i].trim()) &&
        !lines[i].trim().startsWith(">") &&
        !STANDALONE_IMG_RE.test(lines[i].trim()) &&
        !(lines[i].trim().includes("|") && i + 1 < lines.length && TABLE_SEP_RE.test(lines[i + 1].trim())) &&
        !/^\s*[-*+]\s+/.test(lines[i]) &&
        !/^\s*\d+\.\s+/.test(lines[i]) &&
        !/^(?:---+|___+|\*\*\*+)$/.test(lines[i].trim()) &&
        !/^<!--[\s\S]*-->$/.test(lines[i].trim())
      ) {
        pbuf.push(lines[i].trim());
        i++;
      }
      if (pbuf.length) {
        html.push(`<p>${pbuf.map((x) => renderInline(x, baseDir)).join("<br>")}</p>`);
      } else {
        i++;
      }
    }

    return { html: html.join("\n"), headings };
  }

  function jumpToHeading(heading) {
    heading.scrollIntoView({ behavior: "instant", block: "start" });
    // Several headings can share the same scroll position near the page end.
    tocJump = { heading, y: window.scrollY };
    updateActiveToc();
  }

  // A lazy image above the destination can move it after navigation.
  // Never pull the reader back once they have scrolled away.
  $content.addEventListener("load", (event) => {
    if (event.target.tagName !== "IMG" || !tocJump || window.scrollY !== tocJump.y) return;
    if (event.target.compareDocumentPosition(tocJump.heading) & Node.DOCUMENT_POSITION_FOLLOWING) {
      jumpToHeading(tocJump.heading);
    }
  }, true);

  function updateActiveToc() {
    scrollSpyRaf = 0;
    if (!tocHeadingEls.length) return;
    if (tocJump && window.scrollY !== tocJump.y) tocJump = null;
    const root = document.documentElement;
    const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) + 1;
    const atEnd = window.scrollY > 0 && window.scrollY + root.clientHeight >= root.scrollHeight - 1;
    let curId = tocJump?.heading.id;
    if (!curId) {
      for (const el of tocHeadingEls) {
        if (!el.getClientRects().length) continue;
        if (!atEnd && curId && el.getBoundingClientRect().top > offset) break;
        curId = el.id;
      }
    }
    if (curId === activeTocId) return;
    activeTocId = curId;
    const links = [$toc, $tocMobile].flatMap((c) => Array.from(c.querySelectorAll("a[data-anchor]")));
    let activeDesktopLink = null;
    for (const a of links) {
      const isAct = a.getAttribute("href") === `#${curId}`;
      a.classList.toggle("active", isAct);
      if (isAct) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
      if (isAct && a.parentElement === $toc) activeDesktopLink = a;
    }
    if (activeDesktopLink && $toc.offsetWidth && !sidebarDrag && !$sidebar.matches(":hover")) {
      const box = $sidebar.getBoundingClientRect();
      const item = activeDesktopLink.getBoundingClientRect();
      const top = box.top + $sidebar.querySelector(".sidebar-title").offsetHeight;
      const margin = Math.min(100, (box.bottom - top) / 5);
      // Leave room for the next few chapters when following the article.
      if (item.top < top + margin || item.bottom > box.bottom - margin) {
        $sidebar.scrollTop += (item.top + item.bottom - top - box.bottom) / 2;
      }
    }
  }

  function initScrollSpy(items) {
    tocHeadingEls = items
      .map((h) => document.getElementById(h.id))
      .filter(Boolean);
    activeTocId = "";
    updateActiveToc();
  }

  function renderToc(headings) {
    tocJump = null;
    const items = headings.filter((h) => h.text !== "快速导航" && h.text !== "快速目录");
    $desktopTocBtn.hidden = $mobileTocBtn.hidden = !items.length;
    if (!items.length) {
      $layout.classList.add("no-sidebar");
      $toc.innerHTML = "";
      $tocMobile.innerHTML = "";
      tocHeadingEls = [];
      activeTocId = "";
      return;
    }
    $layout.classList.remove("no-sidebar");
    const html = items
      .map((h) => `<a href="#${h.id}" class="toc-h${h.level}" data-anchor="1">${escHtml(h.text)}</a>`)
      .join("");
    $toc.innerHTML = html;
    $tocMobile.innerHTML = html;
    initScrollSpy(items);
  }

  function focusSearchHit(idx) {
    if (!searchHits.length) return;
    tocJump = null;
    if (activeHitIdx >= 0 && searchHits[activeHitIdx]) {
      searchHits[activeHitIdx].classList.remove("active-hit");
    }
    activeHitIdx = ((idx % searchHits.length) + searchHits.length) % searchHits.length;
    const el = searchHits[activeHitIdx];
    el.classList.add("active-hit");
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    $matchCount.textContent = `${activeHitIdx + 1} / ${searchHits.length}`;
  }

  function applyReadingSearch(query) {
    const q = query.trim();
    $clearBtn.hidden = !q;
    // Keep the headings tracked by the TOC and the loaded figures in place.
    const parents = new Set(searchHits.map(mark => mark.parentNode));
    for (const mark of searchHits) mark.replaceWith(mark.textContent);
    for (const parent of parents) parent.normalize();
    searchHits = [];
    activeHitIdx = -1;

    if (!q) {
      $matchCount.textContent = "";
      $searchNav.hidden = true;
      return;
    }

    const qLower = q.toLowerCase();
    const walker = document.createTreeWalker($content, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const p = node.parentElement;
        if (!p || p.closest("button, script, style, .code-block-bar, .callout-badge")) return NodeFilter.FILTER_REJECT;
        return node.nodeValue && node.nodeValue.toLowerCase().includes(qLower)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_SKIP;
      },
    });

    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    const qLen = q.length;
    for (const node of textNodes) {
      const val = node.nodeValue;
      const lower = val.toLowerCase();
      let pos = 0;
      let idx = lower.indexOf(qLower, pos);
      if (idx === -1) continue;
      const frag = document.createDocumentFragment();
      while (idx !== -1) {
        if (idx > pos) frag.appendChild(document.createTextNode(val.slice(pos, idx)));
        const mark = document.createElement("mark");
        mark.className = "search-hit";
        mark.textContent = val.slice(idx, idx + qLen);
        frag.appendChild(mark);
        searchHits.push(mark);
        pos = idx + qLen;
        idx = lower.indexOf(qLower, pos);
      }
      if (pos < val.length) frag.appendChild(document.createTextNode(val.slice(pos)));
      node.parentNode.replaceChild(frag, node);
    }

    if (searchHits.length > 0) {
      $searchNav.hidden = false;
      focusSearchHit(0);
    } else {
      $searchNav.hidden = true;
      $matchCount.textContent = "无匹配结果";
    }
  }

  function applyMarkdownFilter(query) {
    const q = query.trim().toLowerCase();
    $clearBtn.hidden = !q;

    const tables = $content.querySelectorAll("table");
    const lists = $content.querySelectorAll("ul");
    let matched = 0;

    if (!q) {
      $content.querySelectorAll(".is-hidden").forEach((el) => el.classList.remove("is-hidden"));
      $matchCount.textContent = "";
      return;
    }

    const terms = q.split(/\s+/).filter(Boolean);
    const matchesText = (txt) => {
      const lower = txt.toLowerCase();
      return terms.every((t) => lower.includes(t));
    };

    const tocHeading = Array.from($content.querySelectorAll("h2")).find(
      (h) => h.textContent === "快速导航" || h.textContent === "快速目录"
    );
    const tocList =
      tocHeading && tocHeading.nextElementSibling && tocHeading.nextElementSibling.tagName === "UL"
        ? tocHeading.nextElementSibling
        : null;

    tables.forEach((tbl) => {
      let visibleRows = 0;
      tbl.querySelectorAll("tbody tr").forEach((tr) => {
        const hit = matchesText(tr.textContent);
        tr.classList.toggle("is-hidden", !hit);
        if (hit) {
          visibleRows++;
          matched++;
        }
      });
      const wrap = tbl.closest(".table-wrap");
      if (wrap) wrap.classList.toggle("is-hidden", visibleRows === 0);
    });

    lists.forEach((ul) => {
      if (ul === tocList || ul.closest("ul") !== ul) return;
      let visibleItems = 0;
      ul.querySelectorAll("li").forEach((li) => {
        const hit = matchesText(li.textContent);
        li.classList.toggle("is-hidden", !hit);
        if (hit) {
          visibleItems++;
          matched++;
        }
      });
      ul.classList.toggle("is-hidden", visibleItems === 0);
    });

    const children = Array.from($content.children);
    for (let idx = 0; idx < children.length; idx++) {
      const el = children[idx];
      if (el === tocHeading || el === tocList) {
        el.classList.add("is-hidden");
        continue;
      }
      if (el.tagName === "H3" || el.tagName === "H4") {
        const headingMatches = matchesText(el.textContent);
        let hasVisibleBlock = false;
        for (let j = idx + 1; j < children.length; j++) {
          const nxt = children[j];
          if (/^H[1-4]$/.test(nxt.tagName) || nxt.tagName === "HR") break;
          if (headingMatches) {
            nxt.classList.remove("is-hidden");
            nxt.querySelectorAll(".is-hidden").forEach((sub) => {
              sub.classList.remove("is-hidden");
              if (sub.tagName === "TR" || sub.tagName === "LI") matched++;
            });
            hasVisibleBlock = true;
          } else if (!nxt.classList.contains("is-hidden") && (nxt.classList.contains("table-wrap") || nxt.tagName === "UL")) {
            hasVisibleBlock = true;
          }
        }
        el.classList.toggle("is-hidden", !hasVisibleBlock);
      }
    }

    for (let idx = 0; idx < children.length; idx++) {
      const el = children[idx];
      if (el.tagName === "H2" && el !== tocHeading) {
        let hasVisible = false;
        for (let j = idx + 1; j < children.length; j++) {
          const nxt = children[j];
          if (nxt.tagName === "H2") break;
          if (!nxt.classList.contains("is-hidden") && nxt.tagName !== "HR" && nxt.tagName !== "BLOCKQUOTE" && nxt.tagName !== "P") {
            hasVisible = true;
            break;
          }
        }
        el.classList.toggle("is-hidden", !hasVisible);
      }
    }

    $matchCount.textContent = matched > 0 ? `匹配 ${matched} 条` : "无匹配结果";
  }

  function renderReposView() {
    if (!catalogData) return;
    renderToc([]);
    $repoControls.hidden = false;

    const repos = catalogData.repositories || [];
    const cats = ["全部"];
    const catCounts = { 全部: repos.length };
    repos.forEach((r) => {
      if (!catCounts[r.category]) {
        cats.push(r.category);
        catCounts[r.category] = 0;
      }
      catCounts[r.category]++;
    });

    $chips.innerHTML = cats
      .map(
        (c) =>
          `<button type="button" class="chip${c === activeCategory ? " active" : ""}" data-cat="${escHtml(c)}">${escHtml(c)} ${catCounts[c]}</button>`
      )
      .join("");

    const q = $input.value.trim().toLowerCase();
    $clearBtn.hidden = !q;
    const terms = q.split(/\s+/).filter(Boolean);
    const sortBy = $sortSelect.value;

    const filtered = repos.filter((r) => {
      if (activeCategory !== "全部" && r.category !== activeCategory) return false;
      if (!terms.length) return true;
      const hay = `${r.full_name} ${r.category} ${(r.tags || []).join(" ")} ${r.summary}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });

    filtered.sort((a, b) => {
      if (sortBy === "updated") {
        return (b.last_pushed || "").localeCompare(a.last_pushed || "") || (b.stars || 0) - (a.stars || 0);
      }
      return (b.stars || 0) - (a.stars || 0) || (b.last_pushed || "").localeCompare(a.last_pushed || "");
    });

    $matchCount.textContent = `${filtered.length} / ${repos.length}`;

    if (!filtered.length) {
      $content.innerHTML = '<p class="empty-state">没有找到匹配的仓库，请尝试更换关键词或切换分类。</p>';
      return;
    }

    const rowsHtml = filtered
      .map((r) => {
        const sitePart = r.site_url
          ? ` · <a href="${escHtml(r.site_url)}" target="_blank" rel="noopener">在线站</a>`
          : "";
        const tagsHtml = (r.tags || []).map((t) => `<span class="tag">${escHtml(t)}</span>`).join("");
        const updated = (r.last_pushed || "").slice(0, 7) || "—";
        return `<tr>
          <td data-label="仓库"><strong><a href="${escHtml(r.url)}" target="_blank" rel="noopener">${escHtml(r.full_name)}</a></strong>${sitePart}</td>
          <td class="center-col" data-label="分类" data-meta="1">${escHtml(r.category)}</td>
          <td class="num-col" data-label="Star" data-meta="1">${r.stars}</td>
          <td class="center-col" data-label="更新" data-meta="1">${escHtml(updated)}</td>
          <td data-label="标签" data-tags="1">${tagsHtml}</td>
          <td data-label="说明" data-desc="1">${escHtml(r.summary)}</td>
        </tr>`;
      })
      .join("");

    $content.innerHTML = `
      <h1>全部收录仓库</h1>
      <p>共收录 ${repos.length} 个已核验的杭电公开仓库（核验日期：<code>${escHtml(catalogData.verified_at || "")}</code>）。</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>仓库</th>
              <th class="center-col">分类</th>
              <th class="num-col">Star</th>
              <th class="center-col">更新</th>
              <th>标签</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
  }

  async function loadTab(tabKey) {
    if (!TABS[tabKey]) tabKey = "exams";
    clearTimeout(searchTimer);
    tocJump = null;
    currentTab = tabKey;
    closeDrawer();
    closeLightbox();
    searchHits = [];
    activeHitIdx = -1;

    const spec = TABS[tabKey];
    const activeNav = spec.navTab || tabKey;
    $navLinks.forEach((a) => {
      a.classList.toggle("active", a.dataset.tab === activeNav);
    });

    $reviewSwitcher.hidden = !spec.showSwitcher;
    if (spec.showSwitcher) {
      $reviewSwitcher.querySelectorAll("a[data-route]").forEach((a) => {
        a.classList.toggle("active", a.dataset.route === tabKey);
      });
    }

    $content.classList.toggle("reading-mode", Boolean(spec.reading));
    document.title = `${spec.title} - HDU 资料传送门`;
    $input.value = "";
    $input.placeholder = spec.reading
      ? "页内搜索关键词（回车跳转下一处），如：银行家、DFD、LR(0)"
      : "筛选课程或关键词，如：操作系统、计组、高数、2024";
    $matchCount.textContent = "";
    $searchNav.hidden = true;
    $clearBtn.hidden = true;

    if (spec.type === "json") {
      $content.innerHTML = '<p class="loading">正在加载...</p>';
      try {
        if (!catalogData) {
          const resp = await fetch(spec.path);
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          catalogData = await resp.json();
        }
        renderReposView();
      } catch (err) {
        $content.innerHTML = `<p class="empty-state">加载失败：${escHtml(String(err))}</p>`;
      }
      return;
    }

    $repoControls.hidden = true;
    $content.innerHTML = '<p class="loading">正在加载...</p>';
    try {
      if (!cache[tabKey]) {
        const resp = await fetch(spec.path);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const md = await resp.text();
        cache[tabKey] = renderMarkdown(md, spec.baseDir || "", Boolean(spec.reading));
      }
      const { html, headings } = cache[tabKey];
      $content.innerHTML = html;
      renderToc(headings);
      const inPageTocH2 = Array.from($content.querySelectorAll("h2")).find(
        (h) => h.textContent === "快速导航" || h.textContent === "快速目录"
      );
      if (inPageTocH2) {
        inPageTocH2.classList.add("desktop-hide-toc");
        let nxt = inPageTocH2.nextElementSibling;
        while (nxt && nxt.tagName !== "H2") {
          nxt.classList.add("desktop-hide-toc");
          if (nxt.tagName === "HR") break;
          nxt = nxt.nextElementSibling;
        }
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    } catch (err) {
      $content.innerHTML = `<p class="empty-state">加载失败：${escHtml(String(err))}</p>`;
    }
  }

  let searchTimer = null;
  $input.addEventListener("input", () => {
    const spec = TABS[currentTab] || {};
    if (currentTab === "repos") {
      renderReposView();
    } else if (spec.reading) {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => applyReadingSearch($input.value), 160);
    } else {
      applyMarkdownFilter($input.value);
      const headings = cache[currentTab]?.headings || [];
      renderToc(headings.filter(h => document.getElementById(h.id)?.getClientRects().length));
    }
  });

  $input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && (TABS[currentTab] || {}).reading && searchHits.length > 0) {
      e.preventDefault();
      focusSearchHit(e.shiftKey ? activeHitIdx - 1 : activeHitIdx + 1);
    }
  });

  $searchPrev.addEventListener("click", () => focusSearchHit(activeHitIdx - 1));
  $searchNext.addEventListener("click", () => focusSearchHit(activeHitIdx + 1));

  $clearBtn.addEventListener("click", () => {
    clearTimeout(searchTimer);
    $input.value = "";
    const spec = TABS[currentTab] || {};
    if (spec.reading) {
      applyReadingSearch("");
    } else {
      $input.dispatchEvent(new Event("input"));
    }
    $input.focus();
  });

  $chips.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderReposView();
  });

  $sortSelect.addEventListener("change", () => {
    if (currentTab === "repos") renderReposView();
  });

  function fallbackCopyText(text) {
    return new Promise((resolve, reject) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.left = "-9999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      const sel = document.getSelection();
      const prevRange = sel && sel.rangeCount > 0 ? sel.getRangeAt(0) : null;
      try {
        ta.focus({ preventScroll: true });
      } catch (_) {
        ta.focus();
      }
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (_) {
        ok = false;
      }
      document.body.removeChild(ta);
      if (prevRange && sel) {
        sel.removeAllRanges();
        sel.addRange(prevRange);
      }
      if (ok) resolve();
      else reject(new Error("Copy failed"));
    });
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopyText(text));
    }
    return fallbackCopyText(text);
  }

  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest(".copy-btn");
    if (copyBtn) {
      const block = copyBtn.closest(".code-block");
      const codeEl = block ? block.querySelector("pre code") : copyBtn.nextElementSibling;
      const code = codeEl ? codeEl.textContent : "";
      copyTextToClipboard(code).then(() => {
        clearTimeout(copyBtn._copyTimer);
        copyBtn.textContent = "已复制";
        copyBtn.classList.add("is-copied");
        copyBtn._copyTimer = setTimeout(() => {
          copyBtn.textContent = "复制";
          copyBtn.classList.remove("is-copied");
        }, 1500);
      }).catch(() => {
        clearTimeout(copyBtn._copyTimer);
        copyBtn.textContent = "复制失败";
        copyBtn._copyTimer = setTimeout(() => {
          copyBtn.textContent = "复制";
        }, 1500);
      });
      return;
    }

    const figImg = e.target.closest(".md-figure img");
    if (figImg) {
      openLightbox(figImg.src, figImg.alt);
      return;
    }

    const link = e.target.closest("a");
    if (!link) return;

    if (link.dataset.route && TABS[link.dataset.route]) {
      e.preventDefault();
      if (location.hash === `#${link.dataset.route}`) {
        loadTab(link.dataset.route);
      } else {
        location.hash = `#${link.dataset.route}`;
      }
      return;
    }

    if (link.dataset.anchor === "1") {
      const targetId = link.getAttribute("href").slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        clearTimeout(searchTimer);
        closeDrawer();
        if (tocHeadingEls.includes(targetEl)) jumpToHeading(targetEl);
        else targetEl.scrollIntoView({ behavior: "instant" });
      }
    }
  });

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollSpyRaf && tocHeadingEls.length) {
        scrollSpyRaf = window.requestAnimationFrame(updateActiveToc);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", () => {
    tocJump = null;
    updateActiveToc();
  });

  window.addEventListener("hashchange", () => {
    const h = location.hash.replace(/^#/, "");
    if (TABS[h]) {
      loadTab(h);
    }
  });

  const initHash = location.hash.replace(/^#/, "");
  loadTab(TABS[initHash] ? initHash : "exams");
})();
