const http = require('node:http');

const links = [
  { group: '今晚', name: '澳门开奖记录', desc: 'macaujc 历史记录', url: 'https://macaujc.com/macaujc2/', icon: '🎱' },
  { group: '今晚', name: '足球比分', desc: 'Titan007 实时比分', url: 'https://live.titan007.com/oldIndexall.aspx', icon: '⚽' },
  { group: '今晚', name: '即时指数', desc: 'odds.jsbfw.cc', url: 'https://odds.jsbfw.cc/', icon: '📈' },
  { group: '常用', name: 'YouTube', desc: '视频', url: 'https://www.youtube.com/', icon: '▶️' },
  { group: '常用', name: 'Telegram Web', desc: '网页版电报', url: 'https://web.telegram.org/', icon: '✈️' },
  { group: '常用', name: 'GitHub', desc: '代码仓库', url: 'https://github.com/', icon: '🐙' },
  { group: '常用', name: 'Gmail', desc: '邮箱', url: 'https://mail.google.com/', icon: '✉️' },
  { group: '常用', name: 'Altare 控制台', desc: '管理这个应用', url: 'https://console.altare.gg/', icon: '☁️' },
];

function cards(group) {
  return links.filter(l => l.group === group).map(l =>
    `<a class="card" href="${l.url}" target="_blank" rel="noopener"><span class="icon">${l.icon}</span><span><b>${l.name}</b><small>${l.desc}</small></span><span class="arrow">›</span></a>`
  ).join('');
}

const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Korbin 的小站 🐛</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(160deg,#0f172a,#14532d 130%);color:#f8fafc;min-height:100vh}
main{max-width:760px;margin:0 auto;padding:36px 18px 48px}
h1{font-size:32px;margin:0 0 6px}.sub{color:#cbd5e1;margin:0 0 22px}
.clock{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.16);border-radius:20px;padding:18px;margin-bottom:24px;backdrop-filter:blur(8px)}
#time{font-size:40px;font-weight:800;letter-spacing:1px}#count{color:#bbf7d0;margin-top:6px;font-size:15px}
h2{font-size:16px;color:#bbf7d0;margin:24px 0 10px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
.card{display:flex;align-items:center;gap:12px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:14px;color:inherit;text-decoration:none}
.card:active{transform:scale(.98)}.icon{font-size:24px}.card b{display:block}.card small{color:#cbd5e1}.arrow{margin-left:auto;color:#94a3b8;font-size:22px}
footer{color:#94a3b8;font-size:13px;margin-top:32px;text-align:center}
</style></head><body><main>
<h1>Korbin 的小站 🐛</h1>
<p class="sub">毛毛虫给你搭的第一个 Altare 应用，常用入口都在这儿。</p>
<div class="clock"><div id="time">--:--:--</div><div id="count"></div></div>
<h2>今晚</h2><div class="grid">${cards('今晚')}</div>
<h2>常用</h2><div class="grid">${cards('常用')}</div>
<footer>跑在 Altare 上 · 想加链接就喊毛毛虫改</footer>
</main><script>
function pad(n){return String(n).padStart(2,'0')}
function tick(){
  const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Shanghai'}));
  document.getElementById('time').textContent=pad(now.getHours())+':'+pad(now.getMinutes())+':'+pad(now.getSeconds())+' 北京时间';
  const targets=[['17:00 选号',17,0],['21:33 开奖',21,33],['21:40 核对',21,40]];
  let msg='今晚的都过了，明天 17:00 见 🐛';
  for(const [label,h,m] of targets){
    const t=new Date(now);t.setHours(h,m,0,0);
    if(t>now){const s=Math.floor((t-now)/1000);msg='距离 '+label+' 还有 '+Math.floor(s/3600)+' 小时 '+Math.floor(s%3600/60)+' 分 '+pad(s%60)+' 秒';break}
  }
  document.getElementById('count').textContent=msg;
}
tick();setInterval(tick,1000);
</script></body></html>`;

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('ok');
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(html);
});

const port = process.env.PORT || 3000;
server.listen(port, '0.0.0.0', () => console.log('korbin-home listening on ' + port));
