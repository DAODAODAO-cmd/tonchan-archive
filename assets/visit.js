/* 访问统计：只记国家/城市、页面、来源、设备，不存 IP（定位失败时按时区推测，城市留空）。一天内同一浏览器每页只记一次。 */
(function(){
  var URL_='https://kgifcpdajnyhxxmenazz.supabase.co', KEY='sb_publishable_Bvg4r_n3JiokW3cY3NDo3A_9M2CNfaU';
  if(!KEY) return;
  try{
    var page=location.pathname.split('/').pop()||'index.html';
    var day=new Date().toISOString().slice(0,10), mark='tc_v_'+page+'_'+day;
    if(localStorage.getItem(mark)) return;
    localStorage.setItem(mark,'1');
  }catch(e){}
  var ref=''; try{ ref=document.referrer?new URL(document.referrer).hostname:''; }catch(e){}
  if(ref===location.hostname) ref='';
  var dev=/Mobi|Android|iPhone/i.test(navigator.userAgent)?'手机':(/iPad|Tablet/i.test(navigator.userAgent)?'平板':'电脑');
  function send(country,city){
    fetch(URL_+'/rest/v1/visits',{method:'POST',headers:{'apikey':KEY,'Content-Type':'application/json','Prefer':'return=minimal'},
      body:JSON.stringify({country:country||null,city:city||null,page:page,referrer:ref||null,device:dev}),keepalive:true}).catch(function(){});
  }
  /* 定位服务常被限流、广告拦截或在部分地区连不上，所以依次试几家，每家最多等 4 秒；都失败就按浏览器时区推测国家/地区 */
  var TZ={'Asia/Shanghai':'中国','Asia/Chongqing':'中国','Asia/Harbin':'中国','Asia/Urumqi':'中国','Asia/Hong_Kong':'中国香港','Asia/Macau':'中国澳门','Asia/Taipei':'中国台湾','Asia/Tokyo':'日本','Asia/Seoul':'韩国','Asia/Singapore':'新加坡','Asia/Kuala_Lumpur':'马来西亚','Asia/Bangkok':'泰国','Australia/Sydney':'澳大利亚','Australia/Melbourne':'澳大利亚','Europe/London':'英国','America/New_York':'美国','America/Los_Angeles':'美国','America/Chicago':'美国','America/Toronto':'加拿大','America/Vancouver':'加拿大'};
  function guess(){var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}return [TZ[tz]||(tz?'时区:'+tz:null),null]}
  function get(u,pick){return new Promise(function(ok,no){var t=setTimeout(no,4000);fetch(u).then(function(r){return r.ok?r.json():Promise.reject()}).then(function(j){clearTimeout(t);var v=pick(j);v&&v[0]?ok(v):no()}).catch(function(){clearTimeout(t);no()})})}
  var src=[
    ['https://ipapi.co/json/',function(j){return j.error?null:[j.country_name,j.city]}],
    ['https://ipwho.is/?lang=zh-CN',function(j){return j.success===false?null:[j.country,j.city]}],
    ['https://get.geojs.io/v1/ip/geo.json',function(j){return [j.country,j.city]}]
  ];
  (function next(i){
    if(i>=src.length){var g=guess();send(g[0],g[1]);return}
    get(src[i][0],src[i][1]).then(function(v){send(v[0],v[1])},function(){next(i+1)});
  })(0);
})();
