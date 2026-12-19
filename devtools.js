/* OezyLabs Developer Tools: API Code Generator + JSON Explorer.
 * Loaded after app.js so it can reuse the app's existing helpers and state.
 */
(function () {
  'use strict';

  const style = document.createElement('style');
  style.textContent = `
    .devtools-actions{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
    .devtools-note{font-size:12px;color:#444;margin:6px 0}
    .cg-toolbar,.je-toolbar{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:6px 0}
    .cg-toolbar select{width:auto;min-width:150px}
    .cg-code{max-height:48vh;min-height:220px;white-space:pre;overflow:auto;word-break:normal;tab-size:2}
    .cg-warning{background:#fff8d8;border:1px solid #9b842d;padding:7px;margin:7px 0}
    .je-layout{display:flex;flex-direction:column;gap:7px}
    .je-tree{background:#fff;border:2px solid;border-color:#808080 #fff #fff #808080;box-shadow:inset 1px 1px #000;padding:7px;max-height:58vh;min-height:180px;overflow:auto;font:12px Consolas,'Courier New',monospace}
    .je-node{margin-left:13px;min-width:0}
    .je-node[hidden]{display:none}
    .je-row{display:flex;align-items:flex-start;gap:4px;flex-wrap:wrap;min-height:22px;padding:2px 0}
    .je-toggle{min-width:22px;min-height:20px;padding:0 4px;line-height:16px}
    .je-label{font-weight:bold;color:#000080;overflow-wrap:anywhere}
    .je-value{overflow-wrap:anywhere;white-space:pre-wrap}
    .je-type-string{color:#08752b}.je-type-number{color:#a04400}.je-type-boolean{color:#800080}.je-type-null{color:#777}
    .je-tools{display:inline-flex;gap:3px;margin-left:4px}
    .je-tools button{font-size:10px;min-height:19px;padding:0 4px}
    .je-children{border-left:1px dotted #aaa;margin-left:9px;padding-left:3px}
    .je-children.je-collapsed{display:none}
    .je-summary{color:#666}
    .je-raw{width:100%;min-height:240px;max-height:58vh;background:#fff;color:#111;font:12px Consolas,'Courier New',monospace;white-space:pre;overflow:auto}
    .je-status{font-size:12px;color:#555}
    @media(max-width:1023px){
      .cg-code{max-height:45vh;min-height:180px;font-size:11px}
      .je-tree{max-height:54vh}
      .je-tools button{min-height:25px}
    }
  `;
  document.head.append(style);

  const isSecretName = name => /(?:api.?key|(?:^|[_-])key(?:$|[_-])|access.?token|refresh.?token|token|secret|authorization|authkey|client.?secret)/i.test(String(name));
  const toEnvName = () => 'API_KEY';
  const quoteShell = value => "'" + String(value).replace(/'/g, "'\\''") + "'";
  const prettyJson = value => JSON.stringify(value, null, 2);

  function getCurrentValues() {
    const values = {};
    document.querySelectorAll('[data-q]').forEach(input => {
      values[input.dataset.q] = input.value.trim();
    });
    return values;
  }

  function buildRequestSpec(endpoint) {
    if (!endpoint) throw new Error('Pilih endpoint terlebih dahulu.');
    const values = getCurrentValues();
    const pathInput = document.querySelector('#pe');
    const pathTemplate = (pathInput && pathInput.value.trim()) || endpoint.path || '';
    const path = pathTemplate.replace(/\{(\w+)\}/g, (_, key) => encodeURIComponent(values[key] || ''));
    const methodChoice = (document.querySelector('#mt') || {}).value || endpoint.m || 'GET';
    let requestUrl;

    if (endpoint.p === 'free') {
      requestUrl = values.url || '';
    } else {
      const provider = P[endpoint.p];
      if (!provider || !provider.base) throw new Error('Base URL provider tidak ditemukan.');
      requestUrl = provider.base + (path.startsWith('/') ? path : '/' + path);
    }

    let url;
    try { url = new URL(requestUrl); }
    catch (_) { throw new Error('URL belum valid. Lengkapi URL atau path terlebih dahulu.'); }

    if (endpoint.p !== 'free') {
      const queryKeys = Array.isArray(endpoint.queryKeys) ? endpoint.queryKeys : endpoint.q;
      endpoint.q.forEach(key => {
        if (key !== '__q' && queryKeys.includes(key) && values[key] && !pathTemplate.includes('{' + key + '}')) {
          url.searchParams.set(key, values[key]);
        }
      });
    }

    document.querySelectorAll('#pb .row').forEach(row => {
      const key = row.querySelector('.pn')?.value.trim();
      const value = row.querySelector('.pv')?.value.trim();
      if (key && value) url.searchParams.set(key, value);
    });

    const providerId = endpoint.p === 'free'
      ? Object.keys(P).find(key => P[key].base && url.href.startsWith(P[key].base))
      : endpoint.p;
    const authMode = providerId && endpoint.k !== 0 ? mode(providerId) : 'none';
    const methodName = methodChoice.split(/\s+/)[0].toUpperCase();
    const bodyType = /JSON$/i.test(methodChoice) ? 'json' : /form$/i.test(methodChoice) ? 'form' : 'none';
    const hasBody = bodyType !== 'none';
    const querySecrets = [];
    const secretBodyFields = [];
    let body = null;
    const hadUrlCredentials = !!(url.username || url.password);
    if (hadUrlCredentials) { url.username = ''; url.password = ''; }

    // For GET requests, secret-like query parameters must be replaced by a
    // placeholder. For POST requests, the app moves non-apikey query fields
    // into the body, so keep their location and redact the value there instead.
    if (hasBody) {
      body = {};
      if (Array.isArray(endpoint.bodyKeys)) {
        endpoint.bodyKeys.forEach(key => { if (values[key] !== undefined && values[key] !== '') body[key] = values[key]; });
      } else [...url.searchParams.entries()].forEach(([key, value]) => {
        if (key.toLowerCase() === 'apikey') {
          querySecrets.push({ name: key, env: toEnvName() });
          url.searchParams.delete(key);
          return;
        }
        if (isSecretName(key)) {
          secretBodyFields.push(key);
          body[key] = 'YOUR_API_KEY';
        } else {
          body[key] = value;
        }
        url.searchParams.delete(key);
      });
    } else {
      [...url.searchParams.entries()].forEach(([key]) => {
        if (isSecretName(key)) {
          querySecrets.push({ name: key, env: toEnvName() });
          url.searchParams.delete(key);
        }
      });
    }

    if (authMode === 'query' && !querySecrets.some(item => item.name.toLowerCase() === 'apikey')) {
      querySecrets.push({ name: 'apikey', env: toEnvName() });
    }

    const headers = [];
    if (authMode === 'bearer') headers.push({ name: 'Authorization', value: 'Bearer', env: 'API_KEY' });
    if (authMode === 'xkey') headers.push({ name: 'x-api-key', value: '', env: 'API_KEY' });
    if (bodyType === 'json') headers.push({ name: 'Content-Type', value: 'application/json', fixed: true });

    const fileSelected = [...document.querySelectorAll('[data-f]')].some(input => input.files && input.files.length);
    return {
      method: methodName,
      bodyType,
      url: url.href,
      querySecrets,
      headers,
      body,
      usesKey: querySecrets.length > 0 || headers.some(header => !header.fixed),
      secretBodyFields,
      hadUrlCredentials,
      fileSelected,
      endpointName: endpoint.n || 'API request'
    };
  }

  function buildSnippets(spec) {
    const urlJson = JSON.stringify(spec.url);
    const apiKeyDecl = spec.usesKey ? 'const API_KEY = "YOUR_API_KEY"; // Simpan key asli di environment variable.\n' : '';
    const jsQuery = spec.querySecrets.map(item => `url.searchParams.set(${JSON.stringify(item.name)}, API_KEY);`).join('\n');
    const jsHeaders = spec.headers.map(item => {
      if (item.fixed) return `  ${JSON.stringify(item.name)}: ${JSON.stringify(item.value)},`;
      return `  ${JSON.stringify(item.name)}: ${item.value ? '`' + item.value + ' ${API_KEY}`' : 'API_KEY'},`;
    }).join('\n');
    const jsBody = spec.bodyType === 'json'
      ? `  body: JSON.stringify(${prettyJson(spec.body || {})}),`
      : spec.bodyType === 'form'
        ? `  body: new URLSearchParams(${prettyJson(spec.body || {})}),`
        : '';
    const js = `${apiKeyDecl}const url = new URL(${urlJson});\n${jsQuery ? jsQuery + '\n' : ''}const headers = {\n${jsHeaders}\n};\n\nconst response = await fetch(url, {\n  method: ${JSON.stringify(spec.method)},\n  headers,\n${jsBody ? jsBody + '\n' : ''}});\n\nconst data = await response.json();\nconsole.log(data);`;

    const curlLines = [];
    if (spec.usesKey) curlLines.push('API_KEY="YOUR_API_KEY"');
    let curlUrlArg = quoteShell(spec.url);
    if (spec.querySecrets.length) {
      const separator = spec.url.includes('?') ? '&' : '?';
      const extra = spec.querySecrets.map(item => encodeURIComponent(item.name) + '=${API_KEY}').join('&');
      const escapedBase = spec.url.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\$/g, '\\$');
      curlUrlArg = '"' + escapedBase + separator + extra + '"';
    }
    curlLines.push(`curl -X ${quoteShell(spec.method)} ${curlUrlArg}`);
    spec.headers.forEach(item => {
      if (item.fixed) curlLines.push(`  -H ${quoteShell(item.name + ': ' + item.value)}`);
      else {
        const prefix = item.value ? item.value + ' ' : '';
        curlLines.push(`  -H "${item.name}: ${prefix}$API_KEY"`);
      }
    });
    if (spec.bodyType === 'json') {
      curlLines.push(`  -H 'Content-Type: application/json'`);
      curlLines.push(`  --data-raw ${quoteShell(prettyJson(spec.body || {}))}`);
    } else if (spec.bodyType === 'form') {
      Object.entries(spec.body || {}).forEach(([key, value]) => curlLines.push(`  --data-urlencode ${quoteShell(key + '=' + value)}`));
    }
    const curl = curlLines.join(' \\\n');

    const pyParams = spec.querySecrets.length
      ? `params = {\n${spec.querySecrets.map(item => `    ${JSON.stringify(item.name)}: API_KEY,`).join('\n')}\n}`
      : 'params = None';
    const pyHeaders = spec.headers.length
      ? `headers = {\n${spec.headers.map(item => `    ${JSON.stringify(item.name)}: ${item.fixed ? JSON.stringify(item.value) : item.value ? `'${item.value} ' + API_KEY` : 'API_KEY'},`).join('\n')}\n}`
      : 'headers = {}';
    const pyBody = spec.bodyType === 'json'
      ? `    json=${prettyJson(spec.body || {})},`
      : spec.bodyType === 'form'
        ? `    data=${prettyJson(spec.body || {})},`
        : '';
    const py = `import os\nimport requests\n\n${spec.usesKey ? 'API_KEY = os.environ.get("API_KEY", "YOUR_API_KEY")\n' : ''}url = ${urlJson}\n${pyParams}\n${pyHeaders}\n\nresponse = requests.request(\n    ${JSON.stringify(spec.method)},\n    url,\n    params=params,\n    headers=headers,\n${pyBody ? pyBody + '\n' : ''})\nresponse.raise_for_status()\nprint(response.json())`;

    const phpHeaders = spec.headers.map(item => item.fixed
      ? `    ${quotePhp(item.name + ': ' + item.value)},`
      : `    ${quotePhp(item.name + ': ' + (item.value ? item.value + ' ' : '') )} . $apiKey,`).join('\n');
    const phpQuery = spec.querySecrets.length
      ? `$query = [\n${spec.querySecrets.map(item => `    ${quotePhp(item.name)} => $apiKey,`).join('\n')}\n];\n$url .= (strpos($url, '?') === false ? '?' : '&') . http_build_query($query);`
      : '';
    const bodyJson = JSON.stringify(spec.body || {});
    const phpBody = spec.bodyType === 'json'
      ? `$payload = json_decode(${quotePhp(bodyJson)}, true);\n$body = json_encode($payload);`
      : spec.bodyType === 'form'
        ? `$payload = json_decode(${quotePhp(bodyJson)}, true);\n$body = http_build_query($payload);`
        : '$body = null;';
    const phpHeaderList = [
      ...(spec.bodyType === 'json' ? ["    'Content-Type: application/json',"] : spec.bodyType === 'form' ? ["    'Content-Type: application/x-www-form-urlencoded',"] : []),
      ...(phpHeaders ? [phpHeaders] : [])
    ].join('\n');
    const phpBodyOption = spec.bodyType === 'none' ? '' : '\n$options[CURLOPT_POSTFIELDS] = $body;';
    const php = `<?php\n${spec.usesKey ? "$apiKey = getenv('API_KEY') ?: 'YOUR_API_KEY';\n" : ''}$url = ${quotePhp(spec.url)};\n${phpQuery}\n${phpBody}\n\n$headers = [\n${phpHeaderList}\n];\n$ch = curl_init($url);\n$options = [\n    CURLOPT_RETURNTRANSFER => true,\n    CURLOPT_CUSTOMREQUEST => ${quotePhp(spec.method)},\n    CURLOPT_HTTPHEADER => $headers,\n];${phpBodyOption}\ncurl_setopt_array($ch, $options);\n$result = curl_exec($ch);\nif ($result === false) { throw new RuntimeException(curl_error($ch)); }\ncurl_close($ch);\necho $result;\n?>`;

    return { 'JavaScript Fetch': js, 'cURL': curl, 'Python Requests': py, 'PHP cURL': php };
  }

  function quotePhp(value) {
    return "'" + String(value).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\u0000/g, '') + "'";
  }

  function openCodeGenerator(endpoint) {
    let spec;
    try { spec = buildRequestSpec(endpoint); }
    catch (error) { toast(error.message || 'Request belum siap.'); return; }
    const snippets = buildSnippets(spec);
    const langs = Object.keys(snippets);
    const d = dlg('🧩 API Code Generator', `
      <p class="m">Kode dibuat dari endpoint dan parameter yang sedang lo isi. Credential asli tidak dimasukkan.</p>
      <div class="cg-toolbar"><label for="cg-lang">Bahasa</label><select id="cg-lang">${langs.map(language => `<option>${language}</option>`).join('')}</select><button type="button" id="cg-copy">📋 Salin kode</button></div>
      <pre id="cg-code" class="cg-code"></pre>
      <div class="cg-warning"><b>Keamanan:</b> ganti <code>YOUR_API_KEY</code> dengan secret dari environment variable. Jangan hardcode API key di website publik. Untuk API yang memblokir CORS, jalankan contoh dari backend/server atau gunakan proxy tepercaya.</div>
      ${spec.fileSelected ? '<p class="er">File yang dipilih belum diunggah oleh generator. Jalankan request upload terlebih dahulu, lalu buka generator lagi.</p>' : ''}
      ${spec.secretBodyFields.length ? `<p class="devtools-note">Field sensitif yang disamarkan: ${spec.secretBodyFields.map(escapeHTML).join(', ')}.</p>` : ''}
      ${spec.hadUrlCredentials ? '<p class="er">Username/password yang tertanam di URL telah dihapus dari snippet.</p>' : ''}
    `, null);
    const win = d.querySelector('.win');
    if (win) { win.style.width = 'min(900px,96vw)'; win.style.maxHeight = '94vh'; }
    const code = d.querySelector('#cg-code');
    const select = d.querySelector('#cg-lang');
    const render = () => { code.textContent = snippets[select.value] || ''; };
    select.addEventListener('change', render);
    d.querySelector('#cg-copy').addEventListener('click', () => copy(code.textContent, 'Kode disalin'));
    render();
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  }

  function jsonPath(parent, key, isArray) {
    if (isArray) return `${parent}[${key}]`;
    return /^[A-Za-z_$][\w$]*$/.test(String(key)) ? `${parent}.${key}` : `${parent}[${JSON.stringify(String(key))}]`;
  }

  function openJsonExplorer(data) {
    const raw = prettyJson(data);
    const d = dlg('🔎 JSON Explorer', `
      <div class="je-layout">
        <div class="je-toolbar"><input id="je-search" type="search" placeholder="Cari key, value, atau JSON path…" aria-label="Cari JSON"><button type="button" id="je-expand">Buka semua</button><button type="button" id="je-collapse">Tutup semua</button></div>
        <div class="je-toolbar"><button type="button" id="je-tree-tab">Tree</button><button type="button" id="je-raw-tab">Raw JSON</button><button type="button" id="je-copy-all">📋 Salin JSON</button><span class="je-status" id="je-status"></span></div>
        <div id="je-tree" class="je-tree" role="tree"></div>
        <textarea id="je-raw" class="je-raw" readonly hidden></textarea>
      </div>
    `, null);
    const win = d.querySelector('.win');
    if (win) { win.style.width = 'min(960px,96vw)'; win.style.maxHeight = '96vh'; }
    const tree = d.querySelector('#je-tree');
    const rawView = d.querySelector('#je-raw');
    const status = d.querySelector('#je-status');
    rawView.value = raw;

    let nodeCount = 0;
    const maxNodes = 6000;

    function makeNode(label, value, path, depth) {
      nodeCount++;
      const node = document.createElement('div');
      node.className = 'je-node';
      node.setAttribute('role', 'treeitem');
      node.dataset.search = `${label} ${path} ${typeof value === 'string' ? value : (value === null || typeof value !== 'object' ? String(value) : '')}`.toLowerCase();

      const row = document.createElement('div');
      row.className = 'je-row';
      const isContainer = value !== null && typeof value === 'object';
      const entries = isContainer ? Object.entries(value).slice(0, Math.max(0, maxNodes - nodeCount)) : [];
      const isArray = Array.isArray(value);

      if (isContainer) {
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'je-toggle';
        toggle.textContent = depth < 1 ? '▾' : '▸';
        toggle.setAttribute('aria-label', depth < 1 ? 'Tutup node' : 'Buka node');
        row.append(toggle);

        const labelElement = document.createElement('span');
        labelElement.className = 'je-label';
        labelElement.textContent = label ? `${label}: ` : 'root: ';
        row.append(labelElement);
        const summary = document.createElement('span');
        summary.className = 'je-summary';
        summary.textContent = isArray ? `Array(${entries.length})` : `Object(${entries.length})`;
        row.append(summary);

        const children = document.createElement('div');
        children.className = 'je-children' + (depth < 1 ? '' : ' je-collapsed');
        entries.forEach(([key, child]) => {
          if (nodeCount >= maxNodes) return;
          children.append(makeNode(String(key), child, jsonPath(path, key, isArray), depth + 1));
        });
        toggle.addEventListener('click', () => {
          const collapsed = children.classList.toggle('je-collapsed');
          toggle.textContent = collapsed ? '▸' : '▾';
          toggle.setAttribute('aria-label', collapsed ? 'Buka node' : 'Tutup node');
        });
        node.append(row, children);
      } else {
        const labelElement = document.createElement('span');
        labelElement.className = 'je-label';
        labelElement.textContent = label ? `${label}: ` : 'root: ';
        row.append(labelElement);
        const valueElement = document.createElement('span');
        const type = value === null ? 'null' : typeof value;
        valueElement.className = `je-value je-type-${type}`;
        valueElement.textContent = value === null ? 'null' : typeof value === 'string' ? JSON.stringify(value) : String(value);
        row.append(valueElement);
        node.append(row);
      }

      const tools = document.createElement('span');
      tools.className = 'je-tools';
      const pathButton = document.createElement('button');
      pathButton.type = 'button'; pathButton.textContent = 'Path'; pathButton.title = 'Salin JSON path';
      pathButton.addEventListener('click', () => copy(path, 'JSON path disalin'));
      const valueButton = document.createElement('button');
      valueButton.type = 'button'; valueButton.textContent = 'Copy'; valueButton.title = 'Salin value';
      valueButton.addEventListener('click', () => copy(typeof value === 'string' ? value : prettyJson(value), 'Value disalin'));
      tools.append(pathButton, valueButton);
      row.append(tools);
      return node;
    }

    tree.append(makeNode('root', data, '$', 0));
    status.textContent = `${nodeCount}${nodeCount >= maxNodes ? '+' : ''} node ditampilkan`;
    if (nodeCount >= maxNodes) {
      const notice = document.createElement('p');
      notice.className = 'er';
      notice.textContent = `Tampilan dibatasi sampai ${maxNodes} node agar browser tetap responsif. Raw JSON tetap memuat seluruh data.`;
      tree.prepend(notice);
    }

    d.querySelector('#je-search').addEventListener('input', event => {
      const query = event.target.value.trim().toLowerCase();
      function filterNode(node) {
        const children = node.querySelector(':scope > .je-children');
        let childMatch = false;
        if (children) {
          [...children.children].filter(child => child.classList.contains('je-node')).forEach(child => {
            if (filterNode(child)) childMatch = true;
          });
          if (query && childMatch) children.classList.remove('je-collapsed');
        }
        const ownMatch = !query || node.dataset.search.includes(query);
        node.hidden = !(ownMatch || childMatch);
        return !node.hidden;
      }
      [...tree.children].filter(child => child.classList.contains('je-node')).forEach(filterNode);
      status.textContent = query ? 'Hasil pencarian difilter' : `${nodeCount}${nodeCount >= maxNodes ? '+' : ''} node ditampilkan`;
    });

    d.querySelector('#je-expand').addEventListener('click', () => {
      tree.querySelectorAll('.je-children').forEach(element => element.classList.remove('je-collapsed'));
      tree.querySelectorAll('.je-toggle').forEach(button => { button.textContent = '▾'; button.setAttribute('aria-label', 'Tutup node'); });
    });
    d.querySelector('#je-collapse').addEventListener('click', () => {
      tree.querySelectorAll('.je-children').forEach(element => element.classList.add('je-collapsed'));
      tree.querySelectorAll('.je-toggle').forEach(button => { button.textContent = '▸'; button.setAttribute('aria-label', 'Buka node'); });
    });
    d.querySelector('#je-tree-tab').addEventListener('click', () => { tree.hidden = false; rawView.hidden = true; });
    d.querySelector('#je-raw-tab').addEventListener('click', () => { tree.hidden = true; rawView.hidden = false; });
    d.querySelector('#je-copy-all').addEventListener('click', () => copy(raw, 'JSON disalin'));
  }

  // The application calls these after the page scripts have loaded.
  window.openCodeGenerator = openCodeGenerator;
  window.openJsonExplorer = openJsonExplorer;
})();
