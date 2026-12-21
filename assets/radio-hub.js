(() => {
  // Read-only metadata. Never creates, starts, pauses or modifies an audio element.
  const feed = 'https://api.live365.com/station/a37882';
  const station = 'https://live365.com/station/Triple-Moon-Radio-a37882';
  const fallback = 'assets/radio-logo.jpg';
  const $ = id => document.getElementById(id);
  const onair = $('tm-onair'), cover = $('tm-track-cover'), artist = $('tm-track-artist'),
    title = $('tm-track-title'), links = $('tm-track-links'), label = $('tm-track-shop-label'),
    history = $('tm-recent'), note = $('tm-feed-note'), playerTrack = $('tm-player-track');
  if (!onair || !cover || !artist || !title || !links || !label || !history || !note || !playerTrack) return;
  let busy = false, lastSuccess = false, signature = '';
  const clean = value => typeof value === 'string' ? value.trim() : '';
  const isAd = track => clean(track?.artist).toLowerCase() === 'live365' &&
    /ad break|advertisement/i.test(clean(track?.title));
  function validURL(value, allowed) {
    try { const url = new URL(value); return url.protocol === 'https:' && allowed.includes(url.hostname) ? url.href : ''; }
    catch { return ''; }
  }
  function artwork(img, track) {
    const url = validURL(track?.art, ['media.live365.com', 'broadcaster.live365.com']);
    img.onerror = () => { img.onerror = null; img.src = fallback; };
    img.src = url || fallback;
  }
  function stores(target, track) {
    target.replaceChildren();
    if (!track || isAd(track) || !clean(track.artist) || !clean(track.title)) return;
    const query = encodeURIComponent(clean(track.artist) + ' ' + clean(track.title));
    const options = [
      ['Apple Music', validURL(track.apple_music_url, ['music.apple.com','itunes.apple.com']) || 'https://music.apple.com/us/search?term=' + query],
      ['Amazon Music', validURL(track.amazon_store_url, ['www.amazon.com','amazon.com','music.amazon.com']) || 'https://www.amazon.com/s?i=digital-music&k=' + query],
      ['Beatport', 'https://www.beatport.com/search?q=' + query]
    ];
    for (const [name, url] of options) {
      const a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.textContent = name; a.setAttribute('aria-label', 'Find ' + clean(track.title) + ' by ' + clean(track.artist) + ' on ' + name);
      target.append(a);
    }
  }
  function setStatus(state, text) { onair.dataset.state = state; onair.textContent = text; }
  function clearCurrent(message) {
    artist.textContent = 'Triple Moon Radio™'; title.textContent = message;
    artwork(cover, null); cover.alt = ''; links.replaceChildren(); label.hidden = true;
    playerTrack.hidden = true; playerTrack.textContent = '';
  }
  function render(data) {
    const live = data.is_playing === true && data.station_enabled !== false;
    setStatus(live ? 'live' : 'off', live ? 'On air' : 'Off air');
    const track = data['current-track'];
    const recent = (Array.isArray(data['last-played']) ? data['last-played'] : [])
      .filter(t => t && clean(t.title) && !isAd(t) && !(track && t.start && t.start === track.start)).slice(0, 8);
    const nextSignature = JSON.stringify([live, track, recent]);
    if (nextSignature !== signature) {
      signature = nextSignature;
      if (live && track && clean(track.title)) {
        artist.textContent = isAd(track) ? 'Live365' : clean(track.artist) || 'Triple Moon Radio™';
        title.textContent = isAd(track) ? 'Commercial break' : clean(track.title);
        artwork(cover, track); cover.alt = isAd(track) ? '' : 'Artwork for ' + clean(track.title);
        stores(links, track); label.hidden = !links.childElementCount;
        playerTrack.textContent = isAd(track) ? 'Commercial break' : [clean(track.artist), clean(track.title)].filter(Boolean).join(' — ');
        playerTrack.hidden = false;
      } else clearCurrent(live ? 'Waiting for track information' : 'Station is currently off air');
      history.replaceChildren();
      if (!recent.length) {
        const li = document.createElement('li'); li.className = 'tm-empty'; li.textContent = 'Recent songs will appear as the station plays them.'; history.append(li);
      } else for (const item of recent) {
        const li = document.createElement('li'), img = document.createElement('img'), body = document.createElement('div'),
          name = document.createElement('strong'), trackTitle = document.createElement('span'), shops = document.createElement('div');
        img.alt = ''; img.loading = 'lazy'; artwork(img,item);
        name.textContent = clean(item.artist) || 'Artist unavailable'; trackTitle.textContent = clean(item.title);
        shops.className = 'tm-platforms'; stores(shops,item);
        body.append(name,trackTitle,shops); li.append(img,body); history.append(li);
      }
    }
    note.textContent = 'Live365 station feed · Updated just now.';
  }
  async function refresh() {
    if (busy || document.hidden) return;
    busy = true;
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 9000);
    try {
      const response = await fetch(feed,{cache:'no-store', credentials:'omit', referrerPolicy:'no-referrer', signal:controller.signal});
      if (!response.ok) throw Error('Metadata unavailable');
      const data = await response.json();
      if (data['mount-id'] !== 'a37882' || typeof data.is_playing !== 'boolean') throw Error('Invalid station response');
      render(data); lastSuccess = true;
    } catch {
      setStatus('unknown','Status unavailable');
      if (!lastSuccess) clearCurrent('Track information unavailable');
      playerTrack.hidden = true;
      note.textContent = lastSuccess ? 'Last known track data · Retrying automatically.' : 'Live track information is temporarily unavailable. Retrying automatically.';
      signature = '';
    } finally { clearTimeout(timer); busy = false; }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  window.addEventListener('online', refresh);
  refresh();
  setInterval(refresh, 30000);
})();
