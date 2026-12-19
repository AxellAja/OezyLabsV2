/* OezyLabs catalog organization helpers. Keeps every endpoint and provider intact. */
(function () {
  'use strict';

  const CATEGORY_ORDER = [
    'AI & Chat', 'AI Media', 'Downloader', 'Image & Design', 'Search',
    'Social & Messaging', 'Social & Profile', 'Anime & Manga',
    'Streaming & Entertainment', 'News & Weather', 'Games', 'Audio & Music',
    'Religion & Primbon', 'Fun & Personality', 'Text & Random',
    'File & Converter', 'Uploader & Storage', 'Link & Web Tools',
    'Developer Tools', 'Finance & Commerce', 'Data & Utilities',
    'Premium Services', 'Other'
  ];

  const CATEGORY_RULES = [
    ['AI Media', /ai.?image|ai.?video|ai.?audio|image.?generation|image.?generator|text.?to.?image|img2img|txt2img|text.?to.?video|video.?generation|music.?generation|voice.?generation|flux.?ai|nano.?banana|image.?jobs/i],
    ['AI & Chat', /\b(ai|chat|chatbot|llm|gpt|claude|gemini|deepseek|qwen|llama|mistral|groq|copilot|bard|openai|perplexity|glm|nemotron|dolphin|gemma|muse|model)\b|felo.?ai|public.?ai|qc.?black/i],
    ['Social & Messaging', /whatsapp|\bwa\b|telegram|messenger|send.?message|react.?channel|channel.?message/i],
    ['Social & Profile', /stalker|stalk|profile|profil|username|social.?media|github.?user|instagram.?user|tiktok.?user/i],
    ['Image & Design', /image processing|image creator|maker|canvas|ephoto|photooxy|photofunia|textpro|creator|editor|filter|sticker|wallpaper|avatar|remove.?bg|upscale|image.?effect|image.?to|html2img|web.?to.?image|codesnap|emoji.?to.?gif|blur.?wajah|age.?detect|face.?detect|gender.?detect|image.?color|reverse.?yandex|kartunikah|zombie.?effect|nsfw.?check|\bwmit\b/i],
    ['Audio & Music', /music|audio|sound|song|lyrics|lirik|chord|joox|spotify|tts|text.?to.?speech|speech.?to.?text|transcript|transcription|voice|vocal|stt/i],
    ['Anime & Manga', /anime|manga|donghua|manhwa|waifu|otaku|drakor|filmapik|lk21|webtoon|komik|komiku|otakudesu|samehadaku|animepahe|myanimelist|donghive|nimegami|anichin|anichi/i],
    ['Search', /\b(search|searching|pencarian|lookup|finder|discover|google|bing|brave|wikipedia|brainly|github.?search|gimage|gsuggest|gsmarena|shopee|lazada|playstore|unsplash|giphy|wattpad.?search|wallpaper.?search|pixiv.?search)\b/i],
    ['Downloader', /downloader|download|\b(tiktok|youtube|instagram|facebook|pinterest|terabox|mediafire|googledrive|soundcloud|spotify|twitter|douyin|capcut|snackvideo|likee|threads|pixivdl|igdl|ttdl|fbdl|ytmp[34]?)\b/i],
    ['Streaming & Entertainment', /streaming|dramabox|bstation|veloflix|netflix|prime.?video|movie|film|series|tv.?show|nonton|cinema|tixid|melolo|animasu|\btv\b|tv.?channels/i],
    ['News & Weather', /news|berita|cnn|detik|kumparan|liputan|weather|cuaca|bmkg|gempa|earthquake|kualitas.?udara|aqi|peringatan.?dini/i],
    ['Games', /\b(game|games|gaming|tebak|quiz|akinator|pubg|free.?fire|genshin|mobile.?legend|minecraft|bgmi|coc|codm|growtopia|growstocks|fifa|football|soccer|basketball|tennis)\b/i],
    ['Religion & Primbon', /islam|quran|qur'?an|hadits|hadis|sholat|shalat|doa|asmaul|primbon|weton|zodiak|zodiac|jodoh|ramalan|shio|alkitab|bible|zakat|arti.?nama|tafsir.?mimpi|hijriah|khutbah|wirid|ratib|hizib|maulid|tahlil/i],
    ['Fun & Personality', /\bfun\b|cekcantik|cekganteng|cekfemboy|ceksifat|cekkhodam|akankah|apakah|bisakah|bagaimana|ppcp|personality|sifat/i],
    ['Text & Random', /random|quote|quotes|pantun|puisi|cerpen|cerita|joke|roast|alay|bucin|gombal|fakta|truth|dare|meme|teks|text.?effect|affirmation/i],
    ['File & Converter', /convert|converter|base64|pdf|file.?to|to.?file|compress|zip|extract|ocr|qr.?code|read.?qr|barcode|document|url.?to.?img/i],
    ['Uploader & Storage', /uploader|upload|cdn|cloud.?storage|file.?hosting|temporary.?email|temp.?mail|fileditch|picsurf|uguu/i],
    ['Link & Web Tools', /bypass|safelink|short.?link|shortlink|url.?shortener|skip.?link|sub4|sub2unlock|am.?generator|send.?link|verify.?link/i],
    ['Developer Tools', /whois|domain|ip.?address|\bip\b|short.?link|shortlink|url.?short|proxy|api.?key|http.?header|hash|md5|sha[0-9]|uuid|password.?generator|json|xml|regex|code.?format|system.?status|server.?status|block.?ip|blocked.?ips?|\b(system|admin|auth|billing)\b|user.?keys|user.?usage|whitelist|endpoint.?stats|api.?status|check.?host|\bstats\b/i],
    ['Finance & Commerce', /finance|bank|gopay|ewallet|e.?wallet|pluang|pajak|saweria|order.?kuota|merchant|payment|invoice|crypto|stock| saham|tax|bpjs|ojk|harga.?pangan|pasar|rupiah|qris|topup|credit|\bump\b|\bumk\b|screening|efaktur|tagihan.?pln|gaji.?asn/i],
    ['Data & Utilities', /utility|utilities|information|info|data|\btools?\b|bps|kodepos|postal|calling.?code|kurs|currency|resi|tracking|visitor|jadwal|countdown|translate|kamus|kbbi|corona|covid|sms|listrik|morse|wilayah|geo|sekolah|kampus|rumah.?sakit|bandara|pelabuhan|transjakarta|tol|astronomi|energi|fasilitas|vegetasi|plates|libur|halal|bpom|validasi|\bnik\b|\bnpwp\b|merek|\bpoi\b|jarak.?kota|dummy|\blei\b|indikator.?dunia|terminal|stasiun|ojol|het|sbm|imigrasi|beasiswa|\bhs\b|harmonized.?system|kci|aksara|latin.?to.?jawa|jawa.?to.?latin/i],
    ['Premium Services', /premium|subscription|vip|amprem|am.?bulk|viu.?premium/i]
  ];

  const FEATURE_ALIASES = [
    { key: 'download:tiktok', title: 'TikTok Downloader', category: 'Downloader', re: /tiktok|ttdl|tikdl/i },
    { key: 'download:youtube-mp3', title: 'YouTube MP3 Downloader', category: 'Downloader', re: /youtube|ytmp3|ytaudio/i, extra: /mp3|audio|music/i },
    { key: 'download:youtube-mp4', title: 'YouTube MP4 Downloader', category: 'Downloader', re: /youtube|ytmp4|ytvideo/i, extra: /mp4|video|720|1080|1440|2160/i },
    { key: 'download:youtube', title: 'YouTube Downloader', category: 'Downloader', re: /youtube|ytmp|ytvideo|ytaudio/i },
    { key: 'download:instagram', title: 'Instagram Downloader', category: 'Downloader', re: /instagram|igdl|igdown/i },
    { key: 'download:facebook', title: 'Facebook Downloader', category: 'Downloader', re: /facebook|fbdl|fbdown/i },
    { key: 'download:pinterest', title: 'Pinterest Downloader', category: 'Downloader', re: /pinterest|pindl/i },
    { key: 'download:spotify', title: 'Spotify Downloader', category: 'Downloader', re: /spotify/i },
    { key: 'download:terabox', title: 'Terabox Downloader', category: 'Downloader', re: /terabox/i },
    { key: 'download:mediafire', title: 'MediaFire Downloader', category: 'Downloader', re: /mediafire/i },
    { key: 'download:googledrive', title: 'Google Drive Downloader', category: 'Downloader', re: /google.?drive|googledrive/i },
    { key: 'download:twitter', title: 'Twitter / X Downloader', category: 'Downloader', re: /twitter|\bx\.com\b/i },
    { key: 'utility:weather', title: 'Weather', category: 'News & Weather', re: /weather|cuaca/i },
    { key: 'utility:earthquake', title: 'Earthquake Info', category: 'News & Weather', re: /earthquake|gempa/i },
    { key: 'data:quran', title: 'Al-Quran', category: 'Religion & Primbon', re: /qur'?an|surah/i },
    { key: 'data:asmaul-husna', title: 'Asmaul Husna', category: 'Religion & Primbon', re: /asmaul.?husna/i },
    { key: 'media:tts', title: 'Text to Speech', category: 'Audio & Music', re: /text.?to.?speech|\btts\b|speech.?synthesis/i },
    { key: 'media:stt', title: 'Speech to Text', category: 'Audio & Music', re: /speech.?to.?text|\bstt\b|transcri(be|ption)/i },
    { key: 'tool:ocr', title: 'OCR', category: 'File & Converter', re: /\bocr\b|image.?to.?text/i },
    { key: 'tool:qrcode', title: 'QR Code', category: 'File & Converter', re: /qr.?code|qrcode/i },
    { key: 'tool:translate', title: 'Translator', category: 'Data & Utilities', re: /translate|translator|translation/i },
    { key: 'tool:whois', title: 'WHOIS Lookup', category: 'Developer Tools', re: /whois/i },
    { key: 'tool:ip', title: 'IP Lookup', category: 'Developer Tools', re: /ip.?address|iplookup|my.?ip/i },
    { key: 'tool:domain', title: 'Domain Lookup', category: 'Developer Tools', re: /domain.?check|domain.?search|domain.?lookup/i },
    { key: 'search:movie', title: 'Movie Search', category: 'Search', re: /movie.?search|film.?search|drakor.?search/i }
  ];

  function textOf(endpoint) {
    return [endpoint.n, endpoint.c, endpoint.path].filter(Boolean).join(' ').replace(/[._/{}-]+/g, ' ').toLowerCase();
  }

  function categoryOf(endpoint) {
    const text = textOf(endpoint);
    if (endpoint.p === 'free') return 'Request & Custom';
    for (const [category, pattern] of CATEGORY_RULES) {
      if (pattern.test(text)) return category;
    }
    return 'Other';
  }

  function cleanName(name) {
    return String(name || '')
      .replace(/\b(?:version|ver|v)\s*\d+(?:\.\d+)*\b/ig, ' ')
      .replace(/\b(?:api|endpoint)\b/ig, ' ')
      .replace(/[._-]+/g, ' ')
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function inferredPathName(path) {
    const segments = String(path || '').split('/').filter(Boolean)
      .filter(segment => !/^(api|v?\d+|v\d+)$/i.test(segment));
    if (segments.length > 1 && /^(ai|tools?|downloader|search|maker|creator)$/i.test(segments[0])) segments.shift();
    const tail = segments.slice(-2).join(' ');
    return cleanName(tail);
  }

  function featureOf(endpoint) {
    const category = categoryOf(endpoint);
    const text = [endpoint.n, endpoint.path].filter(Boolean).join(' ').toLowerCase();
    const endpointName = String(endpoint.n || '');
    const path = String(endpoint.path || '');
    const isAnimeSearch = category === 'Anime & Manga' && /anime|manga|donghua|manhwa|otaku|samehadaku|otakudesu|anichin|animepahe/i.test(text) && (/\b(search|cari|pencarian)\b/i.test(endpointName) || /\/(search|cari|pencarian)\/?$/i.test(path));
    if (isAnimeSearch) return { key: 'search:anime', title: 'Anime & Manga Search', category };
    for (const alias of FEATURE_ALIASES) {
      if (alias.category !== category || !alias.re.test(text)) continue;
      if (alias.extra && !alias.extra.test(text)) continue;
      return { key: alias.key, title: alias.title, category };
    }
    let name = cleanName(endpoint.n);
    const genericName = /^(detail|home|search|list|category|recommend|trending|genres|info|latest|popular|episode|season|character|result|status|index)$/i.test(name);
    if (!name || /^\d+$/.test(name) || genericName) {
      const inferred = inferredPathName(endpoint.path);
      if (inferred) name = genericName && /^search$/i.test(name) ? inferred + ' Search' : inferred;
    }
    if (!name) name = 'Custom Request';
    const normalized = name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, '-');
    return { key: category.toLowerCase().replace(/[^a-z0-9]+/g, '-') + ':' + (normalized || 'custom-request'), title: name, category };
  }

  function buildGroups(endpoints, indices, providerOrder) {
    const rank = new Map((providerOrder || []).map((id, index) => [id, index]));
    const map = new Map();
    indices.forEach(index => {
      const endpoint = endpoints[index];
      const feature = featureOf(endpoint);
      if (!map.has(feature.key)) map.set(feature.key, { key: feature.key, title: feature.title, category: feature.category, indices: [] });
      map.get(feature.key).indices.push(index);
    });
    const groups = [...map.values()];
    groups.forEach(group => {
      group.indices.sort((a, b) => {
        const pa = rank.has(endpoints[a].p) ? rank.get(endpoints[a].p) : 999;
        const pb = rank.has(endpoints[b].p) ? rank.get(endpoints[b].p) : 999;
        return pa - pb || String(endpoints[a].n).localeCompare(String(endpoints[b].n));
      });
    });
    groups.sort((a, b) => a.title.localeCompare(b.title));
    return groups;
  }

  function categoryCounts(endpoints, indices) {
    const counts = Object.fromEntries(CATEGORY_ORDER.map(category => [category, 0]));
    counts['Request & Custom'] = 0;
    indices.forEach(index => {
      const category = categoryOf(endpoints[index]);
      counts[category] = (counts[category] || 0) + 1;
    });
    return counts;
  }

  window.OEZY_STUDIO = {
    CATEGORY_ORDER,
    categoryOf,
    featureOf,
    buildGroups,
    categoryCounts
  };
})();
