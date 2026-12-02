async function renderEpisodes(el){
  try{
    const res = await fetch('data/episodes.json');
    const data = await res.json();
    el.innerHTML = data.series.map(s => `
      <section>
        <h2>${s.title} <span class="small">${s.titleJa}</span></h2>
        <p class="small">${s.description}</p>
        ${s.episodes.length ? (limit && s.id==='season1' ? s.episodes.slice(0,limit) : s.episodes).map(e => `
          <div class="card ep">
            <div class="no">${e.no}</div>
            <div style="flex:1">
              <h3>${e.titleJa}</h3>
              <p class="ja">${e.title}</p>
              <p class="core">${e.core}</p><p class="ja">${e.concepts ? "概念: " + e.concepts.map(c=>c.id+" "+c.label).join(" / ") : ""}</p><p class="ja">${({source_ready:"原稿あり",draft_ready:"下書き完了・未公開",published_article:"記事として公開済み"})[e.status]||""}</p>
            </div>
            <span class="tag ${e.access}">${e.access === 'paid' ? '深部（handout完全版はSubstack）' : '無料'}</span>
          </div>`).join('') : '<div class="card"><p class="core">準備中 — 回の構成は設計書 Season 計画を参照。</p></div>'}
      </section>`).join('');
  }catch(err){
    el.innerHTML = '<div class="card"><p>エピソード一覧を読み込めませんでした。data/episodes.json を確認してください。</p></div>';
  }
}
const mount = document.getElementById('episodes');
const limit = mount && mount.dataset ? Number(mount.dataset.limit||0) : 0;
if (mount) renderEpisodes(mount);
