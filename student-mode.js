/*
 * ATA Aula - modo estudiante para ATA completo.
 * Copyright (c) 2026 Jaime Jaramillo Arias. Todos los derechos reservados.
 */

(function () {
  window.ATA_STUDENT_MODE = true;

  const nativeFetch = window.fetch.bind(window);

  function jsonResponse(data, init = {}) {
    return new Response(JSON.stringify(data), {
      status: init.status || 200,
      headers: {
        "Content-Type": "application/json",
        ...(init.headers || {})
      }
    });
  }

  function normalizeUrl(input) {
    const raw = typeof input === "string" ? input : input?.url || "";
    return new URL(raw, window.location.href);
  }

  window.fetch = async function studentFetch(input, init) {
    const url = normalizeUrl(input);
    const path = url.pathname;

    if (path === "/api/standards") {
      const res = await nativeFetch("./data/standards-index.json", init);
      if (!res.ok) return res;
      const standards = await res.json();
      return jsonResponse({ standards });
    }

    if (path.startsWith("/api/standards/")) {
      const filename = decodeURIComponent(path.replace("/api/standards/", ""));
      return nativeFetch(`./data/standards/${encodeURIComponent(filename)}`, init);
    }

    if (path === "/api/songs") {
      return jsonResponse({ songs: [] });
    }

    if (path === "/api/admin/themes") {
      return jsonResponse({ themes: [] });
    }

    if (path === "/api/admin/engine-examples") {
      return jsonResponse({ examples: [] });
    }

    if (path === "/api/admin/default-settings") {
      return jsonResponse({ settings: null }, { status: 404 });
    }

    if (path.startsWith("/api/curated-standards")) {
      return jsonResponse({ error: "ATA Aula no usa standards curados." }, { status: 404 });
    }

    if (path.startsWith("/api/")) {
      return jsonResponse({ error: "Esta accion no esta disponible en ATA Aula." }, { status: 403 });
    }

    return nativeFetch(input, init);
  };

  const style = document.createElement("style");
  style.textContent = `
    body.studentMode .appMenu:has(#adminSaveEngineExampleBtn),
    body.studentMode .appMenu:has(#randomReharmBtn) .appMenuSeparator,
    body.studentMode .curatedLibrarySection,
    body.studentMode #libraryDialog .librarySection:first-child,
    body.studentMode #libraryDialog .librarySection:has(#libraryList),
    body.studentMode #saveBtn,
    body.studentMode #duplicateSongBtn,
    body.studentMode #downloadJsonBtn,
    body.studentMode #fileInput,
    body.studentMode .fileBtn:has(#fileInput),
    body.studentMode #importTextBtn,
    body.studentMode #normalizeLibraryNamesBtn,
    body.studentMode #autoAnalyzeBtn,
    body.studentMode #randomReharmBtn,
    body.studentMode #exportPngBtn,
    body.studentMode #exportSvgBtn,
    body.studentMode #adminPanel {
      display: none !important;
    }

    body.studentMode #status::before {
      content: "ATA Aula · ";
      color: #d9781f;
      font-weight: 800;
    }

    body.studentMode #libraryDialog .libraryDialogBody {
      grid-template-columns: minmax(360px, 1fr);
    }

    body.studentMode #standardsList.libraryList {
      max-height: min(70vh, 720px);
    }
  `;
  document.head.appendChild(style);
})();
