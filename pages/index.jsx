import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Head from "next/head";

// ─────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────
const PASS = "iracodes2026";
const SECS = ["hero","about","whatido","skills","experience","projects","education","contact"];

const DD = {
  personal:{
    name:"Lionel Irakoze",alias:"Iracodes",
    taglines:["IT Operations Support Analyst","Cybersecurity Specialist","Software QA Engineer","Backend Developer","Cloud Infrastructure Lead"],
    bio:"Results-driven IT professional in Kitchener-Waterloo, ON — bridging operations, cybersecurity, and software engineering with proven, cross-continental experience.",
    bio2:"Pursuing an M.Sc. in Cybersecurity & Threat Intelligence at the University of Guelph, applying graduate-level expertise to real-world security and infrastructure challenges.",
    location:"Kitchener-Waterloo, ON",email:"contact@iracodes.com",
    linkedin:"https://www.linkedin.com/in/lionel-irakoze/",github:"https://github.com/lirakoze",photoUrl:""
  },
  skillBars:[
    {id:"b1",name:"JavaScript & TypeScript",level:90},{id:"b2",name:"AWS & Cloud Infrastructure",level:85},
    {id:"b3",name:"Cybersecurity & Threat Intel",level:82},{id:"b4",name:"Node.js & Backend",level:88},
    {id:"b5",name:"React & Frontend",level:81},{id:"b6",name:"QA & Test Engineering",level:86},
    {id:"b7",name:"Docker & CI/CD",level:80},{id:"b8",name:"Python & Data Analysis",level:72}
  ],
  skillGroups:[
    {id:"sg1",name:"Development",skills:["JavaScript","TypeScript","Node.js","React","Next.js","PHP","C#","HTML5","CSS3"]},
    {id:"sg2",name:"Cloud & DevOps",skills:["AWS","Google Cloud","Docker","Jenkins","Terraform","CI/CD","Git"]},
    {id:"sg3",name:"Cybersecurity",skills:["Threat Intelligence","Network Security","SIEM","Vulnerability Assessment","Active Directory"]},
    {id:"sg4",name:"QA & Tools",skills:["Postman","JIRA","Figma","MySQL","MongoDB","Selenium","VS Code"]}
  ],
  experience:[
    {id:"e1",company:"Jofar Group SA",title:"IT Operations Support Analyst / QA Engineer",period:"Jul 2022 – Present",location:"Remote",type:"Full-time",
     desc:"Leading cross-functional teams across enterprise digital transformation in mining, transportation, and business registration.",
     bullets:["AWS cloud migration → 45% reduction in operational costs","5-region deployment → 99.5% system availability","IT support for 500+ users → 4-hour avg resolution","CI/CD automation → 60% faster deployments"],
     stack:["AWS","Node.js","React","MySQL","Docker","Jenkins"]},
    {id:"e2",company:"Sarami Africa Ltd.",title:"Backend Developer",period:"Jan 2021 – Mar 2022",location:"Nairobi, Kenya",type:"Contract",
     desc:"Designed and implemented microservices enabling small businesses to access loans more efficiently at scale.",
     bullets:["Microservices architecture for SMB loan processing","CI/CD pipeline with GitHub Actions & Docker","Agile/Scrum across multiple sprint cycles"],
     stack:["Node.js","C#","AWS","Jenkins","MySQL","MongoDB"]},
    {id:"e3",company:"App Factory",title:"Software Engineering Intern",period:"May 2022 – Aug 2022",location:"Nairobi, Kenya",type:"Internship",
     desc:"Built RESTful APIs and deployed scalable applications on AWS EC2 for high availability.",
     bullets:["RESTful API development for service communication","AWS EC2 deployment for high availability","Cross-team collaboration with UX and QA"],
     stack:["JavaScript","Node.js","AWS","Git","MySQL"]}
  ],
  education:[
    {id:"d1",degree:"M.Sc. Cybersecurity & Threat Intelligence",school:"University of Guelph",location:"Guelph, ON",period:"2024–2025",note:"Threat intelligence, network security & ML-based detection",icon:"🛡️"},
    {id:"d2",degree:"Advanced Diploma, Software QA & Test Engineering",school:"Conestoga College",location:"Waterloo, ON",period:"2023–2024",note:"Dean's List — GPA 3.5/4.0",icon:"🎯"},
    {id:"d3",degree:"B.Sc. Applied Computer Technology",school:"USIU-Africa",location:"Nairobi, Kenya",period:"2019–2022",note:"Cum Laude — Dean's List, GPA 3.5/4.0",icon:"🎓"}
  ],
  projects:[
    {id:"p1",title:"Enterprise Cloud Migration",desc:"Led AWS infrastructure migration for Jofar Group across 5 regions — achieving 99.5% uptime and 45% cost reduction through infrastructure-as-code.",tags:["AWS","Terraform","Docker","CI/CD"],badge:"Infrastructure",link:"",featured:true},
    {id:"p2",title:"SMB Loan Processing Platform",desc:"Microservices at Sarami Africa enabling efficient SMB loan processing with automated approval workflows.",tags:["Node.js","C#","Jenkins","MySQL"],badge:"Backend",link:"",featured:false},
    {id:"p3",title:"Threat Intelligence Platform",desc:"M.Sc. capstone: ML-based threat aggregation and real-time analysis for proactive cybersecurity detection.",tags:["Python","ML","SIEM","Network"],badge:"Security",link:"",featured:false}
  ]
};

// ─────────────────────────────────────────────────────────────
// STYLES (fonts are loaded via <link> tags in <Head>)
// ─────────────────────────────────────────────────────────────
const CSS = `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#030310;--s1:#06061c;--s2:#0a0a26;--s3:#0d0d2e;
  --gold:#f0a32a;--gl:#ffd166;--gd:#c07a10;
  --teal:#00f5d4;--t2:#7fffd4;
  --purple:#a78bfa;--p2:#c4b5fd;
  --green:#10b981;--red:#ef4444;
  --text:#f0ece3;--tx:#a8a098;--mu:#485060;
  --bd:rgba(240,163,42,.14);--bdw:rgba(255,255,255,.07);
  --grd:linear-gradient(135deg,#f0a32a,#ffd166);
  --fd:'Syne',sans-serif;--fb:'Outfit',sans-serif;--fm:'JetBrains Mono',monospace;
}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--text);font-family:var(--fb);line-height:1.6;overflow-x:hidden}
body.nc,body.nc *{cursor:none !important}
::-webkit-scrollbar{width:2px}::-webkit-scrollbar-track{background:var(--bg)}::-webkit-scrollbar-thumb{background:rgba(240,163,42,.3);border-radius:2px}

@keyframes fuA{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:translateY(0)}}
@keyframes fiA{from{opacity:0}to{opacity:1}}
@keyframes blA{0%,49%{opacity:1}50%,100%{opacity:0}}
@keyframes ftA{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
@keyframes shA{0%{background-position:-300% center}100%{background-position:300% center}}
@keyframes rtA{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes pdA{0%,100%{box-shadow:0 0 0 0 rgba(240,163,42,.4)}60%{box-shadow:0 0 0 10px transparent}}
@keyframes gpA{0%,100%{box-shadow:0 0 0 0 rgba(16,185,129,.4)}60%{box-shadow:0 0 0 8px transparent}}
@keyframes fpA{0%{opacity:0;transform:translateY(0) scale(.4)}15%,85%{opacity:.4}100%{opacity:0;transform:translateY(-90px) scale(1.3)}}
@keyframes lbA{from{width:0}to{width:100%}}
@keyframes cfA{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes slA{from{opacity:0;transform:translateX(-20px)}to{opacity:1;transform:translateX(0)}}
@keyframes orbA{0%,100%{transform:translate(0,0)}33%{transform:translate(36px,-28px)}66%{transform:translate(-22px,34px)}}
@keyframes barA{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0% 0 0)}}
@keyframes scaleIn{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes scanA{0%{top:-60%}100%{top:120%}}
@keyframes glowA{0%,100%{opacity:.4}50%{opacity:.8}}

.rv{opacity:0;transform:translateY(28px);transition:opacity .7s ease,transform .7s ease}.rv.on{opacity:1;transform:translateY(0)}
.rl{opacity:0;transform:translateX(-28px);transition:opacity .7s ease,transform .7s ease}.rl.on{opacity:1;transform:translateX(0)}
.rr{opacity:0;transform:translateX(28px);transition:opacity .7s ease,transform .7s ease}.rr.on{opacity:1;transform:translateX(0)}
.rs{opacity:0;transform:scale(.94);transition:opacity .6s ease,transform .6s ease}.rs.on{opacity:1;transform:scale(1)}
.gt{background:var(--grd);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.gs{background:linear-gradient(90deg,var(--gold),var(--gl),var(--gold));background-size:300% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:shA 5s linear infinite}
.tp{background:linear-gradient(135deg,var(--teal),var(--t2));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.pp{background:linear-gradient(135deg,var(--purple),var(--p2));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.glass{background:rgba(255,255,255,.028);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);border:1px solid var(--bdw);border-radius:18px;transition:all .3s}
.glass:hover{background:rgba(255,255,255,.05);border-color:rgba(240,163,42,.2);box-shadow:0 24px 48px rgba(0,0,0,.3)}

.cdot{position:fixed;width:7px;height:7px;border-radius:50%;background:var(--gold);pointer-events:none;z-index:9999;transform:translate(-50%,-50%);mix-blend-mode:difference}
.cring{position:fixed;width:34px;height:34px;border-radius:50%;border:1.5px solid rgba(240,163,42,.45);pointer-events:none;z-index:9998;transform:translate(-50%,-50%)}

.intro{position:fixed;inset:0;z-index:2000;pointer-events:all}.intro.exit{pointer-events:none}
.it{position:absolute;top:0;left:0;right:0;bottom:50%;background:var(--bg);z-index:2;transition:transform .85s cubic-bezier(.76,0,.24,1)}
.ib{position:absolute;top:50%;left:0;right:0;bottom:0;background:var(--bg);z-index:2;transition:transform .85s cubic-bezier(.76,0,.24,1)}
.intro.exit .it{transform:translateY(-100%)}.intro.exit .ib{transform:translateY(100%)}
.ibody{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;pointer-events:none}
.i-logo{font-family:var(--fd);font-size:108px;font-weight:800;line-height:1;animation:fuA .4s ease forwards}
.i-name{display:flex;gap:3px}.i-ch{font-family:var(--fd);font-size:12px;letter-spacing:.36em;color:var(--gold);font-weight:600;opacity:0}
.i-bar{position:absolute;bottom:48px;width:130px;height:1.5px;background:rgba(240,163,42,.08);border-radius:1px;overflow:hidden}
.i-fill{height:100%;background:var(--grd);animation:lbA 2.7s ease forwards}

.nav{position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:300;height:50px;padding:0 8px;display:flex;align-items:center;gap:2px;background:rgba(6,6,28,.92);backdrop-filter:blur(32px) saturate(2);border:1px solid rgba(255,255,255,.09);border-radius:100px;white-space:nowrap;max-width:calc(100vw - 28px)}
.nl{display:flex;align-items:center;gap:7px;font-family:var(--fd);font-size:17px;font-weight:800;text-decoration:none;padding:6px 14px 6px 10px;border-radius:100px;transition:background .2s}
.nl:hover{background:rgba(240,163,42,.06)}
.navdot{width:6px;height:6px;border-radius:50%;background:var(--green);flex-shrink:0;animation:gpA 2.5s infinite}
.ndiv{width:1px;height:24px;background:rgba(255,255,255,.07);margin:0 2px;flex-shrink:0}
.nls{display:flex;gap:0;list-style:none}
.nls a{display:block;padding:6px 11px;border-radius:100px;font-size:12px;font-weight:500;color:var(--mu);text-decoration:none;transition:all .2s}
.nls a:hover,.nls a.act{color:var(--text);background:rgba(255,255,255,.07)}
.nls a.act{color:var(--gold);background:rgba(240,163,42,.1)}
.ncta{padding:7px 14px;border-radius:100px;font-family:var(--fb);font-size:12px;font-weight:700;transition:all .2s;background:var(--gold);color:#000;border:none;display:flex;align-items:center;gap:5px;margin-left:4px}
.ncta:hover{background:var(--gl);transform:scale(1.04)}
.ham{display:none;flex-direction:column;gap:5px;background:none;border:none;padding:8px;margin-left:4px}
.ham span{width:20px;height:1.5px;background:var(--mu);transition:all .3s;display:block;border-radius:1px}
.ham.o span:nth-child(1){transform:translateY(6.5px) rotate(45deg)}
.ham.o span:nth-child(2){opacity:0}
.ham.o span:nth-child(3){transform:translateY(-6.5px) rotate(-45deg)}
.mob{position:fixed;inset:0;z-index:250;background:var(--bg);flex-direction:column;align-items:center;justify-content:center;gap:6px;display:none;opacity:0;transition:opacity .3s}
.mob.o{display:flex;opacity:1}
.mla{font-family:var(--fd);font-size:clamp(2rem,6vw,3.4rem);font-weight:800;color:rgba(255,255,255,.35);text-decoration:none;padding:8px 32px;transition:color .2s;letter-spacing:-.03em}
.mla:hover{color:var(--text)}

.scp{position:fixed;top:0;left:0;height:2px;background:linear-gradient(90deg,var(--purple),var(--gold),var(--teal));z-index:400;transition:width .12s ease;pointer-events:none;box-shadow:0 0 14px rgba(240,163,42,.5)}
.sdots{position:fixed;right:18px;top:50%;transform:translateY(-50%);z-index:200;display:flex;flex-direction:column;gap:7px}
.sdot{width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.1);border:none;padding:0;transition:all .3s}
.sdot.on{background:var(--gold);width:7px;height:7px;box-shadow:0 0 12px rgba(240,163,42,.7);animation:pdA 2.2s infinite}
.btt{position:fixed;bottom:28px;right:24px;width:40px;height:40px;border-radius:50%;background:var(--gold);border:none;color:#000;z-index:120;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:700;box-shadow:0 6px 20px rgba(240,163,42,.4);transition:all .2s}
.btt:hover{background:var(--gl);transform:translateY(-2px)}

section{padding:96px 6%;position:relative;overflow:hidden}
section::after{content:'';position:absolute;bottom:0;left:6%;right:6%;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.04),transparent);pointer-events:none}
.bg-num{position:absolute;top:44px;right:4%;font-family:var(--fd);font-size:clamp(80px,14vw,180px);font-weight:800;opacity:.025;color:#fff;line-height:1;pointer-events:none;user-select:none;letter-spacing:-.04em}
.eyebrow{display:flex;align-items:center;gap:10px;margin-bottom:14px}
.ey-n{font-family:var(--fm);font-size:12px;color:var(--gold);letter-spacing:.05em}
.ey-sep{width:22px;height:1px;background:rgba(240,163,42,.4)}
.ey-lbl{font-size:10.5px;letter-spacing:.2em;color:var(--mu);text-transform:uppercase;font-weight:600}
.sec-h{font-family:var(--fd);font-size:clamp(2rem,4vw,3rem);font-weight:800;line-height:1.04;margin-bottom:48px;letter-spacing:-.03em}

#hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding-top:100px;padding-bottom:80px}
#hero::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.018) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.018) 1px,transparent 1px);background-size:60px 60px;pointer-events:none;z-index:0}
.h-mesh{position:absolute;inset:0;background:radial-gradient(ellipse at 72% 40%,rgba(240,163,42,.07) 0%,transparent 52%),radial-gradient(ellipse at 15% 65%,rgba(0,245,212,.05) 0%,transparent 48%),radial-gradient(ellipse at 55% 90%,rgba(167,139,250,.04) 0%,transparent 44%);pointer-events:none;animation:orbA 18s ease-in-out infinite}
.h-in{max-width:740px;position:relative;z-index:1}
.h-badges{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:28px;animation:fuA .6s .05s ease both}
.badge{display:inline-flex;align-items:center;gap:7px;padding:6px 14px;border-radius:100px;font-size:12px;font-weight:600;border:1px solid}
.badge-green{background:rgba(16,185,129,.08);border-color:rgba(16,185,129,.22);color:var(--green)}
.badge-gold{background:rgba(240,163,42,.07);border-color:rgba(240,163,42,.18);color:var(--gold)}
.badge-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.h-headline{font-family:var(--fd);font-size:clamp(3rem,8.5vw,7.5rem);font-weight:800;line-height:.9;letter-spacing:-.04em;margin-bottom:24px;animation:fuA .75s .2s ease both}
.h-gold{color:var(--gold)}
.h-namerow{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:20px;animation:fuA .7s .45s ease both}
.h-name{font-size:16px;font-weight:700;color:var(--text)}
.h-sep{color:var(--mu);font-size:14px}
.h-twrap{display:flex;align-items:center;gap:4px}
.h-tw{font-size:15px;color:var(--mu)}
.cur{animation:blA .9s infinite;color:var(--gold)}
.h-bio{font-size:15px;color:var(--tx);line-height:1.85;max-width:580px;margin-bottom:6px;animation:fuA .7s .55s ease both}
.h-ctas{display:flex;gap:11px;flex-wrap:wrap;margin-top:32px;animation:fuA .7s .75s ease both}
.btn-p{padding:13px 26px;background:var(--gold);color:#000;border:none;border-radius:100px;font-family:var(--fb);font-size:13px;font-weight:700;text-decoration:none;display:inline-flex;align-items:center;gap:7px;letter-spacing:.01em;transition:background .2s,box-shadow .2s}
.btn-p:hover{background:var(--gl);box-shadow:0 10px 30px rgba(240,163,42,.35)}
.btn-s{padding:12px 26px;background:rgba(255,255,255,.04);border:1px solid var(--bdw);border-radius:100px;font-family:var(--fb);font-size:13px;font-weight:500;color:var(--text);text-decoration:none;display:inline-flex;align-items:center;gap:7px;transition:all .2s}
.btn-s:hover{border-color:rgba(240,163,42,.3);color:var(--gold);background:rgba(240,163,42,.06)}
.h-scroll{position:absolute;bottom:28px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;opacity:.45;animation:fiA 3s 1s ease both;z-index:1}
.h-sl{font-size:10px;color:var(--mu);letter-spacing:.2em;text-transform:uppercase}
.h-sln{width:1px;height:30px;background:linear-gradient(var(--gold),transparent);animation:ftA 2s ease-in-out infinite}
.h-av{position:absolute;right:5%;top:50%;transform:translateY(-50%);z-index:2}
.h-avr{width:clamp(170px,18vw,285px);height:clamp(170px,18vw,285px);border-radius:50%;border:2px solid rgba(240,163,42,.4);box-shadow:0 0 0 12px rgba(240,163,42,.03),0 0 0 24px rgba(240,163,42,.015),0 0 80px rgba(240,163,42,.1);animation:ftA 8s ease-in-out infinite;background:var(--s2);display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative;flex-shrink:0}
.h-d1{position:absolute;inset:-24px;border-radius:50%;border:1px dashed rgba(240,163,42,.12);animation:rtA 25s linear infinite;pointer-events:none}
.h-d2{position:absolute;inset:-46px;border-radius:50%;border:1px dashed rgba(167,139,250,.07);animation:rtA 38s linear infinite reverse;pointer-events:none}
.h-init{font-family:var(--fd);font-size:64px;font-weight:800}

.stats{display:flex;border-top:1px solid rgba(255,255,255,.04);border-bottom:1px solid rgba(255,255,255,.04)}
.si{flex:1;padding:28px 26px;border-right:1px solid rgba(255,255,255,.04);transition:background .25s;position:relative;overflow:hidden}
.si:last-child{border-right:none}
.si::before{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:var(--grd);transform:scaleX(0);transform-origin:left;transition:transform .5s ease}
.si:hover{background:rgba(255,255,255,.02)}.si:hover::before{transform:scaleX(1)}
.si-n{font-family:var(--fd);font-size:2.2rem;font-weight:800;line-height:1;margin-bottom:6px}
.si-l{font-size:11px;color:var(--mu);text-transform:uppercase;letter-spacing:.06em}

#about{background:var(--s1)}
.ab-stmt{font-family:var(--fd);font-size:clamp(1.8rem,4.5vw,3.5rem);font-weight:800;line-height:1.08;letter-spacing:-.03em;margin-bottom:56px;max-width:1000px}
.ab-grid{display:grid;grid-template-columns:5fr 4fr;gap:56px;align-items:start}
.ab-bio{font-size:15px;color:var(--tx);line-height:1.9;margin-bottom:22px}
.ab-facts{margin-top:24px;display:flex;flex-direction:column;gap:8px}
.ab-fact{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--tx)}
.ab-fd{width:5px;height:5px;border-radius:50%;background:var(--gold);flex-shrink:0}
.ab-card{display:flex;gap:14px;padding:18px;border-radius:14px;border:1px solid rgba(255,255,255,.05);margin-bottom:10px;transition:all .25s;position:relative;overflow:hidden;background:rgba(255,255,255,.02)}
.ab-card::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:var(--grd);transform:scaleY(0);transform-origin:top;transition:transform .3s}
.ab-card:hover{border-color:rgba(240,163,42,.22);transform:translateX(4px)}.ab-card:hover::before{transform:scaleY(1)}
.ab-ic{font-size:22px;flex-shrink:0;margin-top:2px}.ab-ti{font-size:14px;font-weight:700;margin-bottom:3px;letter-spacing:-.01em}.ab-de{font-size:13px;color:var(--mu);line-height:1.6}

#whatido{background:var(--bg)}
.wid-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(296px,1fr));gap:18px}
.wid-card{padding:30px;border-radius:18px;border:1px solid var(--bdw);background:rgba(255,255,255,.025);transition:all .35s;position:relative;overflow:hidden}
.wid-card::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 120%,rgba(240,163,42,.05),transparent 60%);opacity:0;transition:opacity .35s}
.wid-card:hover{transform:translateY(-7px);border-color:rgba(240,163,42,.25);box-shadow:0 28px 56px rgba(0,0,0,.4)}.wid-card:hover::after{opacity:1}
.wid-card.tc-bdr:hover{border-color:rgba(0,245,212,.22)}.wid-card.pp-bdr:hover{border-color:rgba(167,139,250,.22)}
.wid-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:22px}
.wid-ic-box{width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:26px;flex-shrink:0}
.wid-bnum{font-family:var(--fd);font-size:4rem;font-weight:800;opacity:.06;line-height:1;color:#fff}
.wid-ti{font-family:var(--fd);font-size:1.1rem;font-weight:700;margin-bottom:12px;line-height:1.2;letter-spacing:-.02em}
.wid-de{font-size:13px;color:var(--mu);line-height:1.75;margin-bottom:22px}
.wid-pill{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--tx);margin-bottom:6px}
.wid-dot{width:4px;height:4px;border-radius:50%;flex-shrink:0}

#skills{background:var(--s1)}
.sk-g{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:start}
.sk-bars{display:flex;flex-direction:column;gap:20px;margin-bottom:48px}
.sb-hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:9px}
.sb-name{font-size:13px;font-weight:500;color:var(--tx)}.sb-val{font-family:var(--fm);font-size:12px;color:var(--gold);font-weight:500}
.sb-bg{height:3px;background:rgba(255,255,255,.06);border-radius:2px;overflow:visible;position:relative}
.sb-fg{height:100%;border-radius:2px;background:linear-gradient(90deg,var(--gold),var(--gl));width:0;transition:width 1.5s cubic-bezier(.4,0,.2,1);position:relative}
.sb-fg::after{content:'';position:absolute;right:-4px;top:50%;transform:translateY(-50%);width:8px;height:8px;border-radius:50%;background:var(--gl);box-shadow:0 0 10px var(--gold)}
.sk-tags-wrap{display:flex;flex-direction:column;gap:22px}
.sk-cat{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;margin-bottom:10px}
.sk-cat.gc{color:var(--gold)}.sk-cat.tc{color:var(--teal)}.sk-cat.pc{color:var(--purple)}.sk-cat.wc{color:rgba(255,255,255,.3)}
.sk-chips{display:flex;flex-wrap:wrap;gap:7px}
.chip{padding:5px 13px;border-radius:8px;font-size:12px;font-weight:500;color:var(--tx);border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.03);transition:all .2s}
.chip:hover{border-color:var(--gold);color:var(--gold);background:rgba(240,163,42,.06);transform:translateY(-1px)}
.radar-box{background:rgba(255,255,255,.025);border:1px solid var(--bdw);border-radius:18px;padding:24px;display:flex;flex-direction:column;align-items:center;gap:14px}
.radar-h{font-family:var(--fd);font-size:1rem;font-weight:700;align-self:flex-start;letter-spacing:-.02em}

#experience{background:var(--bg)}
.xtl{display:flex;flex-direction:column;position:relative}
.xtl::before{content:'';position:absolute;left:4px;top:0;width:1px;height:0;background:linear-gradient(to bottom,var(--gold),rgba(240,163,42,.04));transition:height 2.5s ease}
.xtl.on::before{height:100%}
.xi{position:relative;padding-left:40px;padding-bottom:52px}
.xi:last-child{padding-bottom:0}
.xdot{position:absolute;left:-4px;top:12px;width:16px;height:16px;border-radius:50%;background:var(--gold);border:3px solid var(--bg);box-shadow:0 0 20px rgba(240,163,42,.6);animation:pdA 2.8s infinite}
.xhead{display:flex;align-items:center;gap:14px;margin-bottom:10px}
.xlogo{width:44px;height:44px;border-radius:12px;background:rgba(240,163,42,.1);border:1px solid rgba(240,163,42,.2);display:flex;align-items:center;justify-content:center;font-family:var(--fd);font-size:16px;font-weight:800;flex-shrink:0}
.xmeta{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:4px}
.xperiod{font-family:var(--fm);font-size:12px;color:var(--mu)}
.bdg{font-size:11px;padding:2px 9px;border-radius:100px;font-weight:600}
.bdg-g{background:rgba(240,163,42,.1);color:var(--gold);border:1px solid rgba(240,163,42,.2)}
.bdg-t{background:rgba(0,245,212,.08);color:var(--teal);border:1px solid rgba(0,245,212,.2)}
.xco{font-family:var(--fd);font-size:1.2rem;font-weight:800;letter-spacing:-.02em}
.xrl{font-size:14px;color:var(--gold);font-weight:500;margin-bottom:12px}
.xdesc{font-size:14px;color:var(--mu);line-height:1.75;margin-bottom:14px}
.xbls{list-style:none;display:flex;flex-direction:column;gap:6px;margin-bottom:16px}
.xbl{font-size:13px;color:var(--tx);padding-left:20px;position:relative;line-height:1.6}
.xbl::before{content:'→';position:absolute;left:0;color:var(--gold);font-size:11px;top:2px}
.xstk{display:flex;flex-wrap:wrap;gap:5px}
.stk{font-size:11px;padding:3px 9px;border-radius:6px;background:rgba(255,255,255,.04);color:var(--mu);border:1px solid rgba(255,255,255,.06)}

#projects{background:var(--s1)}
.fbtns{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:32px}
.fbtn{padding:7px 16px;border-radius:100px;font-family:var(--fb);font-size:12px;font-weight:500;border:1px solid rgba(255,255,255,.08);background:transparent;color:var(--mu);transition:all .2s}
.fbtn:hover{color:var(--text)}.fbtn.on{border-color:var(--gold);background:rgba(240,163,42,.1);color:var(--gold);font-weight:700}
.pf{display:grid;grid-template-columns:1fr 1fr;margin-bottom:24px;border:1px solid var(--bdw);border-radius:20px;overflow:hidden;transition:border-color .3s}
.pf:hover{border-color:rgba(240,163,42,.25)}
.pf-vis{background:linear-gradient(135deg,var(--s2) 0%,var(--s3) 100%);padding:52px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;min-height:270px}
.pf-vis::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(240,163,42,.06),transparent 65%)}
.pf-scan{position:absolute;left:0;right:0;height:80px;background:linear-gradient(to bottom,transparent,rgba(240,163,42,.03),transparent);animation:scanA 5s linear infinite}
.pf-gfx{font-family:var(--fd);font-size:clamp(60px,9vw,120px);font-weight:800;opacity:.07;color:var(--gold);position:absolute;user-select:none}
.pf-inf{padding:44px;display:flex;flex-direction:column;justify-content:center;background:rgba(255,255,255,.015)}
.pf-badge{display:inline-block;padding:4px 12px;border-radius:100px;font-size:11px;font-weight:700;margin-bottom:18px}
.pf-ti{font-family:var(--fd);font-size:clamp(1.3rem,2.5vw,1.8rem);font-weight:800;margin-bottom:12px;line-height:1.1;letter-spacing:-.03em}
.pf-de{font-size:14px;color:var(--mu);line-height:1.8;margin-bottom:22px}
.pf-tags{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:24px}
.ptag{font-size:12px;padding:4px 11px;border-radius:8px;background:rgba(255,255,255,.05);color:var(--tx);border:1px solid rgba(255,255,255,.07)}
.pgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:16px}
.pc{border-radius:18px;padding:26px;border:1px solid var(--bdw);background:rgba(255,255,255,.025);transition:all .35s;position:relative;overflow:hidden;transform-style:preserve-3d}
.pc::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--grd);transform:scaleX(0);transform-origin:left;transition:transform .4s}
.pc:hover{border-color:rgba(240,163,42,.28);transform:translateY(-5px);box-shadow:0 24px 50px rgba(0,0,0,.4)}.pc:hover::before{transform:scaleX(1)}
.pc-bdg{display:inline-block;padding:3px 10px;border-radius:100px;font-size:11px;font-weight:700;margin-bottom:14px}
.pc-ti{font-family:var(--fd);font-size:1.05rem;font-weight:700;margin-bottom:8px;letter-spacing:-.02em}
.pc-de{font-size:13px;color:var(--mu);line-height:1.65;margin-bottom:14px}
.pc-tags{display:flex;flex-wrap:wrap;gap:5px}

#education{background:var(--bg)}
.edgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(275px,1fr));gap:18px}
.edc{padding:28px;border-radius:18px;border:1px solid var(--bdw);background:rgba(255,255,255,.025);transition:all .3s;position:relative;overflow:hidden}
.edc::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--grd);transform:scaleX(0);transform-origin:left;transition:transform .45s}
.edc:hover{border-color:rgba(240,163,42,.28);transform:translateY(-5px);box-shadow:0 20px 44px rgba(0,0,0,.4)}.edc:hover::before{transform:scaleX(1)}
.edc-ic{font-size:34px;margin-bottom:18px}
.edc-deg{font-family:var(--fd);font-size:1rem;font-weight:700;margin-bottom:8px;line-height:1.3;letter-spacing:-.02em}
.edc-sch{font-size:14px;color:var(--gold);font-weight:500;margin-bottom:4px}
.edc-loc{font-size:12px;color:var(--mu);margin-bottom:14px}
.edc-note{padding:9px 13px;background:rgba(240,163,42,.05);border-left:2px solid var(--gold);font-size:12px;color:var(--tx);border-radius:0 6px 6px 0}

#contact{background:var(--s1)}
#contact::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 100%,rgba(0,245,212,.04),transparent 55%),radial-gradient(ellipse at 50% -10%,rgba(240,163,42,.04),transparent 52%);pointer-events:none}
.ct-g{display:grid;grid-template-columns:5fr 6fr;gap:56px;align-items:start;position:relative;z-index:1}
.ct-hl{font-family:var(--fd);font-size:clamp(2rem,5vw,3.6rem);font-weight:800;line-height:1.04;letter-spacing:-.04em;margin-bottom:18px}
.ct-sub{font-size:15px;color:var(--tx);line-height:1.87;margin-bottom:32px}
.ct-avail{display:inline-flex;align-items:center;gap:7px;padding:7px 14px;border-radius:100px;background:rgba(16,185,129,.07);border:1px solid rgba(16,185,129,.18);font-size:12px;color:var(--green);font-weight:600;margin-bottom:28px}
.ct-links{display:flex;flex-direction:column;gap:11px}
.ct-link{display:flex;align-items:center;gap:14px;padding:16px 20px;border-radius:14px;border:1px solid var(--bdw);background:rgba(255,255,255,.02);text-decoration:none;color:var(--text);transition:all .25s;position:relative;overflow:hidden}
.ct-link::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:var(--grd);transform:scaleY(0);transform-origin:top;transition:transform .3s}
.ct-link:hover{border-color:rgba(240,163,42,.28);transform:translateX(5px)}.ct-link:hover::before{transform:scaleY(1)}
.ct-lbl{font-size:11px;color:var(--mu);margin-bottom:1px;text-transform:uppercase;letter-spacing:.06em}.ct-val{font-size:14px;font-weight:500}
.ct-form{background:rgba(255,255,255,.025);border:1px solid var(--bdw);border-radius:20px;padding:36px}
.ct-ftitle{font-family:var(--fd);font-size:1.1rem;font-weight:700;margin-bottom:24px;letter-spacing:-.02em}

footer{background:var(--bg);border-top:1px solid rgba(255,255,255,.04)}
.ft-top{display:grid;grid-template-columns:2fr 1fr 1fr;gap:48px;padding:56px 6%}
.ft-brand{font-family:var(--fd);font-size:28px;font-weight:800;text-decoration:none;display:block;margin-bottom:16px;letter-spacing:-.04em}
.ft-desc{font-size:13px;color:var(--mu);line-height:1.85;max-width:260px;margin-bottom:20px}
.ft-pill{display:inline-flex;align-items:center;gap:7px;padding:5px 12px;border-radius:100px;background:rgba(16,185,129,.07);border:1px solid rgba(16,185,129,.16);font-size:11px;color:var(--green);font-weight:600}
.ft-hd{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--mu);margin-bottom:16px}
.ft-link{display:block;font-size:13px;color:rgba(255,255,255,.35);text-decoration:none;margin-bottom:9px;transition:color .2s}.ft-link:hover{color:var(--text)}
.ft-bot{padding:18px 6%;border-top:1px solid rgba(255,255,255,.04);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}
.ft-copy{font-size:12px;color:var(--mu)}.ft-bi{font-family:var(--fd);font-size:13px;font-weight:600;color:rgba(255,255,255,.15)}

.adm{position:fixed;inset:0;z-index:600;background:var(--bg);display:flex;flex-direction:column;animation:fiA .25s ease}
.adm-hd{display:flex;align-items:center;justify-content:space-between;padding:0 28px;height:64px;background:var(--s1);border-bottom:1px solid rgba(255,255,255,.05);flex-shrink:0}
.adm-hd h1{font-family:var(--fd);font-size:1.1rem;font-weight:700}
.adm-bd{display:flex;flex:1;overflow:hidden}
.adm-sd{width:190px;background:var(--s1);border-right:1px solid rgba(255,255,255,.05);padding:18px 10px;display:flex;flex-direction:column;gap:4px;flex-shrink:0;overflow-y:auto}
.anb{padding:9px 13px;border-radius:10px;text-align:left;background:none;border:none;color:var(--mu);font-family:var(--fb);font-size:13px;width:100%;transition:all .15s;cursor:pointer}
.anb:hover{background:rgba(255,255,255,.04);color:var(--text)}.anb.on{background:rgba(240,163,42,.1);color:var(--gold)}
.adm-cn{flex:1;overflow-y:auto;padding:28px}
.adm-s{display:flex;flex-direction:column;gap:17px}
.adm-s h2{font-family:var(--fd);font-size:1.2rem;font-weight:700;padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,.05)}
.af{display:flex;flex-direction:column;gap:5px}
.al{font-size:11px;color:var(--mu);font-weight:600;text-transform:uppercase;letter-spacing:.06em}
.ai,.ata{background:var(--s2);border:1px solid rgba(255,255,255,.08);color:var(--text);border-radius:9px;padding:9px 12px;font-family:var(--fb);font-size:13px;transition:border-color .2s;width:100%}
.ai:focus,.ata:focus{outline:none;border-color:var(--gold)}.ata{resize:vertical;min-height:72px}
.ai option{background:var(--s2);color:var(--text)}
.ar{display:grid;grid-template-columns:1fr 1fr;gap:13px}
.ab{padding:8px 16px;border-radius:9px;font-family:var(--fb);font-size:13px;font-weight:600;border:none;transition:all .2s;cursor:pointer}
.ab-g{background:var(--gold);color:#000}.ab-g:hover{background:var(--gl)}
.ab-o{background:transparent;color:var(--mu);border:1px solid rgba(255,255,255,.08)}.ab-o:hover{color:var(--text)}
.ab-d{background:rgba(239,68,68,.1);color:var(--red);border:1px solid rgba(239,68,68,.15)}.ab-d:hover{background:rgba(239,68,68,.2)}
.ab-s{padding:5px 11px;font-size:12px}
.ac{background:var(--s2);border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:17px;display:flex;flex-direction:column;gap:10px}
.ach{display:flex;justify-content:space-between;align-items:flex-start}.aact{display:flex;gap:7px;flex-shrink:0;margin-left:10px}
.lg-ov{position:fixed;inset:0;z-index:999;background:var(--bg);display:flex;align-items:center;justify-content:center;animation:fiA .3s ease}
.lg-c{background:var(--s1);border:1px solid rgba(255,255,255,.07);border-radius:20px;padding:44px;width:100%;max-width:360px;display:flex;flex-direction:column;gap:22px}
.lg-t{font-family:var(--fd);font-size:1.5rem;font-weight:700;letter-spacing:-.03em}
.toast{position:fixed;bottom:28px;right:28px;padding:12px 20px;border-radius:100px;font-size:13px;font-weight:600;z-index:9999;animation:slA .3s ease;border:1px solid;pointer-events:none}
.toast-ok{background:rgba(16,185,129,.12);color:var(--green);border-color:rgba(16,185,129,.22)}
.toast-err{background:rgba(239,68,68,.1);color:var(--red);border-color:rgba(239,68,68,.18)}

@media(max-width:960px){.pf{grid-template-columns:1fr}.pf-vis{min-height:160px;padding:36px}.pf-inf{padding:32px}}
@media(max-width:768px){.nls,.ndiv{display:none}.ham{display:flex}.h-av{display:none}.ct-g{grid-template-columns:1fr}.ab-grid{grid-template-columns:1fr}.sk-g{grid-template-columns:1fr}.sdots{display:none}.stats{flex-wrap:wrap}.si{flex:1 1 44%;border-bottom:1px solid rgba(255,255,255,.04)}.ft-top{grid-template-columns:1fr;gap:24px}}
@media(max-width:480px){.ar{grid-template-columns:1fr}.adm-sd{width:44px}.anb span{display:none}.h-ctas{gap:8px}}
`;

// ─────────────────────────────────────────────────────────────
// HOOKS
// ─────────────────────────────────────────────────────────────
function useTW(texts){
  const [i,sI]=useState(0),[t,sT]=useState(""),[d,sD]=useState(false);
  useEffect(()=>{
    const cur=texts[i];
    const tm=setTimeout(()=>{
      if(!d){if(t===cur)setTimeout(()=>sD(true),2600);else sT(cur.slice(0,t.length+1));}
      else{if(t===""){sD(false);sI(j=>(j+1)%texts.length);}else sT(t.slice(0,-1));}
    },d?38:82);
    return()=>clearTimeout(tm);
  },[t,d,i,texts]);
  return t;
}
function useRev(thr=0.08){
  const r=useRef(null),[v,sV]=useState(false);
  useEffect(()=>{
    const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting)sV(true);},{threshold:thr});
    if(r.current)obs.observe(r.current);
    return()=>obs.disconnect();
  },[thr]);
  return [r,v];
}

// ─────────────────────────────────────────────────────────────
// SMALL COMPONENTS
// ─────────────────────────────────────────────────────────────
function ScrambleText({text,active}){
  const [out,sOut]=useState(text);const done=useRef(false);
  const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#&*";
  useEffect(()=>{
    if(!active||done.current)return;done.current=true;
    let iter=0;const total=text.length*4;
    const id=setInterval(()=>{
      sOut(text.split("").map((c,i)=>{
        if(c===" ")return" ";
        if(i<iter/4)return c;
        return chars[Math.floor(Math.random()*chars.length)];
      }).join(""));
      if(++iter>total){clearInterval(id);sOut(text);}
    },24);
    return()=>clearInterval(id);
  },[active,text]);
  return <span style={{fontFamily:"var(--fd)"}}>{out}</span>;
}

function AnimCounter({target,suffix="",visible}){
  const [val,sVal]=useState(0);const done=useRef(false);
  useEffect(()=>{
    if(!visible||done.current)return;done.current=true;
    const end=parseFloat(String(target).replace(/[^0-9.]/g,""))||0;
    const start=performance.now();const dur=1900;
    const tick=now=>{
      const p=Math.min((now-start)/dur,1);const ease=1-Math.pow(1-p,3);
      const cur=end*ease;sVal(Number.isInteger(end)?Math.round(cur):Math.round(cur*10)/10);
      if(p<1)requestAnimationFrame(tick);else sVal(end);
    };
    requestAnimationFrame(tick);
  },[visible,target]);
  return <>{val}{suffix}</>;
}

function Cursor(){
  const dr=useRef(null),rr=useRef(null);
  const pos=useRef({x:-200,y:-200}),rp=useRef({x:-200,y:-200});
  useEffect(()=>{
    const mv=e=>{pos.current={x:e.clientX,y:e.clientY};if(dr.current){dr.current.style.left=e.clientX+"px";dr.current.style.top=e.clientY+"px";}};
    window.addEventListener("mousemove",mv);
    let raf;const loop=()=>{
      rp.current={x:rp.current.x+(pos.current.x-rp.current.x)*.11,y:rp.current.y+(pos.current.y-rp.current.y)*.11};
      if(rr.current){rr.current.style.left=rp.current.x+"px";rr.current.style.top=rp.current.y+"px";}
      raf=requestAnimationFrame(loop);
    };raf=requestAnimationFrame(loop);
    return()=>{window.removeEventListener("mousemove",mv);cancelAnimationFrame(raf);};
  },[]);
  return <><div ref={dr} className="cdot"/><div ref={rr} className="cring"/></>;
}

function Intro({onDone}){
  const [ph,sPh]=useState(0);
  useEffect(()=>{
    const ts=[setTimeout(()=>sPh(1),280),setTimeout(()=>sPh(2),820),setTimeout(()=>sPh(3),2000),setTimeout(()=>sPh(4),2550),setTimeout(onDone,3400)];
    return()=>ts.forEach(clearTimeout);
  },[]);
  return(
    <div className={`intro${ph>=4?" exit":""}`}>
      <div className="it"/><div className="ib"/>
      <div className="ibody">
        {ph>=1&&<div className="i-logo gt" style={{animation:"fuA .4s ease forwards"}}>IC</div>}
        {ph>=2&&<div className="i-name">{"IRACODES".split("").map((c,i)=>(<span key={i} className="i-ch" style={{animation:`cfA .25s ${i*.065}s ease forwards`}}>{c}</span>))}</div>}
        {ph>=3&&<div style={{width:"80px",height:"1px",background:"linear-gradient(90deg,transparent,rgba(240,163,42,.6),transparent)",animation:"barA .5s ease forwards"}}/>}
        <div className="i-bar"><div className="i-fill"/></div>
      </div>
    </div>
  );
}

function Particles(){
  const pts=useMemo(()=>Array.from({length:22},(_,i)=>({id:i,x:Math.random()*100,y:Math.random()*100,s:Math.random()*2+.8,o:.08+Math.random()*.18,dl:Math.random()*8,dr:Math.random()*10+10})),[]);
  return(
    <div style={{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none",zIndex:0}}>
      {pts.map(p=><div key={p.id} style={{position:"absolute",left:`${p.x}%`,top:`${p.y}%`,width:`${p.s}px`,height:`${p.s}px`,borderRadius:"50%",background:`rgba(240,163,42,${p.o})`,animation:`fpA ${p.dr}s ${p.dl}s ease-in-out infinite`}}/>)}
    </div>
  );
}

function MagneticBtn({children,className,href,ext,onClick,style:xs={}}){
  const ref=useRef(null);const [xy,sXY]=useState({x:0,y:0});
  const mv=useCallback(e=>{if(!ref.current)return;const r=ref.current.getBoundingClientRect();sXY({x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.3});},[]);
  const ml=useCallback(()=>sXY({x:0,y:0}),[]);
  const s={...xs,transform:`translate(${xy.x}px,${xy.y}px)`,transition:"transform .38s cubic-bezier(.33,1,.68,1)"};
  if(href)return <a ref={ref} href={href} className={className} style={s} target={ext?"_blank":undefined} rel={ext?"noopener noreferrer":undefined} onMouseMove={mv} onMouseLeave={ml}>{children}</a>;
  return <button ref={ref} className={className} style={s} onClick={onClick} onMouseMove={mv} onMouseLeave={ml}>{children}</button>;
}

function TiltCard({children,className="",style={}}){
  const ref=useRef(null);
  const mv=useCallback(e=>{if(!ref.current)return;const r=ref.current.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;ref.current.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*6}deg) scale(1.02)`;ref.current.style.transition="transform .12s ease";},[]);
  const ml=useCallback(()=>{if(ref.current){ref.current.style.transform="";ref.current.style.transition="transform .55s ease";}},[]);
  return <div ref={ref} className={className} style={{...style,transformStyle:"preserve-3d"}} onMouseMove={mv} onMouseLeave={ml}>{children}</div>;
}

function SkillBar({name,level,delay=0,visible}){
  return(
    <div>
      <div className="sb-hd"><span className="sb-name">{name}</span><span className="sb-val">{level}%</span></div>
      <div className="sb-bg"><div className="sb-fg" style={{width:visible?`${level}%`:"0%",transitionDelay:`${delay}s`}}/></div>
    </div>
  );
}

function RadarChart({visible}){
  const skills=[{n:"JS/TS",v:90},{n:"Cloud",v:85},{n:"CyberSec",v:82},{n:"Backend",v:88},{n:"QA",v:86},{n:"Frontend",v:81},{n:"DevOps",v:80},{n:"Python",v:72}];
  const [sc,setSc]=useState(0);
  useEffect(()=>{if(!visible)return;const s=performance.now();const dur=1600;const t=n=>{const p=Math.min((n-s)/dur,1);const e=1-Math.pow(1-p,3);setSc(e);if(p<1)requestAnimationFrame(t);else setSc(1);};requestAnimationFrame(t);},[visible]);
  const N=skills.length,cx=150,cy=150,r=108;
  const angles=skills.map((_,i)=>(i/N)*2*Math.PI-Math.PI/2);
  const axis=angles.map(a=>({x:cx+r*Math.cos(a),y:cy+r*Math.sin(a)}));
  const data=skills.map((s,i)=>({x:cx+(r*s.v/100*sc)*Math.cos(angles[i]),y:cy+(r*s.v/100*sc)*Math.sin(angles[i])}));
  return(
    <svg width="300" height="300" viewBox="0 0 300 300">
      {[25,50,75,100].map(pct=>{const gr=r*pct/100;return <polygon key={pct} points={angles.map(a=>`${cx+gr*Math.cos(a)},${cy+gr*Math.sin(a)}`).join(" ")} fill="none" stroke="rgba(255,255,255,.05)" strokeWidth="1"/>;})}
      {axis.map((p,i)=><line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="rgba(255,255,255,.04)" strokeWidth="1"/>)}
      <polygon points={data.map(p=>`${p.x},${p.y}`).join(" ")} fill="rgba(240,163,42,.1)" stroke="var(--gold)" strokeWidth="1.5" strokeLinejoin="round"/>
      {data.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r="3.5" fill="var(--gold)" opacity={sc}/>)}
      {axis.map((p,i)=>{const off=20,tx=cx+(r+off)*Math.cos(angles[i]),ty=cy+(r+off)*Math.sin(angles[i]);return <text key={i} x={tx} y={ty} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,.4)" fontSize="10" fontFamily="var(--fb)">{skills[i].n}</text>;})}
    </svg>
  );
}

function Toast({msg,type,onDone}){useEffect(()=>{const t=setTimeout(onDone,2800);return()=>clearTimeout(t);},[]);return <div className={`toast toast-${type}`}>{msg}</div>;}

// ─────────────────────────────────────────────────────────────
// ICONS
// ─────────────────────────────────────────────────────────────
const Li=()=><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;
const Gh=()=><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>;
const Ml=()=><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>;
const Pin=()=><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;

// ─────────────────────────────────────────────────────────────
// NAV
// ─────────────────────────────────────────────────────────────
function NavBar({active,onAdmin,menu,setMenu}){
  return(
    <>
      <nav className="nav">
        <a href="#hero" className="nl" style={{textDecoration:"none"}}>
          <span className="navdot"/>
          <span className="gt">IC</span>
        </a>
        <div className="ndiv"/>
        <ul className="nls">
          {SECS.filter(s=>s!=="hero").map(s=>(
            <li key={s}><a href={`#${s}`} className={active===s?"act":""}>{s==="whatido"?"What I Do":s.charAt(0).toUpperCase()+s.slice(1)}</a></li>
          ))}
        </ul>
        <div style={{display:"flex",alignItems:"center",marginLeft:"4px"}}>
          <MagneticBtn className="ncta" onClick={onAdmin}>Admin</MagneticBtn>
          <button className={`ham${menu?" o":""}`} onClick={()=>setMenu(m=>!m)}><span/><span/><span/></button>
        </div>
      </nav>
      <div className={`mob${menu?" o":""}`}>
        {SECS.map(s=><a key={s} href={`#${s}`} className="mla" onClick={()=>setMenu(false)}>{s==="whatido"?"What I Do":s.charAt(0).toUpperCase()+s.slice(1)}</a>)}
      </div>
    </>
  );
}

function ScrollProgress(){
  const [p,sP]=useState(0);
  useEffect(()=>{const u=()=>{const t=document.body.scrollHeight-window.innerHeight;sP(t>0?(window.scrollY/t)*100:0);};window.addEventListener("scroll",u,{passive:true});return()=>window.removeEventListener("scroll",u);},[]);
  return <div className="scp" style={{width:`${p}%`}}/>;
}
function SectionDots({active}){
  return <div className="sdots">{SECS.map(s=><button key={s} className={`sdot${active===s?" on":""}`} title={s==="whatido"?"What I Do":s} onClick={()=>document.getElementById(s)?.scrollIntoView({behavior:"smooth"})}/>)}</div>;
}
function BackToTop(){
  const [show,sS]=useState(false);
  useEffect(()=>{const c=()=>sS(window.scrollY>500);window.addEventListener("scroll",c,{passive:true});return()=>window.removeEventListener("scroll",c);},[]);
  if(!show)return null;
  return <button className="btt" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>↑</button>;
}

// ─────────────────────────────────────────────────────────────
// SECTIONS
// ─────────────────────────────────────────────────────────────
function HeroSection({p}){
  const tw=useTW(p.taglines);
  const init=p.name.split(" ").map(w=>w[0]).join("");
  return(
    <section id="hero">
      <Particles/>
      <div className="h-mesh"/>
      <div style={{position:"absolute",right:"3%",top:"96px",opacity:.035,fontSize:"11px",color:"var(--teal)",fontFamily:"var(--fm)",lineHeight:2,pointerEvents:"none",zIndex:0,whiteSpace:"pre"}}>{"const posture = 'proactive';\nconst uptime = 99.5;\naws.migrate({ regions: 5 });"}</div>
      <div className="h-in">
        <div className="h-badges">
          <span className="badge badge-green"><span className="badge-dot" style={{background:"var(--green)",boxShadow:"0 0 6px var(--green)",animation:"gpA 2.5s infinite"}}/>Available for new roles</span>
          <span className="badge badge-gold"><Pin/>{p.location}</span>
        </div>
        <h1 className="h-headline">
          IT PROFESSIONAL<br/>
          <span className="h-gold">&amp; CYBERSECURITY</span><br/>
          SPECIALIST.
        </h1>
        <div className="h-namerow">
          <span className="h-name">{p.name}</span>
          <span className="h-sep">·</span>
          <div className="h-twrap"><span className="h-tw">{tw}</span><span className="cur">|</span></div>
        </div>
        <p className="h-bio">{p.bio}</p>
        <p className="h-bio" style={{marginTop:"-4px"}}>{p.bio2}</p>
        <div className="h-ctas">
          <MagneticBtn href={p.linkedin} className="btn-p" ext><Li/>LinkedIn</MagneticBtn>
          <MagneticBtn href={p.github} className="btn-s" ext><Gh/>GitHub</MagneticBtn>
          <MagneticBtn href={`mailto:${p.email}`} className="btn-s"><Ml/>Contact</MagneticBtn>
        </div>
      </div>
      <div className="h-av">
        <div className="h-avr">
          <div className="h-d1"/><div className="h-d2"/>
          {p.photoUrl?<img src={p.photoUrl} alt={p.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
            :<span className="h-init gt">{init}</span>}
        </div>
      </div>
      <div className="h-scroll"><span className="h-sl">Scroll</span><div className="h-sln"/></div>
    </section>
  );
}

function StatsBar(){
  const yr=new Date().getFullYear()-2021;
  const [r,v]=useRev();
  return(
    <div className="stats" ref={r}>
      {[[yr,"Years Experience","+"],[500,"Users Supported","+"],[99.5,"System Availability","%"],[3,"Degrees & Diplomas",""]].map(([n,l,s])=>(
        <div key={l} className="si">
          <div className="si-n gt"><AnimCounter target={n} suffix={s} visible={v}/></div>
          <div className="si-l">{l}</div>
        </div>
      ))}
    </div>
  );
}

function AboutSection({p}){
  const [r,v]=useRev();
  return(
    <section id="about">
      <div className="bg-num">02</div>
      <div ref={r} className={`rv${v?" on":""}`}>
        <div className="eyebrow"><span className="ey-n">02</span><span className="ey-sep"/><span className="ey-lbl">Synopsis</span></div>
        <p className="ab-stmt">
          I build <span className="gt">reliable systems</span>, defend{" "}
          <span className="tp">digital assets</span>, and ship{" "}
          <span className="pp">quality software</span>.
        </p>
        <div className="ab-grid">
          <div>
            <p className="ab-bio">{p.bio}</p>
            <p className="ab-bio">{p.bio2}</p>
            <div className="ab-facts">
              {[["📍","Based in Kitchener-Waterloo, Ontario, Canada"],["🎓","M.Sc. Cybersecurity & Threat Intelligence (in progress)"],["💼","Open to IT Support, Cybersecurity & Engineering roles"],["🌍","Bilingual — English & French"],["⚡","3+ years across ops, security & development"]].map(([ic,tx])=>(
                <div key={tx} className="ab-fact"><span className="ab-fd"/>{ic} {tx}</div>
              ))}
            </div>
          </div>
          <div>
            {[["🎯","Analytical Problem Solver","Data-driven approach to complex IT challenges — graduate cybersecurity expertise meets operational depth."],
              ["🔐","Security-First Mindset","Threat intelligence and cybersecurity frameworks applied to real infrastructure — from AD hardening to SIEM."],
              ["🌍","Cross-Continental Experience","Worked across East Africa and Canada, bringing global perspective to technology architecture and support."]
            ].map(([ic,ti,de])=>(
              <div key={ti} className="ab-card">
                <span className="ab-ic">{ic}</span>
                <div><div className="ab-ti">{ti}</div><div className="ab-de">{de}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatIDo(){
  const [r,v]=useRev();
  const svcs=[
    {n:"01",ic:"🖥️",cl:"rgba(240,163,42,.14)",bc:"rgba(240,163,42,.3)",extra:"",
     title:"IT Operations & Support",
     desc:"Enterprise infrastructure management, Active Directory admin, ITSM workflows, and multi-tier support for complex environments.",
     pillars:["Active Directory & IAM","Cloud Infrastructure (AWS)","ITSM & Incident Response","Network Configuration","System Monitoring"]},
    {n:"02",ic:"🛡️",cl:"rgba(0,245,212,.1)",bc:"rgba(0,245,212,.25)",extra:"tc-bdr",
     title:"Cybersecurity & Intelligence",
     desc:"Graduate-level expertise in threat intelligence, SIEM operations, vulnerability management, and proactive security posture.",
     pillars:["Threat Intelligence Collection","SIEM & Log Analysis","Vulnerability Assessment","Network Security","Risk Management"]},
    {n:"03",ic:"⚙️",cl:"rgba(167,139,250,.12)",bc:"rgba(167,139,250,.25)",extra:"pp-bdr",
     title:"Software Engineering & QA",
     desc:"Full-stack development, RESTful API engineering, CI/CD pipelines, and comprehensive quality assurance that ships reliable software.",
     pillars:["Node.js & React Development","RESTful API Design","Automated Testing","CI/CD with Jenkins & Docker","AWS Deployments"]}
  ];
  return(
    <section id="whatido">
      <div className="bg-num">03</div>
      <div ref={r} className={`rv${v?" on":""}`}>
        <div className="eyebrow"><span className="ey-n">03</span><span className="ey-sep"/><span className="ey-lbl">Specializations</span></div>
        <h2 className="sec-h"><ScrambleText text="What I Do" active={v}/></h2>
        <div className="wid-g">
          {svcs.map((s,i)=>(
            <div key={s.n} className={`wid-card ${s.extra}`} style={{opacity:v?1:0,transform:v?"none":"translateY(30px)",transition:`opacity .65s ${i*.14}s ease,transform .65s ${i*.14}s ease`}}>
              <div className="wid-top">
                <div className="wid-ic-box" style={{background:s.cl,border:`1px solid ${s.bc}`}}>{s.ic}</div>
                <span className="wid-bnum">{s.n}</span>
              </div>
              <div className="wid-ti">{s.title}</div>
              <p className="wid-de">{s.desc}</p>
              {s.pillars.map(pl=>(
                <div key={pl} className="wid-pill"><span className="wid-dot" style={{background:s.bc}}/>{pl}</div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection({data}){
  const [r,v]=useRev();
  const catColors=["gc","tc","pc","wc"];
  return(
    <section id="skills">
      <div className="bg-num">04</div>
      <div ref={r} className={`rv${v?" on":""}`}>
        <div className="eyebrow"><span className="ey-n">04</span><span className="ey-sep"/><span className="ey-lbl">Technical Depth</span></div>
        <h2 className="sec-h"><ScrambleText text="Skills & Stack" active={v}/></h2>
        <div className="sk-g">
          <div>
            <div style={{fontSize:"13px",fontWeight:"700",color:"rgba(255,255,255,.4)",textTransform:"uppercase",letterSpacing:".1em",marginBottom:"20px",fontFamily:"var(--fm)"}}>Proficiency Overview</div>
            <div className="sk-bars">
              {data.skillBars.map((b,i)=><SkillBar key={b.id} name={b.name} level={b.level} delay={i*.09} visible={v}/>)}
            </div>
          </div>
          <div>
            <div className="radar-box" style={{marginBottom:"28px"}}>
              <div className="radar-h">Skill Radar</div>
              <RadarChart visible={v}/>
            </div>
            <div className="sk-tags-wrap">
              {data.skillGroups.map((g,gi)=>(
                <div key={g.id}>
                  <div className={`sk-cat ${catColors[gi]||"wc"}`}>{g.name}</div>
                  <div className="sk-chips">{g.skills.map(s=><span key={s} className="chip">{s}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection({data}){
  const [r,v]=useRev();
  return(
    <section id="experience">
      <div className="bg-num">05</div>
      <div className="eyebrow"><span className="ey-n">05</span><span className="ey-sep"/><span className="ey-lbl">Career</span></div>
      <h2 className="sec-h"><ScrambleText text="Experience" active={v}/></h2>
      <div ref={r} className={`xtl${v?" on":""}`}>
        {data.experience.map((e,ei)=>(
          <div key={e.id} className="xi" style={{opacity:v?1:0,transform:v?"none":"translateX(-22px)",transition:`opacity .65s ${ei*.16}s ease,transform .65s ${ei*.16}s ease`}}>
            <div className="xdot"/>
            <div className="xhead">
              <div className="xlogo"><span className="gt">{e.company[0]}</span></div>
              <div>
                <div className="xmeta">
                  <span className="xperiod">{e.period}</span>
                  <span className={`bdg ${e.type==="Full-time"?"bdg-g":"bdg-t"}`}>{e.type}</span>
                  <span style={{fontSize:"12px",color:"var(--mu)"}}>{e.location}</span>
                </div>
                <div className="xco">{e.company}</div>
              </div>
            </div>
            <div className="xrl">{e.title}</div>
            <p className="xdesc">{e.desc}</p>
            <ul className="xbls">{e.bullets.map((b,i)=><li key={i} className="xbl">{b}</li>)}</ul>
            <div className="xstk">{e.stack.map(t=><span key={t} className="stk">{t}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectsSection({data}){
  const [r,v]=useRev();
  const [filter,setFilter]=useState("All");
  const types=["All",...new Set(data.projects.map(p=>p.badge))];
  const filtered=filter==="All"?data.projects:data.projects.filter(p=>p.badge===filter);
  const featured=filtered.find(p=>p.featured);
  const rest=filtered.filter(p=>!p.featured);
  const bc={Infrastructure:"bdg-g",Backend:"bdg-t",Security:"bdg-g",Default:"bdg-t"};
  const icons={Infrastructure:"☁",Backend:"{}",Security:"⬡",Default:"◈"};
  return(
    <section id="projects">
      <div className="bg-num">06</div>
      <div ref={r} className={`rv${v?" on":""}`}>
        <div className="eyebrow"><span className="ey-n">06</span><span className="ey-sep"/><span className="ey-lbl">Work</span></div>
        <h2 className="sec-h"><ScrambleText text="Projects" active={v}/></h2>
        <div className="fbtns">
          {types.map(t=><button key={t} className={`fbtn${filter===t?" on":""}`} onClick={()=>setFilter(t)}>{t}</button>)}
        </div>
        {featured&&(
          <TiltCard className="pf">
            <div className="pf-vis">
              <div className="pf-scan"/>
              <div className="pf-gfx">{icons[featured.badge]||icons.Default}</div>
            </div>
            <div className="pf-inf">
              <span className={`pf-badge bdg ${bc[featured.badge]||"bdg-t"}`}>{featured.badge} · Featured</span>
              <div className="pf-ti">{featured.title}</div>
              <p className="pf-de">{featured.desc}</p>
              <div className="pf-tags">{featured.tags.map(t=><span key={t} className="ptag">{t}</span>)}</div>
              {featured.link&&<MagneticBtn href={featured.link} className="btn-p" ext style={{alignSelf:"flex-start",marginTop:"10px"}}>View Project →</MagneticBtn>}
            </div>
          </TiltCard>
        )}
        {rest.length>0&&(
          <div className="pgrid">
            {rest.map((p,pi)=>(
              <TiltCard key={p.id} className="pc" style={{opacity:v?1:0,transform:v?"none":"translateY(22px)",transition:`opacity .6s ${pi*.12+.2}s ease,transform .6s ${pi*.12+.2}s ease`}}>
                <span className={`pc-bdg bdg ${bc[p.badge]||"bdg-t"}`}>{p.badge}</span>
                <div className="pc-ti">{p.title}</div>
                <p className="pc-de">{p.desc}</p>
                <div className="pc-tags">{p.tags.map(t=><span key={t} className="ptag">{t}</span>)}</div>
                {p.link&&<a href={p.link} target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",alignItems:"center",gap:"5px",marginTop:"14px",fontSize:"13px",color:"var(--gold)",textDecoration:"none"}}>View →</a>}
              </TiltCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function EducationSection({data}){
  const [r,v]=useRev();
  return(
    <section id="education">
      <div className="bg-num">07</div>
      <div ref={r} className={`rv${v?" on":""}`}>
        <div className="eyebrow"><span className="ey-n">07</span><span className="ey-sep"/><span className="ey-lbl">Journey</span></div>
        <h2 className="sec-h"><ScrambleText text="Education" active={v}/></h2>
        <div className="edgrid">
          {data.education.map((e,ei)=>(
            <div key={e.id} className="edc" style={{opacity:v?1:0,transform:v?"none":"translateY(24px)",transition:`opacity .65s ${ei*.13}s ease,transform .65s ${ei*.13}s ease`}}>
              <div className="edc-ic">{e.icon||"🎓"}</div>
              <div className="edc-deg">{e.degree}</div>
              <div className="edc-sch">{e.school}</div>
              <div className="edc-loc">{e.location} · {e.period}</div>
              {e.note&&<div className="edc-note">{e.note}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection({p}){
  const [r,v]=useRev();
  return(
    <section id="contact">
      <div className="bg-num">08</div>
      <div ref={r} className={`rv${v?" on":""}`}>
        <div className="eyebrow"><span className="ey-n">08</span><span className="ey-sep"/><span className="ey-lbl">Reach Out</span></div>
        <div className="ct-g">
          <div>
            <h2 className="ct-hl">Let&apos;s build something <span className="gt">great</span>.</h2>
            <p className="ct-sub">Whether it&apos;s an opportunity, a collaboration, or a cybersecurity conversation — I&apos;m always open to connecting.</p>
            <div className="ct-avail"><span style={{width:"6px",height:"6px",borderRadius:"50%",background:"var(--green)",animation:"gpA 2.5s infinite"}}/>Currently available for new roles</div>
            <div className="ct-links">
              {[[p.linkedin,<Li key="li"/>,"LinkedIn","lionel-irakoze"],[p.github,<Gh key="gh"/>,"GitHub","lirakoze"],[`mailto:${p.email}`,<Ml key="ml"/>,"Email",p.email]].map(([h,ic,lbl,val])=>(
                <a key={lbl} href={h} target="_blank" rel="noopener noreferrer" className="ct-link">
                  <span style={{flexShrink:0}}>{ic}</span>
                  <span><div className="ct-lbl">{lbl}</div><div className="ct-val">{val}</div></span>
                  <span style={{marginLeft:"auto",color:"var(--mu)",fontSize:"12px"}}>→</span>
                </a>
              ))}
            </div>
          </div>
          <div className="ct-form">
            <div className="ct-ftitle">Send a Message</div>
            <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
              <input className="ai" placeholder="Your name"/>
              <input className="ai" type="email" placeholder="Your email"/>
              <select className="ai" defaultValue=""><option value="">Subject...</option>{["Job Opportunity","Collaboration","Cybersecurity Consulting","General Inquiry"].map(o=><option key={o}>{o}</option>)}</select>
              <textarea className="ata" rows={5} placeholder="Your message..."/>
              <MagneticBtn href={`mailto:${p.email}`} className="btn-p" style={{justifyContent:"center"}}>Send Message</MagneticBtn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({onAdmin}){
  return(
    <footer>
      <div className="ft-top">
        <div>
          <a href="#hero" className="ft-brand" style={{textDecoration:"none"}}><span className="gs">Iracodes</span></a>
          <p className="ft-desc">IT professional bridging operations, cybersecurity, and engineering from Kitchener-Waterloo, ON.</p>
          <div className="ft-pill"><span style={{width:"5px",height:"5px",borderRadius:"50%",background:"var(--green)"}}/>Open to Work</div>
        </div>
        <div>
          <div className="ft-hd">Navigate</div>
          {SECS.filter(s=>s!=="hero").map(s=><a key={s} href={`#${s}`} className="ft-link">{s==="whatido"?"What I Do":s.charAt(0).toUpperCase()+s.slice(1)}</a>)}
        </div>
        <div>
          <div className="ft-hd">Connect</div>
          <a href="https://www.linkedin.com/in/lionel-irakoze/" target="_blank" rel="noopener noreferrer" className="ft-link">LinkedIn</a>
          <a href="https://github.com/lirakoze" target="_blank" rel="noopener noreferrer" className="ft-link">GitHub</a>
          <a href="mailto:contact@iracodes.com" className="ft-link">Email</a>
          <div style={{marginTop:"18px",padding:"11px 14px",background:"rgba(255,255,255,.03)",borderRadius:"10px",border:"1px solid rgba(255,255,255,.05)"}}>
            <div style={{fontSize:"11px",color:"var(--mu)",marginBottom:"4px",letterSpacing:".05em"}}>Bilingual</div>
            <div style={{fontSize:"13px",fontWeight:"600"}}>🇨🇦 EN &nbsp;·&nbsp; 🇫🇷 FR</div>
          </div>
        </div>
      </div>
      <div className="ft-bot">
        <span className="ft-copy">© {new Date().getFullYear()} Lionel Irakoze · Iracodes</span>
        <span className="ft-bi">Kitchener-Waterloo, ON · Canada</span>
        <MagneticBtn className="ncta" onClick={onAdmin} style={{background:"transparent",color:"var(--mu)",border:"1px solid rgba(255,255,255,.08)"}}>⚙ Admin</MagneticBtn>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────
// ADMIN
// ─────────────────────────────────────────────────────────────
function Login({onOk,onBack}){
  const [pw,sPw]=useState(""),[err,sErr]=useState("");
  const go=()=>{if(pw===PASS)onOk();else{sErr("Incorrect password");setTimeout(()=>sErr(""),2000);}};
  return(
    <div className="lg-ov">
      <div className="lg-c">
        <div><div className="eyebrow" style={{marginBottom:"8px"}}><span className="ey-n">CMS</span><span className="ey-sep"/><span className="ey-lbl">Admin Access</span></div><div className="lg-t">Sign In</div></div>
        <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
          <input className="ai" type="password" placeholder="Admin password" value={pw} onChange={e=>sPw(e.target.value)} onKeyDown={e=>e.key==="Enter"&&go()} autoFocus/>
          {err&&<span style={{fontSize:"13px",color:"var(--red)"}}>{err}</span>}
        </div>
        <div style={{display:"flex",gap:"9px"}}>
          <button className="ab ab-g" style={{flex:1}} onClick={go}>Enter CMS</button>
          <button className="ab ab-o" onClick={onBack}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

function Admin({data,setData,onBack}){
  const [tab,sTab]=useState("personal"),[toast,sToast]=useState(null);
  const save=()=>{try{localStorage.setItem("portfolio_data",JSON.stringify(data));sToast({msg:"✓ Saved!",type:"ok"});}catch{sToast({msg:"Save failed.",type:"err"});}};
  const tabs=[["personal","Personal"],["skillbars","Skill Bars"],["skillgroups","Skill Tags"],["experience","Experience"],["education","Education"],["projects","Projects"]];
  return(
    <div className="adm">
      {toast&&<Toast msg={toast.msg} type={toast.type} onDone={()=>sToast(null)}/>}
      <div className="adm-hd">
        <div style={{display:"flex",alignItems:"center",gap:"12px"}}><h1>Portfolio CMS</h1><span style={{fontSize:"12px",color:"var(--mu)"}}>Dynamic Content Manager</span></div>
        <div style={{display:"flex",gap:"8px"}}><button className="ab ab-g" onClick={save}>Save Changes</button><button className="ab ab-o" onClick={onBack}>← Exit</button></div>
      </div>
      <div className="adm-bd">
        <div className="adm-sd">{tabs.map(([id,lbl])=><button key={id} className={`anb${tab===id?" on":""}`} onClick={()=>sTab(id)}><span>{lbl}</span></button>)}</div>
        <div className="adm-cn">
          {tab==="personal"&&<APersonal data={data} setData={setData}/>}
          {tab==="skillbars"&&<ASkillBars data={data} setData={setData}/>}
          {tab==="skillgroups"&&<ASkillGroups data={data} setData={setData}/>}
          {tab==="experience"&&<AExp data={data} setData={setData}/>}
          {tab==="education"&&<AEdu data={data} setData={setData}/>}
          {tab==="projects"&&<AProj data={data} setData={setData}/>}
        </div>
      </div>
    </div>
  );
}

function APersonal({data,setData}){
  const p=data.personal;const u=(k,v)=>setData(d=>({...d,personal:{...d.personal,[k]:v}}));
  const uTL=(i,v)=>{const t=[...p.taglines];t[i]=v;u("taglines",t);};
  return(
    <div className="adm-s"><h2>Personal</h2>
      <div className="ar"><div className="af"><label className="al">Full Name</label><input className="ai" value={p.name} onChange={e=>u("name",e.target.value)}/></div><div className="af"><label className="al">Alias</label><input className="ai" value={p.alias} onChange={e=>u("alias",e.target.value)}/></div></div>
      <div className="af"><label className="al">Bio 1</label><textarea className="ata" value={p.bio} onChange={e=>u("bio",e.target.value)} rows={3}/></div>
      <div className="af"><label className="al">Bio 2</label><textarea className="ata" value={p.bio2||""} onChange={e=>u("bio2",e.target.value)} rows={2}/></div>
      <div className="ar"><div className="af"><label className="al">Email</label><input className="ai" value={p.email} onChange={e=>u("email",e.target.value)}/></div><div className="af"><label className="al">Location</label><input className="ai" value={p.location} onChange={e=>u("location",e.target.value)}/></div></div>
      <div className="ar"><div className="af"><label className="al">LinkedIn</label><input className="ai" value={p.linkedin} onChange={e=>u("linkedin",e.target.value)}/></div><div className="af"><label className="al">GitHub</label><input className="ai" value={p.github} onChange={e=>u("github",e.target.value)}/></div></div>
      <div className="af"><label className="al">Photo URL</label><input className="ai" value={p.photoUrl||""} onChange={e=>u("photoUrl",e.target.value)} placeholder="https://..."/></div>
      <div><label className="al" style={{display:"block",marginBottom:"10px"}}>Taglines</label>
        <div style={{display:"flex",flexDirection:"column",gap:"7px"}}>
          {p.taglines.map((t,i)=>(<div key={i} style={{display:"flex",gap:"7px"}}><input className="ai" value={t} onChange={e=>uTL(i,e.target.value)}/><button className="ab ab-d ab-s" onClick={()=>u("taglines",p.taglines.filter((_,j)=>j!==i))}>✕</button></div>))}
          <button className="ab ab-o ab-s" style={{alignSelf:"flex-start"}} onClick={()=>u("taglines",[...p.taglines,""])}>+ Add</button>
        </div>
      </div>
    </div>
  );
}

function ASkillBars({data,setData}){
  const bars=data.skillBars;
  const u=(i,k,v)=>{const b=[...bars];b[i]={...b[i],[k]:v};setData(d=>({...d,skillBars:b}));};
  return(
    <div className="adm-s"><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h2>Skill Bars</h2><button className="ab ab-g ab-s" onClick={()=>setData(d=>({...d,skillBars:[...d.skillBars,{id:`b${Date.now()}`,name:"New Skill",level:75}]}))}>+ Add</button></div>
      {bars.map((b,i)=>(<div key={b.id} className="ac"><div style={{display:"flex",gap:"10px",alignItems:"center",marginBottom:"8px"}}><input className="ai" value={b.name} onChange={e=>u(i,"name",e.target.value)} style={{flex:1}}/><input className="ai" type="number" min="0" max="100" value={b.level} onChange={e=>u(i,"level",parseInt(e.target.value)||0)} style={{width:"68px"}}/><span style={{fontSize:"12px",color:"var(--gold)",fontFamily:"var(--fm)",minWidth:"36px"}}>{b.level}%</span><button className="ab ab-d ab-s" onClick={()=>setData(d=>({...d,skillBars:d.skillBars.filter((_,j)=>j!==i)}))}>✕</button></div><div style={{height:"2px",background:"var(--bg)",borderRadius:"2px",overflow:"hidden"}}><div style={{height:"100%",width:`${b.level}%`,background:"linear-gradient(90deg,var(--gold),var(--gl))"}}/></div></div>))}
    </div>
  );
}

function ASkillGroups({data,setData}){
  const gs=data.skillGroups;
  const uG=(i,k,v)=>{const g=[...gs];g[i]={...g[i],[k]:v};setData(d=>({...d,skillGroups:g}));};
  const uSk=(gi,si,v)=>{const g=[...gs];g[gi]={...g[gi],skills:[...g[gi].skills]};g[gi].skills[si]=v;setData(d=>({...d,skillGroups:g}));};
  const rmSk=(gi,si)=>{const g=[...gs];g[gi]={...g[gi],skills:g[gi].skills.filter((_,j)=>j!==si)};setData(d=>({...d,skillGroups:g}));};
  const addSk=(gi)=>{const g=[...gs];g[gi]={...g[gi],skills:[...g[gi].skills,""]};setData(d=>({...d,skillGroups:g}));};
  return(
    <div className="adm-s"><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h2>Skill Tags</h2><button className="ab ab-g ab-s" onClick={()=>setData(d=>({...d,skillGroups:[...d.skillGroups,{id:`sg${Date.now()}`,name:"Category",skills:[]}]}))}>+ Category</button></div>
      {gs.map((g,gi)=>(<div key={g.id} className="ac"><div className="ach"><input className="ai" value={g.name} onChange={e=>uG(gi,"name",e.target.value)} style={{width:"160px"}}/><button className="ab ab-d ab-s" onClick={()=>setData(d=>({...d,skillGroups:d.skillGroups.filter((_,j)=>j!==gi)}))}>Remove</button></div><div style={{display:"flex",flexWrap:"wrap",gap:"7px",alignItems:"center"}}>{g.skills.map((s,si)=>(<div key={si} style={{display:"flex",gap:"4px"}}><input className="ai" value={s} onChange={e=>uSk(gi,si,e.target.value)} style={{width:"104px",fontSize:"12px",padding:"4px 8px"}}/><button className="ab ab-d" style={{padding:"4px 8px",fontSize:"11px"}} onClick={()=>rmSk(gi,si)}>✕</button></div>))}<button className="ab ab-o ab-s" onClick={()=>addSk(gi)}>+ Skill</button></div></div>))}
    </div>
  );
}

function AExp({data,setData}){
  const [ed,sEd]=useState(null);const exps=data.experience;
  const uE=(id,k,v)=>setData(d=>({...d,experience:d.experience.map(e=>e.id===id?{...e,[k]:v}:e)}));
  const uB=(id,i,v)=>{const e=exps.find(x=>x.id===id);const b=[...e.bullets];b[i]=v;uE(id,"bullets",b);};
  return(
    <div className="adm-s"><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h2>Experience</h2><button className="ab ab-g ab-s" onClick={()=>{const id=`e${Date.now()}`;setData(d=>({...d,experience:[...d.experience,{id,company:"Company",title:"Role",period:"Start–End",location:"Location",type:"Full-time",desc:"",bullets:[],stack:[]}]}));sEd(id);}}>+ Add</button></div>
      {exps.map(e=>(<div key={e.id} className="ac"><div className="ach"><div><div style={{fontWeight:"700",fontSize:"14px"}}>{e.company}</div><div style={{fontSize:"13px",color:"var(--gold)"}}>{e.title}</div></div><div className="aact"><button className="ab ab-o ab-s" onClick={()=>sEd(ed===e.id?null:e.id)}>{ed===e.id?"Collapse":"Edit"}</button><button className="ab ab-d ab-s" onClick={()=>{setData(d=>({...d,experience:d.experience.filter(x=>x.id!==e.id)}));if(ed===e.id)sEd(null);}}>Remove</button></div></div>
        {ed===e.id&&<div style={{display:"flex",flexDirection:"column",gap:"10px",marginTop:"6px"}}><div className="ar"><div className="af"><label className="al">Company</label><input className="ai" value={e.company} onChange={x=>uE(e.id,"company",x.target.value)}/></div><div className="af"><label className="al">Title</label><input className="ai" value={e.title} onChange={x=>uE(e.id,"title",x.target.value)}/></div></div><div className="ar"><div className="af"><label className="al">Period</label><input className="ai" value={e.period} onChange={x=>uE(e.id,"period",x.target.value)}/></div><div className="af"><label className="al">Location</label><input className="ai" value={e.location} onChange={x=>uE(e.id,"location",x.target.value)}/></div></div><div className="af"><label className="al">Type</label><select className="ai" value={e.type} onChange={x=>uE(e.id,"type",x.target.value)}>{["Full-time","Part-time","Contract","Internship","Freelance"].map(t=><option key={t}>{t}</option>)}</select></div><div className="af"><label className="al">Description</label><textarea className="ata" value={e.desc} onChange={x=>uE(e.id,"desc",x.target.value)}/></div><div><label className="al" style={{display:"block",marginBottom:"8px"}}>Achievements</label><div style={{display:"flex",flexDirection:"column",gap:"6px"}}>{e.bullets.map((b,i)=>(<div key={i} style={{display:"flex",gap:"6px"}}><input className="ai" value={b} onChange={x=>uB(e.id,i,x.target.value)}/><button className="ab ab-d ab-s" onClick={()=>uE(e.id,"bullets",e.bullets.filter((_,j)=>j!==i))}>✕</button></div>))}<button className="ab ab-o ab-s" style={{alignSelf:"flex-start"}} onClick={()=>uE(e.id,"bullets",[...e.bullets,""])}>+ Add</button></div></div><div className="af"><label className="al">Stack (comma-separated)</label><input className="ai" value={e.stack.join(", ")} onChange={x=>uE(e.id,"stack",x.target.value.split(",").map(s=>s.trim()).filter(Boolean))}/></div></div>}
      </div>))}
    </div>
  );
}

function AEdu({data,setData}){
  const [ed,sEd]=useState(null);const edu=data.education;
  const uEdu=(id,k,v)=>setData(d=>({...d,education:d.education.map(e=>e.id===id?{...e,[k]:v}:e)}));
  return(
    <div className="adm-s"><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h2>Education</h2><button className="ab ab-g ab-s" onClick={()=>{const id=`d${Date.now()}`;setData(d=>({...d,education:[...d.education,{id,degree:"Degree",school:"Institution",location:"City",period:"Year–Year",note:"",icon:"🎓"}]}));sEd(id);}}>+ Add</button></div>
      {edu.map(e=>(<div key={e.id} className="ac"><div className="ach"><div><div style={{fontWeight:"600",fontSize:"14px"}}>{e.degree}</div><div style={{fontSize:"13px",color:"var(--gold)"}}>{e.school}</div></div><div className="aact"><button className="ab ab-o ab-s" onClick={()=>sEd(ed===e.id?null:e.id)}>{ed===e.id?"Collapse":"Edit"}</button><button className="ab ab-d ab-s" onClick={()=>{setData(d=>({...d,education:d.education.filter(x=>x.id!==e.id)}));if(ed===e.id)sEd(null);}}>Remove</button></div></div>
        {ed===e.id&&<div style={{display:"flex",flexDirection:"column",gap:"10px",marginTop:"6px"}}><div className="af"><label className="al">Degree</label><input className="ai" value={e.degree} onChange={x=>uEdu(e.id,"degree",x.target.value)}/></div><div className="ar"><div className="af"><label className="al">School</label><input className="ai" value={e.school} onChange={x=>uEdu(e.id,"school",x.target.value)}/></div><div className="af"><label className="al">Location</label><input className="ai" value={e.location} onChange={x=>uEdu(e.id,"location",x.target.value)}/></div></div><div className="ar"><div className="af"><label className="al">Period</label><input className="ai" value={e.period} onChange={x=>uEdu(e.id,"period",x.target.value)}/></div><div className="af"><label className="al">Icon</label><input className="ai" value={e.icon||""} onChange={x=>uEdu(e.id,"icon",x.target.value)} placeholder="🎓"/></div></div><div className="af"><label className="al">Note</label><input className="ai" value={e.note||""} onChange={x=>uEdu(e.id,"note",x.target.value)}/></div></div>}
      </div>))}
    </div>
  );
}

function AProj({data,setData}){
  const [ed,sEd]=useState(null);const projs=data.projects;
  const uP=(id,k,v)=>setData(d=>({...d,projects:d.projects.map(p=>p.id===id?{...p,[k]:v}:p)}));
  return(
    <div className="adm-s"><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h2>Projects</h2><button className="ab ab-g ab-s" onClick={()=>{const id=`p${Date.now()}`;setData(d=>({...d,projects:[...d.projects,{id,title:"Project",desc:"",tags:[],badge:"Development",link:"",featured:false}]}));sEd(id);}}>+ Add</button></div>
      {projs.map(p=>(<div key={p.id} className="ac"><div className="ach"><div style={{minWidth:0}}><div style={{display:"flex",alignItems:"center",gap:"8px"}}><div style={{fontWeight:"600",fontSize:"14px"}}>{p.title}</div>{p.featured&&<span style={{fontSize:"10px",padding:"2px 7px",borderRadius:"100px",background:"rgba(240,163,42,.12)",color:"var(--gold)"}}>Featured</span>}</div><div style={{fontSize:"12px",color:"var(--teal)"}}>{p.badge}</div></div><div className="aact"><button className="ab ab-o ab-s" onClick={()=>sEd(ed===p.id?null:p.id)}>{ed===p.id?"Collapse":"Edit"}</button><button className="ab ab-d ab-s" onClick={()=>{setData(d=>({...d,projects:d.projects.filter(x=>x.id!==p.id)}));if(ed===p.id)sEd(null);}}>Remove</button></div></div>
        {ed===p.id&&<div style={{display:"flex",flexDirection:"column",gap:"10px",marginTop:"6px"}}><div className="af"><label className="al">Title</label><input className="ai" value={p.title} onChange={e=>uP(p.id,"title",e.target.value)}/></div><div className="af"><label className="al">Description</label><textarea className="ata" value={p.desc} onChange={e=>uP(p.id,"desc",e.target.value)}/></div><div className="ar"><div className="af"><label className="al">Badge</label><select className="ai" value={p.badge} onChange={e=>uP(p.id,"badge",e.target.value)}>{["Infrastructure","Backend","Frontend","Security","ML/AI","Mobile","QA","Other"].map(b=><option key={b}>{b}</option>)}</select></div><div className="af"><label className="al">Link</label><input className="ai" value={p.link||""} onChange={e=>uP(p.id,"link",e.target.value)} placeholder="https://..."/></div></div><div className="af"><label className="al">Tags (comma-separated)</label><input className="ai" value={p.tags.join(", ")} onChange={e=>uP(p.id,"tags",e.target.value.split(",").map(s=>s.trim()).filter(Boolean))}/></div><label style={{display:"flex",alignItems:"center",gap:"8px",cursor:"pointer"}}><input type="checkbox" checked={p.featured||false} onChange={e=>uP(p.id,"featured",e.target.checked)} style={{accentColor:"var(--gold)"}}/><span className="al" style={{margin:0}}>Featured (full-width display)</span></label></div>}
      </div>))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// PORTFOLIO + PAGE
// ─────────────────────────────────────────────────────────────
function Portfolio({data,onAdmin}){
  const [active,sActive]=useState("hero"),[menu,sMenu]=useState(false);
  useEffect(()=>{
    const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)sActive(e.target.id);}),{threshold:.3,rootMargin:"-70px 0px 0px 0px"});
    SECS.forEach(s=>{const el=document.getElementById(s);if(el)obs.observe(el);});
    return()=>obs.disconnect();
  },[]);
  return(
    <div>
      <Cursor/>
      <ScrollProgress/>
      <SectionDots active={active}/>
      <BackToTop/>
      <NavBar active={active} onAdmin={onAdmin} menu={menu} setMenu={sMenu}/>
      <HeroSection p={data.personal}/>
      <StatsBar/>
      <AboutSection p={data.personal}/>
      <WhatIDo/>
      <SkillsSection data={data}/>
      <ExperienceSection data={data}/>
      <ProjectsSection data={data}/>
      <EducationSection data={data}/>
      <ContactSection p={data.personal}/>
      <Footer onAdmin={onAdmin}/>
    </div>
  );
}

export default function IracodesPortfolio(){
  const [data,setData]=useState(DD);
  const [view,sView]=useState("intro");
  const [ready,sReady]=useState(false);
  useEffect(()=>{
    try{
      const saved=localStorage.getItem("portfolio_data");
      if(saved)setData(JSON.parse(saved));
    }catch{}
    sReady(true);
  },[]);
  useEffect(()=>{if(view==="port")document.body.classList.add("nc");else document.body.classList.remove("nc");return()=>document.body.classList.remove("nc");},[view]);
  useEffect(()=>{
    const h=e=>{if(!e.altKey)return;const cur=SECS.indexOf(SECS.find(s=>{const el=document.getElementById(s);if(!el)return false;const r=el.getBoundingClientRect();return r.top>=-80&&r.top<window.innerHeight/2;})||SECS[0]);if(e.key==="ArrowDown"&&cur<SECS.length-1)document.getElementById(SECS[cur+1])?.scrollIntoView({behavior:"smooth"});if(e.key==="ArrowUp"&&cur>0)document.getElementById(SECS[cur-1])?.scrollIntoView({behavior:"smooth"});};
    window.addEventListener("keydown",h);return()=>window.removeEventListener("keydown",h);
  },[]);
  return(
    <>
      <Head>
        <title>Lionel Irakoze | Iracodes — IT Operations, Cybersecurity & Software Engineering</title>
        <meta name="description" content="Lionel Irakoze (Iracodes) — IT Operations, Cybersecurity & Software Engineering professional in Kitchener-Waterloo, ON."/>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Outfit:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet"/>
        <style dangerouslySetInnerHTML={{__html:CSS}}/>
      </Head>
      {!ready
        ?<div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#03030d"}}><div style={{fontFamily:"serif",fontSize:"36px",fontWeight:"800",background:"linear-gradient(135deg,#f0a32a,#ffd166)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>IC</div></div>
        :<div>
          {view==="intro"&&<Intro onDone={()=>sView("port")}/>}
          {(view==="port"||view==="intro")&&<div style={{opacity:view==="port"?1:0,transition:"opacity .65s ease",pointerEvents:view==="port"?"all":"none"}}><Portfolio data={data} onAdmin={()=>sView("login")}/></div>}
          {view==="login"&&<Login onOk={()=>sView("admin")} onBack={()=>sView("port")}/>}
          {view==="admin"&&<Admin data={data} setData={setData} onBack={()=>sView("port")}/>}
        </div>}
    </>
  );
}

// Bypass the old template's <Layout> wrapper (navbar/footer) for this page only
IracodesPortfolio.getLayout=page=>page;
