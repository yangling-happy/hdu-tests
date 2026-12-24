(() => {
  const TABS = {
    exams: { type: "md", path: "docs/exams.md", title: "期末试卷" },
    cs: { type: "md", path: "docs/cs.md", title: "计算机学院" },
    courses: { type: "md", path: "docs/courses.md", title: "按课程反查" },
    repos: { type: "json", path: "data/catalog.json", title: "全部仓库" },
    readme: { type: "md", path: "README.md", title: "总览" },
  };

  const MD_ROUTE_MAP = {
    "readme.md": "readme",
    "../readme.md": "readme",
    "docs/exams.md": "exams",
    "exams.md": "exams",
    "docs/cs.md": "cs",
    "cs.md": "cs",
    "docs/courses.md": "courses",
    "courses.md": "courses",
  };

  const cache = {};
  let currentTab = "exams";
  let catalogData = null;
  let activeCategory = "全部";

  const $nav = document.getElementById("main-nav");
  const $layout = document.querySelector(".layout");
  const $toc = document.getElementById("toc");
  const $content = document.getElementById("content");
  const $input = document.getElementById("filter-input");
  const $matchCount = document.getElementById("match-count");
  const $clearBtn = document.getElementById("clear-filter");
  const $repoControls = document.getElementById("repo-controls");
  const $chips = document.getElementById("category-chips");
  const $sortSelect = document.getElementById("sort-select");
  const $themeBtn = document.getElementById("theme-toggle");

  // Theme handling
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

  function escHtml(s) {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function slugify(title) {
    let out = "";
    for (const ch of title.trim().toLowerCase()) {
      if (/[a-z0-9 _\-\u4e00-\u9fff]/.test(ch)) out += ch;
    }
    return out.replace(/ /g, "-");
  }

  function renderInline(raw) {
    // Protect inline code spans first
    const codes = [];
    let s = raw.replace(/`([^`]+)`/g, (_, code) => {
      codes.push(`<code>${escHtml(code)}</code>`);
      return `\x00CODE${codes.length - 1}\x00`;
    });

    s = escHtml(s);

    // Links: [label](url)
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
      const cleanHref = href.trim();
      const lower = cleanHref.toLowerCase();
      if (MD_ROUTE_MAP[lower]) {
        return `<a href="#${MD_ROUTE_MAP[lower]}" data-route="${MD_ROUTE_MAP[lower]}">${label}</a>`;
      }
      if (cleanHref.startsWith("#")) {
        return `<a href="${cleanHref}" data-anchor="1">${label}</a>`;
      }
      if (/^https?:\/\//i.test(cleanHref)) {
        return `<a href="${cleanHref}" target="_blank" rel="noopener">${label}</a>`;
      }
      // Relative repo file link (catalog.json, verify_links.py, CONTRIBUTING.md)
      const ghUrl = `https://github.com/yangling-happy/hdu-tests/blob/main/${cleanHref.replace(/^\.\.\//, "")}`;
      return `<a href="${ghUrl}" target="_blank" rel="noopener">${label}</a>`;
    });

    // Bold
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

    // Restore code spans
    s = s.replace(/\x00CODE(\d+)\x00/g, (_, idx) => codes[Number(idx)]);
    return s;
  }

  function splitTableRow(line) {
    const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
    return trimmed.split("|").map((c) => c.trim());
  }

  function renderMarkdown(md) {
    const lines = md.replace(/\r\n/g, "\n").split("\n");
    const html = [];
    const headings = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Blank line
      if (!line.trim()) {
        i++;
        continue;
      }

      // Fenced code block
      if (line.trim().startsWith("```")) {
        const buf = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          buf.push(lines[i]);
          i++;
        }
        i++;
        html.push(
          `<pre><button type="button" class="copy-btn">复制</button><code>${escHtml(buf.join("\n"))}</code></pre>`
        );
        continue;
      }

      // Horizontal rule
      if (/^---+$/.test(line.trim())) {
        html.push("<hr>");
        i++;
        continue;
      }

      // Heading
      const hm = line.match(/^(#{1,4})\s+(.+)$/);
      if (hm) {
        const level = hm[1].length;
        const text = hm[2].trim();
        const id = slugify(text);
        if (level === 2 || level === 3) {
          headings.push({ level, text, id });
        }
        html.push(`<h${level} id="${id}">${renderInline(text)}</h${level}>`);
        i++;
        continue;
      }

      // Blockquote
      if (line.startsWith(">")) {
        const qbuf = [];
        while (i < lines.length && lines[i].startsWith(">")) {
          qbuf.push(lines[i].replace(/^>\s?/, ""));
          i++;
        }
        html.push(`<blockquote><p>${qbuf.map(renderInline).join("<br>")}</p></blockquote>`);
        continue;
      }

      // GFM Table
      if (
        line.trim().startsWith("|") &&
        i + 1 < lines.length &&
        /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())
      ) {
        const headers = splitTableRow(line);
        const aligns = splitTableRow(lines[i + 1]).map((cell) => {
          if (cell.startsWith(":") && cell.endsWith(":")) return "center-col";
          if (cell.endsWith(":")) return "num-col";
          return "";
        });
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          rows.push(splitTableRow(lines[i]));
          i++;
        }
        let t = '<div class="table-wrap"><table><thead><tr>';
        headers.forEach((h, idx) => {
          const cls = aligns[idx] ? ` class="${aligns[idx]}"` : "";
          t += `<th${cls}>${renderInline(h)}</th>`;
        });
        t += "</tr></thead><tbody>";
        rows.forEach((row) => {
          t += "<tr>";
          headers.forEach((_, idx) => {
            const cls = aligns[idx] ? ` class="${aligns[idx]}"` : "";
            t += `<td${cls}>${renderInline(row[idx] || "")}</td>`;
          });
          t += "</tr>";
        });
        t += "</tbody></table></div>";
        html.push(t);
        continue;
      }

      // Unordered list (supports 1 level of nesting)
      if (/^\s*-\s+/.test(line)) {
        let u = "<ul>";
        let inSub = false;
        while (i < lines.length && /^\s*-\s+/.test(lines[i])) {
          const isSub = /^\s{2,}-\s+/.test(lines[i]);
          const itemText = lines[i].replace(/^\s*-\s+/, "");
          if (isSub && !inSub) {
            u += "<ul>";
            inSub = true;
          } else if (!isSub && inSub) {
            u += "</ul>";
            inSub = false;
          }
          u += `<li>${renderInline(itemText)}</li>`;
          i++;
        }
        if (inSub) u += "</ul>";
        u += "</ul>";
        html.push(u);
        continue;
      }

      // Ordered list
      if (/^\d+\.\s+/.test(line)) {
        let o = "<ol>";
        while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
          o += `<li>${renderInline(lines[i].replace(/^\d+\.\s+/, ""))}</li>`;
          i++;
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
        !lines[i].startsWith("#") &&
        !lines[i].startsWith(">") &&
        !lines[i].trim().startsWith("|") &&
        !/^\s*-\s+/.test(lines[i]) &&
        !/^---+$/.test(lines[i].trim())
      ) {
        pbuf.push(lines[i].trim());
        i++;
      }
      html.push(`<p>${pbuf.map(renderInline).join("<br>")}</p>`);
    }

    return { html: html.join("\n"), headings };
  }

  function renderToc(headings) {
    // Skip redundant "快速导航" heading in sidebar
    const items = headings.filter((h) => h.text !== "快速导航" && h.text !== "快速目录");
    if (!items.length) {
      $layout.classList.add("no-sidebar");
      $toc.innerHTML = "";
      return;
    }
    $layout.classList.remove("no-sidebar");
    $toc.innerHTML = items
      .map((h) => `<a href="#${h.id}" class="toc-h${h.level}" data-anchor="1">${escHtml(h.text)}</a>`)
      .join("");
  }

  function applyMarkdownFilter(query) {
    const q = query.trim().toLowerCase();
    $clearBtn.hidden = !q;

    // Collect filterable rows (table tr in tbody) and list items (excluding top nav TOC list right after 快速导航/快速目录)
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

    // Hide the in-page TOC section when filtering
    const tocHeading = Array.from($content.querySelectorAll("h2")).find(
      (h) => h.textContent === "快速导航" || h.textContent === "快速目录"
    );
    const tocList = tocHeading && tocHeading.nextElementSibling && tocHeading.nextElementSibling.tagName === "UL"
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
      // Keep top-level quick links right under h1 visible
      if (ul.previousElementSibling && ul.previousElementSibling.tagName === "P" && !ul.closest("h2")) {
        // Still allow filtering course lists
      }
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

    // Hide h3/h4 headings whose immediate content blocks are all hidden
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

    // Hide h2 sections that have no visible blocks under them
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
    $layout.classList.add("no-sidebar");
    $toc.innerHTML = "";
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
          `<button type="button" class="chip${c === activeCategory ? " active" : ""}" data-cat="${escHtml(c)}">${escHtml(c)} (${catCounts[c]})</button>`
      )
      .join("");

    const q = $input.value.trim().toLowerCase();
    $clearBtn.hidden = !q;
    const terms = q.split(/\s+/).filter(Boolean);
    const sortBy = $sortSelect.value;

    let filtered = repos.filter((r) => {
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
          <td><strong><a href="${escHtml(r.url)}" target="_blank" rel="noopener">${escHtml(r.full_name)}</a></strong>${sitePart}</td>
          <td class="center-col">${escHtml(r.category)}</td>
          <td class="num-col">${r.stars}</td>
          <td class="center-col">${escHtml(updated)}</td>
          <td>${tagsHtml}</td>
          <td>${escHtml(r.summary)}</td>
        </tr>`;
      })
      .join("");

    $content.innerHTML = `
      <h1>全部收录仓库检索</h1>
      <p>共收录 ${repos.length} 个已核验的杭电公开仓库（核验日期：<code>${escHtml(catalogData.verified_at || "")}</code>），支持按分类、关键词、Star 与更新时间筛选。</p>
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
    currentTab = tabKey;

    $nav.querySelectorAll("a").forEach((a) => {
      a.classList.toggle("active", a.dataset.tab === tabKey);
    });

    const spec = TABS[tabKey];
    document.title = `${spec.title} - HDU 资料传送门`;
    $input.value = "";
    $matchCount.textContent = "";
    $clearBtn.hidden = true;

    if (spec.type === "json") {
      $content.innerHTML = '<p class="loading">正在加载仓库索引...</p>';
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
    $content.innerHTML = '<p class="loading">正在加载文档...</p>';
    try {
      if (!cache[tabKey]) {
        const resp = await fetch(spec.path);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const md = await resp.text();
        cache[tabKey] = renderMarkdown(md);
      }
      const { html, headings } = cache[tabKey];
      $content.innerHTML = html;
      renderToc(headings);
      // Mark redundant in-page TOC block so desktop uses the sticky sidebar instead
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
      window.scrollTo({ top: 0 });
    } catch (err) {
      $content.innerHTML = `<p class="empty-state">加载失败：${escHtml(String(err))}</p>`;
    }
  }

  // Filter & repo controls events
  $input.addEventListener("input", () => {
    if (currentTab === "repos") {
      renderReposView();
    } else {
      applyMarkdownFilter($input.value);
    }
  });

  $clearBtn.addEventListener("click", () => {
    $input.value = "";
    $input.dispatchEvent(new Event("input"));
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

  // Intercept in-app routes, anchor scrolls, and copy buttons
  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest(".copy-btn");
    if (copyBtn) {
      const code = copyBtn.nextElementSibling ? copyBtn.nextElementSibling.textContent : "";
      navigator.clipboard.writeText(code).then(() => {
        copyBtn.textContent = "已复制";
        setTimeout(() => { copyBtn.textContent = "复制"; }, 1500);
      });
      return;
    }

    const link = e.target.closest("a");
    if (!link) return;

    if (link.dataset.route && TABS[link.dataset.route]) {
      e.preventDefault();
      location.hash = `#${link.dataset.route}`;
      return;
    }

    if (link.dataset.anchor === "1") {
      const targetId = link.getAttribute("href").slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  });

  window.addEventListener("hashchange", () => {
    const h = location.hash.replace(/^#/, "");
    if (TABS[h]) {
      loadTab(h);
    }
  });

  // Initial route
  const initHash = location.hash.replace(/^#/, "");
  loadTab(TABS[initHash] ? initHash : "exams");
})();
