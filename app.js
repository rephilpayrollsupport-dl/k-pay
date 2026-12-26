/* K-Pay styles, built in (v9.3): if app.css did not load or is an older copy, the app adds its own styles so the pages always look right. */
(function () {
  var V = '"113"', KP_CSS = "/* Payroll Concerns Portal */\n:root{--navy:#0F1F5B;--navy2:#1A2C7A;--ink:#1D2133;--mut:#5F6680;--line:#E3E6EF;--bg:#F3F5FA;--card:#fff;--red:#D30F26;--red2:#B50C20;\n  --green:#1E7A4C;--greenbg:#E4F3EA;--amber:#B87700;--amberbg:#FEF3DC;--blue:#1C64C2;--bluebg:#E6EFFC;--violet:#5B3CC4;--violetbg:#EEE9FB;\n  --r:14px;--sh:0 1px 2px rgba(15,31,91,.06),0 6px 18px rgba(15,31,91,.06);color-scheme:light}\n*{box-sizing:border-box}\nhtml{-webkit-text-size-adjust:100%}\nbody{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 'Plus Jakarta Sans',system-ui,-apple-system,Segoe UI,Arial,sans-serif}\na{color:var(--blue)}\nh1,h2,h3{margin:0;line-height:1.2;color:var(--navy)}\nh3{font-size:16px;margin-bottom:6px}\nsmall{display:block;color:var(--mut);font-size:12px}\n.muted{color:var(--mut)}.small{font-size:13px}.mono{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:700;letter-spacing:.04em}\n.nowrap{white-space:nowrap}.c{text-align:center}.r{text-align:right}\n.kick{font-size:11.5px;font-weight:800;letter-spacing:.12em;color:var(--red);text-transform:uppercase}\n.kick.light{color:#FFB3BD}\n.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n/* buttons + inputs */\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid var(--line);background:#fff;color:var(--navy);font:700 14px/1 inherit;font-family:inherit;padding:11px 16px;border-radius:11px;cursor:pointer;text-decoration:none;min-height:42px;transition:filter .15s,background .15s}\n.btn:hover{filter:brightness(.97)}.btn:focus-visible,.inp:focus-visible{outline:3px solid #9DB8FF;outline-offset:1px}\n.btn.red{background:var(--red);border-color:var(--red);color:#fff}.btn.red:hover{background:var(--red2)}\n.btn.green{background:var(--green);border-color:var(--green);color:#fff}.btn.amber{background:var(--amber);border-color:var(--amber);color:#fff}\n.btn.ghost{background:transparent}.btn.danger{color:var(--red)}.btn.light{background:rgba(255,255,255,.14);color:#fff;border-color:rgba(255,255,255,.35)}\n.btn.big{padding:14px 22px;font-size:15.5px;min-height:50px}.btn.sm{padding:7px 11px;font-size:13px;min-height:34px;border-radius:9px}.btn.block{width:100%}\n.inp{width:100%;border:1.5px solid var(--line);background:#fff;border-radius:11px;padding:11px 13px;font:inherit;color:var(--ink);min-height:44px}\n.inp:focus{border-color:var(--blue);outline:none}.inp.sm{padding:7px 9px;min-height:36px;font-size:13.5px}\ntextarea.inp{resize:vertical;line-height:1.5}\nlabel{display:flex;flex-direction:column;gap:6px;font-weight:700;font-size:13.5px;color:#30364D}\nlabel.ck{flex-direction:row;align-items:center}\n.hint{font-weight:500}\n.form{display:flex;flex-direction:column;gap:14px}\n.fgrid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.span2{grid-column:1/-1}\n/* alerts, badges */\n.alert{border-radius:12px;padding:12px 16px;margin-bottom:14px;background:var(--bluebg);border:1px solid #C9DAF6;font-size:14.5px}\n.alert.ok{background:var(--greenbg);border-color:#BFE3CD}.alert.bad{background:#FDECEE;border-color:#F3B3BB}.alert.warn{background:var(--amberbg);border-color:#F2D58F}\n.alert ul{margin:6px 0 0;padding-left:20px}.row-al{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}\n.badge{display:inline-block;font-size:12px;font-weight:800;border-radius:99px;padding:3px 10px;white-space:nowrap;background:#EEF0F6;color:#3C4660}\n.b-draft{background:#EEF0F6;color:#4B5470}.b-submitted{background:var(--bluebg);color:var(--blue)}.b-returned{background:var(--amberbg);color:#8A5A00}\n.b-validated{background:var(--greenbg);color:var(--green)}.b-rejected{background:#FDECEE;color:var(--red2)}.b-endorsed{background:var(--violetbg);color:var(--violet)}\n.oa{background:var(--navy);color:#fff}.on{background:var(--amberbg);color:#8A5A00}.oc{background:var(--greenbg);color:var(--green)}\n.chg{color:var(--amber);font-weight:700}\n.grp{font-size:11px;font-weight:800;border-radius:6px;padding:2px 7px;background:#EEF0F6}\n.g-north{--g:#1C64C2}.g-south{--g:#1E7A4C}.g-vismin{--g:#C2620F}.g-none{--g:#8A90A6}\n.grp.g-north,.grp.g-south,.grp.g-vismin{color:var(--g);background:color-mix(in srgb,var(--g) 12%,#fff)}\n/* shell */\n.shell{display:grid;grid-template-columns:260px 1fr;min-height:100vh}\n.side{background:linear-gradient(180deg,var(--navy),#14246B);color:#fff;padding:18px 14px;display:flex;flex-direction:column;gap:14px;position:sticky;top:0;height:100vh;overflow:auto}\n.brand{display:flex;gap:10px;align-items:center;color:#fff;text-decoration:none;padding:4px 6px}\n.brand img{width:40px;height:40px;background:#fff;border-radius:10px;padding:4px;object-fit:contain}\n.brand b{display:block;font-size:15.5px}.brand span{font-size:10.5px;letter-spacing:.14em;opacity:.7}\n.segchip{display:block;text-decoration:none;color:#fff;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:12px;padding:10px 12px}\n.segchip small{color:#B9C3EA;font-size:11px;letter-spacing:.06em;text-transform:uppercase}.segchip b{display:block;font-size:14.5px}.segchip span{font-size:12px;color:#FFB3BD;font-weight:700}\n.side nav{display:flex;flex-direction:column;gap:2px}\n.side nav a{display:flex;align-items:center;gap:10px;color:#DCE2FA;text-decoration:none;padding:10px 12px;border-radius:10px;font-weight:600;font-size:14.5px}\n.side nav a i{font-style:normal;width:22px;text-align:center;opacity:.9}\n.side nav a:hover{background:rgba(255,255,255,.08)}.side nav a.on{background:#fff;color:var(--navy)}\n.side nav a em{margin-left:auto;font-style:normal;background:var(--red);color:#fff;font-size:11.5px;font-weight:800;border-radius:99px;padding:1px 8px}\n.grow{flex:1}\n.who{border-top:1px solid rgba(255,255,255,.14);padding:12px 6px 0}.who b{display:block}.who>span{font-size:12.5px;opacity:.75;display:block;margin-bottom:8px}\n.who .btn{color:#fff;border-color:rgba(255,255,255,.3)}\n.main{min-width:0;display:flex;flex-direction:column}\n.phead{padding:26px 32px 6px}.phead h1{font-size:26px}\n.page{padding:14px 32px 32px;flex:1;max-width:1320px;width:100%}\n.foot{padding:14px 32px 24px;color:var(--mut);font-size:12.5px}\n.mtop,.tabs,.backdrop{display:none}\n/* cards */\n.card{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:18px 20px;margin-bottom:16px;box-shadow:var(--sh)}\n.card.flush{padding:0;overflow:hidden}.card.narrow{max-width:520px}\n.ch{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px}\n.grid2{display:grid;grid-template-columns:1fr 1fr;gap:16px}.grid2>.card{margin-bottom:16px}\n.lead{font-size:16px;color:var(--mut);margin:0 0 18px}\n.empty{padding:30px 16px;text-align:center;color:var(--mut)}\n/* hero + kpis */\n.hero{display:flex;justify-content:space-between;align-items:center;gap:18px;flex-wrap:wrap;background:linear-gradient(110deg,var(--navy) 0%,#22348C 70%,#2B3FA0 100%);color:#fff;border-radius:18px;padding:22px 26px;margin-bottom:16px;box-shadow:0 10px 30px rgba(15,31,91,.18);position:relative;overflow:hidden}\n.hero:after{content:\"\";position:absolute;right:-60px;top:-60px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(211,15,38,.35),transparent 70%)}\n.hero h2{color:#fff;font-size:26px;margin:4px 0}.hero p{margin:0;opacity:.85;max-width:60ch}.hero-b{display:flex;gap:10px;flex-wrap:wrap;position:relative;z-index:1}\n.hero.sm{padding:16px 22px}.hero.sm h2{font-size:22px}\n.kpis{display:grid;gap:12px;margin-bottom:16px}.k3{grid-template-columns:repeat(3,1fr)}.k4{grid-template-columns:repeat(4,1fr)}.k5{grid-template-columns:repeat(5,1fr)}\n.kpi{display:block;background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:14px 16px;text-decoration:none;color:var(--ink);box-shadow:var(--sh);border-top:4px solid var(--kc,#C9CFDA);transition:transform .15s}\na.kpi:hover{transform:translateY(-2px)}\n.kpi b{display:block;font-size:28px;font-weight:800;color:var(--kc2,var(--navy));line-height:1.1}.kpi span{font-weight:700;font-size:13.5px}.kpi small{margin-top:2px}\n.k-dra{--kc:#9AA2BA}.k-sub{--kc:var(--blue);--kc2:var(--blue)}.k-ret{--kc:#E0A100;--kc2:#8A5A00}.k-val{--kc:var(--green);--kc2:var(--green)}.k-end{--kc:var(--violet);--kc2:var(--violet)}\n/* bars + ranking */\n.bars{display:flex;align-items:flex-end;gap:10px;height:200px;padding-top:20px}\n.bar{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px;min-width:0}\n.bar b{font-size:12.5px}.bar span{font-size:11.5px;color:var(--mut);white-space:nowrap}\n.bcol{width:100%;max-width:46px;background:#C9D6F5;border-radius:8px 8px 3px 3px;display:flex;align-items:flex-end;overflow:hidden}.bcol i{display:block;width:100%;background:var(--navy)}\n.rank{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-direction:column;gap:8px}\n.rank li{display:grid;grid-template-columns:minmax(0,1.3fr) 1fr auto auto;gap:10px;align-items:center;font-size:13.5px}\n.rk-n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}.rk-b{height:8px;background:#EEF1F6;border-radius:99px;overflow:hidden}.rk-b i{display:block;height:100%;background:var(--navy);border-radius:99px}\n.rank em{font-style:normal;background:var(--red);color:#fff;font-size:11px;font-weight:800;border-radius:99px;padding:1px 7px}\n.groups{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:16px}\n.gbox{border-radius:12px;padding:12px 14px;background:color-mix(in srgb,var(--g) 9%,#fff);border-left:5px solid var(--g)}\n.gbox b{font-size:12px;letter-spacing:.08em;color:var(--g)}.gbox strong{display:block;font-size:26px;color:var(--navy)}.gbox span{font-size:12.5px;color:var(--mut)}\n/* tables */\n.tw{overflow:auto;-webkit-overflow-scrolling:touch}\n.t{width:100%;border-collapse:collapse;font-size:14px}\n.t th{background:#F6F7FB;text-align:left;font-size:12px;letter-spacing:.03em;color:#4B5470;padding:11px 12px;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:1;white-space:nowrap}\n.t td{padding:11px 12px;border-bottom:1px solid #EEF0F5;vertical-align:top}\n.t tbody tr:hover td{background:#FAFBFE}.rowlink{cursor:pointer}.t tr.off td{opacity:.55}\n.t td small.clip{max-width:46ch}\n.t a{text-decoration:none}\n.otab tr.o-withadd-back td{background:#F3F5FF}.otab tr.o-noadd-back td{background:#FFFAEE}.otab tr.o-completepayment td{background:#F1FAF4}\n/* segment tabs + filters */\n.segtabs{display:flex;gap:6px;overflow-x:auto;margin-bottom:12px;scrollbar-width:none;padding-bottom:2px}.segtabs::-webkit-scrollbar{display:none}\n.segtabs a{white-space:nowrap;text-decoration:none;color:#3C4660;font-weight:700;font-size:13.5px;background:#fff;border:1px solid var(--line);border-radius:99px;padding:8px 14px}\n.segtabs a small{display:inline;margin-left:4px;font-weight:800}.segtabs a.on{background:var(--navy);color:#fff;border-color:var(--navy)}.segtabs a.on small{color:#C9D2F5}\n.filters{display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap}.filters .inp{flex:1 1 220px;width:auto}.filters select.inp{flex:0 1 200px}\n.bulkbar{display:none;position:sticky;top:8px;z-index:5;align-items:center;gap:8px;flex-wrap:wrap;background:var(--navy);color:#fff;border-radius:12px;padding:10px 12px;margin-bottom:10px;box-shadow:0 8px 24px rgba(15,31,91,.25)}\n.bulkbar.show{display:flex}.bulkbar .inp{flex:1 1 200px;width:auto;min-height:36px;padding:7px 10px}\n/* choose */\n.choose{display:grid;grid-template-columns:1fr 1fr;gap:18px}\n.ch-card{display:flex;flex-direction:column;gap:8px;text-decoration:none;color:var(--ink);background:#fff;border:1px solid var(--line);border-radius:20px;padding:26px;box-shadow:var(--sh);border-top:6px solid var(--cc);transition:transform .15s,box-shadow .15s}\n.ch-card:hover{transform:translateY(-3px);box-shadow:0 14px 34px rgba(15,31,91,.14)}\n.ch-card.sc{--cc:var(--red)}.ch-card.ho{--cc:var(--navy)}\n.ch-ic{width:56px;height:56px;border-radius:16px;background:color-mix(in srgb,var(--cc) 12%,#fff);display:flex;align-items:center;justify-content:center;font-size:28px}\n.ch-k{font-size:11.5px;font-weight:800;letter-spacing:.14em;color:var(--cc)}.ch-card h2{font-size:26px}.ch-card p{margin:0;color:var(--mut)}\n.ch-f{display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:14px;border-top:1px solid var(--line);font-size:13.5px;color:var(--mut)}.ch-f b{color:var(--cc);font-size:15px}\n/* raise */\n.step-h{display:flex;gap:12px;align-items:flex-start;margin-bottom:14px}.step-h>span{flex:none;width:30px;height:30px;border-radius:50%;background:var(--navy);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center}\n.step-h p{margin:2px 0 0}\n.fixed{grid-column:1/-1;background:#F3F5FA;border-radius:11px;padding:10px 14px}.fixed b{font-size:16px;color:var(--navy)}\n.dates{display:flex;gap:8px;max-width:440px}.dates .inp{flex:1}\n.chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}\n.chip{display:inline-flex;align-items:center;gap:6px;background:var(--bluebg);color:var(--blue);font-weight:700;font-size:13.5px;border-radius:99px;padding:6px 6px 6px 12px}\n.chip button{border:0;background:#fff;color:var(--blue);width:24px;height:24px;border-radius:50%;cursor:pointer;font-size:15px;line-height:1}\n.actbar{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;position:sticky;bottom:0;background:linear-gradient(180deg,rgba(243,245,250,0),var(--bg) 30%);padding:16px 0 6px;z-index:4}\n/* view */\n.vtop{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}\n.vgrid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(300px,1fr);gap:16px;align-items:start}\n.emp{display:flex;gap:14px;align-items:center;margin-bottom:14px}.emp h2{font-size:21px}.emp p{margin:2px 0 0}\n.av{width:52px;height:52px;border-radius:50%;background:var(--navy);color:#fff;font-weight:800;font-size:22px;display:flex;align-items:center;justify-content:center;flex:none}\n.facts{display:grid;grid-template-columns:1fr 1fr;gap:12px 18px;margin:0}.facts.one{grid-template-columns:1fr}\n.facts div{min-width:0}.facts .wide{grid-column:1/-1}.facts dt{font-size:11.5px;font-weight:800;letter-spacing:.06em;color:var(--mut);text-transform:uppercase}.facts dd{margin:2px 0 0;font-size:15px}\n.pre{white-space:normal;background:#F6F7FB;border-radius:10px;padding:10px 12px}\n.att{max-width:100%;max-height:420px;border-radius:10px;border:1px solid var(--line)}\n.act{border-top:4px solid var(--navy)}.btnrow{display:flex;gap:8px;flex-wrap:wrap}\n.outcome{border-left:5px solid var(--navy)}.outcome .amt{font-size:20px;color:var(--navy)}\n.tline{list-style:none;margin:6px 0 0;padding:0 0 0 16px;border-left:2px solid var(--line);display:flex;flex-direction:column;gap:12px}\n.tline li{position:relative}.tline li:before{content:\"\";position:absolute;left:-23px;top:4px;width:12px;height:12px;border-radius:50%;background:#C9CFDA;border:2px solid #fff}\n.tline li.tl-validated:before{background:var(--green)}.tline li.tl-returned:before{background:#E0A100}.tline li.tl-rejected:before{background:var(--red)}.tline li.tl-endorsed:before{background:var(--violet)}.tline li.tl-hr:before{background:var(--navy)}\n.tline b{display:block;font-size:14px}.tline span{font-size:12.5px;color:var(--mut)}.tline p{margin:4px 0 0;font-size:13.5px;background:#F6F7FB;border-radius:8px;padding:6px 10px}\n.done-box{text-align:center;background:#fff;border:1px solid var(--line);border-radius:20px;padding:48px 20px;box-shadow:var(--sh)}\n.done-box>div{width:64px;height:64px;margin:0 auto 12px;border-radius:50%;background:var(--greenbg);color:var(--green);font-size:30px;font-weight:800;display:flex;align-items:center;justify-content:center}\n/* endorse */\n.steps3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px}\n.stp{display:flex;gap:12px;background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:16px;box-shadow:var(--sh)}\n.stp>span{flex:none;width:30px;height:30px;border-radius:50%;background:var(--red);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center}\n.stp p{margin:4px 0 10px}.stp form{display:flex;flex-direction:column;gap:8px}\n.tlist{display:flex;flex-direction:column}\n.bcard{display:grid;grid-template-columns:1.4fr auto 1.2fr;gap:18px;align-items:center;text-decoration:none;color:var(--ink);border-left:5px solid var(--violet)}\n.bcard:hover{box-shadow:0 10px 26px rgba(15,31,91,.12)}.bcard h3{font-size:19px;margin:2px 0}.bcard p{margin:0}\n.bc-n{text-align:center}.bc-n b{display:block;font-size:30px;color:var(--navy);line-height:1}.bc-n span{font-size:12px;color:var(--mut)}\n.prog{height:8px;border-radius:99px;background:#EEF1F6;overflow:hidden}.prog i{display:block;height:100%;background:var(--green)}\n.chips-s{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}\n.how ol.steps{list-style:none;margin:6px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;counter-reset:s}\n.how ol.steps li{counter-increment:s;background:#F6F7FB;border-radius:12px;padding:12px 14px}.how ol.steps li b{display:block;color:var(--navy)}.how ol.steps li b:before{content:counter(s) \". \"}.how ol.steps span{font-size:13px;color:var(--mut)}\ndetails.add summary{cursor:pointer;list-style:none}details.add summary::-webkit-details-marker{display:none}\n.creds{border:2px solid var(--green)}\n/* login */\nbody.login{display:grid;grid-template-columns:1.1fr 1fr;min-height:100vh;background:#fff}\n.lg-art{background:linear-gradient(160deg,#0F1F5B,#1D2F86 60%,#273CA0);color:#fff;padding:36px 48px;display:flex;flex-direction:column;gap:24px;position:relative;overflow:hidden}\n.lg-brand{width:280px;background:#fff;border-radius:14px;padding:10px 14px}\n.lg-copy h1{color:#fff;font-size:38px;margin:8px 0}.lg-copy p{opacity:.85;font-size:16px;max-width:46ch}\n.lg-steps{margin:14px 0 0;padding-left:20px;display:flex;flex-direction:column;gap:6px;opacity:.95}\n.lg-pic{width:min(360px,70%);margin-top:auto;align-self:flex-end;border-radius:20px;background:#fff;padding:8px}\n.lg-form{display:flex;align-items:center;justify-content:center;padding:32px 20px}\n.lg-box{width:100%;max-width:380px;display:flex;flex-direction:column;gap:14px}\n.lg-mark{width:60px;height:60px}.lg-box h2{font-size:28px}.lg-box p{margin:0}\n.pw{position:relative;display:block}.pw-eye{position:absolute;right:6px;top:50%;transform:translateY(-50%);border:0;background:transparent;font-size:18px;cursor:pointer;padding:8px}\n/* install */\nbody.plain{background:var(--bg)}.install{max-width:900px;margin:0 auto;padding:30px 16px}.inst-logo{width:260px;margin-bottom:10px}.install h1{margin-bottom:14px}\n/* phone + tablet */\n@media (max-width:1100px){.k5{grid-template-columns:repeat(3,1fr)}.vgrid{grid-template-columns:1fr}.how ol.steps{grid-template-columns:1fr 1fr}.bcard{grid-template-columns:1fr auto}.bc-r{grid-column:1/-1}}\n@media (max-width:860px){\n  .shell{display:block}\n  .side{position:fixed;left:0;top:0;bottom:0;width:min(84vw,300px);z-index:60;transform:translateX(-105%);transition:transform .25s;height:100%;padding-top:calc(18px + env(safe-area-inset-top))}\n  body.drawer .side{transform:none}body.drawer{overflow:hidden}\n  .backdrop{display:block;position:fixed;inset:0;background:rgba(13,20,60,.45);z-index:59;opacity:0;pointer-events:none;transition:opacity .25s}body.drawer .backdrop{opacity:1;pointer-events:auto}\n  .mtop{display:flex;align-items:center;gap:10px;position:sticky;top:0;z-index:40;background:var(--navy);color:#fff;padding:8px 10px;padding-top:calc(8px + env(safe-area-inset-top));box-shadow:0 2px 12px rgba(15,31,91,.25)}\n  .mtop img{width:32px;height:32px;background:#fff;border-radius:8px;padding:3px}.ib{width:44px;height:44px;border:0;background:transparent;color:#fff;font-size:22px;border-radius:12px;cursor:pointer}\n  .mt-t{min-width:0;line-height:1.2}.mt-t b{display:block;font-size:15.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mt-t span{font-size:11.5px;opacity:.75}\n  .phead{display:none}.page{padding:14px 14px 100px}.foot{display:none}\n  .tabs{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;position:fixed;left:0;right:0;bottom:0;z-index:50;background:#fff;border-top:1px solid var(--line);padding:4px 4px calc(4px + env(safe-area-inset-bottom));box-shadow:0 -4px 18px rgba(15,31,91,.08)}\n  .tab{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;min-height:54px;color:#6B7290;text-decoration:none;border:0;background:none;font:inherit;cursor:pointer}\n  .tab i{font-style:normal;font-size:19px;width:48px;text-align:center;border-radius:99px;line-height:1.5}.tab span{font-size:11px;font-weight:700}\n  .tab.on{color:var(--red)}.tab.on i{background:#FDE8EB}\n  .tab em{position:absolute;top:2px;left:calc(50% + 8px);font-style:normal;background:var(--red);color:#fff;font-size:10px;font-weight:800;border-radius:99px;padding:0 6px}\n  .kpis,.k3,.k4,.k5{grid-template-columns:1fr 1fr;gap:10px}.kpi b{font-size:24px}\n  .grid2,.choose,.steps3,.fgrid{grid-template-columns:1fr}.groups{grid-template-columns:1fr 1fr}\n  .hero{padding:18px}.hero h2{font-size:21px}.hero-b{width:100%}.hero-b .btn{flex:1}\n  .card{padding:16px}\n  .facts{grid-template-columns:1fr 1fr}\n  .filters .inp,.filters select.inp{flex:1 1 100%}\n  /* list rows become cards */\n  .clist thead{display:none}.clist,.clist tbody{display:block;width:100%}\n  .clist tr{display:grid;grid-template-columns:auto auto 1fr;grid-template-areas:\"ref ref st\" \"emp emp emp\" \"place date cut\" \"type type type\";gap:2px 12px;padding:12px 14px;border-bottom:1px solid var(--line)}\n  .clist tr:has(.c-ck){grid-template-columns:28px auto auto 1fr;grid-template-areas:\"ck ref ref st\" \"ck emp emp emp\" \"ck place date cut\" \"ck type type type\"}\n  .clist td{border:0;padding:0;font-size:14px;min-width:0}\n  .c-ck{grid-area:ck}.c-ref{grid-area:ref}.c-st{grid-area:st;display:flex;flex-wrap:wrap;gap:4px;justify-content:flex-end;white-space:normal}.c-st br{display:none}.c-st .badge+.badge,.c-st .badge{margin-left:4px}\n  .c-emp{grid-area:emp;font-size:15px}.c-emp small{display:inline;margin-left:6px}\n  .c-place{grid-area:place;color:var(--mut);font-size:13px!important}.c-place small{display:none}\n  .c-date{grid-area:date;color:var(--mut);font-size:13px!important}.c-cut{grid-area:cut;color:var(--mut);font-size:13px!important}\n  .c-type{grid-area:type;margin-top:4px}.c-type small.clip{max-width:none}\n  .actbar{position:static;background:none;padding:6px 0 10px}.actbar .btn{flex:1 1 100%}\n  body.login{display:block}.lg-art{padding:22px 18px;gap:14px}.lg-pic,.lg-steps{display:none}.lg-brand{width:210px}.lg-copy h1{font-size:28px}.lg-copy p{font-size:14.5px}\n  .lg-form{padding:24px 18px 40px}\n  .bcard{grid-template-columns:1fr auto;gap:10px}\n}\n@media (max-width:420px){.facts{grid-template-columns:1fr}.tab span{font-size:10.5px}}\n\n/* ===== v2: programs, cut-offs, deadlines, attendance ===== */\n:root{--cap:#D30F26;--capbg:#FDECEE;--sscc:#0E7C86;--ssccbg:#E2F4F5;--ho:#3B3FB6;--hobg:#ECEDFB}\n.hidden{display:none!important}.center{text-align:center}.pad{padding:14px 18px}.inline{display:inline}\n.linkbtn{border:0;background:none;color:var(--blue);font:inherit;font-weight:700;cursor:pointer;padding:0;text-decoration:underline}\n.pb{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.05em;border-radius:6px;padding:2px 8px;vertical-align:middle;text-transform:uppercase}\n.p-cap{--pc:var(--cap);--pcb:var(--capbg)}.p-sscc{--pc:var(--sscc);--pcb:var(--ssccbg)}.p-ho{--pc:var(--ho);--pcb:var(--hobg)}\n.pb.p-cap,.pb.p-sscc,.pb.p-ho{background:var(--pcb);color:var(--pc)}\n.segtabs.big a{padding:10px 16px;font-size:14px}.segtabs.big a small{font-weight:600;opacity:.75}\n/* lanes (home) */\n.lanes{display:grid;gap:16px;margin-bottom:16px}.lanes.two{grid-template-columns:1fr 1fr}\n.lane{background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:var(--sh);padding:18px;display:flex;flex-direction:column;gap:12px;border-top:5px solid var(--lc)}\n.l-cap{--lc:var(--cap);--lcb:var(--capbg)}.l-sscc{--lc:var(--sscc);--lcb:var(--ssccbg)}.l-ho{--lc:var(--ho);--lcb:var(--hobg)}\n.lane-h{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}.lane-h h2{font-size:22px;margin-top:4px}.lane-h p{margin:2px 0 0;color:var(--mut);font-size:13.5px}\n.lane-h .pb{background:var(--lcb);color:var(--lc)}\n.cut{border:1.5px solid var(--line);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px;background:#FBFCFE}\n.cut.open{border-color:color-mix(in srgb,var(--lc) 35%,#fff);background:color-mix(in srgb,var(--lc) 4%,#fff)}.cut.closed{opacity:.85}\n.cut.soon{border-color:#F2B33D;background:#FFFBF0}\n.cut-h{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap}.cut-h small{font-size:10.5px;font-weight:800;letter-spacing:.1em;color:var(--lc)}.cut-h b{display:block;font-size:17px;color:var(--navy)}\n.due{font-size:12.5px;font-weight:800;background:#fff;border:1px solid var(--line);border-radius:99px;padding:5px 11px;white-space:nowrap}\n.due.warn{background:#FEF3DC;border-color:#F2D58F;color:#8A5A00}.due.over{background:#FDECEE;border-color:#F3B3BB;color:var(--red2)}\n.cut-m{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:4px 22px}.cut-m b{display:block;font-size:22px;color:var(--navy);line-height:1.1}.cut-m b.hot{color:var(--red)}.cut-m span{font-size:12px;color:var(--mut)}\n.prog{height:8px;border-radius:99px;background:#EEF1F6;overflow:hidden}.prog i{display:block;height:100%;background:var(--lc,var(--green));border-radius:99px;transition:width .4s}.prog.big{height:12px;margin:6px 0 12px}\n.okline{font-weight:700;color:var(--green);font-size:14px}\n.decl{margin:0;background:var(--greenbg);border-radius:10px;padding:10px 12px;font-size:14px}\n.mini small{font-size:11px;font-weight:800;letter-spacing:.06em;color:var(--mut);text-transform:uppercase}\n.mbars{display:flex;gap:8px;align-items:flex-end;height:90px;margin-top:6px}.mbars>div{flex:1;display:flex;flex-direction:column;align-items:center;height:100%;justify-content:flex-end;gap:3px}\n.mbars i{display:flex;align-items:flex-end;width:100%;max-width:34px;background:color-mix(in srgb,var(--lc) 25%,#fff);border-radius:6px 6px 2px 2px;overflow:hidden}.mbars em{display:block;width:100%;background:var(--lc)}.mbars span{font-size:10.5px;color:var(--mut);white-space:nowrap}\n.attlink{display:flex;align-items:center;gap:12px;text-decoration:none;color:var(--ink);background:linear-gradient(90deg,var(--capbg),#fff);border:1px solid #F3C6CC;border-radius:14px;padding:12px 14px}\n.attlink:hover{box-shadow:0 6px 18px rgba(211,15,38,.12)}.attlink.off{opacity:.65;background:#F6F7FB;border-color:var(--line)}\n.attlink .ai{font-size:24px}.attlink div{flex:1}.attlink b{display:block}.attlink em{font-style:normal;color:var(--red);font-weight:800}.attlink>span:last-child{font-size:20px;color:var(--cap)}\ndetails.how summary{cursor:pointer;list-style:none}details.how summary::-webkit-details-marker{display:none}details.how summary h3:after{content:\" ▾\";color:var(--mut)}details.how[open] summary{margin-bottom:8px}\n/* choose */\n.ch-top{display:flex;gap:14px;align-items:center}\n.ch-progs{display:flex;flex-direction:column;gap:10px;margin-top:6px}\n.cp{border-radius:12px;padding:12px 14px;background:var(--pcb);border-left:4px solid var(--pc);display:flex;flex-direction:column;gap:2px}\n.cp b{color:var(--pc);font-size:15px}.cp span{font-size:13.5px;color:#3C4660}.cp em{font-style:normal;font-size:12.5px;font-weight:700;color:#3C4660}.cp i{font-style:normal;font-size:12.5px;color:var(--pc);font-weight:700}\n.ch-f b{font-size:15px}.ch-f span b{font-size:16px;color:var(--navy)}\n/* raise */\n.progpick{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px}\n.pp{flex-direction:row;align-items:flex-start;gap:12px;background:#fff;border:2px solid var(--line);border-radius:14px;padding:14px 16px;cursor:pointer;font-weight:500;transition:border-color .15s,box-shadow .15s}\n.pp input{accent-color:var(--pc);width:20px;height:20px;margin-top:2px;flex:none}.pp b{display:block;color:var(--pc);font-size:16px}.pp small{font-size:12.5px}\n.pp:has(input:checked){border-color:var(--pc);background:var(--pcb);box-shadow:0 4px 14px color-mix(in srgb,var(--pc) 18%,transparent)}\n.pgroups{display:flex;flex-direction:column;gap:10px;margin-top:12px}\n.pgrp{border:1.5px solid #C9DAF6;background:#F7FAFF;border-radius:12px;padding:10px 12px}.pgrp.closed{border-color:#F3B3BB;background:#FFF6F7}\n.pg-h{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:13.5px}.pg-h b{color:var(--navy)}.pg-h span{color:var(--mut);font-weight:700;font-size:12.5px}.pgrp.closed .pg-h span{color:var(--red2)}\n.pgrp .chips{margin-top:8px}\n.openlist{margin-top:12px;font-size:13px;color:var(--mut);display:flex;gap:6px 10px;flex-wrap:wrap;align-items:baseline}.openlist b{color:#3C4660}\n.openlist span{background:#F3F5FA;border-radius:8px;padding:3px 9px;color:var(--navy);font-weight:700}.openlist span small{display:inline;font-weight:600;margin-left:4px}.openlist span.no{background:#FDECEE;color:var(--red2)}\n/* attendance */\n.att-hero{background:linear-gradient(110deg,#7D0A18,#B30E22 60%,#D30F26)}\n.afilter{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px;position:sticky;top:0;z-index:6;background:var(--bg);padding:6px 0}\n.afilter button{border:1px solid var(--line);background:#fff;border-radius:99px;padding:8px 14px;font:inherit;font-weight:700;font-size:13.5px;color:#3C4660;cursor:pointer}\n.afilter button b{margin-left:4px;color:var(--mut)}.afilter button.on{background:var(--navy);border-color:var(--navy);color:#fff}.afilter button.on b{color:#C9D2F5}\n.afilter .inp{flex:1 1 200px;width:auto;min-height:40px}\n.emps{display:flex;flex-direction:column;gap:14px}\n.ecard{background:#fff;border:1px solid var(--line);border-radius:16px;box-shadow:var(--sh);overflow:hidden}\n.ecard header{display:flex;gap:12px;align-items:center;padding:12px 16px;border-bottom:1px solid var(--line);flex-wrap:wrap}\n.av.sm{width:38px;height:38px;font-size:16px}.en{flex:1;min-width:160px}.en b{display:block;color:var(--navy)}\n.esum{display:flex;gap:6px;flex-wrap:wrap}.esum span{font-size:12px;font-weight:800;border-radius:99px;padding:3px 9px;background:#EEF0F6;color:#4B5470}\n.esum .bad{background:#FDECEE;color:var(--red2)}.esum .warn{background:var(--amberbg);color:#8A5A00}.esum .ok{background:var(--greenbg);color:var(--green)}\n.t.at td{padding:8px 10px;font-size:13.5px;vertical-align:middle}.t.at td.sm,.t td.sm{font-size:12.5px;color:#4B5470}\n.t.at tr.check td{background:#FFFBF2}.t.at td.miss{color:var(--red);font-weight:800}\n.t.at sup{font-size:9.5px;color:var(--mut)}\n.flags{min-width:150px}.fl{display:inline-block;font-size:11.5px;font-weight:800;border-radius:6px;padding:2px 7px;margin:1px 2px 1px 0;text-decoration:none}\n.f-nolog,.f-onelog,.f-absent{background:#FDECEE;color:var(--red2)}.f-late,.f-ut,.f-half{background:var(--amberbg);color:#8A5A00}.f-paid{background:#EEE9FB;color:var(--violet)}\n.f-ok{background:var(--greenbg);color:var(--green)}.f-raised{background:var(--bluebg);color:var(--blue)}\n.tags{display:block;font-size:11px;color:var(--mut);margin-top:2px;max-width:280px}\n.erow{display:flex;justify-content:flex-end;align-items:center;gap:10px;padding:10px 16px;background:#FAFBFE;border-top:1px solid var(--line);flex-wrap:wrap}\n.pick{width:18px;height:18px;accent-color:var(--red)}\n/* attendance upload */\n.drop{display:flex;flex-direction:column;align-items:center;gap:4px;border:2px dashed #C9D2EA;border-radius:16px;padding:26px;background:#FAFBFE;cursor:pointer;text-align:center;margin:10px 0;font-weight:500}\n.drop.over{border-color:var(--blue);background:var(--bluebg)}.drop input{display:none}.drop .di{font-size:26px;color:var(--blue)}.drop b{color:var(--navy);font-size:15px}\n.progress{flex:1;min-width:200px;height:10px;background:#EEF1F6;border-radius:99px;overflow:hidden}.progress i{display:block;height:100%;width:0;background:var(--green);transition:width .3s}\n/* deadlines */\n.dlrule{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0}.dlrule .inp.sm{width:auto;min-width:80px}\n.t.dl td{vertical-align:middle}.t.dl tr.curr td{background:#F7FAFF}.t.dl tr.sel td:first-child{box-shadow:inset 3px 0 0 var(--red)}.t.dl .inp{max-width:230px}\n.ch.pad{margin:0;border-bottom:1px solid var(--line)}\n.wholist{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px}\n.wholist li{border:1px solid var(--line);border-radius:10px;padding:9px 12px;display:flex;flex-direction:column}.wholist li b{font-size:14px}.wholist li span{font-size:12.5px;color:var(--mut)}.wholist li em{color:var(--amber);font-style:normal;font-weight:800}\n.groups.three{grid-template-columns:repeat(3,1fr)}a.gbox{text-decoration:none;color:inherit}\n.bcard.b-cap{border-left-color:var(--cap)}.bcard.b-sscc{border-left-color:var(--sscc)}.bcard.b-ho{border-left-color:var(--ho)}\n/* login program cards */\n.lg-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:18px}\n.lg-cards div{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;padding:10px 12px}.lg-cards b{display:block;font-size:14px}.lg-cards span{font-size:12px;opacity:.85}\n@media (max-width:1100px){.lanes.two{grid-template-columns:1fr}}\n@media (max-width:860px){\n  .progpick{grid-template-columns:1fr}.cut-m{grid-template-columns:repeat(3,1fr);gap:4px 10px}.cut-m b{font-size:19px}\n  .lane{padding:14px;border-radius:16px}.lane-h h2{font-size:19px}\n  .afilter{overflow-x:auto;flex-wrap:nowrap;top:58px;padding:8px 0}.afilter button{white-space:nowrap}.afilter .inp{min-width:160px}\n  .groups.three{grid-template-columns:1fr}.lg-cards{grid-template-columns:1fr 1fr 1fr;gap:6px}.lg-cards div{padding:8px}\n  .t.at thead{display:none}.t.at,.t.at tbody{display:block}\n  .t.at tr{display:grid;grid-template-columns:auto 1fr auto auto;grid-template-areas:\"ck dt in out\" \"ck sh sh sh\" \"ck nums nums nums\" \"ck fl fl fl\";gap:2px 10px;padding:10px 12px;border-bottom:1px solid #EEF0F5}\n  .t.at td{border:0;padding:0!important}\n  .t.at td:nth-child(1){grid-area:ck}.t.at td:nth-child(2){grid-area:dt}.t.at td:nth-child(3){grid-area:sh}.t.at td:nth-child(4){grid-area:in}.t.at td:nth-child(5){grid-area:out}\n  .t.at td:nth-child(6),.t.at td:nth-child(7),.t.at td:nth-child(8),.t.at td:nth-child(9){display:none}.t.at td:nth-child(10){grid-area:fl}\n  .t.at td:nth-child(4):before{content:\"In \";color:var(--mut);font-weight:500;font-size:11px}.t.at td:nth-child(5):before{content:\"Out \";color:var(--mut);font-weight:500;font-size:11px}\n  .wholist{grid-template-columns:1fr}\n  .t.dl thead{display:none}.t.dl,.t.dl tbody,.t.dl tr,.t.dl td{display:block;width:100%}.t.dl tr{padding:12px 14px;border-bottom:1px solid var(--line)}.t.dl tr.sel{border-left:4px solid var(--red)}.t.dl tr.sel td:first-child{box-shadow:none}.t.dl td{border:0;padding:3px 0}.t.dl td.c{display:inline-block;width:auto;margin-right:14px}.t.dl td.c:before{content:attr(data-l)}\n}\n\n/* HR attendance summary inside Raise */\n.attsum{border-top:5px solid var(--cap);padding:0;overflow:hidden}\n.as-h{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;padding:16px 18px;background:linear-gradient(90deg,var(--capbg),#fff)}\n.as-h h3{font-size:18px;margin:2px 0}.as-h p{margin:0}\n.as-wk{display:flex;gap:6px;flex-wrap:wrap}.as-wk button,.pill{border:1px solid var(--line);background:#fff;border-radius:99px;padding:7px 12px;font:inherit;font-size:13px;font-weight:700;color:#3C4660;cursor:pointer}\n.as-wk button.on{background:var(--cap);border-color:var(--cap);color:#fff}\n.as-sec{border-top:1px solid var(--line)}\n.as-st{font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--cap);padding:12px 18px 6px}\n.as-st span{text-transform:none;letter-spacing:0;font-weight:500}\n.as-info{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px 16px;margin:0;padding:4px 18px 14px}\n.as-info dt{font-size:11px;font-weight:700;color:var(--mut)}.as-info dd{margin:0;font-weight:700;color:var(--navy);font-size:14px;overflow-wrap:anywhere}\n.as-tw{max-height:none}\n.as-t{font-size:12.5px}.as-t th{font-size:11px;white-space:nowrap;padding:8px}.as-t td{padding:8px;white-space:nowrap;vertical-align:middle}\n.as-t td.tg{white-space:normal;min-width:220px;color:var(--mut)}\n.as-t tr.can{cursor:pointer}.as-t tr.can:hover td{background:#F2F6FF}\n.as-t tr.check td{background:#FFFBF0}.as-t tr.rest td{color:#9AA2BA}\n.as-t tr.on td{background:#E6EFFC!important;box-shadow:inset 0 1px 0 #9DB8F2,inset 0 -1px 0 #9DB8F2}.as-t tr.on td:first-child{box-shadow:inset 4px 0 0 var(--blue),inset 0 1px 0 #9DB8F2,inset 0 -1px 0 #9DB8F2}\n.as-t .tick{display:inline-flex;width:24px;height:24px;border-radius:50%;background:var(--blue);color:#fff;font-weight:800;align-items:center;justify-content:center}\n.as-t .add{display:inline-flex;width:24px;height:24px;border-radius:50%;border:1.5px dashed #9AA2BA;color:#6B7290;font-weight:800;align-items:center;justify-content:center}\n.as-t tr.no .add{display:none}\n.as-tot{display:grid;grid-template-columns:repeat(8,1fr);gap:8px;padding:4px 18px 16px}\n.as-tot div{background:#F6F7FB;border-radius:10px;padding:8px 10px}.as-tot b{display:block;font-size:18px;color:var(--navy)}.as-tot span{font-size:11.5px;color:var(--mut)}\n.as-tot .bad{background:#FDECEE}.as-tot .bad b{color:var(--red2)}.as-tot .warn{background:var(--amberbg)}.as-tot .warn b{color:#8A5A00}\n@media (max-width:860px){.as-info{grid-template-columns:1fr 1fr}.as-tot{grid-template-columns:repeat(4,1fr)}.as-h{padding:14px}.as-st{padding:12px 14px 6px}}\n/* ===== web (GitHub Pages + Supabase) ===== */\n.boot{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:var(--mut)}.boot img{width:64px;height:64px;animation:pulse 1.4s ease-in-out infinite}\n@keyframes pulse{50%{opacity:.5;transform:scale(.95)}}\n.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--navy);color:#fff;border-radius:12px;padding:12px 18px;font-weight:600;font-size:14.5px;z-index:200;box-shadow:0 10px 30px rgba(15,31,91,.3);max-width:min(560px,calc(100vw - 24px))}\n.toast.bad{background:var(--red2)}.toast.hidden{display:none}\n.busyov{position:fixed;inset:0;background:rgba(243,245,250,.78);backdrop-filter:blur(2px);z-index:150;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-weight:700;color:var(--navy)}\n.busyov.hidden{display:none}.busyov .progress{width:min(320px,80vw);flex:none}\n.spin{width:42px;height:42px;border-radius:50%;border:4px solid #D6DCEB;border-top-color:var(--red);animation:sp 0.8s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}\n.alert.info{background:var(--bluebg);border-color:#C9DAF6}\np.pad{padding:14px 18px;margin:0}\n@media (max-width:860px){.toast{bottom:76px}}\n.grid2{align-items:start}\n.t.ulog td{vertical-align:middle}.t.ulog .inp.sm{min-width:170px}.t.ulog .pw .inp{padding-right:36px}.t.ulog .pw-eye{font-size:14px;padding:4px}\n@media (max-width:860px){.t.ulog thead{display:none}.t.ulog,.t.ulog tbody,.t.ulog tr,.t.ulog td{display:block;width:100%}.t.ulog tr{padding:12px 14px;border-bottom:1px solid var(--line)}.t.ulog td{border:0;padding:4px 0}.t.ulog .inp.sm{width:100%}}\n\n/* K-Pay branding */\n.lg-art .kick{color:#8FD3FF}\n.lg-name{font-size:56px!important;letter-spacing:-.02em;line-height:1}\n.lg-tag{font-size:22px;font-weight:800;color:#8FD3FF;margin-top:6px}\n.lg-sub{font-size:16px;font-weight:700;color:#fff;opacity:.92;margin:4px 0 6px;letter-spacing:.01em}\n.btn.kpay{background:#1E6FE6;border-color:#1E6FE6;color:#fff;gap:12px;box-shadow:0 8px 20px rgba(30,111,230,.28)}\n.btn.kpay:hover{background:#1559C2}\n.btn.kpay:disabled{opacity:.75}\n.btn-logo{background:#fff;border-radius:99px;padding:3px 8px;display:inline-flex;align-items:center}\n.btn-logo img{height:30px;width:auto;display:block}\n@media(max-width:860px){.lg-name{font-size:42px!important}.lg-tag{font-size:18px}}\nbody.login #root{display:grid;grid-template-columns:1.1fr 1fr;min-height:100vh;grid-column:1/-1}\n@media(max-width:860px){body.login #root{display:block}}\n/* K-Pay sign-in panel (Payroll Support format) */\n.lg-art{justify-content:flex-start}\n.lg-brand{width:min(420px,80%);padding:18px 22px;border-radius:22px;box-shadow:0 12px 30px rgba(0,0,0,.18)}\n.lg-copy{margin:auto 0}\n.lg-art .kick{color:#FFD23F;font-size:13px}\n.lg-pills{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px;max-width:640px}\n.lg-pills span{border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08);color:#fff;border-radius:99px;padding:8px 16px;font-weight:700;font-size:14.5px}\n@media(max-width:860px){.lg-brand{width:230px;padding:10px 14px;border-radius:14px}.lg-copy{margin:0}.lg-pills{gap:7px;margin-top:14px}.lg-pills span{padding:6px 12px;font-size:12.5px}}\n/* K-Pay centered name */\n.lg-art{align-items:center;text-align:center}\n.lg-brand{align-self:center}\n.lg-copy{margin:auto;display:flex;flex-direction:column;align-items:center;padding-bottom:6vh}\n.lg-name{font-size:84px!important;margin:10px 0 4px!important;text-shadow:0 6px 24px rgba(0,0,0,.25)}\n.lg-tag{font-size:26px}\n.lg-sub{font-style:italic;font-weight:600;font-size:17px;opacity:.95}\n.lg-copy .kick{letter-spacing:.18em}\n@media(max-width:860px){.lg-name{font-size:52px!important}.lg-tag{font-size:19px}.lg-sub{font-size:14.5px}.lg-copy{padding-bottom:0}}\n\n/* ===== K-Pay v2 ===== */\n.ch-card.cap{--cc:var(--cap)}.ch-card.sscc{--cc:var(--sscc,#1C64C2)}\n.row.spread{justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap}\n.lanes.three{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:16px}\n@media (max-width:1200px){.lanes.three{grid-template-columns:1fr}}\n.badge.rr{background:#FFF1E0;color:#B25B00;border:1px solid #F5C78E}\n.k-don{--kc:var(--green);--kc2:var(--green)}\n.pill.hot{background:var(--amberbg);border-color:#F2D08A;color:var(--amber);cursor:default;padding:3px 10px;font-size:12px}\n/* station overview */\n.ov-hero{display:grid;grid-template-columns:1fr auto;gap:18px;align-items:center;background:linear-gradient(135deg,#0F1F5B,#22349A);color:#fff;border-radius:20px;padding:22px 24px;margin-bottom:16px;box-shadow:var(--sh)}\n.ov-hero.p-sscc{background:linear-gradient(135deg,#0B4F57,#0E7C86)}\n.ov-hero .kick{color:#FFD23F}.ov-hero h2{color:#fff;font-size:30px;margin:4px 0}.ov-hero p{margin:0;opacity:.85}\n.ov-cuts{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end}\n.ov-cut{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:4px;min-width:220px}\n.ov-cut small{font-size:11px;letter-spacing:.12em;opacity:.8;font-weight:800}.ov-cut b{font-size:16px}.ov-cut .due{font-size:13px;opacity:.9}\n.ov-cut.soon{border-color:#FFD23F}.ov-cut .okline,.ov-cut .decl{font-size:13px;color:#BDF5D3}.ov-cut .linkbtn{color:#fff}\n.btn.light{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.4);color:#fff}\n.mods{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;margin-bottom:16px}\n.mod{display:flex;flex-direction:column;gap:6px;text-decoration:none;color:var(--ink);background:#fff;border:1px solid var(--line);border-radius:16px;padding:18px;box-shadow:var(--sh);transition:transform .15s,box-shadow .15s;border-left:5px solid var(--mc,var(--navy))}\n.mod:hover{transform:translateY(-2px);box-shadow:0 10px 26px rgba(15,31,91,.12)}\n.mod i{font-style:normal;font-size:24px;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:var(--mcb,#EEF0F8)}\n.mod b{font-size:16px}.mod span{color:var(--mut);font-size:13px}\n.m-emp{--mc:#1C64C2;--mcb:#E6EFFC}.m-att{--mc:#5B3CC4;--mcb:#EEE9FB}.m-raise{--mc:var(--red);--mcb:#FDE7EA}.m-mine{--mc:var(--green);--mcb:var(--greenbg)}\n@media (max-width:860px){.ov-hero{grid-template-columns:1fr;padding:18px}.ov-cuts{justify-content:flex-start}.ov-cut{min-width:0;flex:1}.ov-hero h2{font-size:24px}}\n/* payroll concerns tabs */\n.ctabs{display:flex;gap:6px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:5px;margin-bottom:14px;overflow-x:auto;box-shadow:var(--sh)}\n.ctabs a{flex:1;white-space:nowrap;text-align:center;text-decoration:none;font-weight:800;font-size:14px;color:#3C4660;padding:10px 14px;border-radius:10px}\n.ctabs a i{font-style:normal;margin-right:6px}.ctabs a.on{background:var(--navy);color:#fff}\n/* raise: date + description rows */\n.drows{display:flex;flex-direction:column;gap:10px;margin-bottom:12px}\n.drow{display:grid;grid-template-columns:34px 190px 1fr 38px;gap:10px;align-items:start;background:#F8F9FC;border:1px solid var(--line);border-radius:12px;padding:10px}\n.dr-n{width:30px;height:30px;border-radius:50%;background:var(--navy);color:#fff;display:grid;place-items:center;font-weight:800;margin-top:22px}\n.drow label{font-size:12.5px;font-weight:700;color:#3C4660;display:flex;flex-direction:column;gap:4px}.drow small{color:var(--mut);font-weight:600}\n.drow textarea{resize:vertical;min-height:44px}\n.dr-x{margin-top:22px;width:36px;height:36px;border-radius:10px;border:1px solid var(--line);background:#fff;font-size:20px;color:var(--red);cursor:pointer}.dr-x:disabled{opacity:.3;cursor:default}\n#cutinfo b.bad{color:var(--red)}\n@media (max-width:700px){.drow{grid-template-columns:30px 1fr 36px}.dr-d{grid-column:2}.dr-t{grid-column:2}.dr-x{grid-row:1;grid-column:3}.dr-n{margin-top:20px}}\n.as-week{border-top:1px solid var(--line);padding-top:12px;margin-top:12px}\n.as-wh{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:8px}\n.as-pick{display:flex;gap:8px;align-items:center;font-size:13px;font-weight:700;color:#3C4660}\n/* my concerns */\n.dlist{margin:0;padding:0;list-style:none;font-size:13px}.dlist li{margin:1px 0}.dlist b{color:var(--navy)}\ntd.acts .btn{margin:2px 0}\n.ditems td{vertical-align:top}\n/* edit blueprint */\n.diff{margin-top:6px;display:flex;flex-direction:column;gap:6px}\n.df{background:#F8F9FC;border:1px solid var(--line);border-radius:10px;padding:8px 10px;font-size:13px}.df>b{display:block;margin-bottom:4px;font-size:12px;color:var(--mut);text-transform:uppercase;letter-spacing:.06em}\n.df-2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.df-2 small{display:block;font-weight:800;color:var(--mut);margin-bottom:2px}.df-2 p{margin:0 0 2px}\n.df .gone{background:#FDE7EA;color:#9B1020;text-decoration:line-through;border-radius:4px;padding:0 3px}\n.df .new{background:#E4F3EA;color:#14603A;border-radius:4px;padding:0 3px}\n.df-2 p.gone,.df-2 p.new{display:block}\n@media (max-width:600px){.df-2{grid-template-columns:1fr}}\n/* modal */\ndialog.kmodal{border:0;border-radius:18px;padding:22px;width:min(520px,94vw);box-shadow:0 20px 60px rgba(15,31,91,.35)}\ndialog.kmodal::backdrop{background:rgba(15,31,91,.45)}\ndialog.kmodal h3{margin:0 0 8px}.km-x{position:absolute;right:12px;top:10px}.km-x button{border:0;background:none;font-size:24px;cursor:pointer;color:var(--mut)}\n.attp{margin-bottom:12px}.attp .ch{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:8px 0}\n.ov-cut small{color:#FFD23F;opacity:1}\n.ov-cut .due{background:none;border:0;color:#fff;padding:0;font-weight:700;box-shadow:none}\n.as-week .as-wh{padding:0 18px}.as-week .as-tw{border-top:1px solid var(--line)}\n.attsum>.alert{margin:10px 18px}\n.df-2 p{padding:1px 4px;border-radius:4px}\n/* v3: manual cut-offs, employee list, date + tagging rows */\n.cutform{display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) auto;gap:10px;align-items:end}\n.cutform label{display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:700;color:#3C4660}\n@media (max-width:900px){.cutform{grid-template-columns:1fr 1fr}.cutform .btn{grid-column:1/-1}}\ntable.dl input.inp.sm{min-width:0;width:100%}\n.empcard{display:flex;gap:14px;align-items:center}.empcard h2{margin:0;font-size:22px}.empcard p{margin:2px 0 0}.empcard .btn{margin-left:auto}\n.empcard .av{width:48px;height:48px;border-radius:50%;background:var(--navy);color:#fff;display:grid;place-items:center;font-weight:800;font-size:20px;flex:none}\n.drow.v3{grid-template-columns:34px 200px 1fr 38px}.dr-sp{display:block;margin-top:6px}\n@media (max-width:700px){.drow.v3{grid-template-columns:30px 1fr 36px}.empcard{flex-wrap:wrap}.empcard .btn{margin-left:0}}\ntable.elist td{vertical-align:middle}.cutban{margin-bottom:14px}\n/* ===== v4 ===== */\n:root{--rp-red:#E8112D;--rp-blue:#1B2F7E;--rp-yel:#FFD200}\n/* Sign-in button: Rephil red · blue · yellow */\n.btn.kpay{position:relative;overflow:hidden;isolation:isolate;background:var(--rp-blue);border:0;color:#fff;min-height:58px;border-radius:99px;gap:12px;font-size:17px;letter-spacing:.02em;\n  box-shadow:0 10px 26px rgba(232,17,45,.28),0 4px 10px rgba(27,47,126,.35),inset 0 0 0 2px rgba(255,255,255,.18);transition:transform .18s,box-shadow .18s}\n.btn.kpay:hover{transform:translateY(-2px);filter:none;background:var(--rp-blue);box-shadow:0 16px 34px rgba(232,17,45,.34),0 6px 14px rgba(27,47,126,.4),inset 0 0 0 2px rgba(255,210,0,.6)}\n.btn.kpay:active{transform:translateY(0) scale(.99)}\n.kp-bg{position:absolute;inset:0;z-index:-1;pointer-events:none}\n.kp-bg i{position:absolute;display:block}\n.kp-red{left:-16%;top:-60%;width:64%;height:220%;background:var(--rp-red);border-radius:50%;transform:rotate(-18deg);transition:transform .5s}\n.btn.kpay:hover .kp-red{transform:rotate(-12deg) translateX(6%)}\n.kp-sun{left:6px;top:50%;width:88px;height:88px;margin-top:-44px;background:repeating-conic-gradient(var(--rp-yel) 0 9deg,transparent 9deg 30deg);border-radius:50%;opacity:.35;animation:kpspin 14s linear infinite;\n  -webkit-mask:radial-gradient(circle,transparent 18px,#000 19px);mask:radial-gradient(circle,transparent 18px,#000 19px)}\n.kp-shine{top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-20deg);animation:kpshine 3.6s ease-in-out infinite}\n.btn.kpay .btn-logo{background:#fff;border-radius:99px;padding:4px 10px;box-shadow:0 2px 8px rgba(0,0,0,.18)}\n.btn.kpay .btn-logo img{height:32px}\n.kp-t{font-weight:800;text-shadow:0 1px 2px rgba(0,0,0,.25)}\n.kp-go{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--rp-yel);color:var(--rp-blue);font-size:15px;font-weight:900;transition:transform .2s}\n.btn.kpay:hover .kp-go{transform:translateX(3px)}\n.btn.kpay.busy .kp-go{animation:kpspin 1s linear infinite}\n.btn.kpay:disabled{opacity:1;cursor:progress}\n@keyframes kpspin{to{transform:rotate(360deg)}}\n@keyframes kpshine{0%,55%{left:-60%}100%{left:130%}}\n.lg-art::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:8px;background:linear-gradient(90deg,var(--rp-red) 0 33.3%,var(--rp-blue) 33.3% 66.6%,var(--rp-yel) 66.6%)}\n/* greeting splash */\n.welcome{position:fixed;inset:0;z-index:200;display:grid;place-items:center;background:radial-gradient(circle at 30% 20%,rgba(232,17,45,.35),transparent 50%),linear-gradient(150deg,#0F1F5B,#22349A);animation:wlin .35s ease-out;cursor:pointer}\n.welcome.out{animation:wlout .55s ease-in forwards}\n.wl-card{position:relative;text-align:center;color:#fff;padding:30px 36px;max-width:90vw}\n.wl-card img{width:150px;background:#fff;border-radius:99px;padding:8px 16px;box-shadow:0 10px 30px rgba(0,0,0,.3);position:relative;z-index:1;animation:wlpop .6s cubic-bezier(.2,1.4,.4,1)}\n.wl-card small{display:block;color:#FFD23F;font-weight:800;letter-spacing:.14em;text-transform:uppercase;margin-top:22px;font-size:12px}\n.wl-card h2{color:#fff;font-size:clamp(30px,6vw,52px);font-weight:600;margin:8px 0 6px;line-height:1.12;animation:wlup .6s .1s both}\n.wl-card h2 b{font-weight:800;background:linear-gradient(90deg,#fff,#FFD23F);-webkit-background-clip:text;background-clip:text;color:transparent}\n.wl-card p{opacity:.8;margin:0;animation:wlup .6s .2s both}\n.wl-sun{position:absolute;left:50%;top:-30px;width:300px;height:300px;margin-left:-150px;border-radius:50%;background:repeating-conic-gradient(rgba(255,210,0,.32) 0 8deg,transparent 8deg 30deg);animation:kpspin 18s linear infinite;\n  -webkit-mask:radial-gradient(circle,transparent 60px,#000 61px,transparent 70%);mask:radial-gradient(circle,transparent 60px,#000 61px,transparent 70%)}\n@keyframes wlin{from{opacity:0}}@keyframes wlout{to{opacity:0;visibility:hidden}}\n@keyframes wlpop{from{transform:scale(.4);opacity:0}}@keyframes wlup{from{transform:translateY(14px);opacity:0}}\n.ov-hero h2.greet{font-size:30px}\n.phead h1{background:linear-gradient(90deg,var(--navy),#2B47C4);-webkit-background-clip:text;background-clip:text;color:transparent}\n.side .brand{position:relative}\n.side .brand::after{content:\"\";position:absolute;left:14px;right:14px;bottom:-1px;height:3px;border-radius:3px;background:linear-gradient(90deg,var(--rp-red) 0 33.3%,#3B5BDB 33.3% 66.6%,var(--rp-yel) 66.6%)}\n#pg{animation:pgin .25s ease-out}@keyframes pgin{from{opacity:0;transform:translateY(6px)}}\n.kpi{transition:transform .15s,box-shadow .15s}a.kpi:hover{transform:translateY(-2px)}\n/* payroll cut-off chips */\n.paypill{display:inline-block;background:#EAF1FF;color:#1A3E9C;border:1px solid #CFDCFA;border-radius:99px;padding:3px 10px;font-weight:800;font-size:12.5px;white-space:nowrap}\n.paypill.old{background:#FFF6DA;color:#7A5300;border-color:#F2DC92}\n.paychip{display:inline-block;background:#EAF1FF;color:#1A3E9C;border-radius:99px;padding:0 8px;font-weight:800}\n.paychips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.paychips span{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:99px;padding:4px 12px;font-size:13px}\n.c-cut b{display:block}\n/* raise: split preview + duplicate warning */\n.split{margin-top:12px}.sp-h{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:8px}.sp-h b{color:var(--navy)}\n.sp-list{display:flex;flex-direction:column;gap:8px}\n.sp-c{display:flex;gap:10px;align-items:flex-start;background:linear-gradient(90deg,#F2F6FF,#fff);border:1px solid #D7E2FB;border-left:4px solid #1E6FE6;border-radius:12px;padding:10px 12px}\n.sp-c:nth-child(2){border-left-color:var(--rp-red)}.sp-c:nth-child(3){border-left-color:#E0A800}\n.sp-c i{font-style:normal;width:26px;height:26px;border-radius:50%;background:var(--navy);color:#fff;display:grid;place-items:center;font-weight:800;font-size:13px;flex:none}\n.sp-c b{display:block;font-size:14px}.sp-c span{font-size:13px;color:var(--mut)}\n.drow.has-dup{border-color:#F3B3BB;background:#FFF5F6}.drow.has-bad{border-color:#F2D58F;background:#FFFBEF}\n.dr-warn{grid-column:1/-1;font-size:13px;font-weight:700;color:var(--red2);background:#FDECEE;border-radius:9px;padding:7px 10px;animation:shake .35s}\n.drow.has-bad .dr-warn{color:#8A5A00;background:var(--amberbg)}\n@keyframes shake{25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}\n/* My Concerns: one section per cut-off */\n.cutsec{background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:var(--sh);margin-bottom:18px;overflow:hidden}\n.cutsec.open{border-color:#BFD2FA}\n.cs-h{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:flex-start;padding:16px 18px;background:linear-gradient(120deg,#F7F9FF,#fff 60%);border-bottom:1px solid var(--line);position:relative}\n.cs-h::before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:5px;background:linear-gradient(var(--rp-red),#1E6FE6,var(--rp-yel))}\n.cs-t small{font-weight:800;letter-spacing:.12em;color:var(--red);font-size:11px}.cutsec.open .cs-t small{color:#1E7A4C}\n.cs-t h3{font-size:21px;margin:2px 0 4px}\n.cs-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}\n.cs-acts{display:flex;flex-wrap:wrap;gap:8px;align-items:center}\n.btn.sendbtn{background:linear-gradient(90deg,var(--rp-red),#B50C20);color:#fff;border:0}\n.pad{padding:0 18px 12px}\n/* admin: HDI codes */\n.hdi{display:inline-block;background:var(--navy);color:#fff;font-weight:800;font-size:12px;letter-spacing:.05em;border-radius:7px;padding:2px 8px;margin-right:6px}\n.hdichips{display:flex;gap:8px;overflow-x:auto;margin-bottom:12px;padding-bottom:2px;scrollbar-width:none}\n.hdichips a{display:flex;flex-direction:column;align-items:center;min-width:76px;text-decoration:none;background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px 12px;color:var(--navy)}\n.hdichips a b{font-size:14px}.hdichips a small{font-weight:800;font-size:12px}\n.hdichips a.on{background:var(--navy);color:#fff;border-color:var(--navy)}.hdichips a.on small{color:#C9D2F5}\n.st-l{align-self:center;font-size:12px;font-weight:800;color:var(--mut);text-transform:uppercase;letter-spacing:.08em;margin-right:2px}\ntable.grouped tr.gh-hdi td,.hrt tr.gh-hdi td{background:linear-gradient(90deg,#E9EEFC,#F7F9FF);border-top:2px solid #C9D6F6;padding:9px 12px;font-size:14px;color:var(--navy)}\ntr.gh-hdi em,tr.gh-pay em{font-style:normal;margin-left:8px;background:#fff;border-radius:99px;padding:1px 9px;font-weight:800;font-size:12px;color:var(--navy);border:1px solid #D3DCF5}\ntable.grouped tr.gh-pay td{background:#FBFCFF;padding:6px 12px 6px 34px;font-size:12.5px;color:#4B5470;font-weight:600}\ntr.is-test td{background:#FFFDF2}\n.badge.tst{background:#FFF1B8;color:#7A5A00}\n.t td.ml{white-space:pre-line}\ntable.mx td,table.mx th{text-align:center}table.mx td:first-child,table.mx th:first-child{text-align:left}\ntable.mx th small{font-weight:600;letter-spacing:0;text-transform:none}\na.mxn{display:inline-grid;place-items:center;min-width:32px;height:28px;border-radius:8px;background:#EAF1FF;color:#1A3E9C;font-weight:800;text-decoration:none}\na.mxn:hover{background:var(--navy);color:#fff}\n.tagfix{display:flex;flex-direction:column;gap:8px;background:#F8F9FC;border:1px solid var(--line);border-radius:12px;padding:10px 12px}\n.tf-r{flex-direction:row;align-items:center;gap:10px}.tf-r span{width:58px;flex:none;font-weight:800;color:var(--navy)}\n/* tenure */\n.ten{display:inline-block;border-radius:99px;padding:2px 10px;font-weight:800;font-size:12.5px;background:#EEF0F6;color:#3C4660}\n.ten.t1{background:#E6EFFC;color:#1C64C2}.ten.t2{background:var(--greenbg);color:var(--green)}.ten.t5{background:#FFF1C2;color:#7A5300}.ten.est{border:1px dashed #B9C0D4}\n.kpis.k4{grid-template-columns:repeat(4,1fr)}\n@media (max-width:700px){.kpis.k4{grid-template-columns:1fr 1fr}.cs-acts .btn{flex:1}.btn.kpay{font-size:16px}.kp-sun{width:70px;height:70px;margin-top:-35px}}\n@media (max-width:700px){\n  .clist.mine tr{display:flex;flex-direction:column;gap:6px;padding:14px 16px}\n  .clist.mine td{white-space:normal}\n  .clist.mine td.acts{display:flex;flex-wrap:wrap;gap:6px}.clist.mine td.acts .btn{flex:1}\n  .clist tr.gh-hdi,.clist tr.gh-pay{display:block;padding:0}.clist tr.gh-hdi td,.clist tr.gh-pay td{display:block}\n  .cs-acts{width:100%}\n}\n/* ===== v5 ===== */\n/* live countdown */\n.timer{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;background:linear-gradient(120deg,#0F1F5B,#22349A);color:#fff;border-radius:16px;padding:14px 18px;margin-bottom:14px;box-shadow:var(--sh);position:relative;overflow:hidden}\n.timer::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:4px;background:linear-gradient(90deg,var(--rp-red) 0 33.3%,#3B5BDB 33.3% 66.6%,var(--rp-yel) 66.6%)}\n.tm-l small{display:block;color:#FFD23F;font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:11px}.tm-l b{display:block;font-size:17px}.tm-l span{font-size:13px;opacity:.85}\n.tm-c{font:800 30px/1 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.04em;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);border-radius:12px;padding:10px 14px;font-variant-numeric:tabular-nums}\n.timer.soon{background:linear-gradient(120deg,#7A4A00,#B87700)}.timer.urgent{background:linear-gradient(120deg,#8E0A1B,#D30F26);animation:tmpulse 1.4s ease-in-out infinite}.timer.over{background:#5F6680}\n@keyframes tmpulse{50%{box-shadow:0 0 0 6px rgba(211,15,38,.18)}}\n.due.timer.mini{display:inline-flex;gap:4px;padding:3px 10px;border-radius:99px;margin:0;background:rgba(255,255,255,.16);box-shadow:none;font-weight:700}.due.timer.mini::after{display:none}\n.due.timer.mini b{font-family:ui-monospace,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums}\n.due.timer.mini.soon,.due.timer.mini.urgent{background:#FFD23F;color:#5A3A00;animation:none}\n/* Viber */\n.vfab{position:fixed;right:18px;bottom:22px;z-index:60;display:flex;align-items:center;gap:8px;border:0;border-radius:99px;background:#7360F2;color:#fff;font:800 14px/1 inherit;font-family:inherit;padding:12px 18px 12px 14px;box-shadow:0 10px 26px rgba(115,96,242,.45);cursor:pointer;transition:transform .15s}\n.vfab:hover{transform:translateY(-2px)}.vf-i{display:grid;place-items:center}\n.btn.viber{background:#7360F2;border-color:#7360F2;color:#fff}.btn.viber svg{flex:none}\n.vb-card{display:flex;gap:14px;align-items:center;background:#F3F1FF;border:1px solid #DCD6FF;border-radius:14px;padding:14px;margin:6px 0 12px}\n.vb-av{width:52px;height:52px;border-radius:50%;background:#7360F2;color:#fff;display:grid;place-items:center;flex:none}.vb-av svg{width:28px;height:28px}\n.vb-card b{display:block;font-size:16px;color:var(--navy)}.vb-card span{display:block;font-size:13px;color:var(--mut)}.vb-card .mono{color:#4B3BC4;font-size:15px}\n.vb-acts .btn.big{flex:1 1 100%}\n/* image preview */\ndialog.kmodal.wide{width:min(760px,96vw);max-height:92vh;padding:18px}\n.pv-tabs{display:flex;gap:6px;margin-bottom:10px}.pv-tabs button{flex:1;border:1px solid var(--line);background:#fff;border-radius:10px;padding:9px;font:700 14px inherit;font-family:inherit;color:var(--navy);cursor:pointer}.pv-tabs button.on{background:var(--navy);color:#fff;border-color:var(--navy)}\n.pv-img{max-height:58vh;overflow:auto;border-radius:12px;background:#F3F5FA;border:1px solid var(--line)}.pv-img img{display:block;width:100%;height:auto}\n.pv-load{padding:60px 20px;text-align:center;color:var(--mut)}\n.pv-txt{max-height:58vh;overflow:auto;white-space:pre-wrap;background:#F6F7FB;border:1px solid var(--line);border-radius:12px;padding:12px;font:13px/1.5 ui-monospace,Menlo,Consolas,monospace;margin:0}\n.pv-acts{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-top:12px}\n.btn.sendbtn{font-size:14.5px}\n/* admin: North / South / VisMin */\n.grptabs{display:flex;gap:8px;overflow-x:auto;margin-bottom:12px;scrollbar-width:none;padding-bottom:2px}\n.grptabs a{white-space:nowrap;text-decoration:none;font-weight:800;font-size:14px;padding:10px 16px;border-radius:12px;border:2px solid var(--line);background:#fff;color:var(--navy)}\n.grptabs a small{font-weight:800;margin-left:4px;opacity:.7}\n.grptabs a.g-north{border-color:#BFD2FA}.grptabs a.g-south{border-color:#F3B3BB}.grptabs a.g-vismin{border-color:#F2D58F}.grptabs a.g-headoffice{border-color:#CFC4F5}\n.grptabs a.on{background:var(--navy);color:#fff;border-color:var(--navy)}.grptabs a.g-north.on{background:#1C64C2;border-color:#1C64C2}.grptabs a.g-south.on{background:#D30F26;border-color:#D30F26}.grptabs a.g-vismin.on{background:#B87700;border-color:#B87700}\ntr.gh-grp td{padding:10px 12px;font-size:15px;letter-spacing:.06em;color:#fff;background:var(--navy)}\ntr.gh-grp.g-north td{background:#1C64C2}tr.gh-grp.g-south td{background:#C20E24}tr.gh-grp.g-vismin td{background:#A86C00}tr.gh-grp.g-headoffice td{background:#5B3CC4}\ntr.gh-grp em{font-style:normal;margin-left:8px;background:rgba(255,255,255,.2);border-radius:99px;padding:1px 9px;font-size:12px}\n/* admin raise: pick group */\n.pickgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px}\n.pickc{display:flex;flex-direction:column;gap:4px;text-decoration:none;background:#fff;border:2px solid var(--line);border-radius:16px;padding:16px;color:var(--navy)}\n.pickc b{font-size:17px}.pickc span{font-size:13px;color:var(--mut)}.pickc.on{border-color:var(--navy);box-shadow:var(--sh)}\n.pickc.p-cap{border-left:6px solid #1C64C2}.pickc.p-sscc{border-left:6px solid #0E7C86}.pickc.p-ho{border-left:6px solid #5B3CC4}\n/* HR attendance: whole history, concern dates in blue */\n.as-t tr.on td{background:#CFE0FF!important;color:#0B2E7A;font-weight:700}\n.hl-key{background:#CFE0FF;color:#0B2E7A;font-weight:800;border-radius:6px;padding:0 6px}\n.as-jump{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.as-jump a{font-size:12.5px;font-weight:700;text-decoration:none;border:1px solid var(--line);background:#fff;border-radius:99px;padding:4px 10px;color:#3C4660}\n.as-jump a.has{background:#1C64C2;color:#fff;border-color:#1C64C2}.as-jump a b{background:#fff;color:#1C64C2;border-radius:99px;padding:0 6px;margin-left:2px}\n.as-week{scroll-margin-top:70px}\n/* employment status */\n.estat{display:inline-block;border-radius:99px;padding:2px 10px;font-weight:800;font-size:12.5px;background:#EEF0F6;color:#3C4660}\n.estat.s-regular{background:var(--greenbg);color:var(--green)}.estat.s-probationary{background:var(--amberbg);color:#8A5A00}.estat.s-contractual,.estat.s-projectbased{background:var(--bluebg);color:var(--blue)}\n/* phones: tables become cards, bigger tap targets */\n@media (max-width:700px){\n  table.cards thead{display:none}table.cards,table.cards tbody{display:block;width:100%}\n  table.cards tr{display:grid;grid-template-columns:1fr 1fr;gap:6px 12px;padding:14px 16px;border-bottom:1px solid var(--line)}\n  table.cards td{border:0;padding:0;font-size:14px;white-space:normal}\n  table.cards td.cname,table.cards td:last-child:has(.btn){grid-column:1/-1}\n  table.cards td.cname b{font-size:15.5px}\n  table.cards td[data-l]::before{content:attr(data-l);display:block;font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--mut)}\n  table.cards td[data-l=\"#\"]{display:none}\n  table.cards td .btn{width:100%;min-height:44px}\n  table.elist.cards td:nth-child(2){grid-column:1/-1}\n  #stpick.cards td:nth-child(2){grid-column:1/-1}\n  .vfab{right:12px;bottom:calc(74px + env(safe-area-inset-bottom));padding:12px;border-radius:50%}.vf-t{display:none}\n  .timer{padding:12px 14px}.tm-c{font-size:24px;width:100%;text-align:center}\n  .pickgrid{grid-template-columns:1fr}\n  .grptabs a{padding:9px 12px;font-size:13.5px}\n  dialog.kmodal{padding:16px;width:96vw}dialog.kmodal.wide{padding:12px}\n  .pv-img,.pv-txt{max-height:52vh}\n  .bulkbar{flex-wrap:wrap}.bulkbar .inp{flex:1 1 100%}\n  .cs-acts .btn{width:100%}\n}\n@media (max-width:380px){table.cards tr{grid-template-columns:1fr}.tm-c{font-size:21px}}\n.filters select.inp{min-width:0;max-width:100%}\n@media (max-width:700px){.filters select.inp,.filters input.inp{width:100%;flex:1 1 100%}.attp .ch{flex-wrap:wrap}.attp .ch .row{width:100%}}\n/* v6: Payroll Support modules in the admin menu */\n.side nav .navsec{margin:14px 12px 4px;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#FFD23F;opacity:.9}\n.side nav a.psnav small{margin-left:auto;opacity:.55;font-size:12px}\n.pslink-card{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}\n.pslink-card a{display:block;padding:14px 16px;border-radius:14px;background:#fff;border:1px solid var(--line,#E3E7F2);text-decoration:none;color:inherit}\n.pslink-card a b{display:block;color:var(--navy,#0F1F5B)}.pslink-card a span{font-size:13px;color:#5F6680}\n/* v7: Add-back notices and report sheets (drawn off-screen in #jpg-host) — styles from the Payroll Support module */\n#jpg-host{position:fixed;left:-10000px;top:0;--navy:#0F1F5B;--navy-2:#1A2B70;--navy-3:#2A3D93;--red:#EE1B2E;--yellow:#F2E31B;--blue:#2F5BD3;--panel:#EDEFF7;--light:#F7F8FC;--ink:#1C2238;--gray:#5A6178;--muted:#8A90A6;--line:#E2E5EF;--bg:#F3F4F9;--card:#FFFFFF;--orange:#E89A0C;--green:#1E8C55;--pink:#FDECEE;--amber:#FFF4D1;--mint:#E3F4EA;--radius:14px;--shadow:0 1px 2px rgba(15,31,91,.06),0 8px 24px rgba(15,31,91,.07)}\n#jpg-host .c{text-align:center}\n#jpg-host .tag.late{background:var(--panel);color:var(--navy)}\n#jpg-host{position:fixed;left:-10000px;top:0}\n#jpg-host .jpg-sheet{width:1000px;background:#fff;padding:14px;font-family:'Plus Jakarta Sans',Arial,sans-serif;color:#262626}\n#jpg-host .jpg-sheet .jf1{border:3px solid red;padding:10px}\n#jpg-host .jpg-sheet .jf2{border:3px solid #0c5adb;padding:30px 34px 26px}\n#jpg-host .jpg-sheet .jhead{display:flex;justify-content:space-between;align-items:flex-start;gap:20px}\n#jpg-host .jpg-sheet .kick{color:#d30f26;font-weight:800;font-size:13px;letter-spacing:.08em}\n#jpg-host .jpg-sheet .ttl{color:#0d0788;font-weight:800;font-size:30px;margin:4px 0 4px}\n#jpg-host .jpg-sheet .sub{color:#595959;font-size:14px}\n#jpg-host .jpg-sheet .logo{width:96px;height:auto}\n#jpg-host .jpg-sheet .stn{display:flex;gap:16px;margin-top:20px}\n#jpg-host .jpg-sheet .stn-l{flex:1.4;background:#0d0788;color:#fff;border-radius:12px;padding:16px 20px}\n#jpg-host .jpg-sheet .stn-r{flex:1;background:#ecebf8;border-radius:12px;padding:16px 20px}\n#jpg-host .jpg-sheet .lbl{font-size:11px;font-weight:800;letter-spacing:.1em;opacity:.8}\n#jpg-host .jpg-sheet .stn-n{font-size:26px;font-weight:800;margin-top:4px}\n#jpg-host .jpg-sheet .stn-c{font-size:13.5px;opacity:.85;margin-top:2px}\n#jpg-host .jpg-sheet .refl{font-size:21px;font-weight:800;color:#d30f26;margin-top:6px}\n#jpg-host .jpg-sheet .note{display:flex;gap:12px;align-items:flex-start;background:#fdecee;border:2px solid #f3b3bb;border-radius:12px;padding:14px 16px;margin-top:16px;font-size:15px;line-height:1.5}\n#jpg-host .jpg-sheet .note-i{width:26px;height:26px;border-radius:50%;background:#d30f26;color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;flex:none;font-style:italic}\n#jpg-host .jpg-sheet .kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:16px}\n#jpg-host .jpg-sheet .kpi{background:#f6f6fb;border-radius:12px;padding:12px 14px;box-shadow:none}\n#jpg-host .jpg-sheet .kpi:before{display:none}\n#jpg-host .jpg-sheet .kpi.hi{background:#0d0788}\n#jpg-host .jpg-sheet .kv{font-size:24px;font-weight:800;color:#0d0788}\n#jpg-host .jpg-sheet .kpi.hi .kl,#jpg-host .jpg-sheet .kpi.hi .kv{color:#fff}\n#jpg-host .jpg-sheet .kl{font-size:12px;font-weight:700;color:#595959;margin-top:2px}\n#jpg-host .jpg-sheet .jt{width:100%;border-collapse:collapse;margin-top:18px;font-size:13.5px}\n#jpg-host .jpg-sheet .jt th{background:#0d0788;color:#fff;padding:10px;text-align:left;font-size:12.5px}\n#jpg-host .jpg-sheet .jt th.r{text-align:right}\n#jpg-host .jpg-sheet .jt td{padding:9px 10px;border-bottom:1px solid #e3e2f0;vertical-align:top;line-height:1.4}\n#jpg-host .jpg-sheet .jt tbody tr:nth-child(2n) td{background:#f6f6fb}\n#jpg-host .jpg-sheet .jt tfoot td{background:#ecebf8;font-weight:800;color:#0d0788;font-size:15px;border:0}\n#jpg-host .jpg-sheet .jt .amt{font-weight:800;color:#0d0788}\n#jpg-host .jpg-sheet .late{display:inline-block;margin-top:4px;font-size:11px;font-weight:700;color:#0d0788;background:#ecebf8;border-radius:5px;padding:1px 6px}\n#jpg-host .jpg-sheet .pend{margin-top:14px;background:#fef3dc;border-radius:10px;padding:10px 14px;font-size:12.5px;line-height:1.6}\n#jpg-host .jpg-sheet .pend-h{font-weight:800;color:#9a5b00}\n#jpg-host .jpg-sheet .pend.ok{background:#e4f3ea}\n#jpg-host .jpg-sheet .pend.ok .pend-h{color:#1e7a4c}\n#jpg-host .jpg-sheet .jfoot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:22px;padding-top:14px;border-top:2px solid #ecebf8;gap:20px}\n#jpg-host .jpg-sheet .jfoot .lbl{color:#595959}\n#jpg-host .jpg-sheet .pb{font-weight:800;color:#0d0788;font-size:15px;margin-top:2px}\n#jpg-host .jpg-sheet .pp{color:#595959;font-size:12.5px}\n#jpg-host .jpg-sheet .jf-r{text-align:right;color:#595959;font-size:12px;line-height:1.5;max-width:520px}\n#jpg-host .ci.refl{background:var(--pink);border-color:#f7c9cf}\n#jpg-host .ci.refl b{color:var(--red)}\n#jpg-host .jpg-sheet .jbrand{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;padding-bottom:14px;border-bottom:4px solid #0f1f5b}\n#jpg-host .jpg-sheet .jps{height:64px;width:auto}\n#jpg-host .jpg-sheet .jsum{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:16px}\n#jpg-host .jpg-sheet .jsum.n5{grid-template-columns:repeat(5,1fr)}\n#jpg-host .jpg-sheet .js{border-radius:12px;padding:12px 14px;background:#f6f6fb;border-top:5px solid #0d0788}\n#jpg-host .jpg-sheet .js .kv{font-size:26px;font-weight:800;color:#0d0788;line-height:1.1}\n#jpg-host .jpg-sheet .js .kl{font-size:12.5px;font-weight:800;color:#262626;margin-top:2px;text-transform:uppercase;letter-spacing:.03em}\n#jpg-host .jpg-sheet .js .ks{font-size:12.5px;font-weight:700;color:#595959;margin-top:2px}\n#jpg-host .jpg-sheet .js.a{background:#0d0788;border-top-color:#0d0788}\n#jpg-host .jpg-sheet .js.a .kv,#jpg-host .jpg-sheet .js.a .kl,#jpg-host .jpg-sheet .js.a .ks{color:#fff}\n#jpg-host .jpg-sheet .js.dd{background:#fdecee;border-top-color:#d30f26}\n#jpg-host .jpg-sheet .js.dd .kv{color:#d30f26}\n#jpg-host .jpg-sheet .js.na{background:#fef3dc;border-top-color:#e0a100}\n#jpg-host .jpg-sheet .js.na .kv{color:#9a5b00}\n#jpg-host .jpg-sheet .js.cp{background:#e4f3ea;border-top-color:#1e7a4c}\n#jpg-host .jpg-sheet .js.cp .kv{color:#1e7a4c}\n#jpg-host .jpg-sheet .js.tot{background:#fff;border:1.5px solid #e3e2f0;border-top:5px solid #595959}\n#jpg-host .jpg-sheet .jsec{margin-top:20px}\n#jpg-host .jpg-sheet .jsec-h{display:flex;gap:12px;align-items:center;border-radius:10px 10px 0 0;padding:10px 14px;color:#fff;background:#0d0788}\n#jpg-host .jpg-sheet .jsec-h b{display:block;font-size:16px;letter-spacing:.04em}\n#jpg-host .jpg-sheet .jsec-h span{font-size:13px;opacity:.92}\n#jpg-host .jpg-sheet .ji{width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px;flex:none}\n#jpg-host .jpg-sheet .jsec .jt{margin-top:0}\n#jpg-host .jpg-sheet .jsec .jt th{background:#ecebf8;color:#0d0788}\n#jpg-host .jpg-sheet .s-d .jsec-h{background:#d30f26}\n#jpg-host .jpg-sheet .s-d .jt th{background:#fdecee;color:#a10b1d}\n#jpg-host .jpg-sheet .s-d tfoot td{background:#fdecee;color:#a10b1d}\n#jpg-host .jpg-sheet .s-n .jsec-h{background:#b87700}\n#jpg-host .jpg-sheet .s-n .jt th{background:#fef3dc;color:#7a4a00}\n#jpg-host .jpg-sheet .s-c .jsec-h{background:#1e7a4c}\n#jpg-host .jpg-sheet .s-c .jt th{background:#e4f3ea;color:#155a37}\n#jpg-host .jpg-sheet .jt .amt.neg{color:#d30f26}\n#jpg-host .jpg-sheet .mut{color:#9a9ab0}\n#jpg-host .jpg-sheet .jnet{margin-top:10px;text-align:right;font-size:15px;color:#262626;background:#f6f6fb;border-radius:10px;padding:10px 14px}\n#jpg-host .jpg-sheet .jnet b{color:#0d0788;font-size:17px}\n#jpg-host .jpg-sheet .jre{height:52px;width:auto}\n#jpg-host .x-sheet{background:#fff;padding:26px 30px;font-family:'Plus Jakarta Sans',Arial,sans-serif;color:#1d1b33}\n#jpg-host .x-head{display:flex;justify-content:space-between;align-items:center}\n#jpg-host .x-head .x-ps{height:46px}\n#jpg-host .x-head .x-re{height:42px}\n#jpg-host .x-bar{height:4px;background:linear-gradient(90deg,#0d0788 0 70%,#d30f26 70%);margin:12px 0 14px;border-radius:2px}\n#jpg-host .x-title h1{margin:0;font-size:22px;color:#0d0788}\n#jpg-host .x-title p{margin:3px 0 14px;font-size:12.5px;color:#5b5a72}\n#jpg-host .x-t{width:100%;border-collapse:collapse;font-size:11.5px}\n#jpg-host .x-t th{background:#0d0788;color:#fff;text-align:left;padding:6px 6px;font-weight:700;vertical-align:bottom}\n#jpg-host .x-t td{padding:4px 6px;border-bottom:1px solid #e6e5f0;vertical-align:top}\n#jpg-host .x-t tbody tr:nth-child(2n){background:#f8f8fc}\n#jpg-host .x-t .r{text-align:right}\n#jpg-host .x-t .c{text-align:center}\n#jpg-host .x-t tfoot td{background:#ecebf8;font-weight:800;border-top:2px solid #0d0788}\n#jpg-host .x-foot{margin-top:12px;font-size:10.5px;color:#8a89a0}\n#jpg-host .ac-sheet{width:2640px;background:#fff;padding:34px 40px 30px;font-family:'Plus Jakarta Sans',Arial,sans-serif;color:#1d1b33}\n#jpg-host .ac-head{display:flex;justify-content:space-between;align-items:center}\n#jpg-host .ac-head .x-ps{height:64px}\n#jpg-host .ac-head .x-re{height:58px}\n#jpg-host .ac-sheet .x-bar{height:5px;margin:16px 0 20px}\n#jpg-host .ac-top{display:grid;grid-template-columns:1fr 520px 440px;gap:16px;align-items:stretch}\n#jpg-host .ac-k{font-size:13px;font-weight:800;letter-spacing:.14em;color:#d30f26}\n#jpg-host .ac-ttl h1{margin:4px 0 2px;font-size:34px;color:#0d0788;line-height:1.1}\n#jpg-host .ac-ttl p{margin:0;color:#5b5a72;font-size:15px}\n#jpg-host .ac-box{border-radius:14px;background:#ecebf8;padding:14px 20px;display:flex;flex-direction:column;justify-content:center}\n#jpg-host .ac-box small{font-size:11.5px;font-weight:800;letter-spacing:.12em;color:#5b5a72}\n#jpg-host .ac-box b{font-size:25px;color:#0d0788;margin:2px 0}\n#jpg-host .ac-box span{font-size:13.5px;color:#5b5a72}\n#jpg-host .ac-box.navy{background:#0d0788}\n#jpg-host .ac-box.navy small,#jpg-host .ac-box.navy span{color:#c9c7f2}\n#jpg-host .ac-box.navy b{color:#fff}\n#jpg-host .ac-note{display:flex;gap:14px;align-items:center;margin:18px 0 16px;padding:14px 18px;border-radius:12px;background:#fde7ea;border:1px solid #f2b8c0;font-size:16.5px;line-height:1.45}\n#jpg-host .ac-note i{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#d30f26;color:#fff;font-style:normal;font-weight:800;font-family:Georgia,serif}\n#jpg-host .ac-t{width:100%;border-collapse:collapse;table-layout:fixed;font-size:12.5px}\n#jpg-host .ac-t th{background:#0d0788;color:#fff;font-weight:700;padding:8px 5px;text-align:center;vertical-align:middle;border:1px solid #2a2593;line-height:1.2}\n#jpg-host .ac-t td{padding:5px 6px;border:1px solid #e3e2ee;vertical-align:middle;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#jpg-host .ac-t td.r{text-align:right;font-variant-numeric:tabular-nums}\n#jpg-host .ac-t td.c{text-align:center}\n#jpg-host .ac-t td:last-child{white-space:normal;font-size:11.5px;color:#444}\n#jpg-host .ac-t td.z{color:#b4b3c4}\n#jpg-host .ac-t tr.hol td{background:#fff6c7}\n#jpg-host .ac-t tr.void td{background:#eee;color:#8a8a8a}\n#jpg-host .ac-t tr.sub td{background:#e9e8f7;color:#0d0788;font-weight:800;border-bottom:2px solid #c9c7ec}\n#jpg-host .ac-t tfoot td{background:#0d0788;color:#fff;font-weight:800;padding:8px 6px;border:1px solid #2a2593}\n#jpg-host .ac-legend{display:flex;gap:22px;margin-top:12px;font-size:13px;color:#5b5a72}\n#jpg-host .ac-legend .lg{display:inline-block;width:14px;height:14px;border-radius:3px;margin-right:6px;vertical-align:-2px;border:1px solid #ccc}\n#jpg-host .lg.hol{background:#fff6c7}\n#jpg-host .lg.void{background:#eee}\n#jpg-host .lg.sub{background:#e9e8f7}\n#jpg-host .ac-foot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:22px;padding-top:14px;border-top:1px solid #e3e2ee;font-size:13.5px;color:#5b5a72}\n#jpg-host .ac-foot small{display:block;font-size:11.5px;letter-spacing:.08em}\n#jpg-host .ac-foot b{display:block;font-size:17px;color:#0d0788}\n#jpg-host .ac-foot .r{text-align:right}\n#jpg-host .x-t tr.grp th.g{background:#d30f26;text-align:center}\n#jpg-host .x-t tr.grp th.e{background:#fff}\n#jpg-host .ac-note p{margin:0}\n#jpg-host .ac-note p.tl{margin-top:5px;font-style:italic;color:#4a4960;font-size:15.5px}\n#jpg-host .kt{display:inline-block;padding:1px 7px;border-radius:6px;background:var(--c);color:#fff;font-size:11px;font-weight:700;margin-right:4px;white-space:nowrap}\n#jpg-host .kchips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}\n#jpg-host .kchips.small{margin-top:10px}\n#jpg-host .kc{display:inline-flex;align-items:center;gap:8px;padding:6px 12px 6px 6px;border-radius:99px;background:var(--t,#eee);color:var(--c);font-weight:700;font-size:14px;border:1px solid var(--b,#ccc)}\n#jpg-host .kc b{display:grid;place-items:center;min-width:28px;height:28px;padding:0 6px;border-radius:99px;background:var(--c);color:#fff;font-size:14px}\n#jpg-host .kchips.small .kc{font-size:12px}\n#jpg-host .kchips.small .kc b{min-width:22px;height:22px;font-size:12px}\n#jpg-host .ck-sheet{width:1500px;background:#fff;padding:34px 40px 30px;font-family:'Plus Jakarta Sans',Arial,sans-serif;color:#1d1b33}\n#jpg-host .ck-sheet .x-bar{height:5px;margin:16px 0 20px}\n#jpg-host .ck-top{display:grid;grid-template-columns:1fr 440px 280px;gap:16px}\n#jpg-host .ck-sheet .kchips{margin:0 0 16px}\n#jpg-host .ck-t{width:100%;border-collapse:collapse;table-layout:fixed;font-size:15px}\n#jpg-host .ck-t th{background:#0d0788;color:#fff;font-weight:700;padding:9px 8px;text-align:left;border:1px solid #2a2593}\n#jpg-host .ck-t td{padding:7px 8px;border:1px solid #e3e2ee;vertical-align:top;line-height:1.35}\n#jpg-host .ck-t td.c{text-align:center}\n#jpg-host .ck-t .nowrap{white-space:nowrap}\n#jpg-host .ck-t td.act{background:#fffbea;font-weight:600;color:#3b2f00}\n#jpg-host .ck-t .kt{font-size:12px;padding:2px 7px}\n#jpg-host .ck-t tr.emp td{background:#ecebf8;border-top:2px solid #0d0788;padding:9px 10px}\n#jpg-host .ck-t tr.emp b{font-size:16px;color:#0d0788;margin-right:10px}\n#jpg-host .ck-t tr.emp span{color:#5b5a72;font-size:13.5px}\n#jpg-host .ck-t tr.emp em{float:right;font-style:normal;font-weight:800;color:#d30f26;font-size:13.5px}\n#jpg-host .ux-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:4px 0 18px}\n#jpg-host .ux-col h3{margin:0;color:#fff;padding:10px 14px;border-radius:10px 10px 0 0;font-size:17px;display:flex;justify-content:space-between;align-items:center}\n#jpg-host .ux-col h3 b{background:#fff;color:#1d1b33;border-radius:99px;padding:1px 12px;font-size:16px}\n#jpg-host .ux-col ol{margin:0;padding:8px 14px 10px 40px;border:1px solid #e3e2ee;border-top:0;border-radius:0 0 10px 10px;font-size:14px;columns:1}\n#jpg-host .ux-col li{padding:3px 0;border-bottom:1px solid #f0eff6}\n#jpg-host .ux-col li b{color:#1d1b33}\n#jpg-host .ux-col li span{display:block;color:#5b5a72;font-size:12.5px}\n#jpg-host .ux-col li.none{list-style:none;color:#5b5a72;margin-left:-26px}\n#jpg-host .mp-t{margin:0 0 16px;font-size:17px}\n#jpg-host .mp-t td,#jpg-host .mp-t th{text-align:center}\n#jpg-host .mp-t td:first-child{text-align:left}\n#jpg-host .mp-t tr.hl td{background:#e4f3ea}\n#jpg-host .mp-t td.neg{color:#d30f26;font-weight:800}\n#jpg-host .mp-t td.pos{color:#1c64c2;font-weight:800}\n#jpg-host .mp-info{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:0 0 16px}\n#jpg-host .mp-info div{background:#f6f6fb;border:1px solid #e3e2ee;border-radius:10px;padding:10px 14px}\n#jpg-host .mp-info small{display:block;font-size:11.5px;font-weight:800;letter-spacing:.08em;color:#5b5a72;text-transform:uppercase}\n#jpg-host .mp-info b{font-size:16px;color:#0d0788}\n#jpg-host .mp-sheet{width:1200px}\n#jpg-host .mp-sheet .ck-top{grid-template-columns:1fr 380px 300px}\n#jpg-host .act-sheet .ck-t{margin-bottom:16px}\n#jpg-host .vd.na{background:#f1f0f6;color:#5b5a72}\n#jpg-host .grp{display:inline-block;font-weight:800;font-size:11.5px;letter-spacing:.06em;padding:2px 9px;border-radius:99px}\n#jpg-host .grp.g-NORTH{background:#e3eefb;color:#1c64c2}\n#jpg-host .grp.g-SOUTH{background:#e4f3ea;color:#1e7a4c}\n#jpg-host .grp.g-VISMIN{background:#fff0e0;color:#b5520b}\n#jpg-host .en-sheet{width:1500px}\n#jpg-host .en-t td{font-size:14px;vertical-align:top}\n#jpg-host .en-t td.pre{white-space:pre-line}\n#jpg-host .en-t td.sm{font-size:12.5px;color:#5b5a72}\n#jpg-host .en-t td.none{text-align:center;color:#5b5a72;padding:30px}\n#jpg-host .ck-top+.kchips{margin-top:16px}\n#jpg-host .note-i,#jpg-host .note-w{border-radius:12px;padding:10px 14px;margin-bottom:10px;font-size:13px;line-height:1.5}\n#jpg-host .note-i{background:#eef4fd;color:#173f7a}\n#jpg-host .tl{position:relative;margin-top:6px;padding-left:22px}\n#jpg-host .tl:before{content:'';position:absolute;left:7px;top:6px;bottom:6px;width:2px;background:var(--line)}\n#jpg-host .grp{font-size:11px;font-weight:800;border-radius:6px;padding:2px 7px;background:var(--light);color:var(--gray)}\n#jpg-host .grp.g-north{background:#e8f0fb;color:#1c64c2}\n#jpg-host .grp.g-south{background:#e6f4ec;color:#1e7a4c}\n#jpg-host .grp.g-vismin{background:#fbede3;color:#b5520b}\n/* v7: Add-back Report & Uploadtrix pages */\n.abbar{display:flex;flex-wrap:wrap;gap:12px 18px;align-items:flex-end}\n.abb-sel{display:flex;flex-direction:column;gap:4px;min-width:220px;flex:1 1 240px}.abb-sel select{max-width:100%}\n.abb-ci{display:flex;flex-direction:column;padding:8px 14px;border-radius:12px;background:#F2F4FA;border:1px solid var(--line)}\n.abb-ci small{font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--mut)}.abb-ci b{color:var(--navy)}\n.abb-ci.refl{background:#FDECEE;border-color:#F6C3CA}.abb-ci.refl b{color:#B50C20}.abb-ci.miss{background:#FFF4D1;border-color:#F2D27A}\n.abb-act{display:flex;gap:8px;flex-wrap:wrap;margin-left:auto}\n.abtabs{margin:4px 0 14px}\n.abnote{display:flex;gap:10px;align-items:center}.abnote>b{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#D30F26;color:#fff;flex:none}\n.abk{grid-template-columns:repeat(4,1fr)}.abk .kpi b{font-size:24px}.abk .uxg{grid-column:1/-1}\n.abgrid{display:grid;gap:14px;margin-bottom:14px}.abgrid>.card{margin:0}.abgrid.g2{grid-template-columns:1fr 1fr}.abgrid.g3{grid-template-columns:1fr 1.3fr 1.3fr}.abgrid.g32{grid-template-columns:1.6fr 1fr}\n.chart-box{position:relative;height:300px}.chart-box.sm{height:220px}\n.cmp{display:flex;align-items:stretch;gap:12px;flex-wrap:wrap}.cmp-b{flex:1 1 150px;padding:12px 16px;border-radius:12px;background:#F2F4FA;display:flex;flex-direction:column}\n.cmp-b small{font-size:11.5px;font-weight:700;color:var(--mut)}.cmp-b b{font-size:28px;color:var(--navy)}.cmp-b span{font-size:13px;color:var(--mut)}\n.cmp-b.cur{background:#E7ECFB}.cmp-b.diff.up{background:#FDECEE}.cmp-b.diff.up b{color:#B50C20}.cmp-b.diff.down{background:#E4F3EA}.cmp-b.diff.down b{color:#1E7A4C}\n.cmp-arrow{display:grid;place-items:center;font-size:22px;color:var(--mut)}\n.abgen{display:flex;flex-direction:column;gap:10px}.abgen .btn{width:100%;justify-content:center}\n.abtag{display:inline-block;padding:2px 8px;border-radius:99px;font-size:11.5px;font-weight:800;white-space:nowrap;background:#EEF0F6;color:#4A5068}\n.abtag.High{background:#FDE7EA;color:#B50C20}.abtag.Medium{background:#FFF0D9;color:#A65F00}.abtag.Low{background:#E4F3EA;color:#1E7A4C}\n.abtag.Pending{background:#FFF6C7;color:#7A5A00}.abtag.ok{background:#E4F3EA;color:#1E7A4C}.abtag.ded{background:#FDE7EA;color:#B50C20}.abtag.late{background:#E7ECFB;color:#2A3D93}\n.abf{display:flex;gap:10px;flex-wrap:wrap}.abf .inp{flex:1 1 160px;max-width:100%}.abf input[type=search]{flex:2 1 220px}\n.abacts{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}\n.xbtns{display:inline-flex;flex-wrap:wrap;gap:6px;align-items:center}.xbtns>span{font-size:12.5px;font-weight:700;color:var(--mut);margin-right:2px}\n.abtall{max-height:68vh;overflow:auto}\ntr.noab-r td{background:#FFFBEA}\n.abrep{display:flex;gap:14px;align-items:flex-start}.abrep h3{margin:0 0 4px}.abrep p{margin:0 0 10px}\n.abrep .ri{flex:none;width:52px;height:52px;border-radius:12px;display:grid;place-items:center;color:#fff;font-weight:800;font-size:13px}\n.ri.ppt{background:#D35230}.ri.doc{background:#2B579A}.ri.xls{background:#217346}.ri.jpg{background:#0D0788}\n.abedit textarea{min-height:64px;width:100%;resize:vertical}.abedit td{vertical-align:top}\n.abpaste{width:100%;min-height:120px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px}\n.abform{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.abform .fld{display:flex;flex-direction:column;gap:4px}.abform .fld>span{font-size:13px;font-weight:700}.abform .fld.wide{grid-column:span 2}\n.ok-t{color:#1E7A4C;font-weight:700}\n.upx-st{display:inline-block;white-space:nowrap;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:800;background:#FDE7EA;color:#B50C20}\n.upx-st.DONE{background:#E4F3EA;color:#1E7A4C}.upx-st.MANUAL{background:#E3EEFB;color:#1C64C2}\n.upx-b{display:inline-flex;border:1px solid var(--line);border-radius:10px;overflow:hidden}\n.upx-b button{border:0;background:#fff;padding:7px 12px;font:inherit;font-size:12.5px;font-weight:800;color:#4A5068;cursor:pointer;min-height:36px}\n.upx-b button+button{border-left:1px solid var(--line)}.upx-b button.d.on{background:#1E7A4C;color:#fff}.upx-b button.m.on{background:#1C64C2;color:#fff}\n.upx-rm{min-width:150px;width:100%}\n.gauge{display:flex;height:14px;border-radius:99px;overflow:hidden;background:#F6C3CA}.gauge i{display:block;height:100%}.gauge i.d{background:#1E7A4C}.gauge i.m{background:#1C64C2}\n.uxbulk{margin:6px 0 4px;padding:10px 12px;border:1px dashed var(--line);border-radius:12px}.uxbulk summary{cursor:pointer}.uxbulk .abform{margin-top:10px;align-items:end}\n.uxbulk .fld .btn{margin-top:8px}\n@media (max-width:900px){.abk{grid-template-columns:repeat(2,1fr)}.abgrid.g2,.abgrid.g3,.abgrid.g32{grid-template-columns:1fr}.abform{grid-template-columns:1fr}.abform .fld.wide{grid-column:auto}.abb-act{margin-left:0}}\n@media (max-width:560px){.abk .kpi b{font-size:20px}.chart-box{height:260px}.cmp-arrow{display:none}.abrep{flex-direction:column}.upx-b button{padding:7px 10px}}\n/* ---------- v8 ---------- */\n.drow.has-ab{border-color:#F2D58F;background:#FFFBEF}.drow.has-inc{border-color:#B9D3F7;background:#F2F7FF}\n.dr-warn.ab{color:#7A4E00;background:var(--amberbg)}.dr-warn.inc{color:var(--blue);background:var(--bluebg);animation:none}\n.dr-ch{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.dr-ch .btn{min-height:36px}\n.lnk{border:0;background:none;color:var(--blue);font:inherit;font-weight:800;cursor:pointer;padding:0 4px;text-decoration:underline}\n.abask{display:flex;gap:14px;align-items:flex-start;margin:6px 0 14px}.abask p{margin:0 0 8px}\n.abask-i{flex:0 0 46px;height:46px;border-radius:50%;background:var(--amberbg);color:var(--amber);display:grid;place-items:center;font-weight:800;font-size:22px}\n.kmodal .btnrow .btn{white-space:normal;text-align:center}\n.empmatch{border:1px solid var(--line);border-radius:12px;padding:12px;margin:4px 0 14px;background:#F8F9FC;display:flex;flex-direction:column;gap:10px}\n.em-typed small{display:block;font-size:11.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--mut)}.em-typed b{color:var(--navy)}\n.em-ok,.em-no,.em-c{display:flex;gap:10px;align-items:center}.em-ok>div,.em-no>div,.em-c>div{flex:1;min-width:0}\n.em-ok small,.em-no small,.em-c small{display:block;color:var(--mut);font-size:12.5px;font-weight:600}\n.em-i{flex:0 0 30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:800;color:#fff;background:var(--green)}.em-no .em-i{background:var(--amber)}\n.em-ok b{color:var(--green)}.em-no b{color:#7A4E00}\n.em-list{display:flex;flex-direction:column;gap:6px}.em-c{background:#fff;border:1px solid var(--line);border-radius:10px;padding:8px 10px}\n.em-find{display:flex;flex-direction:column;gap:8px}\n.card.tools .btnrow{margin-top:8px}\n.edrows{display:flex;flex-direction:column;gap:8px;margin:10px 0}\n.edrow{display:grid;grid-template-columns:28px 170px 1fr 36px;gap:8px;align-items:center;background:#F8F9FC;border:1px solid var(--line);border-radius:10px;padding:8px}\n.edn{display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:700;color:#3C4660;margin-top:10px}\n@media (max-width:600px){.edrow{grid-template-columns:24px 1fr 34px}.edrow input[data-k=\"desc\"]{grid-column:2}.edrow .dr-x{grid-row:1;grid-column:3}.em-c{flex-wrap:wrap}.abask{flex-direction:column}}\n.emplist td.cname small{display:block;color:var(--mut);font-size:12px;font-weight:600}\n.edrow .dr-n,.edrow .dr-x{margin-top:0}\n.vgrid>div{min-width:0}.df-2>div{min-width:0}.df p{overflow-wrap:anywhere}\n.tline li.tl-submitted:before{background:var(--violet)}\n.mtab td.ml{white-space:pre-line}.mtab td.r,.mtab th.r{text-align:right}.mtab td.c,.mtab th.c{text-align:center;width:36px}\n.mtab .amt{color:var(--green)}.mtab td small{display:block;color:var(--mut);font-size:12px;font-weight:600;margin-top:2px}\n.mtab tr.mg td{background:#F3F5FA;font-size:13px;padding:8px 12px}.mtab tr.mg b{font-weight:800;text-transform:uppercase;letter-spacing:.04em}\n.mtab tr.mg em{font-style:normal;font-weight:800;border-radius:99px;padding:1px 8px;margin:0 8px;color:#fff;background:var(--blue)}.mtab tr.mg span{color:var(--mut);font-weight:600}\n.mtab tr.mg strong{float:right;color:var(--green)}\n.mg-wa b{color:var(--green)}.mg-wa em{background:var(--green)!important}.mg-na b{color:var(--amber)}.mg-na em{background:var(--amber)!important}.mg-cp b{color:var(--violet)}.mg-cp em{background:var(--violet)!important}.mg-ip b{color:var(--blue)}\n@media (max-width:700px){.mtab tr.mg td{display:block}.mtab tr.mg strong{float:none;display:block;margin-top:4px}}\n@media (max-width:700px){.mtab tr.mg td{grid-column:1/-1}.mtab td[data-l=\"#\"]{display:none}.mtab tr{grid-template-columns:1fr 1fr}}\n@media (max-width:700px){.mtab td.acts{display:flex;gap:6px;flex-wrap:wrap}.mtab td.acts .btn{flex:1 1 auto;width:auto}}\n/* ---------- v8 polish: smooth ---------- */\nhtml{scroll-behavior:smooth}\nhtml.kp-loading::before{content:\"\";position:fixed;top:0;left:0;height:3px;width:40%;z-index:9999;background:linear-gradient(90deg,var(--red),#FFD200,var(--navy));border-radius:0 3px 3px 0;animation:kpbar 1.1s ease-in-out infinite}\n@keyframes kpbar{0%{left:-40%;width:40%}60%{left:40%;width:50%}100%{left:100%;width:20%}}\n.btn{transition:filter .15s,background .15s,transform .08s,box-shadow .15s}.btn:active{transform:translateY(1px) scale(.99)}\n.btn:focus-visible,.inp:focus-visible,a:focus-visible{outline:3px solid rgba(30,111,230,.35);outline-offset:2px}\ndialog.kmodal[open]{animation:kmin .18s ease-out}dialog.kmodal::backdrop{background:rgba(15,31,91,.45);animation:kmfade .18s ease-out}\n@keyframes kmin{from{opacity:0;transform:translateY(10px) scale(.98)}}@keyframes kmfade{from{opacity:0}}\n.t tbody tr{transition:background .12s}.t tbody tr:not(.mg):not(.gh-hdi):not(.gh-grp):hover{background:#F7F9FD}\n.toast{transition:transform .2s ease,opacity .2s ease}\n.side nav a{transition:background .15s,color .15s}\n.itl{display:flex;flex-direction:column;gap:4px}.itl span{line-height:1.35;min-height:1.35em}\n.mtab td .amt{color:var(--green);margin-left:4px}.mtab td .badge+small,.mtab td .ob+small{margin-top:4px}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n@media (min-width:701px){.mtab td.cname{min-width:190px}.mtab td[data-l=\"Description of Concern\"]{min-width:260px}.mtab td[data-l=\"Status · HR result\"]{min-width:200px;max-width:280px}}\n@media (min-width:701px){.mtab td.cname{min-width:170px}.mtab td[data-l=\"Description of Concern\"]{min-width:220px}.mtab td[data-l=\"Status · HR result\"]{min-width:170px;max-width:240px}.mtab td.acts{white-space:normal;width:1%}.mtab td.acts .btn{display:flex;width:100%;margin:0 0 6px;white-space:nowrap}.mtab td.acts .btn:last-child{margin-bottom:0}}\n.mtab td.stc .macts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.mtab td.stc .macts .btn{min-height:32px;padding:6px 10px;font-size:12.5px}\n@media (min-width:701px){.mtab td.cname{min-width:150px}.mtab td[data-l=\"Description of Concern\"]{min-width:190px}.mtab td[data-l=\"Status · HR result\"]{min-width:190px;max-width:260px}}\n@media (max-width:700px){.mtab td.stc{grid-column:1/-1}.mtab td.stc .macts .btn{flex:1 1 auto}}\n@media (min-width:701px){.mtab td.cname{min-width:135px}.mtab td[data-l=\"Description of Concern\"]{min-width:165px}.mtab td[data-l=\"Status · HR result\"]{min-width:165px;max-width:215px}.mtab th,.mtab td{padding-left:10px;padding-right:10px}}\n.mtab td.stc .macts .btn{width:auto!important;flex:1 1 auto;margin:0!important}\n\n/* ================= v9 ================= */\n/* ---- sign in ---- */\nbody.login2{margin:0;min-height:100vh;background:#F3F5FA}\nbody.login2 #root{display:grid;grid-template-columns:1.15fr 1fr;min-height:100vh}\n.l2-art{position:relative;overflow:hidden;color:#fff;background:radial-gradient(1200px 600px at 110% 110%,#3651C9 0,transparent 60%),linear-gradient(150deg,#0B1748 0%,#13266F 45%,#223AA8 100%);padding:34px 48px 40px;display:flex;flex-direction:column;gap:26px}\n.l2-orb{position:absolute;border-radius:50%;filter:blur(2px);opacity:.5;pointer-events:none}.l2-orb.o1{width:420px;height:420px;right:-140px;top:-160px;background:radial-gradient(circle,#4F6BFF 0,transparent 70%)}.l2-orb.o2{width:360px;height:360px;left:-120px;bottom:-140px;background:radial-gradient(circle,#E8112D 0,transparent 70%);opacity:.35}\n.l2-corner{position:absolute;left:0;top:0;width:300px;height:132px;background:#E8112D;border-bottom-right-radius:100% 100%}\n.l2-sun{position:absolute;right:56px;bottom:84px;width:140px;height:140px;opacity:.95;background:radial-gradient(circle,#FFD200 0 30%,transparent 31%),repeating-conic-gradient(#FFD200 0 6deg,transparent 6deg 30deg);-webkit-mask:radial-gradient(circle,#000 0 70%,transparent 71%);mask:radial-gradient(circle,#000 0 70%,transparent 71%);animation:l2spin 40s linear infinite}\n@keyframes l2spin{to{transform:rotate(360deg)}}\n.l2-top{position:relative;display:flex;justify-content:space-between;align-items:center;gap:16px}\n.l2-logo{background:#fff;border-radius:44px;height:88px;width:160px;display:grid;place-items:center;box-shadow:0 10px 30px rgba(0,0,0,.18)}.l2-logo img{height:64px}\n.l2-ps{background:#fff;border-radius:18px;padding:10px 16px;box-shadow:0 10px 30px rgba(0,0,0,.18)}.l2-ps img{height:60px;display:block}\n.l2-copy{position:relative;margin-top:auto;max-width:620px}\n.l2-kick{color:#FFD23F;font-weight:800;font-size:13px;letter-spacing:.2em}\n.l2-copy h1{color:#fff;font-size:96px;line-height:.95;letter-spacing:-.03em;margin:10px 0 4px;text-shadow:0 10px 40px rgba(0,0,0,.3)}\n.l2-tag{font-size:28px;font-weight:800;color:#9FD8FF}\n.l2-copy p{font-size:17px;line-height:1.55;color:#DCE4FF;margin:14px 0 0;max-width:52ch}\n.l2-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:24px}\n.l2-steps div{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.18);border-radius:16px;padding:14px 14px 12px;backdrop-filter:blur(6px)}\n.l2-steps i{font-style:normal;display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#E8112D;font-weight:800;font-size:14px;margin-bottom:8px}\n.l2-steps b{display:block;font-size:16px}.l2-steps span{font-size:13px;color:#C9D6FF}\n.l2-float{position:relative;height:120px;margin-bottom:8px}\n.l2-chip{position:absolute;display:flex;flex-direction:column;background:#fff;color:#0F1F5B;border-radius:16px;padding:12px 16px 10px 34px;box-shadow:0 16px 40px rgba(0,0,0,.25);animation:l2float 6s ease-in-out infinite}\n.l2-chip b{font-size:16px}.l2-chip small{font-size:12.5px;color:#5F6680;font-weight:700}\n.l2-chip .d{position:absolute;left:14px;top:17px;width:10px;height:10px;border-radius:50%}.d.g{background:#1E7A4C}.d.y{background:#FFB800}.d.r{background:#E8112D}\n.l2-chip.c1{left:0;top:10px}.l2-chip.c2{left:210px;top:46px;animation-delay:-2s}.l2-chip.c3{left:410px;top:4px;animation-delay:-4s}\n@keyframes l2float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}\n.l2-bar{position:absolute;left:0;right:0;bottom:0;height:8px;display:flex}.l2-bar i{flex:1}.l2-bar i:nth-child(1){background:#E8112D}.l2-bar i:nth-child(2){background:#0F1F5B}.l2-bar i:nth-child(3){background:#FFD200}\n.l2-form{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 24px;background:radial-gradient(600px 300px at 80% 0,#E6ECFF 0,transparent 70%),#F3F5FA}\n.l2-card{width:100%;max-width:430px;background:#fff;border-radius:26px;padding:32px 30px 26px;box-shadow:0 24px 60px rgba(15,31,91,.12),0 2px 6px rgba(15,31,91,.05)}\n.l2-card .lg-box{max-width:none;gap:14px}\n.l2-hi{display:flex;gap:14px;align-items:center}.l2-hi img{width:56px;height:56px}.l2-hi small{color:#E8112D;font-weight:800;font-size:14px}.l2-hi h2{font-size:26px;margin:2px 0 0;color:#0F1F5B}\n.l2-f{display:flex;flex-direction:column;gap:6px;font-weight:700;font-size:13.5px;color:#3C4660}\n.l2-in{position:relative;display:block}.l2-in>i{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-style:normal;font-size:16px;opacity:.7;pointer-events:none}\n.l2-in .inp{padding-left:44px;height:50px;border-radius:14px;font-size:16px;background:#F8F9FC}.l2-in .inp:focus{background:#fff}\n.l2-in .pw-eye{top:50%;transform:translateY(-50%)}.pw-eye.on{opacity:1}\n.l2-help{display:flex;gap:10px;align-items:flex-start;background:#F3F5FA;border-radius:14px;padding:10px 12px}.l2-help span{font-size:18px}.l2-help p{font-size:13px;color:#3C4660;margin:0}\n.l2-maint{display:flex;flex-direction:column;gap:2px;background:#FEF3DC;border:1px solid #F2D58F;color:#7A4E00;border-radius:14px;padding:12px 14px;font-size:13.5px}.l2-maint b{font-size:14.5px}\n.l2-foot{color:#8A90A6;font-size:12.5px;font-weight:600;margin-top:18px}\n@media(max-width:900px){body.login2 #root{display:block}.l2-art{padding:22px 20px 34px;gap:18px}.l2-copy{margin-top:6px}.l2-copy h1{font-size:60px}.l2-tag{font-size:21px}.l2-copy p{font-size:15px}.l2-float,.l2-sun{display:none}.l2-steps{gap:8px;margin-top:16px}.l2-steps div{padding:10px}.l2-steps b{font-size:14px}.l2-steps span{font-size:11.5px}.l2-logo{height:64px;width:120px}.l2-logo img{height:46px}.l2-ps img{height:42px}.l2-corner{width:200px;height:96px}.l2-form{padding:22px 14px 40px}.l2-card{padding:24px 18px 20px;border-radius:22px}}\n/* ---- maintenance ---- */\nbody.maint{margin:0;min-height:100vh;background:linear-gradient(150deg,#0B1748,#223AA8)}\n.mt-wrap{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px 16px;gap:18px}\n.mt-logo{background:#fff;border-radius:18px;padding:10px 16px;height:72px}\n.mt-card{position:relative;width:100%;max-width:620px;background:#fff;border-radius:28px;padding:34px 34px 26px;text-align:center;box-shadow:0 30px 70px rgba(0,0,0,.35)}\n.mt-card.compact{padding:22px 20px 18px;box-shadow:0 6px 20px rgba(15,31,91,.1);border:1px solid var(--line)}\n.mt-gear{position:relative;width:90px;height:90px;margin:0 auto 10px}.mt-gear span{position:absolute;font-size:56px;color:#1E6FE6;animation:l2spin 6s linear infinite;left:0;top:0;line-height:1}.mt-gear span+span{font-size:38px;color:#E8112D;left:52px;top:44px;animation-direction:reverse;animation-duration:4s}.mt-gear i{position:absolute;right:-6px;top:-4px;font-style:normal;font-size:26px}\n.compact .mt-gear{transform:scale(.7);margin:-10px auto 0}\n.mt-kick{color:#E8112D;font-weight:800;font-size:12.5px;letter-spacing:.16em}\n.mt-card h2{font-size:28px;color:#0F1F5B;margin:6px 0 12px}.compact h2{font-size:21px}\n.mt-msg p{font-size:16.5px;line-height:1.55;color:#3C4660;margin:0 0 10px}.compact .mt-msg p{font-size:14px}\n.mt-bar{height:8px;border-radius:99px;background:#EEF2FB;overflow:hidden;margin:16px auto 12px;max-width:340px}.mt-bar i{display:block;height:100%;width:40%;border-radius:99px;background:linear-gradient(90deg,#E8112D,#FFD200,#1E6FE6);animation:kpbar 1.8s ease-in-out infinite;position:relative}\n.mt-sign{font-weight:800;color:#0F1F5B;font-size:15px}\n.mt-acts{display:flex;gap:10px}.mt-acts .btn{background:#fff}.mt-acts .btn.ghost{background:transparent;color:#fff;border-color:rgba(255,255,255,.5)}\n.mt-who{color:#C9D6FF;font-size:13px;margin:0}\n.maint-on{background:#FEF3DC;border:1px solid #F2D58F;color:#7A4E00;border-radius:14px;padding:12px 16px;margin-bottom:14px;font-size:14px}.maint-on a{font-weight:800}\n.mt-set.on{border:2px solid #F2D58F;background:#FFFCF3}.mt-set-h{display:flex;justify-content:space-between;gap:20px;align-items:flex-start}.mt-set-b{margin-top:14px}\n.mt-prev{display:flex;flex-direction:column;gap:6px}\n.switch{display:inline-flex;align-items:center;gap:10px;cursor:pointer;flex:0 0 auto}.switch input{position:absolute;opacity:0;width:1px;height:1px}\n.switch span{position:relative;width:58px;height:32px;border-radius:99px;background:#C9CEDC;transition:background .2s}.switch span::after{content:\"\";position:absolute;left:4px;top:4px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.2);transition:transform .2s}\n.switch input:checked+span{background:#E8112D}.switch input:checked+span::after{transform:translateX(26px)}.switch b{font-size:16px;color:#0F1F5B;min-width:34px}\n.switch input:focus-visible+span{outline:3px solid rgba(30,111,230,.35);outline-offset:2px}\n/* ---- validate filter panel ---- */\n.fpanel{background:#fff;border:1px solid var(--line);border-radius:18px;padding:6px 18px;margin-bottom:14px;box-shadow:0 2px 10px rgba(15,31,91,.04)}\n.fp-row{display:grid;grid-template-columns:110px 1fr;gap:14px;align-items:center;padding:12px 0;border-top:1px solid #EEF0F6}.fp-row:first-child{border-top:0}\n.fp-l{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#5F6680}\n.fpanel .segtabs,.fpanel .grptabs,.fpanel .hdichips{margin:0}\n.fpanel .grptabs{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;overflow:visible}\n.fpanel .grptabs a{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-radius:14px;border-width:2px}\n.fpanel .grptabs a small{font-size:15px;font-weight:800;background:#F3F5FA;border-radius:99px;padding:2px 10px;color:#3C4660}.fpanel .grptabs a.on small{background:rgba(255,255,255,.2);color:#fff}\n.fpanel .hdichips{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px;overflow:visible}\n.fpanel .hdichips a{min-width:0;padding:10px 6px;border-radius:12px;transition:border-color .15s,transform .1s}.fpanel .hdichips a:hover{border-color:var(--navy)}\n.fpanel .hdichips a:first-child{grid-column:span 2}.fpanel .hdichips a b{font-size:15px}.fpanel .hdichips a small{font-size:13px;color:#5F6680}.fpanel .hdichips a.on small{color:#C9D2F5}\n@media(max-width:700px){.fpanel{padding:4px 12px}.fp-row{grid-template-columns:1fr;gap:8px}.fpanel .grptabs{grid-template-columns:1fr 1fr}.fpanel .hdichips{grid-template-columns:repeat(4,1fr)}}\n/* ---- manual & tag guide ---- */\n.tg-rules{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:6px}\n.tg-rules div{background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 14px}.tg-rules i{font-style:normal;display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#E8112D;color:#fff;font-weight:800;font-size:13px}\n.tg-rules b{display:block;color:var(--navy);margin:6px 0 2px}.tg-rules span{font-size:13.5px;color:#3C4660}\n.tg-grp{display:flex;gap:8px;align-items:center;font-size:12.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#5F6680;margin:16px 2px 8px}.tg-grp span{width:12px;height:12px;border-radius:4px}\n.tg-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:10px}\n.tg-card{position:relative;display:flex;gap:14px;background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px 16px}\n.tg-no{flex:0 0 40px;height:40px;border-radius:12px;color:#fff;font-weight:800;display:grid;place-items:center;font-size:16px}\n.tg-b h4{margin:0;font-size:16.5px;color:var(--navy)}.tg-b p{margin:4px 0 0;font-size:14.5px;line-height:1.45}.tg-ex{margin-top:6px;font-size:13.5px;color:#5F6680}.tg-ex b{color:#3C4660}\n.tg-quick{background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px 16px;margin-top:16px}.tg-quick h4{margin:0 0 6px;color:var(--navy)}\n.tq{display:flex;flex-direction:column;gap:6px;padding:10px 0;border-top:1px solid #EEF0F6}.tq:first-of-type{border-top:0}.tq b{color:var(--navy);font-size:14.5px}.tq div{display:flex;flex-wrap:wrap;gap:6px}\n.tq-c{background:#EEF2FB;border-radius:99px;padding:5px 12px;font-size:13px;font-weight:700;color:var(--navy)}.tq-c em{font-style:normal;color:#5F6680;font-weight:600}\n.kmodal .tg-wrap{max-height:65vh;overflow:auto;padding-right:4px}.kmodal .tg-list{grid-template-columns:1fr}\n.tgbtn{margin-left:auto;align-self:flex-start;white-space:nowrap}\n.man-files{display:flex;flex-direction:column;gap:10px}\n.mf{display:flex;gap:14px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px 16px}.mf-i{font-size:28px}.mf-b{flex:1;min-width:0}.mf-b b{display:block;color:var(--navy);word-break:break-word}.mf-b small{color:var(--mut)}.mf-a{display:flex;gap:6px;flex-wrap:wrap}\n.mf-view{max-height:75vh;overflow:auto;text-align:center}.mf-view img{max-width:100%}\n@media(max-width:700px){.tg-list{grid-template-columns:1fr}.mf{flex-wrap:wrap}.tgbtn{margin-left:0}}\n/* ---- SSCC active-list check ---- */\n.emcheck:empty{display:none}.emcheck{margin-top:12px}\n.emc{display:flex;gap:12px;align-items:flex-start;border-radius:14px;padding:12px 14px}.emc>span{flex:0 0 30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:800;color:#fff}\n.emc b{display:block}.emc small{display:block;font-size:13px;margin-top:2px;line-height:1.4}\n.emc.ok{background:#E4F3EA;color:#14532D}.emc.ok>span{background:#1E7A4C}.emc.bad{background:#FDECEE;color:#7F1020}.emc.bad>span{background:#B50C20}.emc.warn{background:#FEF3DC;color:#7A4E00}.emc.warn>span{background:#B87700}\n/* ---- add-back notices: sent ---- */\n.st-sent{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;align-items:center;background:#F8F9FC;border-radius:14px;padding:12px 16px;margin-bottom:12px}.st-sent small{grid-column:1/-1}\n.ss-t b{font-size:18px;color:var(--navy)}.ss-bar{height:10px;border-radius:99px;background:#E3E6EF;overflow:hidden}.ss-bar i{display:block;height:100%;background:linear-gradient(90deg,#1E7A4C,#34C47C);border-radius:99px;transition:width .3s}\n.sentok{border:2px solid var(--navy);background:#fff;color:var(--navy);font-weight:800;border-radius:10px;padding:6px 14px;cursor:pointer;font:inherit;font-weight:800;font-size:13px;min-width:78px}\n.sentok:hover{background:#EEF2FB}.sentok.on{background:#E4F3EA;border-color:#1E7A4C;color:#14532D;display:inline-flex;flex-direction:column;line-height:1.2;padding:5px 10px}.sentok.on small{font-weight:600;font-size:10.5px;color:#3C6B4F}\n\n.fpanel .hdichips{display:flex;flex-wrap:wrap}.fpanel .hdichips a{flex:1 1 78px}.fpanel .hdichips a:first-child{flex:1.6 1 140px}\n.l2-sun{right:46px;top:150px;bottom:auto;width:120px;height:120px}\n@media(max-width:900px){.l2-hi h2{font-size:21px}.l2-hi img{width:46px;height:46px}}\n:root{--kp-css-v:\"90\"}\n/* ===== v9.2 · Sign in \"A4 · Sun on the horizon\" ===== */\nbody.login4{margin:0;min-height:100vh;background:#fff;font-family:'Plus Jakarta Sans',system-ui,sans-serif}\nbody.login4 #root{display:grid;grid-template-columns:47fr 53fr;min-height:100vh}\n.l4-art{position:relative;overflow:hidden;background:#1B2F7E;color:#fff;display:flex;flex-direction:column;align-items:center;padding:44px 32px 0;min-height:100vh;box-sizing:border-box}\n.l4-logos{position:relative;z-index:2;display:flex;gap:12px;flex-wrap:wrap;justify-content:center}\n.l4-pill{background:#fff;border-radius:16px;padding:8px 14px;display:flex;align-items:center;box-shadow:0 8px 24px rgba(0,0,0,.18)}\n.l4-pill img{height:40px;display:block}\n.l4-copy{position:relative;z-index:2;text-align:center;margin-top:min(9vh,90px)}\n.l4-copy h1{margin:0;font-size:clamp(64px,9vw,128px);line-height:1;font-weight:800;letter-spacing:-.03em;color:#fff;text-shadow:0 4px 18px rgba(15,31,91,.55)}\n.l4-copy p{margin:14px 0 0;font-size:clamp(17px,1.8vw,24px);font-weight:700;color:#FFD200;text-shadow:0 4px 18px rgba(15,31,91,.55)}\n.l4-sun{position:absolute;left:50%;bottom:calc(110px - 300px);width:600px;height:600px;margin-left:-300px;animation:l4spin 70s linear infinite;z-index:1}\n.l4-ground{position:absolute;left:0;right:0;bottom:0;height:110px;background:#E8112D;z-index:1}\n@keyframes l4spin{to{transform:rotate(360deg)}}\n@media (prefers-reduced-motion:reduce){.l4-sun{animation:none}}\n.l4-form{display:flex;align-items:center;justify-content:center;padding:40px 24px;background:#fff}\n.l4-card{width:100%;max-width:420px}\n.l4-card .lg-box{max-width:none;gap:18px}.l4-card .lg-box>div:empty{display:none}\n.l4-h{margin:0 0 4px;font-size:36px;font-weight:800;color:#1B2F7E}\n.l4-f{display:flex;flex-direction:column;gap:8px;font-weight:600;font-size:14px;color:#1D2133}\n.l4-f .inp{height:52px;border-radius:12px;font-size:16px;border:1.5px solid #D5D9E6;background:#fff}\n.l4-f .inp:focus{border-color:#1B2F7E}\n.l4-f .pw{position:relative;display:block}.l4-f .pw-eye{top:50%;transform:translateY(-50%)}\n.l4-help{margin:0;font-size:13.5px;color:#5F6680;text-align:center}.l4-help b{color:#1B2F7E}\n.l4-maint{background:#FEF3DC;border:1px solid #F2D58F;color:#7A4E00;border-radius:12px;padding:10px 14px;font-size:14px}\n@media(max-width:900px){\n  body.login4 #root{display:block}\n  .l4-art{min-height:0;height:380px;padding:22px 16px 0}\n  .l4-pill{padding:6px 10px;border-radius:12px}.l4-pill img{height:30px}\n  .l4-copy{margin-top:22px}.l4-copy h1{font-size:68px}.l4-copy p{font-size:17px;margin-top:8px}\n  .l4-sun{width:260px;height:260px;margin-left:-130px;bottom:calc(56px - 130px)}\n  .l4-ground{height:56px}\n  .l4-form{padding:26px 18px 40px}.l4-h{font-size:30px}\n}\n:root{--kp-css-v:\"92\"}\n/* ===== v9.3 · validating queue bar (only RBI / only FGI → next, next) ===== */\n.vqbar{display:flex;align-items:center;gap:16px;flex-wrap:wrap;background:#1B2F7E;color:#fff;border-radius:16px;padding:12px 16px 12px 20px;margin-bottom:14px;box-shadow:0 8px 22px rgba(27,47,126,.18)}\n.vqbar .vq-l{flex:1 1 240px;min-width:0}.vqbar .vq-l small{display:block;font-size:11px;font-weight:800;letter-spacing:.12em;color:#FFD200}.vqbar .vq-l b{font-size:17px}\n.vqbar .vq-n{font-size:14px;color:#C9D3F5;white-space:nowrap}.vqbar .vq-n b{font-size:22px;color:#fff}\n.vqbar .vq-b{display:flex;gap:8px;flex-wrap:wrap}.vqbar .btn.ghost{background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.25)}\n.vqbar .btn.ghost:hover{background:rgba(255,255,255,.22)}\n\n\n/* ===== v10 · white grouped sidebar (web) · bottom menu with the red + (phone) ===== */\nbody.v10{background:#F4F6FB}\n.v10 .ico{display:block;flex:none}\n.v10 .shell{grid-template-columns:272px 1fr}\n.v10 .side{background:#fff;color:var(--ink);border-right:1px solid #E6E9F2;padding:18px 14px 14px;gap:10px;box-shadow:none}\n.v10 .side .brand{color:var(--navy);padding:2px 6px 8px;gap:10px}.v10 .side .brand::after{display:none}\n.v10 .brand .br-rp{width:54px;height:30px;padding:0;border-radius:0;background:none;object-fit:contain}\n.v10 .brand .br-sep{width:1px;height:26px;background:#E3E7F1;flex:none}\n.v10 .brand .br-ps{width:30px;height:30px;padding:0;border-radius:0;background:none}\n.v10 .brand b{font-size:17px;line-height:1.1;color:var(--navy)}.v10 .brand span{font-size:11px;letter-spacing:0;opacity:1;color:var(--mut);font-weight:600}\n.v10 .segchip{display:flex;align-items:center;gap:10px;background:#F4F6FB;border:1px solid #E6E9F2;color:var(--ink);border-radius:14px;padding:9px 12px}\n.v10 .segchip>span{flex:1;min-width:0}.v10 .segchip small{color:var(--mut);letter-spacing:.06em;font-weight:700;font-size:11px}.v10 .segchip b{color:var(--navy);font-size:14.5px}\n.v10 .segchip i{width:32px;height:32px;border-radius:10px;background:#fff;border:1px solid #E3E7F1;display:grid;place-items:center;color:var(--navy)}\n.v10 a.segchip:hover i{color:var(--red)}\n.v10 .side nav{gap:2px}\n.v10 .side nav .navsec{margin:12px 12px 4px;font-size:11px;font-weight:800;letter-spacing:.12em;color:#8A91A8;opacity:1}\n.v10 .side nav a,.v10 .side nav .nv-viber{display:flex;align-items:center;gap:12px;padding:6px 10px;border-radius:12px;color:var(--ink);font-weight:700;font-size:14.5px;text-decoration:none;border:0;background:none;font-family:inherit;cursor:pointer;text-align:left;width:100%}\n.v10 .side nav a i,.v10 .side nav .nv-viber i{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:#EEF1FA;color:var(--navy);opacity:1;flex:none}\n.v10 .side nav a span,.v10 .side nav .nv-viber span{flex:1;min-width:0}\n.v10 .side nav a:hover,.v10 .side nav .nv-viber:hover{background:#F4F6FB;color:var(--ink)}\n.v10 .side nav a.on{background:#FDE8EB;color:var(--red)}.v10 .side nav a.on i{background:var(--red);color:#fff}\n.v10 .side nav a em{background:var(--navy);font-size:12px}.v10 .side nav a em.hot{background:var(--red)}\n.v10 .side nav .nv-viber{display:none}\n.v10 .cutc{position:relative;overflow:hidden;border-radius:16px;background:#FFD200;color:var(--navy);padding:12px 14px;margin-bottom:8px}\n.v10 .cutc .cutc-sun{position:absolute;right:-30px;top:-30px;width:84px;height:84px;opacity:.9}.v10 .cutc .cutc-sun g{fill:var(--navy)}\n.v10 .cutc-k{position:relative;font-size:10.5px;font-weight:800;letter-spacing:.09em;padding-right:44px}.v10 .cutc-k b{font-family:ui-monospace,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums;font-size:11.5px}\n.v10 .cutc>b{position:relative;display:block;font-size:16px;font-weight:800}\n.v10 .cutc.closed{background:#EEF1FA}.v10 .cutc-s{font-size:12.5px;color:var(--mut)}\n.v10 .who{display:flex;align-items:center;gap:10px;border:0;padding:8px;border-radius:14px;background:#F4F6FB}\n.v10 .who .av{width:36px;height:36px;border-radius:50%;background:var(--navy);color:#fff;display:grid;place-items:center;font-weight:800;flex:none}\n.v10 .who-t{flex:1;min-width:0}.v10 .who-t b{display:block;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.v10 .who-t span{display:block;font-size:11.5px;color:var(--mut);opacity:1;margin:0}\n.v10 .ib2{width:34px;height:34px;border-radius:10px;border:1px solid #E3E7F1;background:#fff;color:var(--navy);display:grid;place-items:center;cursor:pointer;flex:none;padding:0}\n.v10 .ib2:hover{color:var(--red);border-color:#F3B9C1}\n.v10 .phead{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:24px 34px 6px;flex-wrap:wrap}\n.v10 .phead h1{background:none;-webkit-text-fill-color:currentColor;color:var(--navy);font-size:28px;margin:2px 0 0}\n.v10 .phead .kick{color:var(--mut);letter-spacing:.02em;text-transform:none;font-size:14px;font-weight:600}\n.v10 .ph-r{display:flex;gap:10px;align-items:center}.v10 .ph-r .btn{display:inline-flex;align-items:center;gap:8px}\n.v10 .page{padding:14px 34px 32px}.v10 .foot{padding:14px 34px 24px}\n.cd-pill{display:flex;align-items:center;gap:10px;background:var(--navy);color:#fff;border-radius:14px;padding:8px 16px}.cd-pill .ico{color:#FFD200}\n.cd-pill b{display:block;font-size:18px;font-family:ui-monospace,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums}.cd-pill small{display:block;font-size:11.5px;color:#C9D3F5}\n/* overview */\n.qa{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:14px}\n.qa-b{display:flex;gap:14px;align-items:center;padding:16px;border-radius:18px;background:#fff;color:var(--navy);border:1px solid #E6E9F2;text-decoration:none;transition:transform .15s,box-shadow .15s}\n.qa-b:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(15,31,91,.08)}\n.qa-b i{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;flex:none;background:#EEF1FA}\n.qa-b b{display:block;font-size:15px}.qa-b small{display:block;font-size:12.5px;color:var(--mut);line-height:1.35}\n.qa-b.qa-raise{background:var(--red);color:#fff;border-color:var(--red)}.qa-b.qa-raise i{background:rgba(255,255,255,.18)}.qa-b.qa-raise small{color:rgba(255,255,255,.85)}\n.ret-al{display:flex;align-items:center;gap:12px;background:#FFF7E6;border:1px solid #F5DDA4;border-radius:16px;padding:13px 18px;color:#8A5A00;font-weight:600;text-decoration:none;margin-bottom:14px}\n.ret-al .ico{color:#B26B00}.ret-al>span{flex:1}.ret-al em{display:flex;align-items:center;gap:6px;font-style:normal;font-weight:800}\n.ph-only{display:none}\n.stt{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-bottom:18px}\n.st-t{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #E6E9F2;border-radius:16px;padding:12px 14px;text-decoration:none;color:var(--ink)}\n.st-t b{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;font-size:18px;font-weight:800;flex:none}.st-t span{font-weight:700;font-size:13.5px;line-height:1.3}\n.t-sub b{background:#E8F0FD;color:#1F5FD1}.t-ret b{background:#FEF3DC;color:#B26B00}.t-val b{background:#EFE9FB;color:#6A3FC8}.t-end b{background:#E2F5F6;color:#0E7C86}.t-don b{background:#E6F5EC;color:#127A45}\n.st-t:hover{border-color:#C9D0E4}\n.sec-h{display:flex;justify-content:space-between;align-items:center;margin:4px 0 10px}.sec-h h3{margin:0;font-size:17px}.sec-h a{display:flex;align-items:center;gap:4px;font-weight:700;font-size:14px;text-decoration:none}\n.pcards{display:flex;flex-direction:column;gap:10px}\n.pcard{display:flex;align-items:center;gap:16px;background:#fff;border-radius:18px;padding:14px 18px;border:1px solid #E6E9F2;color:var(--ink);text-decoration:none}\n.pcard:hover{border-color:#C9D0E4;box-shadow:0 8px 20px rgba(15,31,91,.06)}\n.pc-av{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-weight:800;flex:none;background:#EEF1FA;color:var(--navy)}\n.pc-av.s-submitted{background:#E8F0FD;color:#1F5FD1}.pc-av.s-returned{background:#FEF3DC;color:#B26B00}.pc-av.s-validated{background:#EFE9FB;color:#6A3FC8}.pc-av.s-endorsed{background:#E2F5F6;color:#0E7C86}.pc-av.s-done{background:#E6F5EC;color:#127A45}.pc-av.s-rejected{background:#FDE8EB;color:var(--red)}\n.pc-b{flex:1;min-width:0}.pc-t{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}.pc-t b{font-size:15.5px}.pc-t small{font-size:12.5px;color:var(--mut)}\n.pc-d{font-size:13.5px;color:var(--mut);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pc-d b{color:var(--navy)}\n.pc-s{display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex:none}\n.psteps{display:flex;gap:6px;margin-top:10px;max-width:560px}\n.psteps span{flex:1;display:flex;flex-direction:column;gap:5px;font-size:11.5px;font-weight:700;color:#8A91A8;min-width:0;white-space:nowrap}\n.psteps span i{display:block;height:6px;border-radius:3px;background:#E3E7F1}\n.psteps span.ok{color:var(--ink)}.psteps span.ok i{background:#127A45}\n.psteps.ret span.on i{background:#E0A100}.psteps.ret span.on{color:#8A5A00}\n.psteps.rej span i{background:#F6D3D8}\n/* admin dashboard */\n.v10 .kpi{border-top:1px solid var(--line);border-radius:18px;box-shadow:none;padding:16px 18px}\n.v10 .kpi span{display:flex;align-items:center;gap:8px;color:var(--mut)}.v10 .kpi span::before{content:\"\";width:10px;height:10px;border-radius:50%;background:var(--kc,#C9CFDA);flex:none}\n.v10 .kpi b{font-size:30px;order:-1}.v10 .kpi{display:flex;flex-direction:column;gap:4px}\n.dash2{display:grid;align-items:start;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:16px;margin-bottom:16px}.dash2 .card{margin:0}\n.hdirow{display:flex;align-items:center;gap:12px;padding:11px 4px;border-top:1px solid #EDF0F6;color:var(--ink);text-decoration:none}\n.hdirow .hdi{flex:none}.hdirow .hn{flex:1;font-weight:600;min-width:0}.hdirow b{font-size:16px}\n.hdirow em{display:flex;align-items:center;gap:4px;font-style:normal;color:var(--red);font-weight:800;font-size:13.5px}.hdirow:hover{background:#F8F9FC}\n.attn .at-i{display:flex;gap:10px;align-items:center;border-radius:12px;padding:10px 12px;font-weight:700;font-size:14px;text-decoration:none;margin-top:8px}\n.at-ok{background:#E6F5EC;color:#127A45}.at-blue{background:#E8F0FD;color:#1F5FD1}.at-warn{background:#FFF7E6;color:#8A5A00}\n@media (max-width:1200px){.qa{grid-template-columns:1fr 1fr}.stt{grid-template-columns:repeat(3,minmax(0,1fr))}.dash2{grid-template-columns:1fr}}\n@media (max-width:860px){\n  body.v10{background:#F4F6FB}\n  .v10 .side{position:fixed;left:0;right:0;top:auto;bottom:0;width:auto;height:auto;max-height:86vh;overflow-y:auto;border-radius:24px 24px 0 0;border:0;transform:translateY(105%);z-index:70;padding:8px 14px calc(16px + env(safe-area-inset-bottom));box-shadow:0 -10px 30px rgba(14,24,71,.2)}\n  .v10.drawer .side{transform:none}\n  .v10 .backdrop{z-index:65}\n  .v10 .sh-grip{width:44px;height:5px;border-radius:3px;background:#D5D9E6;margin:2px auto 6px;flex:none}\n  .v10 .side .brand,.v10 .side .grow,.v10 .side-cut{display:none}\n  .v10 .side nav .nv-viber{display:flex}\n  .v10 .side nav a,.v10 .side nav .nv-viber{font-size:15px;padding:7px 6px}\n  .v10 .who{order:-1;background:none;padding:4px 2px}.v10 .sh-grip{order:-2}\n  .v10 .phead{display:none}\n  .v10 .mtop{background:#fff;color:var(--ink);box-shadow:none;border-bottom:1px solid #E6E9F2;padding:10px 16px;padding-top:calc(10px + env(safe-area-inset-top))}\n  .v10 .mtop img{background:none;padding:0;width:32px;height:32px}.v10 .mt-t b{color:var(--navy);font-size:16px}.v10 .mt-t span{color:var(--mut);opacity:1;font-weight:600}\n  .v10 .page{padding:14px 14px 110px}\n  .v10 .tabs{display:flex;align-items:center;padding:0 8px calc(6px + env(safe-area-inset-bottom));height:auto;min-height:66px;border-top:1px solid #E6E9F2;box-shadow:0 -4px 18px rgba(15,31,91,.06)}\n  .v10 .tab{flex:1;min-height:60px;justify-content:center;color:#8A91A8;gap:3px}\n  .v10 .tab i{width:auto;background:none!important;line-height:1}.v10 .tab span{font-size:11.5px}\n  .v10 .tab.on{color:var(--navy)}\n  .v10 .tab.fab{flex:none;width:60px;height:60px;min-height:0;margin:-26px 6px 0;border-radius:50%;background:var(--red);color:#fff;border:4px solid #fff;box-shadow:0 8px 20px rgba(232,17,45,.4);padding:0}\n  .v10 .tab.fab.on{color:#fff}\n  .v10 .vfab{display:none}\n  .ph-only{display:inline}.wide-only{display:none}\n  .v10 .ph-cut{display:block;margin-bottom:12px}.v10 .ph-cut>b{font-size:19px}\n  .qa{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.qa .qa-raise{display:none}\n  .qa-b{flex-direction:column;text-align:center;padding:12px 8px;gap:8px;border-radius:16px}.qa-b i{width:40px;height:40px;border-radius:12px;margin:0 auto}.qa-b b{font-size:12.5px}.qa-b small{display:none}\n  .ret-al{padding:11px 12px;font-size:13.5px;border-radius:14px}\n  .stt{grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}\n  .st-t{flex-direction:column;gap:2px;padding:8px 2px;text-align:center;border:0;border-radius:12px}\n  .st-t b{width:auto;height:auto;background:none!important;font-size:18px}.st-t span{font-size:9.5px;line-height:1.15}\n  .t-sub{background:#E8F0FD;color:#1F5FD1}.t-ret{background:#FEF3DC;color:#B26B00}.t-val{background:#EFE9FB;color:#6A3FC8}.t-end{background:#E2F5F6;color:#0E7C86}.t-don{background:#E6F5EC;color:#127A45}\n  .pcard{flex-wrap:wrap;padding:12px 14px;gap:10px;position:relative}.pc-av{display:none}.pc-s{position:absolute;right:12px;top:12px}\n  .pc-t{padding-right:110px;flex-direction:column;gap:0}.pc-d{white-space:normal}\n  .psteps span{font-size:10.5px}\n  .hdirow .hn{font-size:13.5px}\n}\n.v10 .ph-cut{display:none}\n@media (max-width:860px){.v10 .ph-cut{display:block}}\n\n\n/* v10.1 · rejected dates + notifications */\n.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\n.ditems input[name=\"rjd\"]{width:20px;height:20px;accent-color:var(--red);cursor:pointer}\n.rj-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:10px;padding:10px 12px;border:1px dashed #F3B9C1;border-radius:12px;background:#FFF8F9}\n.rj-bar .btn[disabled]{opacity:.45;cursor:not-allowed}\n.ditems tr.drej td{background:#FFF6F7}.ditems tr.drej s{color:var(--mut)}.ditems tr.drej .badge{margin-left:8px}\n.rj-why{margin-top:6px;font-size:13.5px;color:#9B1C2C}.rj-why small{display:block;color:var(--mut);margin-top:2px}\n.rj-note{margin-top:12px}\nsmall.rjt{display:block;margin-top:4px;color:#B3162B;font-weight:700;font-size:12px}\n.bell{position:relative;width:46px;height:46px;border-radius:12px;border:1px solid #E3E7F1;background:#fff;color:var(--navy);display:grid;place-items:center;text-decoration:none;flex:none}\n.bell:hover,.bell.on{color:var(--red);border-color:#F3B9C1}\n.bell em{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;padding:0 5px;border-radius:99px;background:var(--red);color:#fff;font:800 11px/20px inherit;font-family:inherit;font-style:normal;text-align:center;border:2px solid #fff;box-sizing:content-box}\n.v10 .mtop .bell{margin-left:auto;width:42px;height:42px}\n.v10 .mtop .mt-t{flex:1}\n.ntf-al{display:flex;align-items:center;gap:12px;background:#E8F0FD;border:1px solid #C9DAF6;border-radius:16px;padding:13px 18px;color:#1F4FA8;font-weight:600;text-decoration:none;margin-bottom:14px}\n.ntf-al>span{flex:1}.ntf-al em{display:flex;align-items:center;gap:6px;font-style:normal;font-weight:800}\n.ntf-top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}\n.ntf-top .btn{display:inline-flex;align-items:center;gap:6px}.segtabs a b{background:var(--red);color:#fff;border-radius:99px;padding:0 7px;font-size:11.5px;margin-left:4px}\n.ntf-list{display:flex;flex-direction:column;gap:8px;max-width:860px}\n.ntf-day{font-size:11.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#8A91A8;margin:10px 4px 2px}\n.ntf{position:relative;display:flex;gap:14px;align-items:flex-start;background:#fff;border:1px solid #E6E9F2;border-radius:16px;padding:14px 40px 14px 14px;color:var(--ink);text-decoration:none}\n.ntf:hover{border-color:#C9D0E4;box-shadow:0 8px 20px rgba(15,31,91,.06)}\n.ntf.unread{background:#F7F9FF;border-color:#C9DAF6}\n.ntf-i{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;flex:none;background:#EEF1FA;color:var(--navy)}\n.n-rej .ntf-i{background:#FDE8EB;color:var(--red)}.n-ret .ntf-i{background:#FEF3DC;color:#B26B00}.n-ok .ntf-i{background:#E6F5EC;color:#127A45}\n.ntf-b{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.ntf-b small{font-size:11.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--mut)}\n.ntf-b b{font-size:14.5px}.ntf-t{font-size:14px;color:#3C4660;white-space:pre-line}.ntf-b em{font-style:normal;font-size:12px;color:#8A91A8;margin-top:2px}\n.ntf-dot{position:absolute;right:16px;top:20px;width:10px;height:10px;border-radius:50%;background:var(--red)}\n.ntf-empty{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;padding:40px 20px;color:var(--mut)}.ntf-empty b{color:var(--ink);font-size:16px}.ntf-empty span{max-width:420px}\n@media (max-width:860px){.ntf{padding:12px 34px 12px 12px;gap:10px}.ntf-i{width:36px;height:36px}.ntf-al{padding:11px 12px;font-size:13.5px;border-radius:14px}.rj-bar .btn{width:100%}}\n\n@media (max-width:860px){.ditems thead{display:none}.ditems,.ditems tbody{display:block;width:100%}.ditems tr{display:grid;grid-template-columns:auto auto 1fr;align-items:center;gap:6px 10px;padding:12px;border-bottom:1px solid var(--line)}.ditems td{border:0;padding:0;background:none!important}.ditems tr.drej{background:#FFF6F7}.ditems td:last-child{grid-column:1/-1}.ditems td:empty{display:none}}\n\n/* v10.2 · already added back */\n.badge.abk{background:#FFF1D6;color:#8A4B00;border:1px solid #F3C979;margin-left:6px}\n.alert.abk-al{display:flex;align-items:center;gap:12px;background:#FFF6E5;border:1px solid #F3C979;color:#6B3D00;margin-top:12px}\n.alert.abk-al>span{width:32px;height:32px;border-radius:50%;background:#E59A00;color:#fff;display:grid;place-items:center;font-weight:800;flex:none}\n.alert.abk-al>div{flex:1}.alert.abk-al .btn{flex:none}\n.ditems tr.dab td{background:#FFFAF0}\n.abk-why{margin-top:6px;font-size:13px;font-weight:700;color:#8A4B00}\n.at-bad{background:#FDE8EB;color:#B3162B}\n@media (max-width:860px){.alert.abk-al{flex-wrap:wrap}.alert.abk-al .btn{width:100%}}\n\n/* v10.3 · attendance downloads + live search */\n.ad-fmt{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:6px}.ad-fmt .btn{justify-content:center;padding:14px 8px;font-size:15px}\n.ad-fmt .btn[disabled]{opacity:.4;cursor:not-allowed}\n.att-tools{align-items:center}.att-tools #attq{flex:1;min-width:200px}\n.as-top{margin:12px 0 4px}\n.seg-d{display:block;font-style:normal;font-size:11px;font-weight:600;color:var(--mut);line-height:1.25}\n.ch-full{display:block;font-size:13px;font-weight:700;opacity:.85;margin-top:2px}\n\n/* v10.4 · full HR attendance + viewer · import HR results */\n.btn.navy{background:var(--navy);color:#fff;border-color:var(--navy)}\n.att-note{display:flex;gap:14px;align-items:flex-start;background:#FBE4E7;border:1px solid #F4C6CD;border-radius:14px;padding:12px 16px;margin-bottom:14px;color:#33384F;font-size:14px}\n.att-note i{width:24px;height:24px;border-radius:50%;background:#D30F26;color:#fff;display:grid;place-items:center;font-weight:800;font-style:normal;flex:none;margin-top:1px}.att-note p{margin:0}.att-note p+p{margin-top:4px;color:#565C78}\n.att-who{display:flex;flex-wrap:wrap;gap:2px 16px;margin-top:3px;font-size:13px;color:var(--ink)}.att-who small{color:var(--mut)}\n.att-full td.r,.att-full th.r,.hitab td.r,.hitab th.r{text-align:right;font-variant-numeric:tabular-nums}.att-full td.z{color:#B4B9CB}\n.att-full tr.hol td{background:#FFF3C4}.att-full tr.subt td{background:#E6E6F6;color:#0D0788;font-weight:800}\ndialog.attv{border:0;border-radius:18px;padding:16px;width:97vw;max-width:none;height:95vh;max-height:none;box-shadow:0 20px 60px rgba(15,31,91,.35);color:var(--ink)}\ndialog.attv[open]{display:flex;flex-direction:column;gap:12px}dialog.attv::backdrop{background:rgba(15,31,91,.5)}\n.av-top{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap}.av-top h3{margin:0;font-size:20px;flex:1;min-width:200px;color:var(--navy)}.av-sub{color:var(--mut)}.av-acts{display:flex;gap:8px;flex-wrap:wrap}\n.av-bar{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap}.av-bar select{max-width:290px}.av-z{display:flex;align-items:center;gap:8px}.av-z b{min-width:52px;text-align:center;font-variant-numeric:tabular-nums}\n.attv .btn[disabled]{opacity:.4;cursor:not-allowed}\n.av-body{flex:1;min-height:0;overflow:auto;border:1px solid var(--line);border-radius:12px;background:#ECEEF5;padding:11px;overscroll-behavior:contain}\n.av-body canvas{display:block;margin:0 auto 12px;background:#fff;box-shadow:0 1px 6px rgba(15,31,91,.14);cursor:grab}.av-body.drag canvas{cursor:grabbing}.av-msg{text-align:center;margin:4px 0 12px}\n.av-toast{position:absolute;left:50%;bottom:28px;transform:translateX(-50%);background:var(--navy);color:#fff;border-radius:12px;padding:11px 18px;font-weight:700;box-shadow:0 8px 24px rgba(15,31,91,.3);max-width:90%}\n.hi-cta{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px 18px;margin-bottom:14px}.hi-cta span{display:block;color:var(--mut);font-size:14px}\n.hi-alt{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;margin:12px 0;font-size:14px}.hi-alt summary{cursor:pointer;padding:4px 0}\n.hi-h{padding:16px 18px 12px}.hi-h h3,.hi-h p{margin:0}.hi-h p{margin-top:4px}\n.hitab td{vertical-align:top}.hitab td input[type=checkbox]{width:20px;height:20px;accent-color:var(--red)}.hitab td small{white-space:normal}.hitab tr.chk td{background:#FFFBF0}.hi-w{margin-top:4px;font-weight:700;color:#8A4B00;font-size:13px}.hi-left{margin:10px 0 0;padding-left:20px;font-size:14px}.bad-t{color:#B3162B;font-weight:700}\n@media (max-width:860px){dialog.attv{width:100vw;height:100dvh;border-radius:0;padding:12px;padding-top:calc(12px + env(safe-area-inset-top))}.av-top h3{flex:1 1 100%;font-size:17px}.av-acts{width:100%}.av-acts .btn{flex:1;padding:10px 6px}.av-tip{display:none}.av-bar select{max-width:none;flex:1 1 100%}.hi-alt{grid-template-columns:1fr}}\n/* v10.6: re-raise any concern · one import */\n.rr-d{border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin:0;display:grid;gap:4px;max-height:260px;overflow-y:auto}.rr-d legend{font-weight:700;font-size:14px;padding:0 6px}.rr-d label{display:flex!important;flex-direction:row!important;align-items:flex-start;gap:10px;padding:8px;border-radius:10px;font-weight:500;cursor:pointer;min-height:44px}.rr-d label:has(input:checked){background:#FFF6DF}.rr-d input{width:18px;height:18px;margin:2px 0 0;flex:none}.rr-d span{font-size:14px;line-height:1.4}.rr-d span b{display:block}.rr-d small{display:block;color:#B50C20}\n.rr-link{display:flex;gap:10px;align-items:flex-start;background:#FFF6DF;border-radius:12px;padding:10px 14px;margin:12px 0}.rr-link i{font-style:normal;font-weight:800;color:#8A5A00;font-size:18px;line-height:1.3}.rr-link p{margin:0;font-size:14px;line-height:1.5}\n.one2{display:grid;grid-template-columns:auto auto minmax(0,1fr);gap:16px;align-items:center;background:#0F1F5B;color:#fff;border-radius:16px;padding:16px 20px;margin-bottom:14px}.o2-f{background:#FFD200;color:#0F1F5B;border-radius:12px;padding:12px 18px;text-align:center}.o2-f b,.o2-f span{display:block}.o2-f span{font-size:13px}.one2>i{font-style:normal;font-size:22px}.o2-t{display:grid;grid-template-columns:1fr 1fr;gap:16px}.o2-t p{margin:0;font-size:13.5px;color:#D6DEFF;line-height:1.45}.o2-t b{display:block;color:#fff;font-size:15px}\n.abside .as-top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px}.abside h3{margin:0}.abside p{margin:8px 0 0}.as-on{display:flex!important;flex-direction:row!important;gap:8px;align-items:center;font-weight:700;font-size:14px;cursor:pointer}.as-on input{width:18px;height:18px}.abside details{margin-top:12px}.abside summary{cursor:pointer;font-weight:700}#ab-ex .alert{margin:12px 0 0}#ab-ex label{display:flex!important;flex-direction:row!important;align-items:center;gap:8px;margin-top:6px}\n@media (max-width:700px){.one2{grid-template-columns:1fr;gap:10px}.one2>i{transform:rotate(90deg);justify-self:center}.o2-t{grid-template-columns:1fr;gap:8px}}\n/* v10.7 History table */\n.ht-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:12px}.ht-h h3{margin:0}.ht-h span{font-size:13px;color:var(--mut)}\n.ht{width:100%;table-layout:fixed;border-collapse:separate;border-spacing:0;border:1px solid var(--line);border-radius:14px;overflow:hidden}\n.ht th{background:#0F1F5B;color:#fff;text-align:left;font-size:13px;font-weight:700;padding:10px 12px}.ht th:first-child{width:82px}.ht th:last-child{width:104px}\n.ht td{padding:11px 12px;vertical-align:top;font-size:13.5px;line-height:1.4;overflow-wrap:break-word}.ht tr.alt td{background:#F7F9FD}\n.ht td b{display:block;font-size:14px}.ht td:not(:nth-child(2))>b{font-size:13.5px}.ht small{display:block;font-size:12.5px;color:var(--mut)}.ht p{margin:2px 0 0;color:#3D4868}\n.ht .ht-r{color:#C8102E}.ht .ht-a{color:#8A5A00}.ht .ht-v{color:#5B3CC4}.ht .ht-g{color:#127A45}.ht .ht-b{color:#1C5FC2}.ht .ht-n{color:#0F1F5B}\n.ht summary{cursor:pointer;color:#1C5FC2;font-weight:700;margin-top:4px}.ht .df-2{grid-template-columns:1fr}.ht .df-2 b,.ht .df>b{font-size:12px}\n@media (max-width:480px){.ht th,.ht td{padding-left:9px;padding-right:9px}.ht th:first-child{width:74px}.ht th:last-child{width:84px}}\n.ht tr.ht-g0 td{background:#E6EAF6;font-size:13px;padding:9px 12px;color:#17213F}.ht tr.ht-g0.on td{background:#FFF1BF}.ht tr.ht-g0 b{display:inline;font-size:13px}.ht tr.ht-g0 a{font-weight:700}\n.kpwarn{position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:220;display:flex;gap:14px;align-items:center;background:#FFF1BF;color:#17213F;border:1px solid #E5BC2E;border-radius:14px;padding:10px 12px 10px 16px;font-size:14.5px;box-shadow:0 12px 30px rgba(15,31,91,.25);width:max-content;max-width:calc(100vw - 24px)}.kpwarn button{border:0;border-radius:10px;background:#0F1F5B;color:#fff;font:inherit;font-weight:700;padding:8px 16px;min-height:40px;cursor:pointer}\n/* v11 manual: slides + video */\n.ms{outline:0}.ms-secs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-bottom:10px;position:relative}.ms-secs::-webkit-scrollbar{display:none}.ms-secs button{flex:none;border:0;background:none;color:var(--mut);font:inherit;font-weight:700;font-size:14px;min-height:40px;padding:0 14px;border-radius:12px;cursor:pointer}.ms-secs button:hover{background:#E6EAF6}.ms-secs button.on{background:#FFF1BF;color:#0F1F5B}\n.ms-stage{aspect-ratio:16/9;width:100%;max-width:calc((100vh - 300px)*1.7778);min-width:min(100%,640px);margin:0 auto;border-radius:20px;overflow:hidden;container-type:size;box-shadow:0 14px 40px rgba(15,31,91,.18);touch-action:pan-y}\n.ms-in{height:100%;font-size:min(2cqw,3.556cqh);line-height:1.35}.ms-s{position:relative;height:100%;display:flex;flex-direction:column;padding:2.2em 2.8em;box-sizing:border-box;overflow:hidden;background:linear-gradient(160deg,#fff 55%,#E9EEFC);color:#17213F}.ms-s.dk{background:radial-gradient(circle at 50% 35%,#2740AD,#0F1F5B 78%);color:#fff}\n.ms-s.fw{animation:msf .32s ease-out}.ms-s.bk{animation:msb .32s ease-out}@keyframes msf{from{transform:translateX(9%);opacity:0}}@keyframes msb{from{transform:translateX(-9%);opacity:0}}@media (prefers-reduced-motion:reduce){.ms-s{animation:none!important}}\n.ms-s header{margin-bottom:1em}.ms-s header span{display:inline-block;background:#E8112D;color:#fff;font-weight:800;font-size:.85em;border-radius:2em;padding:.25em 1em;margin-bottom:.45em}.ms-s h2{margin:0;font-size:2.05em;line-height:1.12;color:inherit;letter-spacing:-.02em}.ms-s.dk h2{text-align:center;font-size:2.8em}\n.ms-bd{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:1.1em}.ms-s p{margin:0}.ms-s .ico{width:1em;height:1em}\n.ms-row{display:flex;gap:1.6em;align-items:stretch}.ms-row>*{flex:1;min-width:0}.ms-col{display:flex;flex-direction:column;gap:.7em;justify-content:center}.ms-g4{display:grid;grid-template-columns:1fr 1fr;gap:1em}\n.ms-c{background:#fff;border-radius:1.1em;padding:1em 1.2em;display:flex;gap:1em;align-items:center;box-shadow:0 .4em 1.4em rgba(15,31,91,.12)}.ms-c b{font-size:1.2em;color:#0F1F5B}.ms-c p{color:#4A5475}.ms-c p b{font-size:1em}.ms-ic{flex:none;width:3.2em;height:3.2em;border-radius:.9em;background:var(--c);color:#fff;display:grid;place-items:center}.ms-ic .ico{width:1.7em;height:1.7em}\n.ms-row.flow .ms-c{flex-direction:column;text-align:center;padding:1.8em 1em}.ms-row.flow .ms-ic{width:4.6em;height:4.6em}.ms-row.flow .ms-ic .ico{width:2.4em;height:2.4em}.ms-row.flow .ms-c>div>b{font-size:1.6em}.ms-ar{flex:none!important;align-self:center;color:#E8112D}.ms-s .ms-ar .ico{width:2.2em;height:2.2em}\n.ms-n{background:#FFF1BF;color:#17213F;border-radius:.9em;padding:.75em 1.1em;font-weight:600}.ms-n.bad{background:#E8112D;color:#fff;text-align:center;font-weight:800;font-size:1.3em}\n.ms-num{background:#fff;border-radius:1.2em;border-top:.55em solid var(--c);text-align:center;padding:1.1em .8em 1.3em;box-shadow:0 .4em 1.4em rgba(15,31,91,.12);display:flex;flex-direction:column;justify-content:center}.ms-num strong{font-size:6em;line-height:1.1;color:var(--c);font-weight:800;letter-spacing:-.03em}.ms-num strong.sm{font-size:3.4em;line-height:1.4;white-space:nowrap}.ms-num b{font-size:1.25em}.ms-ne{flex:none!important;align-self:center;font-style:normal;font-weight:800;font-size:3.4em;width:1.5em;height:1.5em;border-radius:50%;background:#0F1F5B;color:#FFD200;display:grid;place-items:center;line-height:1}\n.ms-ui{background:#fff;border:1px solid #D5DBEA;border-radius:1.2em;padding:1.2em 1.4em;box-shadow:0 .4em 1.4em rgba(15,31,91,.12);display:flex;flex-direction:column;justify-content:center}.ms-ui label{font-weight:700;font-size:.95em;margin:.45em 0 .25em}.ms-ui u,.ms-ui s{text-decoration:none;border:1px solid #CBD3E6;border-radius:.7em;padding:.55em .9em;color:#4A5475}.ms-ui s{background:#E8112D;border:0;color:#fff;font-weight:800;text-align:center;margin-top:.9em}.ms-ui u.add{align-self:flex-start;margin-top:.7em;color:#0F1F5B;font-weight:700}.ms-ui u.hot{border:.2em solid #E8112D;color:#0F1F5B;font-weight:800}.ms-ui h4{margin:-1.05em -1.24em .3em;background:#5A5F6B;color:#fff;border-radius:1em 1em 0 0;padding:.6em 1.2em;font-size:1.12em}.ms-ui .ok,.ms-ui .no{margin-top:.8em;border-radius:.7em;padding:.6em .9em;font-weight:700;background:#E0F4E8;color:#127A45}.ms-ui .no{background:#FDE4E8;color:#B50C20}\n.ms-ol{margin:0;padding:0;list-style:none;counter-reset:m;display:flex;flex-direction:column;gap:.75em;justify-content:center}.ms-ol li{counter-increment:m;display:block;position:relative;padding:.15em 0 0 2.6em;font-size:1.08em}.ms-ol li:before{content:counter(m);position:absolute;left:0;top:0;width:1.75em;height:1.75em;border-radius:50%;background:#0F1F5B;color:#fff;font-weight:800;display:grid;place-items:center}\n.ms-prs{display:flex;flex-direction:column;gap:.55em}.ms-pr{display:grid;grid-template-columns:1fr 2em 1.45fr;gap:.8em;align-items:center}.ms-pr span,.ms-pr b{border-radius:.8em;padding:.6em 1em}.ms-pr span{background:#fff;font-weight:700;box-shadow:0 .2em .8em rgba(15,31,91,.1)}.ms-pr b{background:#0F1F5B;color:#fff}.ms-pr i{color:#E8112D;display:grid;place-items:center}.ms-s .ms-pr .ico{width:1.5em;height:1.5em}.ms-pr b.mg{background:#12805C}.ms-pr b.ma{background:#8A5A00}.ms-pr b.mr{background:#C8102E}.ms-col .ms-pr{grid-template-columns:1fr 1.5em 1fr;font-size:1.1em}\n.ms-five{display:flex;gap:1em;text-align:center;position:relative;z-index:1}.ms-five>div{flex:1;min-width:0}.ms-five span{position:relative;display:grid;place-items:center;width:5.4em;height:5.4em;margin:0 auto .8em;border-radius:50%;background:#fff;color:#0F1F5B;border:.35em solid #FFD200;box-sizing:border-box}.ms-five>div:nth-child(odd) span{border-color:#E8112D}.ms-s .ms-five .ico{width:2.4em;height:2.4em}.ms-five em{position:absolute;right:-.35em;top:-.35em;width:1.7em;height:1.7em;border-radius:50%;background:#E8112D;color:#fff;font-style:normal;font-weight:800;display:grid;place-items:center}.ms-five b{font-size:1.4em}.ms-five p{opacity:.85}.ms-five.lt span{background:#0F1F5B;color:#fff;width:4.4em;height:4.4em}.ms-five.lt b{font-size:1.15em}\n.ms-tl{background:#fff;border-radius:1.2em;padding:1.2em 1.6em;box-shadow:0 .4em 1.4em rgba(15,31,91,.12)}.ms-tl .h{display:flex;font-weight:700;color:#4A5475;margin-bottom:.6em}.ms-tl .h span{flex:1}.ms-tl .b{margin:.6em 0 0 calc(var(--l)*1%);width:calc(var(--w)*1%);box-sizing:border-box;border-radius:.7em;padding:.75em .9em;color:#fff;font-weight:800;font-size:1.15em}.ms-tl .ma{background:#8A5A00}.ms-tl .mg{background:#12805C}.ms-tl .mr{background:#C8102E}\n.ms-do{background:#E0F4E8;border-radius:1.2em;padding:1.3em 1.6em}.ms-do h4{margin:0 0 .5em;font-size:1.6em;color:#127A45}.ms-do.no{background:#FDE4E8}.ms-do.no h4{color:#B50C20}.ms-do ul{margin:0;padding-left:1.1em;font-size:1.15em;display:grid;gap:.55em}\n.ms-cover{position:relative;z-index:1;text-align:center;margin:auto;padding-bottom:8em}.ms-cover h1{margin:0;color:#fff;font-size:7em;line-height:1.05;letter-spacing:-.03em}.ms-cover p{display:inline-block;background:#FFD200;color:#0F1F5B;font-weight:800;font-size:1.7em;border-radius:2em;padding:.3em 1.2em;margin:.5em 0}.ms-cover small{display:block;font-size:1.15em;color:#DCE4FF}.ms-cover.end{padding-bottom:7em}.ms-cover.end h1{font-size:4em}.ms-cover.end p{font-size:1.4em}.ms-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:1.6em}.ms-btns .btn.ghost{background:#fff}.ms-sun{position:absolute;left:50%;bottom:-17em;width:27em;height:27em;margin-left:-13.5em}\n.ms-nav{display:flex;gap:12px;align-items:center;max-width:540px;margin:16px auto 0}.ms-nav .btn{min-width:130px;justify-content:center}.ms-cnt{flex:1;text-align:center;font-size:15px;color:var(--navy)}.ms-bar{display:block;height:6px;border-radius:6px;background:#DDE3F2;margin-top:6px;overflow:hidden}.ms-bar i{display:block;height:100%;background:#0F1F5B;border-radius:6px;transition:width .25s}.ms-fs{width:46px;height:46px;border-radius:12px;border:1px solid var(--line);background:#fff;color:var(--navy);cursor:pointer;display:grid;place-items:center}\n.ms:fullscreen,.ms.big{background:#0B1747;padding:14px 20px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center}.ms.big{position:fixed;inset:0;z-index:150}.ms:fullscreen .ms-stage,.ms.big .ms-stage{max-width:calc((100vh - 170px)*1.7778)}.ms:fullscreen .ms-cnt,.ms.big .ms-cnt,.ms:fullscreen .ms-secs button:not(.on),.ms.big .ms-secs button:not(.on){color:#DCE4FF}.ms:fullscreen .ms-secs,.ms.big .ms-secs{justify-content:center}.ms:fullscreen .ms-nav,.ms.big .ms-nav{width:100%}\n.mv{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}.mv-v{position:relative;aspect-ratio:16/9;border-radius:20px;overflow:hidden;background:#0B1747}.mv-v video{width:100%;height:100%;display:block}.mv-p{position:absolute;inset:0;border:0;color:#fff;font:inherit;cursor:pointer;background:radial-gradient(circle at 50% 40%,#2740AD,#0F1F5B 78%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}.mv-p.hidden{display:none}.mv-p span{width:92px;height:92px;border-radius:50%;background:#E8112D;display:grid;place-items:center}.mv-p .ico{width:42px;height:42px;fill:#fff}.mv-p b{font-size:clamp(19px,2.6vw,32px)}.mv-p small{font-size:15px;color:#DCE4FF}\n.mv-ch{background:#fff;border:1px solid var(--line);border-radius:20px;padding:16px}.mv-ch h3{margin:0 0 8px;font-size:16px}.mv-ch>div{max-height:min(560px,60vh);overflow:auto}.mv-ch button{display:flex;gap:10px;width:100%;border:0;background:none;font:inherit;font-weight:600;font-size:14.5px;text-align:left;padding:11px 10px;border-radius:10px;cursor:pointer;color:var(--navy)}.mv-ch button:hover{background:#F0F3FC}.mv-ch button.on{background:#FFF1BF}.mv-ch i{font-style:normal;color:var(--mut);min-width:36px;font-variant-numeric:tabular-nums}\n@media (max-width:1000px){.mv{grid-template-columns:1fr}.mv-ch>div{max-height:none}}\n@media (max-width:700px){.ms-stage{aspect-ratio:auto;height:max(440px,calc(100dvh - 350px));max-width:none;min-width:0;border-radius:18px}.ms-in{font-size:min(3.9cqw,2.75cqh)}.ms-s{padding:1.5em 1.3em}.ms-s h2{font-size:1.75em}.ms-s.dk h2{font-size:2.3em}.ms-row{flex-direction:column;gap:.9em}.ms-row>*{flex:none}.ms-row.big{flex-direction:row;gap:.6em}.ms-row.big>*{flex:1}.ms-num{padding:.8em .3em}.ms-num strong{font-size:3.6em}.ms-num strong.sm{font-size:1.75em}.ms-num b{font-size:1em}.ms-ne{font-size:1.5em}.ms-g4{grid-template-columns:1fr;gap:.6em}.ms-c{padding:.75em 1em}.ms-ic{width:2.7em;height:2.7em}.ms-row.flow .ms-c{flex-direction:row;text-align:left;padding:.9em 1em}.ms-row.flow .ms-ic{width:3.2em;height:3.2em}.ms-row.flow .ms-ic .ico{width:1.7em;height:1.7em}.ms-row.flow .ms-c>div>b{font-size:1.25em}.ms-ar{transform:rotate(90deg)}.ms-s .ms-ar .ico{width:1.4em;height:1.4em}.ms-pr{grid-template-columns:1fr 1.1em 1.25fr;gap:.35em}.ms-pr span,.ms-pr b{padding:.55em .7em;font-size:.95em}.ms-s .ms-pr .ico{width:1.1em;height:1.1em}.ms-col .ms-pr{font-size:1em}.ms-five{flex-direction:column;gap:.7em;text-align:left}.ms-five>div{display:grid;grid-template-columns:3.8em 1fr;column-gap:1em;align-items:center}.ms-five span,.ms-five.lt span{grid-row:1/3;width:3.8em;height:3.8em;margin:0}.ms-s .ms-five .ico{width:1.7em;height:1.7em}.ms-five b{align-self:end}.ms-five p{align-self:start}.ms-five.lt span{width:2.9em;height:2.9em}.ms-five.lt{gap:.35em}.ms-ui{padding:.9em 1.1em}.ms-ui h4{margin:-.8em -.98em .2em}.ms-col{gap:.5em}.ms-do{padding:.9em 1.2em}.ms-do h4{font-size:1.35em}.ms-do ul{font-size:1em;gap:.35em}.ms-cover h1{font-size:5em}.ms-cover p{font-size:1.25em;padding:.35em 1em}.ms-cover.end h1{font-size:2.7em}.ms-cover.end p{font-size:1.15em}.ms-tl{padding:1em}.ms-tl .b{font-size:.95em;padding:.7em .6em}.ms-nav{gap:8px;margin-top:12px}.ms-nav .btn{min-width:0;padding-left:16px;padding-right:16px}.ms:fullscreen .ms-stage,.ms.big .ms-stage{height:calc(100dvh - 170px);max-width:none}}\n.ms:fullscreen .ms-nav .btn.ghost,.ms.big .ms-nav .btn.ghost{background:#fff;color:#0F1F5B}.ms:fullscreen .ms-bar i,.ms.big .ms-bar i{background:#FFD200}.ms:fullscreen .ms-bar,.ms.big .ms-bar{background:#33437F}\n@media print{.ms-secs,.ms-nav{display:none}}\n/* v11.1 Description of Concern slides */\n.ms-tags .ms-stage{max-width:calc((100vh - 365px)*1.7778)}.ms-tags .ms:fullscreen .ms-stage,.ms-tags .ms.big .ms-stage{max-width:calc((100vh - 170px)*1.7778)}\n.ms-pick{display:grid;grid-template-columns:1fr 1fr;gap:.9em}.ms-pick button,.ms-all button{border:0;font:inherit;color:#0F1F5B;background:#fff;cursor:pointer;text-align:left;box-shadow:0 .3em 1.1em rgba(15,31,91,.12)}.ms-pick button{display:flex;align-items:center;gap:.8em;border-radius:1.1em;padding:1.1em 1.2em;min-height:44px}.ms-pick button:before{content:\"\";flex:none;width:1.3em;height:1.3em;border-radius:.4em;background:var(--c)}.ms-pick b{flex:1;font-size:1.2em;line-height:1.2}.ms-pick small{color:#4A5475;font-size:.95em}.ms-pick button:hover,.ms-all button:hover{background:#FFF1BF}\n.ms-all{display:grid;grid-template-columns:1fr 1fr;gap:.6em .9em}.ms-all.one{grid-template-columns:1fr}.ms-all button{display:flex;align-items:center;gap:.8em;border-radius:.9em;padding:.6em .8em;font-weight:700}.ms-all i{flex:none;width:2em;height:2em;border-radius:.6em;background:var(--c);color:#fff;font-style:normal;font-weight:800;display:grid;place-items:center}\n.ms-row.tgx{align-items:center;gap:2em}.ms-hp{font-size:1.45em;font-weight:600;line-height:1.35}.ms-hl{font-size:1.1em;color:#3C4660}.ms-hl b{display:block;color:#0F1F5B;margin-bottom:.15em}.ms-ed{align-self:flex-start;border:1px solid #CBD3E6;background:#fff;border-radius:.8em;font:inherit;font-weight:700;color:#0F1F5B;padding:.45em 1em;cursor:pointer}\n.ms-vis{background:#fff;border-radius:1.2em;overflow:hidden;box-shadow:0 .4em 1.4em rgba(15,31,91,.14)}.ms-vis h4{margin:0;background:var(--c);color:#fff;padding:.7em 1.1em;font-size:1.15em;display:flex;gap:.6em;align-items:center}.ms-s .ms-vis .ico{width:1.4em;height:1.4em}.ms-vis div{display:flex;justify-content:space-between;align-items:center;gap:.8em;padding:.75em 1.2em;border-top:1px solid #E6EAF4}.ms-vis span{color:#4A5475;font-weight:600;font-size:1.1em}.ms-vis b{font-size:1.45em;color:#0F1F5B;white-space:nowrap}.ms-vis b.r{color:#C8102E}.ms-vis b.g{color:#12805C}\n@media (max-width:700px){.ms-tags .ms-stage{height:max(420px,calc(100dvh - 410px));max-width:none}.ms-pick,.ms-all{grid-template-columns:1fr;gap:.5em}.ms-pick button{padding:.8em 1em}.ms-all button{padding:.4em .7em}.ms-row.tgx{align-items:stretch;gap:1em}.ms-hp{font-size:1.15em}.ms-hl{font-size:1em}.ms-vis div{padding:.55em 1em}.ms-vis b{font-size:1.2em}.ms-tags .ms:fullscreen .ms-stage,.ms-tags .ms.big .ms-stage{height:calc(100dvh - 170px)}}\n.itg{cursor:pointer}.itg span{width:auto!important;display:flex;align-items:center;gap:8px;white-space:nowrap}.itg input{width:18px;height:18px;margin:0;accent-color:var(--navy)}.itg em{font-style:normal;color:var(--ink);font-weight:500}\n.oxbar{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 12px}\n.oxr{display:flex;flex-direction:column;gap:8px}.oxr label{display:flex;flex-direction:row;align-items:center;gap:12px;border:1.5px solid var(--line);border-radius:12px;padding:12px 14px;cursor:pointer}.oxr label:has(input:checked){border-color:var(--navy);background:#F3F6FF}.oxr input{width:18px;height:18px;margin:0;flex:none;accent-color:var(--navy)}.oxr small{display:block;color:var(--mut);font-weight:500}\n.bulkbar [data-b=\"inctag\"]{background:#FFD91A;border-color:#FFD91A;color:#0F1F5B}\n.eqs{position:relative}.eqs .inp{flex:1 1 260px}#eqf [hidden],.eqh[hidden],.hrt tr[hidden]{display:none!important}\n.eqo{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}.eqo a{background:#fff;border:1px solid #C9DAF6;border-radius:99px;padding:5px 12px;text-decoration:none;font-weight:600}\n:root{--kp-css-v:\"113\"}\n";
  function ok() { try { return getComputedStyle(document.documentElement).getPropertyValue('--kp-css-v').trim() === V; } catch (x) { return false; } }
  if (!ok() && !document.getElementById('kp-css')) { var st = document.createElement('style'); st.id = 'kp-css'; st.textContent = KP_CSS; document.head.appendChild(st); }
})();
/* K-Pay · Kaagapay sa Payroll — Payroll Concerns and Resolution Portal (GitHub Pages + Supabase) */
(function () {
'use strict';
var CFG = window.PC_CONFIG || {}, sb = null;
var S = { user: null, me: null, seg: null, prog: null, set: {}, dl: {}, types: [], stations: [], stById: {}, route: '', q: {} };
var PROGS = { CAP: 'CAPAREL', SSCC: 'SSCC', HO: 'Head Office' }, PROG_DESC = { CAP: 'Cashiers, pump attendants, relievers', SSCC: 'Supervisors and Cash Custodians', HO: 'Head-Office employees' }, SEGMENTS = { SC: 'SSCC & CAPAREL', HO: 'Head-Office Employees' }, PROG_OF_SEG = { SC: ['CAP', 'SSCC'], HO: ['HO'] };
var ALLPROGS = ['CAP', 'SSCC', 'HO'], DLGROUPS = { CAP: ['CAP'], SH: ['SSCC', 'HO'] }, DLGROUP_NAME = { CAP: 'CAPAREL', SH: 'SSCC & Head-Office Employees' };
function tgrp(prog) { return prog === 'CAP' ? 'CAP' : 'SH'; }
function isOth(prog, t) { return prog === 'CAP' && /^\s*others?\b/i.test(t || ''); }   // v10.5: CAPAREL has no “Others” — the real description must be picked
function hasOth(c) { return effItems(c).some(function (x) { return isOth(c.prog, x.desc || c.type); }); }
function typesFor(prog) { return (S.typesAll || []).filter(function (t) { return t.active && (t.grp || 'CAP') === tgrp(prog) && !isOth(prog, t.name); }).map(function (t) { return t.name; }); }
var GROUPS = ['NORTH', 'SOUTH', 'VISMIN'], STATUSES = ['Draft', 'Submitted', 'Returned', 'Validated', 'Rejected', 'Endorsed'], OUTCOMES = ['With Add-back', 'No Add-back', 'Complete Payment'];
var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], DAYL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
var ERR = {
  NEED_REASON: 'Pick the reason.', CANT_REJECT_DATES: 'Dates can only be rejected before the concern is submitted to HR.',
  DEADLINE_PASSED: 'The deadline for this cut-off has passed. Ask the Payroll team if it can be extended.',
  EMPLOYEE_NOT_IN_STATION: 'Pick the employee from your station’s list.', NO_NAME: 'Type the employee’s full name.', NOT_IN_ACTIVE_LIST: 'This name is not on your station’s SSCC Active List. Check the spelling or type the Employee No. If the person is really missing, message Payroll Support.', NAME_NOT_UNIQUE: 'More than one person has this name. Type the Employee No. too.', MAINTENANCE: 'K-Pay is under maintenance right now. Please try again later.', LOCKED: 'This concern can no longer be changed.',
  FUTURE_DATE: 'One of the dates has not happened yet.', DATES_IN_TWO_CUTOFFS: 'The dates are in two different payroll cut-offs. Raise them separately.',
  NO_STATION: 'Pick the station.', NO_DATES: 'Add at least one date.', BAD_DATE: 'Check the year of the date — type the full year (e.g. 2026).', BAD_STATUS: 'That change is not allowed.', NOT_ALLOWED: 'You are not allowed to do that.',
  INVITE_INVALID: 'The email or invite code is not right, or the code was already used.', 'Database error saving new user': 'The email or invite code is not right, or the code was already used.',
  'Invalid login credentials': 'Wrong email/username or password.', SHORT_PASSWORD: 'The password needs at least 8 characters.',
  PICK_DESC: '“Others” is no longer used in CAPAREL. Pick the real Description of Concern for each date.',
  NO_OPEN_CUTOFF: 'No cut-off is open for raising concerns right now. The Payroll team opens it.',
  ALREADY_DONE: 'This concern is already done (HR result is in), so it cannot be re-raised.', NOT_EDITABLE: 'This concern can no longer be edited. Re-raise it instead.',
  LOGIN_TAKEN: 'That email/username is already used by another login.', STATION_HAS_LOGIN: 'This station already has a login. Change its email or password instead.', BAD_LOGIN: 'Type an email or a username.'
};

/* ---------- small helpers ---------- */
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function e(v) { return String(v === null || v === undefined ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function p2(n) { return ('0' + n).slice(-2); }
function iso(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
function D(s) { return new Date(s + 'T00:00:00'); }
function addDays(s, n) { var d = D(s); d.setDate(d.getDate() + n); return iso(d); }
function today() { return iso(new Date()); }
/* v9.1: a date typed with a 2-digit year (12/12/26) becomes year 0026 in the date box: read it as 2026 */
function fixYear(d) { d = String(d || ''); return /^00\d\d-\d\d-\d\d$/.test(d) ? '20' + d.slice(2) : d; }
document.addEventListener('focusout', function (ev) {
  var t = ev.target; if (!t || t.type !== 'date' || !t.value) return;
  var f = fixYear(t.value); if (f !== t.value) { t.value = f; setTimeout(function () { if (!t.isConnected) return; t.dispatchEvent(new Event('input', { bubbles: true })); t.dispatchEvent(new Event('change', { bubbles: true })); }, 0); }
}, true);
function md(s) { var d = D(s); return MON[d.getMonth()] + ' ' + p2(d.getDate()); }
function mdy(s) { var d = D(s); return MON[d.getMonth()] + ' ' + p2(d.getDate()) + ', ' + d.getFullYear(); }
function dtime(t) { if (!t) return ''; var d = new Date(t), h = d.getHours(); return MON[d.getMonth()] + ' ' + p2(d.getDate()) + ', ' + d.getFullYear() + ' ' + (h % 12 || 12) + ':' + p2(d.getMinutes()) + ' ' + (h < 12 ? 'AM' : 'PM'); }
function tshort(t) { var d = new Date(t), h = d.getHours(); return DAY[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + p2(d.getDate()) + ' · ' + (h % 12 || 12) + ':' + p2(d.getMinutes()) + ' ' + (h < 12 ? 'AM' : 'PM'); }
function ref(id) { return 'PC-' + ('00000' + id).slice(-6); }
function peso(n) { return '₱' + (+n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function ordn(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
function rand(n, set) { set = set || 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; var a = new Uint32Array(n), o = ''; crypto.getRandomValues(a); for (var i = 0; i < n; i++) o += set[a[i] % set.length]; return o; }
var LOGIN_DOMAIN = (CFG.loginDomain || 'payroll-portal.app').toLowerCase();
function slugName(n) { return String(n || '').toLowerCase().replace(/^\s*\d+\s*-\s*/, '').replace(/\s*-\s*[a-z]+\s*$/, '').replace(/[^a-z0-9]/g, ''); }
function loginEmail(v) { v = String(v || '').trim().toLowerCase(); if (!v) return ''; if (v.indexOf('@') >= 0) return v; var st = S.stations && S.stations.filter(function (s) { return s.no === +v; })[0]; return (/^\d+$/.test(v) && st ? slugName(st.name) : slugName(v) || v.replace(/[^a-z0-9._-]/g, '')) + '@' + LOGIN_DOMAIN; }
function userLabel(em) { em = String(em || ''); return em.slice(-LOGIN_DOMAIN.length - 1) === '@' + LOGIN_DOMAIN ? em.slice(0, -LOGIN_DOMAIN.length - 1) : em; }
function errText(er) { var m = (er && (er.message || er.msg || er.error_description)) || String(er || 'Something went wrong'); var ab = m.match(/ALREADY_ADDED_BACK\|([^|]+)\|([^|]+)\|([^|\n]+)/); if (ab) return 'Already added back: ' + ab[1] + ' was ' + ab[3] + ' — ' + ab[2] + '. Remove this date. ' + (/^PC-/.test(ab[2]) ? 'If the add-back was incomplete, open ' + ab[2] + ' and tap “Re-raise”.' : 'If the add-back was incomplete, message Payroll Support.'); var a = m.match(/ALREADY_RAISED\|([^|]+)\|(PC-\d+)/); if (a) return 'Already raised: ' + a[1] + ' is already in ' + a[2] + '. Re-raise ' + a[2] + ' instead of raising it again.'; for (var k in ERR) if (m.indexOf(k) >= 0) return ERR[k]; return m; }

/* ---------- cut-offs and deadlines (same rules as in the database) ---------- */
function semi() { return [Math.max(1, Math.min(28, +S.set.semi_a || 7)), Math.max(2, Math.min(28, +S.set.semi_b || 22))]; }
function semiText() { var s = semi(); return ordn(s[0]) + ' – ' + ordn(s[1] - 1) + ' · ' + ordn(s[1]) + ' – ' + ordn(s[0] - 1); }
function period(prog, d) {
  var x = D(d);
  if (prog === 'CAP') { var s0 = new Date(x); s0.setDate(x.getDate() - x.getDay()); var e0 = new Date(s0); e0.setDate(s0.getDate() + 6); return [iso(s0), iso(e0)]; }
  var a = semi()[0], b = semi()[1], dd = x.getDate(), y = x.getFullYear(), m = x.getMonth();
  if (dd >= a && dd < b) return [iso(new Date(y, m, a)), iso(new Date(y, m, b - 1))];
  if (dd >= b) return [iso(new Date(y, m, b)), iso(new Date(y, m + 1, a - 1))];
  return [iso(new Date(y, m - 1, b)), iso(new Date(y, m, a - 1))];
}
function pshift(prog, start, n) { var p = period(prog, start); for (var i = 0; i < Math.abs(n); i++) p = n > 0 ? period(prog, addDays(p[1], 1)) : period(prog, addDays(p[0], -1)); return p; }
function plabel(s, en, long) { var a = D(s), b = D(en); return MON[a.getMonth()] + ' ' + p2(a.getDate()) + ' – ' + MON[b.getMonth()] + ' ' + p2(b.getDate()) + (long ? ', ' + b.getFullYear() : ''); }
function plabelOf(prog, s, long) { return plabel(s, period(prog, s)[1], long); }
/* cut-offs are set by hand by the Payroll team (Cut-offs & Deadlines) */
function cutsFor(prog) { var g = tgrp(prog); return (S.cuts || []).filter(function (c) { return c.grp === g; }); }
function cutRec(prog, start) { return cutsFor(prog).filter(function (c) { return c.start_d === start; })[0] || null; }
function cutOpenNow(c) { var n = Date.now(); return new Date(c.opens_at).getTime() <= n && n <= new Date(c.closes_at).getTime(); }
function deadline(prog, start) { var c = cutRec(prog, start); return c ? new Date(c.closes_at) : null; }
function isOpen(prog, start) { var c = cutRec(prog, start); return !!c && cutOpenNow(c); }
function currentCut(prog) { var o = cutsFor(prog).filter(cutOpenNow).sort(function (a, b) { return b.start_d.localeCompare(a.start_d); })[0]; return o ? [o.start_d, o.end_d] : null; }
function dueText(d) {
  if (!d) return 'No deadline set'; var left = d.getTime() - Date.now(), h = d.getHours(), tm = (h % 12 || 12) + ':' + p2(d.getMinutes()) + ' ' + (h < 12 ? 'AM' : 'PM');
  if (left < 0) return 'Closed ' + MON[d.getMonth()] + ' ' + p2(d.getDate()) + ', ' + tm;
  if (left < 3600e3) return 'Closes in ' + Math.max(1, Math.floor(left / 60e3)) + ' min';
  if (left < 86400e3) return 'Closes in ' + Math.floor(left / 3600e3) + ' h · ' + tm;
  return 'Until ' + DAY[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + p2(d.getDate()) + ' · ' + tm;
}
function openPeriods(prog) { return cutsFor(prog).filter(cutOpenNow).sort(function (a, b) { return a.start_d.localeCompare(b.start_d); }).map(function (c) { return [c.start_d, c.end_d]; }); }
/* the payroll cut-off a date belongs to: the cut-off set by the Payroll team that holds it, else the usual period */
function payPeriod(prog, d) { var c = cutsFor(prog).filter(function (x) { return x.start_d <= d && d <= x.end_d; }).sort(function (a, b) { return b.start_d.localeCompare(a.start_d); })[0]; return c ? [c.start_d, c.end_d] : period(prog, d); }
function payOf(c) { if (c.pay_s) return [c.pay_s, c.pay_e]; var d = String(c.dates || '').split(',').filter(Boolean).sort().pop() || c.concern_date; return d ? payPeriod(c.prog, d) : [c.cutoff, c.cutoff_end]; }
function paylabel(c, long) { var p = payOf(c); return plabel(p[0], p[1], long); }
function hrCut(s, en) { return md(s).replace(' ', '') + ' ' + md(en).replace(' ', ''); }
function dshort(s) { var d = D(s); return MON[d.getMonth()] + ' ' + d.getDate(); }
/* HDI codes (company codes) — Payroll's usual order */
var HDI_ORDER = ['FGI', 'RBI', 'RAI', 'RMI', 'ASF', 'RGI', 'RASI', 'REPI', 'FFC', 'FFFCI'];
function hdiOf(c) { return c.seg === 'HO' ? 'HO' : ((S.stById[c.station_id] || {}).code || '—'); }
function hdiRank(k) { var i = HDI_ORDER.indexOf(k); return i < 0 ? (k === 'TEST' ? 98 : k === 'HO' ? 99 : 50) : i; }
function hdiName(k) { if (k === 'HO') return 'Head Office'; var s0 = S.stations.filter(function (x) { return x.code === k && x.company; })[0]; return s0 ? s0.company : k; }
function isTestC(c) { return c.seg === 'SC' && (S.stById[c.station_id] || {}).code === 'TEST'; }
/* per-date description (tagging); the Payroll team's correction wins */
function effItems(c) { return Array.isArray(c.final_items) && c.final_items.length ? c.final_items : itemsOf(c); }
function tagsOf(c) { var t = {}; effItems(c).forEach(function (x) { if (x.desc) t[x.desc] = 1; }); return Object.keys(t); }
function descText(c, sep) { var it = effItems(c); if (it.length === 1) return it[0].desc || c.final_type || c.type; return it.map(function (x) { return dshort(x.d) + ' – ' + (x.desc || ''); }).join(sep || '\n'); }
function typeLabel(c) { var t = tagsOf(c); return t.length > 1 ? t.length + ' descriptions' : (t[0] || c.final_type || c.type); }
/* greetings and tenure */
function stationShort(n) { var x = String(n || '').replace(/^\s*\d+\s*-\s*/, '').replace(/\s*-\s*[A-Za-z]+\s*$/, '').trim(); if (x === x.toUpperCase()) x = x.toLowerCase().replace(/\b\w/g, function (c) { return c.toUpperCase(); }); return /station$/i.test(x) ? x : x + ' Station'; }
function greetName() { if (S.me.role === 'station') return stationShort((S.stById[S.me.station_id] || {}).name || 'Station'); var n = String(S.me.name || userLabel(S.me.email)).trim(); return n.split(/\s+/)[0] || n; }
function greeting() { return 'Masayang Araw, ' + greetName(); }
function tenure(dh, id) {
  if (dh) { var a = D(dh), b = new Date(), m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth() - (b.getDate() < a.getDate() ? 1 : 0); if (m < 0) m = 0; var y = Math.floor(m / 12), mo = m % 12;
    return { t: (y ? y + ' yr' + (y > 1 ? 's' : '') : '') + (y && mo ? ' ' : '') + (mo || !y ? mo + ' mo' + (mo === 1 ? '' : 's') : ''), since: 'Hired ' + mdy(dh), m: m, est: false }; }
  var yy = String(id || '').match(/^(20\d\d|19\d\d)\d{4,}$/); if (yy) { var n = new Date().getFullYear() - +yy[1]; return { t: n < 1 ? 'Under 1 yr' : '~' + n + ' yr' + (n > 1 ? 's' : ''), since: 'Est. from the employee ID (hired ' + yy[1] + ')', m: n * 12, est: true }; }
  return null;
}
function tenureCell(x) { var t = tenure(x.date_hired, x.emp_id || x.id); if (!t) return '<span class="muted">—</span>'; var lv = t.m >= 60 ? 't5' : t.m >= 24 ? 't2' : t.m >= 12 ? 't1' : 't0'; return '<span class="ten ' + lv + (t.est ? ' est' : '') + '" title="' + e(t.since) + '">' + e(t.t) + '</span>'; }
function datesLabel(csv, year) {
  var ds = String(csv || '').split(',').filter(Boolean).sort(), out = [], last = '';
  ds.forEach(function (d) { var x = D(d), m = MON[x.getMonth()]; out.push((m === last ? '' : m + ' ') + x.getDate()); last = m; });
  return out.join(', ') + (year && ds.length ? ', ' + D(ds[ds.length - 1]).getFullYear() : '');
}
function progDesc(p) { return p === 'CAP' ? 'Weekly · Sunday to Saturday' : semiText(); }
function pbadge(p) { return '<span class="pb p-' + p.toLowerCase() + '">' + e(PROGS[p] || p) + '</span>'; }
var ST_LABEL = { Submitted: 'To be validated', Validated: 'Endorsed to HR', Endorsed: 'Submitted to HR' };   // v8: validated = endorsed to HR; then submitted to HR
function stLabel(st) { return ST_LABEL[st] || st; }
function badge(st) { return '<span class="badge b-' + st.toLowerCase() + '">' + e(stLabel(st)) + '</span>'; }
function obadge(o) { if (!o) return ''; return '<span class="badge ' + ({ 'With Add-back': 'oa', 'No Add-back': 'on', 'Complete Payment': 'oc' }[o] || 'on') + '">' + e(o) + '</span>'; }
function cperiod(c, long) { return plabel(c.cutoff, c.cutoff_end, long); }
function place(c) { return c.seg === 'HO' ? (c.department || 'Head Office') : ((S.stById[c.station_id] || {}).name || ''); }
function grpOf(c) { return c.seg === 'HO' ? 'HEAD OFFICE' : ((S.stById[c.station_id] || {}).grp || ''); }

/* ---------- Viber: message the Payroll Support Assistant ---------- */
var VIBER_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M11.4 1C6.9 1.1 2.6 2.2 2.1 8.6c-.2 2.8-.1 5.4.6 7.5.5 1.6 1.8 3.2 3.6 3.8v3c0 .6.7.9 1.1.5l2.7-2.8c3.3.1 6.6-.3 8.6-2 2.6-2.3 2.4-7.4 1.9-10.3C20 3 16.6 1 11.4 1zm.3 2c4.3 0 7.1 1.5 7.7 5.1.5 2.6.6 6.5-1.3 8.2-1.6 1.4-4.5 1.6-7.4 1.5l-2.3 2.4v-2.6c-1.6-.4-2.6-1.6-3-2.8-.6-1.8-.7-4.1-.5-6.6.4-4.6 3.2-5.2 6.8-5.2zm.4 2.2a.5.5 0 0 0 0 1c1.4 0 2.5.4 3.3 1.2.8.8 1.2 1.9 1.2 3.3a.5.5 0 0 0 1 0c0-1.6-.5-3-1.5-4-1-1-2.4-1.5-4-1.5zm-3.4.5c-.3 0-.6.1-.9.4-.6.6-1 1.3-.8 2 .5 1.7 1.4 3.2 2.6 4.4 1.2 1.2 2.7 2.1 4.4 2.6.7.2 1.4-.2 2-.8.5-.5.4-1.2-.1-1.5l-1.4-1c-.4-.3-1-.2-1.3.2l-.4.5c-1.4-.6-2.6-1.8-3.2-3.2l.5-.4c.4-.3.5-.9.2-1.3l-1-1.4c-.2-.3-.4-.5-.6-.5zm3.5.9a.5.5 0 0 0 0 1c1.3.1 2.1.9 2.2 2.2a.5.5 0 0 0 1 0c-.1-1.8-1.4-3.1-3.2-3.2z"/></svg>';
function viberNum() { var n = String(S.set.viber_num || '09216640975').replace(/[^\d+]/g, ''); if (/^0\d{10}$/.test(n)) n = '+63' + n.slice(1); else if (/^63\d{10}$/.test(n)) n = '+' + n; return n; }
function viberName() { return S.set.viber_name || 'DL Contestable Oxina · Payroll Support Assistant'; }
function viberModal() {
  var n = viberNum(), local = n.replace(/^\+63/, '0'), nm = viberName().split('·');
  var d = modal('Message Payroll Support', '<div class="vb-card"><div class="vb-av">' + VIBER_SVG + '</div><div><b>' + e(nm[0].trim()) + '</b><span>' + e((nm[1] || 'Payroll Support Assistant').trim()) + '</span><span class="mono">' + e(local) + '</span></div></div>' +
    '<p class="muted small">Tap the button to open a Viber chat. Include your station, the employee and the PC number so the concern is found fast.</p>' +
    '<div class="btnrow vb-acts"><a class="btn viber big" href="viber://chat?number=' + encodeURIComponent(n) + '">' + VIBER_SVG + ' Open Viber chat</a><a class="btn ghost" href="tel:' + e(n) + '">📞 Call</a><button class="btn ghost" type="button" id="vbcopy">Copy number</button></div>' +
    '<p class="muted small">No Viber on this device? Copy the number and message it from your phone.</p>');
  $('#vbcopy', d).onclick = async function () { toast(await copyText(local) ? '✓ Number copied: ' + e(local) : e(local)); };
}
/* ---------- live countdown: any element with data-until="ISO time" ---------- */
var tickT = null;
function countdown(t) {
  var ms = new Date(t).getTime() - Date.now(); if (ms <= 0) return 'Closed';
  var sec = Math.floor(ms / 1000), d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), m = Math.floor(sec % 3600 / 60), x = sec % 60;
  return (d ? d + 'd ' : '') + p2(h) + ':' + p2(m) + ':' + p2(x);
}
function ticks() {
  function run() { var any = false; $$('[data-until]').forEach(function (el) { any = true; var left = new Date(el.dataset.until).getTime() - Date.now(); el.textContent = countdown(el.dataset.until); var b = el.closest('.timer'); if (b) { b.classList.toggle('soon', left > 0 && left < 86400e3); b.classList.toggle('urgent', left > 0 && left < 3600e3); b.classList.toggle('over', left <= 0); } }); if (!any) { clearInterval(tickT); tickT = null; } }
  run(); if (!tickT) tickT = setInterval(run, 1000);
}
function timerBox(prog, label) {
  var c = currentCut(prog), dl = c ? deadline(prog, c[0]) : null;
  if (!c || !dl) return '';
  return '<div class="timer"><div class="tm-l"><small>' + e(label || 'Time left to raise concerns') + '</small><b>Cut-off ' + e(plabel(c[0], c[1], true)) + '</b><span>Closes ' + e(tshort(dl)) + '</span></div><div class="tm-c" data-until="' + dl.toISOString() + '">' + countdown(dl) + '</div></div>';
}

/* ---------- UI feedback ---------- */
var toastT;
function toast(msg, bad) { var t = $('#toast'); t.innerHTML = msg; t.className = 'toast' + (bad ? ' bad' : ''); clearTimeout(toastT); toastT = setTimeout(function () { t.className = 'toast hidden'; }, bad ? 7000 : 4500); }
function busy(on, txt, pct) { var b = $('#busy'); b.classList.toggle('hidden', !on); if (txt) $('#busy-t').textContent = txt; var pg = $('#busy-p'); pg.classList.toggle('hidden', pct === undefined || pct === null); if (pct !== undefined && pct !== null) $('i', pg).style.width = Math.round(pct * 100) + '%'; }
function flash(msg, kind) { S.flash = S.flash || []; S.flash.push([kind || 'ok', msg]); }
async function run(label, fn) { busy(true, label); try { return await fn(); } catch (er) { console.error(er); toast(e(errText(er)), true); throw er; } finally { busy(false); } }
function must(r) { if (r && r.error) throw r.error; return r ? r.data : null; }

/* ---------- data ---------- */
async function fetchAll(build, size) {   // Supabase returns at most 1,000 rows per request: read page by page
  size = size || 1000; var out = [], from = 0;
  for (;;) { var r = await build().range(from, from + size - 1); if (r.error) throw r.error; out = out.concat(r.data || []); if (!r.data || r.data.length < size) break; from += size; }
  return out;
}
async function loadBasics() {
  maintCheck();
  var r = await Promise.all([sb.from('settings').select('k,v'), sb.from('deadlines').select('prog,cutoff,deadline'), sb.from('concern_types').select('*').order('sort'), fetchAll(function () { return sb.from('stations').select('*').order('no'); }), sb.from('cutoffs').select('*').order('start_d', { ascending: false }).limit(400)]);
  S.set = {}; (must(r[0]) || []).forEach(function (x) { S.set[x.k] = x.v; });
  S.dl = {}; (must(r[1]) || []).forEach(function (x) { if (x.deadline) S.dl[x.prog + '|' + x.cutoff] = x.deadline; });
  S.typesAll = must(r[2]) || []; S.types = S.typesAll.filter(function (t) { return t.active; }).map(function (t) { return t.name; });
  S.cuts = must(r[4]) || [];
  S.stations = r[3]; S.stById = {}; S.stations.forEach(function (s) { S.stById[s.id] = s; });
}
function ownerKey() { return S.me.role === 'station' && S.me.station_id ? 'S' + S.me.station_id : 'U' + S.me.id; }
function ownerFilter(q) { return S.me.role === 'station' && S.me.station_id ? q.eq('station_id', S.me.station_id) : q.eq('user_id', S.me.id); }
async function logAct(cid, action, note) { await sb.from('concern_log').insert({ concern_id: cid, user_id: S.me.id, who: S.me.name || userLabel(S.me.email), action: action, note: note || null }); }
function loadScript(src) { return new Promise(function (ok, bad) { if ($('script[src="' + src + '"]')) return ok(); var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { bad(new Error('Could not load ' + src)); }; document.head.appendChild(s); }); }
function needXLSX() { return typeof XLSX !== 'undefined' ? Promise.resolve() : loadScript('https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js'); }

/* ---------- router ---------- */
function go(page, q) { var h = '#/' + page + (q ? '?' + new URLSearchParams(q).toString() : ''); if (location.hash === h) route(); else location.hash = h; }
function parseHash() { var h = location.hash.replace(/^#\/?/, ''), i = h.indexOf('?'); return { page: (i < 0 ? h : h.slice(0, i)) || 'home', q: Object.fromEntries(new URLSearchParams(i < 0 ? '' : h.slice(i + 1))) }; }
var PAGES = {}, ADMIN_PAGES = ['validate', 'endorse', 'batches', 'batch', 'all', 'users', 'stations', 'employees', 'settings', 'deadlines', 'attupload', 'setup', 'addback', 'upx', 'hrimport'], STATION_PAGES = ['roster', 'att'], USER_PAGES = ['notifs'];
var routing = false;
/* ---------- v9: maintenance mode (only the Payroll team can use K-Pay) ---------- */
var MAINT_DEFAULT = 'Your Madamshiee is currently upgrading the system, fixing bugs, and working on new features to make your payroll experience smoother and better!\n\nYou may experience temporary interruptions while improvements are underway.\n\nKonting pasensya lang po. Your Madamshiee is working her magic!';
async function maintCheck() { try { var r = await sb.rpc('kp_status'); if (!r.error) S.maint = r.data || {}; } catch (x) {} }
function maintCard(compact) {
  var msg = (S.maint && S.maint.msg) || MAINT_DEFAULT;
  return '<div class="mt-card' + (compact ? ' compact' : '') + '"><div class="mt-gear" aria-hidden="true"><span>⚙</span><span>⚙</span><i>🛠</i></div><div class="mt-kick">K-PAY · SYSTEM UPDATE</div><h2>System Maintenance in Progress</h2>' +
    '<div class="mt-msg">' + msg.split(/\n{2,}/).map(function (p) { return '<p>' + e(p).replace(/\n/g, '<br>') + '</p>'; }).join('') + '</div><div class="mt-bar"><i></i></div><div class="mt-sign">K-Pay — Ang inyong Kaagapay sa Payroll.</div></div>';
}
function maintScreen() {
  document.body.className = 'maint'; document.title = 'Maintenance · K-Pay';
  $('#root').innerHTML = '<div class="mt-wrap"><img class="mt-logo" src="psWide.png" alt="Payroll Support">' + maintCard() + '<div class="mt-acts"><button class="btn" type="button" id="mtre">↻ Check again</button><button class="btn ghost" type="button" id="mtout">Log out</button></div><p class="mt-who">Signed in as ' + e(S.me.name || userLabel(S.me.email)) + '</p></div>';
  $('#mtre').onclick = async function () { await maintCheck(); if (!(S.maint && S.maint.maintenance)) { toast('✓ K-Pay is back!'); route(); } else toast('Still under maintenance. Thank you for waiting!'); };
  $('#mtout').onclick = function () { return kpOut(); };
}
async function route() {
  if (routing) return; routing = true;
  var lt = setTimeout(function () { document.documentElement.classList.add('kp-loading'); }, 120);   // thin bar on top while the page loads
  try {
    var r = parseHash(); S.route = r.page; S.q = r.q;
    if (!S.me) { if (r.page !== 'signup') r.page = 'login'; return await (PAGES[r.page])(); }
    if (S.me.must_change && r.page !== 'password') return go('password');
    if (S.me.role !== 'admin') { await maintCheck(); if (S.maint && S.maint.maintenance) return maintScreen(); }
    if (S.me.role === 'admin' && !S.stations.filter(function (x) { return x.code !== 'TEST'; }).length && r.page !== 'setup' && r.page !== 'password') return go('setup');
    if (ADMIN_PAGES.indexOf(r.page) >= 0 && S.me.role !== 'admin') return go('home');
    if (STATION_PAGES.indexOf(r.page) >= 0 && S.me.role !== 'station') return go('home');
    if (USER_PAGES.indexOf(r.page) >= 0 && S.me.role === 'admin') return go('home');
    if (S.me.role === 'ho') { S.seg = 'HO'; S.prog = 'HO'; if (r.page === 'choose' || r.page === 'home') return go('raise'); }
    else if (S.me.role === 'station') { S.seg = 'SC'; if (!S.prog && ['choose', 'password'].indexOf(r.page) < 0) return go('choose'); }
    else { S.seg = null; S.prog = null; if (r.page === 'choose') return go('home'); }
    if (!PAGES[r.page]) return go('home');
    window.scrollTo(0, 0); document.body.classList.remove('drawer');
    await PAGES[r.page]();
  } catch (er) { console.error(er); toast(e(errText(er)), true); } finally { routing = false; clearTimeout(lt); document.documentElement.classList.remove('kp-loading'); }
}
window.addEventListener('hashchange', route);

/* ---------- layout (v10: white grouped sidebar on web · bottom menu with the red + on phones) ---------- */
var ICO = { home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.6c2.4.2 4.2 1.9 5 4.9"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.2 4.2-6.5 8-6.5s7 2.3 8 6.5"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', plus: '<path d="M12 5v14M5 12h14"/>', list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 21a2 2 0 0 0 4 0"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M20 16l-5-5-8 8.5"/>',
  alert: '<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.5v.5"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-3"/>',
  peso: '<path d="M7 21V3h6a4.5 4.5 0 0 1 0 9H7"/><path d="M4 7h15M4 10h15"/>', fuel: '<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11"/><path d="M15 8l3 3v7a1.5 1.5 0 0 0 3 0v-8l-3-3"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  swap: '<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>', key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>', out: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4"/>' };
function ico(n, sz) { return '<svg class="ico" aria-hidden="true" width="' + (sz || 20) + '" height="' + (sz || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICO[n] || '') + '</svg>'; }
function navItems() {
  if (S.me.role === 'admin') return [['-', 'Work'], ['home', 'grid', 'Dashboard'], ['validate', 'list', 'Payroll Concerns'], ['raise', 'plus', 'Raise a Concern'], ['deadlines', 'clock', 'Cut-offs & Deadlines'],
    ['-', 'Payroll & HR'], ['upx', 'upload', 'Uploadtrix'], ['attupload', 'cal', 'HR Attendance Summary'], ['addback', 'peso', 'Add-back Report'],
    ['-', 'Setup'], ['employees', 'users', 'Active List of Employees'], ['stations', 'fuel', 'Stations'], ['users', 'user', 'Users'], ['settings', 'gear', 'Settings'], ['-', 'Help'], ['manual', 'book', 'Manual & Tagging Guide']];
  if (S.me.role === 'ho') return [['-', 'Work'], ['raise', 'plus', 'Raise a Concern'], ['mine', 'list', 'My Concerns'], ['notifs', 'bell', 'Notifications'], ['-', 'Help'], ['manual', 'book', 'Manual & Tagging Guide'], ['viber', 'chat', 'Message Payroll Support']];
  return [['-', 'Work'], ['home', 'home', 'Overview'], ['raise', 'plus', 'Raise a Concern'], ['mine', 'list', 'My Concerns'], ['notifs', 'bell', 'Notifications'], ['-', 'Station'], ['roster', 'users', 'Active List of Employees']].concat(S.prog === 'CAP' ? [['att', 'cal', 'HR Attendance Processed']] : [])
    .concat([['-', 'Help'], ['manual', 'book', 'Manual & Tagging Guide'], ['viber', 'chat', 'Message Payroll Support']]);
}
function tabsFor() {   // phone bottom menu: two tabs · the red + · two tabs
  if (S.me.role === 'admin') return [['home', 'grid', 'Dashboard'], ['validate', 'list', 'Concerns'], ['raise', 'plus', ''], ['deadlines', 'clock', 'Cut-offs'], ['menu', 'menu', 'Menu']];
  if (S.me.role === 'ho') return [['mine', 'list', 'Concerns'], ['manual', 'book', 'Guide'], ['raise', 'plus', ''], ['viber', 'chat', 'Message'], ['menu', 'menu', 'Menu']];
  return [['home', 'home', 'Home'], ['mine', 'list', 'Concerns'], ['raise', 'plus', '']].concat(S.prog === 'CAP' ? [['att', 'cal', 'Attendance']] : [['roster', 'users', 'Employees']]).concat([['menu', 'menu', 'Menu']]);
}
var NAV_ALIAS = { endorse: 'validate', batches: 'validate', batch: 'validate', all: 'validate', hrimport: 'validate' };
function navOn(k) { var p = NAV_ALIAS[S.route] || S.route; return p === k; }
async function badgeCounts() {
  var c = {};
  try {
    if (S.me.role === 'admin') c.validate = (await sb.from('concerns').select('id', { count: 'exact', head: true }).eq('status', 'Submitted')).count || 0;
    else if (S.prog) c.mine = (await ownerFilter(sb.from('concerns').select('id', { count: 'exact', head: true }).eq('prog', S.prog).in('status', ['Draft', 'Returned']))).count || 0;
    if (S.me.role !== 'admin') { c.notifs = (await sb.from('notifications').select('id', { count: 'exact', head: true }).is('read_at', null)).count || 0; S.unread = c.notifs; }
  } catch (er) {}
  return c;
}
function bellBtn(n) { if (S.me.role === 'admin') return ''; return '<a class="bell' + (S.route === 'notifs' ? ' on' : '') + '" href="#/notifs" aria-label="Notifications' + (n ? ', ' + n + ' new' : '') + '">' + ico('bell', 20) + (n ? '<em>' + (n > 99 ? '99+' : n) + '</em>' : '') + '</a>'; }
function cutCards(cls) {   // the yellow cut-off card(s) of the open cut-off · station and Head Office
  if (!S.prog) return '';
  var ops = openPeriods(S.prog);
  if (!ops.length) return '<div class="cutc ' + (cls || '') + ' closed"><div class="cutc-k">NO CUT-OFF OPEN</div><b>Not open yet</b><span class="cutc-s">The Payroll team opens the cut-off.</span></div>';
  return ops.map(function (pp) {
    var dl = deadline(S.prog, pp[0]);
    return '<div class="cutc ' + (cls || '') + '">' + sunSvg('cutc-sun') + '<div class="cutc-k">OPEN CUT-OFF' + (dl ? ' · CLOSES IN <b data-until="' + dl.toISOString() + '">' + countdown(dl) + '</b>' : '') + '</div><b>' + e(plabel(pp[0], pp[1], true)) + '</b></div>';
  }).join('');
}
async function page(title, kicker, html, o) {
  o = o || {};
  var counts = await badgeCounts(), p = S.route, root = $('#root'), st = S.stById[S.me.station_id] || {};
  document.body.className = 'v10'; document.title = title + ' · K-Pay';
  var fl = (S.flash || []).map(function (f) { return '<div class="alert ' + f[0] + '">' + f[1] + '</div>'; }).join(''); S.flash = [];
  var who = S.me.name || userLabel(S.me.email), roleTxt = S.me.role === 'admin' ? 'Payroll team · Admin' : S.me.role === 'ho' ? 'Head Office' : 'Station account';
  var navH = navItems().map(function (n) {
    if (n[0] === '-') return '<div class="navsec">' + e(n[1]) + '</div>';
    if (n[0] === 'viber') return '<button type="button" class="nv-viber" data-viber>' + '<i>' + ico(n[1]) + '</i><span>' + e(n[2]) + '</span></button>';
    return '<a href="#/' + n[0] + '" class="' + (navOn(n[0]) ? 'on' : '') + '"><i>' + ico(n[1]) + '</i><span>' + e(n[2]) + '</span>' + (counts[n[0]] ? '<em class="' + (n[0] === 'validate' || n[0] === 'notifs' ? 'hot' : '') + '">' + counts[n[0]] + '</em>' : '') + '</a>';
  }).join('');
  root.innerHTML = '<div class="shell"><aside class="side" id="side" aria-label="Menu"><div class="sh-grip" aria-hidden="true"></div>' +
    '<a class="brand" href="#/home"><img class="br-rp" src="rephil.png" alt="Rephil"><span class="br-sep"></span><img class="br-ps" src="psMark.png" alt="Payroll Support"><div><b>K-Pay</b><span>Payroll Concerns Portal</span></div></a>' +
    (S.me.role === 'station' && S.prog ? '<a class="segchip" href="#/choose" title="' + e(PROGS[S.prog] + ' · ' + PROG_DESC[S.prog]) + '"><span><small>' + e(stationShort(st.name || 'Station')) + '</small><b>' + e(PROGS[S.prog]) + '</b>' + (S.prog === 'SSCC' ? '<em class="seg-d">Supervisors and Cash Custodians</em>' : '') + '</span><i>' + ico('swap', 18) + '</i></a>' : S.me.role === 'ho' ? '<div class="segchip"><span><small>Working on</small><b>Head-Office Employees</b></span></div>' : '') +
    '<nav>' + navH + '</nav><div class="grow"></div>' + (S.me.role !== 'admin' ? cutCards('side-cut') : '') +
    '<div class="who"><span class="av">' + e((who || '?').trim().charAt(0).toUpperCase()) + '</span><div class="who-t"><b>' + e(who) + '</b><span>' + e(roleTxt) + '</span></div>' +
    '<a class="ib2" href="#/password" title="Change password" aria-label="Change password">' + ico('key', 18) + '</a><button class="ib2" id="logout" type="button" title="Log out" aria-label="Log out">' + ico('out', 18) + '</button></div></aside>' +
    '<div class="backdrop" id="backdrop"></div><div class="main"><header class="mtop"><img src="psMark.png" alt=""><div class="mt-t"><b>' + e(o.mh || title) + '</b><span>' + e(S.prog ? (S.me.role === 'station' ? stationShort(st.name || '') + ' · ' + PROGS[S.prog] : 'Head-Office Employees') : 'K-Pay · Payroll team') + '</span></div>' + bellBtn(counts.notifs) + '</header>' +
    '<header class="phead"><div>' + (kicker ? '<div class="kick">' + e(kicker) + '</div>' : '') + '<h1>' + e(o.h1 || title) + '</h1></div>' + (o.right || S.me.role !== 'admin' ? '<div class="ph-r">' + bellBtn(counts.notifs) + (o.right || '') + '</div>' : '') + '</header>' +
    '<div class="page" id="pg">' + (S.me.role === 'admin' && S.maint && S.maint.maintenance ? '<div class="maint-on"><b>🛠 Maintenance mode is ON.</b> Stations and Head-Office users can’t use K-Pay right now. <a href="#/settings">Turn it off in Settings</a></div>' : '') + fl + html + '</div><footer class="foot">K-Pay · Kaagapay sa Payroll · Payroll Concerns and Resolution Portal</footer></div></div>' +
    (S.me.role !== 'admin' ? '<button type="button" class="vfab" id="vfab" aria-label="Message Payroll Support on Viber"><span class="vf-i">' + VIBER_SVG + '</span><span class="vf-t">Message Payroll Support</span></button>' : '') +
    '<nav class="tabs" aria-label="Main">' + tabsFor().map(function (t) {
      if (t[0] === 'menu') return '<button type="button" class="tab" id="tabmenu"><i>' + ico('menu', 22) + '</i><span>Menu</span></button>';
      if (t[0] === 'viber') return '<button type="button" class="tab" data-viber><i>' + ico('chat', 22) + '</i><span>' + e(t[2]) + '</span></button>';
      if (t[0] === 'raise') return '<a class="tab fab' + (navOn('raise') ? ' on' : '') + '" href="#/raise" aria-label="Raise a Concern"><i>' + ico('plus', 28) + '</i></a>';
      return '<a class="tab ' + (navOn(t[0]) ? 'on' : '') + '" href="#/' + t[0] + '"><i>' + ico(t[1], 22) + '</i><span>' + e(t[2]) + '</span>' + (counts[t[0]] ? '<em>' + counts[t[0]] + '</em>' : '') + '</a>';
    }).join('') + '</nav>';
  function drawer(o2) { document.body.classList.toggle('drawer', o2); var tm = $('#tabmenu'); if (tm) tm.classList.toggle('on', o2); }
  var tmb = $('#tabmenu'); if (tmb) tmb.onclick = function () { drawer(!document.body.classList.contains('drawer')); };
  $('#backdrop').onclick = function () { drawer(false); };
  $$('.side nav a').forEach(function (a) { a.addEventListener('click', function () { drawer(false); }); });
  $$('[data-viber]').forEach(function (b) { b.onclick = function () { drawer(false); viberModal(); }; });
  $('#logout').onclick = function () { return kpOut(); };
  var vf = $('#vfab'); if (vf) vf.onclick = viberModal;
  wire($('#pg')); ticks();
  return $('#pg');
}
function wire(root) {   // generic behaviours for the page
  $$('[data-confirm]', root).forEach(function (b) { b.addEventListener('click', function (ev) { if (!confirm(b.dataset.confirm)) { ev.preventDefault(); ev.stopImmediatePropagation(); } }, true); });
  $$('tr.rowlink', root).forEach(function (r) { r.addEventListener('click', function (ev) { if (!ev.target.closest('a,button,input,select,label,[data-stop]')) location.hash = r.dataset.href; }); });
  $$('[data-all]', root).forEach(function (a) { a.onchange = function () { $$('input[name="ids"]', root).forEach(function (c) { c.checked = a.checked; }); bulkCount(root); }; });
  root.addEventListener('change', function (ev) { if (ev.target.name === 'ids') bulkCount(root); });
  $$('[data-filter]', root).forEach(function (i) {   // live search: rows show up while typing
    i.oninput = function () {
      var q = i.value.trim().toLowerCase(), tr = $$(i.dataset.filter + ' tbody tr', root), n = 0;
      tr.forEach(function (r) { var ok = !q || r.textContent.toLowerCase().indexOf(q) >= 0; r.style.display = ok ? '' : 'none'; if (ok) n++; });
      var c = $('[data-fcount="' + i.dataset.filter + '"]', root); if (c) c.textContent = (q ? n + ' of ' : '') + tr.length + ' ' + (c.dataset.unit || 'row(s)');
      var em = $('[data-fempty="' + i.dataset.filter + '"]', root); if (em) em.classList.toggle('hidden', !(q && !n));
    };
    if (i.value) i.oninput();
  });
}
function bulkCount(root) { var n = $$('input[name="ids"]:checked', root).length, bar = $('#bulkbar', root); if (bar) { bar.classList.toggle('show', n > 0); var s = $('#selN', root); if (s) s.textContent = n; } }
function kpi(label, n, cls, href, sub) { var t = href ? 'a href="' + e(href) + '"' : 'div'; return '<' + t + ' class="kpi ' + (cls || '') + '"><b>' + e(n) + '</b><span>' + e(label) + '</span>' + (sub ? '<small>' + e(sub) + '</small>' : '') + '</' + (href ? 'a' : 'div') + '>'; }
function qs(o) { var a = {}; Object.keys(o).forEach(function (k) { if (o[k] !== '' && o[k] !== null && o[k] !== undefined) a[k] = o[k]; }); var s = new URLSearchParams(a).toString(); return s ? '?' + s : ''; }

/* ---------- concern lists ---------- */
function rrbadge(c) { return c.reraise_count ? ' <span class="badge rr" title="Re-raised by the ' + (c.seg === 'HO' ? 'user' : 'station') + '">↻ Re-raised' + (c.reraise_count > 1 ? ' ×' + c.reraise_count : '') + '</span>' : ''; }
function isDone(c) { return c.status === 'Endorsed' && !!c.outcome; }
function canEdit(c) { return ['Draft', 'Submitted', 'Returned'].indexOf(c.status) >= 0; }
function itemsOf(c) { var it = Array.isArray(c.items) && c.items.length ? c.items : String(c.dates || '').split(',').filter(Boolean).map(function (d, i) { return { d: d, desc: i ? '' : c.details }; }); return it; }
function descCell(c, max) {
  var it = effItems(c), corr = Array.isArray(c.final_items) && c.final_items.length || (c.final_type && c.final_type !== c.type);
  var nrj = Array.isArray(c.rej_items) && c.status !== 'Rejected' ? c.rej_items.length : 0, rjt = nrj ? '<small class="rjt">✕ ' + nrj + ' date' + (nrj > 1 ? 's' : '') + ' rejected</small>' : '';
  if (it.length === 1) return '<b>' + e(dshort(it[0].d)) + '</b> · ' + e(it[0].desc || c.type) + (corr ? '<small class="chg">tagging corrected</small>' : '') + rjt;
  return '<ul class="dlist">' + it.slice(0, max || 4).map(function (x) { return '<li><b>' + e(dshort(x.d)) + '</b> ' + e(x.desc || '') + '</li>'; }).join('') + (it.length > (max || 4) ? '<li class="muted">+' + (it.length - (max || 4)) + ' more</li>' : '') + '</ul>' + (corr ? '<small class="chg">tagging corrected</small>' : '') + rjt;
}
var GRANK = { NORTH: 0, SOUTH: 1, VISMIN: 2, 'HEAD OFFICE': 3 };
/* v9.3: the validating queue — the concerns of the Validate filter (e.g. only RBI), in the list's order, so Validate → next stays inside the filter */
function vqGet() { try { return JSON.parse(sessionStorage.getItem('kp_vq')) || null; } catch (z) { return null; } }
function vqSet(q) { try { sessionStorage.setItem('kp_vq', JSON.stringify(q)); } catch (z) {} }
function sortAdmin(rows) { return rows.sort(function (a, b) { var ha = hdiOf(a), hb = hdiOf(b); return ((GRANK[grpOf(a)] === undefined ? 9 : GRANK[grpOf(a)]) - (GRANK[grpOf(b)] === undefined ? 9 : GRANK[grpOf(b)])) || (hdiRank(ha) - hdiRank(hb)) || ha.localeCompare(hb) || String(payOf(b)[0]).localeCompare(payOf(a)[0]) || ((S.stById[a.station_id] || {}).no || 0) - ((S.stById[b.station_id] || {}).no || 0) || String(a.department).localeCompare(b.department) || a.emp_name.localeCompare(b.emp_name); }); }
function concernTable(rows, o) {
  o = o || {};
  if (!rows.length) return '<div class="empty">' + e(o.empty || 'Nothing here yet.') + '</div>';
  var cols = (o.check ? 1 : 0) + 6, lastH = '', lastP = '', lastG = '';
  var h = '<div class="tw"><table class="t clist' + (o.group ? ' grouped' : '') + '"><thead><tr>' + (o.check ? '<th class="c"><input type="checkbox" data-all aria-label="Select all"></th>' : '') +
    '<th>Ref</th><th>Employee</th><th>' + (S.prog === 'HO' ? 'Department' : S.prog ? 'Station' : 'Station / Department') + '</th><th>Date(s) &amp; description of concern</th><th>Payroll cut-off</th><th>Status</th></tr></thead><tbody>';
  if (o.group) rows = sortAdmin(rows.slice());
  rows.forEach(function (c) {
    if (o.group) {
      var gk = grpOf(c) || '—', hk = hdiOf(c), pp = payOf(c), pk = gk + '|' + hk + '|' + pp[0];
      if (gk !== lastG) { var nG = rows.filter(function (x) { return (grpOf(x) || '—') === gk; }).length; h += '<tr class="gh-grp g-' + gk.toLowerCase().replace(/\W+/g, '') + '"><td colspan="' + cols + '"><b>' + e(gk) + '</b><em>' + nG + ' concern' + (nG > 1 ? 's' : '') + '</em></td></tr>'; lastG = gk; lastH = ''; }
      if (hk !== lastH) { var nH = rows.filter(function (x) { return (grpOf(x) || '—') === gk && hdiOf(x) === hk; }).length; h += '<tr class="gh-hdi"><td colspan="' + cols + '"><span class="hdi">' + e(hk) + '</span><b>' + e(hdiName(hk)) + '</b><em>' + nH + ' concern' + (nH > 1 ? 's' : '') + '</em></td></tr>'; lastH = hk; lastP = ''; }
      if (pk !== lastP) { var nP = rows.filter(function (x) { return (grpOf(x) || '—') === gk && hdiOf(x) === hk && payOf(x)[0] === pp[0]; }).length; h += '<tr class="gh-pay"><td colspan="' + cols + '">Payroll cut-off <b>' + e(plabel(pp[0], pp[1], true)) + '</b><em>' + nP + '</em></td></tr>'; lastP = pk; }
    }
    h += '<tr class="rowlink' + (isTestC(c) ? ' is-test' : '') + '" data-href="#/view?id=' + c.id + '">' + (o.check ? '<td class="c c-ck" data-stop><input type="checkbox" name="ids" value="' + c.id + '"></td>' : '') +
      '<td class="nowrap c-ref"><a href="#/view?id=' + c.id + '"><b>' + ref(c.id) + '</b></a> ' + (S.prog ? '' : pbadge(c.prog)) + rrbadge(c) + (S.abHits && S.abHits[c.id] ? ' <span class="badge abk" title="' + e(S.abHits[c.id].map(function (h) { return dshort(h.d) + ': ' + abHitText(h); }).join('\n')) + '">₱ Already added back</span>' : '') + (isTestC(c) ? ' <span class="badge tst">TEST</span>' : '') + '</td>' +
      '<td class="c-emp"><b>' + e(c.emp_name) + '</b><small>' + e([c.emp_id, c.position].filter(Boolean).join(' · ')) + '</small></td>' +
      '<td class="c-place">' + e(place(c)) + (S.prog ? '' : '<small>' + e(hdiOf(c)) + '</small>') + '</td><td class="c-type">' + descCell(c) + '</td><td class="nowrap c-cut"><b>' + e(paylabel(c)) + '</b><small>raised in ' + e(cperiod(c)) + '</small></td>' +
      '<td class="nowrap c-st">' + badge(c.status) + (c.outcome ? ' ' + obadge(c.outcome) : '') + '</td></tr>';
  });
  return h + '</tbody></table></div>';
}

/* ================= Sign in / sign up ================= */
var LBTN = '<span class="kp-bg" aria-hidden="true"><i class="kp-red"></i><i class="kp-sun"></i><i class="kp-shine"></i></span><span class="btn-logo"><img src="rephil.png" alt="Rephil"></span><span class="kp-t">Sign in</span><span class="kp-go" aria-hidden="true">➜</span>';
function welcome() {   // greeting right after signing in
  var w = document.createElement('div'); w.className = 'welcome';
  w.innerHTML = '<div class="wl-card"><div class="wl-sun" aria-hidden="true"></div><img src="rephil.png" alt=""><small>' + e(new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })) + '</small><h2>Masayang Araw,<br><b>' + e(greetName()) + '</b></h2><p>' + e(S.me.role === 'admin' ? 'Payroll team · K-Pay' : S.me.role === 'ho' ? 'Head-Office Employees · K-Pay' : 'K-Pay · Kaagapay sa Payroll') + '</p></div>';
  document.body.appendChild(w); setTimeout(function () { w.classList.add('out'); }, 1700); setTimeout(function () { w.remove(); }, 2300); w.onclick = function () { w.remove(); };
}
function sunSvg(cls) {   // the Rephil sun: 8 long and 8 short rays
  var p = ''; for (var i = 0; i < 8; i++) { p += '<polygon points="0,-21 7,-29 0,-49 -7,-29" transform="rotate(' + i * 45 + ')"></polygon><polygon points="0,-21 3.5,-27 0,-36 -3.5,-27" transform="rotate(' + (i * 45 + 22.5) + ')"></polygon>'; }
  return '<svg class="' + (cls || '') + '" aria-hidden="true" viewBox="-50 -50 100 100"><g fill="#FFD200"><circle r="17"></circle>' + p + '</g></svg>';
}
function authShell(inner) {   // v9.2: sign-in design "A4 · Sun on the horizon"
  document.body.className = 'login4'; document.title = 'Sign in · K-Pay';
  $('#root').innerHTML = '<section class="l4-art"><div class="l4-logos"><span class="l4-pill"><img src="rephil.png" alt="Rephil"></span><span class="l4-pill"><img src="psWide.png" alt="Payroll Support · Stations Department"></span></div>' +
    '<div class="l4-copy"><h1>K-Pay</h1><p>Kaagapay sa Payroll Concerns</p></div>' + sunSvg('l4-sun') + '<div class="l4-ground"></div></section>' +
    '<section class="l4-form"><div class="l4-card">' + inner + '</div></section>';
  $$('[data-eye]').forEach(function (b) { b.onclick = function () { var i = document.getElementById(b.dataset.eye); i.type = i.type === 'password' ? 'text' : 'password'; b.classList.toggle('on', i.type === 'text'); }; });
}
/* ================= Sign-in ends when K-Pay is closed, or 6 hours after signing in (v10.9) =================
   The sign-in is kept only in this tab (sessionStorage), so closing the tab or the browser removes it.
   Other K-Pay tabs that are open at the same time share it, so opening a link in a new tab still works. */
var KP_KEY = 'kpay-auth', KP_MAX = 6 * 3600e3, KP_WARN = 10 * 60e3, KP_BACK = 20e3, KP_IDLE = 5 * 60e3, kpCh = null, kpEnding = false;
function kpGet(k) { try { return sessionStorage.getItem(k); } catch (x) { return null; } }
function kpSet(k, v) { try { if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (x) {} }
function kpSay(o) { try { if (kpCh) kpCh.postMessage(o); } catch (x) {} }
function kpClear() { [KP_KEY, 'kp_in', 'kp_live', 'kp_closed', 'pc_prog'].forEach(function (k) { kpSet(k, null); }); var b = document.getElementById('kpwarn'); if (b) b.remove(); }
function kpStart() { kpSet('kp_in', String(Date.now())); kpSet('kp_live', String(Date.now())); kpSet('kp_closed', null); }
async function kpOut(why, quiet) {   // quiet = another tab already signed out
  if (kpEnding) return; kpEnding = true;
  try {
    if (!quiet) { kpSay({ t: 'out', u: S.me && S.me.id, why: why || '' }); try { await Promise.race([sb.auth.signOut({ scope: 'local' }), new Promise(function (ok) { setTimeout(ok, 4000); })]); } catch (x) {} }
    kpClear(); S.me = null; S.seg = null; S.prog = null; S.outMsg = why || ''; $$('dialog[open]').forEach(function (d) { try { d.close(); } catch (x) {} d.remove(); });
    if (location.hash === '#/login') route(); else go('login');
  } finally { kpEnding = false; }
}
var KP_6H = 'You were signed out because 6 hours have passed. Please sign in again.';
function kpCheck() {   // every 15 seconds, and when the person comes back to the tab
  if (!S.me) return;
  var now = Date.now(), left = +kpGet('kp_in') + KP_MAX - now;
  if (!(left > 0)) return kpOut(KP_6H);
  kpSet('kp_live', String(now));
  if (left <= KP_WARN && !document.getElementById('kpwarn')) {
    var b = document.createElement('div'); b.id = 'kpwarn'; b.className = 'kpwarn'; b.setAttribute('role', 'status');
    b.innerHTML = '<span>⏱ <b>Save your work.</b> K-Pay will sign you out at ' + e(dtime(now + left).replace(/^.*\d{4} /, '')) + '.</span><button type="button" aria-label="Close">OK</button>';
    b.lastChild.onclick = function () { b.style.display = 'none'; }; document.body.appendChild(b);
  }
}
function kpClosed(at) {   // was K-Pay closed since the last use? (a refresh takes a few seconds; browsers can bring back a closed tab)
  var c = +kpGet('kp_closed'), l = +kpGet('kp_live');
  if (c) return at - c > KP_BACK;
  return !document.wasDiscarded && l > 0 && at - l > KP_IDLE;
}
async function kpBoot() {
  try { Object.keys(localStorage).forEach(function (k) { if (/^sb-.*-auth-token/.test(k)) localStorage.removeItem(k); }); } catch (x) {}   // the old sign-in that never ended
  var at = performance.timeOrigin || Date.now();
  if (kpGet(KP_KEY) && (!kpGet('kp_in') || Date.now() - +kpGet('kp_in') >= KP_MAX || kpClosed(at))) { if (Date.now() - +kpGet('kp_in') >= KP_MAX) S.outMsg = KP_6H; kpClear(); }
  kpSet('kp_closed', null);
  if (window.BroadcastChannel) {
    var got = null; kpCh = new BroadcastChannel('kpay');
    kpCh.onmessage = function (ev) {
      var m = ev.data || {};
      if (m.t === 'ask' && S.me && kpGet(KP_KEY)) kpSay({ t: 'have', s: kpGet(KP_KEY), i: kpGet('kp_in') });
      else if (m.t === 'have' && got) got(m);
      else if (m.t === 'out' && S.me && m.u === S.me.id) kpOut(m.why, true);
    };
    if (!kpGet(KP_KEY)) {
      var h = await new Promise(function (ok) { got = ok; kpSay({ t: 'ask' }); setTimeout(function () { ok(null); }, 300); }); got = null;
      if (h && h.s && Date.now() - +h.i < KP_MAX) { kpSet(KP_KEY, h.s); kpSet('kp_in', h.i); }
    }
  }
  setInterval(kpCheck, 15000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') kpCheck(); });
  window.addEventListener('pagehide', function () { if (S.me) kpSet('kp_closed', String(Date.now())); });
  window.addEventListener('pageshow', function (ev) { if (!ev.persisted) return; if (S.me && kpClosed(Date.now())) kpOut(); kpSet('kp_closed', null); });
}
PAGES.login = async function () {
  if (!CFG.url || /YOUR-PROJECT/.test(CFG.url)) return authShell('<div class="lg-box"><img src="psMark.png" class="lg-mark" alt=""><h2>Almost ready</h2><div class="alert warn">Open <b>config.js</b> in your GitHub repository and paste your Supabase Project URL and publishable key.</div></div>');
  var hr = new Date().getHours(), hi = hr < 12 ? 'Magandang umaga!' : hr < 18 ? 'Magandang hapon!' : 'Magandang gabi!';
  authShell('<form class="lg-box l4" id="lf" autocomplete="on"><h2 class="l4-h">Sign in</h2><div id="lmaint"></div><div id="lerr">' + (S.outMsg ? '<div class="alert warn">' + e(S.outMsg) + '</div>' : '') + '</div>' +
    '<label class="l4-f">Email o username<input class="inp" name="email" autocomplete="username" autocapitalize="none" spellcheck="false" inputmode="email" placeholder="Email" required autofocus></label>' +
    '<label class="l4-f">Password<span class="pw"><input class="inp" type="password" name="password" id="pw" autocomplete="current-password" required><button type="button" class="pw-eye" data-eye="pw" aria-label="Show password">👁</button></span></label>' +
    '<button class="btn kpay big block" id="lbtn">' + LBTN + '</button><p class="l4-help">No login yet, or forgot your password? <b>Message Payroll Support.</b></p><p class="muted small hidden" id="firstl">Setting up the portal? <a href="#/signup"><b>Create the admin account</b></a>.</p></form>');
  sb.rpc('check_invite', { p_email: '', p_code: '' }).then(function (r) { if (r.data === 'first') $('#firstl').classList.remove('hidden'); });
  sb.rpc('kp_status').then(function (r) { if (r.data && r.data.maintenance) { S.maint = r.data; $('#lmaint').innerHTML = '<div class="l4-maint">🛠 <b>Maintenance</b> · only the Payroll team can sign in right now.</div>'; } });
  $('#lf').onsubmit = async function (ev) {
    ev.preventDefault(); var f = ev.target, btn = $('#lbtn', f); btn.disabled = true; btn.classList.add('busy'); $('.kp-t', btn).textContent = 'Signing in…';
    var r = await sb.auth.signInWithPassword({ email: loginEmail(f.email.value), password: f.password.value });
    if (r.error) { $('#lerr').innerHTML = '<div class="alert bad">' + e(errText(r.error)) + '</div>'; btn.disabled = false; btn.classList.remove('busy'); btn.innerHTML = LBTN; return; }
    S.outMsg = ''; kpStart(); await afterLogin(true);
  };
};
PAGES.signup = async function () {
  var chk = await sb.rpc('check_invite', { p_email: '', p_code: '' });
  if (chk.data !== 'first') return authShell('<div class="lg-box"><img src="psMark.png" class="lg-mark" alt=""><h2>Ask the Payroll team</h2><p class="muted">Logins are made by the Payroll team. Ask them for your email (or username) and password.</p><a class="btn red" href="#/login">Back to sign in</a></div>');
  authShell('<form class="lg-box" id="sf"><img src="psMark.png" class="lg-mark" alt=""><h2>Create the admin account</h2><div class="alert info">No one has signed in yet, so this account becomes the <b>admin</b> (Payroll team). After this, only the admin makes logins.</div><div id="serr"></div>' +
    '<label>Your email<input class="inp" type="email" name="email" autocomplete="username" required></label><label>Your name<input class="inp" name="name" placeholder="Shown on endorsements" required></label>' +
    '<label>Password (8+ characters)<span class="pw"><input class="inp" type="password" name="p1" id="p1" minlength="8" autocomplete="new-password" required><button type="button" class="pw-eye" data-eye="p1">👁</button></span></label>' +
    '<label>Type it again<input class="inp" type="password" name="p2" minlength="8" autocomplete="new-password" required></label><button class="btn red big block">Create admin account</button></form>');
  var f = $('#sf');
  f.onsubmit = async function (ev) {
    ev.preventDefault(); var err = $('#serr');
    if (f.p1.value !== f.p2.value) { err.innerHTML = '<div class="alert bad">The two passwords do not match.</div>'; return; }
    var btn = $('button.red', f); btn.disabled = true; btn.textContent = 'Creating…';
    var r = await sb.auth.signUp({ email: f.email.value.trim().toLowerCase(), password: f.p1.value, options: { data: { name: f.name.value.trim() } } });
    if (r.error) { err.innerHTML = '<div class="alert bad">' + e(errText(r.error)) + '</div>'; btn.disabled = false; btn.textContent = 'Create admin account'; return; }
    if (!r.data.session) { err.innerHTML = '<div class="alert warn">Account made, but Supabase is asking for email confirmation. In Supabase → Authentication → Sign In / Providers → Email, turn OFF “Confirm email”, then sign in.</div>'; return; }
    kpStart(); await afterLogin(true);
  };
};
async function afterLogin(fresh) {
  var u = (await sb.auth.getUser()).data.user; if (!u) { S.me = null; return go('login'); }
  S.user = u;
  var p = await sb.from('profiles').select('*').eq('id', u.id).maybeSingle();
  if (!p.data || !p.data.active) { await sb.auth.signOut({ scope: 'local' }); kpClear(); S.me = null; authShell('<div class="lg-box"><h2>No access</h2><div class="alert bad">' + (p.data ? 'This account is switched off. Ask the Payroll team.' : 'This account is not set up in the portal. Ask the Payroll team for an invite.') + '</div><a class="btn" href="#/login">Back to sign in</a></div>'); return; }
  S.me = p.data;
  await loadBasics();
  S.prog = null; try { if (!fresh && S.me.role === 'station') S.prog = sessionStorage.getItem('pc_prog'); } catch (x) {}
  if (S.prog !== 'CAP' && S.prog !== 'SSCC') S.prog = null;
  if (S.me.role === 'ho') { S.seg = 'HO'; S.prog = 'HO'; }
  if (fresh && !S.me.must_change) welcome();
  if (fresh) go(S.me.role === 'admin' ? 'home' : S.me.role === 'ho' ? 'raise' : 'choose'); else route();
}
PAGES.password = async function () {
  var pg = await page('Change password', S.me.must_change ? 'Your password was reset' : 'Account',
    '<div class="card narrow">' + (S.me.must_change ? '<div class="alert warn">The Payroll team gave you a temporary password. Please set your own now.</div>' : '') +
    '<form class="form" id="pf"><label>New password (8+ characters)<input class="inp" type="password" name="n1" minlength="8" autocomplete="new-password" required></label><label>Type it again<input class="inp" type="password" name="n2" minlength="8" autocomplete="new-password" required></label><button class="btn red">Save password</button></form></div>');
  $('#pf', pg).onsubmit = async function (ev) {
    ev.preventDefault(); var f = ev.target; if (f.n1.value !== f.n2.value) return toast('The two passwords do not match.', true);
    await run('Saving…', async function () { must(await sb.auth.updateUser({ password: f.n1.value })); await sb.rpc('clear_must_change'); S.me.must_change = false; });
    flash('Password changed.'); go(S.me.role === 'station' && !S.prog ? 'choose' : 'home');
  };
};

/* ================= Choose (stations only): SSCC or CAPAREL ================= */
PAGES.choose = async function () {
  if (S.me.role !== 'station') return go('home');
  if (S.q.p === 'CAP' || S.q.p === 'SSCC') { S.prog = S.q.p; S.seg = 'SC'; try { sessionStorage.setItem('pc_prog', S.prog); } catch (x) {} return go('home'); }
  var st = S.stById[S.me.station_id] || {}, cnt = {};
  for (var i = 0; i < 2; i++) { var pg0 = ['CAP', 'SSCC'][i]; cnt[pg0] = (await ownerFilter(sb.from('concerns').select('id', { count: 'exact', head: true }).eq('prog', pg0).not('status', 'in', '(Endorsed,Rejected)'))).count || 0; }
  function due(pg) { var op = openPeriods(pg, 3), x = op.length ? op[op.length - 1] : null; return x ? '<i>⏱ ' + e(plabel(x[0], x[1])) + ' · ' + e(dueText(deadline(pg, x[0]))) + '</i>' : '<i>No cut-off open right now</i>'; }
  await page(greeting(), (st.name || '') + ' · choose the employee group',
    '<p class="lead">Which payroll concerns are you working on today? You can switch anytime from the menu.</p><div class="choose">' +
    '<a class="ch-card cap" href="#/choose?p=CAP"><div class="ch-top"><div class="ch-ic">⛽</div><div><div class="ch-k">' + e(st.name || 'STATION') + '</div><h2>CAPAREL</h2></div></div>' +
    '<div class="ch-progs"><div class="cp p-cap"><b>CAPAREL</b><span>Cashiers, pump attendants, relievers</span><em>Weekly cut-off · Sunday – Saturday</em>' + due('CAP') + '</div></div>' +
    '<div class="ch-f"><span><b>' + cnt.CAP + '</b> open concern(s)</span><b>Continue →</b></div></a>' +
    '<a class="ch-card sscc" href="#/choose?p=SSCC"><div class="ch-top"><div class="ch-ic">🧾</div><div><div class="ch-k">' + e(st.name || 'STATION') + '</div><h2>SSCC</h2></div></div>' +
    '<div class="ch-progs"><div class="cp p-sscc"><b>SSCC</b><span>Supervisors and Cash Custodians</span><em>Cut-off ' + e(semiText()) + '</em>' + due('SSCC') + '</div></div>' +
    '<div class="ch-f"><span><b>' + cnt.SSCC + '</b> open concern(s)</span><b>Continue →</b></div></a></div>');
};

/* ================= First-time setup (admin): load stations, employees, kinds of concern, invites ================= */
PAGES.setup = async function () {
  var n = S.stations.filter(function (x) { return x.code !== 'TEST'; }).length;   // the test station does not count
  var pg = await page('Set up the portal', 'First time',
    '<div class="card"><h3>Load the starting data</h3><p class="muted">This adds the <b>122 stations</b>, the <b>active employee list (as of Nov 3)</b>, then you make each station\u2019s login in Users. Do it once.</p>' +
    (n ? '<div class="alert ok">Already loaded: ' + n + ' stations.</div><a class="btn" href="#/users">Go to Users → invites</a>' : '<p class="muted small">Choose the file <b>seed.json</b> from the zip on your computer. It has employee names and IDs, so it is <b>not</b> uploaded to GitHub.</p><label class="drop"><input type="file" id="seedf" accept=".json,application/json"><span class="di">⬆</span><b>Choose seed.json</b><small>from the downloaded zip</small></label><button class="btn red big" id="go" type="button" disabled>Load starting data</button>') + '</div>');
  if (n) return;
  var seed = null;
  $('#seedf', pg).onchange = async function () { try { seed = JSON.parse(await this.files[0].text()); if (!seed.stations || !seed.employees) throw new Error('x'); $('#go', pg).disabled = false; toast('✓ ' + seed.stations.length + ' stations and ' + seed.employees.length + ' employees found. Click Load starting data.'); } catch (x) { seed = null; $('#go', pg).disabled = true; toast('That is not the seed.json file from the zip.', true); } };
  $('#go', pg).onclick = async function () {
    try {
      busy(true, 'Reading the starting data…', 0);
      var st = seed.stations.map(function (s) { return { no: s[0], name: s[1], code: s[2], company: s[3], area: s[4], depot: s[5], grp: s[6], active: true }; });
      busy(true, 'Adding 122 stations…', 0.05); must(await sb.from('stations').upsert(st, { onConflict: 'name', defaultToNull: false }));
      var ids = {}; (await fetchAll(function () { return sb.from('stations').select('id,no'); })).forEach(function (s) { ids[s.no] = s.id; });
      var em = seed.employees.map(function (x) { return { emp_id: x[0], name: x[1], position: x[2] || '', company: x[3] || '', location: x[4] || '', station_id: x[5] !== null ? (ids[x[5]] || null) : null, seg: x[6] }; });
      for (var i = 0; i < em.length; i += 500) { busy(true, 'Adding employees ' + Math.min(i + 500, em.length) + ' of ' + em.length + '…', 0.1 + 0.7 * i / em.length); must(await sb.from('employees').upsert(em.slice(i, i + 500), { onConflict: 'emp_id', defaultToNull: false })); }
      busy(false); await loadBasics(); flash('✓ Starting data loaded. Next: make the station logins below — type each station’s email (or username) and password, or paste them all from Excel.'); go('users');
    } catch (er) { busy(false); toast(e(errText(er)), true); }
  };
};

/* ================= Home ================= */
var LISTCOLS = 'rej_items,id,seg,prog,user_id,station_id,department,emp_id,emp_name,position,company,concern_date,dates,items,cutoff,cutoff_end,type,final_type,details,status,outcome,amount,hr_remarks,submitted_at,reviewed_at,created_at,updated_at,batch_id,reraise_count,reraised_at,admin_note,hr_note,pay_s,pay_e,final_items,typed_name';
async function myConcerns(extra) { return fetchAll(function () { var q = ownerFilter(sb.from('concerns').select(LISTCOLS)); if (S.prog) q = q.eq('prog', S.prog); return extra ? extra(q) : q.order('id', { ascending: false }); }); }
PAGES.home = async function () { return S.me.role === 'admin' ? adminHome() : S.me.role === 'ho' ? go('raise') : stationHome(); };

function attFlags(r) {
  var f = [], rest = /rest day/i.test(r.shift) || /rest day/i.test(r.tags);
  if (!r.card_in && !r.card_out) { if (!rest) f.push(['f-absent', 'No logs']); } else if (!r.card_in || !r.card_out) f.push(['f-absent', !r.card_in ? 'No time in' : 'No time out']);
  if (+r.absent > 0) f.push(['f-absent', 'Absent']); if (+r.halfday > 0) f.push(['f-late', 'Halfday']);
  if (+r.late > 0) f.push(['f-late', 'Late ' + (+(+r.late).toFixed(2)) + 'h']); if (+r.ut > 0) f.push(['f-late', 'Undertime ' + (+(+r.ut).toFixed(2)) + 'h']);
  if (r.paid && r.paid.toUpperCase() !== 'OK') f.push(['f-paid', 'Not paid: ' + r.paid]);
  return f;
}
function modal(title, inner) {   // small pop-up; returns the <dialog>
  var d = document.createElement('dialog'); d.className = 'kmodal';
  d.innerHTML = '<form method="dialog" class="km-x"><button aria-label="Close">×</button></form><h3>' + e(title) + '</h3>' + inner;
  document.body.appendChild(d); d.addEventListener('close', function () { d.remove(); }); d.showModal(); return d;
}
function reraise(c) {   // v10.6: every concern can be re-raised — also when HR already answered, or when dates were rejected
  return new Promise(function (ok) {
    var done = isDone(c), rejd = c.status === 'Rejected', live = effItems(c), have = {}; live.forEach(function (x) { have[x.d] = 1; });
    var rej = (Array.isArray(c.rej_items) ? c.rej_items : []).filter(function (x) { return !have[x.d]; }), pick = done || rejd || rej.length > 0;
    if (!done && !rejd) live = [];   // still open: its dates are all followed up; only rejected dates need a choice
    var L = live.map(function (x) { return { d: x.d, desc: x.desc, on: true }; }).concat(rej.map(function (x) { return { d: x.d, desc: x.desc, why: x.reason || 'Rejected', on: rejd }; })).sort(function (a, b) { return a.d < b.d ? -1 : 1; });
    var ex = done ? 'HR already answered this concern: <b>' + e(c.outcome) + (c.amount !== null && c.outcome === 'With Add-back' ? ' ' + peso(c.amount) : '') + '</b>. A new linked concern goes to <b>To be validated</b> for the dates you tick. ' + ref(c.id) + ' keeps its HR result.'
      : ['Returned', 'Rejected', 'Draft'].indexOf(c.status) >= 0 ? 'It goes back to <b>To be validated</b> so the Payroll team checks it again.' : 'The Payroll team will see that this concern was raised again.';
    var d = modal('Re-raise ' + ref(c.id), '<p class="muted small">' + ex + '</p><form class="form" id="rrf">' +
      (pick ? '<fieldset class="rr-d"><legend>' + (done || rejd ? 'Which dates are still not paid?' : 'Tick a rejected date to raise it again (optional)') + '</legend>' + L.map(function (x) { return '<label><input type="checkbox" name="rrd" value="' + e(x.d) + '"' + (x.on ? ' checked' : '') + '><span><b>' + e(mdy(x.d)) + '</b>' + e(String(x.desc || '').replace(INC_RE, '')) + (x.why ? '<small>✕ ' + e(x.why) + '</small>' : '') + '</span></label>'; }).join('') + '</fieldset>' : '') +
      '<label>What is still not paid?<textarea class="inp" name="note" rows="3" placeholder="' + (c.outcome === 'With Add-back' ? 'e.g. Only 2 of the 4 OT hours were added back.' : 'e.g. Still not paid in the Dec 15 payroll. Please check again.') + '" required></textarea></label><div class="btnrow"><button class="btn red">↻ Re-raise</button><button class="btn ghost" type="button" value="x" id="rrc">Cancel</button></div></form>');
    $('#rrc', d).onclick = function () { d.close(); ok(false); };
    $('#rrf', d).onsubmit = async function (ev) {
      ev.preventDefault(); var note = ev.target.note.value.trim(), ds = pick ? $$('input[name=rrd]:checked', d).map(function (x) { return x.value; }) : [];
      if ((done || rejd) && !ds.length) return toast('Tick at least one date.', true);
      if (note.length < 3) return toast('Write a short note.', true);
      try { var nid = c.id; await run('Re-raising…', async function () { nid = +must(await sb.rpc('reraise_concern', { p_id: c.id, p_note: note, p_dates: ds.length ? ds : null })) || c.id; if (nid !== c.id) nid = (await sb.rpc('merge_open', { p_id: nid })).data || nid; }); d.close();
        toast('✓ ' + ref(c.id) + ' re-raised' + (nid !== c.id ? ' as <b>' + ref(nid) + '</b>' : '') + '. The Payroll team will see it.'); ok(nid); } catch (er) {}
    };
  });
}

/* ----- Station Overview (v10) ----- */
var STEPS = ['Raised', 'Validated', 'With HR', 'Done'];
function stepOf(c) { if (isDone(c)) return 3; if (c.status === 'Endorsed') return 2; if (c.status === 'Validated') return 1; if (c.status === 'Submitted' || c.status === 'Returned') return 0; return -1; }
function stepBar(c) {
  var k = stepOf(c), cls = c.status === 'Returned' ? ' ret' : c.status === 'Rejected' ? ' rej' : '';
  return '<div class="psteps' + cls + '" aria-label="Progress: ' + e(c.status === 'Returned' ? 'returned, fix it' : c.status === 'Rejected' ? 'rejected' : k >= 0 ? STEPS[k] : 'draft') + '">' + STEPS.map(function (l, i) { return '<span class="' + (i <= k ? 'ok' : '') + '"><i></i>' + e(i === 0 && c.status === 'Returned' ? 'Returned · fix' : l) + '</span>'; }).join('') + '</div>';
}
function progCard(c) {
  var it = effItems(c), descs = []; it.forEach(function (x) { if (x.desc && descs.indexOf(x.desc) < 0) descs.push(x.desc); });
  var sk = isDone(c) ? 'done' : String(c.status).toLowerCase();
  return '<a class="pcard" href="#/view?id=' + c.id + '"><span class="pc-av s-' + sk + '">' + e(String(c.emp_name || '?').trim().charAt(0).toUpperCase()) + '</span><div class="pc-b"><div class="pc-t"><b>' + e(c.emp_name) + '</b><small>' + ref(c.id) + ' · Payroll ' + e(paylabel(c)) + '</small></div>' +
    '<div class="pc-d"><b>' + e(it.map(function (x) { return dshort(x.d); }).join(' · ')) + '</b>' + (descs.length ? ' · ' + e(descs.join(' · ')) : '') + '</div>' + (Array.isArray(c.rej_items) && c.rej_items.length && c.status !== 'Rejected' ? '<small class="rjt">✕ ' + c.rej_items.map(function (r) { return dshort(r.d); }).join(', ') + ' rejected · ' + e(c.rej_items[c.rej_items.length - 1].reason || '') + '</small>' : '') + stepBar(c) + '</div><div class="pc-s">' + badge(c.status) + (c.outcome ? ' ' + obadge(c.outcome) : '') + '</div></a>';
}
async function stationHome() {
  var pg0 = S.prog, st = S.stById[S.me.station_id] || {}, rows = await myConcerns();
  var nEmp = (await sb.from('employees').select('emp_id', { count: 'exact', head: true }).eq('station_id', S.me.station_id).eq('seg', pg0 === 'CAP' ? 'CAPAREL' : 'SSCC')).count || 0;
  var lastWk = pg0 === 'CAP' ? (must(await sb.from('att_weeks').select('week,week_end').eq('published', true).order('week', { ascending: false }).limit(1)) || [])[0] : null;
  var cnt = {}; rows.forEach(function (c) { cnt[c.status] = (cnt[c.status] || 0) + 1; });
  var nUn = (await sb.from('notifications').select('id', { count: 'exact', head: true }).is('read_at', null)).count || 0;
  var ret = rows.filter(function (c) { return c.status === 'Returned'; }), ops = openPeriods(pg0), dl0 = ops.length ? deadline(pg0, ops[0][0]) : null;
  var inCut = ops.length ? rows.filter(function (c) { return ops.some(function (pp) { return c.cutoff === pp[0]; }); }).length : 0;
  var qa = [['raise', 'plus', 'Raise a Concern', 'Pick the employee, the dates and the tag', 'qa-raise'], ['mine', 'image', 'Send to GC', 'Picture of your concerns per cut-off', '']]
    .concat(pg0 === 'CAP' ? [['att', 'cal', 'HR Attendance', lastWk ? 'Latest: ' + plabel(lastWk.week, lastWk.week_end, true) : 'Not uploaded yet', '']] : [['manual', 'book', 'Tagging Guide', 'Which tag to use', '']])
    .concat([['roster', 'users', 'Active List', nEmp + ' employee' + (nEmp === 1 ? '' : 's'), '']]);
  var h = cutCards('ph-cut') +
    '<div class="qa">' + qa.map(function (q) { return '<a class="qa-b ' + q[4] + '" href="#/' + q[0] + '"><i>' + ico(q[1], 22) + '</i><span><b>' + e(q[2]) + '</b><small>' + e(q[3]) + '</small></span></a>'; }).join('') + '</div>' +
    (nUn ? '<a class="ntf-al" href="#/notifs">' + ico('bell', 20) + '<span><b>' + nUn + ' new notification' + (nUn > 1 ? 's' : '') + '</b> from the Payroll team.</span><em>Open ' + ico('arrow', 16) + '</em></a>' : '') +
    (ret.length ? '<a class="ret-al" href="#/mine?status=Returned">' + ico('alert', 20) + '<span><b>' + ret.length + ' concern' + (ret.length > 1 ? 's were' : ' was') + ' returned by the Payroll team.</b> <span class="wide-only">Read the note, fix it and submit again before the cut-off closes.</span><span class="ph-only">Fix and submit again.</span></span><em>View ' + ico('arrow', 16) + '</em></a>' : '') +
    '<div class="stt">' + [['Submitted', 'To be validated', cnt.Submitted || 0, 'sub'], ['Returned', 'Returned · fix', cnt.Returned || 0, 'ret'], ['Validated', 'Endorsed to HR', cnt.Validated || 0, 'val'], ['Endorsed', 'Submitted to HR', cnt.Endorsed || 0, 'end'], ['Done', 'Done · HR result', rows.filter(isDone).length, 'don']]
      .map(function (s) { return '<a class="st-t t-' + s[3] + '" href="#/mine?status=' + s[0] + '"><b>' + s[2] + '</b><span>' + e(s[1]) + '</span></a>'; }).join('') + '</div>' +
    '<div class="sec-h"><h3>Where are my concerns?</h3><a href="#/mine">See all ' + ico('arrow', 16) + '</a></div>' +
    (rows.length ? '<div class="pcards">' + rows.slice(0, 6).map(progCard).join('') + '</div>' : '<div class="empty">No concerns yet. Tap “Raise a Concern” to start.</div>');
  var right = dl0 ? '<div class="cd-pill">' + ico('clock', 20) + '<div><b data-until="' + dl0.toISOString() + '">' + countdown(dl0) + '</b><small>until the cut-off closes · ' + inCut + ' raised</small></div></div>' : '';
  await page('Overview', [stationShort(st.name || ''), PROGS[pg0], st.grp].filter(Boolean).join(' · '), h, { h1: greeting() + '!', mh: 'Masayang Araw!', right: right });
}

/* ----- Admin Dashboard (v10) ----- */
async function adminHome() {
  await abIndexSync();   // v10.2: index HR's add-back sheets
  var rows = await fetchAll(function () { return sb.from('concerns').select('id,prog,seg,cutoff,status,station_id,user_id,updated_at,outcome,amount,reraise_count'); });
  var cnt = {}; rows.forEach(function (c) { cnt[c.status] = (cnt[c.status] || 0) + 1; });
  var ym = today().slice(0, 7);
  var rr = rows.filter(function (c) { return c.reraise_count && !isDone(c) && c.status !== 'Rejected'; }).length, waitHR = rows.filter(function (c) { return c.status === 'Endorsed' && !c.outcome; }).length;
  var addb = rows.filter(function (c) { return c.outcome === 'With Add-back' && String(c.updated_at).slice(0, 7) === ym; }).reduce(function (t, c) { return t + (+c.amount || 0); }, 0);
  var h = '<div class="kpis k5">' + kpi('To be validated', cnt.Submitted || 0, 'k-sub', '#/validate') + kpi('Endorsed to HR · to submit', cnt.Validated || 0, 'k-val', '#/endorse') +
    kpi('Submitted · waiting for HR', waitHR, 'k-end', '#/batches') + kpi('Re-raised · open', rr, 'k-ret', '#/all?rr=1') + kpi('Add-back this month', peso(addb), 'k-don', '#/batches') + '</div>';
  // to be validated, by HDI code — each opens the Validate list of that code (then “Validate … only” goes one by one)
  var hn = {}; rows.filter(function (c) { return c.status === 'Submitted'; }).forEach(function (c) { var k = hdiOf(c); hn[k] = (hn[k] || 0) + 1; });
  var hk = Object.keys(hn).sort(function (a, b) { return (hdiRank(a) - hdiRank(b)) || a.localeCompare(b); });
  var att = [];
  var abh = await abHits(rows.filter(function (c) { return ['Submitted', 'Returned', 'Validated'].indexOf(c.status) >= 0; }).map(function (c) { return c.id; })), nAbh = Object.keys(abh).length;
  if (nAbh) att.push(['bad', 'peso', nAbh + ' open concern' + (nAbh > 1 ? 's have' : ' has') + ' a date already added back', '#/validate?ab=1']);
  if (cnt.Validated) att.push(['ok', 'check', cnt.Validated + ' endorsed concern' + (cnt.Validated > 1 ? 's are' : ' is') + ' ready to submit to HR', '#/endorse']);
  if (waitHR) att.push(['blue', 'clock', waitHR + ' submitted to HR · waiting for the HR result', '#/batches']);
  if (cnt.Returned) att.push(['warn', 'alert', cnt.Returned + ' returned · waiting for the station to fix', '#/all?status=Returned']);
  if (rr) att.push(['warn', 'swap', rr + ' re-raised concern' + (rr > 1 ? 's' : '') + ' still open', '#/all?rr=1']);
  h += '<div class="dash2"><div class="card hdic"><div class="ch"><h3>To be validated · by HDI code</h3><a class="btn sm ghost" href="#/validate">All</a></div>' +
    (hk.length ? hk.map(function (k) { return '<a class="hdirow" href="#/validate?hdi=' + encodeURIComponent(k) + '"><span class="hdi">' + e(k) + '</span><span class="hn">' + e(hdiName(k)) + '</span><b>' + hn[k] + '</b><em>Validate ' + ico('arrow', 16) + '</em></a>'; }).join('') : '<div class="empty">Nothing to validate. ✓</div>') + '</div>' +
    '<div class="card attn"><div class="ch"><h3>Needs attention</h3></div>' + (att.length ? att.map(function (a) { return '<a class="at-i at-' + a[0] + '" href="' + a[3] + '">' + ico(a[1], 18) + '<span>' + e(a[2]) + '</span></a>'; }).join('') : '<div class="empty">All caught up. ✓</div>') + '</div></div><div class="lanes three">';
  ALLPROGS.forEach(function (pg) {
    var cur = openPeriods(pg), lastC = cutsFor(pg).slice().sort(function (a, b) { return b.start_d.localeCompare(a.start_d); })[0], show = cur.length ? cur : lastC ? [[lastC.start_d, lastC.end_d]] : [];
    h += '<section class="lane l-' + pg.toLowerCase() + '"><header class="lane-h"><div>' + pbadge(pg) + '<h2>' + e(pg === 'HO' ? 'Head-Office Employees' : PROGS[pg]) + '</h2><p>' + e(progDesc(pg)) + '</p></div><a class="btn sm ghost" href="#/deadlines?g=' + tgrp(pg) + '">Deadlines</a></header>';
    if (!show.length) h += '<div class="cut closed"><div class="cut-h"><div><small>NO CUT-OFF YET</small><b>Not set</b></div></div><div class="row"><a class="btn sm red" href="#/deadlines?g=' + tgrp(pg) + '">Add a cut-off</a></div></div>';
    show.forEach(function (pp) {
      var dl = deadline(pg, pp[0]), open = isOpen(pg, pp[0]), inCut = rows.filter(function (c) { return c.prog === pg && c.cutoff === pp[0] && c.status !== 'Draft'; });
      var tov = inCut.filter(function (c) { return c.status === 'Submitted'; }).length, val = inCut.filter(function (c) { return c.status === 'Validated'; }).length;
      h += '<div class="cut ' + (open ? 'open' : 'closed') + '"><div class="cut-h"><div><small>' + (open ? 'OPEN FOR CONCERNS' : 'CLOSED') + '</small><b>' + e(plabel(pp[0], pp[1], true)) + '</b></div><span class="due ' + (open ? '' : 'over') + '">⏱ ' + e(dueText(dl)) + '</span></div>' +
        '<div class="cut-m"><div><b>' + inCut.length + '</b><span>raised</span></div><div><b class="' + (tov ? 'hot' : '') + '">' + tov + '</b><span>to validate</span></div><div><b>' + val + '</b><span>endorsed · to submit</span></div></div>' +
        '<div class="row"><a class="btn sm" href="#/validate' + qs({ prog: pg, cut: pp[0] }) + '">Validate →</a><a class="btn sm ghost" href="#/endorse">Submit to HR</a></div></div>';
    });
    h += '</section>';
  });
  h += '</div>';
  var g = {}; rows.filter(function (c) { return c.seg === 'SC' && (c.status === 'Submitted' || c.status === 'Validated'); }).forEach(function (c) { var k = (S.stById[c.station_id] || {}).grp || ''; g[k] = g[k] || { n: 0, s: 0 }; g[k].n++; if (c.status === 'Submitted') g[k].s++; });
  h += '<div class="card"><h3>Stations waiting to be validated and submitted to HR, by group</h3><div class="groups three">' + GROUPS.map(function (k) { var r = g[k] || { n: 0, s: 0 }; return '<a class="gbox g-' + k.toLowerCase() + '" href="#/validate?grp=' + k + '"><b>' + k + '</b><strong>' + r.n + '</strong><span>' + r.s + ' to validate · ' + (r.n - r.s) + ' to submit</span></a>'; }).join('') + '</div></div>';
  var latest = must(await sb.from('concerns').select(LISTCOLS).neq('status', 'Draft').order('submitted_at', { ascending: false, nullsFirst: false }).limit(8));
  h += '<div class="card"><div class="ch"><h3>Latest raised</h3><a class="btn sm ghost" href="#/all">See all →</a></div>' + concernTable(latest, { empty: 'Nothing raised yet.' }) + '</div>';
  h += await hdiMatrixCard();
  await page('Dashboard', greeting() + ' · Payroll team', h, { right: '<a class="btn red" href="#/validate">' + ico('check', 18) + ' Start validating</a>' });
}

/* ================= My Concerns (station / Head Office): grouped by the cut-off they were raised in ================= */
var MGROUPS = [['With Add-back', 'HR added it back', function (c) { return isDone(c) && c.outcome === 'With Add-back'; }, 'wa'], ['No Add-back', 'read HR’s remarks', function (c) { return isDone(c) && c.outcome === 'No Add-back'; }, 'na'],
  ['Complete Payment', 'already paid in full', function (c) { return isDone(c) && c.outcome === 'Complete Payment'; }, 'cp'], ['Not yet done', 'with the Payroll team or HR', function (c) { return !isDone(c); }, 'ip']];
var MYTABS = [['', 'All'], ['Submitted', 'To be validated'], ['Returned', 'Returned'], ['Validated', 'Endorsed to HR'], ['Endorsed', 'Submitted to HR'], ['Done', 'Done · HR result'], ['Rejected', 'Rejected']];
function inTab(c, t) { if (!t) return true; if (t === 'Done') return isDone(c); if (t === 'Endorsed') return c.status === 'Endorsed' && !c.outcome; return c.status === t; }
function stText(c) { return isDone(c) ? 'Done · ' + c.outcome + (c.outcome === 'With Add-back' && c.amount !== null ? ' ' + peso(c.amount) : '') : stLabel(c.status); }
function ownerName() { return S.me.role === 'station' ? stationShort((S.stById[S.me.station_id] || {}).name || '') : (S.me.name || 'Head Office'); }
function cutSummary(cs, rows) {
  var emps = {}; rows.forEach(function (c) { emps[c.emp_id || c.emp_name] = 1; });
  var t = 'K-PAY · PAYROLL CONCERNS\n' + ownerName() + ' · ' + (S.prog === 'HO' ? 'Head-Office Employees' : PROGS[S.prog]) + '\nRaised in cut-off: ' + plabel(cs[0], cs[1], true) + '\nTotal: ' + rows.length + ' concern' + (rows.length > 1 ? 's' : '') + ' · ' + Object.keys(emps).length + ' employee' + (Object.keys(emps).length > 1 ? 's' : '') + '\n';
  rows.forEach(function (c, i) {
    t += '\n' + (i + 1) + ') ' + c.emp_name + (c.emp_id ? ' (' + c.emp_id + ')' : '') + (c.department ? ' · ' + c.department : '') + '\n';
    effItems(c).forEach(function (x) { t += '   • ' + dshort(x.d) + ' – ' + (x.desc || '') + '\n'; });
    t += '   Payroll cut-off: ' + paylabel(c) + ' · ' + ref(c.id) + ' · ' + stText(c) + (c.reraise_count ? ' · re-raised' : '') + '\n';
  });
  return t + '\nSent from K-Pay · Kaagapay sa Payroll';
}
var IMGS = {};
function imgLoad(src) { return IMGS[src] || (IMGS[src] = new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; })); }
/* v8: one picture design for the GC (My Concerns and the station add-back notice): header, stats, then simple tables
   — sections (With Add-back · No Add-back · Complete Payment …), rows = concerns, columns # · Name of Employee · Date(s) · Description of Concern · HR Remarks · Amount */
async function tableImage(o) {
  try { if (document.fonts) await document.fonts.ready; } catch (x) {}
  var W = 1080, P = 40, F = "'Plus Jakarta Sans',system-ui,Arial,sans-serif", logo = await imgLoad('rephil.png'), ps = await imgLoad('psWide.png');
  var cv = document.createElement('canvas'), x = cv.getContext('2d');
  function font(w, sz) { x.font = w + ' ' + Math.round(sz) + 'px ' + F; }
  function rr(X, Y, w, h, r) { x.beginPath(); if (x.roundRect) x.roundRect(X, Y, w, h, r); else x.rect(X, Y, w, h); x.fill(); }
  function wrap(txt, maxW) { var out = []; String(txt == null ? '' : txt).split('\n').forEach(function (para) { var words = para.split(' '), cur = ''; words.forEach(function (w) { var t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; }); while (x.measureText(cur).width > maxW && cur.length > 3) { var k = cur.length; while (k > 1 && x.measureText(cur.slice(0, k)).width > maxW) k--; out.push(cur.slice(0, k)); cur = cur.slice(k); } out.push(cur); }); return out; }
  var COLS = o.cols || [['#', 40, 'c', '#'], ['Name of Employee', 222, 'l', 'name'], ['Date(s)', 116, 'l', 'dates'], ['Description of Concern', 250, 'l', 'desc'], ['HR Remarks', 248, 'l', 'rem'], ['Amount', 124, 'r', 'amt']], TW = W - 2 * P, PADX = 10, LH = 22;
  var sx = [P]; COLS.forEach(function (c, i) { sx.push(sx[i] + c[1]); });
  var CI = {}; COLS.forEach(function (c, i) { CI[c[3]] = i; }); var cw = function (k) { return COLS[CI[k]][1] - 2 * PADX; };
  // measure rows (with items: each date sits on the same line as its description)
  (o.sections || []).forEach(function (sc) { sc.rows.forEach(function (r) {
    font('800', 17); r._n = wrap(r.name, cw('name')); font('600', 13.5); r._s = r.sub ? wrap(r.sub, cw('name')) : [];
    font('600', 16); r._c = {}; var hs = [r._n.length * LH + r._s.length * 18, LH];
    if (r.items && CI.dates !== undefined && CI.desc !== undefined) { r._it = r.items.map(function (it) { font('700', 16); var a = wrap(it.d, cw('dates')); font('600', 16); var b = wrap(it.desc, cw('desc')); return { a: a, b: b, h: Math.max(a.length, b.length) * LH }; }); hs.push(r._it.reduce(function (t, z) { return t + z.h + 4; }, -4)); }
    COLS.forEach(function (c) { var k = c[3]; if (k === '#' || k === 'name' || k === 'amt' || (r._it && (k === 'dates' || k === 'desc'))) return; font(k === 'dates' ? '700' : '600', 16); r._c[k] = wrap(r[k] || (k === 'rem' ? '—' : ''), cw(k)); hs.push(r._c[k].length * LH); });
    r._h = Math.max.apply(null, hs) + 20; }); });
  font('600', 20); var noteL = o.note ? wrap(o.note, TW - 96) : [], NOTEH = o.note ? 40 + noteL.length * 29 : 0;
  var HB = 340, y0 = HB + 22, STATS = o.stats && o.stats.length ? 122 : 0, BAN = o.banner ? 78 : 0, SHEAD = 56, THEAD = 40;
  var H = y0 + (STATS ? STATS + 18 : 0) + (BAN ? BAN + 18 : 0) + (NOTEH ? NOTEH + 22 : 0) +
    (o.sections || []).reduce(function (t, sc) { return t + SHEAD + THEAD + sc.rows.reduce(function (u, r) { return u + r._h; }, 0) + (sc.total !== undefined && sc.total !== null ? 46 : 0) + 26; }, 0) + ((o.sections || []).length ? 0 : 70) + (o.extra ? 64 : 0) + 150;
  cv.width = W * 2; cv.height = H * 2; x.scale(2, 2); x.textBaseline = 'alphabetic';
  x.fillStyle = '#F3F5FA'; x.fillRect(0, 0, W, H);
  // header (same as before)
  var g = x.createLinearGradient(0, 0, W, HB); g.addColorStop(0, '#0F1F5B'); g.addColorStop(1, '#273CA0'); x.fillStyle = g; x.fillRect(0, 0, W, HB);
  x.save(); x.beginPath(); x.rect(0, 0, W, HB); x.clip();
  x.fillStyle = '#E8112D'; x.beginPath(); x.moveTo(0, 0); x.lineTo(340, 0); x.bezierCurveTo(310, 96, 200, 150, 0, 152); x.closePath(); x.fill();
  var SX = W - 92, SY = HB - 92; x.fillStyle = '#FFD200'; x.globalAlpha = .92;
  for (var r0 = 0; r0 < 12; r0++) { x.save(); x.translate(SX, SY); x.rotate(r0 * Math.PI / 6); x.beginPath(); x.moveTo(-7, 36); x.lineTo(7, 36); x.lineTo(0, 64); x.closePath(); x.fill(); x.restore(); }
  x.beginPath(); x.arc(SX, SY, 28, 0, Math.PI * 2); x.fill(); x.globalAlpha = 1; x.restore();
  var LY = 32, LHt = 96; x.fillStyle = '#fff'; rr(48, LY, 172, LHt, LHt / 2); if (logo) { var lh = LHt - 18, lw2 = Math.min(150, lh * logo.width / logo.height); x.drawImage(logo, 48 + (172 - lw2) / 2, LY + 9, lw2, lh); }
  if (ps) { var ph = LHt - 24, pw = ph * ps.width / ps.height; x.fillStyle = '#fff'; rr(W - 48 - pw - 32, LY, pw + 32, LHt, 18); x.drawImage(ps, W - 48 - pw - 16, LY + 12, pw, ph); }
  var TX = 48, TWh = W - 96 - 180;
  function fit(txt, w, sz, min) { font(w, sz); while (x.measureText(txt).width > TWh && sz > min) { sz -= 1; font(w, sz); } return sz; }
  font('800', 18); x.fillStyle = '#FFD23F'; x.fillText(o.kicker, TX, 172);
  fit(o.title, '800', 42, 24); x.fillStyle = '#fff'; x.fillText(o.title, TX, 218);
  fit(o.sub, '600', 21, 14); x.fillStyle = '#C9D6FF'; x.fillText(o.sub, TX, 250);
  font('800', 15); var w1 = x.measureText(o.pill[0]).width; font('800', 23); var w2 = x.measureText(o.pill[1]).width;
  x.fillStyle = 'rgba(255,255,255,.13)'; rr(TX, 268, w1 + w2 + 52, 46, 23);
  font('800', 15); x.fillStyle = '#FFD23F'; x.fillText(o.pill[0], TX + 20, 297); font('800', 23); x.fillStyle = '#fff'; x.fillText(o.pill[1], TX + 20 + w1 + 14, 299);
  var y = y0;
  if (STATS) { var tw = (TW - 14 * (o.stats.length - 1)) / o.stats.length;
    o.stats.forEach(function (t, i) { var bx = P + i * (tw + 14); x.fillStyle = '#fff'; rr(bx, y, tw, STATS, 18); x.fillStyle = t[3]; x.fillRect(bx, y + 18, 6, STATS - 36);
      font('800', 40); x.fillStyle = '#0F1F5B'; x.fillText(String(t[0]), bx + 22, y + 50); font('800', 16); x.fillStyle = '#1D2133'; x.fillText(t[1], bx + 22, y + 80);
      if (t[2]) { font('700', 14.5); x.fillStyle = t[3]; var tt = String(t[2]); while (x.measureText(tt).width > tw - 32 && tt.length > 4) tt = tt.slice(0, -2); x.fillText(tt, bx + 22, y + 104); } });
    y += STATS + 18; }
  if (BAN) { x.fillStyle = '#0F1F5B'; rr(P, y, TW, BAN, 20); x.fillStyle = '#FFD200'; x.fillRect(P, y + 16, 6, BAN - 32);
    font('800', 14); x.fillStyle = '#FFD23F'; x.fillText(o.banner[0], P + 26, y + 30); font('800', 24); x.fillStyle = '#fff'; x.fillText(o.banner[1], P + 26, y + 60);
    if (o.banner[2]) { font('800', 28); x.textAlign = 'right'; x.fillStyle = '#7CF0B0'; x.fillText(o.banner[2], W - P - 26, y + 50); x.textAlign = 'left'; }
    y += BAN + 18; }
  if (NOTEH) { x.fillStyle = '#fff'; rr(P, y, TW, NOTEH, 18); x.fillStyle = '#1E6FE6'; x.beginPath(); x.arc(P + 38, y + 38, 16, 0, Math.PI * 2); x.fill(); font('800', 20); x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText('i', P + 38, y + 45); x.textAlign = 'left';
    font('600', 20); x.fillStyle = '#1D2133'; noteL.forEach(function (l, j) { x.fillText(l, P + 70, y + 44 + j * 29); }); y += NOTEH + 22; }
  if (!(o.sections || []).length) { font('700', 22); x.fillStyle = '#5F6680'; x.fillText(o.empty || 'No concern.', P, y + 36); y += 70; }
  (o.sections || []).forEach(function (sc) {
    var col = sc.color; font('800', 20); var tl = sc.title + ' (' + sc.rows.length + ')', bw = x.measureText(tl).width + 36;
    x.fillStyle = col; rr(P, y + 4, bw, 40, 20); x.fillStyle = '#fff'; x.fillText(tl, P + 18, y + 31);
    if (sc.expl) { font('600', 16); x.fillStyle = '#5F6680'; var ex = sc.expl; while (x.measureText(ex).width > TW - bw - 16 && ex.length > 10) ex = ex.slice(0, -4) + '…'; x.fillText(ex, P + bw + 14, y + 30); }
    y += SHEAD;
    var bodyH = THEAD + sc.rows.reduce(function (u, r) { return u + r._h; }, 0) + (sc.total !== undefined && sc.total !== null ? 46 : 0);
    x.save(); x.fillStyle = '#fff'; rr(P, y, TW, bodyH, 14); x.beginPath(); if (x.roundRect) x.roundRect(P, y, TW, bodyH, 14); else x.rect(P, y, TW, bodyH); x.clip();
    x.fillStyle = col + '1F'; x.fillRect(P, y, TW, THEAD);
    font('800', 14.5); x.fillStyle = col; COLS.forEach(function (c, i) { var cx = c[2] === 'r' ? sx[i + 1] - PADX : c[2] === 'c' ? (sx[i] + sx[i + 1]) / 2 : sx[i] + PADX; x.textAlign = c[2] === 'r' ? 'right' : c[2] === 'c' ? 'center' : 'left'; x.fillText(c[0].toUpperCase(), cx, y + 26); }); x.textAlign = 'left';
    var ry = y + THEAD;
    sc.rows.forEach(function (r, k) {
      if (k % 2) { x.fillStyle = '#F8F9FC'; x.fillRect(P, ry, TW, r._h); }
      x.fillStyle = '#E3E6EF'; x.fillRect(P, ry, TW, 1);
      var ty = ry + 10 + 16;
      COLS.forEach(function (c, ci) { var kk = c[3], X0 = sx[ci] + PADX;
        if (kk === '#') { font('800', 16); x.fillStyle = '#5F6680'; x.textAlign = 'center'; x.fillText(String(k + 1), (sx[ci] + sx[ci + 1]) / 2, ty); x.textAlign = 'left'; return; }
        if (kk === 'name') { font('800', 17); x.fillStyle = '#0F1F5B'; r._n.forEach(function (l, j) { x.fillText(l, X0, ty + j * LH); }); font('600', 13.5); x.fillStyle = '#5F6680'; r._s.forEach(function (l, j) { x.fillText(l, X0, ty + r._n.length * LH + j * 18 - 2); }); return; }
        if (kk === 'amt') { x.textAlign = 'right'; if (r.amt) { font('800', 17); x.fillStyle = r.amtColor || '#1E7A4C'; x.fillText(r.amt, sx[ci + 1] - PADX, ty); } else { font('600', 16); x.fillStyle = '#B0B6C8'; x.fillText('—', sx[ci + 1] - PADX, ty); } x.textAlign = 'left'; return; }
        if (r._it && (kk === 'dates' || kk === 'desc')) { var oy = 0; r._it.forEach(function (z) { font(kk === 'dates' ? '700' : '600', 16); x.fillStyle = '#1D2133'; (kk === 'dates' ? z.a : z.b).forEach(function (l, j) { x.fillText(l, X0, ty + oy + j * LH); }); oy += z.h + 4; }); return; }
        font(kk === 'dates' ? '700' : '600', 16); x.fillStyle = kk === 'rem' ? (r.remColor || '#5F6680') : kk === 'pay' ? '#1C64C2' : '#1D2133'; (r._c[kk] || []).forEach(function (l, j) { x.fillText(l, X0, ty + j * LH); });
      });
      ry += r._h;
    });
    if (sc.total !== undefined && sc.total !== null) { x.fillStyle = col + '14'; x.fillRect(P, ry, TW, 46); x.fillStyle = '#E3E6EF'; x.fillRect(P, ry, TW, 1); font('800', 17); x.fillStyle = col; x.fillText(sc.totalLabel || 'TOTAL', sx[1] + PADX, ry + 29); x.textAlign = 'right'; x.fillText(sc.total, sx[COLS.length] - PADX, ry + 29); x.textAlign = 'left'; ry += 46; }
    x.restore(); x.strokeStyle = '#E3E6EF'; x.lineWidth = 1; x.beginPath(); if (x.roundRect) x.roundRect(P + .5, y + .5, TW - 1, bodyH - 1, 14); else x.rect(P, y, TW, bodyH); x.stroke();
    y += bodyH + 26;
  });
  if (o.extra) { x.fillStyle = '#fff'; rr(P, y, TW, 50, 14); font('700', 19); x.fillStyle = '#1D2133'; x.fillText(o.extra[0], P + 22, y + 32); font('800', 21); x.textAlign = 'right'; x.fillStyle = '#0F1F5B'; x.fillText(o.extra[1], W - P - 22, y + 32); x.textAlign = 'left'; y += 64; }
  y += 6;
  if (o.prepared) { font('700', 14); x.fillStyle = '#5F6680'; x.fillText('PREPARED BY', P, y + 12); font('800', 22); x.fillStyle = '#0F1F5B'; x.fillText(o.prepared[0], P, y + 40); font('600', 17); x.fillStyle = '#5F6680'; x.fillText(o.prepared[1], P, y + 64); }
  x.textAlign = 'right'; font('600', 16); x.fillStyle = '#5F6680'; (o.footRight || []).forEach(function (l, j) { x.fillText(l, W - P, y + 18 + j * 24); }); x.textAlign = 'left';
  x.fillStyle = '#E8112D'; x.fillRect(0, H - 14, W / 3, 14); x.fillStyle = '#0F1F5B'; x.fillRect(W / 3, H - 14, W / 3, 14); x.fillStyle = '#FFD200'; x.fillRect(2 * W / 3, H - 14, W / 3, 14);
  return cv;
}
/* v9.2: the GC pictures (My Concerns + station add-back notice) — one card per employee, space-friendly.
   o = { kicker, title, sub, chips:[[n,label,color]], intro, sections:[{title,color,noLabel,rows:[{name,items:[{d,desc}],rem,remColor,badge:[text,bg,fg],side:[label,value]}],total}],
         totalBar:[label, period, amount, small], prepared:[name,position], footLeft, footRight:[lines], empty } */
function drawRephilSun(x, cx, cy, size, color) {
  var k = size / 100; x.save(); x.translate(cx, cy); x.scale(k, k); x.fillStyle = color || '#FFD200';
  x.beginPath(); x.arc(0, 0, 17, 0, Math.PI * 2); x.fill();
  for (var i = 0; i < 16; i++) { x.save(); x.rotate(i * Math.PI / 8); x.beginPath(); if (i % 2) { x.moveTo(0, -21); x.lineTo(3.5, -27); x.lineTo(0, -36); x.lineTo(-3.5, -27); } else { x.moveTo(0, -21); x.lineTo(7, -29); x.lineTo(0, -49); x.lineTo(-7, -29); } x.closePath(); x.fill(); x.restore(); }
  x.restore();
}
async function cardImage(o) {
  try { if (document.fonts) await document.fonts.ready; } catch (z) {}
  var W = 1080, P = 48, TW = W - 2 * P, F = "'Plus Jakarta Sans',system-ui,Arial,sans-serif", logo = await imgLoad('rephil.png'), ps = await imgLoad('psWide.png');
  var NAVY = '#1B2F7E', RED = '#E8112D', YEL = '#FFD200', INK = '#1D2133', MUT = '#5F6680';
  var cv = document.createElement('canvas'), x = cv.getContext('2d');
  function font(w, sz) { x.font = w + ' ' + Math.round(sz) + 'px ' + F; }
  function rr(X, Y, w, h, r) { x.beginPath(); if (x.roundRect) x.roundRect(X, Y, w, h, r); else x.rect(X, Y, w, h); x.fill(); }
  function wrap(txt, maxW) { var out = []; String(txt == null ? '' : txt).split('\n').forEach(function (para) { var words = para.split(' '), cur = ''; words.forEach(function (w) { var t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; }); while (x.measureText(cur).width > maxW && cur.length > 3) { var k = cur.length; while (k > 1 && x.measureText(cur.slice(0, k)).width > maxW) k--; out.push(cur.slice(0, k)); cur = cur.slice(k); } out.push(cur); }); return out; }
  function sp(v) { try { x.letterSpacing = v; } catch (z) {} }
  // ---- measure
  var TXW = W - P - 330;   // title width beside the sun
  font('800', 56); var tsz = 56; while (x.measureText(o.title).width > TXW && tsz > 30) { tsz--; font('800', tsz); }
  font('500', 18); var subL = wrap(o.sub || '', TXW);
  var HB = 36 + 60 + 30 + 18 + 8 + tsz + 10 + subL.length * 24 + (o.chips && o.chips.length ? 22 + 38 : 0) + 34;
  var secs = o.sections || [];
  secs.forEach(function (sc) { sc.rows.forEach(function (r) {
    var RW = 0;
    if (r.badge) { font('800', 20); RW = Math.max(110, x.measureText(r.badge[0]).width + 30); }
    if (r.side) { font('800', 16); RW = Math.max(150, x.measureText(r.side[1]).width + 4); font('700', 12); RW = Math.max(RW, x.measureText(r.side[0]).width + 4); }
    r._rw = RW; var tx = TW - 22 - 44 - 18 - 22 - (RW ? RW + 16 : 0); r._tw = tx;
    font('800', 21); r._n = wrap(r.name, tx);
    font('700', 15); var cwm = (r.items || []).reduce(function (m, it) { return Math.max(m, it.d ? x.measureText(it.d).width + 20 : 0); }, 0);
    r._it = (r.items || []).map(function (it) { var cw = it.d ? cwm : 0; font('500', 16.5); var dl = wrap(it.desc || '', tx - (cw ? cw + 10 : 0)); return { d: it.d, cw: cw, dl: dl, h: Math.max(26, dl.length * 23) }; });
    font('600', 14.5); r._r = r.rem ? wrap(r.rem, tx) : [];
    r._h = 18 + r._n.length * 27 + r._it.reduce(function (t, z) { return t + 6 + z.h; }, 0) + (r._r.length ? 6 + r._r.length * 20 : 0) + 18;
    r._h = Math.max(r._h, 82);
  }); });
  font('500', 16); var introL = o.intro ? wrap(o.intro, TW) : [];
  var H = HB + 28 + (introL.length ? introL.length * 22 + 14 : 0) +
    secs.reduce(function (t, sc) { return t + (sc.noLabel ? 0 : 38) + sc.rows.reduce(function (u, r) { return u + r._h + 12; }, 0) + (sc.total ? 34 : 0) + 8; }, 0) +
    (secs.length ? 0 : 60) + (o.totalBar ? (o.totalBar[3] ? 112 : 92) + 14 : 0) + (o.prepared ? 116 : 62);
  cv.width = W * 2; cv.height = H * 2; x.scale(2, 2); x.textBaseline = 'alphabetic';
  // ---- header
  x.fillStyle = '#F3F5FA'; x.fillRect(0, 0, W, H);
  x.fillStyle = NAVY; x.fillRect(0, 0, W, HB);
  x.save(); x.beginPath(); x.rect(0, 0, W, HB); x.clip();
  x.fillStyle = RED; x.beginPath(); x.ellipse(100, -30, 260, 230, 0, 0, Math.PI * 2); x.fill();
  drawRephilSun(x, W - 100, HB - 40, Math.min(360, HB + 40), YEL);
  x.restore();
  var lx = P, LY = 36;
  if (logo) { var lw = 44 * logo.width / logo.height; x.fillStyle = '#fff'; rr(lx, LY, lw + 24, 60, 14); x.drawImage(logo, lx + 12, LY + 8, lw, 44); lx += lw + 24 + 12; }
  if (ps) { var pw = 44 * ps.width / ps.height; x.fillStyle = '#fff'; rr(lx, LY, pw + 24, 60, 14); x.drawImage(ps, lx + 12, LY + 8, pw, 44); }
  var y = LY + 60 + 30 + 18;
  font('800', 15); sp('1.5px'); x.fillStyle = YEL; x.fillText(o.kicker, P, y); sp('0px');
  y += 8 + tsz; font('800', tsz); x.fillStyle = '#fff'; x.fillText(o.title, P, y);
  font('500', 18); x.fillStyle = '#C9D3F5'; subL.forEach(function (l) { y += 24; x.fillText(l, P, y + 4); }); y += 10;
  if (o.chips && o.chips.length) { y += 22; var cx0 = P;
    o.chips.forEach(function (c) { font('800', 17); var a = x.measureText(String(c[0])).width; font('600', 15); var b = x.measureText(c[1]).width, w0 = a + b + 38;
      x.fillStyle = 'rgba(255,255,255,0.13)'; rr(cx0, y, w0, 38, 19); font('800', 17); x.fillStyle = c[2]; x.fillText(String(c[0]), cx0 + 15, y + 25); font('600', 15); x.fillStyle = '#fff'; x.fillText(c[1], cx0 + 15 + a + 8, y + 25); cx0 += w0 + 10; }); }
  // ---- body
  y = HB + 28;
  if (introL.length) { font('600', 16); x.fillStyle = MUT; introL.forEach(function (l, j) { x.fillText(l, P, y + 16 + j * 22); }); y += introL.length * 22 + 14; }
  if (!secs.length) { font('700', 20); x.fillStyle = MUT; x.fillText(o.empty || 'No concern.', P, y + 30); y += 60; }
  var num = 0;
  secs.forEach(function (sc) {
    if (!sc.noLabel) { x.fillStyle = sc.color; x.beginPath(); x.arc(P + 7, y + 15, 7, 0, Math.PI * 2); x.fill(); font('800', 15); sp('1px'); x.fillText(sc.title + ' (' + sc.rows.length + ')', P + 22, y + 21); sp('0px');
      if (sc.expl) { var tw0 = x.measureText(sc.title + ' (' + sc.rows.length + ')').width; font('600', 14); x.fillStyle = MUT; x.fillText(sc.expl, P + 22 + tw0 + 22, y + 21); } y += 38; }
    sc.rows.forEach(function (r) { num++;
      x.save(); x.shadowColor = 'rgba(27,47,126,0.10)'; x.shadowBlur = 14; x.shadowOffsetY = 4; x.fillStyle = '#fff'; rr(P, y, TW, r._h, 18); x.restore();
      x.fillStyle = sc.dot || NAVY; x.beginPath(); x.arc(P + 22 + 22, y + r._h / 2, 22, 0, Math.PI * 2); x.fill(); font('800', 18); x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(String(num), P + 44, y + r._h / 2 + 6); x.textAlign = 'left';
      var tx = P + 22 + 44 + 18, ty = y + 18;
      font('800', 21); x.fillStyle = INK; r._n.forEach(function (l) { ty += 27; x.fillText(l, tx, ty - 6); });
      r._it.forEach(function (z) { ty += 6; var ix = tx;
        if (z.d) { x.fillStyle = '#E6EFFC'; rr(ix, ty, z.cw, 26, 13); font('700', 15); x.fillStyle = NAVY; x.fillText(z.d, ix + 10, ty + 18); ix += z.cw + 10; }
        font('500', 16.5); x.fillStyle = INK; z.dl.forEach(function (l, j) { x.fillText(l, ix, ty + 18 + j * 23); }); ty += z.h; });
      if (r._r.length) { ty += 6; font('600', 14.5); x.fillStyle = r.remColor || MUT; r._r.forEach(function (l, j) { x.fillText(l, tx, ty + 15 + j * 20); }); }
      var RX = P + TW - 22;
      if (r.badge) { font('800', 20); var bw = Math.max(110, x.measureText(r.badge[0]).width + 30); x.fillStyle = r.badge[1]; rr(RX - bw, y + r._h / 2 - 22, bw, 44, 14); x.fillStyle = r.badge[2]; x.textAlign = 'center'; x.fillText(r.badge[0], RX - bw / 2, y + r._h / 2 + 7); x.textAlign = 'left'; }
      if (r.side) { x.textAlign = 'right'; font('700', 12); sp('1px'); x.fillStyle = MUT; x.fillText(r.side[0], RX, y + r._h / 2 - 6); sp('0px'); font('800', 16); x.fillStyle = NAVY; x.fillText(r.side[1], RX, y + r._h / 2 + 16); x.textAlign = 'left'; }
      y += r._h + 12; });
    if (sc.total) { font('800', 17); x.fillStyle = sc.color; x.textAlign = 'right'; x.fillText(sc.total, P + TW - 22, y + 18); x.textAlign = 'left'; y += 34; }
    y += 8;
  });
  if (o.totalBar) { var tb = o.totalBar, bh = tb[3] ? 112 : 92;
    x.fillStyle = YEL; rr(P, y, TW, bh, 20);
    font('800', 13.5); sp('1.2px'); x.fillStyle = NAVY; x.fillText(tb[0], P + 26, y + 34); sp('0px');
    font('800', 23); x.fillText(tb[1], P + 26, y + 64); if (tb[3]) { font('600', 14.5); x.fillText(tb[3], P + 26, y + 90); }
    var asz = 44; font('800', asz); while (x.measureText(tb[2]).width > TW / 2 && asz > 24) { asz--; font('800', asz); }
    x.textAlign = 'right'; x.fillText(tb[2], P + TW - 26, y + bh / 2 + asz * 0.36); x.textAlign = 'left'; y += bh + 14; }
  // ---- footer
  y += 16;
  if (o.prepared) { font('700', 13); sp('1px'); x.fillStyle = MUT; x.fillText('PREPARED BY', P, y + 12); sp('0px'); font('800', 22); x.fillStyle = INK; x.fillText(o.prepared[0], P, y + 40); font('500', 15.5); x.fillStyle = MUT; x.fillText(o.prepared[1], P, y + 62); }
  else if (o.footLeft) { font('800', 16); x.fillStyle = NAVY; x.fillText(o.footLeft, P, y + 18); }
  x.textAlign = 'right'; font('500', 15); x.fillStyle = MUT; (o.footRight || []).forEach(function (l, j) { x.fillText(l, W - P, y + 18 + j * 22); }); x.textAlign = 'left';
  return cv;
}
async function cutImage(cs, rows) {   // v9.2: picture of the cut-off's concerns for the GC — one card per employee: Name · Concern Date(s) · Description of Concern · Payroll Cut-off
  var emps = {}; rows.forEach(function (c) { emps[c.emp_id || c.emp_name] = 1; });
  var list = rows.slice().sort(function (a, b) { return a.emp_name.localeCompare(b.emp_name) || String(payOf(a)[0]).localeCompare(payOf(b)[0]); });
  var sec = { title: 'PAYROLL CONCERNS', color: '#1B2F7E', noLabel: true,
    rows: list.map(function (c) { return { name: c.emp_name, items: effItems(c).map(function (x) { return { d: dshort(x.d), desc: String(x.desc || '').replace(INC_RE, ' (add-back incomplete)') }; }), side: ['PAYROLL CUT-OFF', paylabel(c)] }; }) };
  var sub = (S.prog === 'HO' ? 'Head-Office Employees' : PROGS[S.prog]) + ((S.stById[S.me.station_id] || {}).name && S.me.role === 'station' ? ' · ' + S.stById[S.me.station_id].name : '');
  var ne = Object.keys(emps).length;
  var cv = await cardImage({ kicker: 'PAYROLL CONCERNS · ' + plabel(cs[0], cs[1], true).toUpperCase(), title: ownerName(), sub: sub,
    sections: rows.length ? [sec] : [], empty: 'No concern in this cut-off.',
    footLeft: rows.length + (rows.length === 1 ? ' concern' : ' concerns') + ' · ' + ne + (ne === 1 ? ' employee' : ' employees'), footRight: ['K-Pay · ' + dtime(new Date())] });
  return new Promise(function (ok) { cv.toBlob(function (bb) { ok(bb); }, 'image/png'); });
}
function sendPreview(cs, rows, fname) {   // see the picture first, then copy / save / share it
  var d = modal('Preview · ' + plabel(cs[0], cs[1], true), '<div class="pv-tabs"><button type="button" class="on" data-pt="img">🖼 Image</button><button type="button" data-pt="txt">📋 Summary text</button></div>' +
    '<div class="pv-img" id="pvimg"><div class="pv-load">Making the image…</div></div><pre class="pv-txt hidden" id="pvtxt"></pre>' +
    '<div class="pv-acts"><button class="btn red" type="button" id="pvcopy">Copy image</button><button class="btn" type="button" id="pvsave">⬇ Save</button>' + (navigator.canShare ? '<button class="btn" type="button" id="pvshare">↗ Share</button>' : '') + '<button class="btn viber" type="button" id="pvviber">' + VIBER_SVG + ' Viber</button></div>');
  d.classList.add('wide');
  var txt = cutSummary(cs, rows), blobP = cutImage(cs, rows), mode = 'img';
  $('#pvtxt', d).textContent = txt;
  blobP.then(function (bl) { var u = URL.createObjectURL(bl); $('#pvimg', d).innerHTML = '<img src="' + u + '" alt="Preview of the concerns">'; d.addEventListener('close', function () { URL.revokeObjectURL(u); }); });
  $$('[data-pt]', d).forEach(function (b) { b.onclick = function () { mode = b.dataset.pt; $$('[data-pt]', d).forEach(function (z) { z.classList.toggle('on', z === b); }); $('#pvimg', d).classList.toggle('hidden', mode !== 'img'); $('#pvtxt', d).classList.toggle('hidden', mode !== 'txt'); $('#pvcopy', d).textContent = mode === 'img' ? 'Copy image' : 'Copy summary'; }; });
  $('#pvcopy', d).onclick = async function () {
    if (mode === 'txt') return toast(await copyText(txt) ? '✓ Summary copied. Paste it in the GC.' : 'Could not copy. Select the text and copy it.', false);
    try { if (!window.ClipboardItem || !navigator.clipboard || !navigator.clipboard.write) throw new Error('no'); await navigator.clipboard.write([new ClipboardItem({ 'image/png': blobP })]); toast('✓ Image copied. Paste it in the GC (Ctrl+V / long-press → Paste).'); }
    catch (er) { if (navigator.canShare) { try { var f = new File([await blobP], fname, { type: 'image/png' }); if (navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch (y) {} } saveBlob(await blobP, fname); toast('This phone cannot copy pictures, so it was saved instead. Attach it in the GC.'); }
  };
  $('#pvsave', d).onclick = async function () { saveBlob(await blobP, fname); toast('✓ Image saved.'); };
  var sh = $('#pvshare', d); if (sh) sh.onclick = async function () { try { var f = new File([await blobP], fname, { type: 'image/png' }); if (mode === 'img' && navigator.canShare({ files: [f] })) await navigator.share({ files: [f], text: txt }); else await navigator.share({ text: txt }); } catch (er) {} };
  $('#pvviber', d).onclick = function () { copyText(txt); toast('Summary copied — paste it in the Viber chat.'); location.href = 'viber://chat?number=' + encodeURIComponent(viberNum()); };
}
async function copyText(t) { try { await navigator.clipboard.writeText(t); return true; } catch (x) { var ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (y) {} ta.remove(); return ok; } }
function saveBlob(b, name) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }
PAGES.mine = async function () {
  var q = S.q, tab = MYTABS.some(function (t) { return t[0] === q.status; }) ? q.status : '', text = (q.q || '').toLowerCase();
  var base = await myConcerns(), cnt = {}; MYTABS.forEach(function (t) { cnt[t[0]] = base.filter(function (c) { return inTab(c, t[0]); }).length; });
  var rows = base.filter(function (c) { if (!inTab(c, tab)) return false; if (text && [c.emp_name, c.emp_id, c.details, ref(c.id), c.type, c.department].join(' ').toLowerCase().indexOf(text) < 0) return false; return true; });
  var secs = {}; base.forEach(function (c) { var k = c.cutoff; (secs[k] = secs[k] || { s: c.cutoff, e: c.cutoff_end, all: [], shown: [] }).all.push(c); });
  rows.forEach(function (c) { secs[c.cutoff].shown.push(c); });
  var keys = Object.keys(secs).sort().reverse().filter(function (k) { return secs[k].shown.length; });
  var h = '<p class="muted">Your concerns, <b>grouped by the cut-off you raised them in</b>. Each date is under its own <b>payroll cut-off</b>. Tap <b>View image &amp; send to GC</b> to see the picture first, then copy, save or share it.</p>' +
    '<div class="segtabs">' + MYTABS.map(function (t) { return '<a href="#/mine' + qs({ status: t[0], q: q.q }) + '" class="' + (tab === t[0] ? 'on' : '') + '">' + e(t[1]) + ' <small>' + cnt[t[0]] + '</small></a>'; }).join('') + '</div>' +
    '<form class="filters" id="ff"><input class="inp" type="search" name="q" value="' + e(q.q || '') + '" placeholder="Search name, ID, PC number, description…"><button class="btn">Search</button><a class="btn red" href="#/raise">+ Raise a Concern</a></form>';
  if (!keys.length) h += '<div class="empty">' + (base.length ? 'No concern matches.' : 'No concerns yet. Tap “+ Raise a Concern”.') + '</div>';
  keys.forEach(function (k) {
    var X = secs[k], open = isOpen(S.prog, X.s), dl = deadline(S.prog, X.s), emps = {}, pays = {};
    X.all.forEach(function (c) { emps[c.emp_id || c.emp_name] = 1; pays[payOf(c)[0]] = 1; });
    var sc = {}; X.all.forEach(function (c) { var t = isDone(c) ? 'Done' : c.status; sc[t] = (sc[t] || 0) + 1; });
    h += '<section class="cutsec' + (open ? ' open' : '') + '" data-cut="' + k + '"><header class="cs-h"><div class="cs-t"><small>' + (open ? '● OPEN · RAISED IN CUT-OFF' : 'RAISED IN CUT-OFF') + '</small><h3>' + e(plabel(X.s, X.e, true)) + '</h3><span class="muted small">' + (dl ? e(dueText(dl)) + ' · ' : '') + X.all.length + ' concern(s) · ' + Object.keys(emps).length + ' employee(s) · ' + Object.keys(pays).length + ' payroll cut-off(s)</span>' +
      '<div class="cs-chips">' + Object.keys(sc).map(function (t) { return '<span class="badge ' + (t === 'Done' ? 'oc' : 'b-' + t.toLowerCase()) + '">' + e(stLabel(t)) + ' · ' + sc[t] + '</span>'; }).join('') + '</div></div>' +
      '<div class="cs-acts"><button class="btn sendbtn" type="button" data-pv="' + k + '">🖼 View image &amp; send to GC</button></div></header>' +
      '<div class="tw"><table class="t cards mtab"><thead><tr><th class="c">#</th><th>Name</th><th>Concern Date(s)</th><th>Description of Concern</th><th>Payroll Cut-off</th><th>Status · HR result</th></tr></thead><tbody>' +
      MGROUPS.map(function (G) { var L = X.shown.filter(G[2]); if (!L.length) return ''; var tot = L.reduce(function (t, c) { return t + (+c.amount || 0); }, 0);
        return '<tr class="mg mg-' + G[3] + '"><td colspan="6"><b>' + G[0] + '</b><em>' + L.length + '</em><span>' + G[1] + '</span>' + (G[3] === 'wa' ? '<strong>' + peso(tot) + '</strong>' : '') + '</td></tr>' + L.map(function (c, n) { var it = effItems(c);
          var res = isDone(c) ? obadge(c.outcome) + (c.outcome === 'With Add-back' && c.amount !== null ? ' <b class="amt">' + peso(c.amount) + '</b>' : '') + (c.hr_remarks ? '<small>' + e(c.hr_remarks) + '</small>' : '')
            : badge(c.status) + (c.status === 'Returned' && c.admin_note ? '<small>' + e(String(c.admin_note).slice(0, 90)) + '</small>' : '');
          return '<tr><td class="c muted" data-l="#">' + (n + 1) + '</td><td class="cname"><b>' + e(c.emp_name) + '</b><small><a href="#/view?id=' + c.id + '">' + ref(c.id) + '</a>' + rrbadge(c) + '</small></td>' +
            '<td class="nowrap" data-l="Concern Date(s)"><div class="itl">' + it.map(function (x) { return '<span>' + e(dshort(x.d)) + '</span>'; }).join('') + '</div></td><td data-l="Description of Concern"><div class="itl">' + it.map(function (x) { return '<span>' + e(x.desc || '') + '</span>'; }).join('') + '</div>' + (Array.isArray(c.rej_items) && c.rej_items.length && c.status !== 'Rejected' ? '<small class="rjt">✕ ' + c.rej_items.map(function (r) { return dshort(r.d); }).join(', ') + ' rejected · ' + e(c.rej_items[c.rej_items.length - 1].reason || '') + '</small>' : '') + '</td>' +
            '<td class="nowrap" data-l="Payroll Cut-off"><span class="paypill">' + e(paylabel(c)) + '</span></td><td data-l="Status · HR result" class="stc">' + res + '<div class="macts"><a class="btn sm ghost" href="#/view?id=' + c.id + '">View</a>' + (canEdit(c) ? ' <a class="btn sm" href="#/raise?id=' + c.id + '">✎ Edit</a>' : '') + ' <button class="btn sm amber" type="button" data-rr="' + c.id + '">↻ Re-raise</button>' + '</div></td></tr>'; }).join('');
      }).join('') + '</tbody></table></div>' + (X.shown.length < X.all.length ? '<p class="muted small pad">' + X.shown.length + ' of ' + X.all.length + ' shown (filter on). Copy and Save include all ' + X.all.length + '.</p>' : '') + '</section>';
  });
  var pgEl = await page('My Concerns', S.me.role === 'ho' ? 'Head-Office Employees' : ((S.stById[S.me.station_id] || {}).name || '') + ' · ' + PROGS[S.prog], h);
  $('#ff', pgEl).onsubmit = function (ev) { ev.preventDefault(); go('mine', { status: tab, q: ev.target.q.value }); };
  $$('[data-rr]', pgEl).forEach(function (b) { b.onclick = async function () { var c = base.filter(function (x) { return x.id === +b.dataset.rr; })[0]; if (await reraise(c)) route(); }; });
  function sec(k) { return [[secs[k].s, secs[k].e], secs[k].all.slice().sort(function (a, b) { return a.emp_name.localeCompare(b.emp_name) || String(payOf(a)[0]).localeCompare(payOf(b)[0]); })]; }
  function fname(k) { return ('K-Pay ' + ownerName() + ' ' + plabel(secs[k].s, secs[k].e)).replace(/[^\w .-]+/g, '-').replace(/-+/g, '-') + '.png'; }
  $$('[data-pv]', pgEl).forEach(function (b) { b.onclick = function () { var x = sec(b.dataset.pv); sendPreview(x[0], x[1], fname(b.dataset.pv)); }; });
};

/* ================= All concerns (Payroll team) ================= */
PAGES.all = async function () {
  var q = S.q, status = STATUSES.indexOf(q.status) >= 0 ? q.status : '', prog = ALLPROGS.indexOf(q.prog) >= 0 ? q.prog : '', grp = q.grp || '', text = (q.q || '').toLowerCase(), rr = q.rr === '1';
  var base = await fetchAll(function () { return sb.from('concerns').select(LISTCOLS).neq('status', 'Draft').order('cutoff', { ascending: false }).order('id', { ascending: false }); });
  var inProg = base.filter(function (c) { return (!prog || c.prog === prog) && (!rr || (c.reraise_count && !isDone(c))); }), cnt = {}; inProg.forEach(function (c) { cnt[c.status] = (cnt[c.status] || 0) + 1; });
  var rows = inProg.filter(function (c) {
    if (status && c.status !== status) return false; if (grp && grpOf(c) !== grp) return false;
    if (text && [c.emp_name, c.emp_id, c.details, place(c), ref(c.id), c.type].join(' ').toLowerCase().indexOf(text) < 0) return false; return true;
  });
  var cur = { status: status, prog: prog, grp: grp, q: q.q || '', rr: rr ? 1 : '' };
  function link(k, v) { var o = Object.assign({}, cur); o[k] = v; return '#/all' + qs(o); }
  var h = concernsTabs('all') + '<div class="segtabs big"><a href="' + link('prog', '') + '" class="' + (!prog ? 'on' : '') + '">All groups</a>' + ALLPROGS.map(function (pg) { return '<a href="' + link('prog', pg) + '" class="' + (prog === pg ? 'on' : '') + '">' + e(PROGS[pg]) + '</a>'; }).join('') + '</div>' +
    '<div class="segtabs"><a href="' + link('status', '') + '" class="' + (!status ? 'on' : '') + '">All</a>' + STATUSES.filter(function (s) { return s !== 'Draft'; }).map(function (s) { return '<a href="' + link('status', s) + '" class="' + (status === s ? 'on' : '') + '">' + e(stLabel(s)) + ' <small>' + (cnt[s] || 0) + '</small></a>'; }).join('') + '<a href="' + link('rr', rr ? '' : 1) + '" class="' + (rr ? 'on' : '') + '">↻ Re-raised only</a></div>' +
    '<form class="filters" id="ff"><input class="inp" type="search" name="q" value="' + e(q.q || '') + '" placeholder="Search name, ID, PC number, station, department…"><select class="inp" name="grp"><option value="">All station groups</option>' + GROUPS.map(function (g) { return '<option' + (grp === g ? ' selected' : '') + '>' + g + '</option>'; }).join('') + '</select><button class="btn">Search</button></form>' +
    '<div class="card flush">' + concernTable(rows.slice(0, 1000), { empty: 'No concern matches.' }) + '</div><p class="muted small">' + rows.length + ' shown' + (rows.length > 1000 ? ' (first 1,000)' : '') + '.</p>';
  var pgEl = await page('Payroll Concerns', 'All concerns', h);
  $('#ff', pgEl).onsubmit = function (ev) { ev.preventDefault(); go('all', Object.assign({}, cur, { q: ev.target.q.value, grp: ev.target.grp.value })); };
  $('#ff select', pgEl).onchange = function () { $('#ff', pgEl).requestSubmit(); };
};
function concernsTabs(on) {
  return '<div class="ctabs"><a href="#/validate" class="' + (on === 'validate' ? 'on' : '') + '"><i>✓</i>To be Validated</a><a href="#/endorse" class="' + (on === 'endorse' ? 'on' : '') + '"><i>➜</i>Endorsed to HR</a><a href="#/batches" class="' + (on === 'batches' ? 'on' : '') + '"><i>▤</i>Submitted to HR · results</a><a href="#/all" class="' + (on === 'all' ? 'on' : '') + '"><i>☰</i>All</a></div>';
}
async function submitDrafts() {   // older drafts (from before v2) can still be sent
  var n = 0;
  await run('Submitting…', async function () { var dr = await myConcerns(function (q) { return q.eq('status', 'Draft'); }); for (var i = 0; i < dr.length; i++) { var r = await sb.from('concerns').update({ status: 'Submitted' }).eq('id', dr[i].id); if (!r.error) { await logAct(dr[i].id, 'Submitted'); n++; } } });
  if (n) flash('✓ ' + n + ' concern(s) submitted.');
}

/* ================= Station: Active List of Employees (list only, with tenure) ================= */
PAGES.roster = async function () {
  var seg = S.prog === 'CAP' ? 'CAPAREL' : 'SSCC', st = S.stById[S.me.station_id] || {};
  var list = await fetchAll(function () { return sb.from('employees').select('emp_id,name,position,company,location,station_id,seg,date_hired,emp_status,bio_id').eq('station_id', S.me.station_id).eq('seg', seg).order('name'); });
  var tl = list.map(function (x) { return tenure(x.date_hired, x.emp_id); }).filter(Boolean), avg = tl.length ? Math.round(tl.reduce(function (t, x) { return t + x.m; }, 0) / tl.length) : 0;
  var h = '<p class="muted">The ' + e(PROGS[S.prog]) + (S.prog === 'SSCC' ? ' (Supervisors and Cash Custodians)' : '') + ' employees of <b>' + e(st.name || '') + '</b> from HR’s latest active list.</p>' +
    '<div class="kpis k3">' + kpi('Active employees', list.length) + kpi('Average tenure', avg >= 12 ? Math.floor(avg / 12) + ' yr' + (avg >= 24 ? 's' : '') + (avg % 12 ? ' ' + (avg % 12) + ' mo' : '') : avg + ' mo') + kpi('1 year and up', tl.filter(function (x) { return x.m >= 12; }).length) + '</div>' +
    '<div class="filters"><input class="inp" type="search" placeholder="Search name, ID, biometrics no. or position…" data-filter="#rost" aria-label="Search the Active List" autocomplete="off"><span class="muted small" data-fcount="#rost" data-unit="employee(s)">' + list.length + ' employee(s)</span></div>' +
    '<div class="empty hidden" data-fempty="#rost">No employee matches your search.</div>' +
    (list.length ? '<div class="card flush"><div class="tw"><table class="t cards" id="rost">' + empHead() + '<tbody>' + list.map(function (x) { return empRow(x); }).join('') + '</tbody></table></div></div>'
      : '<div class="empty">No ' + e(PROGS[S.prog]) + ' employee is listed for your station. Ask the Payroll team to update the active list.</div>');
  await page('Active List of Employees', (st.name || '') + ' · ' + PROGS[S.prog], h);
};
/* the Active List columns (same for the Payroll team and the stations) */
var EMP_COLS = ['Employee No.', 'Name', 'Location', 'Position', 'Group', 'Date Hired', 'Tenure', 'Status', 'Biometrics ID'];
function empHead() { return '<thead><tr>' + EMP_COLS.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead>'; }
function empRow(x, sub) {
  var st = S.stById[x.station_id] || {}, g = st.grp || '', dash = '<span class="muted">—</span>';
  return '<tr><td class="mono" data-l="Employee No.">' + e(x.emp_id) + '</td><td class="cname"><b>' + e(x.name) + '</b>' + (sub ? '<small>' + e(sub) + '</small>' : '') + '</td>' +
    '<td data-l="Location">' + (x.location || st.name ? e(x.location || st.name) : dash) + '</td><td data-l="Position">' + (x.position ? e(x.position) : dash) + '</td>' +
    '<td data-l="Group">' + (g ? '<span class="grp g-' + e(g.toLowerCase()) + '">' + e(g) + '</span>' : dash) + '</td>' +
    '<td class="nowrap" data-l="Date Hired">' + (x.date_hired ? e(mdy(x.date_hired)) : dash) + '</td><td class="nowrap" data-l="Tenure">' + tenureCell(x) + '</td>' +
    '<td data-l="Status">' + estat(x.emp_status) + '</td><td class="mono" data-l="Biometrics ID">' + (x.bio_id ? e(x.bio_id) : dash) + '</td></tr>';
}
function estat(v) { return v ? '<span class="estat s-' + e(String(v).toLowerCase().replace(/\W+/g, '')) + '">' + e(v) + '</span>' : '<span class="muted">—</span>'; }

/* ================= Station: HR Attendance Processed (CAPAREL) ================= */
PAGES.att = async function () {
  if (S.prog !== 'CAP') return go('home');
  var weeks = must(await sb.from('att_weeks').select('week,week_end,file_name').eq('published', true).order('week', { ascending: false })) || [];
  var has = {}; (await fetchAll(function () { return sb.from('attendance').select('week').eq('station_id', S.me.station_id); })).forEach(function (r) { has[r.week] = 1; });
  var wk = weeks.filter(function (w) { return w.week === S.q.w; })[0] || weeks.filter(function (w) { return has[w.week]; })[0] || weeks[0], st = S.stById[S.me.station_id] || {};
  var rows = wk ? await fetchAll(function () { return sb.from('attendance').select(ATT_SEL).eq('station_id', S.me.station_id).eq('week', wk.week).order('name').order('d'); }) : [];
  var people = attGroups(rows), heads = await attHeads(rows.map(function (r) { return r.week; }));
  var h = '<p class="muted">HR’s Attendance Processed for the CAPAREL of <b>' + e(st.name || '') + '</b>. Days that may need a concern are flagged. To raise a concern, use <a href="#/raise"><b>Raise a Concern</b></a> — every concern is raised there.</p>';
  if (!weeks.length) h += '<div class="empty">The Payroll team has not uploaded any HR Attendance Processed yet.</div>';
  else {
    h += '<div class="filters att-tools"><select class="inp" id="attw" aria-label="Week">' + weeks.map(function (w) { return '<option value="' + w.week + '"' + (w.week === wk.week ? ' selected' : '') + '>Week ' + e(plabel(w.week, w.week_end, true)) + (has[w.week] ? '' : ' · no rows for your station') + '</option>'; }).join('') + '</select>' +
      '<input class="inp" type="search" id="attq" value="' + e(S.q.q || '') + '" placeholder="Search a CAPAREL by name or ID…" aria-label="Search" autocomplete="off">' +
      (people.length ? '<button class="btn red" type="button" id="attdl">👁 View / Download</button>' : '') + '<span class="muted small" id="attn">' + people.length + ' employee' + (people.length === 1 ? '' : 's') + '</span></div>';
    if (!people.length) h += '<div class="empty">No attendance rows for your station in this week.</div>';
    h += '<div class="empty hidden" id="attnone">No CAPAREL matches your search in this week.</div>';
    if (people.length) h += attNoteHTML(rows, heads);
    people.forEach(function (P) { h += attCard(P, heads, '<button class="btn sm ghost" type="button" data-dl="' + e(P.emp_id) + '" title="View this person’s attendance, then download as JPG, PDF or Excel">👁 View / Download</button>', 'card flush'); });
  }
  var pg = await page('HR Attendance Processed', (st.name || '') + ' · CAPAREL', h);
  var ws = $('#attw', pg), q = $('#attq', pg);
  if (ws) ws.onchange = function () { go('att', { w: ws.value, q: q.value }); };
  function shown() { var t = (q.value || '').trim().toLowerCase(), n = 0; $$('.attp', pg).forEach(function (c) { var ok = !t || c.dataset.k.indexOf(t) >= 0; c.classList.toggle('hidden', !ok); if (ok) n++; }); $('#attn', pg).textContent = (t ? n + ' of ' : '') + people.length + ' employee' + (people.length === 1 ? '' : 's'); $('#attnone', pg).classList.toggle('hidden', !(t && !n && people.length)); return t; }
  if (q) { q.oninput = shown; shown(); }
  function dl(emp) { var t = (q.value || '').trim().toLowerCase(), list = t && !emp ? rows.filter(function (r) { return (r.name + ' ' + r.emp_id + ' ' + (r.position || '')).toLowerCase().indexOf(t) >= 0; }) : rows; attView({ title: (st.name || '') + ' · CAPAREL', stName: st.name || '', sub: 'Week ' + plabel(wk.week, wk.week_end, true), wkTag: wk.week, rows: list, person: emp }); }
  var b = $('#attdl', pg); if (b) b.onclick = function () { dl(null); };
  $$('[data-dl]', pg).forEach(function (x) { x.onclick = function () { dl(x.dataset.dl); }; });
};

/* ----- HDI code × payroll cut-off (open concerns) ----- */
async function hdiMatrixCard() {
  var rows = await fetchAll(function () { return sb.from('concerns').select('id,seg,prog,station_id,dates,concern_date,cutoff,cutoff_end,pay_s,pay_e,status').in('status', ['Submitted', 'Validated']); });
  if (!rows.length) return '';
  var cols = {}, hs = {}; rows.forEach(function (c) { var p = payOf(c), k = c.prog + '|' + p[0]; cols[k] = cols[k] || { prog: c.prog, s: p[0], e: p[1] }; var hk = hdiOf(c); hs[hk] = hs[hk] || {}; hs[hk][k] = (hs[hk][k] || 0) + 1; });
  var ck = Object.keys(cols).sort(function (a, b) { return cols[b].s.localeCompare(cols[a].s) || cols[a].prog.localeCompare(cols[b].prog); }).slice(0, 8), hk = Object.keys(hs).sort(function (a, b) { return hdiRank(a) - hdiRank(b) || a.localeCompare(b); });
  return '<div class="card"><div class="ch"><h3>Open concerns by HDI code and payroll cut-off</h3><a class="btn sm ghost" href="#/validate">Validate →</a></div><div class="tw"><table class="t mx"><thead><tr><th>HDI code</th>' + ck.map(function (k) { return '<th class="c">' + e(PROGS[cols[k].prog]) + '<small>' + e(plabel(cols[k].s, cols[k].e)) + '</small></th>'; }).join('') + '<th class="c">Total</th></tr></thead><tbody>' +
    hk.map(function (h0) { var tot = 0; return '<tr><td><span class="hdi">' + e(h0) + '</span> ' + e(hdiName(h0)) + '</td>' + ck.map(function (k) { var n = hs[h0][k] || 0; tot += n; return '<td class="c">' + (n ? '<a class="mxn" href="#/validate' + qs({ prog: cols[k].prog, pay: cols[k].s, hdi: h0 }) + '">' + n + '</a>' : '<span class="muted">·</span>') + '</td>'; }).join('') + '<td class="c"><b>' + Object.keys(hs[h0]).reduce(function (t, k) { return t + hs[h0][k]; }, 0) + '</b></td></tr>'; }).join('') + '</tbody></table></div></div>';
}

/* ================= Raise a Concern ================= */
var OTHERS = /^others/i, INC_RE = /\s*\[Add-back incomplete[^\]]*\]\s*$/;
function incTag(id) { return ' [Add-back incomplete · ' + ref(id) + ']'; }
function incHref(c) {   // a concern that got an add-back: raise its dates again when the add-back was incomplete
  var q = { dates: String(c.dates || '').split(',').filter(Boolean).join(','), inc: c.id };
  if (S.me.role === 'admin') { q.prog = c.prog; if (c.seg === 'SC') q.st = c.station_id; }
  if (c.seg === 'HO') { q.name = c.emp_name; q.eid = c.emp_id; q.pos = c.position; q.dept = c.department; }
  else if (c.prog === 'SSCC' && S.me.role === 'station') { q.name = c.typed_name || c.emp_name; q.eid = c.emp_id; }
  else q.emp = c.emp_id;
  return '#/raise' + qs(q);
}
function abAsk(d, hv) {   // pop-up: this date already has an add-back
  return new Promise(function (ok) {
    var m = modal('This date already has an add-back', '<div class="abask"><div class="abask-i">₱</div><div><p><b>' + e(mdy(d)) + '</b> is in <a href="#/view?id=' + hv.id + '" target="_blank">' + ref(hv.id) + '</a> and HR already gave it an <b>add-back' + (hv.amount !== null && hv.amount !== undefined ? ' of ' + e(peso(hv.amount)) : '') + '</b>.</p>' +
      '<p class="muted small">' + e(hv.desc || '') + '</p><p>Was the add-back <b>incomplete</b>? You can raise this date again so the Payroll team checks the balance.</p></div></div>' +
      '<div class="btnrow"><button class="btn amber" type="button" id="abY">Yes — add-back is incomplete, raise again</button><button class="btn ghost" type="button" id="abN">No — remove this date</button></div>');
    var done = false; function fin(v) { if (done) return; done = true; try { m.close(); } catch (x) {} ok(v); }
    $('#abY', m).onclick = function () { fin(true); }; $('#abN', m).onclick = function () { fin(false); }; m.addEventListener('close', function () { fin(null); });
  });
}
async function stationEmployees(prog, sid) {   // the station's Active List (+ names in HR attendance for CAPAREL)
  sid = sid || S.me.station_id;
  var r = await Promise.all([fetchAll(function () { return sb.from('employees').select('emp_id,name,position,seg').eq('station_id', sid).eq('seg', prog === 'CAP' ? 'CAPAREL' : 'SSCC').order('name'); }),
    prog === 'CAP' ? fetchAll(function () { return sb.from('attendance').select('emp_id,name,position').eq('station_id', sid); }) : Promise.resolve([])]);
  var m = {}; r[0].forEach(function (x) { m[x.emp_id] = { id: x.emp_id, name: x.name, pos: x.position }; });
  r[1].forEach(function (x) { if (!m[x.emp_id]) m[x.emp_id] = { id: x.emp_id, name: x.name, pos: x.position }; });
  return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return a.name.localeCompare(b.name); });
}
function cutBanner(prog, sid) {
  var c = currentCut(prog);
  if (!c && S.me.role === 'admin') return '<div class="alert info cutban"><b>No cut-off is open.</b> What you raise goes to the payroll cut-off of its dates.</div>';
  if (!c && (S.stById[sid || S.me.station_id] || {}).code === 'TEST') return '<div class="alert info cutban"><b>Test Station:</b> no cut-off is open, so your test concerns go to this week’s cut-off. Real stations wait for the Payroll team to open one.</div>';
  return c ? timerBox(prog, 'Open for ' + (PROGS[prog] || prog) + ' · time left to raise concerns') || '<div class="alert info cutban">Open cut-off: <b>' + e(plabel(c[0], c[1], true)) + '</b></div>'
    : '<div class="alert warn cutban"><b>No cut-off is open right now.</b> The Payroll team opens it — you can raise concerns once it is open.</div>';
}
async function adminRaisePick() {   // Payroll team: pick the group, then the station
  var prog = ALLPROGS.indexOf(S.q.prog) >= 0 ? S.q.prog : '';
  var h = '<p class="muted">Raise a concern for any station or Head-Office employee. It goes straight to <b>To be Validated</b>.</p><div class="pickgrid">' +
    ALLPROGS.map(function (pg) { return '<a class="pickc p-' + pg.toLowerCase() + (prog === pg ? ' on' : '') + '" href="#/raise?prog=' + pg + '"><b>' + e(pg === 'HO' ? 'Head-Office Employees' : PROGS[pg]) + '</b><span>' + e(progDesc(pg)) + '</span></a>'; }).join('') + '</div>';
  if (prog && prog !== 'HO') {
    var sts = S.stations.filter(function (x) { return x.active; });
    h += '<div class="filters"><input class="inp" type="search" placeholder="Search station…" data-filter="#stpick"><span class="muted small">' + sts.length + ' stations</span></div><div class="card flush"><div class="tw"><table class="t cards" id="stpick"><thead><tr><th>No.</th><th>Station</th><th>Group</th><th></th></tr></thead><tbody>' +
      sts.map(function (x) { return '<tr><td data-l="No.">' + e(x.no) + '</td><td><b>' + e(x.name) + '</b></td><td data-l="Group"><span class="grp g-' + x.grp.toLowerCase() + '">' + e(x.grp) + '</span></td><td><a class="btn sm red" href="#/raise?prog=' + prog + '&st=' + x.id + '">Choose →</a></td></tr>'; }).join('') + '</tbody></table></div></div>';
  }
  await page('Raise a Concern', 'Payroll team · ' + (prog ? (prog === 'HO' ? 'Head-Office Employees' : PROGS[prog]) : 'choose the group'), h);
}
PAGES.raise = async function () {
  var ADM = S.me.role === 'admin';
  var id = +S.q.id || 0, edit = null;
  if (id) {
    edit = must(await sb.from('concerns').select('*').eq('id', id).maybeSingle());
    if (!edit) { flash('Concern not found.', 'bad'); return go(ADM ? 'validate' : 'mine'); }
    if (!canEdit(edit)) { flash(ERR.NOT_EDITABLE, 'bad'); return go('view', { id: id }); }
    if (edit.prog !== S.prog && S.me.role === 'station') { S.prog = edit.prog; try { sessionStorage.setItem('pc_prog', S.prog); } catch (x) {} }
  }
  if (ADM && !edit && (ALLPROGS.indexOf(S.q.prog) < 0 || (S.q.prog !== 'HO' && !S.stById[+S.q.st]))) return adminRaisePick();
  var prog = edit ? edit.prog : ADM ? S.q.prog : S.prog, isSC = prog !== 'HO', STID = edit ? edit.station_id : ADM ? +S.q.st : S.me.station_id, st = S.stById[STID] || {};
  var BACK = ADM ? '#/raise?prog=' + prog + (isSC ? '&st=' + STID : '') : '#/raise', EMPQ = ADM ? 'prog=' + prog + '&st=' + STID + '&' : '';
  var TYPED = isSC && prog === 'SSCC' && S.me.role === 'station';   // v8: SSCC stations type the name (no list)
  // ----- step 0: every employee, each with a "Raise a Concern" button
  if (isSC && !TYPED && !edit && !S.q.emp) {
    var emps = await stationEmployees(prog, STID);
    var open = await fetchAll(function () { return sb.from('concerns').select('emp_id').eq('station_id', STID).eq('prog', prog).not('status', 'in', '(Endorsed,Rejected)'); }), by = {}; open.forEach(function (c) { by[c.emp_id] = (by[c.emp_id] || 0) + 1; });
    var h0 = cutBanner(prog, STID) + (ADM ? '<p class="row"><a class="btn sm ghost" href="#/raise?prog=' + prog + '">← Other station</a></p>' : '') + '<p class="muted">All ' + e(PROGS[prog]) + ' employees of <b>' + e(st.name || '') + '</b>. Tap <b>Raise a Concern</b> beside the employee.</p>' +
      '<div class="filters"><input class="inp" type="search" placeholder="Search name, ID or position…" data-filter="#elist"><span class="muted small">' + emps.length + ' employee(s)</span></div>' +
      (emps.length ? '<div class="card flush"><div class="tw"><table class="t elist cards" id="elist"><thead><tr><th>#</th><th>Employee</th><th>Employee ID</th><th>Position</th><th class="c">Open concerns</th><th></th></tr></thead><tbody>' +
        emps.map(function (x, i) { return '<tr><td data-l="#">' + (i + 1) + '</td><td><b>' + e(x.name) + '</b></td><td class="mono" data-l="ID">' + e(x.id) + '</td><td data-l="Position">' + e(x.pos) + '</td><td class="c" data-l="Open concerns">' + (by[x.id] ? (ADM ? by[x.id] : '<a href="#/mine?q=' + encodeURIComponent(x.id) + '">' + by[x.id] + '</a>') : '—') + '</td><td class="nowrap"><a class="btn sm red" href="#/raise?' + EMPQ + 'emp=' + encodeURIComponent(x.id) + '">+ Raise a Concern</a></td></tr>'; }).join('') + '</tbody></table></div></div>'
        : '<div class="empty">No ' + e(PROGS[prog]) + ' employee is listed for ' + (ADM ? 'this' : 'your') + ' station.' + (ADM ? '' : ' Ask the Payroll team to update the Active List.') + '</div>');
    await page('Raise a Concern', (st.name || '') + ' · ' + PROGS[prog], h0);
    return;
  }
  var types = typesFor(prog);
  var EMP = null;
  if (TYPED) EMP = edit ? { id: edit.emp_id, name: edit.typed_name || edit.emp_name, pos: edit.position } : { id: S.q.eid || '', name: S.q.name || '', pos: '' };
  else if (isSC) {
    var list = await stationEmployees(prog, STID), want = edit ? edit.emp_id : S.q.emp;
    EMP = list.filter(function (x) { return x.id === want; })[0] || (edit ? { id: edit.emp_id, name: edit.emp_name, pos: edit.position } : null);
    if (!EMP) { flash('That employee is not in the station’s list.', 'bad'); location.hash = BACK; return; }
  }
  function parseDesc(desc) {   // "Tag — specify" → { t, sp }
    desc = String(desc || '').replace(INC_RE, ''); var hit = types.filter(function (t) { return desc === t || desc.indexOf(t + ' — ') === 0; }).sort(function (a, b) { return b.length - a.length; })[0];
    if (isOth(prog, desc)) return { t: '', sp: '', old: desc };   // v10.5
    if (hit) return { t: hit, sp: desc.slice(hit.length + 3) };
    if (desc) { types = types.concat([desc]); return { t: desc, sp: '' }; }
    return { t: '', sp: '' };
  }
  var ITEMS = edit ? itemsOf(edit).map(function (x) { var pd = parseDesc(x.desc || edit.type); return { d: x.d, t: pd.t, sp: pd.sp, old: pd.old || '', inc: x.inc || 0 }; }) : String(S.q.dates || '').split(',').filter(Boolean).map(function (d) { return { d: d, t: '', sp: '', inc: +S.q.inc || 0 }; });
  if (!ITEMS.length) ITEMS.push({ d: '', t: '', sp: '' });
  var depts = [];
  if (!isSC) { var dd = must(await sb.from('concerns').select('department').eq('seg', 'HO').neq('department', '').limit(1000)) || []; depts = Array.from(new Set(dd.map(function (x) { return x.department; }))).sort(); }
  var h = (edit && edit.status === 'Returned' ? '<div class="alert warn"><b>Returned by the Payroll team:</b> ' + e(edit.admin_note || '') + '</div>' : '') +
    (edit ? '<div class="alert info">You are editing <b>' + ref(edit.id) + '</b>. What you change is saved in its history (before → after).</div>' : cutBanner(prog, STID)) +
    (S.q.inc && !edit ? '<div class="alert warn"><b>Add-back incomplete:</b> you are raising the dates of ' + ref(+S.q.inc) + ' again because its add-back was not complete. Pick the description that fits, e.g. “With Adjustment but Incomplete”.</div>' : '') +
    '<div id="rerr"></div><form class="raise" id="raise"><div class="card">';
  if (TYPED) h += '<div class="step-h"><span>1</span><div><h3>Employee</h3><p class="muted small">Type the employee’s complete name. The Payroll team’s list finds the employee’s details.</p></div></div><div class="fgrid"><label class="span2">Employee full name<input class="inp" name="emp_name" value="' + e(EMP.name) + '" placeholder="Last name, First name Middle name" autocomplete="off" autocapitalize="words" required></label>' +
    '<label>Employee No. <span class="hint muted">· if you know it</span><input class="inp" name="emp_id" value="' + e(EMP.id) + '" inputmode="numeric" autocomplete="off" placeholder="e.g. 2026001234"></label><label>Station<input class="inp" value="' + e(st.name || '') + '" disabled></label></div><div id="emcheck" class="emcheck"></div>';
  else if (isSC) h += '<div class="empcard"><div class="av">' + e((EMP.name || '?')[0].toUpperCase()) + '</div><div><h2>' + e(EMP.name) + '</h2><p class="muted">' + e([EMP.id, EMP.pos, st.name].filter(Boolean).join(' · ')) + '</p></div>' + (edit ? '' : '<a class="btn sm ghost" href="' + BACK + '">Change employee</a>') + '</div>';
  else h += '<div class="step-h"><span>1</span><div><h3>Department and employee</h3></div></div><div class="fgrid"><label class="span2">Department<input class="inp" name="department" list="depts" value="' + e(edit ? edit.department : S.q.dept || '') + '" placeholder="e.g. Accounting, HR, Operations" required></label><datalist id="depts">' + depts.map(function (d) { return '<option value="' + e(d) + '">'; }).join('') + '</datalist>' +
    '<label class="span2">Employee full name<input class="inp" name="emp_name" value="' + e(edit ? edit.emp_name : S.q.name || '') + '" placeholder="Last name, First name Middle name" required></label>' +
    '<label>Employee ID<input class="inp" name="emp_id" value="' + e(edit ? edit.emp_id : S.q.eid || '') + '" inputmode="numeric" placeholder="e.g. 2026001234"></label><label>Position<input class="inp" name="position" value="' + e(edit ? edit.position : S.q.pos || '') + '" placeholder="e.g. Accounting Staff"></label></div>';
  h += '</div><div class="card"><div class="step-h"><span>' + (isSC && !TYPED ? 1 : 2) + '</span><div><h3>Date and Description of Concern</h3><p class="muted small">Pick the date and its description (tagging). Tap <b>+ Add date</b> for more dates. Dates in different payroll cut-offs are saved as separate concerns — automatically.</p></div><button type="button" class="btn sm ghost tgbtn" id="tgguide">📘 Which tag is right?</button></div>' +
    '<div class="drows" id="drows"></div><div class="row"><button type="button" class="btn" id="addrow">+ Add date</button></div><div class="split" id="cutinfo"></div></div>' +
    (prog === 'CAP' ? '<div class="card attsum hidden" id="attpanel"></div>' : '') +
    '<div class="actbar"><a class="btn ghost" href="' + (edit ? '#/view?id=' + edit.id : isSC ? BACK : ADM ? '#/raise' : '#/mine') + '">Cancel</a><button class="btn red big" type="submit">' + (edit ? (edit.status === 'Returned' ? 'Save & submit again →' : 'Save changes') : 'Submit concern →') + '</button></div></form>';
  var pg = await page(edit ? 'Edit ' + ref(edit.id) : 'Raise a Concern', (ADM ? 'Payroll team · ' : '') + (isSC ? (st.name || '') + ' · ' + PROGS[prog] : 'Head-Office Employees'), h);
  var form = $('#raise', pg), panel = $('#attpanel', pg), box = $('#drows', pg), ATT = null, browse = '', HAVE = {}, warned = {}, haveN = 0;

  // ----- concerns already raised for this employee (to stop repeats)
  var MATCH = { state: '' };
  async function checkName() {   // v9: SSCC personnel must be on the station's SSCC Active List
    var box = $('#emcheck', pg); if (!TYPED || !box) return;
    var nm = form.emp_name.value.trim(), id = form.emp_id.value.trim();
    if (nm.length < 3 && !id) { MATCH = { state: '' }; box.innerHTML = ''; return; }
    if (!id && nm.split(/\s+/).length < 2) { MATCH = { state: 'short' }; box.innerHTML = '<div class="emc warn"><span>✎</span><div><b>Type the full name</b><small>First name and last name (e.g. Maria Lopez Reyes).</small></div></div>'; return; }
    var L = []; try { L = must(await sb.rpc('emp_match', { p_station: STID, p_id: id, p_name: nm })) || []; } catch (x) { return; }
    var full = L.filter(function (x) { return x.full_match; });
    if (full.length === 1) { MATCH = { state: 'ok', m: full[0] }; var m = full[0]; box.innerHTML = '<div class="emc ok"><span>✓</span><div><b>On the Active List: ' + e(m.m_name) + '</b><small>' + e([m.m_id, m.m_pos, m.m_hired ? 'Hired ' + mdy(m.m_hired) : ''].filter(Boolean).join(' · ')) + '</small></div></div>'; }
    else if (full.length > 1) { MATCH = { state: 'multi' }; box.innerHTML = '<div class="emc warn"><span>!</span><div><b>' + full.length + ' employees have this name</b><small>Type the Employee No. so we know who it is: ' + e(full.map(function (x) { return x.m_name + ' (' + x.m_id + ')'; }).join(', ')) + '</small></div></div>'; }
    else { MATCH = { state: 'none' }; box.innerHTML = '<div class="emc bad"><span>✕</span><div><b>Not on your station’s SSCC Active List</b><small>This concern can’t be raised. Check the spelling or type the Employee No.' + (L.length ? ' Did you mean: ' + e(L.slice(0, 3).map(function (x) { return x.m_name; }).join(', ')) + '.' : '') + ' If the employee is really not listed, message Payroll Support.</small></div></div>'; }
  }
  async function loadHave() {
    var id = isSC && !TYPED ? EMP.id : form.emp_id.value.trim(), nm = isSC && !TYPED ? EMP.name : form.emp_name.value.trim(), H2 = {}, my = ++haveN;
    if (!id && nm.length < 5) { HAVE = {}; drawRows(); return; }
    if (TYPED) { await checkName(); if (MATCH.state === 'ok') { id = MATCH.m.m_id; nm = MATCH.m.m_name; } }
    var q0 = sb.from('concerns').select('id,dates,items,type,final_items,status,outcome,amount').eq('prog', prog).neq('status', 'Rejected');
    q0 = id ? q0.eq('emp_id', id) : q0.ilike('emp_name', nm);
    var got = must(await q0) || []; if (my !== haveN) return;   // a newer check is running
    got.forEach(function (c) { if (edit && c.id === edit.id) return; effItems(c).forEach(function (x) { if (H2[x.d] && (!H2[x.d].outcome || (c.outcome && H2[x.d].outcome !== 'With Add-back'))) return; H2[x.d] = { id: c.id, desc: x.desc, st: stText(c), outcome: c.outcome, amount: c.amount }; }); });
    HAVE = H2; drawRows();
    for (var w = 0; w < ITEMS.length; w++) if (ITEMS[w].d && HAVE[ITEMS[w].d] && !warned[ITEMS[w].d]) { await warnDate(ITEMS[w].d); }
  }
  // ----- Date + Description of Concern (tagging) rows
  function sync() { $$('.drow', box).forEach(function (r, i) { var o = ITEMS[i] || {}, d = $('input[type=date]', r).value; ITEMS[i] = { d: d, t: $('select', r).value, sp: $('.dr-sp input', r) ? $('.dr-sp input', r).value : o.sp || '', old: o.old || '', inc: o.d === d ? o.inc || 0 : 0 }; }); }
  function dates() { return ITEMS.map(function (x) { return x.d; }).filter(Boolean).sort(); }
  function issue(x, i) {
    if (!x.d) return null; if (x.d > today()) return ['bad', md(x.d) + ' has not happened yet.'];
    var hv = HAVE[x.d];
    if (hv && x.inc && hv.outcome && hv.outcome !== 'With Add-back') return ['inc', 'Re-raised · ' + ref(hv.id) + ' has the HR result “' + hv.outcome + '”.', hv.id];   // v10.6
    if (hv && x.inc && hv.outcome === 'With Add-back' && x.inc !== hv.id) return ['inc', 'Re-raised again · ' + ref(hv.id) + ' also has an add-back.', hv.id];
    if (hv && hv.outcome === 'With Add-back') return x.inc === hv.id ? ['inc', 'Add-back incomplete · raising again. ' + ref(hv.id) + ' got an add-back' + (hv.amount !== null && hv.amount !== undefined ? ' of ' + peso(hv.amount) : '') + '.', hv.id] : ['ab', 'Already has an add-back in ' + ref(hv.id) + (hv.amount !== null && hv.amount !== undefined ? ' (' + peso(hv.amount) + ')' : '') + '. Is the add-back incomplete?', hv.id];
    if (hv) return ['dup', 'Already raised in ' + ref(hv.id) + ' · ' + (hv.desc || '') + ' · ' + hv.st, hv.id];
    for (var j = 0; j < i; j++) if (ITEMS[j].d === x.d) return ['dup', md(x.d) + ' is already on line ' + (j + 1) + '. One description per date.'];
    return null;
  }
  function drawRows(focus) {
    box.innerHTML = ITEMS.map(function (x, i) {
      var dd = x.d ? D(x.d) : null, oth = OTHERS.test(x.t) && !/delivery/i.test(x.t), is = issue(x, i), pp = x.d ? payPeriod(prog, x.d) : null;
      return '<div class="drow v3' + (is ? ' has-' + is[0] : '') + '"><div class="dr-n">' + (i + 1) + '</div><label class="dr-d">Date<input class="inp" type="date" min="2020-01-01" max="' + today() + '" value="' + e(x.d) + '" required><small>' + (dd ? DAYL[dd.getDay()] + (pp ? ' · <span class="paychip">Payroll ' + e(plabel(pp[0], pp[1])) + '</span>' : '') : '&nbsp;') + '</small></label>' +
        '<label class="dr-t">Description of Concern<select class="inp" required><option value="">Pick the description…</option>' + types.map(function (t, k) { return '<option value="' + e(t) + '"' + (x.t === t ? ' selected' : '') + '>' + (k + 1) + '. ' + e(t) + '</option>'; }).join('') + '</select>' +
        (oth ? '<span class="dr-sp"><input class="inp" value="' + e(x.sp) + '" placeholder="Specify the concern" maxlength="200"></span>' : '') + (x.old && !x.t ? '<small class="bad">Before: “' + e(x.old) + '”. “Others” is no longer used — pick the real description.</small>' : '') + '</label>' +
        '<button type="button" class="dr-x" data-rm="' + i + '" title="Remove this date" aria-label="Remove this date"' + (ITEMS.length < 2 ? ' disabled' : '') + '>×</button>' +
        (is ? '<div class="dr-warn' + (is[0] === 'inc' ? ' inc' : is[0] === 'ab' ? ' ab' : '') + '">' + (is[0] === 'dup' || is[0] === 'ab' ? '⚠ ' : is[0] === 'inc' ? '↻ ' : '') + e(is[1]) + (is[2] ? ' <a href="#/view?id=' + is[2] + '" target="_blank">Open it →</a>' : '') +
          (is[0] === 'ab' ? '<span class="dr-ch"><button type="button" class="btn sm amber" data-inc="' + i + '">Yes, incomplete — raise again</button><button type="button" class="btn sm ghost" data-rm="' + i + '">Remove this date</button></span>' : is[0] === 'inc' ? ' <button type="button" class="lnk" data-uninc="' + i + '">Undo</button>' : '') + '</div>' : '') + '</div>';
    }).join('');
    if (focus !== undefined) { var t = $$('.drow', box)[focus]; if (t) $('input', t).focus(); }
    info(); drawAtt();
  }
  function groupsOf(items) { var g = {}; items.forEach(function (x) { if (!x.d) return; var pp = payPeriod(prog, x.d); (g[pp[0]] = g[pp[0]] || { s: pp[0], e: pp[1], it: [] }).it.push(x); }); return g; }
  function info() {
    var el = $('#cutinfo', pg), g = groupsOf(ITEMS), ks = Object.keys(g).sort().reverse(), c = currentCut(prog);
    var top = edit ? 'Raised in cut-off <b>' + e(cperiod(edit, true)) + '</b>' : (c ? 'Goes to the open cut-off <b>' + e(plabel(c[0], c[1], true)) + '</b>' : '<b class="bad">No cut-off is open</b>');
    if (!ks.length) { el.innerHTML = '<span class="muted small">' + top + '</span>'; return; }
    el.innerHTML = '<div class="sp-h"><span class="muted small">' + top + '</span><b>' + (ks.length > 1 ? '✂ ' + ks.length + ' payroll cut-offs → saved as ' + ks.length + ' separate concerns' : '1 payroll cut-off → 1 concern') + '</b></div><div class="sp-list">' +
      ks.map(function (k, n) { var G = g[k]; return '<div class="sp-c"><i>' + (n + 1) + '</i><div><b>Payroll cut-off ' + e(plabel(G.s, G.e, true)) + '</b><span>' + G.it.map(function (x) { return e(dshort(x.d)) + (x.t ? ' – ' + e(x.t) : ''); }).join(' · ') + '</span></div></div>'; }).join('') + '</div>';
  }
  box.addEventListener('input', function () { sync(); info(); });
  var yrPend = false;   // v9.1: while the year is still being typed (0002 → 0020 → 0202 → 2026) the row is not redrawn, so typing is not cut off
  box.addEventListener('change', function (ev) {
    if (ev.target.type === 'date' && /^0/.test(ev.target.value)) { yrPend = true; sync(); info(); return; }
    sync(); if (ev.target.type === 'date' || ev.target.tagName === 'SELECT') drawRows();
    if (ev.target.type === 'date') { yrPend = false; var d = ev.target.value; warnDate(d); }
  });
  box.addEventListener('focusout', function (ev) {
    var t = ev.target; if (t.type !== 'date' || !yrPend) return; yrPend = false;
    t.value = fixYear(t.value); sync(); setTimeout(function () { drawRows(); if (!/^0/.test(t.value) && t.value) warnDate(t.value); }, 0);
  });
  async function warnDate(d) {   // tell the station right away; an add-back gets a choice
    var hv = HAVE[d]; if (!hv || warned[d]) return; warned[d] = 1;
    if (hv.outcome && ITEMS.some(function (z) { return z.d === d && z.inc; })) return;
    if (hv.outcome === 'With Add-back') { var it = ITEMS.filter(function (z) { return z.d === d; })[0]; if (!it || it.inc === hv.id) return; var yes = await abAsk(d, hv); sync(); if (yes) { ITEMS.forEach(function (z) { if (z.d === d) z.inc = hv.id; }); toast('↻ ' + e(md(d)) + ' will be raised again: add-back incomplete.'); } else if (yes === false) { ITEMS = ITEMS.filter(function (z) { return z.d !== d; }); if (!ITEMS.length) ITEMS.push({ d: '', t: '', sp: '' }); } drawRows(); return; }
    toast('⚠ <b>Already raised:</b> ' + e(md(d)) + ' is in ' + ref(hv.id) + ' (' + e(hv.st) + '). Re-raise it instead of raising it again.', true);
  }
  box.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-rm],[data-inc],[data-uninc]'); if (!b) return; sync();
    if (b.dataset.inc !== undefined) { var x = ITEMS[+b.dataset.inc], hv = x && HAVE[x.d]; if (hv) x.inc = hv.id; return drawRows(); }
    if (b.dataset.uninc !== undefined) { ITEMS[+b.dataset.uninc].inc = 0; return drawRows(); }
    ITEMS.splice(+b.dataset.rm, 1); if (!ITEMS.length) ITEMS.push({ d: '', t: '', sp: '' }); drawRows();
  });
  $('#addrow', pg).onclick = function () { sync(); var last = ITEMS[ITEMS.length - 1] || {}; ITEMS.push({ d: '', t: last.t || '', sp: '' }); drawRows(ITEMS.length - 1); };
  function addDate(d) { sync(); if (dates().indexOf(d) >= 0) { toast(md(d) + ' is already in the list.'); return; } var empty = ITEMS.filter(function (x) { return !x.d; })[0], last = ITEMS[ITEMS.length - 1] || {}; if (empty) empty.d = d; else ITEMS.push({ d: d, t: last.t || '', sp: '' }); drawRows(ITEMS.findIndex(function (x) { return x.d === d; })); warnDate(d); }
  if (!isSC || TYPED) ['emp_id', 'emp_name'].forEach(function (n) { form[n].addEventListener('change', loadHave); });
  var tgb = $('#tgguide', pg); if (tgb) tgb.onclick = function () { tagGuideModal(prog); };
  if (TYPED) { var ckT; ['emp_id', 'emp_name'].forEach(function (n) { form[n].addEventListener('input', function () { clearTimeout(ckT); ckT = setTimeout(checkName, 450); }); }); }

  // ----- HR attendance summary (all weeks that have a date of the concern)
  var INFO = ['company', 'employee', 'biometrics id', 'employee name', 'location', 'position title', 'date hired'], SUMK = ['work', 'late', 'ot', 'nd', 'ut', 'present', 'absent', 'halfday'];
  var SUML = { work: 'Work hrs', late: 'Late hrs', ot: 'OT hrs', nd: 'Night diff hrs', ut: 'Undertime hrs', present: 'Present', absent: 'Absent', halfday: 'Halfday' };
  var FB = { 'target date': 'd', 'work shift': 'shift', 'card in': 'card_in', 'card out': 'card_out', work: 'work', late: 'late', 'total ot': 'ot', nightdiff: 'nd', undertime: 'ut', present: 'present', absent: 'absent', halfday: 'halfday', 'date paid': 'paid', tags: 'tags' };
  async function loadAtt(emp) {
    panel.classList.remove('hidden'); panel.innerHTML = '<p class="muted pad">Loading the HR attendance summary…</p>';
    var rows = emp ? (must(await sb.from('attendance').select('*').eq('emp_id', emp).order('d').limit(600)) || []) : [];
    if (!rows.length && EMP && EMP.name) rows = must(await sb.from('attendance').select('*').ilike('name', EMP.name).order('d').limit(600)) || [];   // HR file with another employee no.
    var wk = {}; rows.forEach(function (r) { (wk[r.week] = wk[r.week] || []).push(r); });
    var ws = Object.keys(wk).sort().reverse(), meta = ws.length ? (must(await sb.from('att_weeks').select('week,week_end,head,file_name').in('week', ws)) || []) : [];
    var raised = {}; (must(await sb.from('concerns').select('id,dates,status').eq('emp_id', emp).eq('prog', 'CAP').neq('status', 'Rejected')) || []).forEach(function (c) { if (edit && c.id === edit.id) return; String(c.dates).split(',').forEach(function (d) { raised[d] = c; }); });
    ATT = { weeks: ws.map(function (w) { var m = meta.filter(function (x) { return x.week === w; })[0] || {}; return { week: w, end: m.week_end || addDays(w, 6), head: m.head || [], file: m.file_name || '', rows: wk[w] }; }), raised: raised, name: EMP ? EMP.name : '' };
    browse = ''; drawAtt();
  }
  function weekTable(W, ds) {
    var head = W.head.length ? W.head : ['Target Date', 'Work Shift', 'Card In', 'Card Out', 'Work', 'Late', 'Total OT', 'Nightdiff', 'Undertime', 'Present', 'Absent', 'Halfday', 'Date Paid', 'Tags'];
    var useRaw = W.head.length && W.rows[0].raw && W.rows[0].raw.length, low = head.map(function (x) { return String(x).toLowerCase(); }), dayIdx = [];
    low.forEach(function (x, n) { if (INFO.indexOf(x) < 0) dayIdx.push(n); });
    var tdi = low.indexOf('target date'); if (tdi >= 0 && dayIdx.indexOf(tdi) > 0) { dayIdx.splice(dayIdx.indexOf(tdi), 1); dayIdx.unshift(tdi); }
    function cell(r, n) { return useRaw ? r.raw[n] : r[FB[low[n]]]; }
    var tot = {}; SUMK.forEach(function (k) { tot[k] = 0; }); W.rows.forEach(function (r) { SUMK.forEach(function (k) { tot[k] += +r[k] || 0; }); });
    var inC = W.rows.filter(function (r) { return ds.indexOf(r.d) >= 0; }).length;
    return '<div class="as-week"><div class="as-wh"><b>Week ' + e(plabel(W.week, W.end, true)) + '</b>' + (inC ? '<span class="pill hot">' + inC + ' date(s) in this concern</span>' : '') + (W.file ? '<small class="muted">' + e(W.file) + '</small>' : '') + '</div>' +
      '<div class="tw as-tw"><table class="t as-t"><thead><tr><th></th>' + dayIdx.map(function (n) { return '<th>' + e(head[n]) + '</th>'; }).join('') + '<th>Check</th></tr></thead><tbody>' +
      W.rows.map(function (r) {
        var on = ds.indexOf(r.d) >= 0, rz = ATT.raised[r.d], fut = r.d > today(), f = attFlags(r), rest = /rest day/i.test(r.shift);
        return '<tr data-d="' + r.d + '" class="' + (on ? 'on ' : '') + (f.length ? 'check ' : '') + (rest ? 'rest ' : '') + (fut ? 'no' : 'can') + '"><td class="c">' + (on ? '<span class="tick">✓</span>' : (fut ? '' : '<span class="add">+</span>')) + '</td>' +
          dayIdx.map(function (n) { return '<td' + (low[n] === 'tags' ? ' class="tg"' : '') + '>' + e(cell(r, n)) + '</td>'; }).join('') + '<td class="flags">' + f.map(function (z) { return '<span class="fl ' + z[0] + '">' + e(z[1]) + '</span>'; }).join('') +
          (rz ? '<span class="fl f-raised">' + ref(rz.id) + ' · ' + e(rz.status) + '</span>' : '') + (!f.length && !rz ? '<span class="fl f-ok">' + (rest ? 'Rest day' : 'OK') + '</span>' : '') + '</td></tr>';
      }).join('') + '</tbody></table></div><div class="as-tot">' + SUMK.map(function (k) { var v = Math.round(tot[k] * 100) / 100; return '<div class="' + (k === 'absent' && v ? 'bad' : (k === 'late' || k === 'ut') && v ? 'warn' : '') + '"><b>' + v + '</b><span>' + SUML[k] + '</span></div>'; }).join('') + '</div></div>';
  }
  function drawAtt() {
    if (!ATT || !panel) return;
    var ds = dates(), x = '<div class="as-h"><div><div class="kick">HR ATTENDANCE PROCESSED · PAYROLL CUT-OFF OF THE CONCERN</div><h3>' + e(ATT.name) + '</h3><p class="muted small">' + (ds.length ? 'Only the payroll cut-off of the dates you picked. The dates of this concern are <span class="hl-key">highlighted blue</span>. Tap a day to add or remove it.' : 'Pick a date first — the HR attendance of that payroll cut-off shows here. Below is the latest week HR uploaded.') + '</p></div>';
    if (!ATT.weeks.length) { panel.innerHTML = x + '</div><p class="muted small pad">No HR Attendance Processed has been uploaded for this employee yet. You can still raise the concern.</p>'; return; }
    var pays = ds.map(function (d) { return payPeriod('CAP', d); });   // payroll cut-off(s) of the concern's dates
    var show = ATT.weeks.filter(function (W) { return pays.some(function (p) { return W.week <= p[1] && W.end >= p[0]; }); }).sort(function (a, b) { return b.week.localeCompare(a.week); });
    if (!ds.length) show = ATT.weeks.slice().sort(function (a, b) { return b.week.localeCompare(a.week); }).slice(0, 1);
    if (show.length > 1) x += '<div class="as-jump">' + show.map(function (W) { var n = ds.filter(function (d) { return d >= W.week && d <= W.end; }).length; return '<a href="#wk-' + W.week + '" data-jump="' + W.week + '" class="' + (n ? 'has' : '') + '">' + e(plabel(W.week, W.end)) + (n ? ' <b>' + n + '</b>' : '') + '</a>'; }).join('') + '</div>';
    x += '</div>';
    var miss = ds.filter(function (d) { return !ATT.weeks.some(function (W) { return d >= W.week && d <= W.end; }); });
    if (miss.length) x += '<div class="alert warn small">No HR attendance uploaded yet for the payroll cut-off of: ' + e(miss.map(md).join(', ')) + '. You can still raise the concern.</div>';
    panel.innerHTML = x + show.map(function (W) { return '<div id="wk-' + W.week + '">' + weekTable(W, ds) + '</div>'; }).join('');
    $$('[data-jump]', panel).forEach(function (a) { a.onclick = function (ev) { ev.preventDefault(); var t = document.getElementById('wk-' + a.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
  }
  if (panel) panel.addEventListener('click', function (ev) { var tr = ev.target.closest('tr.can'); if (!tr) return; var d = tr.dataset.d; sync(); if (dates().indexOf(d) >= 0) { ITEMS = ITEMS.filter(function (z) { return z.d !== d; }); if (!ITEMS.length) ITEMS.push({ d: '', t: '', sp: '' }); drawRows(); } else addDate(d); });
  if (panel && EMP) loadAtt(EMP.id);
  drawRows(); loadHave();

  // ----- save: one concern per payroll cut-off (each date keeps its own description)
  form.onsubmit = async function (ev) {
    ev.preventDefault(); sync();
    ITEMS.forEach(function (x) { x.d = fixYear(x.d); });   // v9.1: year typed as 26 → 2026
    var f = form, errs = [], items = ITEMS.filter(function (x) { return x.d || x.t; });
    if (!isSC) { if (!f.department.value.trim()) errs.push('Type the department.'); }
    if (!isSC || TYPED) { if (f.emp_name.value.trim().length < 3) errs.push('Type the employee’s full name.'); else if (TYPED && f.emp_name.value.trim().split(/\s+/).length < 2 && !f.emp_id.value.trim()) errs.push('Type the complete name (first and last name).'); }
    if (!isSC || TYPED) await loadHave();
    if (TYPED && MATCH.state === 'none') errs.push('This name is not on your station’s SSCC Active List, so the concern can’t be raised.');
    if (TYPED && MATCH.state === 'multi') errs.push('More than one employee has this name — type the Employee No.');
    if (!items.length) errs.push('Add at least one date.');
    items.forEach(function (x, i) { if (!x.d) errs.push('Line ' + (i + 1) + ': pick the date.'); if (!x.t) errs.push('Line ' + (i + 1) + ': pick the description of concern.'); else if (OTHERS.test(x.t) && !/delivery/i.test(x.t) && x.sp.trim().length < 3) errs.push('Line ' + (i + 1) + ': specify the concern for “' + x.t + '”.'); var is = issue(x, i); if (is && is[0] !== 'inc') errs.push('Line ' + (i + 1) + ': ' + (is[0] === 'ab' ? is[1] + ' Tap “Yes, incomplete — raise again” or remove the date.' : is[1])); });
    if (!edit && !ADM && !currentCut(prog) && !(isSC && st.code === 'TEST')) errs.push(ERR.NO_OPEN_CUTOFF);
    if (errs.length) { $('#rerr', pg).innerHTML = '<div class="alert bad"><b>Please fix:</b><ul>' + errs.map(function (x) { return '<li>' + e(x) + '</li>'; }).join('') + '</ul></div>'; window.scrollTo(0, 0); if (errs.some(function (x) { return /Already raised|already on line|add-back/.test(x); })) toast('⚠ Some dates are already raised. Remove them or re-raise the old concern.', true); return; }
    var base = { seg: isSC ? 'SC' : 'HO', prog: prog, station_id: isSC ? STID : null, department: isSC ? '' : f.department.value.trim(), emp_id: isSC && !TYPED ? EMP.id : f.emp_id.value.trim(),
      emp_name: isSC && !TYPED ? EMP.name : f.emp_name.value.trim().replace(/\s+/g, ' '), position: TYPED ? '' : isSC ? (EMP.pos || '') : f.position.value.trim() };
    if (TYPED) base.typed_name = base.emp_name;
    var MERGED = [], groups = groupsOf(items), keys = Object.keys(groups).sort(), company = isSC ? (st.company || '') : 'Head Office', ids = [];
    try {
      busy(true, 'Saving…');
      if (isSC && !TYPED) { var ec = must(await sb.from('employees').select('company').eq('emp_id', base.emp_id).maybeSingle()); if (ec && ec.company) company = ec.company; }
      var mainKey = edit ? (groups[edit.pay_s] ? edit.pay_s : keys[keys.length - 1]) : null;
      for (var g = keys.length - 1; g >= 0; g--) {
        var G = groups[keys[g]], its = G.it.map(function (x) { var o = { d: x.d, desc: x.t + (x.sp.trim() ? ' — ' + x.sp.trim() : '') + (x.inc ? incTag(x.inc) : '') }; if (x.inc) o.inc = x.inc; return o; }).sort(function (a, b) { return a.d.localeCompare(b.d); }), dl = its.map(function (x) { return x.d; });
        var tg = Array.from(new Set(G.it.map(function (x) { return x.t; })));
        var row = Object.assign({}, base, { type: tg.join('; '), items: its, dates: dl.join(','), concern_date: dl[0], details: its.map(function (x) { return md(x.d) + ': ' + x.desc; }).join('\n'), company: company, status: 'Submitted' });
        if (edit && keys[g] === mainKey) { must(await sb.from('concerns').update(row).eq('id', edit.id)); ids.unshift(edit.id); if (edit.status !== 'Submitted') await logAct(edit.id, edit.status === 'Returned' ? 'Fixed and submitted again' : 'Submitted'); }
        else { var nid = must(await sb.from('concerns').insert(row).select('id').single()).id; ids.push(nid); var incs = Array.from(new Set(G.it.filter(function (x) { return x.inc; }).map(function (x) { return ref(x.inc); })));
          await logAct(nid, 'Raised and submitted', [edit ? 'Split from ' + ref(edit.id) + ' (another payroll cut-off)' : (keys.length > 1 ? 'Payroll cut-off ' + plabel(G.s, G.e, true) : ''), incs.length ? 'Add-back incomplete — raised again from ' + incs.join(', ') : ''].filter(Boolean).join(' · ') || null); }
      }
      // v9.4: one concern per employee per payroll cut-off — dates for an employee who already has an open concern in the same payroll cut-off are added to it
      for (var m = 0; m < ids.length; m++) { var kid = must(await sb.rpc('merge_open', { p_id: ids[m] })); if (kid && kid !== ids[m]) { MERGED.push(kid); ids[m] = kid; } }
      ids = ids.filter(function (x, i) { return ids.indexOf(x) === i; });
    } catch (er) { busy(false); $('#rerr', pg).innerHTML = '<div class="alert bad">' + e(errText(er)) + (ids.length ? '<br>Saved so far: ' + ids.map(ref).join(', ') : '') + '</div>'; window.scrollTo(0, 0); return; }
    busy(false);
    if (MERGED.length) flash('➕ The dates were added to <b>' + Array.from(new Set(MERGED)).map(ref).join(', ') + '</b> — same employee and same payroll cut-off, so they stay in one concern.', 'info');
    flash(edit ? '✓ ' + ref(edit.id) + ' saved. Your changes are in its history.' + (ids.length > 1 ? ' New (other payroll cut-off): ' + ids.slice(1).map(ref).join(', ') + '.' : '') : '✓ Submitted to the Payroll team: <b>' + ids.map(ref).join(', ') + '</b>' + (ids.length > 1 ? ' — one per payroll cut-off' : '') + '. <a href="' + BACK + '">Raise another →</a>');
    if (ADM && !edit && ids.length > 1) return go('validate', { q: base.emp_id || base.emp_name });
    go(edit || ids.length === 1 ? 'view' : 'mine', edit || ids.length === 1 ? { id: ids[0] } : null);
  };
};

/* ================= One concern ================= */
function diffBlock(ch) {   // the "blueprint" of an edit: what changed, before → after
  if (!ch) return '';
  return '<div class="diff">' + Object.keys(ch).map(function (k) {
    var a = String(ch[k].from || '—'), b = String(ch[k].to || '—');
    if (k === 'Dates and descriptions') {
      var A = a.split('\n'), B = b.split('\n');
      return '<div class="df"><b>' + e(k) + '</b><div class="df-2"><div class="df-o"><small>Before</small>' + A.map(function (l) { return '<p class="' + (B.indexOf(l) < 0 ? 'gone' : '') + '">' + e(l) + '</p>'; }).join('') + '</div><div class="df-n"><small>After</small>' + B.map(function (l) { return '<p class="' + (A.indexOf(l) < 0 ? 'new' : '') + '">' + e(l) + '</p>'; }).join('') + '</div></div></div>';
    }
    return '<div class="df"><b>' + e(k) + '</b><div class="df-1"><span class="gone">' + e(a) + '</span> → <span class="new">' + e(b) + '</span></div></div>';
  }).join('') + '</div>';
}
/* v10.7: History as a simple table, newest first: date · what happened · by */
var HT_TEAM = /^(Validated|Returned|Rejected|Dates rejected|Dates edited by|Tagging changed by|Submitted to HR|Submission to HR|Moved back|Notes for HR|Employee matched)/;
function histBy(c, l, team) {
  if (/^HR result/.test(l.action)) return ['HR', l.who ? 'Saved by ' + l.who : ''];
  if (l.who === 'K-Pay') return ['K-Pay', 'Automatic'];
  var me = l.user_id === S.me.id, own = l.user_id && (me ? S.me.role !== 'admin' : l.user_id === c.user_id && !team[l.user_id]);
  return [HT_TEAM.test(l.action) || !own ? 'Payroll' : c.seg === 'HO' ? 'User' : 'Station', userLabel(l.who)];
}
function histTone(a) { return /^HR result: (With Add-back|Complete)/.test(a) || /^Validated/.test(a) ? 'g' : /^(Re-raised|Rejected|Dates rejected)/.test(a) ? 'r' : /^(Returned|HR result|Submission to HR|Moved back)/.test(a) ? 'a' : /^Submitted to HR/.test(a) ? 'v' : /^(Raised|Submitted|Fixed|Edited|Created)/.test(a) ? 'b' : 'n'; }
// v10.8: every concern linked by a re-raise, earlier and later → one full history
async function histChain(c) {
  var F = 'id,status,outcome,amount,user_id,seg,created_at,items', all = {}, side = {}, next = [c]; all[c.id] = c; side[c.id] = 0;   // side: 1 = re-raised later, -1 = earlier
  for (var n = 0; n < 12 && next.length; n++) {
    var ids = next.map(function (x) { return x.id; }), want = [], add = function (i, from, d) { if (i && !all[i] && want.indexOf(i) < 0) { want.push(i); side[i] = side[from] || d; } };
    next.forEach(function (x) { itemsOf(x).forEach(function (i) { add(+i.inc, x.id, -1); }); });
    // the log keeps the link even when the re-raise was merged into another open concern
    var res = await Promise.all([sb.from('concern_log').select('concern_id,note').in('concern_id', ids).like('note', 'From PC-%')].concat(ids.map(function (i) { return sb.from('concern_log').select('concern_id').like('note', 'From ' + ref(i) + ' %'); }), ids.map(function (i) { return sb.from('concerns').select('id').contains('items', JSON.stringify([{ inc: i }])); })));
    res.forEach(function (r, k) { (must(r) || []).forEach(function (x) { if (!k) add(+((/^From PC-(\d+)/.exec(x.note) || [])[1]), x.concern_id, -1); else add(x.concern_id || x.id, ids[(k - 1) % ids.length], 1); }); });
    next = want.length ? must(await sb.from('concerns').select(F).in('id', want)) || [] : [];
    next.forEach(function (x) { all[x.id] = x; });
  }
  return Object.keys(all).map(function (k) { all[k].side = side[k]; return all[k]; }).sort(function (x, y) { return y.side - x.side || y.id - x.id; });
}
function histTable(c, log, chain) {
  var team = {}, total = 0, many = chain.length > 1; log.forEach(function (l) { if (l.user_id && l.who !== 'K-Pay' && (HT_TEAM.test(l.action) || /^HR result/.test(l.action))) team[l.user_id] = 1; });
  var body = chain.map(function (x) {
    var rows = log.filter(function (l) { if (l.concern_id !== x.id) return false; var m = /^Re-raised as PC-0*(\d+)/.exec(l.action); return !(m && chain.some(function (y) { return y.id === +m[1]; })); })   // the linked concern already shows this re-raise
      .sort(function (a, b) { return new Date(b.at) - new Date(a.at) || b.id - a.id; }), first = rows[rows.length - 1];
    if (!first || new Date(first.at) - new Date(x.created_at) > 120000) rows.push({ action: 'Created', at: x.created_at, user_id: x.user_id, who: '' });
    total += rows.length;
    return (many ? '<tr class="ht-g0' + (x.id === c.id ? ' on' : '') + '"><td colspan="3">' + (x.id === c.id ? '<b>' + ref(x.id) + '</b> This concern' : '<a href="#/view?id=' + x.id + '">' + ref(x.id) + '</a> ' + (x.side < 0 ? 'Earlier concern' : 'Re-raised later')) + ' · ' + (x.outcome ? e(x.outcome) + (x.outcome === 'With Add-back' && x.amount !== null ? ' ' + peso(x.amount) : '') : stText(x)) + '</td></tr>' : '') + rows.map(function (l, i) {
      var t = dtime(l.at).match(/^(.*?), (\d{4}) (.*)$/) || ['', '', '', ''], by = histBy(x, l, team), df = diffBlock(l.changes);
      return '<tr' + (i % 2 ? ' class="alt"' : '') + '><td><b>' + e(t[1]) + '</b><small>' + (+t[2] !== new Date().getFullYear() ? e(t[2]) + '<br>' : '') + e(t[3]) + '</small></td><td><b class="ht-' + histTone(l.action) + '">' + e(l.action) + '</b>' + (l.note ? '<p>' + e(l.note).replace(/\n/g, '<br>') + '</p>' : '') + (df ? '<details><summary>See what changed</summary>' + df + '</details>' : '') + '</td><td><b>' + e(by[0]) + '</b>' + (by[1] ? '<small>' + e(by[1]) + '</small>' : '') + '</td></tr>';
    }).join('');
  }).join('');
  return '<div class="card ht-c"><div class="ht-h"><h3>History</h3><span>' + total + ' update' + (total > 1 ? 's' : '') + (many ? ' · ' + chain.length + ' linked concerns' : '') + '</span></div><table class="ht"><thead><tr><th>Date</th><th>What happened</th><th>By</th></tr></thead><tbody>' + body + '</tbody></table></div>';
}
/* v10: the dates of a concern — rejected dates stay in the list, crossed out, with the Payroll team's reason and comment */
var REJ_REASONS = ['Already paid', 'Already added back', 'Already raised in another concern', 'Not in this payroll cut-off', 'No basis in the HR attendance', 'Others'];
function rejOf(c) { return Array.isArray(c.rej_items) ? c.rej_items : []; }
function canRejDates(c) { return ['Submitted', 'Returned', 'Validated'].indexOf(c.status) >= 0; }
function datesTable(c, it, admin, hits) {
  var hd = {}; (hits || []).forEach(function (h) { (hd[h.d] = hd[h.d] || []).push(h); });
  var live = c.status === 'Rejected' ? [] : effItems(c), rej = rejOf(c), pick = admin && canRejDates(c) && live.length;
  var rows = live.map(function (x) { return { x: x, r: null }; }).concat(rej.map(function (r) { return { x: r, r: r }; })).sort(function (a, b) { return a.x.d < b.x.d ? -1 : a.x.d > b.x.d ? 1 : 0; });
  if (c.status === 'Rejected' && !rej.length) rows = effItems(c).map(function (x) { return { x: x, r: null }; });
  var h = '<div class="tw"><table class="t ditems"><thead><tr>' + (pick ? '<th class="c"><span class="sr">Pick</span></th>' : '') + '<th>#</th><th>Date</th><th>Description of Concern</th></tr></thead><tbody>' + rows.map(function (o, i) {
    var x = o.x, d = D(x.d), orig = (it.filter(function (y) { return y.d === x.d; })[0] || {}).desc;
    if (o.r) return '<tr class="drej">' + (pick ? '<td></td>' : '') + '<td>' + (i + 1) + '</td><td class="nowrap"><b>' + DAY[d.getDay()] + ', ' + e(mdy(x.d)) + '</b><span class="badge b-rejected">Rejected</span></td><td><s>' + e(x.desc || '') + '</s>' +
      '<div class="rj-why"><b>' + e(o.r.reason || 'Rejected') + '</b>' + (o.r.note ? ' — ' + e(o.r.note) : '') + '<small>' + e([o.r.who, o.r.at ? dtime(o.r.at) : ''].filter(Boolean).join(' · ')) + '</small></div></td></tr>';
    var hh = hd[x.d] || [];
    return '<tr' + (hh.length ? ' class="dab"' : '') + '>' + (pick ? '<td class="c"><input type="checkbox" name="rjd" value="' + e(x.d) + '" aria-label="Pick ' + e(mdy(x.d)) + '"' + (hh.length ? ' data-ab="1"' : '') + '></td>' : '') + '<td>' + (i + 1) + '</td><td class="nowrap"><b>' + DAY[d.getDay()] + ', ' + e(mdy(x.d)) + '</b>' + (hh.length ? '<span class="badge abk">₱ Already added back</span>' : '') + '</td><td>' + e(x.desc || '') + (orig && orig !== x.desc ? '<small class="chg">Raised as “' + e(orig) + '” — corrected by the Payroll team</small>' : '') +
      hh.map(function (h) { return '<div class="abk-why">' + e(abHitText(h)) + '</div>'; }).join('') + '</td></tr>';
  }).join('') + '</tbody></table></div>';
  var abd = live.filter(function (x) { return hd[x.d]; }).map(function (x) { return x.d; });
  if (abd.length && c.status !== 'Endorsed') h += '<div class="alert abk-al"><span>₱</span><div><b>' + e(abd.map(dshort).join(', ')) + (abd.length > 1 ? ' were' : ' was') + ' already added back</b> (or already paid in full). ' + (admin ? 'Check it, then reject ' + (abd.length > 1 ? 'these dates' : 'this date') + ' so it is not paid twice.' : 'The Payroll team will check ' + (abd.length > 1 ? 'these dates' : 'this date') + '.') + '</div>' + (pick ? '<button class="btn sm red" type="button" data-do="rejab" data-dates="' + e(abd.join(',')) + '">✕ Reject ' + (abd.length > 1 ? 'these dates' : 'this date') + '</button>' : '') + '</div>';
  if (pick) h += '<div class="rj-bar"><span class="muted small">Tick the date(s) that should not be paid — e.g. already paid — then:</span><button class="btn sm ghost danger" type="button" data-do="rejdates" disabled>✕ Reject selected dates</button></div>';
  if (!admin && rej.length && c.status !== 'Rejected') h += '<div class="alert bad small rj-note"><b>' + rej.length + ' date' + (rej.length > 1 ? 's were' : ' was') + ' rejected by the Payroll team.</b> The other date' + (live.length > 1 ? 's go' : ' goes') + ' on as usual. If you think a date is still not paid, use <b>Re-raise</b> and explain.</div>';
  return h;
}
function rejectDates(c, dates, preset) {
  preset = preset || {};
  return new Promise(function (ok) {
    var all = dates.length >= effItems(c).length;
    var d = modal('Reject ' + dates.length + ' date' + (dates.length > 1 ? 's' : '') + ' · ' + ref(c.id), '<p class="muted small">' + e(c.emp_name) + ' · <b>' + e(dates.map(dshort).join(', ')) + '</b></p>' +
      (all ? '<div class="alert warn small">These are all the dates of this concern, so the whole concern will be <b>Rejected</b>.</div>' : '<p class="muted small">Only these dates are removed. The other dates of the concern go on as usual.</p>') +
      '<form class="form" id="rjf"><label>Reason<select class="inp" name="reason">' + REJ_REASONS.map(function (r) { return '<option' + (preset.reason === r ? ' selected' : '') + '>' + e(r) + '</option>'; }).join('') + '</select></label>' +
      '<label>Comment to the ' + (c.seg === 'HO' ? 'user' : 'station') + '<textarea class="inp" name="note" rows="3" placeholder="e.g. Already paid in the Dec 15 payroll (OT 3 hrs)." required>' + e(preset.note || '') + '</textarea></label>' +
      '<p class="muted small">🔔 The ' + (c.seg === 'HO' ? 'user' : 'station') + ' gets a notification with your reason and comment.</p>' +
      '<div class="btnrow"><button class="btn red">✕ Reject ' + (dates.length > 1 ? 'these dates' : 'this date') + '</button><button class="btn ghost" type="button" id="rjc">Cancel</button></div></form>');
    $('#rjc', d).onclick = function () { d.close(); ok(null); };
    $('#rjf', d).onsubmit = async function (ev) {
      ev.preventDefault(); var note = ev.target.note.value.trim(), reason = ev.target.reason.value;
      if (note.length < 3) return toast('Write a short comment for the ' + (c.seg === 'HO' ? 'user' : 'station') + '.', true);
      try { var r; await run('Rejecting…', async function () { r = must(await sb.rpc('reject_dates', { p_id: c.id, p_dates: dates, p_reason: reason, p_note: note })); }); d.close(); ok(r || {}); } catch (er) {}
    };
  });
}
PAGES.view = async function () {
  var id = +S.q.id, admin = S.me.role === 'admin';
  var c = must(await sb.from('concerns').select('*').eq('id', id).maybeSingle());
  if (!c) { var mk = (await sb.rpc('merge_open', { p_id: id })).data; if (mk && mk !== id) { flash(ref(id) + ' was added to <b>' + ref(mk) + '</b> (same employee, same payroll cut-off).', 'info'); return go('view', { id: mk, q: S.q.q || '' }); }   // v9.5
    flash('Concern not found.', 'bad'); return go(admin ? 'validate' : 'mine'); }
  if (!admin && S.me.role === 'station' && c.prog !== S.prog) { S.prog = c.prog; try { sessionStorage.setItem('pc_prog', S.prog); } catch (x) {} }
  var mine = c.user_id === S.me.id || (S.me.role === 'station' && c.station_id === S.me.station_id), ds = String(c.dates).split(',').filter(Boolean), it = itemsOf(c);
  var chain = await histChain(c), log = must(await sb.from('concern_log').select('*').in('concern_id', chain.map(function (x) { return x.id; })).order('id')) || [];
  if (admin) await abIndexSync();
  // v10.6: concerns linked by a re-raise (earlier one ↔ follow-up)
  var incIds = []; it.forEach(function (x) { if (x.inc && incIds.indexOf(+x.inc) < 0) incIds.push(+x.inc); });
  var fromC = incIds.length ? must(await sb.from('concerns').select('id,status,outcome,amount,hr_remarks').in('id', incIds)) || [] : [], toC = isDone(c) || c.status === 'Validated' || c.status === 'Endorsed' ? must(await sb.from('concerns').select('id,status,outcome,amount').neq('id', id).contains('items', JSON.stringify([{ inc: id }])).order('id')) || [] : [];
  var abh = ['Submitted', 'Returned', 'Validated', 'Draft'].indexOf(c.status) >= 0 ? ((await abHits([id]))[id] || []) : [];   // v10.2
  // HR attendance: every week (whole cut-off) that has a date of this concern; the concern's dates are highlighted blue
  // v9: every HR week inside the concern's payroll cut-off; the employee is found by employee no., or by name if HR's file has another no.
  var pp = payOf(c), aw = [], att = [];
  if (c.prog === 'CAP') {
    aw = (must(await sb.from('att_weeks').select('week').lte('week', pp[1]).gte('week_end', pp[0]).order('week')) || []).map(function (w) { return w.week; });
    if (aw.length) {
      if (c.emp_id) att = must(await sb.from('attendance').select('*').eq('emp_id', c.emp_id).in('week', aw).order('d')) || [];
      if (!att.length && c.emp_name) att = must(await sb.from('attendance').select('*').ilike('name', c.emp_name).in('week', aw).order('d')) || [];
      aw = aw.filter(function (w) { return att.some(function (a) { return a.week === w; }); });
    }
  }
  var wmeta = aw.length ? (must(await sb.from('att_weeks').select('week,week_end,head,file_name').in('week', aw)) || []) : [];
  var dupes = [];
  if (admin) {
    var same = must(await sb.from('concerns').select('id,dates,status').eq('prog', c.prog).neq('id', id).neq('status', 'Rejected').eq(c.emp_id ? 'emp_id' : 'emp_name', c.emp_id || c.emp_name)) || [];
    dupes = same.filter(function (x) { return String(x.dates).split(',').some(function (d) { return ds.indexOf(d) >= 0; }); });
  }
  var queue = admin ? ((await sb.from('concerns').select('id', { count: 'exact', head: true }).eq('status', 'Submitted')).count || 0) : 0;
  // v9.3: inside the Validate filter's queue (e.g. only RBI) → position, Prev / Skip, and Validate goes to the next one of the SAME filter
  var vq = admin && c.status === 'Submitted' ? vqGet() : null; if (vq && vq.ids.indexOf(id) < 0) vq = null;
  async function vqLive() { var ids = vq.ids, out = []; for (var i = 0; i < ids.length; i += 300) { var r = must(await sb.from('concerns').select('id').in('id', ids.slice(i, i + 300)).eq('status', 'Submitted')); out = out.concat(r.map(function (x) { return x.id; })); } return ids.filter(function (x) { return out.indexOf(x) >= 0; }); }
  var vlive = vq ? await vqLive() : null, vpos = vq ? vlive.indexOf(id) : -1;
  var vbar = vq ? '<div class="vqbar"><div class="vq-l"><small>VALIDATING</small><b>' + e(vq.label) + '</b></div><div class="vq-n"><b>' + (vpos + 1) + '</b> of ' + vlive.length + '</div><div class="vq-b">' +
    (vpos > 0 ? '<a class="btn sm ghost" href="#/view?id=' + vlive[vpos - 1] + '&q=1">‹ Prev</a>' : '') + (vpos < vlive.length - 1 ? '<a class="btn sm ghost" href="#/view?id=' + vlive[vpos + 1] + '&q=1">Skip ›</a>' : '') + '<a class="btn sm ghost" href="' + e(vq.back) + '">☰ List</a></div></div>' : '';
  var cuts = {}; ds.forEach(function (d) { cuts[period(c.prog, d)[0]] = 1; });
  var h = vbar + '<div class="vtop"><div>' + badge(c.status) + ' ' + obadge(c.outcome) + rrbadge(c) + '</div><div class="row">' + (admin && S.q.q && !vq ? '<span class="muted small">' + queue + ' left to validate</span>' : '') + '<a class="btn sm ghost" href="javascript:history.back()">← Back</a></div></div><div class="vgrid"><div>' +
    '<div class="card"><div class="emp"><div class="av">' + e((c.emp_name || '?')[0].toUpperCase()) + '</div><div><h2>' + e(c.emp_name) + '</h2><p class="muted">' + e([c.emp_id ? 'ID ' + c.emp_id : '', c.position].filter(Boolean).join(' · ')) + '</p></div></div>' + (admin && c.typed_name ? '<div id="empmatch" class="empmatch"><span class="muted small">Checking the Active List…</span></div>' : '') + '<dl class="facts">' +
    '<div><dt>' + (c.seg === 'SC' ? 'Station' : 'Department') + '</dt><dd>' + e(place(c)) + '</dd></div><div><dt>Company</dt><dd>' + e(c.company) + '</dd></div>' +
    '<div><dt>Payroll cut-off</dt><dd>' + pbadge(c.prog) + ' <b>' + e(paylabel(c, true)) + '</b></dd></div><div><dt>Raised in cut-off</dt><dd>' + e(cperiod(c, true)) + '</dd></div>' +
    '<div><dt>HDI code</dt><dd><span class="hdi">' + e(hdiOf(c)) + '</span> ' + e(hdiName(hdiOf(c))) + '</dd></div><div><dt>Raised</dt><dd>' + e(c.submitted_at ? dtime(c.submitted_at) : 'Not yet submitted') + '</dd></div></dl>' +
    (fromC.length ? '<div class="rr-link"><i>↻</i><div>' + fromC.map(function (x) { return '<p>Re-raised from <a href="#/view?id=' + x.id + '"><b>' + ref(x.id) + '</b></a>' + (x.outcome ? ' · earlier HR result: <b>' + e(x.outcome) + (x.outcome === 'With Add-back' && x.amount !== null ? ' ' + peso(x.amount) : '') + '</b>' + (x.hr_remarks ? ' — ' + e(x.hr_remarks) : '') : '') + '</p>'; }).join('') + '</div></div>' : '') +
    (toC.length ? '<div class="rr-link"><i>↻</i><div>' + toC.map(function (x) { return '<p>Re-raised as <a href="#/view?id=' + x.id + '"><b>' + ref(x.id) + '</b></a> · ' + (x.outcome ? e(x.outcome) + (x.amount !== null && x.outcome === 'With Add-back' ? ' ' + peso(x.amount) : '') : stText(x)) + '</p>'; }).join('') + '</div></div>' : '') +
    datesTable(c, it, admin, abh) + '</div>';
  if (att.length) {
    var skip = ['company', 'employee', 'biometrics id', 'employee name', 'location', 'position title', 'date hired'], SUMK = ['work', 'late', 'ot', 'nd', 'ut', 'present', 'absent', 'halfday'], SUML = { work: 'Work hrs', late: 'Late hrs', ot: 'OT hrs', nd: 'Night diff hrs', ut: 'Undertime hrs', present: 'Present', absent: 'Absent', halfday: 'Halfday' };
    var nIn = att.filter(function (a) { return ds.indexOf(a.d) >= 0; }).length;
    h += '<div class="card attsum"><div class="as-h"><div><div class="kick">HR ATTENDANCE SUMMARY · PAYROLL CUT-OFF ' + e(plabel(pp[0], pp[1], true)) + '</div><h3>' + e(c.emp_name) + '</h3><p class="muted small">Every day of the week(s) HR uploaded. The dates of this concern are <span class="hl-key">highlighted blue</span>.</p></div>' +
      (aw.length > 1 ? '<div class="as-jump">' + aw.map(function (w) { var m = wmeta.filter(function (x) { return x.week === w; })[0] || {}; var n = ds.filter(function (d) { return d >= w && d <= (m.week_end || addDays(w, 6)); }).length; return '<a href="#vwk-' + w + '" data-vjump="' + w + '" class="' + (n ? 'has' : '') + '">' + e(plabel(w, m.week_end || addDays(w, 6))) + (n ? ' <b>' + n + '</b>' : '') + '</a>'; }).join('') + '</div>' : '') + '</div>' +
      aw.map(function (w) {
        var m = wmeta.filter(function (x) { return x.week === w; })[0] || {}, head = m.head || [], rows = att.filter(function (a) { return a.week === w; }), cols = [];
        head.forEach(function (x, n) { if (skip.indexOf(String(x).toLowerCase()) < 0) cols.push(n); });
        var useRaw = cols.length && rows[0] && rows[0].raw && rows[0].raw.length, tot = {}; SUMK.forEach(function (k) { tot[k] = 0; }); rows.forEach(function (r) { SUMK.forEach(function (k) { tot[k] += +r[k] || 0; }); });
        var inC = rows.filter(function (r) { return ds.indexOf(r.d) >= 0; }).length;
        return '<div class="as-week" id="vwk-' + w + '"><div class="as-wh"><b>Week ' + e(plabel(w, m.week_end || addDays(w, 6), true)) + '</b>' + (inC ? '<span class="pill hot">' + inC + ' date(s) in this concern</span>' : '') + (m.file_name ? '<small class="muted">' + e(m.file_name) + '</small>' : '') + '</div>' +
          '<div class="tw as-tw"><table class="t as-t"><thead><tr><th></th>' + (useRaw ? cols.map(function (n) { return '<th>' + e(head[n]) + '</th>'; }).join('') : '<th>Date</th><th>Shift</th><th>Card in</th><th>Card out</th><th>Work</th><th>Late</th><th>OT</th><th>ND</th><th>UT</th><th>Paid</th><th>Tags</th>') + '<th>Check</th></tr></thead><tbody>' +
          rows.map(function (a) { var f = attFlags(a), on = ds.indexOf(a.d) >= 0, rest = /rest day/i.test(a.shift);
            return '<tr class="' + (on ? 'on ' : '') + (f.length ? 'check ' : '') + (rest ? 'rest' : '') + '"><td class="c">' + (on ? '<span class="tick">✓</span>' : '') + '</td>' +
              (useRaw ? cols.map(function (n) { return '<td' + (String(head[n]).toLowerCase() === 'tags' ? ' class="tg"' : '') + '>' + e(a.raw[n]) + '</td>'; }).join('')
                : '<td class="nowrap"><b>' + e(md(a.d)) + '</b></td><td>' + e(a.shift) + '</td><td>' + e(String(a.card_in).slice(11)) + '</td><td>' + e(String(a.card_out).slice(11)) + '</td><td>' + (+a.work) + '</td><td>' + (+a.late) + '</td><td>' + (+a.ot) + '</td><td>' + (+a.nd) + '</td><td>' + (+a.ut) + '</td><td>' + e(a.paid) + '</td><td class="tg">' + e(a.tags) + '</td>') +
              '<td class="flags">' + (f.length ? f.map(function (z) { return '<span class="fl ' + z[0] + '">' + e(z[1]) + '</span>'; }).join('') : '<span class="fl f-ok">' + (rest ? 'Rest day' : 'OK') + '</span>') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
          '<div class="as-tot">' + SUMK.map(function (k) { var v = Math.round(tot[k] * 100) / 100; return '<div class="' + (k === 'absent' && v ? 'bad' : (k === 'late' || k === 'ut') && v ? 'warn' : '') + '"><b>' + v + '</b><span>' + SUML[k] + '</span></div>'; }).join('') + '</div></div>';
      }).join('') +
      (nIn < ds.length ? '<p class="muted small pad">No HR attendance row for: ' + e(ds.filter(function (d) { return !att.some(function (a) { return a.d === d; }); }).map(md).join(', ')) + '.</p>' : '') + '</div>';
  } else if (c.prog === 'CAP') h += '<div class="card attsum"><div class="as-h"><div><div class="kick">HR ATTENDANCE SUMMARY · PAYROLL CUT-OFF ' + e(plabel(pp[0], pp[1], true)) + '</div><h3>' + e(c.emp_name) + '</h3><p class="muted small">No HR Attendance Processed has been uploaded for this payroll cut-off' + (c.emp_id ? ' for employee no. ' + e(c.emp_id) : '') + ' yet. Upload it in <a href="#/attupload">HR Attendance Summary</a>, then open this concern again.</p></div></div></div>';
  if (admin && c.hr_note && c.status === 'Endorsed') h += '<div class="alert info"><b>Notes for HR:</b><br>' + e(c.hr_note).replace(/\n/g, '<br>') + '</div>';
  if (c.admin_note && ['Returned', 'Rejected', 'Validated', 'Endorsed'].indexOf(c.status) >= 0) h += '<div class="alert ' + (c.status === 'Returned' ? 'warn' : c.status === 'Rejected' ? 'bad' : 'ok') + '"><b>Note from the Payroll team:</b><br>' + e(c.admin_note).replace(/\n/g, '<br>') + '</div>';
  if (c.outcome && !admin) h += '<div class="card outcome"><h3>HR result</h3><p>' + obadge(c.outcome) + (c.amount !== null && c.outcome === 'With Add-back' ? ' <b class="amt">' + peso(c.amount) + '</b>' : '') + '</p>' + (c.hr_remarks ? '<p class="muted">HR remarks: ' + e(c.hr_remarks) + '</p>' : '') + '</div>';
  h += '</div><div>';
  if (admin) h += '<div class="card act tools"><h3>Payroll team</h3><p class="muted small">Fix wrong dates the ' + (c.seg === 'HO' ? 'user' : 'station') + ' raised, or delete this concern.</p><div class="btnrow"><button class="btn" type="button" data-do="dates">✎ Edit dates</button><button class="btn ghost danger" type="button" data-do="delete">🗑 Delete concern</button></div></div>';
  if (admin) h += incTagCard(c);   // v11.2
  if (admin && ['Submitted', 'Returned', 'Rejected'].indexOf(c.status) >= 0) {
    var tl = typesFor(c.prog), cur = effItems(c);
    h += '<div class="card act"><h3>Validate this concern</h3>' + (c.reraise_count ? '<div class="alert warn small">↻ Re-raised ' + c.reraise_count + ' time(s) — see the note in the history.</div>' : '') + (dupes.length ? '<div class="alert warn small">Same employee and date also in: ' + dupes.map(function (d) { return '<a href="#/view?id=' + d.id + '">' + ref(d.id) + '</a> (' + e(d.status) + ')'; }).join(' ') + '</div>' : '') +
      (hasOth(c) ? '<div class="alert warn small"><b>Tagged “Others”.</b> CAPAREL no longer uses it. Pick the real description below, or return it so the station picks it.</div>' : '') + '<form class="form" id="af"><div class="tagfix"><b>Tagging per date (correct it if needed)</b>' + cur.map(function (x, i) { var ot = isOth(c.prog, x.desc), opts = !ot && tl.indexOf(x.desc) < 0 ? [x.desc].concat(tl) : tl; return '<label class="tf-r"><span>' + e(dshort(x.d)) + '</span><select class="inp sm" data-fix="' + i + '">' + (ot ? '<option value="">Pick the real description… (station chose: ' + e(x.desc) + ')</option>' : '') + opts.map(function (t) { return '<option' + (x.desc === t ? ' selected' : '') + '>' + e(t) + '</option>'; }).join('') + '</select></label>'; }).join('') + '</div>' +
      '<label>Notes for HR <span class="hint muted">· goes to the Notes column of HR’s Excel</span><textarea class="inp" name="hrnote" rows="2" placeholder="e.g. From SS: not included in payroll — tagged AWOL by mistake.">' + e(c.hr_note || '') + '</textarea></label>' +
      '<label>Note to the ' + (c.seg === 'HO' ? 'user' : 'station') + ' <span class="hint muted">· needed for Return / Reject</span><textarea class="inp" name="note" rows="2" placeholder="e.g. Checked in HDI: only one log 6:03 AM. Please file OB."></textarea></label>' +
      '<div class="btnrow"><button class="btn green" type="button" data-do="validate">✓ Validate</button>' + (c.status === 'Submitted' ? '<button class="btn amber" type="button" data-do="return">↩ Return</button><button class="btn ghost danger" type="button" data-do="reject">✕ Reject</button>' : '') + '</div><p class="muted small">' + (vq ? 'After you choose, the next <b>' + e(vq.label) + '</b> concern opens.' : 'After you choose, the next concern to validate opens.') + '</p></form></div>';
  } else if (admin && c.status === 'Validated') {
    h += '<div class="card act"><h3>Endorsed to HR</h3><p class="muted">Validated. Waiting to be submitted to HR with the ' + e(PROGS[c.prog]) + ' concerns raised in ' + e(cperiod(c, true)) + ' (payroll cut-off ' + e(paylabel(c, true)) + ').</p>' +
      '<form class="form" id="hnf"><label>Notes for HR <span class="hint muted">· goes to HR’s Excel</span><textarea class="inp" name="hrnote" rows="2">' + e(c.hr_note || '') + '</textarea></label><button class="btn sm">Save notes for HR</button></form><div class="btnrow"><a class="btn" href="#/endorse' + qs({ prog: c.prog, cut: c.cutoff }) + '">Go to Endorsed to HR</a><button class="btn ghost" type="button" data-do="reopen">Undo validation</button></div></div>';
  } else if (admin && c.status === 'Endorsed') {
    h += '<div class="card act"><h3>HR result</h3><p class="muted small">Update it when HR replies. The ' + (c.seg === 'HO' ? 'user' : 'station') + ' sees it right away.</p><form class="form" id="hf"><label>Result<select class="inp" name="out"><option value="">— waiting for HR —</option>' + OUTCOMES.map(function (o) { return '<option' + (c.outcome === o ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></label>' +
      '<label>Amount for add-back<input class="inp" name="amt" inputmode="decimal" value="' + (c.amount !== null ? (+c.amount).toFixed(2) : '') + '" placeholder="0.00"></label><label>HR remarks<input class="inp" name="rem" value="' + e(c.hr_remarks || '') + '" placeholder="e.g. Paid on Dec 15 payroll"></label><button class="btn red">Save HR result</button>' + (c.batch_id ? ' <a class="btn ghost" href="#/batch?id=' + c.batch_id + '">Open the batch</a>' : '') + '</form></div>';
  }
  if (admin && ['Rejected', 'Validated', 'Endorsed'].indexOf(c.status) >= 0) h += '<div class="card act"><h3>Still not paid?</h3><p class="muted small">Re-raise it for the ' + (c.seg === 'HO' ? 'user' : 'station') + '. You pick the dates.</p><div class="btnrow"><button class="btn amber" type="button" data-do="reraise">↻ Re-raise</button></div></div>';
  if (mine && !admin) {
    var acts = (canEdit(c) ? '<a class="btn" href="#/raise?id=' + id + '">✎ Edit' + (c.status === 'Returned' ? ' &amp; submit again' : '') + '</a>' : '') + '<button class="btn amber" type="button" data-do="reraise">↻ Re-raise</button>';
    h += '<div class="card act"><h3>' + (isDone(c) ? 'Done' : c.status === 'Returned' ? 'Fix and submit again' : c.status === 'Rejected' ? 'Rejected' : 'Not yet done') + '</h3><p class="muted small">' + (isDone(c) ? 'HR has given the result for this concern. Not paid, or not complete? Tap <b>Re-raise</b> and pick the dates.' : canEdit(c) ? 'You can still edit it until the Payroll team validates it. Every edit is kept in the history below.' : 'It can no longer be edited, but you can re-raise it if it is still not paid.') + '</p>' + (acts ? '<div class="btnrow">' + acts + '</div>' : '') + '</div>';
  }
  h += histTable(c, log, chain) + '</div></div>';
  var pg = await page(ref(id), PROGS[c.prog] + ' · ' + place(c), h);
  var emb = $('#empmatch', pg); if (emb) empMatchBox(c, emb);
  var rjb = $('[data-do="rejdates"]', pg); if (rjb) pg.addEventListener('change', function (ev) { if (ev.target.name === 'rjd') { var n = $$('input[name="rjd"]:checked', pg).length; rjb.disabled = !n; rjb.textContent = n ? '✕ Reject ' + n + ' selected date' + (n > 1 ? 's' : '') : '✕ Reject selected dates'; } });
  $$('[data-vjump]', pg).forEach(function (a) { a.onclick = function (ev) { ev.preventDefault(); var t = document.getElementById('vwk-' + a.dataset.vjump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
  async function nextSub() {
    if (vq) { var live = (await vqLive()).filter(function (x) { return x !== id; }), at = vq.ids.indexOf(id);
      var after = live.filter(function (x) { return vq.ids.indexOf(x) > at; }); return after[0] || live[0] || null; }
    var n = must(await sb.from('concerns').select('id').eq('status', 'Submitted').neq('id', id).order('prog').order('cutoff').order('id').limit(1)); return n && n[0] ? n[0].id : null; }
  function afterQueue() { if (vq) { flash('✓ All done for <b>' + e(vq.label) + '</b>.'); location.hash = vq.back; return; } return go('validate'); }
  var hnf = $('#hnf', pg); if (hnf) hnf.onsubmit = async function (ev) { ev.preventDefault(); var v = hnf.hrnote.value.trim().slice(0, 500); await run('Saving…', async function () { must(await sb.from('concerns').update({ hr_note: v }).eq('id', id)); await logAct(id, 'Notes for HR updated', v); }); toast('✓ Notes for HR saved.'); };
  var hf = $('#hf', pg); if (hf) hf.onsubmit = async function (ev) {
    ev.preventDefault(); var out = hf.out.value, av = hf.amt.value.replace(/[₱,\s]/g, ''), amt = out === 'With Add-back' && av !== '' && !isNaN(+av) ? +(+av).toFixed(2) : null, rem = hf.rem.value.trim().slice(0, 255);
    if (out === 'With Add-back' && amt === null) return toast('Type the add-back amount.', true);
    await run('Saving…', async function () { must(await sb.from('concerns').update({ outcome: out, amount: amt, hr_remarks: rem }).eq('id', id)); await logAct(id, 'HR result: ' + (out || 'cleared'), ((amt !== null ? peso(amt) + ' ' : '') + rem).trim()); });
    flash('HR result saved for ' + ref(id) + '.'); route();
  };
  $$('[data-do]', pg).forEach(function (b) { b.onclick = async function () {
    var d = b.dataset.do, f = $('#af', pg), note = f ? f.note.value.trim() : '';
    try {
      if (d === 'reraise') { var rn = await reraise(c); if (rn && rn !== id) go('view', { id: rn }); else if (rn) route(); return; }
      if (d === 'inctag') { var td = $$('input[name="itg"]:checked:not(:disabled)', pg).map(function (x) { return x.value; }); if (!td.length) return toast('Tick at least one date.', true); var tn = 0; await run('Saving…', async function () { tn = await setIncTag(c, td); }); flash(tn ? '✓ ' + ref(id) + ': ' + tn + ' date' + (tn > 1 ? 's' : '') + ' tagged <b>' + e(INC_TAG) + '</b>.' : 'Nothing was changed. The concern may already be with HR.', tn ? '' : 'info'); return route(); }   // v11.2
      if (d === 'dates') { if (await editDates(c)) route(); return; }
      if (d === 'rejab') { var dl = b.dataset.dates.split(','), hs = abh.filter(function (h) { return dl.indexOf(h.d) >= 0; }); var r2 = await rejectDates(c, dl, { reason: 'Already added back', note: hs.map(function (h) { return dshort(h.d) + ': ' + abHitText(h); }).join('; ') }); if (r2) { flash(r2.all ? ref(id) + ' rejected. The ' + (c.seg === 'HO' ? 'user' : 'station') + ' was notified.' : '✕ ' + dl.length + ' date' + (dl.length > 1 ? 's' : '') + ' rejected in ' + ref(id) + ' (already added back). The ' + (c.seg === 'HO' ? 'user' : 'station') + ' was notified.'); route(); } return; }
      if (d === 'rejdates') { var picked = $$('input[name="rjd"]:checked', pg).map(function (x) { return x.value; }); if (!picked.length) return; var rr = await rejectDates(c, picked); if (rr) { flash(rr.all ? ref(id) + ' rejected. The ' + (c.seg === 'HO' ? 'user' : 'station') + ' was notified.' : '✕ ' + picked.length + ' date' + (picked.length > 1 ? 's' : '') + ' rejected in ' + ref(id) + '. The ' + (c.seg === 'HO' ? 'user' : 'station') + ' was notified.'); route(); } return; }
      if (d === 'delete') {
        if (!confirm('Delete ' + ref(id) + ' (' + c.emp_name + ')?\n\nIt is removed for the ' + (c.seg === 'HO' ? 'user' : 'station') + ' too, with its history. This cannot be undone.')) return;
        await run('Deleting…', async function () { must(await sb.from('concerns').delete().eq('id', id)); if (c.batch_id) { var bt = must(await sb.from('batches').select('rows_count').eq('id', c.batch_id).maybeSingle()); if (bt) await sb.from('batches').update({ rows_count: Math.max(0, bt.rows_count - 1) }).eq('id', c.batch_id); } });
        flash('🗑 ' + ref(id) + ' deleted.'); return go('validate');
      }
      if (d === 'validate') {
        var fixed = effItems(c).map(function (x, i) { return { d: x.d, desc: $('[data-fix="' + i + '"]', f).value }; }), orig = itemsOf(c), changed = fixed.filter(function (x) { var o = orig.filter(function (y) { return y.d === x.d; })[0]; return !o || o.desc !== x.desc; });
        if (fixed.some(function (x) { return !x.desc; })) return toast('Pick the real Description of Concern for each date first (“Others” is no longer used).', true);
        var fi = changed.length ? fixed : null, ft = fi ? Array.from(new Set(fixed.map(function (x) { return x.desc; }))).join('; ') : '';
        var hn = f.hrnote.value.trim().slice(0, 500);
        await run('Saving…', async function () { must(await sb.from('concerns').update({ status: 'Validated', final_items: fi, final_type: ft, hr_note: hn, admin_note: note || null, reviewed_by: S.me.id, reviewed_at: new Date().toISOString() }).eq('id', id)); await logAct(id, 'Validated', ((changed.length ? 'Tagging corrected: ' + changed.map(function (x) { return dshort(x.d) + ' → ' + x.desc; }).join('; ') + '. ' : '') + note).trim()); });
        flash(ref(id) + ' validated.'); var n = await nextSub(); return n ? go('view', { id: n, q: 1 }) : afterQueue(); }
      if (d === 'return' || d === 'reject') {
        if (note.length < 3) return toast('Write a note so the ' + (c.seg === 'HO' ? 'user' : 'station') + ' knows what to fix.', true);
        if (d === 'reject' && !confirm('Reject this concern? The ' + (c.seg === 'HO' ? 'user' : 'station') + ' will see your note.')) return;
        var st = d === 'return' ? 'Returned' : 'Rejected';
        await run('Saving…', async function () { must(await sb.from('concerns').update({ status: st, admin_note: note, reviewed_by: S.me.id, reviewed_at: new Date().toISOString() }).eq('id', id)); await logAct(id, st === 'Returned' ? 'Returned' : 'Rejected', note); });
        flash(ref(id) + ' ' + st.toLowerCase() + '.'); var n2 = await nextSub(); return n2 ? go('view', { id: n2, q: 1 }) : afterQueue();
      }
      if (d === 'reopen') { await run('Saving…', async function () { must(await sb.from('concerns').update({ status: 'Submitted', final_type: '', final_items: null }).eq('id', id)); await logAct(id, 'Moved back to “to be validated”'); }); return route(); }
    } catch (er) {}
  }; });
};

/* ---------- Payroll team: fix the dates of a concern (any status) ---------- */
function editDates(c) {
  return new Promise(function (ok) {
    var rows = effItems(c).map(function (x) { return { d: x.d, desc: x.desc || '', inc: x.inc || 0 }; }), tl = typesFor(c.prog);
    var m = modal('Edit dates · ' + ref(c.id), '<p class="muted small">Change a wrong date (or its description). The ' + (c.seg === 'HO' ? 'user' : 'station') + ' sees the change in the history.</p><datalist id="edtypes">' + tl.map(function (t) { return '<option value="' + e(t) + '">'; }).join('') + '</datalist><div id="edrows" class="edrows"></div>' +
      '<div class="row"><button type="button" class="btn sm" id="edadd">+ Add date</button></div><label class="edn">Reason <span class="hint muted">· optional</span><input class="inp" id="ednote" placeholder="e.g. Station raised Dec 4 instead of Dec 5"></label><div class="btnrow"><button type="button" class="btn red" id="edsave">Save dates</button><button type="button" class="btn ghost" id="edx">Cancel</button></div>');
    m.classList.add('wide');
    var box = $('#edrows', m);
    function draw() { box.innerHTML = rows.map(function (x, i) { return '<div class="edrow"><span class="dr-n">' + (i + 1) + '</span><input class="inp" type="date" min="2020-01-01" max="' + today() + '" value="' + e(x.d) + '" data-i="' + i + '" data-k="d"><input class="inp" list="edtypes" value="' + e(x.desc) + '" data-i="' + i + '" data-k="desc" placeholder="Description of concern"><button type="button" class="dr-x" data-rm="' + i + '"' + (rows.length < 2 ? ' disabled' : '') + ' aria-label="Remove">×</button></div>'; }).join(''); }
    draw();
    box.addEventListener('input', function (ev) { var t = ev.target; if (t.dataset.i !== undefined) rows[+t.dataset.i][t.dataset.k] = t.dataset.k === 'd' ? fixYear(t.value) : t.value; });
    box.addEventListener('click', function (ev) { var b = ev.target.closest('[data-rm]'); if (b) { rows.splice(+b.dataset.rm, 1); draw(); } });
    $('#edadd', m).onclick = function () { rows.push({ d: '', desc: (rows[rows.length - 1] || {}).desc || '', inc: 0 }); draw(); };
    var done = false; function fin(v) { if (done) return; done = true; try { m.close(); } catch (x) {} ok(v); }
    $('#edx', m).onclick = function () { fin(false); }; m.addEventListener('close', function () { fin(false); });
    $('#edsave', m).onclick = async function () {
      var its = rows.map(function (x) { var o = { d: x.d, desc: String(x.desc).trim() }; if (x.inc) o.inc = x.inc; return o; }), seen = {}, bad = '';
      its.forEach(function (x, i) { if (!x.d) bad = bad || 'Line ' + (i + 1) + ': pick the date.'; else if (x.d > today()) bad = bad || 'Line ' + (i + 1) + ': the date has not happened yet.'; else if (seen[x.d]) bad = bad || md(x.d) + ' is in the list twice.'; else if (!x.desc) bad = bad || 'Line ' + (i + 1) + ': type the description.'; else if (isOth(c.prog, x.desc)) bad = bad || 'Line ' + (i + 1) + ': “Others” is no longer used — pick the real description.'; seen[x.d] = 1; });
      if (!its.length) bad = 'Keep at least one date.'; if (bad) return toast(e(bad), true);
      its.sort(function (a, b) { return a.d.localeCompare(b.d); });
      var line = function (x) { return md(x.d) + ': ' + x.desc; }, before = effItems(c).map(line).join('\n'), after = its.map(line).join('\n');
      if (before === after) return fin(false);
      var hasFix = Array.isArray(c.final_items) && c.final_items.length, upd = { items: its, final_items: hasFix ? its : null };
      if (hasFix) upd.final_type = Array.from(new Set(its.map(function (x) { return x.desc.replace(INC_RE, ''); }))).join('; '); else upd.type = Array.from(new Set(its.map(function (x) { return x.desc.replace(INC_RE, ''); }))).join('; ');
      try {
        await run('Saving dates…', async function () {
          must(await sb.from('concerns').update(upd).eq('id', c.id));
          must(await sb.from('concern_log').insert({ concern_id: c.id, user_id: S.me.id, who: S.me.name || userLabel(S.me.email), action: 'Dates edited by the Payroll team', note: $('#ednote', m).value.trim() || null, changes: { 'Dates and descriptions': { from: before, to: after } } }));
        });
        var kid = must(await sb.rpc('merge_open', { p_id: c.id }));   // v9.4: same employee + same payroll cut-off → one concern
        if (kid && kid !== c.id) { toast('✓ Dates saved and merged into ' + ref(kid) + ' (same employee, same payroll cut-off).'); fin(false); return go('view', { id: kid, q: S.q.q || '' }); }
        toast('✓ Dates saved.'); fin(true);
      } catch (er) {}
    };
  });
}
/* ---------- Payroll team: the SSCC employee the station typed, matched to the Active List ---------- */
async function empMatchBox(c, box) {
  var typed = c.typed_name, rec = null, cand = [];
  try {
    if (c.emp_id) rec = must(await sb.from('employees').select('emp_id,name,position,location,station_id,date_hired,emp_status,bio_id').eq('emp_id', c.emp_id).maybeSingle());
    if (!rec) cand = must(await sb.rpc('emp_match', { p_station: c.station_id, p_id: c.emp_id || '', p_name: typed })) || [];
  } catch (er) { box.innerHTML = ''; return; }
  function facts(x) { return [x.emp_id || x.m_id, x.position || x.m_pos, (S.stById[x.station_id || x.m_station_id] || {}).name || x.m_station || x.location, (x.date_hired || x.m_hired) ? 'Hired ' + mdy(x.date_hired || x.m_hired) : '', (x.bio_id || x.m_bio) ? 'Bio ' + (x.bio_id || x.m_bio) : '', x.emp_status || x.m_status].filter(Boolean).join(' · '); }
  var h = '<div class="em-typed"><small>Typed by the station</small><b>“' + e(typed) + '”</b></div>';
  if (rec) h += '<div class="em-ok"><span class="em-i">✓</span><div><b>Found in the Active List: ' + e(rec.name) + '</b><small>' + e(facts(rec)) + '</small></div><button type="button" class="btn sm ghost" id="emchg">Change</button></div>';
  else h += '<div class="em-no"><span class="em-i">?</span><div><b>' + (cand.length ? 'Not sure who this is — pick the employee' : 'No match in the SSCC Active List') + '</b><small>' + (cand.length ? 'Closest names in the Active List:' : 'Search another spelling below.') + '</small></div></div>' + candList(cand);
  h += '<div class="em-find hidden" id="emfind"><input class="inp" type="search" id="emq" value="' + e(typed) + '" placeholder="Search the SSCC Active List…"><div id="emres"></div></div>' + (rec ? '' : '<button type="button" class="lnk" id="emsearch">Search another name…</button>');
  box.innerHTML = h;
  function candList(L) { return L.length ? '<div class="em-list">' + L.map(function (x) { return '<div class="em-c"><div><b>' + e(x.m_name) + '</b><small>' + e(facts(x)) + '</small></div><button type="button" class="btn sm red" data-use="' + e(x.m_id) + '">Use</button></div>'; }).join('') + '</div>' : ''; }
  var all = {}; cand.forEach(function (x) { all[x.m_id] = x; });
  async function search() { var q = $('#emq', box).value.trim(); if (q.length < 3) return; var L = []; try { L = must(await sb.rpc('emp_match', { p_station: c.station_id, p_id: /^\d{4,}$/.test(q) ? q : '', p_name: q })) || []; } catch (x) {} L.forEach(function (x) { all[x.m_id] = x; }); $('#emres', box).innerHTML = candList(L) || '<p class="muted small">No match.</p>'; }
  function openFind() { $('#emfind', box).classList.remove('hidden'); search(); }
  var chg = $('#emchg', box); if (chg) chg.onclick = openFind;
  var sr = $('#emsearch', box); if (sr) sr.onclick = openFind;
  var tq; $('#emq', box).oninput = function () { clearTimeout(tq); tq = setTimeout(search, 300); };
  box.addEventListener('click', async function (ev) {
    var b = ev.target.closest('[data-use]'); if (!b) return; var x = all[b.dataset.use]; if (!x) return;
    try { await run('Saving…', async function () { must(await sb.from('concerns').update({ emp_id: x.m_id, emp_name: x.m_name, position: x.m_pos || '' }).eq('id', c.id)); await logAct(c.id, 'Employee matched', '“' + typed + '” → ' + x.m_name + ' (' + x.m_id + ')'); }); toast('✓ Matched to ' + e(x.m_name) + '.'); route(); } catch (er) {}
  });
}

/* ================= Validate: by HDI code and payroll cut-off ================= */
function grpTabs(gn, total, cur, link) {   // NORTH · SOUTH · VISMIN · HEAD OFFICE
  var ks = ['NORTH', 'SOUTH', 'VISMIN', 'HEAD OFFICE'].filter(function (k) { return gn[k]; });
  return '<div class="grptabs"><a href="' + link('') + '" class="' + (!cur ? 'on' : '') + '">All groups <small>' + total + '</small></a>' + ks.map(function (k) { return '<a href="' + link(k) + '" class="g-' + k.toLowerCase().replace(/\W+/g, '') + (cur === k ? ' on' : '') + '">' + e(k === 'VISMIN' ? 'VisMin' : k === 'HEAD OFFICE' ? 'Head Office' : k.charAt(0) + k.slice(1).toLowerCase()) + ' <small>' + gn[k] + '</small></a>'; }).join('') + '</div>';
}
function hdiChips(list, cur, link) {
  var n = {}; list.forEach(function (c) { var k = hdiOf(c); n[k] = (n[k] || 0) + 1; });
  return '<div class="hdichips"><a href="' + link('') + '" class="' + (!cur ? 'on' : '') + '"><b>All HDI codes</b><small>' + list.length + '</small></a>' + Object.keys(n).sort(function (a, b) { return hdiRank(a) - hdiRank(b) || a.localeCompare(b); }).map(function (k) { return '<a href="' + link(k) + '" class="' + (cur === k ? 'on' : '') + '" title="' + e(hdiName(k)) + '"><b>' + e(k) + '</b><small>' + n[k] + '</small></a>'; }).join('') + '</div>';
}
PAGES.validate = async function () {
  var progs = ALLPROGS, prog = progs.indexOf(S.q.prog) >= 0 ? S.q.prog : '', cut = S.q.cut || '', grp = S.q.grp || '', text = (S.q.q || '').toLowerCase(), hdi = S.q.hdi || '', pay = S.q.pay || '';
  var all = await fetchAll(function () { return sb.from('concerns').select(LISTCOLS).eq('status', 'Submitted'); });
  await abIndexSync(); S.abHits = await abHits(all.map(function (c) { return c.id; }));   // v10.2
  var pn = {}; all.forEach(function (c) { pn[c.prog] = (pn[c.prog] || 0) + 1; });
  var inP = all.filter(function (c) { return !prog || c.prog === prog; }), cuts = {}, pays = {};
  inP.forEach(function (c) { var k = c.prog + '|' + c.cutoff; cuts[k] = cuts[k] || { prog: c.prog, cutoff: c.cutoff, end: c.cutoff_end, n: 0 }; cuts[k].n++; });
  var inC = inP.filter(function (c) { return !cut || c.cutoff === cut; });
  inC.forEach(function (c) { var pp = payOf(c); pays[pp[0]] = pays[pp[0]] || { s: pp[0], e: pp[1], n: 0 }; pays[pp[0]].n++; });
  var gn = {}; inC.forEach(function (c) { var g0 = grpOf(c) || '—'; gn[g0] = (gn[g0] || 0) + 1; });
  var pre = inC.filter(function (c) { if (pay && payOf(c)[0] !== pay) return false; if (grp && grpOf(c) !== grp) return false; if (text && [c.emp_name, place(c), c.details, c.department, c.emp_id].join(' ').toLowerCase().indexOf(text) < 0) return false; return true; });
  var rows = pre.filter(function (c) { return (!hdi || hdiOf(c) === hdi) && (S.q.ab !== '1' || S.abHits[c.id]) && (S.q.oth !== '1' || hasOth(c)) && (S.q.rr !== '1' || isRR(c)); });
  var cur = { prog: prog, cut: cut, grp: grp, q: S.q.q || '', hdi: hdi, pay: pay, ab: S.q.ab || '', oth: S.q.oth || '', rr: S.q.rr || '' };
  function link(k, v) { var o = Object.assign({}, cur); o[k] = v; if (k === 'prog') { o.cut = ''; o.pay = ''; o.hdi = ''; } if (k === 'cut') o.pay = ''; return '#/validate' + qs(o); }
  var ordered = sortAdmin(rows.slice());
  var qlabel = [hdi ? hdi + (hdiName(hdi) !== hdi ? ' · ' + hdiName(hdi) : '') : '', prog ? PROGS[prog] : '', grp, cut ? 'raised ' + plabel(cut, (inP.filter(function (c) { return c.cutoff === cut; })[0] || {}).cutoff_end) : '', pay ? 'payroll ' + plabel(pay, (pays[pay] || {}).e) : '', S.q.q ? '“' + S.q.q + '”' : '', S.q.rr === '1' ? 'Re-raised only' : ''].filter(Boolean).join(' · ') || 'All concerns';
  vqSet({ ids: ordered.map(function (c) { return c.id; }), label: qlabel, back: '#/validate' + qs(cur) });
  var h = concernsTabs('validate');
  var nAb = all.filter(function (c) { return S.abHits[c.id]; }).length;   // v10.2
  if (nAb) h += '<div class="alert abk-al"><span>₱</span><div><b>' + nAb + ' concern' + (nAb > 1 ? 's have' : ' has') + ' a date that was already added back</b> (or already paid in full) — in K-Pay or in HR’s add-back report. Open it to check, then reject those dates.</div>' + (S.q.ab === '1' ? '<a class="btn sm ghost" href="' + link('ab', '') + '">Show all</a>' : '<a class="btn sm" href="' + link('ab', '1') + '">Show only these</a>') + '</div>';
  var nOth = all.filter(hasOth).length;   // v10.5
  if (nOth) h += '<div class="alert warn row"><div><b>' + nOth + ' CAPAREL concern' + (nOth > 1 ? 's are' : ' is') + ' still tagged “Others”</b>, which is no longer used. Open it and pick the real description, or return it so the station picks it.</div>' + (S.q.oth === '1' ? '<a class="btn sm ghost" href="' + link('oth', '') + '">Show all</a>' : '<a class="btn sm" href="' + link('oth', '1') + '">Show only these</a>') + '</div>';
  var nRR = all.filter(isRR).length;   // v11.2
  h += '<div class="oxbar">' + (nRR ? '<a class="btn sm ' + (S.q.rr === '1' ? 'amber' : 'ghost') + '" href="' + link('rr', S.q.rr === '1' ? '' : '1') + '">↻ Re-raised only (' + nRR + ')' + (S.q.rr === '1' ? ' ✕' : '') + '</a>' : '<span></span>') + '<button class="btn sm" type="button" id="oxbtn">⬇ Download Excel</button></div>';
  var progBar = '<div class="segtabs big"><a href="' + link('prog', '') + '" class="' + (!prog ? 'on' : '') + '">All <small>' + all.length + '</small></a>' + progs.map(function (pg) { return '<a href="' + link('prog', pg) + '" class="' + (prog === pg ? 'on' : '') + '">' + e(PROGS[pg]) + ' <small>' + (pn[pg] || 0) + '</small></a>'; }).join('') + '</div>';
  if (!all.length) h += progBar;
  if (!all.length) h += '<div class="done-box"><div>✓</div><h2>All caught up</h2><p class="muted">No concern is waiting to be validated.</p><a class="btn" href="#/endorse">Go to Endorsed to HR →</a></div>';
  else {
    h += '<div class="fpanel"><div class="fp-row"><span class="fp-l">Program</span>' + progBar + '</div>' +
      '<div class="fp-row"><span class="fp-l">Raised in</span><div class="segtabs"><a href="' + link('cut', '') + '" class="' + (!cut ? 'on' : '') + '">All cut-offs <small>' + inP.length + '</small></a>' + Object.keys(cuts).sort().reverse().map(function (k) { var x = cuts[k]; return '<a href="' + link('cut', x.cutoff) + '" class="' + (cut === x.cutoff ? 'on' : '') + '">' + (!prog ? e(PROGS[x.prog]) + ' · ' : '') + e(plabel(x.cutoff, x.end)) + ' <small>' + x.n + '</small></a>'; }).join('') + '</div></div>' +
      '<div class="fp-row"><span class="fp-l">Group</span>' + grpTabs(gn, inC.length, grp, function (v) { return link('grp', v); }) + '</div>' +
      '<div class="fp-row"><span class="fp-l">HDI code</span>' + hdiChips(pre, hdi, function (v) { return link('hdi', v); }) + '</div></div>' +
      '<form class="filters" id="vf"><input class="inp" type="search" name="q" value="' + e(S.q.q || '') + '" placeholder="Search employee, ID, station, department, description…">' +
      '<select class="inp" name="pay"><option value="">All payroll cut-offs</option>' + Object.keys(pays).sort().reverse().map(function (k) { return '<option value="' + k + '"' + (pay === k ? ' selected' : '') + '>Payroll ' + e(plabel(pays[k].s, pays[k].e, true)) + ' (' + pays[k].n + ')</option>'; }).join('') + '</select>' +
      '<button class="btn">Filter</button>' + (rows.length ? '<a class="btn red" href="#/view?id=' + ordered[0].id + '&q=1">' + (hdi ? 'Validate ' + e(hdi) + ' only' : 'Start one by one') + ' (' + rows.length + ') →</a>' : '') + '</form>' +
      '<div class="bulkbar" id="bulkbar"><span><b id="selN">0</b> selected</span><input class="inp" id="bhr" placeholder="Notes for HR (optional)"><input class="inp" id="bnote" placeholder="Note to the station (needed to return)"><button class="btn green sm" type="button" data-b="validate">✓ Validate selected</button><button class="btn amber sm" type="button" data-b="return">↩ Return selected</button><button class="btn ghost sm" type="button" data-b="inctag" title="Re-raised concerns only">↻ Tag as add-back incomplete</button><button class="btn ghost danger sm" type="button" data-b="delete">🗑 Delete selected</button></div>' +
      '<div class="card flush">' + concernTable(rows, { check: 1, group: 1, empty: 'No concern matches the filter.' }) + '</div><p class="muted small">Grouped by <b>HDI code</b>, then <b>payroll cut-off</b> (the cut-off of the concern’s dates). Open a concern to correct the tagging per date, see the HR attendance and the history.</p>';
  }
  var pg = await page('Payroll Concerns', 'To be Validated · by HDI code and payroll cut-off', h);
  var oxb = $('#oxbtn', pg); if (oxb) oxb.onclick = async function () { oxb.disabled = true; try { await openExcelBox(ordered, qlabel !== 'All concerns' || rows.length !== all.length, qlabel !== 'All concerns' ? qlabel : S.q.rr === '1' ? 'Re-raised only' : S.q.ab === '1' ? 'Already added back' : 'Tagged “Others”'); } catch (er) { toast(e(errText(er)), true); } oxb.disabled = false; };   // v11.2
  var vf = $('#vf', pg); if (vf) { vf.onsubmit = function (ev) { ev.preventDefault(); go('validate', Object.assign({}, cur, { q: vf.q.value, pay: vf.pay.value })); }; $$('select', vf).forEach(function (x) { x.onchange = function () { vf.requestSubmit(); }; }); }
  $$('[data-b]', pg).forEach(function (b) { b.onclick = async function () {
    var ids = $$('input[name="ids"]:checked', pg).map(function (x) { return +x.value; }), note = $('#bnote', pg).value.trim(), d = b.dataset.b;
    if (d === 'return' && note.length < 3) return toast('Write a note when returning.', true);
    if (d === 'validate') { var no = all.filter(function (c) { return ids.indexOf(c.id) >= 0 && hasOth(c); }); if (no.length) return toast('Still tagged “Others”: ' + no.slice(0, 6).map(function (c) { return ref(c.id); }).join(', ') + (no.length > 6 ? ' and ' + (no.length - 6) + ' more' : '') + '. Open and pick the real description, or return them.', true); }
    if (d === 'inctag') {   // v11.2
      var sel = all.filter(function (c) { return ids.indexOf(c.id) >= 0; }), rrs = sel.filter(isRR), done = 0; if (!sel.length) return; if (!rrs.length) return toast('Only re-raised concerns can get this tagging. None of the selected concerns was re-raised.', true);
      if (!confirm('Tag ' + rrs.length + ' re-raised concern(s) as “' + INC_TAG + '”? Every date in them is changed.' + (sel.length > rrs.length ? ' The other ' + (sel.length - rrs.length) + ' selected were not re-raised, so they are skipped.' : ''))) return;
      try { await run('Saving ' + rrs.length + '…', async function () { for (var j = 0; j < rrs.length; j++) if (await setIncTag(rrs[j], effItems(rrs[j]).map(function (x) { return x.d; }))) done++; }); } catch (er) {}
      flash('✓ ' + done + ' concern(s) tagged <b>' + e(INC_TAG) + '</b>.'); return route();
    }
    if (d === 'return' && !confirm('Return the selected concerns?')) return;
    if (d === 'delete') {
      if (!confirm('Delete ' + ids.length + ' concern(s)? They are removed for the stations too, with their history. This cannot be undone.')) return;
      await run('Deleting ' + ids.length + '…', async function () { must(await sb.from('concerns').delete().in('id', ids)); });
      flash('🗑 ' + ids.length + ' concern(s) deleted.'); return route();
    }
    await run('Saving ' + ids.length + '…', async function () { for (var i = 0; i < ids.length; i++) {
      var upd = { status: d === 'validate' ? 'Validated' : 'Returned', admin_note: note || null, reviewed_by: S.me.id, reviewed_at: new Date().toISOString() }; if (d === 'validate' && $('#bhr', pg).value.trim()) upd.hr_note = $('#bhr', pg).value.trim().slice(0, 500);
      must(await sb.from('concerns').update(upd).eq('id', ids[i]));
      await logAct(ids[i], d === 'validate' ? 'Validated' : 'Returned', note); } });
    flash(ids.length + ' concern(s) ' + (d === 'validate' ? 'validated' : 'returned') + '.'); route();
  }; });
};

/* ================= HR layout + Excel (HR's format: No., Company, Name, Station, Date(s), Description, Payroll Cut-Off, Notes) ================= */
var HR_CODE = { FGI: 'FGI', RBI: 'FAF', RAI: 'QEC', RMI: 'SUC', ASF: 'AFC', RGI: 'TCC', RASI: 'JSC', REPI: 'TFC', FFC: 'FFC', FFFCI: 'FFFCI' };
function hrStation(c) {   // HR writes the station as "49-Sta. Maria - QEC" (number-name - company's new code)
  var n = place(c), m = String(n).match(/^\s*(\d+)\s*-\s*(.*?)\s*-\s*([A-Za-z]+)\s*$/); if (!m) return n;
  return m[1] + '-' + m[2] + ' - ' + (HR_CODE[m[3].toUpperCase()] || m[3].toUpperCase());
}
function hrRows(rows) {
  return rows.map(function (c) { var it = effItems(c), pp = payOf(c), hk = hdiOf(c);
    return { id: c.id, ref: ref(c.id), group: grpOf(c), hdi: hk, company: c.seg === 'HO' ? 'Head Office' : (hdiName(hk) !== hk ? hdiName(hk) : c.company), name: c.emp_name, station: c.seg === 'HO' ? place(c) : hrStation(c),
      date: it.map(function (x) { return dshort(x.d); }).join('\n'), desc: descText(c), cutoff: hrCut(pp[0], pp[1]), pay: pp[0], payEnd: pp[1], raised: c.cutoff,
      notes: [c.hr_note || '', c.reraise_count ? 'Re-raised by the ' + (c.seg === 'HO' ? 'user' : 'station') + (c.reraise_count > 1 ? ' ×' + c.reraise_count : '') : ''].filter(Boolean).join(' · '), outcome: c.outcome, amount: c.amount, remarks: c.hr_remarks, test: isTestC(c) }; });
}
function sortHR(rows) {   // HR's order (same as the Excel HR receives): HDI code → this cut-off's payroll first → station → name
  function cmp(a, b) { return a < b ? -1 : a > b ? 1 : 0; }
  return rows.sort(function (a, b) { var ha = hdiOf(a), hb = hdiOf(b), ca = payOf(a)[0] === a.cutoff ? 0 : 1, cb = payOf(b)[0] === b.cutoff ? 0 : 1;
    return (hdiRank(ha) - hdiRank(hb)) || cmp(ha, hb) || (ca - cb) || cmp(a.seg === 'HO' ? place(a) : hrStation(a), b.seg === 'HO' ? place(b) : hrStation(b)) || cmp(String(a.emp_name).toLowerCase(), String(b.emp_name).toLowerCase()) || cmp(String(payOf(a)[0]), String(payOf(b)[0])); });
}
async function hrExcel(H) {
  await needXLSX();
  var head = ['No.', 'Company', 'Name', H.seg === 'HO' ? 'Department' : 'Station', 'Date(s) of Concern', 'Description of Concern', 'Payroll Cut-Off', 'Notes '];
  if (H.withResult) head = head.concat(['HR Result', 'Amount for Add-Back', 'HR Remarks']);
  var BD = { style: 'thin', color: { rgb: '000000' } }, BOX = { top: BD, bottom: BD, left: BD, right: BD };
  var HS = { font: { name: 'Calibri', sz: 11, color: { rgb: '000000' } }, fill: { patternType: 'solid', fgColor: { rgb: 'FFFF00' } }, alignment: { horizontal: 'center', vertical: 'center', wrapText: true }, border: BOX };
  function body(c) { return { font: { name: 'Calibri', sz: 11 }, alignment: { horizontal: [0, 4, 6].indexOf(c) >= 0 ? 'center' : 'left', vertical: 'center', wrapText: true }, border: BOX }; }
  function sheet(rows) {
    var aoa = [head].concat(rows.map(function (r, i) { var a = [i + 1, r.company, r.name, r.station, r.date, r.desc, r.cutoff, r.notes || null]; if (H.withResult) a = a.concat([r.outcome || '', r.amount !== null && r.amount !== '' && r.amount !== undefined ? +r.amount : '', r.remarks || '']); return a; }));
    var ws = XLSX.utils.aoa_to_sheet(aoa);
    for (var R = 0; R < aoa.length; R++) for (var C = 0; C < head.length; C++) { var ad = XLSX.utils.encode_cell({ r: R, c: C }); if (!ws[ad]) ws[ad] = { t: 's', v: '' }; ws[ad].s = R ? body(C) : HS; if (R && C === 9 && ws[ad].t === 'n') ws[ad].z = '₱#,##0.00'; }
    ws['!cols'] = [{ wch: 13 }, { wch: 27.3 }, { wch: 38.6 }, { wch: 23.3 }, { wch: 20.2 }, { wch: 46.1 }, { wch: 13 }, { wch: 54.4 }, { wch: 18 }, { wch: 16 }, { wch: 30 }];
    ws['!rows'] = aoa.map(function (r, i) { if (!i) return {}; var n = Math.max.apply(null, r.map(function (v) { return v === null ? 1 : String(v).split('\n').length; })); return n > 1 ? { hpt: 14.4 * n } : {}; });   // like HR's file: 14.4 pt per line
    ws['!autofilter'] = { ref: XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: aoa.length - 1, c: head.length - 1 } }) }; return ws;
  }
  var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, sheet(H.rows), 'Sheet1');
  // one sheet only (Sheet1), exactly like the file HR receives
  var a0 = D(H.s), b0 = D(H.e), nm = (H.grp ? H.grp.replace(/\W+/g, '') + '_' : '') + p2(a0.getDate()) + MON[a0.getMonth()] + '-' + p2(b0.getDate()) + MON[b0.getMonth()] + '_' + b0.getFullYear() + '_Payroll_Concerns';
  XLSX.writeFile(wb, (H.prog === 'CAPAREL' ? '' : H.prog.replace(/\W+/g, '_') + '_') + nm + (H.withResult ? '_with_HR_results' : '') + '.xlsx');
}

/* ================= Endorsed to HR (validated) → Submit to HR ================= */
/* v11.3: search inside “Endorsed to HR”. It only hides rows on the screen: the Excel and “Submit to HR” always cover the whole list, so both are hidden while searching */
function eqText(c) {
  var hk = hdiOf(c), t = [ref(c.id), c.emp_id, c.emp_name, c.position, hk, hdiName(hk), c.company, grpOf(c), place(c), c.seg === 'HO' ? '' : hrStation(c), c.hr_note, c.reraise_count ? 'reraised re-raised' : ''];
  effItems(c).forEach(function (x) { t.push(mdy(x.d), x.d, x.desc); });
  return eqNorm(t.filter(Boolean).join(' '));
}
function eqNorm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9₱]+/g, ' ').replace(/\b0(\d)\b/g, '$1').replace(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]* (\d{1,2})\b/g, '$1$2').trim(); }   // “Dec 05” = “dec 5”; Ñ = n
function endorseSearch(pg, rows, all, cutOf, incT) {
  var f = $('#eqf', pg), info = $('#eqi', pg), trs = $$('tr[data-eq]', pg), heads = $$('tr.gh-hdi', pg), here = {}, tx = rows.map(eqText), other = null, tm;
  rows.forEach(function (c) { here[c.id] = 1; });
  function hit(t, w) { return w.every(function (x) { return /^([a-z]{3})?\d{1,2}$/.test(x) ? (' ' + t + ' ').indexOf(' ' + x + ' ') >= 0 : t.indexOf(x) >= 0; }); }   // short numbers and dates: exact
  function apply() {
    var raw = f.q.value.trim(), q = eqNorm(raw), w = q ? q.split(' ') : [], n = 0;
    trs.forEach(function (tr) { var ok = !w.length || hit(tx[+tr.dataset.eq], w); tr.hidden = !ok; if (ok) n++; });
    heads.forEach(function (hd) { var k = 0, z = hd.nextElementSibling; while (z && !z.classList.contains('gh-hdi')) { if (!z.hidden) k++; z = z.nextElementSibling; } hd.hidden = !k; $('em', hd).textContent = k; });
    $$('.eqh', pg).forEach(function (x) { x.hidden = !!w.length; }); $('#eqx', pg).hidden = !w.length; $('.hrt', pg).closest('.card').hidden = !n;
    var h = '';
    if (w.length) {
      other = other || all.filter(function (c) { return !here[c.id]; }).map(function (c) { return { c: c, t: eqText(c) }; });
      var by = {}; other.forEach(function (o) { if (hit(o.t, w)) { var k = o.c.prog + '|' + o.c.cutoff; by[k] = (by[k] || 0) + 1; } });
      h = '<div class="alert ' + (n ? 'info' : 'warn') + ' small">' + (n ? '<b>' + n + ' of ' + rows.length + '</b> concern' + (rows.length === 1 ? '' : 's') + ' found. Clear the search to download the Excel or submit to HR.' : 'No concern here matches <b>“' + e(raw) + '”</b>.') +
        (Object.keys(by).length ? '<div class="eqo"><b>Also found in:</b>' + Object.keys(by).map(function (k) { var x = cutOf({ prog: k.split('|')[0], cutoff: k.split('|')[1] }); return '<a href="#/endorse' + qs({ prog: x.prog, cut: x.cutoff, test: incT ? 1 : '', q: raw }) + '">' + e(PROGS[x.prog]) + ' · ' + e(plabel(x.cutoff, x.end)) + ' <b>' + by[k] + '</b></a>'; }).join('') + '</div>' : '') + '</div>';
    }
    info.innerHTML = h;
  }
  function keep() { var o = Object.assign({}, S.q, { q: f.q.value.trim() }); S.q.q = o.q; history.replaceState(history.state, '', '#/endorse' + qs(o)); }   // Back returns to the same search
  f.q.oninput = function () { clearTimeout(tm); tm = setTimeout(function () { if (!f.isConnected) return; apply(); keep(); }, 150); };
  f.onsubmit = function (ev) { ev.preventDefault(); clearTimeout(tm); apply(); keep(); };
  $('#eqx', pg).onclick = function () { f.q.value = ''; apply(); keep(); f.q.focus(); };
  apply();
}
PAGES.endorse = async function () {
  var all0 = await fetchAll(function () { return sb.from('concerns').select(LISTCOLS).eq('status', 'Validated'); }), nTest = all0.filter(isTestC).length;
  var incT = S.q.test === '1' || (S.q.test !== '0' && nTest > 0 && nTest === all0.length);   // only Test Station concerns validated → show them (so a test run is visible)
  var all = all0.filter(function (c) { return incT || !isTestC(c); });
  var cuts = {}; all.forEach(function (c) { var k = c.prog + '|' + c.cutoff; cuts[k] = cuts[k] || { prog: c.prog, cutoff: c.cutoff, end: c.cutoff_end, n: 0 }; cuts[k].n++; });
  var keys = Object.keys(cuts).sort(function (a, b) { var o = { CAP: 0, SSCC: 1, HO: 2 }; return (o[cuts[a].prog] - o[cuts[b].prog]) || cuts[a].cutoff.localeCompare(cuts[b].cutoff); });
  var k = S.q.prog + '|' + S.q.cut; if (!cuts[k]) k = keys[0];
  var h = concernsTabs('endorse'), rows = [], hr = [], cur = cuts[k], SG = cur ? (cur.prog === 'HO' ? 'HO' : 'SC') : 'SC';
  if (!cur) h += '<div class="done-box"><div>➜</div><h2>Nothing endorsed to HR yet</h2><p class="muted">Every validated concern goes here right away, by group and payroll cut-off.</p><a class="btn" href="#/validate">Go to Validate →</a></div>';
  else {
    var inCut = all.filter(function (c) { return c.prog === cur.prog && c.cutoff === cur.cutoff; }), EG = S.q.grp || '', egn = {}; inCut.forEach(function (c) { var g0 = grpOf(c) || '—'; egn[g0] = (egn[g0] || 0) + 1; });
    if (EG && !egn[EG]) EG = '';
    rows = sortHR(inCut.filter(function (c) { return !EG || grpOf(c) === EG; })); hr = hrRows(rows);
    var pays = {}, hdis = {}; hr.forEach(function (r) { pays[r.pay] = pays[r.pay] || { s: r.pay, e: r.payEnd, n: 0 }; pays[r.pay].n++; hdis[r.hdi] = (hdis[r.hdi] || 0) + 1; });
    h += '<div class="segtabs"><span class="st-l">Raised in</span>' + keys.map(function (x) { var c = cuts[x]; return '<a href="#/endorse' + qs({ prog: c.prog, cut: c.cutoff, test: incT ? 1 : '' }) + '" class="' + (x === k ? 'on' : '') + '">' + e(PROGS[c.prog]) + ' · ' + e(plabel(c.cutoff, c.end)) + ' <small>' + c.n + '</small></a>'; }).join('') + '</div>' +
      (SG === 'SC' ? grpTabs(egn, inCut.length, EG, function (v) { return '#/endorse' + qs({ prog: cur.prog, cut: cur.cutoff, test: incT ? 1 : '', grp: v }); }) + (EG ? '<div class="alert info small">Showing <b>' + e(EG) + '</b> only — the Excel and “Submit to HR” cover these ' + rows.length + ' concern(s).</div>' : '') : '') +
      (nTest ? '<div class="alert ' + (incT ? 'warn' : 'info') + ' small">' + (incT ? '<b>Test Station concerns are included</b> (for testing). <a href="#/endorse' + qs({ prog: cur.prog, cut: cur.cutoff, test: 0 }) + '">Leave them out</a>' : nTest + ' Test Station concern(s) are left out of HR’s Excel. <a href="#/endorse' + qs({ prog: cur.prog, cut: cur.cutoff, test: 1 }) + '">Include them (for testing)</a>') + '</div>' : '') +
      '<form class="filters eqs" id="eqf" role="search"><input class="inp" type="search" name="q" autocomplete="off" aria-label="Search the endorsed concerns" value="' + e(S.q.q || '') + '" placeholder="Search employee, ID, PC no., station, date, description…"><button class="btn ghost" type="button" id="eqx" hidden>✕ Clear</button></form><div id="eqi" aria-live="polite"></div>' +   // v11.3
      '<div class="hero sm eqh"><div><div class="kick light">' + e(PROGS[cur.prog].toUpperCase()) + ' · PAYROLL CONCERNS RAISED IN</div><h2>' + e(plabel(cur.cutoff, cur.end, true)) + '</h2><p>' + rows.length + ' concern(s) endorsed to HR, ready to submit · ' + Object.keys(hdis).length + ' HDI code(s) · ' + Object.keys(pays).length + ' payroll cut-off(s)' + (SG === 'SC' ? ' · ' + GROUPS.map(function (g) { return g + ' ' + hr.filter(function (r) { return r.group === g; }).length; }).join(' &nbsp; ') : '') + '</p>' +
      '<div class="paychips">' + Object.keys(pays).sort().reverse().map(function (p0) { return '<span>Payroll ' + e(plabel(pays[p0].s, pays[p0].e)) + ' <b>' + pays[p0].n + '</b></span>'; }).join('') + '</div></div></div>' +
      '<div class="steps3 eqh"><div class="stp"><span>1</span><div><b>Download the Excel for HR</b><p class="muted small">Same file HR receives: one sheet with No., Company, Name, Station, Date(s) of Concern, Description of Concern, Payroll Cut-Off, Notes — one row per employee per payroll cut-off, by HDI code (this cut-off first), then station.</p><button class="btn" type="button" id="xl">⬇ Excel for HR</button></div></div>' +
      '<div class="stp"><span>2</span><div><b>Send it to HR</b><p class="muted small">Email or upload it the usual way.</p></div></div>' +
      '<div class="stp"><span>3</span><div><b>Mark as submitted</b><p class="muted small">Moves these concerns to “Submitted to HR” so stations see it. Then enter HR’s results there.</p><input class="inp" id="enote" placeholder="Note (optional), e.g. sent to HR ' + e(md(today())) + '"><button class="btn green" type="button" id="done">✓ Submitted to HR</button></div></div></div>' +
      '<div class="card flush"><div class="tw"><table class="t hrt"><thead><tr><th>No.</th><th>Company</th><th>Name</th><th>' + (SG === 'SC' ? 'Station' : 'Department') + '</th><th>Date(s) of Concern</th><th>Description of Concern</th><th>Payroll Cut-Off</th><th>Notes</th></tr></thead><tbody>' +
      hr.map(function (r, i) { var nh = i === 0 || hr[i - 1].hdi !== r.hdi; return (nh ? '<tr class="gh-hdi"><td colspan="8"><span class="hdi">' + e(r.hdi) + '</span><b>' + e(r.company) + '</b><em>' + hr.filter(function (z) { return z.hdi === r.hdi; }).length + '</em></td></tr>' : '') + '<tr class="rowlink' + (r.test ? ' is-test' : '') + '" data-eq="' + i + '" data-href="#/view?id=' + r.id + '"><td>' + (i + 1) + '</td><td>' + e(r.company) + '</td><td><b>' + e(r.name) + '</b>' + (SG === 'SC' ? '<small>' + e(r.group) + '</small>' : '') + '</td><td>' + e(r.station) + '</td><td class="ml">' + e(r.date) + '</td><td class="ml">' + e(r.desc) + '</td><td class="nowrap"><span class="paypill' + (r.pay === r.raised ? '' : ' old') + '">' + e(r.cutoff) + '</span></td><td><small class="clip">' + e(String(r.notes).slice(0, 120)) + '</small></td></tr>'; }).join('') + '</tbody></table></div></div>';
  }
  var pg = await page('Payroll Concerns', 'Endorsed to HR · download the Excel and submit to HR', h);
  if (!cur) return;
  endorseSearch(pg, rows, all, function (c) { return cuts[c.prog + '|' + c.cutoff]; }, incT);   // v11.3
  var gotXl = false;
  function mkXl() { gotXl = true; return run('Making the Excel…', function () { return hrExcel({ rows: hr, seg: SG, prog: PROGS[cur.prog], s: cur.cutoff, e: cur.end, cutLong: plabel(cur.cutoff, cur.end, true), grp: EG }); }); }
  $('#xl', pg).onclick = mkXl;
  $('#done', pg).onclick = async function () {
    if (!confirm('Mark these ' + rows.length + ' concern(s) as submitted to HR?' + (gotXl ? '' : '\n\nThe Excel for HR will be downloaded too.'))) return;
    if (!gotXl) await mkXl();
    var bid;
    await run('Saving…', async function () {
      var b = must(await sb.from('batches').insert({ seg: SG, prog: cur.prog, cutoff: cur.cutoff, rows_count: rows.length, note: ((EG ? EG + ' · ' : '') + $('#enote', pg).value.trim()).trim(), created_by: S.me.id }).select('id').single()); bid = b.id;
      var ids = rows.map(function (c) { return c.id; });
      for (var i = 0; i < ids.length; i += 200) must(await sb.from('concerns').update({ status: 'Endorsed', batch_id: bid }).in('id', ids.slice(i, i + 200)));
      var logs = ids.map(function (x) { return { concern_id: x, user_id: S.me.id, who: S.me.name || S.me.email, action: 'Submitted to HR', note: 'Batch #' + bid + ' · ' + PROGS[cur.prog] + ' cut-off ' + plabel(cur.cutoff, cur.end, true) }; });
      for (var j = 0; j < logs.length; j += 300) must(await sb.from('concern_log').insert(logs.slice(j, j + 300), { defaultToNull: false }));
    });
    flash('<b>✓ ' + rows.length + ' concern(s) submitted to HR</b> — ' + e(PROGS[cur.prog]) + ' cut-off ' + e(plabel(cur.cutoff, cur.end, true)) + '. They now see “Submitted to HR”. When HR replies, enter the results here.');
    go('batch', { id: bid });
  };
};

/* ================= Endorsed batches ================= */
PAGES.batches = async function () {
  var b = must(await sb.from('batches').select('*').order('created_at', { ascending: false })) || [];
  var rows = b.length ? await fetchAll(function () { return sb.from('concerns').select('batch_id,outcome,amount').in('batch_id', b.map(function (x) { return x.id; })); }) : [];
  var tot = { n: 0, done: 0, amt: 0 };
  b.forEach(function (x) { var r = rows.filter(function (c) { return c.batch_id === x.id; }); x.done = r.filter(function (c) { return c.outcome; }).length; x.wa = r.filter(function (c) { return c.outcome === 'With Add-back'; }); x.na = r.filter(function (c) { return c.outcome === 'No Add-back'; }).length; x.cp = r.filter(function (c) { return c.outcome === 'Complete Payment'; }).length; x.amt = x.wa.reduce(function (t, c) { return t + (+c.amount || 0); }, 0); tot.n += x.rows_count; tot.done += x.done; tot.amt += x.amt; });
  var h = concernsTabs('batches') + '<div class="hi-cta"><div><b>HR sent back the results?</b><span>Import HR’s Excel once. It fills the amounts, results and notes here, and saves the list in the Add-back Report.</span></div><a class="btn red" href="#/hrimport">⬆ Import HR results</a></div><div class="kpis k4">' + kpi('Batches', b.length) + kpi('Concerns submitted', tot.n) + kpi('With HR result', tot.done) + kpi('Add-back total', peso(tot.amt)) + '</div>' + (b.length ? '' : '<div class="empty">Nothing submitted to HR yet.</div>') + '<div class="tlist">' +
    b.map(function (x) { var pct = x.rows_count ? Math.round(x.done / x.rows_count * 100) : 0; return '<a class="card bcard b-' + x.prog.toLowerCase() + '" href="#/batch?id=' + x.id + '"><div class="bc-l"><div class="kick">' + e(PROGS[x.prog]) + ' · PAYROLL CONCERNS FOR</div><h3>' + e(plabelOf(x.prog, x.cutoff, true)) + '</h3><p class="muted small">Batch #' + x.id + ' · submitted ' + e(dtime(x.created_at)) + (x.note ? ' · ' + e(x.note) : '') + '</p></div><div class="bc-n"><b>' + x.rows_count + '</b><span>concerns</span></div>' +
      '<div class="bc-r"><div class="prog"><i style="width:' + pct + '%"></i></div><small>' + x.done + '/' + x.rows_count + ' HR results in</small><div class="chips-s">' + (x.wa.length ? '<span class="badge oa">' + x.wa.length + ' add-back · ' + peso(x.amt) + '</span>' : '') + (x.na ? '<span class="badge on">' + x.na + ' no add-back</span>' : '') + (x.cp ? '<span class="badge oc">' + x.cp + ' complete</span>' : '') + '</div></div></a>'; }).join('') + '</div>';
  await page('Payroll Concerns', 'Submitted to HR · update the HR results (add-back)', h);
};
PAGES.batch = async function () {
  var id = +S.q.id, b = must(await sb.from('batches').select('*').eq('id', id).maybeSingle());
  if (!b) { flash('Batch not found.', 'bad'); return go('batches'); }
  var rows = sortHR(await fetchAll(function () { return sb.from('concerns').select(LISTCOLS).eq('batch_id', id); })), hr = hrRows(rows);
  var h = concernsTabs('batches') + '<div class="vtop"><p class="muted">Submitted to HR ' + e(dtime(b.created_at)) + ' · ' + rows.length + ' concern(s)' + (b.note ? ' · ' + e(b.note) : '') + '</p><div class="row"><a class="btn red" href="#/hrimport?b=' + id + '">⬆ Import HR results</a><button class="btn" type="button" id="xl">⬇ Excel for HR</button><a class="btn ghost" href="#/batches">← All batches</a></div></div>' +
    '<div class="alert info">When HR replies, click <b>Import HR results</b>. One import fills everything here and in the Add-back Report. You can also type or correct a result here — <b>With Add-back</b> (with amount), <b>No Add-back</b> (with HR’s remarks) or <b>Complete Payment</b> — then <b>Save results</b>. Stations see the result right away.</div>' +
    '<div class="card flush"><div class="tw"><table class="t otab"><thead><tr><th>No.</th><th>Name</th><th>' + (b.seg === 'SC' ? 'Station' : 'Department') + '</th><th>Date(s)</th><th>Description of Concern</th><th style="min-width:170px">HR result</th><th style="min-width:110px">Amount</th><th style="min-width:180px">HR remarks</th></tr></thead><tbody>' +
    hr.map(function (r, i) { return '<tr data-id="' + r.id + '"><td><a href="#/view?id=' + r.id + '">' + (i + 1) + '</a></td><td><b>' + e(r.name) + '</b><small>' + e(r.ref) + '</small></td><td>' + e(r.station) + (b.seg === 'SC' ? '<small>' + e(r.group) + '</small>' : '') + '</td><td class="ml">' + e(r.date) + '</td><td class="ml">' + e(r.desc) + '<small>Payroll ' + e(r.cutoff) + '</small></td>' +
      '<td><select class="inp sm osel"><option value="">— waiting —</option>' + OUTCOMES.map(function (o) { return '<option' + (r.outcome === o ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></td>' +
      '<td><input class="inp sm oamt" inputmode="decimal" value="' + (r.amount !== null && r.amount !== undefined ? (+r.amount).toFixed(2) : '') + '" placeholder="0.00"></td><td><input class="inp sm orem" value="' + e(r.remarks || '') + '" placeholder="HR remarks"></td></tr>'; }).join('') + '</tbody></table></div></div>' +
    '<div class="actbar"><button class="btn ghost danger" type="button" id="undo">Undo submission</button><button class="btn red big" type="button" id="save">Save results</button></div>';
  var pg = await page('Batch #' + id + ' · ' + plabelOf(b.prog, b.cutoff, true), 'Submitted to HR · ' + PROGS[b.prog], h);
  $$('.otab tbody tr', pg).forEach(function (tr) { var s = $('.osel', tr), a = $('.oamt', tr); function f() { a.disabled = s.value !== 'With Add-back'; tr.className = 'o-' + (s.value || 'none').replace(/\s/g, '').toLowerCase(); } s.onchange = f; f(); });
  $('#xl', pg).onclick = function () { run('Making the Excel…', function () { var ce = rows.length ? rows[0].cutoff_end : period(b.prog, b.cutoff)[1]; return hrExcel({ rows: hr, seg: b.seg, prog: PROGS[b.prog], s: b.cutoff, e: ce, cutLong: plabel(b.cutoff, ce, true), withResult: true }); }); };
  $('#save', pg).onclick = async function () {
    var n = 0;
    await run('Saving results…', async function () {
      var trs = $$('.otab tbody tr', pg);
      for (var i = 0; i < trs.length; i++) {
        var tr = trs[i], cid = +tr.dataset.id, old = rows.filter(function (c) { return c.id === cid; })[0], out = $('.osel', tr).value, amtv = $('.oamt', tr).value.replace(/[₱,\s]/g, ''), rem = $('.orem', tr).value.trim().slice(0, 255);
        var amt = out === 'With Add-back' && amtv !== '' && !isNaN(+amtv) ? +(+amtv).toFixed(2) : null;
        if (old.outcome === out && (old.amount === null ? null : +old.amount) === amt && (old.hr_remarks || '') === rem) continue;
        must(await sb.from('concerns').update({ outcome: out, amount: amt, hr_remarks: rem }).eq('id', cid));
        await logAct(cid, 'HR result: ' + (out || 'cleared'), ((amt !== null ? peso(amt) + ' ' : '') + rem).trim()); n++;
      }
    });
    flash(n + ' HR result(s) saved. Stations see them on their concerns.'); route();
  };
  $('#undo', pg).onclick = async function () {
    if (rows.some(function (c) { return c.outcome; })) return toast('Clear the HR results first.', true);
    if (!confirm('Undo this submission? The concerns go back to Endorsed to HR.')) return;
    await run('Undoing…', async function () { must(await sb.from('concerns').update({ status: 'Validated', batch_id: null }).eq('batch_id', id)); for (var i = 0; i < rows.length; i++) await logAct(rows[i].id, 'Submission to HR undone'); must(await sb.from('batches').delete().eq('id', id)); });
    flash('Submission undone. The concerns are back in Endorsed to HR.'); go('endorse', { prog: b.prog, cut: b.cutoff });
  };
};

/* ================= Cut-offs & deadlines ================= */
function toLocalInput(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + 'T' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
PAGES.deadlines = async function () {
  var g = DLGROUPS[S.q.g] ? S.q.g : 'CAP', cuts = (S.cuts || []).filter(function (c) { return c.grp === g; }).sort(function (a, b) { return b.start_d.localeCompare(a.start_d); });
  var rows = await fetchAll(function () { return sb.from('concerns').select('prog,cutoff').in('prog', DLGROUPS[g]); }), cnt = {}; rows.forEach(function (c) { cnt[c.cutoff] = (cnt[c.cutoff] || 0) + 1; });
  function stat(c) { var n = Date.now(), o = new Date(c.opens_at).getTime(), x = new Date(c.closes_at).getTime(); return n < o ? ['b-draft', 'Opens later'] : n <= x ? ['b-validated', 'Open now'] : ['b-rejected', 'Closed']; }
  var open = cuts.filter(cutOpenNow);
  var h = '<div class="segtabs big"><a href="#/deadlines?g=CAP" class="' + (g === 'CAP' ? 'on' : '') + '">CAPAREL</a><a href="#/deadlines?g=SH" class="' + (g === 'SH' ? 'on' : '') + '">SSCC &amp; Head-Office Employees</a></div>' +
    '<div class="alert ' + (open.length ? 'ok' : 'warn') + '">' + (open.length ? 'Open now for ' + e(DLGROUP_NAME[g]) + ': <b>' + open.map(function (c) { return e(plabel(c.start_d, c.end_d, true)) + '</b> until <b>' + e(tshort(new Date(c.closes_at))); }).join('</b>; <b>') + '</b>. New concerns go to this cut-off.' : '<b>No cut-off is open for ' + e(DLGROUP_NAME[g]) + '.</b> Stations' + (g === 'SH' ? ' and Head-Office users' : '') + ' cannot raise concerns until you open one below.') + '</div>' +
    '<form class="card" id="nc"><h3>+ Add a cut-off · ' + e(DLGROUP_NAME[g]) + '</h3><p class="muted small">You decide the cut-off and when raising opens and closes.</p><div class="cutform">' +
    '<label>Cut-off from<input class="inp" type="date" name="s" required></label><label>Cut-off to<input class="inp" type="date" name="e" required></label>' +
    '<label>Open for concerns from<input class="inp" type="datetime-local" name="o" value="' + toLocalInput(new Date()) + '" required></label><label>Deadline (closes)<input class="inp" type="datetime-local" name="c" required></label><button class="btn red">Add cut-off</button></div></form>' +
    '<div class="card flush"><div class="ch pad"><h3>' + e(DLGROUP_NAME[g]) + ' cut-offs</h3><span class="muted small">' + cuts.length + ' set</span></div>' +
    (cuts.length ? '<div class="tw"><table class="t dl"><thead><tr><th>Cut-off from</th><th>Cut-off to</th><th>Opens</th><th>Deadline (closes)</th><th>Status</th><th class="c">Raised</th><th></th></tr></thead><tbody>' +
      cuts.map(function (c) { var st = stat(c); return '<tr data-id="' + c.id + '"><td><input class="inp sm" type="date" name="s" value="' + c.start_d + '"></td><td><input class="inp sm" type="date" name="e" value="' + c.end_d + '"></td><td><input class="inp sm" type="datetime-local" name="o" value="' + toLocalInput(new Date(c.opens_at)) + '"></td><td><input class="inp sm" type="datetime-local" name="c" value="' + toLocalInput(new Date(c.closes_at)) + '"></td>' +
        '<td><span class="badge ' + st[0] + '">' + st[1] + '</span></td><td class="c" data-l="Raised ">' + (cnt[c.start_d] || 0) + '</td><td class="nowrap"><button class="btn sm" type="button" data-save="' + c.id + '">Save</button> ' + (cnt[c.start_d] ? '' : '<button class="btn sm ghost danger" type="button" data-del="' + c.id + '">Delete</button>') + (st[1] === 'Open now' ? ' <button class="btn sm ghost" type="button" data-close="' + c.id + '">Close now</button>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div>'
      : '<div class="empty">No cut-off yet. Add the first one above.</div>') + '</div>';
  var pg = await page('Cut-offs & Deadlines', 'Set by hand: the cut-off, when it opens and when it closes', h);
  function vals(el) { return { s: $('[name=s]', el).value, e: $('[name=e]', el).value, o: $('[name=o]', el).value, c: $('[name=c]', el).value }; }
  function check(v) { if (!v.s || !v.e || !v.o || !v.c) return 'Fill in all four fields.'; if (v.e < v.s) return 'The cut-off “to” date is before the “from” date.'; if (new Date(v.c) <= new Date(v.o)) return 'The deadline must be after the opening time.'; return ''; }
  async function done(msg) { await loadBasics(); flash(msg); route(); }
  $('#nc', pg).onsubmit = async function (ev) { ev.preventDefault(); var v = vals(ev.target), bad = check(v); if (bad) return toast(bad, true);
    if (cuts.some(function (c) { return c.start_d === v.s; })) return toast('A cut-off starting ' + md(v.s) + ' already exists. Edit it in the list.', true);
    try { await run('Saving…', async function () { must(await sb.from('cutoffs').insert({ grp: g, start_d: v.s, end_d: v.e, opens_at: new Date(v.o).toISOString(), closes_at: new Date(v.c).toISOString() })); }); done('Cut-off ' + e(plabel(v.s, v.e, true)) + ' added.'); } catch (er) {} };
  $$('[data-save]', pg).forEach(function (b) { b.onclick = async function () { var tr = b.closest('tr'), v = vals(tr), bad = check(v), c0 = cuts.filter(function (c) { return c.id === +b.dataset.save; })[0]; if (bad) return toast(bad, true);
    if (cnt[c0.start_d] && v.s !== c0.start_d) return toast('Concerns are already filed in this cut-off, so its start date cannot change. You can still change the end date and the times.', true);
    try { await run('Saving…', async function () { must(await sb.from('cutoffs').update({ start_d: v.s, end_d: v.e, opens_at: new Date(v.o).toISOString(), closes_at: new Date(v.c).toISOString() }).eq('id', c0.id)); }); done('Cut-off saved.'); } catch (er) {} }; });
  $$('[data-del]', pg).forEach(function (b) { b.onclick = async function () { if (!confirm('Delete this cut-off?')) return; try { await run('Deleting…', async function () { must(await sb.from('cutoffs').delete().eq('id', +b.dataset.del)); }); done('Cut-off deleted.'); } catch (er) {} }; });
  $$('[data-close]', pg).forEach(function (b) { b.onclick = async function () { if (!confirm('Close this cut-off now? Stations can no longer raise concerns in it.')) return; try { await run('Saving…', async function () { must(await sb.from('cutoffs').update({ closes_at: new Date().toISOString() }).eq('id', +b.dataset.close)); }); done('Cut-off closed.'); } catch (er) {} }; });
};

/* ================= Attendance processed (upload) ================= */
/* v10.3: live search of the HR Attendance (results roll up while typing) + download per person / the whole result */
function attSearchHTML(sq, found, heads) {
  var ps = attGroups(found);
  return !ps.length ? '<p class="muted">No CAPAREL matches “' + e(sq) + '” in the uploaded weeks.</p>' : '<div class="row spread as-top"><span class="muted small">' + ps.length + ' employee' + (ps.length > 1 ? 's' : '') + ' · ' + found.length + ' day(s)' + (found.length >= 400 ? ' · first 400 days — type more to narrow' : '') + '</span><button class="btn sm red" type="button" id="asdl">👁 View / Download all results</button></div>' +
    ps.map(function (p) { return attCard(p, heads, '<button class="btn sm ghost" type="button" data-pdl="' + e(p.emp_id) + '">👁 View / Download</button>'); }).join('');
}
async function attSearchRun(sq) {
  var pat = '%' + sq.replace(/[%,()]/g, ' ').trim() + '%';
  return must(await sb.from('attendance').select(ATT_SEL).or('name.ilike.' + pat + ',emp_id.ilike.' + pat).order('name').order('d', { ascending: false }).limit(400)) || [];
}
PAGES.attupload = async function () {
  var weeks = must(await sb.from('att_weeks').select('*').order('week', { ascending: false })) || [], sq = (S.q.q || '').trim();
  var srch = '<div class="card"><h3>🔍 Search a CAPAREL</h3><form class="filters" id="asf" style="margin:0"><input class="inp" type="search" name="q" value="' + e(sq) + '" placeholder="Type a name or employee ID — results show while you type" aria-label="Search a CAPAREL" autocomplete="off"><span class="muted small" id="asn"></span></form><div id="asres"></div></div>';
  var h = srch + '<div class="card upl"><h3>Import this week’s HR Attendance Summary Processed</h3><p class="muted">Upload HR’s file (for example <i>Attendance for October 18 – 24, 2026.xlsx</i>). The sheet with <b>Employee, Employee Name, Location, Target Date, Card In, Card Out</b> is read, with all its columns. When a CAPAREL station raises a concern and picks an employee, it sees that employee’s full attendance summary from this file, with the concern dates highlighted. Uploading the same week again replaces it.</p>' +
    '<label class="drop" id="attdrop"><input type="file" id="attfile" accept=".xlsx,.xls,.csv"><span class="di">⬆</span><b>Choose the Excel file</b><small>or drop it here</small></label><div id="attinfo" class="muted small"></div><div class="row"><button class="btn red" id="attgo" type="button" disabled>Upload &amp; publish</button><div class="progress hidden" id="attprog"><i></i></div></div></div>' +
    '<div class="card flush"><div class="tw"><table class="t"><thead><tr><th>Week</th><th class="c">Rows</th><th>Uploaded</th><th>Status</th><th></th></tr></thead><tbody>' +
    (weeks.length ? weeks.map(function (w) { return '<tr><td><b>' + e(plabel(w.week, w.week_end, true)) + '</b>' + (w.sample ? ' <span class="badge tst">Sample · Test Station only</span>' : '') + '<small>' + e(w.file_name) + '</small></td><td class="c">' + (w.rows_count || 0).toLocaleString() + '</td><td>' + e(dtime(w.uploaded_at)) + '</td><td>' + (w.published ? '<span class="badge b-validated">Shown to stations</span>' : '<span class="badge b-draft">Hidden</span>') + '</td><td class="nowrap"><button class="btn sm ghost" type="button" data-wdl="' + w.week + '" title="View this week by station or person, then download as JPG, PDF or Excel">👁 View / Download</button> <button class="btn sm ghost" data-tg="' + w.week + '" data-p="' + (w.published ? 1 : 0) + '">' + (w.published ? 'Hide' : 'Show') + '</button> <button class="btn sm ghost danger" data-rm="' + w.week + '">Remove</button></td></tr>'; }).join('') : '<tr><td colspan="5" class="empty">No week uploaded yet.</td></tr>') +
    '</tbody></table></div></div><div class="card row spread"><div><b>Test Station sample</b><p class="muted small" style="margin:2px 0 0">Puts example HR Attendance Processed (last 2 weeks and the weeks of its concerns) on the Test Station’s 3 CAPAREL employees, so you can see how it looks in a concern. Only the Test Station sees the sample weeks.</p></div><button class="btn" type="button" id="tsamp">↻ Reload Test Station sample</button></div><form class="row muted small" id="keepf">Keep the latest <input class="inp sm" style="width:70px" type="number" name="keep" min="4" max="52" value="' + e(S.set.att_keep || 10) + '"> weeks (older weeks are removed to save space). <button class="btn sm ghost">Save</button></form>';
  var pg = await page('HR Attendance Summary Processed', 'CAPAREL · weekly from HR (HDI)', h);
  var asf = $('#asf', pg), asres = $('#asres', pg), astm = null, asSeq = 0, asRows = [];
  async function asGo() {
    var q0 = asf.q.value.trim(), my = ++asSeq;
    try { history.replaceState(null, '', '#/attupload' + qs({ q: q0 })); } catch (x) {}
    if (q0.length < 2) { asres.innerHTML = q0 ? '<p class="muted small">Type at least 2 letters…</p>' : ''; $('#asn', pg).textContent = ''; asRows = []; return; }
    $('#asn', pg).textContent = 'Searching…';
    var r = await attSearchRun(q0); if (my !== asSeq) return;
    var hds = await attHeads(r.map(function (z) { return z.week; })); if (my !== asSeq) return;
    asRows = r; asres.innerHTML = attSearchHTML(q0, r, hds); $('#asn', pg).textContent = '';
    var all = $('#asdl', asres); if (all) all.onclick = function () { attView({ title: 'Search “' + q0 + '”', sub: 'all uploaded weeks', wkTag: 'search', rows: asRows }); };
    $$('[data-pdl]', asres).forEach(function (b) { b.onclick = function () { attView({ title: 'Search “' + q0 + '”', sub: 'all uploaded weeks', wkTag: 'search', rows: asRows, person: b.dataset.pdl }); }; });
  }
  asf.onsubmit = function (ev) { ev.preventDefault(); clearTimeout(astm); asGo(); };
  asf.q.oninput = function () { clearTimeout(astm); astm = setTimeout(asGo, 300); };
  if (sq) asGo();
  $$('[data-wdl]', pg).forEach(function (b) { b.onclick = function () {
    var w = weeks.filter(function (x) { return x.week === b.dataset.wdl; })[0];
    attView({ title: 'Week ' + plabel(w.week, w.week_end, true), sub: 'HR Attendance Processed', wkTag: w.week, load: function (stId) { return fetchAll(function () { var q1 = sb.from('attendance').select(ATT_SEL).eq('week', w.week); if (stId) q1 = q1.eq('station_id', stId); return q1.order('station_id').order('name').order('d'); }); } });
  }; });
  $$('[data-tg]', pg).forEach(function (b) { b.onclick = async function () { await run('Saving…', async function () { must(await sb.from('att_weeks').update({ published: b.dataset.p !== '1' }).eq('week', b.dataset.tg)); }); route(); }; });
  $$('[data-rm]', pg).forEach(function (b) { b.onclick = async function () { if (!confirm('Remove this week’s attendance?')) return; await run('Removing…', async function () { must(await sb.from('att_weeks').delete().eq('week', b.dataset.rm)); }); route(); }; });
  $('#tsamp', pg).onclick = async function () { var n = 0; await run('Making the sample…', async function () { n = must(await sb.rpc('seed_test_samples')); }); flash('✓ Test Station sample ready: ' + n + ' attendance rows (last 2 weeks).'); route(); };
  $('#keepf', pg).onsubmit = async function (ev) { ev.preventDefault(); await run('Saving…', async function () { must(await sb.from('settings').upsert({ k: 'att_keep', v: String(Math.max(4, Math.min(52, +ev.target.keep.value || 10))) })); }); await loadBasics(); flash('Saved.'); route(); };
  var f = $('#attfile', pg), gob = $('#attgo', pg), info = $('#attinfo', pg), bar = $('#attprog', pg), weeksData = null, fname = '', head = null;
  function dt(v, withTime) {
    if (v === '' || v === null || v === undefined) return ''; var c;
    var iso = typeof v === 'string' && v.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{1,2}):(\d{2}))?/);
    if (iso) c = { y: +iso[1], m: +iso[2], d: +iso[3], H: +(iso[4] || 0), M: +(iso[5] || 0) };
    else if (typeof v === 'number') { c = XLSX.SSF.parse_date_code(v); if (!c) return ''; } else { var t0 = v instanceof Date ? v : new Date(String(v)); if (isNaN(t0)) return ''; c = { y: t0.getFullYear(), m: t0.getMonth() + 1, d: t0.getDate(), H: t0.getHours(), M: t0.getMinutes() }; }
    var s0 = c.y + '-' + p2(c.m) + '-' + p2(c.d); return withTime ? s0 + ' ' + p2(c.H) + ':' + p2(c.M) : s0;
  }
  function moj(s) { s = String(s === null || s === undefined ? '' : s).trim(); try { return /Ã|Â/.test(s) ? decodeURIComponent(escape(s)) : s; } catch (x) { return s; } }
  function nice(hd, v, w) {
    var k = String(hd).toLowerCase(), iso = (typeof v === 'string' || v instanceof Date) && /date|card|time in|time out/.test(k) && dt(v instanceof Date ? v : v, 1);
    if (iso) { var q = iso.match(/^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})/), ci = { y: +q[1], m: +q[2], d: +q[3], H: +q[4], M: +q[5], S: v instanceof Date ? p2(v.getSeconds()) : (String(v).match(/\d{1,2}:\d{2}:(\d{2})/) || [])[1] }, d2 = new Date(ci.y, ci.m - 1, ci.d);
      if (/card|time/.test(k)) return /\d:\d/.test(String(v)) || v instanceof Date ? MON[ci.m - 1] + ' ' + ci.d + ' · ' + (ci.H % 12 || 12) + ':' + p2(ci.M) + (ci.S ? ':' + ci.S : '') + ' ' + (ci.H < 12 ? 'AM' : 'PM') : MON[ci.m - 1] + ' ' + ci.d;
      return (/target/.test(k) ? DAY[d2.getDay()] + ', ' : '') + MON[ci.m - 1] + ' ' + ci.d + (/hired/.test(k) ? ', ' + ci.y : ''); }
    if (typeof v === 'number' && /date|card|time in|time out/.test(k) && v > 20000) {
      var c = XLSX.SSF.parse_date_code(v); if (!c) return String(w || v); var dd = new Date(c.y, c.m - 1, c.d);
      if (/card|time/.test(k)) { return MON[c.m - 1] + ' ' + c.d + ' · ' + (c.H % 12 || 12) + ':' + p2(c.M) + ':' + p2(Math.floor(c.S || 0)) + ' ' + (c.H < 12 ? 'AM' : 'PM'); }
      return (/target/.test(k) ? DAY[dd.getDay()] + ', ' : '') + MON[c.m - 1] + ' ' + c.d + (/hired/.test(k) ? ', ' + c.y : '');
    }
    if (typeof v === 'number') { var tw = String(w === undefined ? '' : w).trim(); return tw !== '' && tw.length < 14 ? tw : String(Math.round(v * 100) / 100); }
    var s1 = moj(w !== undefined && w !== '' ? w : v); return /^null$/i.test(s1) ? '—' : s1.replace(/\s{2,}/g, ' · ');
  }
  function num(v) { return typeof v === 'number' ? Math.round(v * 100) / 100 : (isNaN(parseFloat(v)) ? 0 : Math.round(parseFloat(v) * 100) / 100); }
  function buildAtt(R, T) {   // HR's attendance sheet (rows of cells) → K-Pay attendance rows; null when the sheet isn't one
    var hi = -1, K = {}, rows = [], hd0;
    for (var x = 0; x < Math.min(R.length, 15) && hi < 0; x++) { var low = R[x].map(function (v) { return String(v).trim().toLowerCase(); }); if (low.indexOf('employee') >= 0 && low.indexOf('target date') >= 0) { hi = x; low.forEach(function (k, n) { if (k && K[k] === undefined) K[k] = n; }); } }
    if (hi < 0) return null; hd0 = R[hi].map(function (v) { return String(v).trim(); });
    var g = function (r, k) { return K[k] !== undefined ? r[K[k]] : ''; };
    for (var y = hi + 1; y < R.length; y++) {
      var r = R[y], t = T[y] || [], d = dt(g(r, 'target date')); if (!d || !g(r, 'employee')) continue;
      var loc = moj(g(r, 'location')), m = loc.match(/^\s*(\d+)/), st = m ? S.stations.filter(function (s) { return s.no === +m[1]; })[0] : null;
      rows.push({ emp_id: String(g(r, 'employee')).trim(), name: moj(g(r, 'employee name')), station_id: st ? st.id : null, location: loc, position: String(g(r, 'position title') || ''), d: d, shift: String(g(r, 'work shift') || ''),
        card_in: dt(g(r, 'card in') !== '' ? g(r, 'card in') : g(r, 'time in'), 1), card_out: dt(g(r, 'card out') !== '' ? g(r, 'card out') : g(r, 'time out'), 1),
        work: num(g(r, 'work')), late: num(g(r, 'late')), ot: num(g(r, 'total ot') || g(r, 'overtime')), nd: num(g(r, 'nightdiff')), ut: num(g(r, 'undertime')),
        present: num(g(r, 'present')), absent: num(g(r, 'absent')), halfday: num(g(r, 'halfday')), paid: String(g(r, 'date paid') || '').trim(), tags: String(g(r, 'tags') || '').replace(/\s+/g, ' ').trim().slice(0, 400),
        raw: hd0.map(function (h0, n) { return nice(h0, r[n], t[n]); }) });
    }
    return { rows: rows, head: hd0 };
  }
  async function read(file) {
    fname = file.name; info.textContent = 'Reading ' + file.name + '…'; gob.disabled = true;
    try {
      await needXLSX();
      var wb = XLSX.read(await file.arrayBuffer(), { type: 'array' }), rows = []; head = null;
      wb.SheetNames.forEach(function (sn) {
        if (rows.length) return;
        var ws = wb.Sheets[sn], R = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: '', blankrows: false }), T = XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: '', blankrows: false });
        var got = buildAtt(R, T); if (got) { rows = got.rows; head = got.head; }
      });
      if (!rows.length) { info.innerHTML = '<b>No attendance sheet found.</b> The file needs the columns Employee, Employee Name, Location, Target Date, Card In and Card Out.'; return; }
      weeksData = {}; rows.forEach(function (r) { var w = period('CAP', r.d)[0]; (weeksData[w] = weeksData[w] || []).push(r); });
      var ks = Object.keys(weeksData).sort(), nost = rows.filter(function (r) { return !r.station_id; }).length;
      info.innerHTML = '✓ <b>' + rows.length.toLocaleString() + ' rows</b> found for ' + ks.map(function (k) { return 'week ' + plabel(k, addDays(k, 6), true) + ' (' + weeksData[k].length.toLocaleString() + ')'; }).join(', ') + (nost ? ' · ' + nost + ' rows with an unknown station' : '') + '. Click Upload &amp; publish.';
      gob.disabled = false;
    } catch (er) { info.textContent = 'Could not read the file: ' + er.message; }
  }
  f.onchange = function () { if (f.files[0]) read(f.files[0]); };
  var drop = $('#attdrop', pg);
  ['dragover', 'dragenter'].forEach(function (t) { drop.addEventListener(t, function (ev) { ev.preventDefault(); drop.classList.add('over'); }); });
  ['dragleave', 'drop'].forEach(function (t) { drop.addEventListener(t, function (ev) { ev.preventDefault(); drop.classList.remove('over'); if (t === 'drop' && ev.dataTransfer.files[0]) read(ev.dataTransfer.files[0]); }); });
  gob.onclick = async function () {
    gob.disabled = true; bar.classList.remove('hidden');
    var ks = Object.keys(weeksData).sort(), total = 0, done = 0; ks.forEach(function (k) { total += weeksData[k].length; });
    try {
      for (var w = 0; w < ks.length; w++) {
        var R = weeksData[ks[w]];
        must(await sb.from('att_weeks').delete().eq('week', ks[w]));
        must(await sb.from('att_weeks').insert({ week: ks[w], week_end: addDays(ks[w], 6), rows_count: R.length, file_name: fname.slice(0, 150), head: head, published: true, uploaded_by: S.me.id }));
        for (var i = 0; i < R.length; i += 500) {
          must(await sb.from('attendance').insert(R.slice(i, i + 500).map(function (r) { return Object.assign({ week: ks[w] }, r); }), { defaultToNull: false }));
          done += Math.min(500, R.length - i); $('i', bar).style.width = Math.round(done / total * 100) + '%'; info.textContent = 'Saving ' + done.toLocaleString() + ' of ' + total.toLocaleString() + '…';
        }
      }
      var keep = Math.max(4, +S.set.att_keep || 10), all = must(await sb.from('att_weeks').select('week').eq('sample', false).order('week', { ascending: false })) || [];
      for (var j = keep; j < all.length; j++) must(await sb.from('att_weeks').delete().eq('week', all[j].week));
      var nh = 0; try { nh = (await sb.rpc('sync_date_hired')).data || 0; } catch (x) {}
      try { await sb.rpc('seed_test_samples'); } catch (x) {}   // keeps the Test Station's sample rows in the replaced weeks
      flash('✓ ' + total.toLocaleString() + ' attendance rows uploaded and shown to the stations.' + (nh ? ' Tenure filled for ' + nh + ' employee(s) from “Date Hired”.' : '')); route();
    } catch (er) { info.textContent = 'Upload stopped: ' + errText(er) + '. Upload again (the week is replaced, nothing is doubled).'; gob.disabled = false; }
  };
};

/* ================= Users: the admin makes every login ================= */
async function makeLogin(login, pass, role, stationId, name, mustChange) {   // returns 'created' | 'updated'
  var em = loginEmail(login);
  if (!em || em.indexOf('@') < 0) throw new Error('BAD_LOGIN');
  must(await sb.rpc('admin_create_user', { p_email: em, p_pass: pass, p_role: role, p_station: stationId || null, p_name: name || '', p_must: !!mustChange }));
  return 'created';
}
async function changeLogin(prof, login, pass, mustChange) {
  var em = login ? loginEmail(login) : prof.email, did = [];
  if (em !== prof.email) { must(await sb.rpc('admin_set_email', { p_user: prof.id, p_email: em })); did.push('login'); }
  if (pass) { must(await sb.rpc('admin_set_password', { p_user: prof.id, p_pass: pass, p_must: !!mustChange })); did.push('password'); }
  return did;
}
PAGES.users = async function () {
  var tab = S.q.tab === 'ho' || S.q.tab === 'admin' ? S.q.tab : 'st', roleName = { station: 'Station', ho: 'Head Office', admin: 'Payroll team' };
  var prof = must(await sb.from('profiles').select('*').order('name')) || [];
  var byStation = {}; prof.forEach(function (p) { if (p.role === 'station' && p.station_id) byStation[p.station_id] = p; });
  var stDone = Object.keys(byStation).length, others = prof.filter(function (p) { return p.role !== 'station'; });
  var res = S.userResult; S.userResult = null;
  var h = '<div class="segtabs big"><a href="#/users" class="' + (tab === 'st' ? 'on' : '') + '">Stations <small>' + stDone + '/' + S.stations.length + ' with a login</small></a><a href="#/users?tab=ho" class="' + (tab === 'ho' ? 'on' : '') + '">Head-Office Employees <small>' + others.filter(function (p) { return p.role === 'ho'; }).length + '</small></a><a href="#/users?tab=admin" class="' + (tab === 'admin' ? 'on' : '') + '">Payroll team (admins) <small>' + others.filter(function (p) { return p.role === 'admin'; }).length + '</small></a></div>';
  if (res) h += '<div class="card creds"><h3>Done — ' + res.ok.length + ' saved' + (res.bad.length ? ', ' + res.bad.length + ' not saved' : '') + '</h3>' +
    (res.ok.length ? '<div class="tw"><table class="t"><thead><tr><th>Station / name</th><th>Email or username</th><th>Password</th><th>What changed</th></tr></thead><tbody>' + res.ok.map(function (r) { return '<tr><td><b>' + e(r.name) + '</b></td><td>' + e(r.login) + '</td><td class="mono">' + e(r.pass || '— unchanged —') + '</td><td>' + e(r.what) + '</td></tr>'; }).join('') + '</tbody></table></div><p class="row"><button class="btn" type="button" id="resxl">⬇ Download this list (Excel)</button><span class="muted small">Passwords are shown only now. Send each person or station their own login and password.</span></p>' : '') +
    (res.bad.length ? '<div class="alert bad"><b>Not saved:</b><ul>' + res.bad.map(function (b) { return '<li>' + e(b) + '</li>'; }).join('') + '</ul></div>' : '') + '</div>';
  if (tab === 'st') {
    h += '<div class="row spread"><div class="alert info" style="flex:1;margin:0"><b>Only the logins you make here can sign in.</b> Give each station an email (or a simple username like <b>tuy</b>) and a password. Switch a login off to block it at once.</div><button class="btn red" type="button" id="addst">+ Add user</button></div>' +
      '<details class="card add"' + (stDone ? '' : ' open') + '><summary><b>⬆ Make or update many logins at once (from Excel)</b></summary><div class="form" style="margin-top:10px">' +
      '<p class="muted small">1. Download the template, type the <b>email or username</b> and <b>password</b> for each station. 2. Copy the rows from Excel (all columns) and paste below. Rows without a password only change the email/username of stations that already have a login.</p>' +
      '<div class="row"><button class="btn" type="button" id="tpl">⬇ Template with the 122 stations</button></div>' +
      '<textarea class="inp" id="bulk" rows="7" placeholder="1&#9;01-Marikina - RGI&#9;SOUTH&#9;marikina@company.com&#9;Marikina2026"></textarea>' +
      '<label class="ck"><input type="checkbox" id="bmust" checked> Ask them to change the password at the first sign-in</label><button class="btn red" type="button" id="bulkgo">Make / update logins</button></div></details>' +
      '<div class="filters"><input class="inp" type="search" placeholder="Filter stations…" data-filter="#ust"><select class="inp" id="ushow"><option value="">All stations</option><option value="none">No login yet</option><option value="has">With a login</option><option value="off">Switched off</option></select></div>' +
      '<div class="card flush"><div class="tw"><table class="t ulog" id="ust"><thead><tr><th>No.</th><th>Station</th><th>Email or username</th><th>New password</th><th>Status</th><th></th></tr></thead><tbody>' +
      S.stations.map(function (s) { var p = byStation[s.id], k = !p ? 'none' : (p.active ? 'has' : 'off');
        return '<tr data-k="' + k + '" data-st="' + s.id + '"><td>' + e(s.no) + '</td><td><b>' + e(s.name) + '</b><small>' + e(s.grp) + '</small></td>' +
          '<td><input class="inp sm ul" value="' + e(p ? userLabel(p.email) : '') + '" placeholder="' + e(slugName(s.name)) + ' or email" autocapitalize="none" spellcheck="false"></td>' +
          '<td><span class="pw"><input class="inp sm upw" type="password" placeholder="' + (p ? 'leave blank to keep' : '8+ characters') + '" autocomplete="new-password"><button type="button" class="pw-eye" data-eye2>👁</button></span></td>' +
          '<td>' + (!p ? '<span class="badge b-draft">No login</span>' : p.active ? (p.must_change ? '<span class="badge b-submitted">Must change password</span>' : '<span class="badge b-validated">Active</span>') : '<span class="badge b-rejected">Off</span>') + '</td>' +
          '<td class="nowrap"><button class="btn sm red" data-save>' + (p ? 'Save' : 'Make login') + '</button>' + (p ? ' <button class="btn sm ghost" data-on="' + p.id + '" data-v="' + (p.active ? 0 : 1) + '">' + (p.active ? 'Switch off' : 'Switch on') + '</button>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
  } else {
    var ADMT = tab === 'admin'; others = others.filter(function (p) { return ADMT ? p.role === 'admin' : p.role !== 'admin'; });
    h += (ADMT ? '<div class="row spread"><div class="alert info" style="flex:1;margin:0"><b>Payroll team (admins)</b> can validate, endorse and submit to HR, delete concerns, and manage users, stations and settings. Add only people from the Payroll team.</div><button class="btn red" type="button" id="addho">+ Add admin</button></div>'
      : '<div class="row spread"><p class="muted" style="margin:0">Head-Office users raise concerns for Head-Office Employees.</p><button class="btn red" type="button" id="addho">+ Add user</button></div>') +
      '<details class="card add" id="hoadd"' + (ADMT && others.length < 2 ? ' open' : '') + '><summary><b>' + (ADMT ? '+ Add another admin account' : '+ Make a login') + '</b> <span class="muted small">' + (ADMT ? 'Payroll team member' : 'Head-Office user') + '</span></summary><form class="fgrid" id="addf" style="margin-top:10px">' +
      '<label>Name<input class="inp" name="name" placeholder="Person or department" required></label><label>Email or username<input class="inp" name="login" autocapitalize="none" spellcheck="false" required></label>' +
      '<label>Password (8+ characters)<input class="inp" name="pass" type="text" minlength="8" autocomplete="new-password" required></label>' + (ADMT ? '<label>Role<input class="inp" value="Payroll team (admin)" disabled><input type="hidden" name="role" value="admin"></label>' : '<label>Role<select class="inp" name="role"><option value="ho">Head Office</option><option value="admin">Payroll team (admin)</option></select></label>') +
      '<label class="ck span2"><input type="checkbox" name="must" checked> Ask to change the password at the first sign-in</label><div class="span2"><button class="btn red">Make login</button></div></form></details>' +
      '<div class="card flush"><div class="tw"><table class="t ulog"><thead><tr><th>Name</th><th>Email or username</th><th>Role</th><th>New password</th><th>Status</th><th></th></tr></thead><tbody>' +
      others.map(function (p) { var self = p.id === S.me.id; return '<tr data-u="' + p.id + '"><td><b>' + e(p.name || '—') + '</b>' + (self ? '<small>you</small>' : '') + '</td><td><input class="inp sm ul" value="' + e(userLabel(p.email)) + '"></td>' +
        '<td><select class="inp sm" data-role="' + p.id + '"' + (self ? ' disabled' : '') + '>' + ['ho', 'admin', 'station'].map(function (r) { return '<option value="' + r + '"' + (p.role === r ? ' selected' : '') + '>' + roleName[r] + '</option>'; }).join('') + '</select></td>' +
        '<td><span class="pw"><input class="inp sm upw" type="password" placeholder="leave blank to keep" autocomplete="new-password"><button type="button" class="pw-eye" data-eye2>👁</button></span></td>' +
        '<td>' + (p.active ? (p.must_change ? '<span class="badge b-submitted">Must change password</span>' : '<span class="badge b-validated">Active</span>') : '<span class="badge b-rejected">Off</span>') + '</td>' +
        '<td class="nowrap"><button class="btn sm red" data-save>Save</button>' + (self ? '' : ' <button class="btn sm ghost" data-on="' + p.id + '" data-v="' + (p.active ? 0 : 1) + '">' + (p.active ? 'Switch off' : 'Switch on') + '</button>') + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
  }
  var pg = await page('Users', 'Stations, Head-Office Employees and the Payroll team · ' + prof.filter(function (p) { return p.active; }).length + ' active logins', h);
  var ah = $('#addho', pg); if (ah) ah.onclick = function () { var d = $('#hoadd', pg); d.open = true; d.scrollIntoView({ behavior: 'smooth' }); $('input[name=name]', d).focus(); };
  var as = $('#addst', pg); if (as) as.onclick = function () {
    var free = S.stations.filter(function (x) { return x.active && !byStation[x.id]; });
    var d = modal('Add a station user', '<form class="form" id="nsf"><label>Station<select class="inp" name="st"><option value="">Pick the station…</option>' + free.map(function (x) { return '<option value="' + x.id + '">' + e(x.name) + ' · ' + e(x.grp) + '</option>'; }).join('') + '<option value="new">＋ A new station (not in the list)</option></select></label>' +
      '<div class="fgrid hidden" id="nsnew"><label class="span2">New station name (No.-Name - CODE)<input class="inp" name="sname" placeholder="e.g. 123-Sample - RGI"></label><label>Company<input class="inp" name="scomp"></label><label>Group<select class="inp" name="sgrp">' + GROUPS.map(function (k) { return '<option>' + k + '</option>'; }).join('') + '</select></label></div>' +
      '<label>Email or username<input class="inp" name="login" autocapitalize="none" spellcheck="false" required></label><label>Password (8+ characters)<input class="inp" name="pass" type="text" minlength="8" autocomplete="new-password" required></label>' +
      '<label class="ck"><input type="checkbox" name="must" checked> Ask to change the password at the first sign-in</label><div class="btnrow"><button class="btn red">Make login</button></div></form>');
    var f = $('#nsf', d);
    f.st.onchange = function () { $('#nsnew', d).classList.toggle('hidden', f.st.value !== 'new'); var x = S.stById[+f.st.value]; if (x && !f.login.value) f.login.value = slugName(x.name); };
    f.onsubmit = async function (ev) {
      ev.preventDefault(); if (!f.st.value) return toast('Pick the station.', true); if (f.pass.value.length < 8) return toast('The password needs at least 8 characters.', true);
      try {
        await run('Saving…', async function () {
          var sid = +f.st.value, sname;
          if (f.st.value === 'new') { var nm = f.sname.value.trim(), m = nm.match(/^\s*(\d+)/); if (nm.length < 3) throw new Error('Type the new station name.'); var ns = must(await sb.from('stations').insert({ name: nm, no: m ? +m[1] : null, code: (nm.split('-').pop() || '').trim().toUpperCase(), company: f.scomp.value.trim(), grp: f.sgrp.value, area: '', depot: '', active: true }).select('id').single()); sid = ns.id; sname = nm; await loadBasics(); }
          else sname = S.stById[sid].name;
          await makeLogin(f.login.value, f.pass.value, 'station', sid, sname, f.must.checked);
          S.userResult = { ok: [{ name: sname, login: userLabel(loginEmail(f.login.value)), pass: f.pass.value, what: 'New login' }], bad: [] };
        });
        d.close(); route();
      } catch (er) {}
    };
  };
  $$('[data-eye2]', pg).forEach(function (b) { b.onclick = function () { var i = b.previousElementSibling; i.type = i.type === 'password' ? 'text' : 'password'; }; });
  var sh = $('#ushow', pg); if (sh) sh.onchange = function () { $$('#ust tbody tr', pg).forEach(function (tr) { tr.style.display = !sh.value || tr.dataset.k === sh.value ? '' : 'none'; }); };
  if (res && res.ok.length) $('#resxl', pg).onclick = function () { run('Making the Excel…', async function () { await needXLSX(); var ws = XLSX.utils.json_to_sheet(res.ok.map(function (r) { return { 'Station / name': r.name, 'Email or username': r.login, Password: r.pass || '', 'Sign-in link': location.origin + location.pathname }; })); ws['!cols'] = [{ wch: 30 }, { wch: 30 }, { wch: 16 }, { wch: 48 }]; var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Logins'); XLSX.writeFile(wb, 'K-Pay - logins.xlsx'); }); };
  // one row
  $$('[data-save]', pg).forEach(function (b) { b.onclick = async function () {
    var tr = b.closest('tr'), login = $('.ul', tr).value.trim(), pass = $('.upw', tr).value, out = { ok: [], bad: [] };
    if (pass && pass.length < 8) return toast('The password needs at least 8 characters.', true);
    try {
      await run('Saving…', async function () {
        if (tr.dataset.st) {
          var st = S.stById[+tr.dataset.st], p = byStation[st.id];
          if (!login) throw new Error('BAD_LOGIN');
          if (!p) { if (!pass) throw new Error('SHORT_PASSWORD'); await makeLogin(login, pass, 'station', st.id, st.name, true); out.ok.push({ name: st.name, login: userLabel(loginEmail(login)), pass: pass, what: 'New login' }); }
          else { var d = await changeLogin(p, login, pass, true); out.ok.push({ name: st.name, login: userLabel(loginEmail(login)), pass: pass, what: d.length ? 'Changed: ' + d.join(' and ') : 'Nothing changed' }); }
        } else {
          var u = prof.filter(function (x) { return x.id === tr.dataset.u; })[0], d2 = await changeLogin(u, login, pass, u.id !== S.me.id);
          out.ok.push({ name: u.name, login: userLabel(loginEmail(login)), pass: pass, what: d2.length ? 'Changed: ' + d2.join(' and ') : 'Nothing changed' });
        }
      });
      S.userResult = out; route();
    } catch (er) {}
  }; });
  $$('[data-on]', pg).forEach(function (b) { b.onclick = async function () { await run('Saving…', async function () { must(await sb.from('profiles').update({ active: b.dataset.v === '1' }).eq('id', b.dataset.on)); }); toast(b.dataset.v === '1' ? 'Switched on.' : 'Switched off — this login can no longer sign in.'); route(); }; });
  $$('[data-role]', pg).forEach(function (s) { s.onchange = async function () { await run('Saving…', async function () { must(await sb.from('profiles').update({ role: s.value }).eq('id', s.dataset.role)); }); toast('Saved.'); }; });
  var addf = $('#addf', pg); if (addf) addf.onsubmit = async function (ev) {
    ev.preventDefault(); if (addf.pass.value.length < 8) return toast('The password needs at least 8 characters.', true);
    try { await run('Saving…', async function () { await makeLogin(addf.login.value, addf.pass.value, addf.role.value, null, addf.name.value.trim(), addf.must.checked); });
      S.userResult = { ok: [{ name: addf.name.value.trim(), login: userLabel(loginEmail(addf.login.value)), pass: addf.pass.value, what: 'New login · ' + roleName[addf.role.value] }], bad: [] }; route(); } catch (er) {}
  };
  // template + bulk
  var tpl = $('#tpl', pg); if (tpl) tpl.onclick = function () { run('Making the template…', async function () {
    await needXLSX(); var rows = [['No.', 'Station', 'Group', 'Email or username', 'Password']].concat(S.stations.filter(function (s) { return s.active; }).map(function (s) { var p = byStation[s.id]; return [s.no, s.name, s.grp, p ? userLabel(p.email) : '', '']; }));
    var ws = XLSX.utils.aoa_to_sheet(rows); ws['!cols'] = [{ wch: 6 }, { wch: 30 }, { wch: 10 }, { wch: 34 }, { wch: 18 }]; var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Station logins'); XLSX.writeFile(wb, 'Station logins - template.xlsx'); }); };
  var bg = $('#bulkgo', pg); if (bg) bg.onclick = async function () {
    var lines = $('#bulk', pg).value.split(/\r?\n/).filter(function (l) { return l.trim(); }), must_ = $('#bmust', pg).checked, out = { ok: [], bad: [] };
    if (!lines.length) return toast('Paste the rows from Excel first.', true);
    busy(true, 'Saving logins…', 0);
    for (var i = 0; i < lines.length; i++) {
      var raw = lines[i], cells = (raw.indexOf('\t') >= 0 ? raw.split('\t') : raw.split(',')).map(function (c) { return c.trim(); });
      if (/^no\.?$/i.test(cells[0])) continue;
      while (cells.length > 3 && cells[cells.length - 1] === '' && cells[cells.length - 2] === '') cells.pop();
      var first = cells[0], lead = String(first).match(/^(\d+)/), st = S.stations.filter(function (s) { return s.name.toLowerCase() === String(first).toLowerCase(); })[0] || (lead ? S.stations.filter(function (s) { return s.no === +lead[1]; })[0] : null);
      var pass = cells.length >= 3 ? cells[cells.length - 1] : '', login = cells.length >= 3 ? cells[cells.length - 2] : cells[1];
      busy(true, 'Saving logins ' + (i + 1) + ' of ' + lines.length + '…', i / lines.length);
      if (!st) { out.bad.push(raw.replace(/\t/g, ' · ') + ' — station not found'); continue; }
      if (!login) { out.bad.push(st.name + ' — no email or username'); continue; }
      if (pass && pass.length < 8) { out.bad.push(st.name + ' — password shorter than 8 characters'); continue; }
      try {
        var p = byStation[st.id];
        if (!p) { if (!pass) { out.bad.push(st.name + ' — no password for a new login'); continue; } await makeLogin(login, pass, 'station', st.id, st.name, must_); out.ok.push({ name: st.name, login: userLabel(loginEmail(login)), pass: pass, what: 'New login' }); }
        else { var d = await changeLogin(p, login, pass, must_); out.ok.push({ name: st.name, login: userLabel(loginEmail(login)), pass: pass, what: d.length ? 'Changed: ' + d.join(' and ') : 'Nothing changed' }); }
      } catch (er) { out.bad.push(st.name + ' — ' + errText(er)); }
    }
    busy(false); S.userResult = out; route();
  };
};

/* ================= Stations ================= */
PAGES.stations = async function () {
  var emps = await fetchAll(function () { return sb.from('employees').select('station_id'); }), cnt = {};
  emps.forEach(function (x) { cnt[x.station_id] = (cnt[x.station_id] || 0) + 1; });
  var edit = S.q.edit ? S.stById[+S.q.edit] : null, g = {}; S.stations.filter(function (s) { return s.active; }).forEach(function (s) { g[s.grp] = (g[s.grp] || 0) + 1; });
  var h = '<div class="groups three">' + GROUPS.map(function (k) { return '<div class="gbox g-' + k.toLowerCase() + '"><b>' + k + '</b><strong>' + (g[k] || 0) + '</strong><span>stations</span></div>'; }).join('') + '</div>' +
    '<details class="card add"' + (edit ? ' open' : '') + '><summary><b>' + (edit ? 'Edit ' + e(edit.name) : '+ Add a station') + '</b> <span class="muted small">Then make its login in Users.</span></summary><form class="fgrid" id="stf" style="margin-top:12px">' +
    '<label class="span2">Station name (No.-Name - CODE)<input class="inp" name="name" value="' + e(edit ? edit.name : '') + '" placeholder="e.g. 123-Sample - RGI" required></label><label>Area / Branch<input class="inp" name="area" value="' + e(edit ? edit.area : '') + '"></label><label>Company<input class="inp" name="company" value="' + e(edit ? edit.company : '') + '"></label>' +
    '<label>Group<select class="inp" name="grp">' + GROUPS.map(function (k) { return '<option' + (edit && edit.grp === k ? ' selected' : '') + '>' + k + '</option>'; }).join('') + '</select></label>' + (edit ? '<label class="ck"><input type="checkbox" name="active"' + (edit.active ? ' checked' : '') + '> Active</label>' : '') +
    '<div class="span2 row"><button class="btn red">' + (edit ? 'Save' : 'Add station') + '</button>' + (edit ? '<a class="btn ghost" href="#/stations">Cancel</a>' : '') + '</div></form></details>' +
    '<div class="filters"><input class="inp" type="search" placeholder="Filter stations…" data-filter="#sttab"></div><div class="card flush"><div class="tw"><table class="t" id="sttab"><thead><tr><th>No.</th><th>Station</th><th>Company</th><th>Area</th><th>Group</th><th class="c">Employees</th><th></th></tr></thead><tbody>' +
    S.stations.map(function (s) { return '<tr class="' + (s.active ? '' : 'off') + '"><td>' + e(s.no) + '</td><td><b>' + e(s.name) + '</b>' + (s.active ? '' : ' <span class="badge b-rejected">Off</span>') + '</td><td>' + e(s.company) + '</td><td>' + e(s.area) + '</td><td><span class="grp g-' + s.grp.toLowerCase() + '">' + e(s.grp) + '</span></td><td class="c">' + (cnt[s.id] || 0) + '</td><td><a class="btn sm ghost" href="#/stations?edit=' + s.id + '">Edit</a></td></tr>'; }).join('') + '</tbody></table></div></div>';
  var pg = await page('Stations', 'SSCC & CAPAREL · ' + S.stations.filter(function (s) { return s.active; }).length + ' active', h);
  $('#stf', pg).onsubmit = async function (ev) {
    ev.preventDefault(); var f = ev.target, name = f.name.value.trim(), m = name.match(/^\s*(\d+)/), code = (name.split('-').pop() || '').trim().toUpperCase();
    var row = { name: name, no: m ? +m[1] : null, code: code, company: f.company.value.trim(), area: f.area.value.trim(), grp: f.grp.value, depot: edit ? edit.depot : '', active: edit ? !!f.active.checked : true };
    await run('Saving…', async function () {
      if (edit) must(await sb.from('stations').update(row).eq('id', edit.id));
      else must(await sb.from('stations').insert(row));
    });
    await loadBasics(); flash(edit ? 'Station saved.' : 'Station added. Make its login in <b>Users</b>.'); go('stations');
  };
};

/* ================= Employees (active list) ================= */
PAGES.employees = async function () {
  var all = await fetchAll(function () { return sb.from('employees').select('emp_id,name,position,company,location,station_id,seg,date_hired,emp_status,bio_id').order('name'); }), q = (S.q.q || '').toLowerCase(), fs = S.q.seg || '', fst = S.q.st || '';
  var withDH = all.filter(function (x) { return x.date_hired; }).length;
  var by = { CAPAREL: 0, SSCC: 0 }, nost = 0; all.forEach(function (x) { by[x.seg] = (by[x.seg] || 0) + 1; if (!x.station_id) nost++; });
  var list = all.filter(function (x) { return (!fs || x.seg === fs) && (!fst || String(x.station_id) === fst) && (!q || (x.name + ' ' + x.emp_id + ' ' + x.bio_id + ' ' + x.position + ' ' + x.location + ' ' + ((S.stById[x.station_id] || {}).name || '')).toLowerCase().indexOf(q) >= 0); });
  var h = '<div class="kpis k4">' + kpi('Employees in the list', all.length.toLocaleString(), '', '', nost ? nost + ' without a matching station' : '') + kpi('CAPAREL', by.CAPAREL.toLocaleString()) + kpi('SSCC · Supervisors & Cash Custodians', (by.SSCC || 0).toLocaleString()) + kpi('With date hired', withDH.toLocaleString(), '', '', withDH < all.length ? 'others: tenure estimated from the ID' : 'tenure exact for all') + '</div>' +
    '<div class="card"><h3>Update the active list</h3><p class="muted">Upload HR’s “Active as of …” Excel. The sheet with <b>Name, Company, Location, Full Name, Position Title</b> (and <b>Date Hired</b>, <b>Employment Status</b>, <b>Biometrics ID</b> if the file has them) is read; employees in a sheet named <b>SSCC</b> are marked SSCC. This replaces the current list. Concerns already raised are not changed.</p>' +
    '<div class="row"><input class="inp" type="file" id="empfile" accept=".xlsx,.xls,.csv"><button class="btn red" id="empgo" type="button" disabled>Upload &amp; replace</button><button class="btn ghost" id="dhsync" type="button" title="Reads Date Hired and Biometrics ID from the uploaded HR attendance">↻ Fill Date Hired &amp; Biometrics from HR attendance</button></div><p class="muted small" id="empmsg"></p></div>' +
    '<form class="filters" id="ef"><input class="inp" type="search" name="q" value="' + e(S.q.q || '') + '" placeholder="Find an employee by name, employee no., biometrics ID, position or location…" aria-label="Search the Active List" autocomplete="off"><select class="inp" name="seg"><option value="">CAPAREL &amp; SSCC</option><option' + (fs === 'CAPAREL' ? ' selected' : '') + '>CAPAREL</option><option value="SSCC"' + (fs === 'SSCC' ? ' selected' : '') + '>SSCC (Supervisors and Cash Custodians)</option></select>' +
    '<select class="inp" name="st"><option value="">All stations</option>' + S.stations.map(function (x) { return '<option value="' + x.id + '"' + (fst === String(x.id) ? ' selected' : '') + '>' + e(x.name) + '</option>'; }).join('') + '</select><span class="muted small" id="ecount"></span></form>' +
    '<div class="card flush"><div class="tw"><table class="t cards emplist">' + empHead() + '<tbody id="ebody"></tbody></table></div></div><p class="muted small" id="emore">' + '.</p>';
  var pg = await page('Active List of Employees', 'Records of employees · CAPAREL list for the stations · SSCC names are matched here', h);
  // live search: the list rolls up while typing (no Search button)
  var ef = $('#ef', pg), tmr = null;
  function draw() {
    var q2 = ef.q.value.trim().toLowerCase(), fs2 = ef.seg.value, fst2 = ef.st.value;
    var L = all.filter(function (x) { return (!fs2 || x.seg === fs2) && (!fst2 || String(x.station_id) === fst2) && (!q2 || (x.name + ' ' + x.emp_id + ' ' + x.bio_id + ' ' + x.position + ' ' + x.location + ' ' + ((S.stById[x.station_id] || {}).name || '')).toLowerCase().indexOf(q2) >= 0); });
    $('#ebody', pg).innerHTML = L.length ? L.slice(0, 500).map(function (x) { return empRow(x, [x.seg === 'SSCC' ? 'SSCC' : 'CAPAREL', x.company].filter(Boolean).join(' · ')); }).join('') : '<tr><td colspan="9" class="empty">No employee matches your search.</td></tr>';
    $('#ecount', pg).textContent = L.length.toLocaleString() + ' employee(s)';
    $('#emore', pg).textContent = L.length > 500 ? 'First 500 shown · keep typing to narrow the list.' : '';
    try { history.replaceState(null, '', '#/employees' + qs({ q: ef.q.value.trim(), seg: fs2, st: fst2 })); } catch (x) {}
  }
  ef.onsubmit = function (ev) { ev.preventDefault(); draw(); };
  ef.q.oninput = function () { clearTimeout(tmr); tmr = setTimeout(draw, 120); };
  $$('#ef select', pg).forEach(function (x) { x.onchange = draw; });
  draw();
  var rows = null, msg = $('#empmsg', pg), gob = $('#empgo', pg);
  function col(r, re) { var k = Object.keys(r).filter(function (x) { return re.test(String(x).trim()); })[0], v = k ? r[k] : ''; return v === null || v === undefined ? '' : String(v).trim().slice(0, 60); }
  function hired(r) {
    var k = Object.keys(r).filter(function (x) { return /date\s*hired|hire\s*date|date\s*of\s*hire|hired/i.test(x); })[0], v = k ? r[k] : '';
    if (v === '' || v === null || v === undefined) return null;
    if (typeof v === 'number') { var c = XLSX.SSF.parse_date_code(v); return c ? c.y + '-' + p2(c.m) + '-' + p2(c.d) : null; }
    var d = new Date(String(v)); return isNaN(d) || d.getFullYear() < 1950 ? null : iso(d);
  }
  $('#dhsync', pg).onclick = async function () { var n = 0; await run('Reading Date Hired…', async function () { n = must(await sb.rpc('sync_date_hired')) || 0; }); flash(n ? '✓ Tenure filled for ' + n + ' employee(s).' : 'No new Date Hired found in the uploaded HR attendance.'); route(); };
  $('#empfile', pg).onchange = async function () {
    var file = this.files[0]; if (!file) return; msg.textContent = 'Reading ' + file.name + '…'; await needXLSX();
    var wb = XLSX.read(await file.arrayBuffer(), { type: 'array' }), byId = {}, sscc = {};
    wb.SheetNames.forEach(function (sn) {
      var a = XLSX.utils.sheet_to_json(wb.Sheets[sn], { defval: '' }); if (!a.length) return; var k = Object.keys(a[0]); if (k.indexOf('Full Name') < 0 || k.indexOf('Location') < 0) return;
      a.forEach(function (r) { var id = String(r['Name'] || r['Employee'] || '').trim(); if (!id || !r['Full Name']) return; if (/sscc/i.test(sn)) sscc[id] = 1;
        var loc = String(r['Location'] || '').trim(), m = loc.match(/^\s*(\d+)/), st = m ? S.stations.filter(function (s) { return s.no === +m[1]; })[0] : null;
        byId[id] = { emp_id: id, name: String(r['Full Name']).trim(), position: String(r['Position Title'] || '').trim(), company: String(r['Company'] || '').trim(), location: loc, station_id: st ? st.id : null, date_hired: hired(r), emp_status: col(r, /employment\s*status|emp(loyee)?\s*status|^status$/i), bio_id: col(r, /biometric|bio\s*(id|no)/i) }; });
    });
    rows = Object.keys(byId).map(function (id) { var r = byId[id]; r.seg = sscc[id] ? 'SSCC' : 'CAPAREL'; return r; });
    msg.textContent = rows.length ? rows.length + ' employees found (' + Object.keys(sscc).length + ' SSCC, ' + rows.filter(function (r) { return r.date_hired; }).length + ' with date hired). Click Upload & replace.' : 'No sheet with the columns Name, Full Name and Location was found.'; gob.disabled = !rows.length;
  };
  gob.onclick = async function () {
    if (!confirm('Replace the employee list with ' + rows.length + ' employees?')) return;
    try {
      busy(true, 'Replacing the list…', 0); must(await sb.from('employees').delete().neq('emp_id', '').not('emp_id', 'like', 'TEST-%'));   // the Test Station keeps its sample employees
      for (var i = 0; i < rows.length; i += 500) { busy(true, 'Saving ' + Math.min(i + 500, rows.length) + ' of ' + rows.length + '…', i / rows.length); must(await sb.from('employees').upsert(rows.slice(i, i + 500), { onConflict: 'emp_id', defaultToNull: false })); }
      try { await sb.rpc('sync_date_hired'); } catch (x) {}
      busy(false); flash('✓ ' + rows.length + ' employees saved.'); route();
    } catch (er) { busy(false); toast(e(errText(er)), true); }
  };
};

/* ================= Settings ================= */
PAGES.settings = async function () {
  await maintCheck(); var MON = !!(S.maint && S.maint.maintenance);
  var h = '<div class="card mt-set' + (MON ? ' on' : '') + '"><div class="mt-set-h"><div><h3>🛠 System maintenance</h3><p class="muted small">When ON, <b>only the Payroll team (admins)</b> can use K-Pay. Stations and Head-Office users see the maintenance message below and can’t raise or edit concerns until you turn it OFF.</p></div>' +
    '<label class="switch big"><input type="checkbox" id="mton"' + (MON ? ' checked' : '') + '><span></span><b>' + (MON ? 'ON' : 'OFF') + '</b></label></div>' +
    '<div class="grid2 mt-set-b"><form class="form" id="mtf"><label>Message for users<textarea class="inp" name="msg" rows="7">' + e((S.maint && S.maint.msg) || MAINT_DEFAULT) + '</textarea></label><div class="row"><button class="btn">Save message</button><button class="btn ghost" type="button" id="mtdef">Use default</button></div></form><div class="mt-prev"><small class="muted">What users see</small>' + maintCard(true) + '</div></div></div>' +
    '<div class="grid2"><div class="card"><h3>Tagging · kinds of concern</h3><p class="muted small">One per line, in the order shown in the Raise form. Removing one hides it; old concerns keep their tagging.</p><form class="form" id="tf">' +
    '<label>CAPAREL<textarea class="inp" name="cap" rows="13">' + e(typesFor('CAP').join('\n')) + '</textarea></label><label>SSCC &amp; Head-Office Employees<textarea class="inp" name="sh" rows="5">' + e(typesFor('SSCC').join('\n')) + '</textarea></label><button class="btn red">Save</button></form></div>' +
    '<div class="card"><h3>Viber contact</h3><p class="muted small">Stations and Head-Office users see a <b>Message Payroll Support</b> button that opens a Viber chat with this number.</p><form class="form" id="vbf"><label>Name shown<input class="inp" name="nm" value="' + e(viberName()) + '"></label><label>Viber number<input class="inp" name="num" inputmode="tel" value="' + e(S.set.viber_num || '09216640975') + '"></label><div class="row"><button class="btn red">Save</button><button class="btn ghost" type="button" id="vbtest">Test the button</button></div></form></div>' +
    '<div class="card"><h3>About K-Pay</h3><dl class="facts one"><div><dt>Stations</dt><dd>' + S.stations.filter(function (s) { return s.active; }).length + ' active</dd></div><div><dt>CAPAREL cut-off</dt><dd>Weekly · Sunday to Saturday</dd></div><div><dt>SSCC &amp; Head Office cut-off</dt><dd>' + e(semiText()) + '</dd></div></dl>' +
    '<p class="muted small">Backups: on the free plan, export the tables from Supabase → Table Editor → Export to CSV once a month.</p></div></div>';
  var pg = await page('Settings', 'Payroll team', h);
  $('#mton', pg).onchange = async function () { var on = this.checked; if (on && !confirm('Turn ON maintenance?\n\nStations and Head-Office users will NOT be able to use K-Pay until you turn it off.')) { this.checked = false; return; }
    await run('Saving…', async function () { must(await sb.from('settings').upsert([{ k: 'maintenance', v: on ? '1' : '0' }])); }); await maintCheck(); flash(on ? '🛠 Maintenance mode is ON. Only admins can use K-Pay.' : '✓ Maintenance mode is OFF. K-Pay is open to everyone.'); route(); };
  $('#mtdef', pg).onclick = function () { $('#mtf', pg).msg.value = MAINT_DEFAULT; };
  $('#mtf', pg).onsubmit = async function (ev) { ev.preventDefault(); var v = ev.target.msg.value.trim(); await run('Saving…', async function () { must(await sb.from('settings').upsert([{ k: 'maint_msg', v: v === MAINT_DEFAULT ? '' : v.slice(0, 1500) }])); }); await maintCheck(); flash('Message saved.'); route(); };
  $('#vbtest', pg).onclick = viberModal;
  $('#vbf', pg).onsubmit = async function (ev) { ev.preventDefault(); var f = ev.target, num = f.num.value.replace(/[^\d+]/g, ''); if (num.length < 10) return toast('Type the Viber number, e.g. 09216640975.', true);
    await run('Saving…', async function () { must(await sb.from('settings').upsert([{ k: 'viber_name', v: f.nm.value.trim().slice(0, 120) }, { k: 'viber_num', v: num }])); }); await loadBasics(); flash('Viber contact saved.'); route(); };
  $('#tf', pg).onsubmit = async function (ev) {
    ev.preventDefault();
    function lines(v) { return Array.from(new Set(v.split(/\r?\n/).map(function (l) { return l.trim().slice(0, 120); }).filter(Boolean))); }
    var cap = lines(ev.target.cap.value), sh = lines(ev.target.sh.value);
    if (cap.some(function (l) { return isOth('CAP', l); })) return toast('“Others” is no longer used in CAPAREL. Add the real description instead, e.g. “Unpaid Night Differential”.', true);
    if (!cap.length || !sh.length) return toast('Keep at least one kind of concern in each list.', true);
    var clash = cap.filter(function (x) { return sh.indexOf(x) >= 0; }); if (clash.length) return toast('Use a different name in each list: ' + e(clash.join(', ')), true);
    await run('Saving…', async function () { must(await sb.from('concern_types').update({ active: false }).neq('id', 0));
      must(await sb.from('concern_types').upsert(cap.map(function (l, i) { return { name: l, sort: i + 1, active: true, grp: 'CAP' }; }).concat(sh.map(function (l, i) { return { name: l, sort: 100 + i, active: true, grp: 'SH' }; })), { onConflict: 'name', defaultToNull: false })); });
    await loadBasics(); flash('Tagging saved.'); route();
  };
};

/* ================= Add-back Report & Uploadtrix =================
   K-Pay's own pages, copied from the Payroll Support module. The add-back engine, station notices (JPG),
   PPT / Annex / Excel reports and the Uploadtrix report come from ab-lib.js (the Payroll Support library). */
var AB = { cuts: null, comps: null, cur: null, A: null, sel: {}, charts: {}, upx: null, upxCur: null };
var AB_CDN = 'https://cdn.jsdelivr.net/npm/';
function abBase() {   // engine + logos + charts (light)
  if (AB.baseP) return AB.baseP;
  AB.baseP = (async function () {
    await loadScript('ab-lib.js?v=7'); await loadScript('ab-assets.js?v=7');
    try { await loadScript(AB_CDN + 'chart.js@4.4.1/dist/chart.umd.js'); } catch (x) {}
    if (!$('#jpg-host')) { var h = document.createElement('div'); h.id = 'jpg-host'; document.body.appendChild(h); }
    XL.ui.guard = abGuard; XL.ui.busy = function (on, t, p) { busy(on, t, p); };
  })();
  AB.baseP.catch(function () { AB.baseP = null; });
  return AB.baseP;
}
function abHeavy() {   // pictures, ZIP, PDF, PPT, Word, Excel (only when making a file)
  if (AB.heavyP) return AB.heavyP;
  AB.heavyP = (async function () {
    busy(true, 'Loading the report tools…');
    await Promise.all([
      typeof html2canvas !== 'undefined' ? 0 : loadScript(AB_CDN + 'html2canvas@1.4.1/dist/html2canvas.min.js'),
      typeof JSZip !== 'undefined' ? 0 : loadScript(AB_CDN + 'jszip@3.10.1/dist/jszip.min.js'),
      typeof PptxGenJS !== 'undefined' ? 0 : loadScript(AB_CDN + 'pptxgenjs@3.12.0/dist/pptxgen.bundle.js'),
      typeof docx !== 'undefined' ? 0 : loadScript(AB_CDN + 'docx@8.5.0/build/index.umd.js'),
      typeof ExcelJS !== 'undefined' ? 0 : loadScript(AB_CDN + 'exceljs@4.4.0/dist/exceljs.min.js'),
      (window.jspdf ? Promise.resolve() : loadScript(AB_CDN + 'jspdf@2.5.1/dist/jspdf.umd.min.js')).then(function () { return loadScript(AB_CDN + 'jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js'); }),
      needXLSX()
    ]);
  })();
  AB.heavyP.catch(function () { AB.heavyP = null; });
  return AB.heavyP;
}
function abGuard(label, fn) { return run(label, async function () { await abHeavy(); busy(true, label); return await fn(); }).catch(function () {}); }
function abUser() { return { name: S.me.name || userLabel(S.me.email), position: S.set.ab_position || 'Payroll Support Assistant', username: S.me.email }; }
function peso(n, d) { return (n < 0 ? '-' : '') + '₱' + Math.abs(+n || 0).toLocaleString('en-US', { minimumFractionDigits: d === undefined ? 2 : d, maximumFractionDigits: d === undefined ? 2 : d }); }
function abSun(d) { var x = D(d); x.setDate(x.getDate() - x.getDay()); return iso(x); }
function abWeek(s) { return s ? ENG.cutoffLong(D(s), D(addDays(s, 6))) : ''; }
function abSundays(sel) {   // the payroll weeks to pick from (Sunday–Saturday)
  var base = abSun(iso(new Date())), out = [], seen = {};
  for (var i = -30; i <= 10; i++) { var s = addDays(base, 7 * i); out.push(s); seen[s] = 1; }
  if (sel && !seen[sel]) out.push(sel);
  return out.sort().reverse().map(function (s) { return '<option value="' + s + '"' + (s === sel ? ' selected' : '') + '>' + e(abWeek(s)) + '</option>'; }).join('');
}
function abTSV(t) {   // pasted Excel cells → rows
  var rows = [], row = [], cell = '', q = false, i = 0; t = String(t || '').replace(/\r\n?/g, '\n');
  for (; i < t.length; i++) { var c = t[i]; if (q) { if (c === '"') { if (t[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; } else if (c === '"' && cell === '') q = true; else if (c === '\t') { row.push(cell); cell = ''; } else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; } else cell += c; }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(function (r) { return r.some(function (v) { return String(v).trim() !== ''; }); });
}
function abBatch(r) {   // a K-Pay cut-off row → the shape the Payroll Support engine uses
  var st = r.start ? abSun(r.start) : '', rs = r.reflect_start ? abSun(r.reflect_start) : '';
  return { id: r.id, tab: r.tab, start: st, end: st ? addDays(st, 6) : '', reflectStart: rs, reflectEnd: rs ? addDays(rs, 6) : '', reportDate: r.report_date || '',
    lastLabel: r.last_label || '', lastCount: r.last_count === null || r.last_count === undefined ? '' : r.last_count, preparedBy: r.prepared_by || '', position: r.position || '',
    notice: r.notice || '', challenges: r.challenges || '', actions: r.actions || '' };
}
async function abComps() {
  if (AB.comps) return AB.comps;
  var rows = must(await sb.from('ab_companies').select('*').order('sort')) || [];
  AB.compList = rows;
  return (AB.comps = rows.filter(function (c) { return c.sc; }).map(function (c) { return { code: c.sc, name: c.new_name || c.old_name, abbr: c.code }; }).sort(function (a, b) { return a.code < b.code ? -1 : 1; }));
}
async function abCuts(force) {
  if (AB.cuts && !force) return AB.cuts;
  return (AB.cuts = must(await sb.from('ab_cutoffs').select('id,tab,start,reflect_start,rows_count,updated_at').order('start', { ascending: false })) || []);
}
async function abOpen(id) {   // load one cut-off (and the one before it, for the comparison)
  var comps = await abComps(), cuts = await abCuts();
  var r = (must(await sb.from('ab_cutoffs').select('*').eq('id', id)) || [])[0]; if (!r) throw new Error('Cut-off not found.');
  var b = abBatch(r), prev = null;
  cuts.forEach(function (c) { if (c.start && b.start && c.start < b.start && (!prev || c.start > prev.start)) prev = c; });
  var norm = ENG.normalize(r.vals || [], comps), prevRows = [];
  if (norm.error) toast(e('“' + r.tab + '”: ' + norm.error), true);
  if (prev) { var pr = (must(await sb.from('ab_cutoffs').select('*').eq('id', prev.id)) || [])[0]; if (pr) { prevRows = ENG.normalize(pr.vals || [], comps).rows; var pb = abBatch(pr); b.lastCount = prevRows.length; b.lastLabel = ENG.cutoffShort(D(pb.start), D(pb.end)); b.lastTab = pr.tab; } }
  AB.cur = { row: r, batch: b }; AB.A = ENG.analyze(norm.rows, b, comps, prevRows); AB.A.excluded = norm.excluded; AB.sel = {};
  try { sessionStorage.setItem('ab_cut', id); } catch (x) {}
}
function abMeta() { var b = Object.assign({}, AB.cur.batch), n = $('#st-notice'); if (n) b.notice = n.value; if (!b.preparedBy) b.preparedBy = abUser().name; if (!b.position) b.position = abUser().position; return b; }
async function abSave(fields) {   // save cut-off settings (notice, challenges, actions, dates…)
  fields.updated_at = new Date().toISOString(); fields.updated_by = S.me.id;
  must(await sb.from('ab_cutoffs').update(fields).eq('id', AB.cur.row.id));
  Object.assign(AB.cur.row, fields); var nb = abBatch(AB.cur.row); ['lastCount', 'lastLabel', 'lastTab'].forEach(function (k) { nb[k] = AB.cur.batch[k]; }); AB.cur.batch = nb;
}
function abKpi(v, l, s, c) { return '<div class="kpi"' + (c ? ' style="--kc:' + c + ';--kc2:' + c + '"' : '') + '><b>' + v + '</b><span>' + l + '</span><small class="muted">' + (s || '') + '</small></div>'; }
function abTable(head, rows) { return '<div class="tw"><table class="t"><thead><tr>' + head.map(function (h, i) { return '<th class="' + (i ? 'r' : '') + '">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (v, i) { return '<td class="' + (i ? 'r nowrap' : '') + '">' + e(v) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }
var AB_P = '#0D0788', AB_R = '#D30F26', AB_O = '#F29E0C', AB_G = '#2E8B57';
function abLabels(money) { return { id: 'vl', afterDatasetsDraw: function (ch) { var x = ch.ctx; x.save(); x.font = '600 11px "Plus Jakarta Sans", Arial'; x.fillStyle = '#262626'; x.textBaseline = 'middle'; ch.getDatasetMeta(0).data.forEach(function (bar, i) { var v = ch.data.datasets[0].data[i]; if (!v) return; var t = money ? peso(v, 0) : String(v); if (ch.options.indexAxis === 'y') { x.textAlign = 'left'; x.fillText(t, bar.x + 6, bar.y); } else { x.textAlign = 'center'; x.fillText(t, bar.x, bar.y - 9); } }); x.restore(); } }; }
function abBar(id, labels, data, color, money) {
  var c = $('#' + id); if (!c || typeof Chart === 'undefined') return;
  AB.charts[id] = new Chart(c, { type: 'bar', data: { labels: labels, datasets: [{ data: data, backgroundColor: color, borderRadius: 4, borderSkipped: 'start', barPercentage: .7, categoryPercentage: .85 }] },
    options: { indexAxis: 'y', maintainAspectRatio: false, animation: false, layout: { padding: { right: money ? 64 : 24 } }, plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (t) { return money ? peso(t.raw) : t.raw + ' concerns'; } } } },
      scales: { x: { grid: { color: '#EEEDF6' }, ticks: { color: '#595959', callback: function (v) { return money ? '₱' + (v >= 1e3 ? v / 1e3 + 'k' : v) : v; } }, border: { display: false } }, y: { grid: { display: false }, ticks: { color: '#262626', font: { weight: '600' }, callback: function (v) { var l = String(this.getLabelForValue(v)); return this.chart.width < 440 && l.length > 15 ? l.slice(0, 14) + '…' : l; } } } } },
    plugins: [abLabels(money)] });
}
function abKillCharts() { Object.keys(AB.charts).forEach(function (k) { try { AB.charts[k].destroy(); } catch (x) {} }); AB.charts = {}; }
async function abJpg(st) { var A = AB.A, s = A.stations.filter(function (x) { return x.station === st; })[0]; if (!s) return null; await abHeavy(); return { s: s, url: await abNotice(s, A, abMeta(), abUser()) }; }
/* v8: the station notice in the same design as K-Pay's concern picture (same content as before) */
async function abNotice(a, o, meta, user) {
  var F = function (L) { return a.rows.filter(function (t) { return L.indexOf(t.status) >= 0; }); }, V = F(['Valid']), DD = F(['Deduction', 'Excluded']), NA = F(['Pending']), CP = F(['Complete']);
  var sum = function (L) { return L.reduce(function (t, x) { return t + (+x.amount || 0); }, 0); }, pv = sum(V), pd = sum(DD), refl = o.reflect ? o.reflect.long : '[set the payroll cut-off in Cut-offs]';
  var tpl = meta.notice && !/^The following payroll concerns have been validated by HR and ADDED BACK/.test(meta.notice) ? meta.notice : JPG.DEFAULT_NOTICE, M = { reflect: refl, station: a.station, cutoff: o.cut.long, count: V.length, amount: ENG.peso(pv), hours: '' };
  var note = String(tpl).replace(/\{(\w+)\}/g, function (m0, k) { return M[k] !== undefined ? M[k] : m0; });
  var rem = function (x) { return String(x.noAddWhy || x.remarks || x.remarksRaw || '').trim(); };
  function row(r, neg) { return { name: r.name, dates: String(r.dates || '').replace(/\s*,\s*/g, '\n'), desc: (r.desc || '') + (r.late ? '\n(from the ' + r.cutShort + ' cut-off)' : ''), rem: rem(r), amt: +r.amount ? ENG.peso(r.amount) : '', amtColor: neg ? '#B50C20' : '#1E7A4C' }; }
  var secs = [['WITH ADD-BACK', 'Validated by HR. To be reflected on the payroll for ' + refl + '.', V, '#1E7A4C', pv, 'TOTAL ADD-BACK'], ['DEDUCTION', 'Negative amount from HR (overpayment adjustment).', DD, '#B50C20', pd, 'TOTAL DEDUCTION'],
    ['NO ADD-BACK', 'Not added back. Please read HR’s remarks.', NA, '#B87700', null], ['COMPLETE PAYMENT', 'Already paid in full. Nothing to add back.', CP, '#5B3CC4', null]]
    .filter(function (z) { return z[2].length; }).map(function (z) { return { title: z[0], expl: z[1], color: z[3], rows: z[2].map(function (r) { return row(r, z[0] === 'DEDUCTION'); }), total: z[4] === null ? null : ENG.peso(z[4]), totalLabel: z[5] }; });
  // v9.2: one card per employee (space-friendly), yellow total bar
  var BADGE = { 'WITH ADD-BACK': null, 'DEDUCTION': null, 'NO ADD-BACK': ['No add-back', '#FEF3DC', '#8A5A00'], 'COMPLETE PAYMENT': ['Paid', '#EEE9FB', '#5B3CC4'] };
  var cards = secs.map(function (sc) { return { title: sc.title, color: sc.color, total: sc.title === 'DEDUCTION' ? 'Total deduction ' + sc.total : null,
    rows: sc.rows.map(function (r) { var it = String(r.dates || '').split('\n').filter(Boolean);
      return { name: r.name, items: [{ d: it.join(', '), desc: r.desc.replace('\n', ' ') }], rem: r.rem ? 'HR: ' + r.rem : '', remColor: sc.title === 'NO ADD-BACK' ? '#8A5A00' : null,
        badge: BADGE[sc.title] || [r.amt || '—', sc.title === 'DEDUCTION' ? '#FDE7EA' : '#E9F6EF', sc.title === 'DEDUCTION' ? '#B50C20' : '#127A45'] }; }) }; });
  var chips = [[V.length, 'With add-back', '#6EE7A8']].concat(DD.length ? [[DD.length, 'Deduction', '#FF9AA8']] : []).concat([[NA.length, 'No add-back', '#FFD37A'], [CP.length, 'Complete payment', '#C7B8FF']]);
  var cv = await cardImage({ kicker: 'ADD-BACK NOTICE', title: a.station, sub: ['CAPAREL', a.code, a.company].filter(Boolean).join(' · '), chips: chips,
    intro: tpl !== JPG.DEFAULT_NOTICE ? note : 'Concerns raised ' + o.cut.long, sections: cards, empty: 'No concern for this station.',
    totalBar: V.length ? ['ADD-BACK ON PAYROLL', refl, ENG.peso(DD.length ? pv + pd : pv), DD.length ? 'Add-back ' + ENG.peso(pv) + '  −  Deduction ' + ENG.peso(Math.abs(pd)) : ''] : null,
    prepared: [meta.preparedBy || (user && user.name) || '', meta.position || (user && user.position) || 'Payroll Support Assistant'],
    footRight: ['Kindly inform the concerned employees.', 'K-Pay · ' + new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })] });
  return cv.toDataURL('image/jpeg', 0.92);
}
async function abPreview(st) {
  var got = null; await run('Making the JPG…', async function () { got = await abJpg(st); }); if (!got) return;
  var d = modal(got.s.station, '<div class="pv-img"><img src="' + got.url + '" alt="Add-back notice for ' + e(got.s.station) + '"></div><div class="pv-acts"><button class="btn red" type="button" id="abdl">⬇ Download JPG</button><button class="btn" type="button" id="abcp">Copy image</button></div>');
  d.classList.add('wide');
  $('#abdl', d).onclick = function () { ANNEX.saveBlob(JPG.dataUrlToBlob(got.url), JPG.fileName(got.s, AB.A)); };
  $('#abcp', d).onclick = async function () { try { var im = new Image(); im.src = got.url; await im.decode(); var cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; cv.getContext('2d').drawImage(im, 0, 0); var bl = await new Promise(function (ok) { cv.toBlob(ok, 'image/png'); }); await navigator.clipboard.write([new ClipboardItem({ 'image/png': bl })]); toast('✓ Copied. Paste it in Viber or the GC.'); } catch (x) { toast('Copying is blocked here. Use Download JPG instead.', true); } };
}
async function abZip(only, pdf) {   // every station notice: ZIP of JPGs, or one PDF
  var list = AB.A.stations.filter(function (s) { return s.valid > 0 && (!only || only.indexOf(s.station) >= 0); });
  if (!list.length) return toast('No station has a validated add-back.', true);
  await abGuard('Making the station notices…', async function () {
    var zip = new JSZip(), meta = abMeta(), doc = pdf ? XL.pdfDoc(false) : null;
    for (var i = 0; i < list.length; i++) {
      busy(true, 'Making ' + (i + 1) + ' / ' + list.length + ' — ' + list[i].station, (i + 1) / list.length);
      var url = await abNotice(list[i], AB.A, meta, abUser());
      if (doc) { var im = new Image(); im.src = url; await im.decode(); var cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; cv.getContext('2d').drawImage(im, 0, 0); XL.addCanvas(doc, cv, i === 0); }
      else zip.file(JPG.fileName(list[i], AB.A), url.split(',')[1], { base64: true });
    }
    busy(true, doc ? 'Saving…' : 'Zipping…');
    if (doc) ANNEX.saveBlob(doc.output('blob'), 'Station Add-back Notices - ' + AB.A.cut.code + '.pdf');
    else ANNEX.saveBlob(await zip.generateAsync({ type: 'blob' }), 'Station Add-back JPGs - ' + AB.A.cut.code + '.zip');
    toast('✓ ' + list.length + ' station notices ready.');
  });
}
function abPPT() { return abGuard('Building the PPT…', function () { return REPORT.build(AB.A, abMeta(), abUser()); }); }
function abDoc() { return abGuard('Building the Annex…', function () { return ANNEX.build(AB.A, abMeta(), abUser()); }); }
function abXls() { return abGuard('Making the Excel report…', function () { return XL.addbackReport(AB.A, abMeta(), abUser()); }); }

var AB_TABS = [['dash', 'Dashboard'], ['jpg', 'Station Notices'], ['list', 'Concerns List'], ['reports', 'Reports']];
PAGES.addback = async function () {
  if (S.q.tab === 'import') return go('hrimport', { from: 'ab' });   // v10.6: one import for the Add-back Report and the Payroll Concerns
  var q = S.q, tab = AB_TABS.some(function (t) { return t[0] === q.tab; }) ? q.tab : 'dash';
  abKillCharts();
  try { await run('Opening the Add-back Report…', async function () { await abBase(); await abComps(); await abCuts(true); await abIndexSync(); }); } catch (er) { return page('Add-back Report', 'Payroll Support · Add-back', '<div class="empty">Could not open the Add-back Report. Check your internet connection and reload.</div>'); }
  var cuts = AB.cuts, id = q.c || (AB.cur && AB.cur.row.id) || (function () { try { return sessionStorage.getItem('ab_cut'); } catch (x) { return null; } })();
  if (!cuts.some(function (c) { return c.id === id; })) id = cuts[0] && cuts[0].id;
  if (id && (!AB.cur || AB.cur.row.id !== id || q.r)) await run('Reading the cut-off…', function () { return abOpen(id); });
  if (!id) { AB.cur = null; AB.A = null; }
  var A = AB.A, b = AB.cur && AB.cur.batch;
  var bar = cuts.length ? '<div class="card abbar"><div class="abb-sel"><label class="small muted" for="abcut">Add-back data</label><select class="inp" id="abcut">' + cuts.map(function (c) { return '<option value="' + e(c.id) + '"' + (c.id === id ? ' selected' : '') + '>' + e(c.tab) + (c.start ? ' · concerns ' + e(ENG.cutoffShort(D(abSun(c.start)), D(addDays(abSun(c.start), 6)))) : '') + '</option>'; }).join('') + '</select></div>' +
    (A ? '<div class="abb-ci"><small>Payroll concerns for</small><b>' + e(A.cut.long) + '</b></div><div class="abb-ci ' + (A.reflect ? 'refl' : 'miss') + '"><small>Add-back to be reflected</small><b>' + e(A.reflect ? A.reflect.long : 'Not set — click Edit cut-offs') + '</b></div><div class="abb-act"><button class="btn sm" type="button" id="abedit">Edit cut-offs</button><button class="btn sm ghost danger" type="button" id="abdel">Delete</button></div>' : '') + '</div>' : '';
  var h = bar + '<div class="segtabs abtabs">' + AB_TABS.map(function (t) { return '<a href="#/addback' + qs({ tab: t[0], c: id || '' }) + '" class="' + (t[0] === tab ? 'on' : '') + '">' + e(t[1]) + '</a>'; }).join('') + '<a href="#/hrimport?from=ab">⬆ Import HR results</a></div><div id="abpg"></div>';
  var pg = await page('Add-back Report', 'Payroll Support · Add-back', h), box = $('#abpg', pg);
  var sel = $('#abcut', pg); if (sel) sel.onchange = function () { go('addback', { tab: tab, c: sel.value }); };
  var ed = $('#abedit', pg); if (ed) ed.onclick = abEditCut;
  var dl = $('#abdel', pg); if (dl) dl.onclick = async function () {
    if (!confirm('Delete the add-back data “' + AB.cur.row.tab + '” (' + (AB.cur.row.rows_count || 0) + ' rows)? This cannot be undone.')) return;
    await run('Deleting…', async function () { must(await sb.from('ab_cutoffs').delete().eq('id', AB.cur.row.id)); }); AB.cur = null; AB.A = null; try { sessionStorage.removeItem('ab_cut'); } catch (x) {} flash('Deleted.'); go('addback', {});
  };
  ({ dash: abDash, jpg: abNotices, list: abList, reports: abReports })[tab](box);
};
function abEditCut() {
  var b = AB.cur.batch, rs = b.reflectStart || (b.start ? addDays(b.start, 14) : '');
  var d = modal('Edit cut-offs · ' + b.tab, '<label class="fld"><span>Data name</span><input class="inp" id="eccname" value="' + e(b.tab) + '"></label><label class="fld"><span>Payroll concerns for</span><select class="inp" id="eccs">' + abSundays(b.start) + '</select></label><label class="fld"><span>Add-back to be reflected</span><select class="inp" id="eccr">' + abSundays(rs) + '</select></label><label class="fld"><span>Prepared by (on the reports)</span><input class="inp" id="eccby" value="' + e(b.preparedBy || abUser().name) + '"></label><label class="fld"><span>Position</span><input class="inp" id="eccpos" value="' + e(b.position || abUser().position) + '"></label><div class="row"><button class="btn red" type="button" id="eccgo">Save</button></div>');
  $('#eccgo', d).onclick = async function () {
    var nm = $('#eccname', d).value.trim(); if (!nm) return toast('Type a name for the data.', true);
    await run('Saving…', function () { return abSave({ tab: nm, start: $('#eccs', d).value, reflect_start: $('#eccr', d).value, prepared_by: $('#eccby', d).value.trim(), position: $('#eccpos', d).value.trim(), report_date: AB.cur.row.report_date || iso(new Date()) }); });
    d.close(); flash('Saved.'); go('addback', { tab: S.q.tab || 'dash', c: AB.cur.row.id, r: Date.now() });
  };
}
function abNone(box) { box.innerHTML = '<div class="card empty"><b>No add-back data yet</b><p>Import HR’s results once: this report and the Payroll Concerns are filled together.</p><a class="btn red" href="#/hrimport?from=ab">⬆ Import HR results</a></div>'; }
function abDash(box) {
  var A = AB.A; if (!A) return abNone(box);
  var ins = REPORT.insights(A), b = AB.cur.batch, cmp;
  if (A.last) { var up = A.last.diff >= 0; cmp = '<div class="cmp"><div class="cmp-b"><small>Last cut-off · ' + e(A.last.label) + '</small><b>' + A.last.count + '</b><span>concerns' + (b.lastTab ? ' · “' + e(b.lastTab) + '”' : '') + '</span></div><div class="cmp-arrow">→</div><div class="cmp-b cur"><small>This cut-off · ' + e(A.cut.short) + '</small><b>' + A.total + '</b><span>concerns</span></div><div class="cmp-b diff ' + (up ? 'up' : 'down') + '"><small>Difference</small><b>' + (up ? '+' : '') + A.last.diff + '</b><span>' + (up ? '+' : '') + A.last.pct.toFixed(1) + '% ' + (up ? 'more' : 'fewer') + '</span></div></div><p class="muted small">Detected automatically from the previous add-back data. Used on the PPT’s comparison slide.</p>'; }
  else cmp = '<p class="muted">No earlier add-back data was found, so there’s nothing to compare yet. It fills in when you import the next cut-off.</p>';
  box.innerHTML = '<div class="alert info abnote"><b>i</b> <span>' + (A.reflect ? '<b>' + peso(A.amount) + '</b> will be added back and reflected on the payroll for <b>' + e(A.reflect.long) + '</b>.' : '<b>Set “Add-back to be reflected”</b> (Edit cut-offs). It prints on every station JPG.') + '</span></div>' +
    '<div class="kpis abk">' + abKpi(A.total, 'Payroll concerns raised', A.last ? (A.last.diff >= 0 ? '+' : '') + A.last.diff + ' vs. last cut-off' : 'Cut-off ' + A.cut.short, AB_R) + abKpi(A.validCount, 'Valid (with add-back)', ENG.pct(A.validCount, A.base, 0) + ' of concerns' + (A.complete.length ? ' (excl. Complete Payment)' : '') + (A.pending.length ? ' · ' + A.pending.length + ' for checking' : '')) +
    abKpi(peso(A.amount), 'Total amount added back', 'Avg ' + peso(A.avg) + ' per valid concern', AB_P) + abKpi(A.complete.length, 'Complete Payment', 'Already paid in full · OK, no add-back', AB_G) + abKpi(A.employees, 'Employees concerned', A.stationCount + ' stations') +
    abKpi(A.highCount, 'High-severity (₱1,000+)', ENG.pct(A.bySeverity[0].amount, A.amount, 0) + ' of add-back', AB_R) + abKpi(A.lateCount, 'Raised from earlier cut-offs', peso(A.lateAmount) + ' add-back') + abKpi(A.highest ? peso(A.highest.amount) : '—', 'Highest single add-back', A.highest ? e(A.highest.name.split(',')[0] + ' · ' + A.highest.station) : '') + '</div>' +
    '<div class="card"><h3>Comparative data · last cut-off vs. this cut-off</h3>' + cmp + '</div>' +
    '<div class="abgrid g2"><div class="card"><h3>Add-back per company</h3><p class="muted small">Amount returned to employees, ₱</p><div class="chart-box"><canvas id="ch-comp"></canvas></div></div><div class="card"><h3>Concerns per description</h3><p class="muted small">Classified by the first issue written</p><div class="chart-box"><canvas id="ch-cat"></canvas></div></div></div>' +
    '<div class="abgrid g3"><div class="card"><h3>Severity</h3><p class="muted small">High ₱1,000+ · Medium ₱500–999 · Low &lt;₱500</p><div class="chart-box sm"><canvas id="ch-sev"></canvas></div></div><div class="card"><h3>Root cause</h3><p class="muted small">Based on HR remarks</p>' + abTable(['Root cause', 'Count', 'Add-back'], A.byRoot.map(function (t) { return [t.key, t.count, peso(t.amount)]; })) + '<p class="muted small">' + e(ins.causes) + '</p></div><div class="card"><h3>Timeliness</h3><p class="muted small">Cut-off of the concern vs. this cut-off</p>' + abTable(['Timeliness', 'Count', 'Add-back'], A.byTimeliness.map(function (t) { return [t.key, t.count, peso(t.amount)]; })) + '</div></div>' +
    '<div class="abgrid g32"><div class="card"><h3>Top 5 stations</h3><p class="muted small">' + e(ins.top5) + '</p><div class="tw"><table class="t cards"><thead><tr><th>#</th><th>Station</th><th class="c">Concerns</th><th class="r">Add-back</th><th>Main concern</th><th></th></tr></thead><tbody>' + A.top5.map(function (t, i) { return '<tr><td data-l="#">' + (i + 1) + '</td><td data-l="Station"><b>' + e(t.station) + '</b></td><td class="c" data-l="Concerns">' + t.count + '</td><td class="r nowrap" data-l="Add-back">' + peso(t.amount) + '</td><td data-l="Main concern">' + e(t.main) + '</td><td><button class="btn ghost sm" type="button" data-prev="' + e(t.station) + '">JPG</button></td></tr>'; }).join('') + '</tbody></table></div></div>' +
    '<div class="card"><h3>Generate</h3><p class="muted small">Everything uses “' + e(b.tab) + '”.</p><div class="abgen"><button class="btn red" type="button" id="d-zip">⬇ All station JPGs (ZIP)</button><button class="btn" type="button" id="d-ppt">⬇ PPT report</button><button class="btn ghost" type="button" id="d-xls">⬇ Excel report (with graphs)</button><button class="btn ghost" type="button" id="d-doc">⬇ Annex (Word)</button></div>' + (A.excluded && A.excluded.length ? '<p class="muted small">' + A.excluded.length + ' negative-amount row(s) left out (overpayment adjustments).</p>' : '') + '</div></div>';
  var co = A.byCompany.filter(function (t) { return t.count; }).sort(function (x, y) { return y.amount - x.amount; });
  abBar('ch-comp', co.map(function (t) { return t.abbr; }), co.map(function (t) { return t.amount; }), AB_P, true);
  abBar('ch-cat', A.byCategory.map(function (t) { return ENG.CAT_SHORT[t.key] || t.key; }), A.byCategory.map(function (t) { return t.count; }), AB_P, false);
  if (typeof Chart !== 'undefined' && $('#ch-sev')) AB.charts.sev = new Chart($('#ch-sev'), { type: 'bar', data: { labels: ['High', 'Medium', 'Low'], datasets: [{ data: A.bySeverity.map(function (t) { return t.count; }), backgroundColor: [AB_R, AB_O, AB_G], borderRadius: 4, barPercentage: .6 }] },
    options: { maintainAspectRatio: false, animation: false, layout: { padding: { top: 18 } }, plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (t) { return t.raw + ' concerns · ' + peso(A.bySeverity[t.dataIndex].amount); } } } }, scales: { y: { grid: { color: '#EEEDF6' }, border: { display: false }, ticks: { color: '#595959' } }, x: { grid: { display: false }, ticks: { color: '#262626', font: { weight: '600' } } } } }, plugins: [abLabels(false)] });
  $$('[data-prev]', box).forEach(function (x) { x.onclick = function () { abPreview(x.dataset.prev); }; });
  $('#d-zip', box).onclick = function () { abZip(); }; $('#d-ppt', box).onclick = abPPT; $('#d-xls', box).onclick = abXls; $('#d-doc', box).onclick = abDoc;
}
function abNotices(box) {
  var A = AB.A; if (!A) return abNone(box);
  var b = AB.cur.batch, comps = AB.comps;
  box.innerHTML = '<div class="card"><h3>Note printed on every station JPG</h3><p class="muted small">{reflect} becomes “' + e(A.reflect ? A.reflect.long : 'not set') + '”. You can also use {cutoff}, {station}, {count} and {amount}.</p><textarea class="inp" id="st-notice" rows="3">' + e(b.notice || JPG.DEFAULT_NOTICE) + '</textarea><div class="row"><button class="btn sm" type="button" id="st-save">Save note</button><button class="btn ghost sm" type="button" id="st-reset">Use default wording</button></div></div>' +
    '<div class="card"><div class="st-sent" id="st-sent"></div><div class="filters abf"><input class="inp" id="st-q" type="search" placeholder="Search station or employee…"><select class="inp" id="st-sf"><option value="">Sent and not sent</option><option value="no">Not sent yet</option><option value="yes">Sent ✓</option></select><select class="inp" id="st-co"><option value="">All companies</option>' + comps.map(function (c) { return '<option value="' + e(c.code) + '">' + e(c.code + ' · ' + c.abbr) + '</option>'; }).join('') + '</select></div>' +
    '<div class="row abacts"><button class="btn ghost sm" type="button" id="st-sel">⬇ Selected (ZIP)</button><button class="btn ghost sm" type="button" id="st-pdf">⬇ All notices in one PDF</button><button class="btn red sm" type="button" id="st-all">⬇ All JPGs (ZIP)</button>' + XL.btns('st-x', 'Station list:') + '</div>' +
    '<div class="tw"><table class="t cards"><thead><tr><th><input type="checkbox" id="st-chk" aria-label="Select all"></th><th>Station</th><th>Company</th><th class="c">Employees</th><th class="c">Concerns</th><th class="r">Add-back</th><th></th><th class="c">Sent?</th></tr></thead><tbody id="st-body"></tbody><tfoot id="st-foot"></tfoot></table></div></div>';
  function SENT() { return AB.cur.row.sent || {}; }
  function list() { var q = $('#st-q', box).value.toLowerCase(), co = $('#st-co', box).value, sf = $('#st-sf', box).value; return A.stations.filter(function (s) { var sn = !!SENT()[s.station]; return (!sf || (sf === 'yes') === sn) && (!co || s.code === co) && (!q || s.station.toLowerCase().indexOf(q) >= 0 || s.rows.some(function (r) { return r.name.toLowerCase().indexOf(q) >= 0; })); }).sort(function (x, y) { return x.station.localeCompare(y.station, 'en', { numeric: true }); }); }
  function tags(rows) { var p = rows.filter(function (r) { return r.status === 'Pending'; }).length, c = rows.filter(function (r) { return r.status === 'Complete'; }).length, d = rows.filter(function (r) { return r.status === 'Deduction'; }).length; return (p ? ' <span class="abtag Pending">' + p + ' no add-back</span>' : '') + (c ? ' <span class="abtag ok">' + c + ' complete</span>' : '') + (d ? ' <span class="abtag ded">' + d + ' deduction</span>' : ''); }
  function draw() {
    var L = list();
    $('#st-body', box).innerHTML = L.map(function (s) { return '<tr><td><input type="checkbox" data-s="' + e(s.station) + '"' + (AB.sel[s.station] ? ' checked' : '') + ' aria-label="Select ' + e(s.station) + '"></td><td data-l="Station"><b>' + e(s.station) + '</b></td><td data-l="Company">' + e(s.code + ' · ' + s.abbr) + '</td><td class="c" data-l="Employees">' + s.employees + '</td><td class="c" data-l="Concerns">' + s.count + tags(s.rows) + '</td><td class="r nowrap" data-l="Add-back"><b>' + peso(s.amount) + '</b></td><td class="nowrap"><button class="btn ghost sm" type="button" data-prev="' + e(s.station) + '">Preview</button> <button class="btn sm" type="button" data-dl="' + e(s.station) + '">JPG</button></td><td class="c nowrap" data-l="Sent?">' + (SENT()[s.station] ? '<button class="sentok on" type="button" data-ok="' + e(s.station) + '" title="Sent by ' + e(SENT()[s.station].by || '') + ' · ' + e(dtime(SENT()[s.station].at)) + ' — tap to undo">✓ Sent<small>' + e(dtime(SENT()[s.station].at)) + '</small></button>' : '<button class="sentok" type="button" data-ok="' + e(s.station) + '">Okay</button>') + '</td></tr>'; }).join('') || '<tr><td colspan="8" class="empty">No station matches.</td></tr>';
    var all = A.stations.length, ns = A.stations.filter(function (s) { return SENT()[s.station]; }).length;
    $('#st-sent', box).innerHTML = '<div class="ss-t"><b>' + ns + ' of ' + all + '</b> station notices sent</div><div class="ss-bar"><i style="width:' + (all ? Math.round(ns / all * 100) : 0) + '%"></i></div><small class="muted">Tap <b>Okay</b> after sending a station’s notice to its GC.</small>';
    var t = L.reduce(function (a, s) { a.e += s.employees; a.c += s.count; a.a += s.amount; return a; }, { e: 0, c: 0, a: 0 });
    $('#st-foot', box).innerHTML = '<tr><td></td><td>' + L.length + ' stations</td><td></td><td class="c">' + t.e + '</td><td class="c">' + t.c + '</td><td class="r nowrap">' + peso(t.a) + '</td><td></td><td class="c">' + L.filter(function (s) { return SENT()[s.station]; }).length + ' sent</td></tr>';
    $$('[data-ok]', box).forEach(function (x) { x.onclick = async function () { var st = x.dataset.ok, cur = Object.assign({}, SENT()), was = !!cur[st];
      if (was && !confirm('Mark “' + st + '” as NOT sent?')) return;
      if (was) delete cur[st]; else cur[st] = { by: S.me.name || userLabel(S.me.email), at: new Date().toISOString() };
      try { await abSave({ sent: cur }); } catch (er) { return toast(e(errText(er)), true); }
      toast(was ? 'Marked as not sent.' : '✓ ' + e(st) + ' — notice sent.'); draw(); }; });
    $$('[data-prev]', box).forEach(function (x) { x.onclick = function () { abPreview(x.dataset.prev); }; });
    $$('[data-dl]', box).forEach(function (x) { x.onclick = function () { abGuard('Making the JPG…', async function () { var g = await abJpg(x.dataset.dl); if (g) ANNEX.saveBlob(JPG.dataUrlToBlob(g.url), JPG.fileName(g.s, AB.A)); }); }; });
    $$('[data-s]', box).forEach(function (x) { x.onchange = function () { AB.sel[x.dataset.s] = x.checked; }; });
  }
  $('#st-q', box).oninput = draw; $('#st-co', box).onchange = draw; $('#st-sf', box).onchange = draw;
  $('#st-chk', box).onchange = function () { var on = this.checked; list().forEach(function (s) { AB.sel[s.station] = on; }); draw(); };
  $('#st-all', box).onclick = function () { abZip(); }; $('#st-pdf', box).onclick = function () { abZip(null, true); };
  $('#st-sel', box).onclick = function () { var s = Object.keys(AB.sel).filter(function (k) { return AB.sel[k]; }); if (!s.length) return toast('Tick at least one station.', true); abZip(s); };
  $('#st-reset', box).onclick = function () { $('#st-notice', box).value = JPG.DEFAULT_NOTICE; };
  $('#st-save', box).onclick = async function () { await run('Saving note…', function () { return abSave({ notice: $('#st-notice', box).value }); }); toast('✓ Note saved.'); };
  XL.wire('st-x', function (kind) { var L = list(); return XL.section(kind, { title: 'Add-back per Station · ' + A.cut.short, subtitle: 'Payroll Cut-off ' + A.cut.long + (A.reflect ? ' | reflected on ' + A.reflect.long : ''), file: 'Add-back per Station - ' + A.cut.code,
    cols: [{ h: 'Station', k: 'station', w: 30 }, { h: 'Company', get: function (t) { return t.code + ' · ' + t.abbr; }, w: 14 }, { h: 'Employees', k: 'employees', t: 'n0', a: 'c', w: 10 }, { h: 'Concerns', k: 'count', t: 'n0', a: 'c', w: 10 }, { h: 'Valid', k: 'valid', t: 'n0', a: 'c', w: 8 }, { h: 'Complete Payment', get: function (t) { return t.rows.filter(function (r) { return r.status === 'Complete'; }).length; }, t: 'n0', a: 'c', w: 12 }, { h: 'Add-back', k: 'amount', t: 'peso', a: 'r', w: 15 }, { h: 'Main concern', k: 'main', w: 34 }],
    rows: L, total: { station: L.length + ' stations', code: '', abbr: '', employees: L.reduce(function (a, s) { return a + s.employees; }, 0), count: L.reduce(function (a, s) { return a + s.count; }, 0), valid: L.reduce(function (a, s) { return a + s.valid; }, 0), rows: [], amount: L.reduce(function (a, s) { return a + s.amount; }, 0), main: '' } }); });
  draw();
}
function abList(box) {
  var A = AB.A; if (!A) return abNone(box);
  function opts(a) { return a.map(function (x) { return '<option>' + e(x) + '</option>'; }).join(''); }
  box.innerHTML = '<div class="card"><div class="filters abf"><input class="inp" id="cq" type="search" placeholder="Search employee, station, description…"><select class="inp" id="cc"><option value="">All companies</option>' + AB.comps.map(function (c) { return '<option value="' + e(c.code) + '">' + e(c.code + ' · ' + c.abbr) + '</option>'; }).join('') + '</select><select class="inp" id="ck"><option value="">All descriptions</option>' + opts(ENG.CATEGORIES) + '</select><select class="inp" id="cs"><option value="">All status</option>' + opts(ENG.SEVERITIES) + '<option value="Pending">No add-back</option><option value="Complete">Complete Payment</option></select><select class="inp" id="ct"><option value="">All timeliness</option>' + opts(ENG.TIMELINESS) + '</select></div><div class="row abacts">' + XL.btns('c-x', 'Shown list:') + '</div>' +
    '<div class="tw abtall"><table class="t cards"><thead><tr><th>No.</th><th>Company</th><th>Employee</th><th>Station</th><th>Date(s)</th><th>Description of concern</th><th>Cut-off</th><th class="r">Add-back</th><th>Status</th></tr></thead><tbody id="cb"></tbody><tfoot id="cf"></tfoot></table></div></div>';
  var shown = [];
  function status(t) { return t.status === 'Valid' ? '<span class="abtag ' + e(t.severity) + '">' + e(t.severity) + '</span>' : t.status === 'Complete' ? '<span class="abtag ok">Complete Payment</span>' : '<span class="abtag Pending">No add-back</span>' + (t.noAddWhy ? '<div class="small muted">HR: ' + e(t.noAddWhy) + '</div>' : ''); }
  function draw() {
    var q = $('#cq', box).value.toLowerCase(), co = $('#cc', box).value, k = $('#ck', box).value, st = $('#cs', box).value, tl = $('#ct', box).value;
    shown = A.sorted.filter(function (t) { return !(co && t.code !== co || k && t.category !== k || st && ((st === 'Pending' || st === 'Complete') ? t.status !== st : t.status !== 'Valid' || t.severity !== st) || tl && t.timeliness !== tl || q && (t.name + ' ' + t.station + ' ' + t.desc).toLowerCase().indexOf(q) < 0); });
    $('#cb', box).innerHTML = shown.map(function (t, i) { return '<tr><td data-l="No.">' + (i + 1) + '</td><td class="nowrap" data-l="Company">' + e(t.code + ' – ' + t.abbr) + '</td><td data-l="Employee"><b>' + e(t.name) + '</b></td><td data-l="Station">' + e(t.station) + '</td><td class="ml" data-l="Date(s)">' + e(t.dates) + '</td><td class="ml" data-l="Description">' + e(t.desc) + '</td><td class="nowrap" data-l="Cut-off">' + e(t.cutoff) + (t.late ? '<br><span class="abtag late">' + e(t.late) + ' late</span>' : '') + '</td><td class="r nowrap" data-l="Add-back"><b>' + (t.status === 'Valid' ? peso(t.amount) : '—') + '</b></td><td data-l="Status">' + status(t) + '</td></tr>'; }).join('') || '<tr><td colspan="9" class="empty">No concern matches.</td></tr>';
    $('#cf', box).innerHTML = '<tr><td colspan="7">' + shown.length + ' concerns</td><td class="r nowrap">' + peso(shown.reduce(function (a, t) { return a + (t.status === 'Valid' ? t.amount : 0); }, 0)) + '</td><td></td></tr>';
  }
  ['cq', 'cc', 'ck', 'cs', 'ct'].forEach(function (k) { var x = $('#' + k, box); x.oninput = draw; x.onchange = draw; });
  draw();
  XL.wire('c-x', function (kind) { return XL.section(kind, { title: 'Payroll Concerns List · ' + A.cut.short, subtitle: 'CAPAREL | Payroll Cut-off ' + A.cut.long + ' | ' + shown.length + ' concerns shown', file: 'Concerns List - ' + A.cut.code, cols: XL.concernCols(), rows: shown, perPage: 25,
    total: { code: '', abbr: '', name: 'Total', station: '', dates: '', desc: shown.length + ' concerns', cutoff: '', remarks: '', status: 'Valid', amount: shown.reduce(function (a, t) { return a + (t.status === 'Valid' ? t.amount : 0); }, 0), severity: '', timeliness: '' },
    rowStyle: function (t) { return t.status === 'Complete' ? { fill: XL.GRN } : t.status === 'Pending' ? { fill: XL.YEL } : null; } }); });
}
function abReports(box) {
  var A = AB.A; if (!A) return abNone(box);
  var b = AB.cur.batch, ch = REPORT.parseList(b.challenges, REPORT.defaultChallenges(A)), ac = REPORT.parseList(b.actions, REPORT.defaultActions()), ST = ['Development ongoing', 'In practice', 'Planned', 'Done'];
  box.innerHTML = '<div class="abgrid g2"><div class="card abrep"><div class="ri ppt">PPT</div><div><h3>Weekly PPT report</h3><p class="muted">12 slides in the Stations Department template, including the comparison slide' + (A.last ? ' (' + A.last.count + ' → ' + A.total + ', detected)' : '') + '.</p><button class="btn" type="button" id="r-ppt">⬇ Download .pptx</button></div></div>' +
    '<div class="card abrep"><div class="ri doc">DOC</div><div><h3>Annex (Word)</h3><p class="muted">Annex A–G: methodology, summary tables, per company, full list, earlier cut-offs, validated pending, per-station add-back.</p><button class="btn" type="button" id="r-doc">⬇ Download .docx</button></div></div>' +
    '<div class="card abrep"><div class="ri xls">XLS</div><div><h3>Excel report</h3><p class="muted">Summary with graphs, per company, description &amp; cause, severity &amp; timeliness, per station, earlier cut-offs and the full concerns list.</p><button class="btn" type="button" id="r-xls">⬇ Download .xlsx</button></div></div>' +
    '<div class="card abrep"><div class="ri jpg">JPG</div><div><h3>Station notices</h3><p class="muted">' + A.stations.filter(function (s) { return s.valid; }).length + ' stations with validated add-back, one JPG each, zipped.</p><button class="btn red" type="button" id="r-zip">⬇ Download ZIP</button></div></div></div>' +
    '<div class="card"><h3>Slide 10 · Challenges</h3><p class="muted small">Filled in with this cut-off’s numbers. Edit if needed, then save.</p><div class="tw"><table class="t abedit"><thead><tr><th style="width:26%">Challenge</th><th>What we observed</th><th style="width:28%">Action</th><th></th></tr></thead><tbody id="ch-b"></tbody></table></div><div class="row"><button class="btn ghost sm" type="button" id="ch-add">+ Add row</button><button class="btn ghost sm" type="button" id="ch-auto">Reset to automatic</button></div></div>' +
    '<div class="card"><h3>Slide 11 · Action plan</h3><p class="muted small">The status shows as a colored pill on the slide.</p><div class="tw"><table class="t abedit"><thead><tr><th style="width:26%">Action</th><th>Description</th><th style="width:18%">Status</th><th></th></tr></thead><tbody id="ac-b"></tbody></table></div><div class="row"><button class="btn ghost sm" type="button" id="ac-add">+ Add row</button><button class="btn ghost sm" type="button" id="ac-auto">Reset to default</button><button class="btn red" type="button" id="rp-save">Save challenges &amp; action plan</button></div></div>';
  function dc() { $('#ch-b', box).innerHTML = ch.map(function (r, i) { return '<tr><td><textarea class="inp" data-i="' + i + '" data-k="c">' + e(r.c) + '</textarea></td><td><textarea class="inp" data-i="' + i + '" data-k="o">' + e(r.o) + '</textarea></td><td><textarea class="inp" data-i="' + i + '" data-k="a">' + e(r.a) + '</textarea></td><td><button class="btn ghost sm" type="button" data-del="' + i + '" aria-label="Delete row">✕</button></td></tr>'; }).join('');
    $$('#ch-b textarea', box).forEach(function (x) { x.oninput = function () { ch[+x.dataset.i][x.dataset.k] = x.value; }; }); $$('#ch-b [data-del]', box).forEach(function (x) { x.onclick = function () { ch.splice(+x.dataset.del, 1); dc(); }; }); }
  function da() { $('#ac-b', box).innerHTML = ac.map(function (r, i) { return '<tr><td><textarea class="inp" data-i="' + i + '" data-k="t">' + e(r.t) + '</textarea></td><td><textarea class="inp" data-i="' + i + '" data-k="d">' + e(r.d) + '</textarea></td><td><select class="inp" data-i="' + i + '" data-k="s">' + ST.concat(ST.indexOf(r.s) < 0 && r.s ? [r.s] : []).map(function (s) { return '<option' + (s === r.s ? ' selected' : '') + '>' + e(s) + '</option>'; }).join('') + '</select></td><td><button class="btn ghost sm" type="button" data-del="' + i + '" aria-label="Delete row">✕</button></td></tr>'; }).join('');
    $$('#ac-b textarea, #ac-b select', box).forEach(function (x) { x.oninput = x.onchange = function () { ac[+x.dataset.i][x.dataset.k] = x.value; }; }); $$('#ac-b [data-del]', box).forEach(function (x) { x.onclick = function () { ac.splice(+x.dataset.del, 1); da(); }; }); }
  dc(); da();
  $('#ch-add', box).onclick = function () { ch.push({ c: '', o: '', a: '' }); dc(); }; $('#ac-add', box).onclick = function () { ac.push({ t: '', d: '', s: 'Planned' }); da(); };
  $('#ch-auto', box).onclick = function () { ch = REPORT.defaultChallenges(A); dc(); }; $('#ac-auto', box).onclick = function () { ac = REPORT.defaultActions(); da(); };
  $('#rp-save', box).onclick = async function () { await run('Saving…', function () { return abSave({ challenges: JSON.stringify(ch), actions: JSON.stringify(ac) }); }); toast('✓ Saved.'); };
  $('#r-ppt', box).onclick = function () { AB.cur.batch.challenges = JSON.stringify(ch); AB.cur.batch.actions = JSON.stringify(ac); abPPT(); };
  $('#r-doc', box).onclick = abDoc; $('#r-xls', box).onclick = abXls; $('#r-zip', box).onclick = function () { abZip(); };
}
/* ---------- Uploadtrix: which stations confirmed their attendance (DONE / MANUAL) per cut-off ---------- */
var UPX_ST = { DONE: 'DONE · Uploadtrix', MANUAL: 'MANUAL', '': 'Not yet confirmed' };
function upxRow(r) { return { no: r.no, station: r.station, company: r.company, status: r.status || '', remarks: r.remarks || '', by: r.by_name || '', at: r.at ? dtime(r.at) : '' }; }
PAGES.upx = async function () {
  try { await run('Opening Uploadtrix…', function () { return abBase(); }); } catch (er) { return page('Uploadtrix', 'Payroll Support · Attendance per cut-off', '<div class="empty">Could not open Uploadtrix. Check your internet connection and reload.</div>'); }
  var cuts = must(await sb.from('upx_cutoffs').select('*').order('start', { ascending: false })) || [], q = S.q;
  if (!cuts.length) { var pg0 = await page('Uploadtrix', 'Payroll Support · Attendance per cut-off', '<div class="card empty"><b>No Uploadtrix cut-off yet</b><p>Create a cut-off to track which stations already confirmed their attendance: <b>DONE</b> (through Uploadtrix) or <b>MANUAL</b>. The report of confirmed and not-yet-confirmed stations comes as JPG, PDF or Excel.</p><button class="btn red" type="button" id="ux-new">＋ New cut-off</button></div>'); $('#ux-new', pg0).onclick = function () { upxNew(cuts); }; return; }
  var id = q.c || (function () { try { return sessionStorage.getItem('upx_cut'); } catch (x) { return null; } })(); if (!cuts.some(function (c) { return c.id === id; })) id = cuts[0].id;
  try { sessionStorage.setItem('upx_cut', id); } catch (x) {}
  var cut = cuts.filter(function (c) { return c.id === id; })[0], label = ENG.cutoffLong(D(cut.start), D(cut.end_date));
  var rows = (must(await sb.from('upx_rows').select('*').eq('cutoff_id', id)) || []).map(upxRow).sort(function (a, b) { return (+a.no || 999) - (+b.no || 999) || a.station.localeCompare(b.station); });
  var counts = {}; (must(await sb.from('upx_rows').select('cutoff_id,status')) || []).forEach(function (r) { var c = counts[r.cutoff_id] = counts[r.cutoff_id] || { n: 0, ok: 0 }; c.n++; if (r.status) c.ok++; });
  var comps = {}; rows.forEach(function (r) { if (r.company) comps[r.company] = 1; });
  var h = '<div class="card abbar"><div class="abb-sel"><label class="small muted" for="uxcut">Cut-off</label><select class="inp" id="uxcut">' + cuts.map(function (c) { var k = counts[c.id] || { n: 0, ok: 0 }; return '<option value="' + e(c.id) + '"' + (c.id === id ? ' selected' : '') + '>Cut-off ' + e(ENG.cutoffLong(D(c.start), D(c.end_date))) + ' · ' + k.ok + '/' + k.n + '</option>'; }).join('') + '</select></div><div class="abb-act"><button class="btn red sm" type="button" id="ux-new">＋ New cut-off</button><button class="btn ghost sm danger" type="button" id="ux-del">Delete</button></div></div>' +
    '<div class="kpis abk" id="ux-k"></div><div class="card"><div class="segtabs" id="ux-f">' + [['', 'All'], ['NONE', 'Not yet confirmed'], ['DONE', 'DONE · Uploadtrix'], ['MANUAL', 'MANUAL']].map(function (t) { return '<a href="javascript:void 0" data-uf="' + t[0] + '" class="' + ((S.uxFlt || '') === t[0] ? 'on' : '') + '">' + t[1] + '</a>'; }).join('') + '</div>' +
    '<div class="filters abf"><input class="inp" id="ux-q" type="search" placeholder="🔍 Search a station…" value="' + e(S.uxQ || '') + '"><select class="inp" id="ux-co"><option value="">All companies</option>' + Object.keys(comps).sort().map(function (c) { return '<option' + (c === S.uxCo ? ' selected' : '') + '>' + e(c) + '</option>'; }).join('') + '</select></div><div class="row abacts">' + XL.btns('ux-r', 'Report:') + '</div>' +
    '<details class="uxbulk"><summary><b>Mark many stations at once</b> · paste station names or numbers (one per line, e.g. from Viber)</summary><div class="abform"><label class="fld wide"><span>Stations</span><textarea class="inp" id="ux-paste" rows="5" placeholder="58-San Leonardo&#10;Sta. Rita&#10;112"></textarea></label><label class="fld"><span>Mark as</span><select class="inp" id="ux-bs"><option value="DONE">DONE · Uploadtrix</option><option value="MANUAL">MANUAL</option><option value="">Not yet confirmed (clear)</option></select><button class="btn red" id="ux-bgo" type="button">Apply</button></label></div><div id="ux-bmsg"></div></details>' +
    '<div class="tw abtall"><table class="t cards"><thead><tr><th>No.</th><th>Station</th><th>Status</th><th>Confirm</th><th style="min-width:180px">Remarks</th><th>Updated</th></tr></thead><tbody id="ux-b"></tbody></table></div><p class="muted small">DONE = the station confirmed through Uploadtrix. MANUAL = confirmed another way (Viber, call, paper). Every click is saved right away.</p></div>';
  var pg = await page('Uploadtrix', 'Payroll Support · Attendance per cut-off', h);
  $('#uxcut', pg).onchange = function () { go('upx', { c: this.value }); };
  $('#ux-new', pg).onclick = function () { upxNew(cuts); };
  $('#ux-del', pg).onclick = async function () { if (!confirm('Delete the Uploadtrix cut-off ' + label + ' and its ' + rows.length + ' station rows? This cannot be undone.')) return; await run('Deleting…', async function () { must(await sb.from('upx_cutoffs').delete().eq('id', id)); }); try { sessionStorage.removeItem('upx_cut'); } catch (x) {} flash('Deleted.'); go('upx', {}); };
  function kpis() {
    var d = 0, m = 0; rows.forEach(function (r) { if (r.status === 'DONE') d++; else if (r.status === 'MANUAL') m++; }); var n = rows.length, not = n - d - m, pct = n ? (d + m) / n : 0;
    $('#ux-k', pg).innerHTML = abKpi((d + m) + ' / ' + n, 'Stations confirmed', 'Cut-off ' + e(label)) + abKpi(d, 'DONE · Uploadtrix', 'Confirmed through Uploadtrix', AB_G) + abKpi(m, 'MANUAL', 'Confirmed another way', '#1C64C2') + abKpi(not, 'Not yet confirmed', 'Follow up these stations', not ? AB_R : '') +
      '<div class="kpi uxg"><div class="gauge" role="img" aria-label="' + Math.round(pct * 100) + '% confirmed"><i class="d" style="width:' + (n ? d / n * 100 : 0) + '%"></i><i class="m" style="width:' + (n ? m / n * 100 : 0) + '%"></i></div><small class="muted">' + Math.round(pct * 100) + '% confirmed · green DONE, blue MANUAL, red not yet</small></div>';
  }
  function draw() {
    S.uxQ = $('#ux-q', pg).value; S.uxCo = $('#ux-co', pg).value;
    var q2 = S.uxQ.toLowerCase().trim(), co = S.uxCo, fl = S.uxFlt || '';
    var L = rows.filter(function (r) { return !(fl === 'NONE' && r.status || fl && fl !== 'NONE' && r.status !== fl || co && r.company !== co || q2 && (r.station + ' ' + r.company).toLowerCase().indexOf(q2) < 0); });
    $('#ux-b', pg).innerHTML = L.map(function (r) { var k = r.status || 'NONE'; return '<tr class="upx-' + k + '"><td data-l="No.">' + e(r.no) + '</td><td data-l="Station"><b>' + e(r.station) + '</b><div class="small muted">' + e(r.company) + '</div></td><td data-l="Status"><span class="upx-st ' + k + '">' + UPX_ST[r.status || ''] + '</span></td><td class="nowrap" data-l="Confirm"><span class="upx-b"><button type="button" class="d' + (r.status === 'DONE' ? ' on' : '') + '" data-us="DONE" data-st="' + e(r.station) + '">DONE</button><button type="button" class="m' + (r.status === 'MANUAL' ? ' on' : '') + '" data-us="MANUAL" data-st="' + e(r.station) + '">MANUAL</button>' + (r.status ? '<button type="button" data-us="" data-st="' + e(r.station) + '" title="Back to not yet confirmed" aria-label="Clear">✕</button>' : '') + '</span></td><td data-l="Remarks"><input class="inp upx-rm" data-rm="' + e(r.station) + '" value="' + e(r.remarks) + '" placeholder="Optional" aria-label="Remarks for ' + e(r.station) + '"></td><td class="small muted nowrap" data-l="Updated">' + (r.by ? e(r.by) + '<br>' + e(r.at) : '—') + '</td></tr>'; }).join('') || '<tr><td colspan="6" class="empty">No station matches.</td></tr>';
    $$('[data-us]', pg).forEach(function (x) { x.onclick = function () { save([{ station: x.dataset.st, status: x.dataset.us }]); }; });
    $$('[data-rm]', pg).forEach(function (x) { x.onchange = function () { save([{ station: x.dataset.rm, remarks: x.value }]); }; });
  }
  var chain = Promise.resolve(), me = S.me.name || userLabel(S.me.email);
  function save(ups) {
    var by = {}, recs = []; rows.forEach(function (r) { by[ATT.stationKey(r.station)] = r; });
    ups.forEach(function (u) { var r = by[ATT.stationKey(u.station)]; if (!r) return; if (u.status !== undefined) r.status = u.status; if (u.remarks !== undefined) r.remarks = u.remarks; r.by = me; r.at = 'saving…'; recs.push({ cutoff_id: id, station: r.station, no: r.no, company: r.company, status: r.status, remarks: r.remarks, by_name: me, at: new Date().toISOString() }); });
    kpis(); if (!(document.activeElement && document.activeElement.classList.contains('upx-rm'))) draw();
    chain = chain.then(async function () { must(await sb.from('upx_rows').upsert(recs)); recs.forEach(function (x) { var r = by[ATT.stationKey(x.station)]; if (r && r.at === 'saving…') r.at = dtime(x.at); }); if (!(document.activeElement && document.activeElement.classList.contains('upx-rm'))) draw(); })
      .catch(function (er) { toast('Not saved: ' + e(errText(er)) + '. Reload the cut-off and try again.', true); });
  }
  $$('[data-uf]', pg).forEach(function (x) { x.onclick = function () { S.uxFlt = x.dataset.uf; $$('[data-uf]', pg).forEach(function (y) { y.classList.toggle('on', y === x); }); draw(); }; });
  $('#ux-q', pg).oninput = draw; $('#ux-co', pg).onchange = draw;
  $('#ux-bgo', pg).onclick = function () {
    var lines = $('#ux-paste', pg).value.split(/\r?\n|,(?![^(]*\))/).map(function (t) { return t.replace(/^\s*[-•*\d.)]+\s+(?=\D)/, '').trim(); }).filter(Boolean);
    if (!lines.length) return toast('Paste at least one station.', true);
    var mark = $('#ux-bs', pg).value, found = [], miss = [];
    lines.forEach(function (t) { var m = PC.stationMatch(t, rows); if (m) { if (found.indexOf(m.station) < 0) found.push(m.station); } else miss.push(t); });
    if (found.length) save(found.map(function (s) { return { station: s, status: mark }; }));
    $('#ux-bmsg', pg).innerHTML = '<p class="small">' + found.length + ' station' + (found.length === 1 ? '' : 's') + ' marked ' + e(UPX_ST[mark]) + '.</p>' + (miss.length ? '<p class="alert warn">Not found: ' + miss.map(e).join(', ') + '</p>' : '');
    if (found.length) $('#ux-paste', pg).value = miss.join('\n');
  };
  XL.wire('ux-r', function (kind) { return XL.upxReport(kind, { label: label, start: cut.start, end: cut.end_date }, rows, abUser()); });
  kpis(); draw();
};
function upxNew(cuts) {
  var used = {}, s0 = addDays(abSun(iso(new Date())), -7); cuts.forEach(function (c) { used[c.start] = 1; });
  while (used[s0]) s0 = addDays(s0, 7);
  var d = modal('New Uploadtrix cut-off', '<p class="muted small">Every active station gets a row, set to <b>Not yet confirmed</b>. Then mark each station <b>DONE</b> (uploaded in Uploadtrix) or <b>MANUAL</b> once it confirms.</p><div class="abform"><label class="fld"><span>From (Sunday)</span><input class="inp" type="date" id="ux-s" value="' + s0 + '"></label><label class="fld"><span>To (Saturday)</span><input class="inp" type="date" id="ux-e" value="' + addDays(s0, 6) + '"></label></div><p class="small" id="ux-pt">' + e(abWeek(s0)) + '</p><div class="row"><button class="btn red" type="button" id="ux-mk">Create cut-off</button></div>');
  $('#ux-s', d).onchange = function () { $('#ux-e', d).value = addDays(this.value, 6); $('#ux-pt', d).textContent = ENG.cutoffLong(D(this.value), D($('#ux-e', d).value)); };
  $('#ux-e', d).onchange = function () { $('#ux-pt', d).textContent = ENG.cutoffLong(D($('#ux-s', d).value), D(this.value)); };
  $('#ux-mk', d).onclick = async function () {
    var s = $('#ux-s', d).value, en = $('#ux-e', d).value || addDays(s, 6); if (!s) return toast('Set the cut-off dates.', true);
    var id = 'U' + s.replace(/-/g, ''); if (cuts.some(function (c) { return c.id === id; })) return toast('This cut-off already exists. Pick it from the list.', true);
    var sts = S.stations.filter(function (x) { return x.active && x.code !== 'TEST'; }).sort(function (a, b) { return (a.no || 999) - (b.no || 999); });
    await run('Creating the cut-off…', async function () {
      must(await sb.from('upx_cutoffs').insert({ id: id, start: s, end_date: en, created_by: S.me.name || userLabel(S.me.email) }));
      for (var i = 0; i < sts.length; i += 200) must(await sb.from('upx_rows').insert(sts.slice(i, i + 200).map(function (x) { return { cutoff_id: id, station: x.name, no: String(x.no || ''), company: x.company || hdiName(x.code) || '' }; })));
    });
    d.close(); flash('✓ Cut-off ' + e(ENG.cutoffLong(D(s), D(en))) + ' created for ' + sts.length + ' stations.'); go('upx', { c: id });
  };
}
/* ================= v11: the manual as slides (Next / Back, swipe, arrow keys, full screen) + the video manual ================= */
Object.assign(ICO, { send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>', file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 15l2 2 4-4"/>', mon: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  mega: '<path d="M3 11v2a1 1 0 0 0 1 1h2l6 4V6l-6 4H4a1 1 0 0 0-1 1Z"/><path d="M16 9a4 4 0 0 1 0 6"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>', play: '<path d="M7 4.5v15l12-7.5z"/>', full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>' });
function msIc(n, c) { return '<span class="ms-ic" style="--c:' + (c || '#0F1F5B') + '">' + ico(n) + '</span>'; }
function msCard(n, c, t, p) { return '<div class="ms-c">' + msIc(n, c) + '<div><b>' + t + '</b>' + (p ? '<p>' + p + '</p>' : '') + '</div></div>'; }
function msPair(a, b, c) { return '<div class="ms-pr"><span>' + a + '</span><i>' + ico('arrow') + '</i><b' + (c ? ' class="' + c + '"' : '') + '>' + b + '</b></div>'; }
var MS_AR = '<i class="ms-ar">' + ico('arrow') + '</i>';
// [section, step label, title, body, dark]
var MSL = [
  ['start', '', '', '<div class="ms-cover"><h1>K-Pay</h1><p>Ang Kaagapay sa Payroll Concerns</p><small>Manual para sa mga station · pindutin ang <b>Next</b></small></div>', 1],
  ['start', '', '5 steps lang', '<div class="ms-five">' + [['cal', 'Check HR', 'HR Attendance Processed'], ['mon', 'Check HDI', 'Attendance Summary'], ['file', 'File', 'Tamang filing sa HDI'], ['mega', 'Raise', 'Concern sa K-Pay'], ['send', 'Send', 'Image sa Payroll GC']].map(function (x, i) { return '<div><span>' + ico(x[0]) + '<em>' + (i + 1) + '</em></span><b>' + x[1] + '</b><p>' + x[2] + '</p></div>'; }).join('') + '</div>', 1],
  ['start', 'BAGO MAGSIMULA', 'Mag-sign in at piliin ang group', '<div class="ms-row"><div class="ms-ui"><label>Email o username</label><u>station@email.com</u><label>Password</label><u>••••••••</u><s>Sign in ➜</s></div><div class="ms-col">' + msCard('fuel', '#E8112D', 'CAPAREL', 'Cashiers, pump attendants, relievers') + msCard('users', '#0E7C86', 'SSCC', 'Station supervisors at cash custodians') + '<p class="ms-n">Kusang magla-log out kapag isinara ang K-Pay, o pagkalipas ng 6 na oras.</p></div></div>'],
  ['s1', 'STEP 1', 'I-check ang HR Attendance Processed', '<div class="ms-row flow">' + msCard('mon', '#5B3CC4', 'HDI', 'Dito galing ang attendance') + MS_AR + msCard('cal', '#1C64F2', 'HR', 'Pina-process ang attendance') + MS_AR + msCard('peso', '#12805C', 'Payroll', 'Ito ang basehan ng sahod') + '</div><p class="ms-n">Sa menu, buksan ang <b>HR Attendance Processed</b>. Piliin ang payroll week, tapos hanapin ang pangalan ng empleyado.</p>'],
  ['s1', 'STEP 1', 'WORK: basehan ng basic pay', '<div class="ms-row big">' + [['8', 'Kumpleto ang bayad', '#12805C'], ['4', 'Half day lang ang nabilang', '#B87700'], ['0', 'Hindi nabayaran', '#E8112D']].map(function (x) { return '<div class="ms-num" style="--c:' + x[2] + '"><strong>' + x[0] + '</strong><b>' + x[1] + '</b></div>'; }).join('') + '</div><p class="ms-n">Kung rest day at hindi naman pumasok, normal lang ang <b>0</b>.</p>'],
  ['s1', 'STEP 1', 'OT at OTEX: basehan ng overtime', '<div class="ms-row big"><div class="ms-num" style="--c:#12805C"><b>OT ni Juan</b><strong>2.00</strong></div><i class="ms-ne">≠</i><div class="ms-num" style="--c:#E8112D"><b>Nasa HR Attendance</b><strong>0.00</strong></div></div><p class="ms-n bad">Hindi pa bayad ang OT. I-check ito sa HDI.</p>'],
  ['s2', 'STEP 2', 'Buksan ang HDI Attendance Summary', '<div class="ms-row"><div class="ms-ui"><h4>Attendance Summary</h4><label>Payroll Period</label><u>Dec13 Dec19 - RPH2026</u><label>Employee</label><u>Employee number</u><label>Mins / Hrs</label><u class="hot">Mins ▾ → Hrs</u></div><div class="ms-col">' + msPair('480 minutes', '8 hours', 'mg') + msPair('240 minutes', '4 hours', 'ma') + msPair('0 minutes', 'Walang nabilang', 'mr') + '<p class="ms-n">Mas madaling ikumpara kapag naka-<b>Hrs</b>.</p></div></div>'],
  ['s2', 'STEP 2', 'I-cross reference: 4 na dapat tingnan', '<div class="ms-g4">' + msCard('clock', '#1C64F2', '1. Time In / Time Out', 'Kumpleto ba?') + msCard('cal', '#B87700', '2. Shift o schedule', 'Tama ba ang naka-plot? May late o undertime deduction ba?') + msCard('plus', '#5B3CC4', '3. OT', 'Nandoon ba sa HDI?') + msCard('sun', '#E8112D', '4. Rest day', 'Rest day ba ang araw na pinasukan?') + '</div><p class="ms-n">Halimbawa: may Time In si Juan pero walang Time Out, kaya <b>0</b> ang WORK niya.</p>'],
  ['s3', 'STEP 3', 'Gawin ang tamang filing sa HDI (CAPAREL)', '<div class="ms-prs">' + msPair('Walang Time In o Time Out', 'OB') + msPair('Mali ang shift', 'Change Schedule Application') + msPair('Wrong Late o Undertime Deduction', 'Change Schedule Application') + msPair('May OT pero wala sa HDI', 'OT') + msPair('Pumasok sa rest day', 'OT as RDOT') + '</div><p class="ms-n">Siguraduhing na-submit ang filing at tama ang petsa.</p>'],
  ['s3', 'STEP 3', 'Bakit may Wrong Late Deduction?', '<div class="ms-tl"><div class="h"><span>8 AM</span><span>9 AM</span><span>10 AM</span><span>11 AM</span></div><div class="b ma" style="--l:0;--w:100">Naka-plot: 8 AM</div><div class="b mg" style="--l:50;--w:50">Totoong pasok: 10 AM</div><div class="b mr" style="--l:0;--w:49">Lumabas na LATE: 2 hrs</div></div><p class="ms-n">On time si Juan, pero mali ang naka-plot na schedule. I-check ang schedule at mag-file ng <b>Change Schedule Application</b>.</p>'],
  ['s4', 'STEP 4', 'I-raise ang concern sa K-Pay', '<div class="ms-row"><div class="ms-ui"><label>Date</label><u>12/16/2026</u><label>Description of Concern</label><u>Unpaid Duty: Due to Wrong Schedule</u><u class="add">+ Add date</u><s>Submit concern →</s></div><ol class="ms-ol"><li>Pindutin ang <b>Raise a Concern</b></li><li>Piliin ang empleyado</li><li>Piliin ang petsa at tamang description. Isang description sa bawat petsa.</li><li>I-check ang HR Attendance sa ibaba. Naka-blue ang mga petsang pinili mo.</li><li>Pindutin ang <b>Submit concern</b></li></ol></div>'],
  ['s4', 'STEP 4', 'Aling Description of Concern?', '<div class="ms-prs">' + msPair('Walang log', 'Unpaid Duty: Due to No Log In/Out') + msPair('Mali ang schedule', 'Unpaid Duty: Due to Wrong Schedule') + msPair('Mali ang late deduction', 'Wrong Late Deduction: Due to Wrong Schedule') + msPair('Mali ang undertime', 'Wrong Undertime Deduction') + msPair('Late ang filing ng OT', 'Unpaid OT: Due to Late Filing') + msPair('Pumasok sa rest day', 'Unpaid Rest Day Duty') + '</div><p class="ms-n">Buong listahan: <a href="#/manual?tab=tags">Description of Concern</a></p>'],
  ['s4', 'STEP 4', 'Para sa SSCC', '<div class="ms-row"><div class="ms-ui"><label>Complete name</label><u>Reyes, Maria Lopez</u><p class="ok">✓ Nahanap sa SSCC Active List</p><p class="no">✕ Wala sa listahan? I-check ang spelling o i-message ang Payroll Support.</p></div><ol class="ms-ol"><li>Piliin ang <b>SSCC</b>, o pindutin ang <b>Switch ⇄</b></li><li>I-type ang buong pangalan. Walang listahang pagpipilian.</li><li>Petsa, description, at submit: pareho ng CAPAREL</li></ol></div>'],
  ['s4', 'STEP 4', 'Tandaan ang PC number at deadline', '<div class="ms-row big"><div class="ms-num" style="--c:#0F1F5B"><b>Reference number mo</b><strong class="sm">PC-000124</strong></div><div class="ms-num" style="--c:#E8112D"><b>Magsasara ang cut-off</b><strong class="sm">1d 04:59</strong></div></div><p class="ms-n">Mag-raise habang bukas pa ang cut-off. Kapag sarado na, hindi ka na makakapag-raise.</p>'],
  ['s5', 'STEP 5', 'I-send ang image sa Payroll Concern GC', '<div class="ms-row"><ol class="ms-ol"><li>Kapag na-raise na lahat, buksan ang <b>My Concerns</b></li><li>Pindutin ang <b>View image &amp; send to GC</b></li><li>I-check ang pangalan, petsa, description, at payroll cut-off</li><li><b>Copy</b>, <b>Save</b>, o <b>Viber</b></li></ol><div class="ms-col">' + [['North', '#1C64C2'], ['South', '#E8112D'], ['VisMin', '#12805C']].map(function (x) { return msCard('chat', x[1], x[0], 'Payroll Concern GC'); }).join('') + '</div></div><p class="ms-n">May dinagdag na concern? Mag-generate at mag-send ulit ng bagong image.</p>'],
  ['track', 'I-TRACK', 'Nasaan na ang concern ko?', '<div class="ms-five lt">' + [['cal', 'To be validated', 'Chine-check ng Payroll'], ['check', 'Endorsed to HR', 'Tama ang concern'], ['send', 'Submitted to HR', 'Naipasa na sa HR'], ['peso', 'Done', 'May HR result na']].map(function (x, i) { return '<div><span>' + ico(x[0]) + '<em>' + (i + 1) + '</em></span><b>' + x[1] + '</b><p>' + x[2] + '</p></div>'; }).join('') + '</div><div class="ms-row sm">' + msCard('alert', '#B87700', 'Returned', 'Basahin ang note, ayusin, at i-submit ulit.') + msCard('swap', '#E8112D', 'Hindi pa rin bayad?', 'Pindutin ang <b>Re-raise</b>. Huwag gumawa ng bago para sa parehong petsa.') + '</div>'],
  ['track', 'TANDAAN', 'Do’s and Don’ts', '<div class="ms-row"><div class="ms-do"><h4>✓ Gawin</h4><ul><li>I-check muna ang HR Attendance at HDI</li><li>Mag-file sa HDI bago mag-raise</li><li>Isang description sa bawat petsa</li><li>I-send ang image sa tamang GC</li></ul></div><div class="ms-do no"><h4>✕ Huwag</h4><ul><li>Mag-raise ng future date</li><li>I-raise ulit ang parehong petsa</li><li>Ipahiram ang login</li><li>Maghintay ng huling minuto</li></ul></div></div>'],
  ['track', '', '', '<div class="ms-cover end"><h1>Kaya mo na ’yan!</h1><p>May tanong? Pindutin ang Message Payroll Support</p><small>Isama ang station, pangalan ng empleyado, at PC number.</small><div class="ms-btns"><a class="btn red big" href="#/raise">+ Raise a Concern</a><a class="btn ghost big" href="#/manual?tab=video">▶ Panoorin ang video</a></div></div>', 1]
];
var MS_SEC = [['start', 'Simula'], ['s1', '1 · Check HR'], ['s2', '2 · Check HDI'], ['s3', '3 · File'], ['s4', '4 · Raise'], ['s5', '5 · Send'], ['track', 'Track']];
function msHTML(L, SEC) {
  SEC = SEC || MS_SEC;
  return '<div class="ms" id="ms" tabindex="-1" role="group" aria-roledescription="slides" aria-label="K-Pay manual"><div class="ms-secs">' + SEC.map(function (x) { return '<button type="button" data-mssec="' + x[0] + '">' + e(x[1]) + '</button>'; }).join('') + '</div>' +
    '<div class="ms-stage" aria-live="polite"><div class="ms-in"></div></div>' +
    '<div class="ms-nav"><button type="button" class="btn ghost big" data-ms="-1">← Back</button><div class="ms-cnt"><b></b><span class="ms-bar"><i></i></span></div><button type="button" class="ms-fs" data-msfull aria-label="Full screen" title="Full screen">' + ico('full') + '</button><button type="button" class="btn red big" data-ms="1">Next →</button></div></div>';
}
function msInit(pg, L, url) {
  L = L || MSL; url = url || '#/manual?tab=guide';
  var box = $('#ms', pg), inn = $('.ms-in', box), cur = Math.min(L.length, Math.max(1, +S.q.s || 1)) - 1;
  function show(n, d) {
    n = Math.max(0, Math.min(L.length - 1, n)); var s = L[n]; cur = n;
    inn.innerHTML = '<section class="ms-s' + (s[4] ? ' dk' : '') + (d ? d > 0 ? ' fw' : ' bk' : '') + '">' + (s[4] && !s[2] ? sunSvg('ms-sun') : '') + (s[2] ? '<header>' + (s[1] ? '<span' + (s[5] ? ' style="background:' + s[5] + '"' : '') + '>' + s[1] + '</span>' : '') + '<h2>' + s[2] + '</h2></header>' : '') + '<div class="ms-bd">' + s[3].replace(/>[^<]+/g, function (t) { return t.replace(/\b(K|naka|Naka|mag|Mag|i|I|na)-(?=\w)/g, '$1-\u2060'); }) + '</div></section>'; fit();
    $('.ms-cnt b', box).textContent = (n + 1) + ' / ' + L.length; $('.ms-bar i', box).style.width = 100 * (n + 1) / L.length + '%';
    $('[data-ms="-1"]', box).disabled = !n; $('[data-ms="1"]', box).textContent = n === L.length - 1 ? '↺ Ulitin' : 'Next →';
    $$('[data-mssec]', box).forEach(function (b) { var on = b.dataset.mssec === s[0]; b.classList.toggle('on', on); if (on) { var p = b.parentNode; p.scrollLeft = b.offsetLeft - p.offsetLeft - 40; } });
    try { history.replaceState(null, '', url + '&s=' + (n + 1)); } catch (x) {}
  }
  function fit() { var b = $('.ms-bd', inn), z = 100; if (!b) return; b.style.fontSize = ''; while (b.scrollHeight > b.clientHeight + 1 && z > 62) { z -= 3; b.style.fontSize = z + '%'; } }   // a slide never spills over
  if (window.ResizeObserver) new ResizeObserver(fit).observe($('.ms-stage', box));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  function step(d) { if (d > 0 && cur === L.length - 1) return show(0, -1); show(cur + d, d); }
  box.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.ms) step(+b.dataset.ms);
    else if (b.dataset.msgo) show(+b.dataset.msgo, +b.dataset.msgo > cur ? 1 : -1);
    else if (b.dataset.tged) tagEdit(b.dataset.tged);
    else if (b.dataset.mssec) { for (var i = 0; i < L.length; i++) if (L[i][0] === b.dataset.mssec) return show(i, i > cur ? 1 : -1); }
    else if ('msfull' in b.dataset) { if (document.fullscreenElement) document.exitFullscreen(); else if (box.requestFullscreen) box.requestFullscreen().catch(function () { box.classList.toggle('big'); }); else box.classList.toggle('big'); }
  });
  var x0 = null, y0 = 0, st = $('.ms-stage', box);
  st.addEventListener('touchstart', function (ev) { x0 = ev.touches.length === 1 ? ev.touches[0].clientX : null; y0 = ev.touches[0].clientY; }, { passive: true });
  st.addEventListener('touchend', function (ev) { if (x0 === null) return; var t = ev.changedTouches[0], dx = t.clientX - x0; if (Math.abs(dx) > 50 && Math.abs(dx) > 1.6 * Math.abs(t.clientY - y0)) { if (dx < 0 ? cur < L.length - 1 : cur > 0) step(dx < 0 ? 1 : -1); } x0 = null; });
  function key(ev) { if (!box.isConnected) return document.removeEventListener('keydown', key); if (/^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName) || $('dialog[open]')) return; if (ev.key === 'ArrowRight' || ev.key === 'PageDown') { ev.preventDefault(); if (cur < L.length - 1) step(1); } else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') { ev.preventDefault(); step(-1); } }
  document.addEventListener('keydown', key);
  show(cur, 0);
}
/* the video manual: the file kpay.mp4 sits beside index.html */
var MV_CH = [[0, "Intro"], [22.2, "Ang 5 steps"], [51.8, "1 · HR Attendance Processed"], [87.9, "1 · WORK: 8, 4 o 0"], [112.4, "1 · OT at OTEX"], [133.0, "Quiz 1"], [157.9, "2 · HDI Attendance Summary"], [195.0, "2 · Cross-reference"], [247.8, "3 · HDI filing"], [272.5, "3 · Wrong Late Deduction"], [300.6, "3 · OT at RDOT"], [325.3, "Quiz 2"], [343.6, "4 · Raise a Concern"], [373.8, "4 · Aling description?"], [404.9, "4 · Submit at deadline"], [432.9, "5 · Send sa GC"], [468.4, "Track at Re-raise"], [489.6, "Recap"]];
function mvHTML() {
  return '<div class="mv" id="mv"><div class="mv-v"><video controls playsinline preload="metadata" src="kpay.mp4"></video><button type="button" class="mv-p"><span>' + ico('play') + '</span><b>Paano gamitin ang K-Pay</b><small>8½ minutes · may quiz</small></button></div>' +
    '<div class="mv-ch"><h3>Pumili ng bahagi</h3><div>' + MV_CH.map(function (c) { return '<button type="button" data-t="' + c[0] + '"><i>' + Math.floor(c[0] / 60) + ':' + p2(Math.floor(c[0] % 60)) + '</i>' + e(c[1]) + '</button>'; }).join('') + '</div></div></div>';
}
function mvInit(pg, admin) {
  var v = $('video', pg), p = $('.mv-p', pg), bs = $$('.mv-ch button', pg);
  function play(t) { p.classList.add('hidden'); if (t !== undefined) v.currentTime = t; var r = v.play(); if (r) r.catch(function () {}); }
  p.onclick = function () { play(); }; v.onplay = function () { p.classList.add('hidden'); };
  bs.forEach(function (b) { b.onclick = function () { play(+b.dataset.t + 0.05); if (innerWidth < 900) v.scrollIntoView({ behavior: 'smooth', block: 'center' }); }; });
  v.ontimeupdate = function () { var n = 0; MV_CH.forEach(function (c, i) { if (v.currentTime >= c[0]) n = i; }); bs.forEach(function (b, i) { b.classList.toggle('on', i === n && v.currentTime > 0); }); };
  v.onerror = function () { $('#mv', pg).outerHTML = '<div class="empty card"><h3>Malapit nang ilagay ang video</h3><p>Habang wala pa, gamitin ang <a href="#/manual?tab=guide"><b>slides</b></a>.</p>' + (admin ? '<p class="muted small">Payroll team: i-upload ang file na <b>kpay.mp4</b> sa <a href="https://github.com/rephilpayrollsupport-dl/k-pay/upload/main" target="_blank" rel="noopener">GitHub</a>, tapos i-refresh ang page.</p>' : '') + '</div>'; };
}
/* Description of Concern as slides: one tag per slide. Text comes from Settings (help + example); this adds the small attendance picture and the HDI filing */
var TG_VIS = {
  'Unpaid Duty: Due to Wrong Schedule': ['cal', [['Naka-plot', 'Rest Day', 'r'], ['Totoong duty', '6AM–2PM', 'g'], ['WORK', '0', 'r']], 'Change Schedule Application'],
  'Unpaid Duty: Due to No Log In/Out': ['clock', [['Time In', '6:00 AM', 'g'], ['Time Out', 'Wala', 'r'], ['WORK', '0', 'r']], 'OB'],
  'Unpaid Rest Day Duty': ['sun', [['Naka-plot', 'Rest Day', ''], ['Pumasok', '6AM–2PM', 'g'], ['RDOT sa HDI', 'Wala', 'r']], 'OT as RDOT'],
  'Wrong Late Deduction: Due to Wrong Schedule': ['clock', [['Naka-plot', '6AM', 'r'], ['Totoong shift', '2PM', 'g'], ['Late', 'May bawas', 'r']], 'Change Schedule Application'],
  'Wrong Undertime Deduction': ['clock', [['Shift', '6AM–2PM', ''], ['Time Out', '2:00 PM', 'g'], ['Undertime', 'May bawas', 'r']], 'Change Schedule Application'],
  'Unpaid OT: Due to Late Filing': ['file', [['Totoong OT', '2 hrs', 'g'], ['Filing ng OT', 'Late', 'r'], ['OT sa HR', '0.00', 'r']], 'OT'],
  'Unpaid OT: Holiday': ['cal', [['Date', 'Holiday', ''], ['Pumasok', 'Oo', 'g'], ['Holiday pay / OT', 'Kulang', 'r']], ''],
  'Unpaid Duty & OT: Due to Wrong Schedule': ['cal', [['Schedule', 'Mali', 'r'], ['WORK', '0', 'r'], ['OT sa HR', '0.00', 'r']], 'Change Schedule Application, at OT kung wala pa sa HDI'],
  'Unpaid Duty & OT: Due to No Log In/Out': ['clock', [['Time In / Out', 'Walang log', 'r'], ['WORK', '0', 'r'], ['OT sa HR', '0.00', 'r']], 'OB, at OT kung wala pa sa HDI'],
  'Wrong Late Deduction & Unpaid OT': ['clock', [['Schedule', 'Mali', 'r'], ['Late', 'May bawas', 'r'], ['OT sa HR', '0.00', 'r']], 'Change Schedule Application, at OT kung wala pa sa HDI'],
  'With Adjustment but Incomplete': ['peso', [['Dapat bayaran', '4 hrs', ''], ['Na-add back', '2 hrs', 'g'], ['Kulang pa', '2 hrs', 'r']], ''],
  'Unpaid OT': ['plus', [['Totoong OT', 'Meron', 'g'], ['OT sa HR', '0.00', 'r']], ''],
  'Unpaid Duty: DTR Problem': ['clock', [['DTR', 'May problema', 'r'], ['WORK', '0', 'r']], ''],
  'Others: Unpaid Delivery Allowance': ['peso', [['Delivery', 'Meron', 'g'], ['Allowance', 'Hindi bayad', 'r']], '']
};
function tgSlides(prog, admin) {
  var L = tagObjs(prog), cap = tgrp(prog) === 'CAP', gs = [], used = {}, out = [], secs = [], at = {};
  if (!L.length) return null;
  if (cap) TG_GROUPS.forEach(function (G) { var g = L.filter(function (t) { return !used[t.name] && G[3](t.name); }); g.forEach(function (t) { used[t.name] = 1; }); if (g.length) gs.push([G[0], G[1], G[2], g]); });
  var rest = L.filter(function (t) { return !used[t.name]; }); if (rest.length) gs.push(['rest', cap ? 'Iba pa' : 'Mga tag', cap ? '#5F6680' : '#0B6670', rest]);
  var n = gs.length > 1 ? 2 : 1, k = 0; gs.forEach(function (g) { at[g[0]] = n; n += g[3].length; });
  secs.push(['t0', 'Simula']);
  out.push(['t0', '', 'Aling description?', '<div class="ms-five">' + [['cal', 'Isang date, isang tag', 'Pindutin ang “+ Add date” para sa ibang araw'], ['alert', 'Alamin ang problema', 'Tingnan muna ang HR Attendance'], ['plus', 'Dalawang problema?', cap ? 'Gamitin ang tag na may “&amp;”' : 'Piliin ang pinakatugma'], ['chat', 'Hindi sigurado?', 'I-message ang Payroll Support']].map(function (x, i) { return '<div><span>' + ico(x[0]) + '<em>' + (i + 1) + '</em></span><b>' + x[1] + '</b><p>' + x[2] + '</p></div>'; }).join('') + '</div>', 1]);
  if (gs.length > 1) out.push(['t0', 'PUMILI', 'Ano ang nangyari?', '<div class="ms-pick">' + gs.map(function (g) { return '<button type="button" data-msgo="' + at[g[0]] + '" style="--c:' + g[2] + '"><b>' + e(g[1]) + '</b><small>' + g[3].length + (g[3].length > 1 ? ' tags' : ' tag') + '</small>' + ico('arrow') + '</button>'; }).join('') + '</div>']);
  var all = '';
  gs.forEach(function (g) {
    secs.push([g[0], g[1].replace(' (deduction)', '')]);
    g[3].forEach(function (t) {
      var v = TG_VIS[t.name] || ['file', [], '']; k++;
      out.push([g[0], 'TAG ' + k + ' · ' + e(g[1]), e(t.name), '<div class="ms-row tgx"><div class="ms-col"><p class="ms-hp">' + (t.help ? e(t.help) : 'Walang paliwanag pa.') + '</p>' + (t.example ? '<p class="ms-hl"><b>Halimbawa</b>' + e(t.example) + '</p>' : '') + (admin ? '<button type="button" class="ms-ed" data-tged="' + e(t.name) + '">✎ Edit</button>' : '') + '</div>' +
        '<div class="ms-vis" style="--c:' + g[2] + '"><h4>' + ico(v[0]) + (v[1].length ? 'Makikita mo' : 'Piliin ang tag na ito') + '</h4>' + v[1].map(function (r) { return '<div><span>' + r[0] + '</span><b class="' + r[2] + '">' + r[1] + '</b></div>'; }).join('') + '</div></div>' + (cap && v[2] ? '<p class="ms-n">I-file muna sa HDI: <b>' + v[2] + '</b></p>' : ''), 0, g[2]]);
      all += '<button type="button" data-msgo="' + (out.length - 1) + '" style="--c:' + g[2] + '"><i>' + k + '</i>' + e(t.name) + '</button>';
    });
  });
  secs.push(['tz', 'Buong listahan']);
  out.push(['tz', 'BUONG LISTAHAN', 'Pindutin ang tag para balikan', '<div class="ms-all' + (k < 6 ? ' one' : '') + '">' + all + '</div>']);
  return [out, secs];
}
function tagEdit(name) {
  var t = (S.typesAll || []).filter(function (x) { return x.name === name; })[0]; if (!t) return;
  var m = modal('✎ ' + t.name, '<form class="form" id="tgf"><label>Paliwanag (kailan gagamitin)<textarea class="inp" name="help" rows="3" maxlength="400">' + e(t.help || '') + '</textarea></label><label>Halimbawa <span class="hint muted">· optional</span><textarea class="inp" name="ex" rows="2" maxlength="300">' + e(t.example || '') + '</textarea></label><div class="btnrow"><button class="btn red">Save</button></div></form>');
  $('#tgf', m).onsubmit = async function (ev) { ev.preventDefault(); var f = ev.target; await run('Saving…', async function () { must(await sb.from('concern_types').update({ help: f.help.value.trim(), example: f.ex.value.trim() }).eq('name', t.name)); }); m.close(); await loadBasics(); toast('✓ Saved.'); route(); };
}

/* ================= v9: Manual & Tagging Guide (for stations, Head Office and the Payroll team) ================= */
function tagObjs(prog) { return (S.typesAll || []).filter(function (t) { return t.active && (t.grp || 'CAP') === tgrp(prog) && !isOth(prog, t.name); }); }
var TG_GROUPS = [
  ['duty', 'Hindi bayad ang duty', '#1E6FE6', function (n) { return /^unpaid duty:|^unpaid rest day/i.test(n) && n.indexOf('&') < 0; }],
  ['ded', 'May maling bawas (deduction)', '#B87700', function (n) { return /^wrong/i.test(n) && n.indexOf('&') < 0; }],
  ['ot', 'Hindi bayad ang OT', '#5B3CC4', function (n) { return /^unpaid ot/i.test(n) && n.indexOf('&') < 0; }],
  ['both', 'Dalawang problema sa iisang araw', '#0F1F5B', function (n) { return n.indexOf('&') >= 0; }],
  ['adj', 'May add-back na pero kulang', '#1E7A4C', function (n) { return /adjustment/i.test(n); }]
];
function tagCard(t, i, col) {
  return '<div class="tg-card"><div class="tg-no" style="background:' + col + '">' + (i + 1) + '</div><div class="tg-b"><h4>' + e(t.name) + '</h4>' +
    (t.help ? '<p>' + e(t.help) + '</p>' : '<p class="muted">Walang paliwanag pa.</p>') + (t.example ? '<div class="tg-ex"><b>Hal.</b> ' + e(t.example) + '</div>' : '') + '</div></div>';
}
function tagGuideHTML(prog) {
  var L = tagObjs(prog), n = 0;
  if (!L.length) return '<p class="muted">No tagging set up yet.</p>';
  var h = '<div class="tg-rules"><div><i>1</i><b>Isang date, isang tag</b><span>Bawat araw ay may sariling description. “+ Add date” para sa ibang araw.</span></div><div><i>2</i><b>Alamin muna ang problema</b><span>Duty? OT? Maling bawas? Tingnan ang HR Attendance.</span></div>' +
    '<div><i>3</i><b>Dalawang problema sa isang araw?</b><span>Gamitin ang tag na may “&amp;”.</span></div><div><i>4</i><b>Hindi sigurado?</b><span>Piliin ang talagang nangyari. Kung walang tugma, i-message muna ang Payroll Support.</span></div></div>';
  if (tgrp(prog) === 'CAP') {
    var used = {};
    TG_GROUPS.forEach(function (G) {
      var g = L.filter(function (t) { return !used[t.name] && G[3](t.name); }); if (!g.length) return;
      g.forEach(function (t) { used[t.name] = 1; });
      h += '<div class="tg-grp"><span style="background:' + G[2] + '"></span>' + e(G[1]) + '</div><div class="tg-list">' + g.map(function (t) { return tagCard(t, n++, G[2]); }).join('') + '</div>';
    });
    var rest = L.filter(function (t) { return !used[t.name]; });
    if (rest.length) h += '<div class="tg-grp"><span style="background:#5F6680"></span>Iba pa</div><div class="tg-list">' + rest.map(function (t) { return tagCard(t, n++, '#5F6680'); }).join('') + '</div>';
    h += '<div class="tg-quick"><h4>Mabilis na gabay · sagutin ang tanong, piliin ang tag</h4>' + [
      ['Pumasok pero hindi bayad ang duty?', [['Mali ang schedule', 'Unpaid Duty: Due to Wrong Schedule'], ['Walang log in/out', 'Unpaid Duty: Due to No Log In/Out'], ['Rest day, walang RDOT', 'Unpaid Rest Day Duty']]],
      ['May maling bawas?', [['Late (maling schedule)', 'Wrong Late Deduction: Due to Wrong Schedule'], ['Undertime', 'Wrong Undertime Deduction']]],
      ['Hindi bayad ang OT?', [['Late filing', 'Unpaid OT: Due to Late Filing'], ['Holiday ang date', 'Unpaid OT: Holiday']]],
      ['Duty at OT, parehong may problema?', [['Mali ang schedule', 'Unpaid Duty & OT: Due to Wrong Schedule'], ['Walang log', 'Unpaid Duty & OT: Due to No Log In/Out'], ['Late + OT', 'Wrong Late Deduction & Unpaid OT']]],
      ['May add-back na pero kulang?', [['Kulang ang add-back', 'With Adjustment but Incomplete']]]
    ].map(function (q) { var ch = q[1].filter(function (z) { return L.some(function (t) { return t.name === z[1]; }); }); if (!ch.length) return ''; return '<div class="tq"><b>' + e(q[0]) + '</b><div>' + ch.map(function (z) { return '<span class="tq-c">' + e(z[0]) + ' <em>→ ' + e(z[1]) + '</em></span>'; }).join('') + '</div></div>'; }).join('') + '</div>';
  } else h += '<div class="tg-list">' + L.map(function (t, i) { return tagCard(t, i, '#0E7C86'); }).join('') + '</div>';
  return h;
}
function tagGuideModal(prog) {
  var m = modal('Gabay sa Tagging · ' + (tgrp(prog) === 'CAP' ? 'CAPAREL' : PROGS[prog] || 'SSCC'), '<div class="tg-wrap">' + tagGuideHTML(prog) + '</div><p class="muted small">Buong manual: <a href="#/manual?tab=tags">Manual &amp; Tagging Guide</a></p>');
  m.classList.add('wide');
}
function fmtSize(n) { return n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
async function manualBlob(f) {
  var parts = must(await sb.from('manual_parts').select('n,data').eq('file_id', f.id).order('n')) || [];
  var b64 = parts.map(function (p) { return p.data; }).join(''), bin = atob(b64), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return new Blob([u], { type: f.mime || 'application/octet-stream' });
}
PAGES.manual = async function () {
  var tab = ['guide', 'video', 'tags', 'files'].indexOf(S.q.tab) >= 0 ? S.q.tab : 'guide', admin = S.me.role === 'admin';
  var tprog = S.q.g === 'SSCC' ? 'SSCC' : S.q.g === 'CAP' ? 'CAP' : (S.prog === 'SSCC' || S.prog === 'HO' ? 'SSCC' : 'CAP');
  var files = []; try { files = must(await sb.from('manual_files').select('*').order('sort').order('uploaded_at', { ascending: false })) || []; } catch (x) {}
  var h = '<div class="segtabs big man-tabs">' + [['guide', '📘 Slides'], ['video', '▶ Video'], ['tags', '🏷 Description of Concern'], ['files', '⬇ Downloads <small>' + files.length + '</small>']].map(function (x) { return '<a href="#/manual?tab=' + x[0] + '" class="' + (tab === x[0] ? 'on' : '') + '">' + x[1] + '</a>'; }).join('') + '</div>';
  var tgs = tab === 'tags' ? tgSlides(tprog, admin) : null;
  if (tab === 'guide') h += msHTML();
  else if (tab === 'video') h += mvHTML();
  else if (tab === 'tags') {
    h += '<div class="segtabs"><a href="#/manual?tab=tags&g=CAP" class="' + (tprog === 'CAP' ? 'on' : '') + '">CAPAREL <small>' + tagObjs('CAP').length + '</small></a><a href="#/manual?tab=tags&g=SSCC" class="' + (tprog === 'SSCC' ? 'on' : '') + '">SSCC &amp; Head Office <small>' + tagObjs('SSCC').length + '</small></a></div>' +
      (tgs ? '<div class="ms-tags">' + msHTML(tgs[0], tgs[1]) + '</div>' : '<p class="muted">No tagging set up yet.</p>');
  } else {
    h += (admin ? '<div class="card"><h3>Mag-upload ng file</h3><p class="muted small">Hal. ang manual (PPT o PDF) at ang Tagging Guide (JPG). Makikita at mada-download ito ng lahat ng stations at Head Office. Hanggang 15 MB bawat file.</p><form class="fgrid" id="mupf"><label class="span2">File<input class="inp" type="file" name="f" required></label><label class="span2">Short note <span class="hint muted">· optional</span><input class="inp" name="note" maxlength="160" placeholder="hal. Station Manual · Dec 2026"></label><div class="span2"><button class="btn red">⬆ Upload</button></div></form></div>' : '') +
      '<div class="man-files">' + (files.length ? files.map(function (f) { var img = /^image\//.test(f.mime); return '<div class="mf"><div class="mf-i">' + (img ? '🖼' : /pdf/.test(f.mime) ? '📕' : /presentation|powerpoint|pptx?$/i.test(f.mime + f.name) ? '📊' : '📄') + '</div><div class="mf-b"><b>' + e(f.name) + '</b><small>' + e([fmtSize(f.size), f.note, 'Uploaded ' + mdy(String(f.uploaded_at).slice(0, 10))].filter(Boolean).join(' · ')) + '</small></div><div class="mf-a">' + (img ? '<button class="btn sm ghost" type="button" data-mview="' + f.id + '">View</button>' : '') + '<button class="btn sm red" type="button" data-mdl="' + f.id + '">⬇ Download</button>' + (admin ? '<button class="btn sm ghost danger" type="button" data-mdel="' + f.id + '">🗑</button>' : '') + '</div></div>'; }).join('')
        : '<div class="empty card">Wala pang file.' + (admin ? ' Mag-upload sa itaas.' : ' Abangan ang manual mula sa Payroll team.') + '</div>') + '</div>';
  }
  var pg = await page('Manual & Tagging Guide', 'Paano gamitin ang K-Pay', h);
  if (tab === 'guide') msInit(pg); else if (tab === 'video') mvInit(pg, admin); else if (tgs) msInit(pg, tgs[0], '#/manual?tab=tags&g=' + tprog);
  var files0 = {}; files.forEach(function (f) { files0[f.id] = f; });
  $$('[data-mdl]', pg).forEach(function (b) { b.onclick = function () { var f = files0[b.dataset.mdl]; run('Downloading…', async function () { var bl = await manualBlob(f), a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = f.name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }); }; });
  $$('[data-mview]', pg).forEach(function (b) { b.onclick = function () { var f = files0[b.dataset.mview]; run('Opening…', async function () { var u = URL.createObjectURL(await manualBlob(f)); var m = modal(f.name, '<div class="mf-view"><img src="' + u + '" alt=""></div>'); m.classList.add('wide'); }); }; });
  $$('[data-mdel]', pg).forEach(function (b) { b.onclick = async function () { var f = files0[b.dataset.mdel]; if (!confirm('Delete “' + f.name + '”?')) return; await run('Deleting…', async function () { must(await sb.from('manual_files').delete().eq('id', f.id)); }); flash('Deleted.'); route(); }; });
  var up = $('#mupf', pg);
  if (up) up.onsubmit = async function (ev) {
    ev.preventDefault(); var file = up.f.files[0]; if (!file) return; if (file.size > 15 * 1048576) return toast('Too big — up to 15 MB per file.', true);
    try {
      busy(true, 'Reading the file…', 0);
      var b64 = await new Promise(function (ok, no) { var r = new FileReader(); r.onload = function () { ok(String(r.result).split(',')[1] || ''); }; r.onerror = no; r.readAsDataURL(file); });
      var row = must(await sb.from('manual_files').insert({ name: file.name, mime: file.type || '', size: file.size, note: up.note.value.trim() }).select('id').single());
      var CH = 600000, n = Math.ceil(b64.length / CH);
      for (var i = 0; i < n; i++) { busy(true, 'Uploading ' + (i + 1) + ' of ' + n + '…', i / n); must(await sb.from('manual_parts').insert({ file_id: row.id, n: i, data: b64.slice(i * CH, (i + 1) * CH) })); }
      busy(false); flash('✓ “' + e(file.name) + '” uploaded.'); route();
    } catch (er) { busy(false); toast(e(errText(er)), true); }
  };
};
/* ================= v10: Notifications (stations and Head Office) ================= */
var NKIND = { dates: ['x', 'Dates rejected', 'n-rej'], rejected: ['x', 'Rejected', 'n-rej'], returned: ['alert', 'Returned', 'n-ret'], result: ['check', 'HR result', 'n-ok'] };
function ago(t) { var s = (Date.now() - new Date(t).getTime()) / 1000; if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + ' min ago'; if (s < 86400) return Math.floor(s / 3600) + ' hr ago'; if (s < 7 * 86400) return Math.floor(s / 86400) + ' day' + (s >= 172800 ? 's' : '') + ' ago'; return dtime(t); }
PAGES.notifs = async function () {
  var tab = S.q.t === 'unread' ? 'unread' : '';
  var q = sb.from('notifications').select('*').order('created_at', { ascending: false }).limit(200); if (tab) q = q.is('read_at', null);
  var rows = must(await q) || [], nUn = (await sb.from('notifications').select('id', { count: 'exact', head: true }).is('read_at', null)).count || 0;
  var h = '<div class="ntf-top"><div class="segtabs"><a href="#/notifs" class="' + (!tab ? 'on' : '') + '">All</a><a href="#/notifs?t=unread" class="' + (tab ? 'on' : '') + '">Unread' + (nUn ? ' <b>' + nUn + '</b>' : '') + '</a></div>' +
    (nUn ? '<button class="btn sm ghost" type="button" id="ntall">' + ico('check', 16) + ' Mark all as read</button>' : '') + '</div>';
  if (!rows.length) h += '<div class="empty ntf-empty">' + ico('bell', 36) + '<b>' + (tab ? 'No unread notifications.' : 'No notifications yet.') + '</b><span>When the Payroll team rejects a date, returns or rejects a concern, or HR gives the result, you’ll see it here.</span></div>';
  else {
    var day = '';
    h += '<div class="ntf-list">' + rows.map(function (n) {
      var k = NKIND[n.kind] || ['bell', 'Update', ''], dd = iso(new Date(n.created_at)), sep = '';
      if (dd !== day) { day = dd; sep = '<div class="ntf-day">' + (dd === today() ? 'Today' : dd === addDays(today(), -1) ? 'Yesterday' : e(mdy(dd))) + '</div>'; }
      return sep + '<a class="ntf ' + k[2] + (n.read_at ? '' : ' unread') + '" href="#/view?id=' + n.concern_id + '" data-nid="' + n.id + '"><span class="ntf-i">' + ico(k[0], 20) + '</span><span class="ntf-b"><small>' + e(k[1]) + (n.prog ? ' · ' + e(n.prog === 'HO' ? 'Head Office' : PROGS[n.prog] || n.prog) : '') + '</small><b>' + e(n.title) + '</b>' + (n.body ? '<span class="ntf-t">' + e(n.body) + '</span>' : '') + '<em>' + e(ago(n.created_at)) + '</em></span>' + (n.read_at ? '' : '<i class="ntf-dot" aria-label="New"></i>') + '</a>';
    }).join('') + '</div>';
  }
  var pg = await page('Notifications', 'From the Payroll team', h);
  async function mark(ids) { if (!ids.length) return; await sb.from('notifications').update({ read_at: new Date().toISOString() }).in('id', ids).is('read_at', null); }
  $$('a.ntf.unread', pg).forEach(function (a) { a.addEventListener('click', function (ev) { ev.preventDefault(); mark([+a.dataset.nid]).finally(function () { location.hash = a.getAttribute('href'); }); }); });
  var all = $('#ntall', pg); if (all) all.onclick = async function () { await run('Saving…', async function () { await sb.from('notifications').update({ read_at: new Date().toISOString() }).is('read_at', null); }); toast('✓ All marked as read.'); route(); };
};
/* ================= v10.2: detect dates that were already added back =================
   HR's add-back sheets (Add-back Report) are indexed per employee and date so K-Pay can stop a station from raising
   a date that HR already added back (or already paid in full), and warn the Payroll team on concerns already raised. */
var AB_MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11 };
function abDates(txt, refS, refE) {   // "Dec 14 & 15", "Dec 14-16", "Nov 29, Dec 2", "12/15/2026" → ['2026-12-14', …]
  var s = String(txt || '').replace(/\([^)]*\)/g, ' '), out = [], mon = null, yr = null, m;
  function mk(mo, day, y) {
    if (mo === null || day < 1 || day > 31) return;
    var d;
    if (y) d = new Date(y, mo, day);
    else { d = new Date(refE.getFullYear(), mo, day); if (d - refE > 45 * 864e5) d.setFullYear(d.getFullYear() - 1); if (refS - d > 320 * 864e5) d.setFullYear(d.getFullYear() + 1); }
    if (d.getDate() !== day) return; var k = iso(d); if (out.indexOf(k) < 0) out.push(k);
  }
  var re = /(\d{1,2})\/(\d{1,2})\/(\d{2,4})|([A-Za-z]{3,9})\.?\s*(\d{1,2})(?!\d)(?:\s*,?\s*(\d{4}))?|(?<!\d)(\d{1,2})(?!\d)(?!\s*(?:h|hr|hrs|hour|mins?)\b)/g;
  while ((m = re.exec(s))) {
    var from = null;
    if (m[1]) { var y3 = +m[3]; if (y3 < 100) y3 += 2000; mon = +m[1] - 1; yr = y3; mk(mon, +m[2], y3); continue; }
    if (m[4]) { var k4 = m[4].toLowerCase(); k4 = AB_MON[k4] !== undefined ? k4 : k4.slice(0, 3); if (AB_MON[k4] === undefined) continue; mon = AB_MON[k4]; yr = m[6] ? +m[6] : null; from = +m[5]; }
    else if (m[7] && mon !== null) from = +m[7];
    if (from === null) continue;
    var rest = s.slice(re.lastIndex), rg = rest.match(/^\s*(?:-|–|—|to)\s*(?:([A-Za-z]{3,9})\.?\s*)?(\d{1,2})(?!\d)(?!\s*(?:h|hr|hrs|hour|hours|mins?)\b)/);
    if (rg && !rg[1] && +rg[2] <= from) rg = null;
    if (rg) {
      var mon2 = mon; if (rg[1]) { var k2 = rg[1].toLowerCase(); k2 = AB_MON[k2] !== undefined ? k2 : k2.slice(0, 3); if (AB_MON[k2] !== undefined) mon2 = AB_MON[k2]; }
      var a = new Date(2000, mon, from), b = new Date(2000 + (mon2 < mon ? 1 : 0), mon2, +rg[2]), n = 0;
      for (var t = new Date(a); t <= b && n < 40; t.setDate(t.getDate() + 1), n++) mk(t.getMonth(), t.getDate(), yr);
      mon = mon2; re.lastIndex += rg[0].length; continue;
    }
    mk(mon, from, yr);
  }
  return out.sort();
}
var ABIX = { p: null };
async function abIndexSync() {   // index the add-back cut-offs that are new or changed (admins only; quick when nothing changed)
  if (!S.me || S.me.role !== 'admin') return 0;
  if (ABIX.p) return ABIX.p;
  ABIX.p = (async function () {
    var todo = must(await sb.from('ab_cutoffs').select('id').is('indexed_at', null)) || [];
    if (!todo.length) return 0;
    await loadScript('ab-lib.js?v=7');
    var n = 0;
    for (var i = 0; i < todo.length; i++) {
      var c = (must(await sb.from('ab_cutoffs').select('id,tab,start,vals').eq('id', todo[i].id)) || [])[0]; if (!c) continue;
      var st = c.start ? D(abSun(c.start)) : new Date(), en = new Date(st.getTime() + 6 * 864e5), recs = [];
      var rows = (ENG.normalize(c.vals || [], []).rows || []);
      rows.forEach(function (r) {
        if (r.status !== 'Valid' && r.status !== 'Complete') return;
        var pc = r.cutoff ? ENG.parseCode(r.cutoff, st) : null, rs = pc ? pc.start : st, re2 = pc ? pc.end : en;
        abDates(r.dates, rs, re2).forEach(function (d) { recs.push({ cut_id: c.id, name: r.name, station: r.station || '', d: d, status: r.status, amount: r.status === 'Valid' ? r.amount : 0, descr: String(r.desc || '').slice(0, 500), cutoff: r.cutoff || '', remarks: String(r.remarks || '').slice(0, 300) }); });
      });
      must(await sb.from('ab_index').delete().eq('cut_id', c.id));
      for (var j = 0; j < recs.length; j += 500) must(await sb.from('ab_index').insert(recs.slice(j, j + 500)));
      must(await sb.from('ab_cutoffs').update({ indexed_at: new Date().toISOString() }).eq('id', c.id));
      n += recs.length;
    }
    return n;
  })();
  try { return await ABIX.p; } catch (er) { console.warn('add-back index', er); return 0; } finally { ABIX.p = null; }
}
async function abHits(ids) {   // { concernId: [ {d, src, label, amount, status, hr_name} ] }
  var out = {}; ids = ids.filter(Boolean); if (!ids.length) return out;
  for (var i = 0; i < ids.length; i += 400) {
    var r = (await sb.rpc('added_back_hits', { p_ids: ids.slice(i, i + 400) })).data || [];
    r.forEach(function (h) { (out[h.concern_id] = out[h.concern_id] || []).push(h); });
  }
  return out;
}
function abHitText(h) { return (h.status === 'Complete' || h.status === 'Complete Payment' ? 'Already paid in full' : 'Added back' + (h.amount !== null && +h.amount ? ' ' + peso(h.amount) : '')) + ' · ' + (h.src === 'hr' ? 'HR’s add-back report (' + h.label + ')' + (h.hr_name ? ' · ' + h.hr_name : '') : h.label); }
/* ================= v10.4: HR Attendance Processed — every column HR sends (up to Tags), the NOTE, and a viewer (JPG · PDF · Excel) ================= */
var ATT_SEL = 'emp_id,name,position,station_id,location,week,d,shift,card_in,card_out,work,late,ot,nd,ut,present,absent,halfday,paid,tags,raw';
var ATT_STD = ['Employee', 'Biometrics ID', 'Employee Name', 'Location', 'Position Title', 'Date Hired', 'Target Date', 'Work Shift', 'Card In', 'Card Out', 'Work', 'Late', 'Total OT', 'Nightdiff', 'Undertime', 'Date Paid', 'Present', 'Absent', 'Halfday', 'Tags'];
var ATT_FB = { employee: 'emp_id', 'employee name': 'name', location: 'location', 'position title': 'position', 'work shift': 'shift', work: 'work', late: 'late', 'total ot': 'ot', nightdiff: 'nd', undertime: 'ut', 'date paid': 'paid', present: 'present', absent: 'absent', halfday: 'halfday', tags: 'tags' };
var ATT_HRS = ['work', 'break', 'late', 'overtime', 'overtime nd', 'overtime ex', 'total ot', 'nightdiff', 'cto', 'undertime'], ATT_CNT = ['present', 'absent', 'halfday'];
var ATT_WHO = ['company', 'employee', 'biometrics id', 'employee name', 'location', 'position title', 'date hired'];
var ATT_FULLMON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function attKey(h) { return String(h || '').trim().toLowerCase().replace(/\s+/g, ' '); }
async function attHeads(weeks) {   // { week: { cols: [HR's headers up to Tags], ix: { key: position }, end } }
  var out = {}, ws = weeks.filter(function (w, i, a) { return w && a.indexOf(w) === i; }); if (!ws.length) return out;
  (must(await sb.from('att_weeks').select('week,week_end,head').in('week', ws)) || []).forEach(function (w) {
    var hd = Array.isArray(w.head) ? w.head : [], ix = {}, cols = [], stop = false;
    hd.forEach(function (h, i) { var k = attKey(h); if (!k || stop || ix[k] !== undefined) return; ix[k] = i; cols.push(String(h).trim()); if (k === 'tags') stop = true; });
    out[w.week] = { cols: cols, ix: ix, end: w.week_end };
  });
  return out;
}
function attColsOf(rows, heads) {   // the columns to show, in HR's order
  var ws = []; rows.forEach(function (r) { if (ws.indexOf(r.week) < 0) ws.push(r.week); }); ws.sort().reverse();
  var best = null; ws.forEach(function (w) { var H = heads[w]; if (H && H.cols.length && (!best || H.cols.length > best.length)) best = H.cols; });
  return (best || ATT_STD).map(function (h) { return { h: h, k: attKey(h) }; });
}
function attVal(r, k, heads) {   // one cell, as HR sent it
  var H = heads[r.week], i = H && r.raw ? H.ix[k] : undefined, v = i !== undefined ? r.raw[i] : undefined;
  if (k === 'target date') return DAY[D(r.d).getDay()] + ', ' + MON[D(r.d).getMonth()] + ' ' + D(r.d).getDate() + ', ' + D(r.d).getFullYear();
  if (/^(card|time) (in|out)$/.test(k)) {
    var s = v === undefined || v === null ? '' : String(v), m = s.match(/^([A-Z][a-z]{2}) (\d{1,2}) · (.+)$/);
    if (!m) { if (v !== undefined) return s === '—' ? '' : s; var f = String((/in$/.test(k) ? r.card_in : r.card_out) || ''), t = f.match(/^(\d{4}-\d\d-\d\d) (\d\d):(\d\d)/); return t ? ((+t[2] % 12) || 12) + ':' + t[3] + ' ' + (+t[2] < 12 ? 'AM' : 'PM') + (t[1] > r.d ? ' (next day)' : '') : ''; }
    var d1 = D(addDays(r.d, 1)); return m[3] + (MON[d1.getMonth()] === m[1] && d1.getDate() === +m[2] ? ' (next day)' : MON[D(r.d).getMonth()] !== m[1] || D(r.d).getDate() !== +m[2] ? ' (' + m[1] + ' ' + m[2] + ')' : '');
  }
  if (v === undefined) v = ATT_FB[k] ? r[ATT_FB[k]] : '';
  if (ATT_HRS.indexOf(k) >= 0 || ATT_CNT.indexOf(k) >= 0) { var n = parseFloat(String(v).replace(/,/g, '')); return isNaN(n) ? 0 : Math.round(n * 100) / 100; }
  v = v === null || v === undefined || v === '—' ? '' : String(v);
  return k === 'tags' ? v.replace(/ · /g, ' · ').trim() : v;
}
function attTxt(v, k) { return ATT_HRS.indexOf(k) >= 0 ? (+v).toFixed(2) : String(v); }
function attHoliday(r) { return /holiday|non-?working/i.test(r.tags || ''); }
function attGroups(rows) {   // → [{ key, emp_id, name, pos, st, sid, rows, tot }] sorted by station, name
  var g = {}, out = [];
  rows.forEach(function (r) { var k = (r.station_id || r.location || '') + '|' + r.emp_id; if (!g[k]) { g[k] = { key: k, emp_id: r.emp_id, name: r.name, pos: r.position || '', sid: r.station_id, st: (S.stById[r.station_id] || {}).name || r.location || '', rows: [] }; out.push(g[k]); } g[k].rows.push(r); });
  out.forEach(function (p) {
    p.rows.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
    var t = { work: 0, late: 0, ot: 0, nd: 0, ut: 0, absent: 0 }; p.rows.forEach(function (r) { for (var k in t) t[k] += +r[k] || 0; });
    for (var k2 in t) t[k2] = Math.round(t[k2] * 100) / 100; p.tot = t;
  });
  return out.sort(function (a, b) { return a.st.localeCompare(b.st, undefined, { numeric: true }) || String(a.name).localeCompare(String(b.name)); });
}
function attSum(rows, k, heads) { return Math.round(rows.reduce(function (t, r) { return t + (+attVal(r, k, heads) || 0); }, 0) * 100) / 100; }
function attPeriod(rows, heads) {   // the payroll period(s) of these rows, in words
  var ws = []; rows.forEach(function (r) { if (ws.indexOf(r.week) < 0) ws.push(r.week); }); ws.sort();
  if (!ws.length) return { short: '', words: '' };
  function endOf(w) { return (heads[w] && heads[w].end) || addDays(w, 6); }
  function words(s, en) { var a = D(s), b = D(en), y = a.getFullYear() === b.getFullYear(); return ATT_FULLMON[a.getMonth()] + ' ' + a.getDate() + (y ? '' : ', ' + a.getFullYear()) + '–' + (y && a.getMonth() === b.getMonth() ? '' : ATT_FULLMON[b.getMonth()] + ' ') + b.getDate() + ', ' + b.getFullYear(); }
  var last = ws[ws.length - 1];
  return { short: plabel(ws[0], endOf(last), true), words: ws.length > 3 ? words(ws[0], endOf(ws[0])) + ' to ' + words(last, endOf(last)) : ws.map(function (w) { return words(w, endOf(w)); }).join(' and '), n: ws.length };
}
function attNote(P) {
  return { en: ['The attendance records presented below reflect the actual attendance processed and paid for the payroll period of ', P.words, '. This information is provided for reference and verification purposes only.'],
    tl: ['(Ang attendance records na nakasaad sa ibaba ay ang aktuwal na attendance na na-process at nabayaran para sa payroll period na ', P.words, '. Ito ay magsisilbing gabay at reference lamang para sa inyong pag-check at verification.)'] };
}
function attNoteHTML(rows, heads) { var N = attNote(attPeriod(rows, heads)); return '<div class="att-note"><i aria-hidden="true">i</i><div><p><b>NOTE:</b> ' + e(N.en[0]) + '<b>' + e(N.en[1]) + '</b>' + e(N.en[2]) + '</p><p><em>' + e(N.tl[0]) + '<b>' + e(N.tl[1]) + '</b>' + e(N.tl[2]) + '</em></p></div></div>'; }

/* ---- on the page: one card per person, with every HR column up to Tags ---- */
function attCard(p, heads, btn, cls) {
  var cols = attColsOf(p.rows, heads), day = cols.filter(function (c) { return ATT_WHO.indexOf(c.k) < 0; }), r0 = p.rows[0];
  var multi = p.rows.some(function (r) { return r.week !== r0.week; });
  var who = cols.filter(function (c) { return ['employee name', 'company'].indexOf(c.k) < 0 && ATT_WHO.indexOf(c.k) >= 0; }).map(function (c) { var v = attVal(r0, c.k, heads); return v ? '<span><small>' + e(c.h) + '</small> ' + e(v) + '</span>' : ''; }).join('');
  return '<div class="' + (cls || '') + ' attp" data-k="' + e((p.name + ' ' + p.emp_id + ' ' + p.pos).toLowerCase()) + '"><div class="ch pad"><div><b>' + e(p.name) + '</b><div class="att-who">' + who + '</div></div>' + (btn || '') + '</div><div class="tw"><table class="t as-t att-full"><thead><tr>' +
    (multi ? '<th>Week</th>' : '') + day.map(function (c) { return '<th' + (ATT_HRS.concat(ATT_CNT).indexOf(c.k) >= 0 ? ' class="r"' : '') + '>' + e(c.h) + '</th>'; }).join('') + '<th>Check</th></tr></thead><tbody>' +
    p.rows.map(function (r) { var f = attFlags(r);
      return '<tr class="' + (f.length ? 'check ' : '') + (attHoliday(r) ? 'hol' : '') + '">' + (multi ? '<td class="nowrap">' + e(plabelOf('CAP', r.week)) + '</td>' : '') + day.map(function (c) { var v = attVal(r, c.k, heads), num = ATT_HRS.concat(ATT_CNT).indexOf(c.k) >= 0;
        return '<td class="' + (num ? 'r' + (+v ? '' : ' z') : c.k === 'tags' ? 'tg' : 'nowrap') + '">' + (c.k === 'target date' ? '<b>' + e(v) + '</b>' : e(attTxt(v, c.k))) + '</td>'; }).join('') +
        '<td class="flags">' + (f.length ? f.map(function (z) { return '<span class="fl ' + z[0] + '">' + e(z[1]) + '</span>'; }).join('') : '<span class="fl f-ok">OK</span>') + '</td></tr>'; }).join('') +
    '<tr class="subt">' + (multi ? '<td></td>' : '') + day.map(function (c, i) { var num = ATT_HRS.concat(ATT_CNT).indexOf(c.k) >= 0; return '<td class="' + (num ? 'r' : '') + '">' + (i === 0 ? 'Subtotal' : num ? e(attTxt(attSum(p.rows, c.k, heads), c.k)) : '') + '</td>'; }).join('') + '<td></td></tr></tbody></table></div></div>';
}

/* ---- the sheet: one section per station (used by the viewer, the JPG and the PDF) ---- */
function attSections(groups) { var out = [], by = {}; groups.forEach(function (p) { if (!by[p.st]) { by[p.st] = { st: p.st, sid: p.sid, people: [] }; out.push(by[p.st]); } by[p.st].people.push(p); }); return out; }
function attCompany(sec, heads) { var s = S.stById[sec.sid] || {}, r = sec.people[0].rows[0]; return s.company || attVal(r, 'company', heads) || ''; }
function attFile(meta, ext) { return ('HR_Attendance_' + [meta.st, meta.wk, meta.who].filter(Boolean).join('_')).replace(/[^\w.-]+/g, '_').replace(/_+/g, '_').slice(0, 120) + '.' + ext; }
var ATT_IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
var ATT_F = "'Plus Jakarta Sans',system-ui,Arial,sans-serif", ATT_HEADW = { 'employee': 66, 'biometrics id': 66, 'date paid': 46, 'break': 42, 'work': 42, 'late': 42, 'overtime': 56, 'overtime nd': 56, 'overtime ex': 56, 'total ot': 52, 'nightdiff': 54, 'cto': 40, 'undertime': 60, 'present': 48, 'absent': 46, 'halfday': 48 };
function attLayout(groups, heads) {   // measures the columns, wraps the long texts
  var rows = []; groups.forEach(function (p) { rows = rows.concat(p.rows); });
  var x = document.createElement('canvas').getContext('2d'), cols = attColsOf(rows, heads).filter(function (c) { return c.k !== 'company'; });
  cols.forEach(function (c) {
    c.num = ATT_HRS.indexOf(c.k) >= 0; c.cnt = ATT_CNT.indexOf(c.k) >= 0; c.ctr = c.cnt || ['card in', 'card out', 'time in', 'time out', 'date paid', 'employee', 'biometrics id', 'date hired'].indexOf(c.k) >= 0;
    var max = c.k === 'tags' ? 230 : c.k === 'employee name' ? 200 : 190;
    if (c.k === 'tags') { c.w = max; return; }
    x.font = '700 10px ' + ATT_F; var w = ATT_HEADW[c.k] || x.measureText(c.h).width + 14;
    x.font = '500 10.5px ' + ATT_F; for (var i = 0; i < rows.length; i++) w = Math.max(w, x.measureText(attTxt(attVal(rows[i], c.k, heads), c.k)).width + 14);
    c.w = Math.ceil(Math.min(max, w));
  });
  function wrap(t, w, font) { x.font = font; var out = [], cur = ''; String(t).split(/\s+/).forEach(function (wd) { var n = cur ? cur + ' ' + wd : wd; if (x.measureText(n).width > w && cur) { out.push(cur); cur = wd; } else cur = n; }); if (cur) out.push(cur); return out.length ? out : ['']; }
  var tw = cols.reduce(function (a, c) { return a + c.w; }, 0), W = Math.max(1100, tw + 56);
  if (tw + 56 < W) { var tg = cols.filter(function (c) { return c.k === 'tags'; })[0]; if (tg) tg.w += W - 56 - tw; else cols[cols.length - 1].w += W - 56 - tw; }
  return { cols: cols, W: W, wrap: wrap };
}
async function attCanvases(groups, meta, heads) {   // → [canvas] (a long station is split into several pictures)
  try { if (document.fonts) { await Promise.all(['500', '700', '800'].map(function (w) { return document.fonts.load(w + ' 12px "Plus Jakarta Sans"'); })); await document.fonts.ready; } } catch (er) {}
  var LG = await imgLoad('psWide.png'), RP = await imgLoad('rephil.png'), L = attLayout(groups, heads), W = L.W, P = 28, F = ATT_F, cols = L.cols, TX = '500 10.5px ' + F, RH = 19, MAXH = ATT_IOS ? 3000 : 7600;
  cols.forEach(function (c) { c.hl = L.wrap(c.h, c.w - 8, '700 10px ' + F); });
  var THH = Math.max.apply(null, cols.map(function (c) { return c.hl.length; })) * 13 + 14, HEAD = 214, out = [];
  attSections(groups).forEach(function (sec) {
    var blocks = sec.people.map(function (p) {
      var rs = p.rows.map(function (r) { var cells = cols.map(function (c) { var t = attTxt(attVal(r, c.k, heads), c.k); return c.num || c.cnt ? [t] : L.wrap(t, c.w - 10, TX); }); return { r: r, cells: cells, h: Math.max(RH, Math.max.apply(null, cells.map(function (z) { return z.length; })) * 12.5 + 7) }; });
      return { p: p, rs: rs, h: rs.reduce(function (t, z) { return t + z.h; }, 0) + 21 };
    });
    var parts = [[]], h = HEAD + THH; blocks.forEach(function (b) { if (h + b.h > MAXH && parts[parts.length - 1].length) { parts.push([]); h = HEAD + THH; } parts[parts.length - 1].push(b); h += b.h; });
    var allRows = []; sec.people.forEach(function (p) { allRows = allRows.concat(p.rows); }); var PR = attPeriod(allRows, heads), N = attNote(PR), comp = attCompany(sec, heads);
    parts.forEach(function (bs, pi) {
      var last = pi === parts.length - 1, H = Math.ceil(HEAD + THH + bs.reduce(function (t, b) { return t + b.h; }, 0) + (last && sec.people.length > 1 ? 26 : 0) + 44);
      var sc = Math.min(2, Math.sqrt((ATT_IOS ? 16e6 : 60e6) / (W * H))), cv = document.createElement('canvas'); cv.width = Math.round(W * sc); cv.height = Math.round(H * sc);
      var x = cv.getContext('2d'); x.scale(cv.width / W, cv.height / H); x.textBaseline = 'alphabetic';
      function font(w, s) { x.font = w + ' ' + s + 'px ' + F; }
      function box(X, Y, w, hh, r, c) { x.fillStyle = c; x.beginPath(); if (x.roundRect) x.roundRect(X, Y, w, hh, r); else x.rect(X, Y, w, hh); x.fill(); }
      function fit(t, mw) { t = String(t); if (x.measureText(t).width <= mw) return t; while (t.length > 1 && x.measureText(t + '…').width > mw) t = t.slice(0, -1); return t + '…'; }
      x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
      if (LG) x.drawImage(LG, P, 18, 164, 164 * LG.height / LG.width); if (RP) x.drawImage(RP, W - P - 68, 17, 68, 68 * RP.height / RP.width);
      x.fillStyle = '#0D0788'; x.fillRect(P, 66, (W - 2 * P) * .7, 3); x.fillStyle = '#D30F26'; x.fillRect(P + (W - 2 * P) * .7, 66, (W - 2 * P) * .3, 3);
      font('800', 9); x.fillStyle = '#D30F26'; x.fillText('STATIONS DEPARTMENT · PAYROLL SUPPORT', P, 91);
      font('800', 23); x.fillStyle = '#0D0788'; x.fillText('Attendance Processed', P, 115);
      font('500', 10.5); x.fillStyle = '#6B7290'; x.fillText('CAPAREL · copy for the station' + (parts.length > 1 ? ' · part ' + (pi + 1) + ' of ' + parts.length : ''), P, 131);
      var bw = 290, b2 = 262, bx = W - P - b2 - 10 - bw;
      box(bx, 80, bw, 56, 7, '#0D0788'); font('800', 8); x.fillStyle = '#C9CCF5'; x.fillText('STATION', bx + 13, 96); font('800', 15.5); x.fillStyle = '#fff'; x.fillText(fit(sec.st || '—', bw - 26), bx + 13, 114); font('500', 9.5); x.fillStyle = '#D9DBF7'; x.fillText(fit(comp, bw - 26), bx + 13, 128);
      bx += bw + 10; box(bx, 80, b2, 56, 7, '#EAEAF7'); font('800', 8); x.fillStyle = '#6B7290'; x.fillText('PAID ON PAYROLL', bx + 13, 96); font('800', 15.5); x.fillStyle = '#0D0788'; x.fillText(fit(PR.short, b2 - 26), bx + 13, 114);
      font('500', 9.5); x.fillStyle = '#6B7290'; x.fillText(sec.people.length + ' employee' + (sec.people.length === 1 ? '' : 's') + ' · ' + allRows.length + ' records', bx + 13, 128);
      box(P, 148, W - 2 * P, 52, 6, '#FBE4E7'); x.fillStyle = '#D30F26'; x.beginPath(); x.arc(P + 21, 174, 9, 0, 7); x.fill(); font('800', 12); x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText('i', P + 21, 178.3); x.textAlign = 'left';
      function rich(X, Y, segs, max) { var tot = 0, k = 1; segs.forEach(function (s) { x.font = s[0] + ' 11px ' + F; tot += x.measureText(s[1]).width; }); if (tot > max) k = max / tot; segs.forEach(function (s) { x.font = s[0] + ' ' + (11 * k) + 'px ' + F; x.fillStyle = '#33384F'; x.fillText(s[1], X, Y); X += x.measureText(s[1]).width; }); }
      rich(P + 40, 170, [['800', 'NOTE: '], ['500', N.en[0]], ['800', N.en[1]], ['500', N.en[2]]], W - 2 * P - 56);
      rich(P + 40, 188, [['italic 500', N.tl[0]], ['italic 800', N.tl[1]], ['italic 500', N.tl[2]]], W - 2 * P - 56);
      var y = HEAD; x.fillStyle = '#0D0788'; x.fillRect(P, y, W - 2 * P, THH); font('700', 10); x.fillStyle = '#fff'; x.textAlign = 'center'; var cx = P;
      cols.forEach(function (c) { var y0 = y + THH / 2 - (c.hl.length - 1) * 6.5 + 3.5; c.hl.forEach(function (t, i) { x.fillText(t, cx + c.w / 2, y0 + i * 13); }); cx += c.w; }); x.textAlign = 'left'; y += THH;
      function sums(rows, label, bg, hh) {
        x.fillStyle = bg; x.fillRect(P, y, W - 2 * P, hh); font('800', 10.5); x.fillStyle = '#0D0788'; x.fillText(label, P + 6, y + hh / 2 + 3.8);
        var X = P; cols.forEach(function (c) { if (c.num || c.cnt) { var t = attTxt(attSum(rows, c.k, heads), c.k); x.textAlign = c.num ? 'right' : 'center'; x.fillText(t, c.num ? X + c.w - 6 : X + c.w / 2, y + hh / 2 + 3.8); } X += c.w; }); x.textAlign = 'left'; y += hh;
      }
      bs.forEach(function (b) {
        b.rs.forEach(function (z) {
          if (attHoliday(z.r)) { x.fillStyle = '#FFF3C4'; x.fillRect(P, y, W - 2 * P, z.h); }
          x.strokeStyle = '#E1E3EE'; x.lineWidth = .7; x.strokeRect(P, y, W - 2 * P, z.h); var X = P;
          cols.forEach(function (c, i) {
            if (X > P) { x.beginPath(); x.moveTo(X, y); x.lineTo(X, y + z.h); x.stroke(); }
            var L0 = z.cells[i], n = c.num || c.cnt, y0 = y + z.h / 2 - (L0.length - 1) * 6.25 + 3.7; x.font = TX; x.fillStyle = n && !+L0[0] ? '#B9BDCC' : '#2A2F45';
            x.textAlign = c.num ? 'right' : c.ctr ? 'center' : 'left'; L0.forEach(function (t, j) { x.fillText(t, c.num ? X + c.w - 6 : c.ctr ? X + c.w / 2 : X + 5, y0 + j * 12.5); }); X += c.w;
          });
          x.textAlign = 'left'; y += z.h;
        });
        sums(b.p.rows, 'Subtotal · ' + b.p.name, '#E6E6F6', 21);
      });
      if (last && sec.people.length > 1) sums(allRows, 'TOTAL · ' + sec.people.length + ' employees', '#CFD0F0', 26);
      font('500', 9.5); x.fillStyle = '#8A91A8'; x.fillText('K-Pay · Kaagapay sa Payroll · ' + dtime(new Date().toISOString()), P, H - 16); if (rowsHol(bs)) { x.fillStyle = '#FFF3C4'; x.fillRect(W - P - 78, H - 26, 14, 12); x.fillStyle = '#8A91A8'; x.fillText('Holiday', W - P - 58, H - 16); }
      cv.kp = { st: sec.st, part: parts.length > 1 ? pi + 1 : 0, W: W }; out.push(cv);
    });
  });
  function rowsHol(bs) { return bs.some(function (b) { return b.p.rows.some(attHoliday); }); }
  return out;
}

/* ---- Excel: every HR column (with Company), up to Tags ---- */
async function attXlsx(groups, meta, heads) {
  await needXLSX();
  var all = []; groups.forEach(function (p) { all = all.concat(p.rows); });
  var cols = attColsOf(all, heads), PR = attPeriod(all, heads), N = attNote(PR), nC = cols.length, isN = cols.map(function (c) { return ATT_HRS.indexOf(c.k) >= 0 ? 2 : ATT_CNT.indexOf(c.k) >= 0 ? 1 : 0; });
  var aoa = [['Attendance Processed · ' + meta.title], ['Paid on payroll: ' + PR.short + ' · ' + groups.length + ' employee(s) · ' + all.length + ' records'], ['NOTE: ' + N.en.join('')], [N.tl.join('')], [], cols.map(function (c) { return c.h; })], kinds = ['T', 'S', 'N', 'N', '', 'h'], T0 = 6;
  groups.forEach(function (p) {
    p.rows.forEach(function (r) { aoa.push(cols.map(function (c) { return attVal(r, c.k, heads); })); kinds.push(attHoliday(r) ? 'y' : 'r'); });
    aoa.push(cols.map(function (c, i) { return i === 0 ? 'Subtotal · ' + p.name : isN[i] ? attSum(p.rows, c.k, heads) : ''; })); kinds.push('t');
  });
  if (groups.length > 1) { aoa.push(cols.map(function (c, i) { return i === 0 ? 'TOTAL · ' + groups.length + ' employees' : isN[i] ? attSum(all, c.k, heads) : ''; })); kinds.push('g'); }
  var ws = XLSX.utils.aoa_to_sheet(aoa), bd = { style: 'thin', color: { rgb: 'D5DAE6' } }, B = { top: bd, bottom: bd, left: bd, right: bd };
  for (var R = 0; R < aoa.length; R++) for (var C = 0; C < nC; C++) {
    var ad = XLSX.utils.encode_cell({ r: R, c: C }), k = kinds[R]; if (R < T0 - 1 && C) continue; if (!k) continue; if (!ws[ad]) ws[ad] = { t: 's', v: '' };
    if (k === 'T') ws[ad].s = { font: { bold: true, sz: 15, color: { rgb: '0D0788' } } };
    else if (k === 'S') ws[ad].s = { font: { sz: 11, color: { rgb: '5F6680' } } };
    else if (k === 'N') ws[ad].s = { font: { sz: 10, italic: R === 3, color: { rgb: '7A1020' } }, fill: { fgColor: { rgb: 'FBE4E7' } }, alignment: { wrapText: true, vertical: 'center' } };
    else if (k === 'h') ws[ad].s = { font: { bold: true, sz: 10, color: { rgb: 'FFFFFF' } }, fill: { fgColor: { rgb: '0D0788' } }, border: B, alignment: { horizontal: 'center', vertical: 'center', wrapText: true } };
    else ws[ad].s = { border: B, font: { sz: 10, bold: k === 't' || k === 'g', color: { rgb: k === 't' || k === 'g' ? '0D0788' : '2A2F45' } }, alignment: { vertical: 'center', wrapText: cols[C].k === 'tags', horizontal: isN[C] === 2 ? 'right' : isN[C] === 1 ? 'center' : 'left' } };
    if (k === 'y') ws[ad].s.fill = { fgColor: { rgb: 'FFF3C4' } }; if (k === 't') ws[ad].s.fill = { fgColor: { rgb: 'E6E6F6' } }; if (k === 'g') ws[ad].s.fill = { fgColor: { rgb: 'CFD0F0' } };
    if (R >= T0 && isN[C] === 2 && ws[ad].t === 'n') ws[ad].z = '0.00';
  }
  var WCH = { company: 26, employee: 13, 'biometrics id': 13, 'employee name': 32, location: 24, 'position title': 17, 'date hired': 14, 'target date': 18, 'work shift': 27, 'card in': 23, 'card out': 23, tags: 58 };
  ws['!cols'] = cols.map(function (c) { return { wch: WCH[c.k] || Math.max(9, c.h.length + 2) }; }); ws['!rows'] = [{ hpt: 22 }, {}, { hpt: 20 }, { hpt: 20 }, {}, { hpt: 28 }];
  ws['!merges'] = [0, 1, 2, 3].map(function (r) { return { s: { r: r, c: 0 }, e: { r: r, c: Math.min(nC - 1, 15) } }; });
  ws['!autofilter'] = { ref: XLSX.utils.encode_range({ s: { r: T0 - 1, c: 0 }, e: { r: aoa.length - 1, c: nC - 1 } }) };
  var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Attendance'); XLSX.writeFile(wb, attFile(meta, 'xlsx'));
}

/* ---- PDF (A3 landscape so every column fits; each station starts on its own page) ---- */
async function attPdf(groups, meta, heads) {
  if (!(window.jspdf && window.jspdf.jsPDF)) await loadScript('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js');
  if (!window.jspdf.jsPDF.API.autoTable) await loadScript('https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js');
  var T = function (s) { return String(s == null ? '' : s).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/₱/g, 'PHP ').replace(/[^\x00-\xFF]/g, '?'); };
  var doc = new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a3' }), W = doc.internal.pageSize.getWidth(), Hp = doc.internal.pageSize.getHeight(), M = 26, LG = await imgLoad('psWide.png'), RP = await imgLoad('rephil.png');
  var L = attLayout(groups, heads), cols = L.cols, k = (W - 2 * M) / cols.reduce(function (a, c) { return a + c.w; }, 0);
  attSections(groups).forEach(function (sec, si) {
    if (si) doc.addPage(); var all = []; sec.people.forEach(function (p) { all = all.concat(p.rows); }); var PR = attPeriod(all, heads), N = attNote(PR);
    if (LG) doc.addImage(LG, 'PNG', M, 18, 140, 140 * LG.height / LG.width, 'lg', 'FAST'); if (RP) doc.addImage(RP, 'PNG', W - M - 58, 17, 58, 58 * RP.height / RP.width, 'rp', 'FAST');
    doc.setFillColor(13, 7, 136); doc.rect(M, 58, (W - 2 * M) * .7, 2.4, 'F'); doc.setFillColor(211, 15, 38); doc.rect(M + (W - 2 * M) * .7, 58, (W - 2 * M) * .3, 2.4, 'F');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(7.5); doc.setTextColor(211, 15, 38); doc.text(T('STATIONS DEPARTMENT · PAYROLL SUPPORT'), M, 78); doc.setFontSize(18); doc.setTextColor(13, 7, 136); doc.text('Attendance Processed', M, 97); doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor(107, 114, 144); doc.text(T('CAPAREL · copy for the station'), M, 110);
    var b2 = 220, bw = 250, bx = W - M - b2 - 8 - bw; doc.setFillColor(13, 7, 136); doc.roundedRect(bx, 69, bw, 46, 5, 5, 'F'); doc.setFillColor(234, 234, 247); doc.roundedRect(bx + bw + 8, 69, b2, 46, 5, 5, 'F');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(6.5); doc.setTextColor(201, 204, 245); doc.text('STATION', bx + 10, 82); doc.setTextColor(107, 114, 144); doc.text('PAID ON PAYROLL', bx + bw + 18, 82);
    doc.setFontSize(13); doc.setTextColor(255, 255, 255); doc.text(T(sec.st), bx + 10, 97); doc.setTextColor(13, 7, 136); doc.text(T(PR.short), bx + bw + 18, 97);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(217, 219, 247); doc.text(T(attCompany(sec, heads)), bx + 10, 109); doc.setTextColor(107, 114, 144); doc.text(T(sec.people.length + ' employee(s) · ' + all.length + ' records'), bx + bw + 18, 109);
    doc.setFillColor(251, 228, 231); doc.roundedRect(M, 124, W - 2 * M, 38, 4, 4, 'F'); doc.setTextColor(51, 56, 79);
    [[139, 'NOTE: ', N.en, 'normal', 'bold'], [153, '', N.tl, 'italic', 'bolditalic']].forEach(function (l) { var X = M + 12; doc.setFontSize(8.5); [[l[1], 'bold'], [l[2][0], l[3]], [l[2][1], l[4]], [l[2][2], l[3]]].forEach(function (s) { if (!s[0]) return; doc.setFont('helvetica', s[1]); doc.text(T(s[0]), X, l[0]); X += doc.getTextWidth(T(s[0])) + (/\s$/.test(s[0]) ? 1.5 : 0); }); });
    var body = [], kind = [];
    function sumRow(rows, label) { var o = [], lead = 0; while (lead < cols.length && !cols[lead].num && !cols[lead].cnt) lead++; o.push({ content: T(label), colSpan: lead || 1, styles: { halign: 'left' } }); for (var i = lead || 1; i < cols.length; i++) o.push(cols[i].num || cols[i].cnt ? T(attTxt(attSum(rows, cols[i].k, heads), cols[i].k)) : ''); return o; }
    sec.people.forEach(function (p) { p.rows.forEach(function (r) { body.push(cols.map(function (c) { return T(attTxt(attVal(r, c.k, heads), c.k)); })); kind.push(attHoliday(r) ? 'y' : ''); }); body.push(sumRow(p.rows, 'Subtotal · ' + p.name)); kind.push('t'); });
    if (sec.people.length > 1) { body.push(sumRow(all, 'TOTAL · ' + sec.people.length + ' employees')); kind.push('g'); }
    var cs = {}; cols.forEach(function (c, i) { cs[i] = { cellWidth: c.w * k, halign: c.num ? 'right' : c.ctr ? 'center' : 'left' }; });
    doc.autoTable({ startY: 170, margin: { left: M, right: M, top: 26, bottom: 30 }, head: [cols.map(function (c) { return T(c.h); })], body: body, theme: 'grid', rowPageBreak: 'avoid',
      styles: { font: 'helvetica', fontSize: Math.max(4.6, Math.min(8, 10.6 * k)), cellPadding: { top: 2.8, bottom: 2.8, left: 1.8, right: 1.8 }, lineColor: [225, 227, 238], lineWidth: .4, textColor: [42, 47, 69], valign: 'middle', overflow: 'linebreak' }, headStyles: { fillColor: [13, 7, 136], textColor: [255, 255, 255], fontStyle: 'bold', halign: 'center', fontSize: Math.max(4.2, Math.min(7.4, 9.4 * k)) }, columnStyles: cs,
      didParseCell: function (dd) { if (dd.section !== 'body') return; var kk = kind[dd.row.index], c = cols[dd.column.index]; if (kk === 'y') dd.cell.styles.fillColor = [255, 243, 196]; if (kk === 't' || kk === 'g') { dd.cell.styles.fillColor = kk === 't' ? [230, 230, 246] : [207, 208, 240]; dd.cell.styles.textColor = [13, 7, 136]; dd.cell.styles.fontStyle = 'bold'; } else if ((c.num || c.cnt) && !+dd.cell.raw) dd.cell.styles.textColor = [185, 189, 204]; } });
  });
  var n = doc.internal.getNumberOfPages(); for (var i = 1; i <= n; i++) { doc.setPage(i); doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(120, 126, 150); doc.text(T('K-Pay · Kaagapay sa Payroll · ' + dtime(new Date().toISOString())), M, Hp - 14); doc.text('Page ' + i + ' of ' + n, W - M, Hp - 14, { align: 'right' }); }
  doc.save(attFile(meta, 'pdf'));
}

/* ---- the viewer: see it first, then Copy image · JPG · PDF · Excel ----
   o: { title, sub, wkTag, stName, rows } — or o.load(stationId) for a whole uploaded week (Payroll team) ; o.person: open on one person */
async function attView(o) {
  var rows = o.rows || [], heads = {}, groups = [], cvs = [], zoom = matchMedia('(max-width:860px)').matches ? .7 : 0, seq = 0, SHOW = 8;
  var d = document.createElement('dialog'); d.className = 'attv';
  d.innerHTML = '<div class="av-top"><h3 id="av-t"></h3><span class="av-sub" id="av-s"></span><div class="av-acts"><button class="btn red" type="button" data-av="copy">Copy image</button><button class="btn navy" type="button" data-av="jpg">JPG</button><button class="btn" type="button" data-av="pdf">PDF</button><button class="btn" type="button" data-av="xlsx">Excel</button><button class="btn" type="button" data-av="close">Close</button></div></div>' +
    '<div class="av-bar">' + (o.load ? '<select class="inp sm" id="av-st" aria-label="Station"><option value="-">Pick a station…</option><option value="">All stations</option>' + S.stations.filter(function (s) { return s.active; }).map(function (s) { return '<option value="' + s.id + '">' + e(s.name) + '</option>'; }).join('') + '</select>' : '') + '<select class="inp sm" id="av-who" aria-label="Employee"></select>' +
    '<span class="av-z"><button class="btn sm" type="button" data-z="fit">Fit</button><button class="btn sm" type="button" data-z="100">100%</button><button class="btn sm" type="button" data-z="-" aria-label="Zoom out">−</button><b id="av-zl">Fit</b><button class="btn sm" type="button" data-z="+" aria-label="Zoom in">+</button></span><span class="muted small av-tip">Ctrl + scroll to zoom · drag to move</span></div><div class="av-body" id="av-b" tabindex="0"></div>';
  document.body.appendChild(d); d.addEventListener('close', function () { d.remove(); }); d.showModal();
  var body = $('#av-b', d), who = $('#av-who', d), stS = $('#av-st', d);
  function sel() { return who.value ? groups.filter(function (p) { return p.key === who.value; }) : groups; }
  function stName() { return stS ? (stS.value === '-' ? '' : stS.value ? (S.stById[stS.value] || {}).name : 'All stations') : (o.stName || ''); }
  function meta() { var s = sel(), n = stName(), one = who.value && s[0]; return { title: (n || o.title) + (one ? ' · ' + s[0].name : ''), st: !n ? '' : n === 'All stations' ? 'All_stations' : stationShort(n), wk: o.wkTag || '', who: one ? s[0].name : '' }; }
  function fitW() { return Math.max(240, body.clientWidth - 24); }
  function sizeNow() { var c = cvs[0]; return zoom || (c ? fitW() / c.kp.W : 1); }
  function apply() { $$('canvas', body).forEach(function (c) { c.style.width = Math.round(c.kp.W * (zoom || fitW() / c.kp.W)) + 'px'; }); $('#av-zl', d).textContent = zoom ? Math.round(zoom * 100) + '%' : 'Fit'; }
  function setZoom(z, ev) { var old = sizeNow(), r = body.getBoundingClientRect(), px = ev ? ev.clientX - r.left : r.width / 2, py = ev ? ev.clientY - r.top : r.height / 2, fx = body.scrollLeft + px, fy = body.scrollTop + py; zoom = z ? Math.max(.15, Math.min(3, z)) : 0; apply(); var q = sizeNow() / old; body.scrollLeft = fx * q - px; body.scrollTop = fy * q - py; }
  async function draw() {
    var my = ++seq, s = sel(), secs = attSections(s), part = secs.length > SHOW ? secs.slice(0, SHOW) : secs;
    $('#av-t', d).textContent = who.value && s[0] ? s[0].name : (stName() || o.title);
    $('#av-s', d).textContent = 'Attendance Processed' + (s.length ? ' · ' + attPeriod([].concat.apply([], s.map(function (p) { return p.rows; })), heads).short : '');
    $$('[data-av]', d).forEach(function (b) { if (b.dataset.av !== 'close') b.disabled = !s.length; }); $('[data-av="copy"]', d).disabled = !s.length || secs.length > 1; $('[data-av="jpg"]', d).disabled = !s.length || secs.length > SHOW;
    if (!s.length) { cvs = []; body.innerHTML = '<div class="empty">' + (stS && stS.value === '-' ? 'Pick a station to view its attendance, or “All stations”.' : 'No attendance rows here.') + '</div>'; return; }
    body.innerHTML = '<div class="empty">Making the preview…</div>'; await new Promise(function (ok) { setTimeout(ok, 20); });
    var list = []; part.forEach(function (z) { list = list.concat(z.people); }); var c = await attCanvases(list, meta(), heads); if (my !== seq) return;
    cvs = c; body.innerHTML = secs.length > SHOW ? '<p class="av-msg">Showing the first ' + SHOW + ' of ' + secs.length + ' stations. The <b>PDF</b> and <b>Excel</b> have all of them. For a JPG, pick one station.</p>' : ''; c.forEach(function (v) { body.appendChild(v); }); apply(); body.scrollTop = 0; body.scrollLeft = 0;
  }
  async function fill() {
    heads = await attHeads(rows.map(function (r) { return r.week; })); groups = attGroups(rows);
    who.innerHTML = '<option value="">Everyone (' + groups.length + ')</option>' + groups.map(function (p) { return '<option value="' + e(p.key) + '"' + (o.person && p.emp_id === o.person ? ' selected' : '') + '>' + e(p.name) + ' · ' + e(p.emp_id) + '</option>'; }).join(''); who.disabled = !groups.length;
    await draw();
  }
  if (stS) stS.onchange = async function () { o.person = null; if (stS.value === '-') { rows = []; return fill(); } try { await run('Loading…', async function () { rows = await o.load(stS.value); }); } catch (x) { rows = []; } fill(); };
  who.onchange = draw;
  $$('[data-z]', d).forEach(function (b) { b.onclick = function () { var z = b.dataset.z; setZoom(z === 'fit' ? 0 : z === '100' ? 1 : sizeNow() * (z === '+' ? 1.25 : .8)); }; });
  body.addEventListener('wheel', function (ev) { if (!ev.ctrlKey && !ev.metaKey) return; ev.preventDefault(); if (cvs.length) setZoom(sizeNow() * (ev.deltaY < 0 ? 1.12 : .89), ev); }, { passive: false });
  var drag = null; body.addEventListener('pointerdown', function (ev) { if (ev.pointerType !== 'mouse' || ev.button || !ev.target.closest('canvas')) return; drag = { x: ev.clientX, y: ev.clientY, l: body.scrollLeft, t: body.scrollTop }; body.setPointerCapture(ev.pointerId); body.classList.add('drag'); });
  body.addEventListener('pointermove', function (ev) { if (!drag) return; body.scrollLeft = drag.l - (ev.clientX - drag.x); body.scrollTop = drag.t - (ev.clientY - drag.y); });
  ['pointerup', 'pointercancel'].forEach(function (t) { body.addEventListener(t, function () { drag = null; body.classList.remove('drag'); }); });
  function blob(c, type) { return new Promise(function (ok, no) { c.toBlob(function (b) { if (b) ok(b); else no(new Error('The picture is too big for this device. Use PDF.')); }, type, .93); }); }
  $$('[data-av]', d).forEach(function (b) { b.onclick = async function () {
    var a = b.dataset.av, s = sel(), m = meta(); if (a === 'close') return d.close(); if (!s.length) return;
    try {
      if (a === 'copy') { if (!navigator.clipboard || typeof ClipboardItem === 'undefined') return avToast('Copying is blocked here. Use JPG.'); await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob(cvs[0], 'image/png') })]); return avToast(cvs.length > 1 ? '✓ Part 1 copied. Use JPG to get all ' + cvs.length + ' parts.' : '✓ Copied. Paste it in Viber or the GC.'); }
      b.disabled = true; var t0 = b.textContent; b.textContent = '…';
      try {
        if (a === 'xlsx') await attXlsx(s, m, heads); else if (a === 'pdf') await attPdf(s, m, heads);
        else for (var i = 0; i < cvs.length; i++) { var c = cvs[i], mm = Object.assign({}, m); if (attSections(s).length > 1) mm.st = stationShort(c.kp.st); saveBlob(await blob(c, 'image/jpeg'), attFile(mm, 'jpg').replace(/\.jpg$/, (c.kp.part ? '_part' + c.kp.part : '') + '.jpg')); if (i < cvs.length - 1) await new Promise(function (ok) { setTimeout(ok, 400); }); }
        avToast('✓ Downloaded.');
      } finally { b.disabled = false; b.textContent = t0; }
    } catch (er) { avToast(a === 'copy' ? 'Copying is blocked here. Use JPG.' : 'Could not make the file: ' + (er.message || er)); }
  }; });
  function avToast(t) { var x = $('.av-toast', d); if (x) x.remove(); x = document.createElement('div'); x.className = 'av-toast'; x.setAttribute('role', 'status'); x.textContent = t; d.appendChild(x); setTimeout(function () { x.remove(); }, 3200); }
  window.addEventListener('resize', function rs() { if (!d.isConnected) return window.removeEventListener('resize', rs); if (!zoom) apply(); });
  await fill();
}
/* ================= v10.6: ONE import for both the Add-back Report and the Payroll Concerns =================
   v10.4: import HR's reply → results, amounts and notes are filled in the concerns =================
   HR's sheet: No. · Company · Name · Station · Date(s) of Concern · Description · Payroll Cut-Off · HR Remarks/Type of Error · Amount for Add-Back (· Notes) */
function hiNorm(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z, ]/g, ' ').replace(/\s+/g, ' ').trim(); }
function hiFull(t) { return hiNorm(t).replace(/[^a-z]/g, ''); }
function hiShort(t) { var n = hiNorm(t), i = n.indexOf(','); return i < 0 ? n.replace(/ /g, '') : n.slice(0, i).replace(/ /g, '') + '|' + (n.slice(i + 1).trim().split(' ')[0] || ''); }   // surname + first name
function hiNo(t) { var m = String(t || '').match(/^\s*(\d+)\s*-/); return m ? +m[1] : null; }
function hiRead(vals, label, refDay) {   // rows of cells → HR's answers
  var n = ENG.normalize(vals, []); if (n.error || !n.rows.length) return { error: n.error || 'No concern rows were found.', rows: [], label: label, vals: vals };
  var hr = -1; for (var i = 0; i < Math.min(vals.length, 25) && hr < 0; i++) { var low = (vals[i] || []).map(function (v) { return String(v === null || v === undefined ? '' : v).trim().toLowerCase(); }); if (low.some(function (v) { return /^name|employee/.test(v); }) && low.some(function (v) { return /date|station|description/.test(v); })) hr = i; }
  var H = hr < 0 ? [] : vals[hr].map(function (v) { return String(v === null || v === undefined ? '' : v).trim().toLowerCase(); }), ni = -1, ri = -1; H.forEach(function (h, k) { if (ni < 0 && /^notes?\b/.test(h)) ni = k; if (ri < 0 && /result|^status$/.test(h)) ri = k; });
  return { label: label, vals: vals, skipped: n.skipped || [], rows: n.rows.concat(n.excluded || []).map(function (r) {
    var raw = vals[(r.sheetRow || 0) - 1] || [], note = ni >= 0 && raw[ni] !== null && raw[ni] !== undefined ? String(raw[ni]).trim() : '', res = ri >= 0 ? String(raw[ri] === null || raw[ri] === undefined ? '' : raw[ri]).trim() : '', st = r.status, amt = r.amount;
    if (/complete/i.test(res)) { st = 'Complete'; amt = 0; } else if (/^no\b/i.test(res)) { st = 'Pending'; amt = 0; }
    var pc = r.cutoff ? ENG.parseCode(r.cutoff, refDay) : null, ps = pc ? iso(pc.start) : null, s0 = pc ? pc.start : refDay, e0 = pc ? pc.end : refDay;
    var rem = String(r.remarks || '').trim(), blank = st === 'Pending' && !rem && !note && !/^no\b/i.test(res) && !String(r.amountRaw === undefined ? '' : r.amountRaw).trim();
    return { sheet: label, row: r.sheetRow, name: r.name, full: hiFull(r.name), short: hiShort(r.name), station: r.station || '', no: hiNo(r.station), datesTxt: String(r.dates || '').replace(/\n/g, ', '), dates: abDates(r.dates, s0, e0), desc: r.desc || '', cutoff: String(r.cutoff || '').replace(/\n/g, ' '), pay: ps, status: st, amount: amt, remarks: rem, note: note, blank: blank };
  }) };
}
function hiMatch(rows, concerns, pick) {   // each HR row → the one concern it answers (never a guess: anything unclear is left for you to choose)
  var byFull = {}, byShort = {};
  concerns.forEach(function (c) { c._d = effItems(c).map(function (x) { return x.d; }); c._no = c.seg === 'HO' ? null : hiNo(place(c)); var f = hiFull(c.emp_name), s = hiShort(c.emp_name); (byFull[f] = byFull[f] || []).push(c); (byShort[s] = byShort[s] || []).push(c); });
  rows.forEach(function (r, i) {
    r.c = null; r.why = ''; r.cands = [];
    var L = byFull[r.full] || [], loose = false; if (!L.length) { L = byShort[r.short] || []; loose = true; }
    r.cands = L;
    if (pick[i] !== undefined) { r.c = concerns.filter(function (c) { return c.id === pick[i]; })[0] || null; r.picked = true; return; }
    if (!L.length) { r.why = 'No submitted concern for this name'; return; }
    if (r.no !== null) { var same = L.filter(function (c) { return c._no === r.no; }); if (same.length) L = same; else if (loose || L.some(function (c) { return c._no !== null; })) { r.why = 'Same name, but another station'; return; } }
    var emps = {}; L.forEach(function (c) { emps[c.emp_id || hiFull(c.emp_name)] = 1; }); if (loose && Object.keys(emps).length > 1) { r.why = 'More than one employee with this name'; return; }
    if (!r.dates.length) { if (L.length === 1 && (!r.pay || payOf(L[0])[0] === r.pay)) r.c = L[0]; else r.why = 'No date in HR’s row'; return; }
    var hit = L.filter(function (c) { return r.dates.some(function (d) { return c._d.indexOf(d) >= 0; }); });
    if (!hit.length) { r.why = 'Same name, but a different date'; return; }
    if (hit.length > 1) { var all = hit.filter(function (c) { return r.dates.every(function (d) { return c._d.indexOf(d) >= 0; }); }); if (all.length) hit = all; }
    if (hit.length > 1 && r.pay) { var p = hit.filter(function (c) { return payOf(c)[0] === r.pay; }); if (p.length) hit = p; }
    if (hit.length > 1) {   // v10.6: an answered concern and its re-raise share the date → HR's new answer goes to the one still waiting
      var opn = hit.filter(function (c) { return !c.outcome; }), old = hit.filter(function (c) { return c.outcome; });
      if (opn.length === 1) { r.twin = old.filter(function (c) { return c.outcome === (r.status === 'Valid' ? 'With Add-back' : r.status === 'Pending' ? 'No Add-back' : 'Complete Payment') && (c.outcome !== 'With Add-back' || Math.abs((+c.amount || 0) - r.amount) < .005); })[0] || null; hit = opn; }
      else if (!opn.length) hit = [hit.sort(function (a, b) { return b.id - a.id; })[0]];
    }
    if (hit.length > 1) { r.why = 'Fits more than one concern'; return; }
    if (!r.dates.every(function (d) { return hit[0]._d.indexOf(d) >= 0; })) { r.why = 'HR’s row has a date that is not in the concern'; return; }
    r.c = hit[0];
  });
  var by = {}; rows.forEach(function (r) { if (r.c) (by[r.c.id] = by[r.c.id] || { c: r.c, rows: [] }).rows.push(r); });
  return Object.keys(by).map(function (k) { return hiResult(by[k]); }).sort(function (a, b) { return a.rows[0].idx - b.rows[0].idx; });
}
function hiResult(g) {   // one concern + HR's row(s) → what will be filled
  var c = g.c, V = g.rows.filter(function (r) { return r.status === 'Valid'; }), P = g.rows.filter(function (r) { return r.status === 'Pending'; }), X = g.rows.filter(function (r) { return r.status === 'Deduction' || r.status === 'Excluded'; });
  g.out = V.length ? 'With Add-back' : P.length ? 'No Add-back' : 'Complete Payment'; g.amt = V.length ? +V.reduce(function (t, r) { return t + r.amount; }, 0).toFixed(2) : null;
  var seen = [], many = g.rows.length > 1; g.rows.forEach(function (r) { var t = [r.remarks, r.note && r.note !== r.remarks && r.note !== (c.hr_note || '') ? (r.remarks ? 'Note: ' : '') + r.note : ''].filter(Boolean).join(' · '); if (!t) return; if (many && r.dates.length) t = r.dates.map(dshort).join(', ') + ': ' + t; if (seen.indexOf(t) < 0) seen.push(t); }); g.rem = seen.join('; ').slice(0, 500);
  var ans = {}; g.rows.forEach(function (r) { r.dates.forEach(function (d) { ans[d] = 1; }); }); g.miss = c._d.filter(function (d) { return !ans[d]; }); var nodate = g.rows.some(function (r) { return !r.dates.length || r.picked; });
  var keys = g.rows.map(function (r) { return r.dates.join() + '|' + r.desc + '|' + r.amount; }), dbl = keys.some(function (k, i) { return keys.indexOf(k) !== i; });
  g.same = c.outcome === g.out && (c.amount === null ? null : +c.amount) === g.amt && (c.hr_remarks || '') === g.rem;
  g.warn = X.length ? 'HR gave a deduction (negative amount). Enter this one yourself.' : g.rows.some(function (r) { return r.blank; }) ? 'No amount and no remarks yet from HR.' : dbl ? 'The same row is in HR’s file more than once — the amount would be doubled.' : g.miss.length && !nodate ? 'HR has no answer yet for ' + g.miss.map(dshort).join(', ') + '.' : g.rows.some(function (r) { return r.twin && !r.picked; }) ? 'Same answer as ' + ref(g.rows.filter(function (r) { return r.twin; })[0].twin.id) + ', from before the re-raise. Is this HR’s old file? Tick only if it is HR’s new answer.' : c.outcome && !g.same ? 'Already has a result: ' + c.outcome + (c.amount !== null ? ' ' + peso(c.amount) : '') + '. Tick to replace it.' : '';
  g.block = X.length > 0; g.on = !g.block && !g.same && !g.warn; return g;
}
PAGES.hrimport = async function () {
  await run('Opening…', async function () { await loadScript('ab-lib.js?v=7'); await abComps(); }).catch(function () {});
  var bid = +S.q.b || 0, fromAb = S.q.from === 'ab', cuts = must(await sb.from('ab_cutoffs').select('id,tab,start,rows_count').order('start', { ascending: false }).limit(60)) || [];
  var all = await fetchAll(function () { return sb.from('concerns').select(LISTCOLS).in('status', ['Endorsed', 'Validated']); }), conc = all.filter(function (c) { return c.status === 'Endorsed' && (!bid || c.batch_id === bid); }), notYet = all.filter(function (c) { return c.status === 'Validated'; });
  var wait = conc.filter(function (c) { return !c.outcome; }).length;
  var h = concernsTabs('batches') + '<div class="vtop"><p class="muted">Upload HR’s file <b>once</b>. You check it first, then one Save does both.</p><a class="btn ghost" href="#/' + (fromAb ? 'addback' : bid ? 'batch?id=' + bid : 'batches') + '">← Back</a></div>' +
    '<div class="one2"><div class="o2-f"><b>HR’s Excel</b><span>one upload</span></div><i>➜</i><div class="o2-t"><p><b>Payroll Concerns</b>Result, amount and HR’s remarks are filled per concern. Stations are notified.</p><p><b>Add-back Report</b>Dashboard, station notices and reports for the cut-off.</p></div></div>' +
    '<div class="alert info small">' + (bid ? 'Only the concerns of <b>Batch #' + bid + '</b> are checked. <a href="#/hrimport">Check all batches</a> · ' : '') + '<b>' + wait + '</b> concern(s) submitted to HR are still waiting for a result.</div>' +
    '<div class="card upl"><h3>1 · HR’s file</h3><label class="drop" id="hidrop"><input type="file" id="hifile" accept=".xlsx,.xls,.xlsm,.csv"><span class="di">⬆</span><b>Choose the Excel file from HR</b><small>or drop it here · all its sheets are read</small></label>' +
    '<div class="hi-alt">' + (cuts.length ? '<label>or use a list already saved in the Add-back Report<select class="inp" id="hicut"><option value="">Pick a cut-off…</option>' + cuts.map(function (c) { return '<option value="' + e(c.id) + '">' + e(c.tab) + ' · ' + (c.rows_count || 0) + ' rows</option>'; }).join('') + '</select></label>' : '') + '<details><summary>or paste the rows from Excel</summary><textarea class="inp" id="hipaste" rows="4" placeholder="Copy the rows in Excel with the header, then paste here"></textarea></details></div><div id="hiinfo" class="muted small" role="status"></div></div><div id="hiab"></div><div id="hires"></div>';
  var pg = await page('Import HR results', 'One import · Payroll Concerns + Add-back Report', h), abx = $('#hiab', pg), box = $('#hires', pg), info = $('#hiinfo', pg), ST = { rows: [], G: [], pick: {}, src: '', tick: {}, ab: null };
  function setRows(parts, src, saved) {
    var ok = parts.filter(function (p) { return p.rows.length; }); ST.rows = []; ST.pick = {}; ST.src = src; ST.tick = {}; ok.forEach(function (p) { ST.rows = ST.rows.concat(p.rows); }); ST.rows.forEach(function (r, i) { r.idx = i; });
    ST.ab = null; abx.innerHTML = '';
    if (!ST.rows.length) { box.innerHTML = ''; info.innerHTML = '<span class="bad-t">' + e((parts[0] && parts[0].error) || 'No concern rows were found in this file.') + '</span>'; return; }
    info.innerHTML = '✓ <b>' + ST.rows.length + ' rows</b> read from ' + e(src) + (ok.length > 1 ? ' (' + ok.length + ' sheets)' : '') + '.'; ST.G = hiMatch(ST.rows, conc, ST.pick); draw(); abCard(ok, saved);
  }
  /* ----- the Add-back Report side of the import ----- */
  function abCard(parts, saved) {
    if (saved) { abx.innerHTML = '<div class="card abside ok"><h3>2 · Add-back Report</h3><p>✓ This list is already saved as <b>“' + e(saved) + '”</b>. Only the Payroll Concerns below will be filled.</p></div>'; bar(); return; }
    var rows = [], skipped = []; parts.forEach(function (p) { var n = ENG.normalize(p.vals, AB.comps || []); if (n.error) return; rows = rows.concat(n.rows, n.excluded || []); (n.skipped || []).forEach(function (s) { skipped.push({ where: p.label, row: s.row, why: s.why, text: s.text }); }); });
    if (!rows.length) { bar(); return; }
    var V = rows.filter(function (r) { return r.status === 'Valid'; }), P = rows.filter(function (r) { return r.status === 'Pending'; }), C = rows.filter(function (r) { return r.status === 'Complete'; }), X = rows.filter(function (r) { return r.status === 'Excluded' || r.status === 'Deduction'; }), amt = V.reduce(function (a, r) { return a + r.amount; }, 0);
    var cnt = {}, best = null; rows.forEach(function (r) { if (r.cutoff) { cnt[r.cutoff] = (cnt[r.cutoff] || 0) + 1; if (!best || cnt[r.cutoff] > cnt[best]) best = r.cutoff; } });
    var now = new Date(), pc = best && ENG.parseCode(best, now), s0 = pc ? abSun(iso(pc.start)) : addDays(abSun(iso(now)), -7), sc = ST.G.filter(function (g) { return g.c.prog !== 'CAP'; }).length, on = !(ST.G.length && sc > ST.G.length / 2);
    var A = ST.ab = { canon: ENG.canonical(rows), n: rows.length, on: on, touched: false, same: null };
    abx.innerHTML = '<div class="card abside"><div class="as-top"><h3>2 · Add-back Report</h3><label class="as-on"><input type="checkbox" id="ab-on"' + (on ? ' checked' : '') + '> Save this list in the Add-back Report</label></div>' + (on ? '' : '<p class="muted small">Off because most of these are not CAPAREL concerns. The Add-back Report is for CAPAREL.</p>') +
      '<div id="ab-in"><div class="kpis k4">' + kpi('Rows', rows.length) + kpi('With add-back · ' + peso(amt), V.length) + kpi('No add-back', P.length) + kpi('Complete payment' + (X.length ? ' · ' + X.length + ' deduction' : ''), C.length) + '</div>' +
      '<div class="abform"><label class="fld"><span>Data name</span><input class="inp" id="ab-tab" value="' + e(ENG.MON[now.getMonth()] + ' ' + now.getDate()) + '"></label><label class="fld"><span>Payroll concerns for</span><select class="inp" id="ab-start">' + abSundays(s0) + '</select><small class="muted">' + (pc ? '✓ Read from HR’s “Payroll Cut-Off” column' : 'Sunday to Saturday') + '</small></label><label class="fld"><span>Add-back to be reflected</span><select class="inp" id="ab-refl">' + abSundays(addDays(s0, 14)) + '</select><small class="muted">The payroll where employees will see it</small></label></div><div id="ab-ex"></div>' +
      '<details class="small"><summary>See all ' + rows.length + ' rows' + (skipped.length ? ' · ' + skipped.length + ' line(s) left out' : '') + '</summary><div class="tw abtall"><table class="t cards"><thead><tr><th>#</th><th>Employee</th><th>Station</th><th>Date(s)</th><th>Description</th><th>HR remarks</th><th class="r">Add-back</th></tr></thead><tbody>' +
      rows.map(function (r, i) { return '<tr><td data-l="#">' + (i + 1) + '</td><td data-l="Employee"><b>' + e(r.name) + '</b></td><td data-l="Station">' + e(r.station) + '</td><td class="ml" data-l="Date(s)">' + e(r.dates) + '</td><td class="ml" data-l="Description">' + e(r.desc) + '</td><td class="ml" data-l="HR remarks">' + e(r.status === 'Pending' ? r.noAddWhy : r.remarks) + '</td><td class="r nowrap" data-l="Add-back">' + (r.status === 'Valid' ? '<b>' + peso(r.amount) + '</b>' : r.status === 'Complete' ? 'Complete' : r.status === 'Pending' ? 'No add-back' : peso(r.amount) + ' · deduction') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      (skipped.length ? '<ul>' + skipped.map(function (s) { return '<li>' + (s.where ? e(s.where) + ' · ' : '') + 'row ' + s.row + ': <b>' + e(s.why) + '</b> — ' + e(String(s.text).slice(0, 90)) + '</li>'; }).join('') + '</ul>' : '') + '</details></div></div>';
    function exists() {
      var n = $('#ab-tab', abx).value.trim(), x = cuts.filter(function (c) { return c.tab === n; })[0], ex = $('#ab-ex', abx);
      ex.innerHTML = A.same ? '<div class="alert ok small">✓ This same list is already saved as <b>“' + e(A.same) + '”</b>, so it will not be saved twice.</div>' : x ? '<div class="alert warn small"><b>“' + e(n) + '” already has ' + (x.rows_count || 0) + ' rows.</b><label><input type="radio" name="ab-mode" value="replace" checked> Replace them with this list</label><label><input type="radio" name="ab-mode" value="append"> Add this list below them</label></div>' : ''; A.ex = x || null; bar();
    }
    $('#ab-on', abx).onchange = function () { A.on = this.checked; $('#ab-in', abx).classList.toggle('hidden', !A.on); bar(); }; $('#ab-in', abx).classList.toggle('hidden', !on);
    $('#ab-tab', abx).oninput = exists; $('#ab-refl', abx).onchange = function () { A.touched = true; };
    $('#ab-start', abx).onchange = function () { if (!A.touched) $('#ab-refl', abx).innerHTML = abSundays(addDays(this.value, 14)); };
    exists();
    (async function () {   // the very same list saved before? then it is not saved twice
      var L = cuts.filter(function (c) { return c.rows_count === A.canon.length - 1; }).slice(0, 6); if (!L.length) return;
      var got = (await sb.from('ab_cutoffs').select('tab,vals').in('id', L.map(function (c) { return c.id; }))).data || [], me = JSON.stringify(A.canon), hit = got.filter(function (g) { return JSON.stringify(g.vals) === me; })[0];
      if (hit && ST.ab === A) { A.same = hit.tab; exists(); }
    })();
  }
  function abGo() { var A = ST.ab; return !!(A && A.on && !A.same); }
  async function saveAb() {   // → id of the saved cut-off
    var A = ST.ab, name = $('#ab-tab', abx).value.trim(), x = A.ex, mode = x ? (($('input[name=ab-mode]:checked', abx) || {}).value || 'replace') : 'new', vals = A.canon, id;
    if (x && mode === 'append') { var ov = ((must(await sb.from('ab_cutoffs').select('vals').eq('id', x.id)) || [])[0] || {}).vals || []; vals = ov.length ? ov.concat(vals.slice(1)) : vals; }
    var rec = { tab: name, start: $('#ab-start', abx).value, reflect_start: $('#ab-refl', abx).value, report_date: iso(new Date()), vals: vals, rows_count: Math.max(0, vals.length - 1), updated_at: new Date().toISOString(), updated_by: S.me.id };
    if (x) { must(await sb.from('ab_cutoffs').update(rec).eq('id', x.id)); id = x.id; }
    else { rec.prepared_by = abUser().name; rec.position = abUser().position; id = (must(await sb.from('ab_cutoffs').insert(rec).select('id')) || [])[0].id; }
    AB.cur = null; AB.cuts = null; A.same = name; A.id = id; return id;
  }
  function bar() {
    var b = $('#hisum', box); if (!b) return; var on = ST.G.filter(function (g) { return g.on; }), ab = abGo(), sv = $('#hisave', box);
    b.innerHTML = '<b>' + on.length + '</b> concern(s) · <b>' + peso(on.reduce(function (t, g) { return t + (g.amt || 0); }, 0)) + '</b>' + (ab ? ' &nbsp;+&nbsp; <b>' + ST.ab.n + '</b> rows to the Add-back Report' : '');
    sv.disabled = !on.length && !ab; sv.textContent = on.length && ab ? 'Save both' : on.length ? 'Save ' + on.length + ' result' + (on.length > 1 ? 's' : '') : ab ? 'Save to the Add-back Report' : 'Nothing to save';
  }
  function rematch() { ST.G = hiMatch(ST.rows, conc, ST.pick); ST.G.forEach(function (g) { if (ST.tick[g.c.id] !== undefined && !g.block && !g.same) g.on = ST.tick[g.c.id]; }); draw(); }
  function isNotYet(r) { return notYet.some(function (c) { return hiFull(c.emp_name) === r.full && effItems(c).some(function (x) { return r.dates.indexOf(x.d) >= 0; }); }); }
  function draw() {
    var ready = ST.G.filter(function (g) { return !g.same && !g.warn; }), chk = ST.G.filter(function (g) { return !g.same && g.warn; }), same = ST.G.filter(function (g) { return g.same; }), unA = ST.rows.filter(function (r) { return !r.c; }), un = unA.filter(function (r) { return r.cands.length || isNotYet(r); }), none = unA.filter(function (r) { return un.indexOf(r) < 0; });
    var got = {}; ST.G.forEach(function (g) { got[g.c.id] = 1; }); var left = conc.filter(function (c) { return !c.outcome && !got[c.id]; });
    function line(g) {
      var c = g.c; return '<tr class="' + (g.warn ? 'chk' : g.same ? 'sm' : '') + '"><td class="c">' + (g.same ? '✓' : '<input type="checkbox" data-hi="' + c.id + '"' + (g.on ? ' checked' : '') + (g.block ? ' disabled' : '') + ' aria-label="Save the result of ' + e(c.emp_name) + '">') + '</td><td data-l="Employee"><b>' + e(c.emp_name) + '</b><small><a href="#/view?id=' + c.id + '" target="_blank" rel="noopener">' + ref(c.id) + '</a> · ' + e(place(c)) + '</small></td><td data-l="Date(s)">' + e(c._d.map(dshort).join(', ')) + '<small>Payroll ' + e(paylabel(c)) + '</small></td>' +
        '<td data-l="HR result">' + (g.block ? '—' : obadge(g.out)) + '</td><td class="r nowrap" data-l="Amount"><b>' + (g.amt !== null ? peso(g.amt) : '—') + '</b></td><td data-l="HR remarks / note">' + (e(g.rem) || '<span class="muted">—</span>') + (g.warn ? '<div class="hi-w">⚠ ' + e(g.warn) + '</div>' : '') + '<small>HR’s row ' + g.rows.map(function (r) { return r.row; }).join(', ') + (g.rows.some(function (r) { return r.picked; }) ? ' · chosen by you' : '') + '</small></td></tr>';
    }
    function tbl(L) { return '<div class="tw"><table class="t cards hitab"><thead><tr><th></th><th>Employee</th><th>Date(s)</th><th>HR result</th><th class="r">Amount</th><th>HR remarks / note</th></tr></thead><tbody>' + L.map(line).join('') + '</tbody></table></div>'; }
    var amt = ready.reduce(function (t, g) { return t + (g.amt || 0); }, 0);
    box.innerHTML = '<div class="kpis k4">' + kpi('Ready to save', ready.length) + kpi('Total add-back of these', peso(amt)) + kpi('Please check', chk.length) + kpi('HR rows not matched', unA.length) + '</div>' +
      (ready.length ? '<div class="card flush"><div class="hi-h"><h3>3 · Payroll Concerns — matched by name, station and date</h3></div>' + tbl(ready) + '</div>' : '') +
      (chk.length ? '<div class="card flush"><div class="hi-h"><div><h3>Please check these (' + chk.length + ')</h3><p class="muted small">Not ticked. Read the ⚠ reason, then tick the ones that are right.</p></div></div>' + tbl(chk) + '</div>' : '') +
      (un.length ? '<div class="card flush"><div class="hi-h"><div><h3>HR rows not matched (' + un.length + ')</h3><p class="muted small">Nothing is saved for these unless you choose the concern.</p></div></div><div class="tw"><table class="t cards hitab"><thead><tr><th>Row</th><th>Name in HR’s file</th><th>Date(s)</th><th class="r">Amount</th><th>Why</th><th>Concern</th></tr></thead><tbody>' +
        un.map(function (r) { var ny = isNotYet(r);
          return '<tr><td data-l="Row">' + r.row + (ST.rows[0].sheet !== r.sheet ? '<small>' + e(r.sheet) + '</small>' : '') + '</td><td data-l="Name"><b>' + e(r.name) + '</b><small>' + e(r.station) + '</small></td><td data-l="Date(s)">' + e(r.datesTxt) + '<small>' + e(r.cutoff) + '</small></td><td class="r nowrap" data-l="Amount">' + (r.status === 'Valid' || r.amount < 0 ? peso(r.amount) : r.status === 'Complete' ? 'Complete' : '—') + '</td><td data-l="Why">' + (ny ? 'This concern is still in <a href="#/endorse">Endorsed to HR</a>. Mark it “Submitted to HR” first.' : e(r.why)) + (r.remarks || r.note ? '<small>' + e(r.remarks || r.note) + '</small>' : '') + '</td><td data-l="Concern">' +
            (r.cands.length ? '<select class="inp sm" data-hp="' + r.idx + '"><option value="">Choose…</option>' + r.cands.map(function (c) { return '<option value="' + c.id + '">' + ref(c.id) + ' · ' + e(c._d.map(dshort).join(', ')) + ' · ' + e(place(c)) + '</option>'; }).join('') + '</select>' : '<span class="muted">—</span>') + '</td></tr>'; }).join('') + '</tbody></table></div></div>' : '') +
      (none.length ? '<details class="card"><summary><b>' + none.length + ' HR row(s) have no concern in K-Pay</b> <span class="muted small">· for the Add-back Report only</span></summary><ul class="hi-left">' + none.map(function (r) { return '<li>' + e(r.name) + ' · ' + e(r.station) + ' · ' + e(r.datesTxt) + (r.status === 'Valid' ? ' · <b>' + peso(r.amount) + '</b>' : '') + '</li>'; }).join('') + '</ul></details>' : '') +
      (same.length ? '<details class="card"><summary><b>' + same.length + ' already saved with the same result</b></summary>' + tbl(same) + '</details>' : '') +
      (left.length ? '<details class="card"><summary><b>' + left.length + ' submitted concern(s) are not in HR’s file</b> <span class="muted small">· they stay “waiting”</span></summary><ul class="hi-left">' + left.slice(0, 300).map(function (c) { return '<li><a href="#/view?id=' + c.id + '" target="_blank" rel="noopener">' + ref(c.id) + '</a> ' + e(c.emp_name) + ' · ' + e(place(c)) + ' · ' + e(c._d.map(dshort).join(', ')) + '</li>'; }).join('') + '</ul></details>' : '') +
      '<div class="actbar"><span id="hisum"></span><button class="btn red big" type="button" id="hisave">Save results</button></div>';
    var sum = bar;
    $$('[data-hi]', box).forEach(function (x) { x.onchange = function () { ST.G.forEach(function (g) { if (g.c.id === +x.dataset.hi) { g.on = x.checked; ST.tick[g.c.id] = x.checked; } }); sum(); }; });
    $$('[data-hp]', box).forEach(function (x) { x.onchange = function () { if (x.value) { ST.pick[x.dataset.hp] = +x.value; rematch(); } }; });
    $('#hisave', box).onclick = save; sum();
  }
  async function save() {
    var on = ST.G.filter(function (g) { return g.on; }), n = 0, bad = [], ab = abGo(), nm = ab ? $('#ab-tab', abx).value.trim() : '', cutId = null; if (!on.length && !ab) return;
    if (ab && !nm) return toast('Type a data name for the Add-back Report.', true);
    if (!confirm([ab ? '• Add-back Report: save ' + ST.ab.n + ' rows as “' + nm + '”' + (ST.ab.ex ? (($('input[name=ab-mode]:checked', abx) || {}).value === 'append' ? ' (added below its rows)' : ' (replaces its ' + (ST.ab.ex.rows_count || 0) + ' rows)') : '') : '', on.length ? '• Payroll Concerns: save ' + on.length + ' HR result(s). The stations are notified right away.' : ''].filter(Boolean).join('\n'))) return;
    busy(true, 'Saving…', 0);
    try { if (ab) { busy(true, 'Saving the Add-back Report…', 0); cutId = await saveAb(); } } catch (er) { busy(false); return toast('The Add-back Report was not saved, so nothing was saved yet. ' + e(errText(er)), true); }
    try {
      for (var i = 0; i < on.length; i += 6) {
        await Promise.all(on.slice(i, i + 6).map(async function (g) {
          try { must(await sb.from('concerns').update({ outcome: g.out, amount: g.amt, hr_remarks: g.rem }).eq('id', g.c.id).eq('status', 'Endorsed')); await logAct(g.c.id, 'HR result: ' + g.out, ((g.amt !== null ? peso(g.amt) + ' ' : '') + g.rem + ' (from ' + ST.src + ')').trim()); n++; g.c.outcome = g.out; g.c.amount = g.amt; g.c.hr_remarks = g.rem; } catch (er) { bad.push(ref(g.c.id) + ': ' + errText(er)); }
        }));
        busy(true, 'Saving ' + Math.min(i + 6, on.length) + ' of ' + on.length + '…', Math.min(1, (i + 6) / on.length));
      }
    } finally { busy(false); }
    if (bad.length) { toast(e(n + ' saved, ' + bad.length + ' not saved. ' + bad[0]), true); ST.tick = {}; rematch(); return; }
    if (cutId) await abIndexSync();
    flash('✓ Imported once from ' + e(ST.src) + ': ' + [n ? '<b>' + n + ' HR result(s)</b> · ' + peso(on.reduce(function (t, g) { return t + (g.amt || 0); }, 0)) + ' add-back in Payroll Concerns (stations notified)' : '', cutId ? '<b>' + ST.ab.n + ' rows</b> in the <a href="#/addback?tab=dash&c=' + encodeURIComponent(cutId) + '">Add-back Report “' + e(nm) + '”</a>' : ''].filter(Boolean).join(' and ') + '.');
    if (cutId && (fromAb || !n)) go('addback', { tab: 'dash', c: cutId }); else go(bid ? 'batch' : 'batches', bid ? { id: bid } : {});
  }
  function refDay(start) { return start ? D(start) : new Date(); }
  async function readFile(file) {
    try { await run('Reading ' + file.name + '…', async function () {
      await needXLSX(); var wb = XLSX.read(new Uint8Array(await file.arrayBuffer()), { type: 'array', cellDates: true }), parts = [];
      wb.SheetNames.forEach(function (sn) { var v = XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, raw: true, defval: '', blankrows: true }); if (v.some(function (r) { return r.some(function (c) { return String(c === null || c === undefined ? '' : c).trim(); }); })) parts.push(hiRead(v, sn, refDay())); });
      setRows(parts, file.name);
    }); } catch (er) { info.textContent = 'Could not read the file: ' + (er.message || er); }
  }
  var f = $('#hifile', pg), drop = $('#hidrop', pg), cs = $('#hicut', pg); f.onchange = function () { if (f.files[0]) readFile(f.files[0]); f.value = ''; };
  ['dragover', 'dragenter'].forEach(function (t) { drop.addEventListener(t, function (ev) { ev.preventDefault(); drop.classList.add('over'); }); });
  ['dragleave', 'drop'].forEach(function (t) { drop.addEventListener(t, function (ev) { ev.preventDefault(); drop.classList.remove('over'); if (t === 'drop' && ev.dataTransfer.files[0]) readFile(ev.dataTransfer.files[0]); }); });
  $('#hipaste', pg).oninput = function () { var v = abTSV(this.value); if (v.length) setRows([hiRead(v, 'Pasted', refDay())], 'the pasted rows'); };
  async function fromCut(id) { var c = null; await run('Reading the saved sheet…', async function () { c = (must(await sb.from('ab_cutoffs').select('tab,start,vals').eq('id', id)) || [])[0]; }); if (c) setRows([hiRead(c.vals || [], c.tab, refDay(c.start))], c.tab, c.tab); }
  if (cs) cs.onchange = function () { if (cs.value) fromCut(cs.value).catch(function () {}); };
  if (S.q.c && cs) { cs.value = S.q.c; if (cs.value) await fromCut(S.q.c); }
};
/* ================= v11.2: re-raised concerns → “add-back incomplete” tagging · Excel of the concerns not yet validated ================= */
var INC_TAG = 'With Adjustment but Incomplete';   // same description the stations pick (Tagging Guide no. 11): there is an add-back, but not complete
function isRR(c) { return +c.reraise_count > 0 || itemsOf(c).some(function (x) { return x.inc; }); }
function isIncTag(t) { return String(t || '').replace(INC_RE, '').trim().toLowerCase() === INC_TAG.toLowerCase(); }
function canIncTag(c) { return isRR(c) && ['Submitted', 'Returned', 'Validated'].indexOf(c.status) >= 0; }
function incTagCard(c) {
  if (!canIncTag(c)) return '';
  var it = effItems(c), linked = {}; itemsOf(c).forEach(function (x) { if (x.inc) linked[x.d] = 1; });
  var open = it.filter(function (x) { return !isIncTag(x.desc); }), any = open.some(function (x) { return linked[x.d]; });
  var h = '<div class="card act"><h3>↻ Re-raised: was the add-back incomplete?</h3>';
  if (!open.length) return h + '<div class="alert ok small">✓ Tagged <b>' + e(INC_TAG) + '</b>. To change it back, use <b>✎ Edit dates</b>.</div></div>';
  return h + '<p class="muted small">Tick the dates with an add-back that is not complete. Their tagging becomes <b>' + e(INC_TAG) + '</b>.</p><div class="tagfix">' +
    it.map(function (x) { var t = isIncTag(x.desc); return '<label class="tf-r itg"><span><input type="checkbox" name="itg" value="' + e(x.d) + '"' + (t ? ' checked disabled' : !any || linked[x.d] ? ' checked' : '') + '> ' + e(dshort(x.d)) + '</span><em>' + e(String(x.desc || '').replace(INC_RE, '')) + (t ? ' ✓' : '') + '</em></label>'; }).join('') +
    '</div><div class="btnrow"><button class="btn amber" type="button" data-do="inctag">Tag as add-back incomplete</button></div></div>';
}
async function setIncTag(c, dates) {   // changes only the description; the dates, the link to the earlier concern and the status stay
  var fresh = must(await sb.from('concerns').select(LISTCOLS).eq('id', c.id).maybeSingle()); if (!fresh || !canIncTag(fresh)) return 0;
  var n = 0, its = effItems(fresh).map(function (x) { var o = Object.assign({}, x); if (dates.indexOf(x.d) >= 0 && !isIncTag(x.desc)) { var m = String(x.desc || '').match(INC_RE); o.desc = INC_TAG + (m ? m[0] : ''); n++; } return o; }); if (!n) return 0;
  var line = function (x) { return md(x.d) + ': ' + (x.desc || ''); }, from = effItems(fresh).map(line).join('\n'), tp = Array.from(new Set(its.map(function (x) { return String(x.desc || '').replace(INC_RE, ''); }))).join('; ');
  var fix = Array.isArray(fresh.final_items) && fresh.final_items.length;
  must(await sb.from('concerns').update(fix ? { final_items: its, final_type: tp } : { items: its, type: tp }).eq('id', c.id));
  must(await sb.from('concern_log').insert({ concern_id: c.id, user_id: S.me.id, who: S.me.name || userLabel(S.me.email), action: 'Tagging changed by the Payroll team', note: 'Add-back incomplete → ' + INC_TAG, changes: { 'Dates and descriptions': { from: from, to: its.map(line).join('\n') } } }));
  return n;
}
/* ---------- Excel: every concern that is not validated yet ---------- */
async function openExcelBox(shown, filtered, label) {
  var ret = await fetchAll(function () { return sb.from('concerns').select(LISTCOLS).eq('status', 'Returned'); }), all = await fetchAll(function () { return sb.from('concerns').select(LISTCOLS).eq('status', 'Submitted'); });
  var d = modal('Excel · not yet validated', '<form class="form" id="oxf"><div class="oxr"><label><input type="radio" name="w" value="all" checked> <span><b>All concerns to be validated</b><small>' + all.length + ' concern' + (all.length === 1 ? '' : 's') + ', every program and cut-off</small></span></label>' +
    (filtered ? '<label><input type="radio" name="w" value="shown"> <span><b>Only what the filter shows</b><small>' + shown.length + ' · ' + e(label) + '</small></span></label>' : '') +
    '<label id="oxret"><input type="checkbox" name="ret"' + (ret.length ? '' : ' disabled') + '> <span><b>Add the returned concerns too</b><small>' + ret.length + ' waiting for the station to fix</small></span></label></div>' +
    '<div class="btnrow"><button class="btn red">⬇ Download Excel</button><button class="btn ghost" type="button" id="oxc">Cancel</button></div></form>');
  var f = $('#oxf', d); $('#oxc', d).onclick = function () { d.close(); };
  f.onchange = function () { var sh = f.w && f.elements.w.value === 'shown'; f.ret.disabled = sh || !ret.length; if (sh) f.ret.checked = false; $('#oxret', d).style.opacity = f.ret.disabled ? .5 : 1; };
  f.onsubmit = async function (ev) {
    ev.preventDefault(); var sh = f.elements.w.value === 'shown', rows = sh ? shown.slice() : all.concat(f.ret.checked ? ret : []);
    if (!rows.length) return toast('There is no concern to download.', true);
    try { await run('Making the Excel…', async function () { S.abHits = Object.assign({}, S.abHits, await abHits(rows.map(function (c) { return c.id; }))); await openExcel(rows, sh ? label : 'All programs and cut-offs'); }); d.close(); toast('✓ Excel downloaded: ' + rows.length + ' concern' + (rows.length === 1 ? '' : 's') + '.'); } catch (er) {}
  };
}
async function openExcel(rows, scope) {
  await needXLSX(); sortAdmin(rows);
  var U = XLSX.utils, BD = { style: 'thin', color: { rgb: 'C9CFDF' } }, BOX = { top: BD, bottom: BD, left: BD, right: BD }, now = new Date();
  function xd(s) { var x = D(s); return { t: 'n', v: Math.round((Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()) - Date.UTC(1899, 11, 30)) / 864e5), z: 'mmm dd, yyyy' }; }
  function xn(s) { return s === '' || s === null || s === undefined ? '' : { t: 's', v: String(s) }; }
  function day(ts) { var x = new Date(ts); return x.getFullYear() + '-' + p2(x.getMonth() + 1) + '-' + p2(x.getDate()); }
  function base(c) { var hk = hdiOf(c), pp = payOf(c); return { ref: ref(c.id), st: stLabel(c.status), hdi: hk, co: c.seg === 'HO' ? 'Head Office' : hdiName(hk) !== hk ? hdiName(hk) : c.company, grp: grpOf(c), pg: PROGS[c.prog], pl: place(c), id: xn(c.emp_id), nm: c.emp_name, pos: c.position || '', pay: plabel(pp[0], pp[1], true), cut: cperiod(c, true),
    sub: c.submitted_at ? xd(day(c.submitted_at)) : '', wait: c.submitted_at ? Math.max(0, Math.round((D(day(now)) - D(day(c.submitted_at))) / 864e5)) : '', rr: isRR(c) ? 'Yes' + (c.reraise_count > 1 ? ' ×' + c.reraise_count : '') : '' }; }
  function hits(c, dd) { return (S.abHits[c.id] || []).filter(function (h) { return !dd || h.d === dd; }).map(function (h) { return (dd ? '' : dshort(h.d) + ': ') + abHitText(h); }).join('\n'); }
  var note = function (c) { return [c.admin_note && c.status === 'Returned' ? 'Returned: ' + c.admin_note : '', c.hr_note ? 'For HR: ' + c.hr_note : ''].filter(Boolean).join('\n'); };
  var H1 = [['No.', 6], ['Concern No.', 13], ['Status', 16], ['HDI Code', 10], ['Company', 28], ['Group', 13], ['Program', 12], ['Station / Department', 30], ['Employee No.', 14], ['Name', 34], ['Position', 24], ['Date(s) of Concern', 18], ['Description of Concern', 50], ['Payroll Cut-Off', 25], ['Raised in Cut-Off', 25], ['Date Submitted', 15], ['Days Waiting', 10], ['Re-raised', 10], ['Already Added Back', 38], ['Notes', 38], ['Remarks', 30]];
  var A1 = rows.map(function (c, i) { var b = base(c), it = effItems(c); return [i + 1, b.ref, b.st, b.hdi, b.co, b.grp, b.pg, b.pl, b.id, b.nm, b.pos, it.length === 1 ? xd(it[0].d) : it.map(function (x) { return dshort(x.d); }).join('\n'), it.map(function (x) { return x.desc || c.type || ''; }).join('\n'), b.pay, b.cut, b.sub, b.wait, b.rr, hits(c), note(c), '']; });
  var H2 = [['No.', 6], ['Date of Concern', 16], ['Day', 7], ['Description of Concern', 48], ['Concern No.', 13], ['Status', 16], ['HDI Code', 10], ['Group', 13], ['Program', 12], ['Station / Department', 30], ['Employee No.', 14], ['Name', 34], ['Payroll Cut-Off', 25], ['Days Waiting', 10], ['Re-raised', 10], ['Already Added Back', 42], ['Remarks', 30]], A2 = [];
  rows.forEach(function (c) { var b = base(c); effItems(c).forEach(function (x) { A2.push([A2.length + 1, xd(x.d), DAY[D(x.d).getDay()], x.desc || c.type || '', b.ref, b.st, b.hdi, b.grp, b.pg, b.pl, b.id, b.nm, b.pay, b.wait, b.rr, hits(c, x.d), '']); }); });
  function sheet(H, A) {
    var ws = U.aoa_to_sheet([H.map(function (h) { return h[0]; })].concat(A)), mid = { 'No.': 1, 'Concern No.': 1, 'Status': 1, 'HDI Code': 1, 'Group': 1, 'Program': 1, 'Employee No.': 1, 'Date(s) of Concern': 1, 'Date of Concern': 1, 'Day': 1, 'Payroll Cut-Off': 1, 'Raised in Cut-Off': 1, 'Date Submitted': 1, 'Days Waiting': 1, 'Re-raised': 1 };
    for (var R = 0; R <= A.length; R++) for (var C = 0; C < H.length; C++) { var ad = U.encode_cell({ r: R, c: C }), k = H[C][0]; if (!ws[ad]) ws[ad] = { t: 's', v: '' };
      ws[ad].s = R ? { font: { name: 'Calibri', sz: 11, bold: k === 'Name' }, alignment: { horizontal: mid[k] ? 'center' : 'left', vertical: 'center', wrapText: true }, border: BOX, fill: k === 'Remarks' ? { patternType: 'solid', fgColor: { rgb: 'FFFBE6' } } : k === 'Already Added Back' && ws[ad].v ? { patternType: 'solid', fgColor: { rgb: 'FDE3E6' } } : undefined }
        : { font: { name: 'Calibri', sz: 11, bold: true, color: { rgb: 'FFFFFF' } }, fill: { patternType: 'solid', fgColor: { rgb: '0F1F5B' } }, alignment: { horizontal: 'center', vertical: 'center', wrapText: true }, border: BOX }; if (!ws[ad].s.fill) delete ws[ad].s.fill; }
    ws['!cols'] = H.map(function (h) { return { wch: h[1] }; });
    ws['!rows'] = [{ hpt: 30 }].concat(A.map(function (r) { var n = 1; r.forEach(function (v, i) { if (typeof v === 'string') n = Math.max(n, v.split('\n').reduce(function (t, l) { return t + Math.max(1, Math.ceil(l.length / H[i][1])); }, 0)); }); return { hpt: 15 * n + 2 }; }));
    ws['!autofilter'] = { ref: U.encode_range({ s: { r: 0, c: 0 }, e: { r: A.length, c: H.length - 1 } }) }; return ws;
  }
  // summary: per HDI code, per description
  function tally(list, key) { var o = {}; list.forEach(function (x) { var k = key(x) || '—'; o[k] = (o[k] || 0) + 1; }); return o; }
  var nd = A2.length, T = [['K-Pay · Concerns not yet validated'], [scope + ' · downloaded ' + mdy(day(now)) + ' by ' + (S.me.name || userLabel(S.me.email))], [], ['Total', 'Count'], ['Concerns', rows.length], ['Dates', nd], ['Re-raised concerns', rows.filter(isRR).length], ['Concerns with a date already added back', rows.filter(function (c) { return (S.abHits[c.id] || []).length; }).length]], heads = { 3: 1 };
  Object.entries(tally(rows, function (c) { return stLabel(c.status); })).forEach(function (x) { T.push([x[0], x[1]]); });
  function block(t, o, sorter) { T.push([]); heads[T.length] = 1; T.push([t, 'Count']); Object.keys(o).sort(sorter || function (a, b) { return o[b] - o[a] || a.localeCompare(b); }).forEach(function (k) { T.push([k, o[k]]); }); }
  block('Concerns per HDI code', tally(rows, function (c) { var k = hdiOf(c); return k + (hdiName(k) !== k ? ' · ' + hdiName(k) : ''); }), function (a, b) { return hdiRank(a.split(' · ')[0]) - hdiRank(b.split(' · ')[0]) || a.localeCompare(b); });
  block('Concerns per group', tally(rows, grpOf));
  block('Dates per description', tally([].concat.apply([], rows.map(function (c) { return effItems(c).map(function (x) { return String(x.desc || c.type || '').replace(INC_RE, ''); }); })), function (x) { return x; }));
  var ws0 = U.aoa_to_sheet(T); T.forEach(function (r, R) { r.forEach(function (v, C) { var s = ws0[U.encode_cell({ r: R, c: C })]; if (!s) return; s.s = R === 0 ? { font: { name: 'Calibri', sz: 16, bold: true, color: { rgb: '0F1F5B' } } } : R === 1 ? { font: { name: 'Calibri', sz: 11, color: { rgb: '5F6680' } } } : heads[R] ? { font: { name: 'Calibri', sz: 11, bold: true, color: { rgb: 'FFFFFF' } }, fill: { patternType: 'solid', fgColor: { rgb: '0F1F5B' } }, border: BOX, alignment: { horizontal: C ? 'center' : 'left' } } : { font: { name: 'Calibri', sz: 11 }, border: BOX, alignment: { horizontal: C ? 'center' : 'left' } }; }); });
  ws0['!cols'] = [{ wch: 52 }, { wch: 12 }];
  var wb = U.book_new(); U.book_append_sheet(wb, sheet(H1, A1), 'Not yet validated'); U.book_append_sheet(wb, sheet(H2, A2), 'One row per date'); U.book_append_sheet(wb, ws0, 'Summary');
  XLSX.writeFile(wb, 'K-Pay_Not_Yet_Validated_' + day(now) + '.xlsx');
}

/* ================= Start ================= */
(async function boot() {
  if (!window.supabase || !CFG.url || /YOUR-PROJECT/.test(CFG.url)) { S.set = {}; return PAGES.login(); }
  await kpBoot();
  sb = window.supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true, storage: window.sessionStorage, storageKey: KP_KEY } });
  sb.auth.onAuthStateChange(function (ev, ses) { if (ev === 'TOKEN_REFRESHED' && ses && S.me && ses.user && ses.user.id === S.me.id && kpGet(KP_KEY)) kpSet(KP_KEY, JSON.stringify(ses)); });   // also comes from another open tab that renewed the sign-in
  var s = (await sb.auth.getSession()).data.session;
  if (s) await afterLogin(false); else route();
})();
})();
