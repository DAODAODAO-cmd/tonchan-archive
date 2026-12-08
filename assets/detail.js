(() => {
  'use strict';
  const A=window.ARCHIVE,H=window.HUB;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const mediaUrl=u=>window.archiveMediaUrl?window.archiveMediaUrl(u):(window.ARCHIVE_MEDIA?.local?.[u]||u||'');
  const imageUrl=i=>mediaUrl((i.asset&&A.assets[i.asset])||i.url||'');
  const SHOP=/amazon\.|rakuten|r10s\.jp|7net|omni7|hmv\.co\.jp|suruga-ya|mercari|yahoo|tower\.jp|p-bandai|animate-onlineshop|web\.archive\.org|wikipedia\.org/i;
  const link=(url,label)=>!SHOP.test(url||'')&&/^(?:https?:\/\/|assets\/|(?:index|list|archive|detail)\.html)/i.test(url||'')?`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>${window.ARCHIVE_MEDIA?.videoNotices?.[url]?'<small class="meta"> '+esc(window.ARCHIVE_MEDIA.videoNotices[url])+'</small>':''}`:esc(url?`${label}：${url}`:label);
  const recordUrl=e=>'detail.html?id='+encodeURIComponent(e.id);
  // One item, one record: goods linked to an archive record share its pictures both ways.
  const goodsEvent=g=>{const id=g.event||((g.url||'').match(/#([\w-]+)$/)||[])[1];return id?A.events.find(x=>x.id===id):null};
  const goodsUrl=g=>'detail.html?goods='+encodeURIComponent((g.date||'')+'|'+g.title);
  const params=new URLSearchParams(location.search);
  const e=A.events.find(x=>x.id===params.get('id'));
  document.getElementById('back').onclick=()=>{
    let previous;try{previous=new URL(sessionStorage.getItem('tonchan-detail-return:'+location.href)||document.referrer)}catch{}
    if(previous?.origin===location.origin&&/\/(?:index|list|detail|archive)\.html$/.test(previous.pathname)){
      try{sessionStorage.setItem('tonchan-restore',previous.href)}catch{}
      if(history.length>1)history.back();else location.href=previous.href;
    }else location.href=params.has('audio')?'list.html?g=audio':params.has('goods')?'index.html?view=goods':'list.html?g=all';
  };
  if(!e){
    const goods=[...(H.goods||[]),...(H.pastGoods||[])].find(g=>(g.date||'')+'|'+g.title===params.get('goods'));
    if(goods){
      document.documentElement.dataset.detailGroup='goods';
      document.title=goods.title+' · 东启介档案';
      const ev=goodsEvent(goods);
      const pictures=[...(goods.items||[]),...(goods.image?[{img:goods.image,t:goods.title}]:[]),...(ev?(ev.images||[]).map(i=>({img:(i.asset&&A.assets[i.asset])||i.url,t:i.caption})):[])];
      const seen=new Set();const gallery=pictures.filter(i=>{const u=mediaUrl(i.img),key=window.ARCHIVE_MEDIA?.identity?.[u]||u;if(!key||seen.has(key))return false;seen.add(key);return true});
      const coverage=gallery.length>1?`已收录 ${gallery.length} 张图，点开可查看大图。`:gallery.length?'目前只有这张主图，单品图还没找到。':'还没找到图片，先放文字。';
      document.getElementById('detail').innerHTML=`<article class="intro"><div class="meta">${esc(goods.dateKind||'收录日期')} ${esc(goods.date||'')}</div><h1>${esc(goods.title)}</h1><p>${esc([goods.price,goods.publisher].filter(Boolean).join(' · '))}</p><p class="meta">${coverage}</p>${(goods.points||[]).length?'<ul>'+goods.points.map(p=>`<li>${esc(p)}</li>`).join('')+'</ul>':''}${ev?`<div class="links"><a href="${recordUrl(ev)}">在编年档案中查看</a></div>`:''}</article>${gallery.length?'<section class="block"><h2>套图与单品</h2><div class="gallery">'+gallery.map(i=>`<figure><a class="picture" href="${esc(mediaUrl(i.img))}" target="_blank" rel="noopener noreferrer"><img src="${esc(mediaUrl(i.img))}" alt="${esc(i.t||goods.title)}" loading="lazy"></a>${i.t&&i.t!==goods.title?'<figcaption>'+esc(i.t)+(i.detailUrl?' · <a href="'+esc(i.detailUrl)+'">预约与发行详情</a>':'')+'</figcaption>':''}</figure>`).join('')+'</div></section>':''}`;
      return;
    }
    const news=H.news.find(n=>n.date+'|'+n.title===params.get('news'));
    if(news){
      document.title=news.title+' · 东启介档案';
      const related=A.events.filter(x=>x.url&&x.url===news.url);
      document.getElementById('detail').innerHTML=`<article class="intro"><div class="meta">${esc(news.date)} · ${esc(news.tag)}</div><h1>${esc(news.title)}</h1><p class="note">${esc(news.text)}</p>${news.url?`<div class="links">${link(news.url,'看原文')}</div>`:''}</article>${related.length?'<section class="block"><h2>相关资料</h2><ul class="records">'+related.map(x=>`<li><a href="${recordUrl(x)}">${esc(x.title)}</a></li>`).join('')+'</ul></section>':''}`;
      return;
    }
    document.getElementById('detail').innerHTML='<section class="intro"><h1>这一条没找到，可能已经改过地址</h1><p>可以回到演艺年表继续查找。</p><a href="list.html?g=all">浏览演艺年表</a></section>';return;
  }
  document.title=e.title+' · 东启介档案';
  const audioEntry=window.ARCHIVE_AUDIO?.entries.find(entry=>entry.sources.some(source=>source.kind==='event'&&source.record.id===e.id));
  if(audioEntry)document.documentElement.dataset.detailGroup='goods';
  const now={e78:H.now[0],e77:H.now[1]}[e.id];
  const images=[...(e.images||[])];
  if(e.cardPoster)images.push({url:e.cardPoster,caption:'作品海报'});
  if(e.cardPhoto)images.push({url:e.cardPhoto,caption:'角色造型'});
  if(now){if(now.image)images.push({url:now.image,caption:now.imageNote});if(now.image2)images.push({url:now.image2,caption:'角色造型'})}
  const seen=new Set();const photos=window.ARCHIVE_PICTURES.forEvent(e).filter(i=>{const u=imageUrl(i),key=window.ARCHIVE_MEDIA?.identity?.[u]||u;if(!u||seen.has(key))return false;seen.add(key);return true});
  const linkedGoods=[...(H.goods||[]),...(H.pastGoods||[])].filter(g=>goodsEvent(g)===e);
  for(const g of linkedGoods)for(const i of [...(g.items||[]),...(g.image?[{img:g.image,t:g.title}]:[])]){const u=mediaUrl(i.img),key=window.ARCHIVE_MEDIA?.identity?.[u]||u;if(!u||seen.has(key))continue;seen.add(key);photos.push({url:i.img,caption:i.t})}
  const videos=[...(e.videos||[]),...A.videos.filter(v=>v.rel===e.id||Array.isArray(v.rel)&&v.rel.includes(e.id))];
  const videoSeen=new Set();const uniqueVideos=videos.filter(v=>v.url&&!videoSeen.has(v.url)&&videoSeen.add(v.url));
  // Only explicit shared work keys are used; no title guesses or invented associations.
  const related=e.key?A.events.filter(x=>x.id!==e.id&&x.key===e.key):[];
  const section=(title,body)=>`<section class="block"><h2>${title}</h2>${body}</section>`;
  let html=`<article class="intro"><div class="meta">${esc(e.category)} · ${esc(e.date)}${e.end?' — '+esc(e.end):''}</div><h1>${esc(e.title)}</h1>${e.japanese?`<p class="meta">${esc(e.japanese)}</p>`:''}${e.role?`<p class="role">${e.role==='本人'?'出演：':'饰演：'}${esc(e.role)}</p>`:''}${e.crew?`<p>${esc(e.crew)}</p>`:''}${e.note?`<p class="note">${esc(e.note)}</p>`:''}<div class="links">${e.url?link(e.url,'看原文'):''}${(e.links||[]).filter(l=>l&&l[1]&&!/archive\.org|amazon\.|rakuten|7net|hmv\.|wikipedia/i.test(l[1])).map(([t,u])=>link(u,t)).join('')}<a href="list.html?g=all#${encodeURIComponent(e.id)}">在演艺年表中查看</a></div></article>`;
  if(now)html+=section('近况与公演信息',`<ul>${now.lines.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${now.note?`<p class="note">${esc(now.note)}</p>`:''}<div class="links">${now.links.map(([t,u])=>link(u,t)).join('')}</div>`);
  if(photos.length)html+=section(`图片资料 · ${photos.length} 张`,'<p class="meta">点开图片可查看原图。</p><div class="gallery">'+photos.map(i=>`<figure><a class="picture" href="${esc(imageUrl(i))}" target="_blank" rel="noopener noreferrer"><img src="${esc(imageUrl(i))}" alt="${esc(i.caption||e.title)}" loading="lazy"></a></figure>`).join('')+'</div>');
  if(e.setlist?.length){const me=e.setlistMark===false?/^$^/:/东启介|東啓介|全员|全員/;let n=0;html+=section('曲目表',(e.setlistNote?`<p class="meta">${esc(e.setlistNote)}</p>`:'')+'<ol class="setlist" style="list-style:none;padding:0;margin:0">'+e.setlist.map(r=>r.length===4||!r[2]&&!r[1]?`<li style="margin:12px 0 4px;font-weight:600;color:#8a7f73">${esc(r[0])}</li>`:`<li style="display:grid;grid-template-columns:2.2em 1fr;gap:2px 6px;padding:6px 0;border-bottom:1px solid #eee5d8${me.test(r[2])?';background:#fbf1e3':''}"><span style="color:#a89c8e;text-align:right">${++n}</span><span>${me.test(r[2])?'★ ':''}<b>${esc(r[0])}</b>${r[1]?`<small class="meta">（${esc(r[1])}）</small>`:''}${r[2]?`<br><small style="color:#6d655c">${esc(r[2])}</small>`:''}</span></li>`).join('')+'</ol>'+(e.setlistSource?`<div class="links">${link(e.setlistSource,'曲目出处')}</div>`:''))}
  if(uniqueVideos.length)html+=section('相关视频','<ul class="records">'+uniqueVideos.map(v=>`<li>${link(v.url,v.title||'查看视频')}</li>`).join('')+'</ul>');
  if(e.biliLinks?.length)html+=section('B站视频','<ul class="records">'+e.biliLinks.map(v=>`<li>${link(v.url,v.title||'在B站查看')}</li>`).join('')+'</ul>');
  if(e.biliSearch?.length)html+=section('B站检索','<ul class="records">'+e.biliSearch.map(v=>`<li>${link(v.url,v.title||'在B站搜索')}</li>`).join('')+'</ul>');
  if(e.playlistLinks?.length)html+=section('相关播放列表','<ul class="records">'+e.playlistLinks.map(v=>`<li>${link(v.url||v[1],v.title||v.label||v[0]||'播放列表')}</li>`).join('')+'</ul>');
  if(linkedGoods.length)html+=section('周边页','<ul class="records">'+linkedGoods.map(g=>`<li><a href="${goodsUrl(g)}">${esc(g.title)}</a></li>`).join('')+'</ul>');
  if(related.length)html+=section('同系列记录','<ul class="records">'+related.map(x=>`<li><a href="${recordUrl(x)}"><span class="meta">${esc(x.date)} · ${esc(x.category)}</span><br>${esc(x.title)}</a></li>`).join('')+'</ul>');
  if(audioEntry)html='<div class="links" style="margin-bottom:18px"><a href="'+esc(window.ARCHIVE_AUDIO.url(audioEntry))+'">查看音像版本与图片</a></div>'+html;
  document.getElementById('detail').innerHTML=html;
})();
