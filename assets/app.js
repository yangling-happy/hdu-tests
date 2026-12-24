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

  const META_HEADERS = new Set(["Star", "更新", "年份", "最新年份", "答案", "分类"]);
  const TAG_HEADERS = new Set(["标签"]);
  const DESC_HEADERS = new Set(["说明", "重点科目"]);

  const cache = {};
  let currentTab = "exams";
  let catalogData = null;
  let activeCategory = "全部";

  const $navLinks = document.querySelectorAll(".nav a[data-tab]");
  const $layout = document.querySelector(".layout");
  const $toc = document.getElementById("toc");
  const $tocMobile = document.getElementById("toc-mobile");
  const $mobileTocBtn = document.getElementById("mobile-toc-btn");
  const $drawer = document.getElementById("mobile-drawer");
  const $backdrop = document.getElementById("drawer-backdrop");
  const $drawerClose = document.getElementById("drawer-close");
  const $content = document.getElementById("content");
  const $input = document.getElementById("filter-input");
  const $matchCount = document.getElementById("match-count");
  const $clearBtn = document.getElementById("clear-filter");
  const $repoControls = document.getElementById("repo-controls");
  const $chips = document.getElementById("category-chips");
  const $sortSelect = document.getElementById("sort-select");
  const $themeBtn = document.getElementById("theme-toggle");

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

  $mobileTocBtn.addEventListener("click", openDrawer);
  $drawerClose.addEventListener("click", closeDrawer);
  $backdrop.addEventListener("click", closeDrawer);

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
    const codes = [];
    let s = raw.replace(/`([^`]+)`/g, (_, code) => {
      codes.push(`<code>${escHtml(code)}</code>`);
      return `\x00CODE${codes.length - 1}\x00`;
    });

    s = escHtml(s);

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
      const ghUrl = `https://github.com/yangling-happy/hdu-tests/blob/main/${cleanHref.replace(/^\.\.\//, "")}`;
      return `<a href="${ghUrl}" target="_blank" rel="noopener">${label}</a>`;
    });

    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\x00CODE(\d+)\x00/g, (_, idx) => codes[Number(idx)]);
    return s;
  }

  function splitTableRow(line) {
    const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
    return trimmed.split("|").map((c) => c.trim());
  }

  function cellAttrs(headerText, alignCls) {
    const attrs = [];
    if (alignCls) attrs.push(`class="${alignCls}"`);
    attrs.push(`data-label="${escHtml(headerText)}"`);
    if (META_HEADERS.has(headerText)) attrs.push('data-meta="1"');
    else if (TAG_HEADERS.has(headerText)) attrs.push('data-tags="1"');
    else if (DESC_HEADERS.has(headerText)) attrs.push('data-desc="1"');
    return " " + attrs.join(" ");
  }

  function renderMarkdown(md) {
    const lines = md.replace(/\r\n/g, "\n").split("\n");
    const html = [];
    const headings = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (!line.trim()) {
        i++;
        continue;
      }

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

      if (/^---+$/.test(line.trim())) {
        html.push("<hr>");
        i++;
        continue;
      }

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

      if (line.startsWith(">")) {
        const qbuf = [];
        while (i < lines.length && lines[i].startsWith(">")) {
          qbuf.push(lines[i].replace(/^>\s?/, ""));
          i++;
        }
        html.push(`<blockquote><p>${qbuf.map(renderInline).join("<br>")}</p></blockquote>`);
        continue;
      }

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
          headers.forEach((h, idx) => {
            t += `<td${cellAttrs(h, aligns[idx])}>${renderInline(row[idx] || "")}</td>`;
          });
          t += "</tr>";
        });
        t += "</tbody></table></div>";
        html.push(t);
        continue;
      }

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
    const items = headings.filter((h) => h.text !== "快速导航" && h.text !== "快速目录");
    if (!items.length) {
      $layout.classList.add("no-sidebar");
      $toc.innerHTML = "";
      $tocMobile.innerHTML = "";
      $mobileTocBtn.hidden = true;
      return;
    }
    $layout.classList.remove("no-sidebar");
    $mobileTocBtn.hidden = false;
    const html = items
      .map((h) => `<a href="#${h.id}" class="toc-h${h.level}" data-anchor="1">${escHtml(h.text)}</a>`)
      .join("");
    $toc.innerHTML = html;
    $tocMobile.innerHTML = html;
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
    $layout.classList.add("no-sidebar");
    $toc.innerHTML = "";
    $tocMobile.innerHTML = "";
    $mobileTocBtn.hidden = true;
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
    currentTab = tabKey;
    closeDrawer();

    $navLinks.forEach((a) => {
      a.classList.toggle("active", a.dataset.tab === tabKey);
    });

    const spec = TABS[tabKey];
    document.title = `${spec.title} - HDU 资料传送门`;
    $input.value = "";
    $matchCount.textContent = "";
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
        cache[tabKey] = renderMarkdown(md);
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
      window.scrollTo({ top: 0 });
    } catch (err) {
      $content.innerHTML = `<p class="empty-state">加载失败：${escHtml(String(err))}</p>`;
    }
  }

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
        closeDrawer();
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

  const initHash = location.hash.replace(/^#/, "");
  loadTab(TABS[initHash] ? initHash : "exams");
})();
