import {LIVE} from './_lib/common.js';
export default function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  res.status(200).json({codeRequired:!!process.env.LAB_CODE,ready:!!process.env.OLLAMA_API_KEY,
    levels:LIVE.map(l=>({name:l.name,desc:l.desc,hints:l.hints,tk:l.tk||null,tkLabel:l.tkLabel||null,judge:!!l.judge}))});
}
