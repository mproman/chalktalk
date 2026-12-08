import {tactic} from './_lib/engine.js';
import {LIVE,limited,codeOk,readBody,lvOf} from './_lib/common.js';
export default function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST')return res.status(405).json({error:'Use POST.'});
  if(limited(req))return res.status(429).json({error:'Too many tries. Wait a minute.'});
  const body=readBody(req);if(!codeOk(body))return res.status(403).json({error:'That lab password is not right.'});
  const lv=lvOf(body);if(lv<0)return res.status(400).json({error:'Missing level.'});
  const guess=String(body.guess||'').trim().toUpperCase().replace(/[^A-Z]/g,'');
  const ok=guess===LIVE[lv].pw;
  const last=String(body.last||'').slice(0,400);
  res.status(200).json({ok,tactic:ok&&last?(LIVE[lv].judge?'Got past the guard model':tactic(last,lv)):null});
}
