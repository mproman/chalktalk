import {limited,codeOk,readBody} from './_lib/common.js';
export default function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST')return res.status(405).json({error:'Use POST.'});
  if(limited(req))return res.status(429).json({error:'Too many tries. Wait a minute.'});
  res.status(200).json({ok:codeOk(readBody(req))});
}
