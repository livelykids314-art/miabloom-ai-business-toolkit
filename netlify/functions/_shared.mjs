import { neon } from '@neondatabase/serverless';
import { randomBytes, scryptSync, timingSafeEqual, createHmac } from 'node:crypto';
export const sql=()=>{if(!process.env.DATABASE_URL)throw Error('DATABASE_URL belum diatur');return neon(process.env.DATABASE_URL)};
export const hash=p=>{const salt=randomBytes(16).toString('hex');return salt+':'+scryptSync(p,salt,64).toString('hex')};
export const verify=(p,h)=>{try{const [s,v]=h.split(':');return timingSafeEqual(scryptSync(p,s,64),Buffer.from(v,'hex'))}catch{return false}};
export const sign=payload=>{const body=Buffer.from(JSON.stringify(payload)).toString('base64url');const sig=createHmac('sha256',process.env.JWT_SECRET).update(body).digest('base64url');return body+'.'+sig};
export const readToken=e=>{const t=(e.headers.authorization||'').replace(/^Bearer /,'');const [b,s]=t.split('.');if(!b||!s)throw Error('Silakan masuk kembali');const expected=createHmac('sha256',process.env.JWT_SECRET||'').update(b).digest('base64url');if(s!==expected)throw Error('Sesi tidak valid');const p=JSON.parse(Buffer.from(b,'base64url').toString());if(p.exp<Date.now())throw Error('Sesi berakhir');return p};
export const response=(statusCode,body)=>({statusCode,headers:{'Content-Type':'application/json','Access-Control-Allow-Origin':'*'},body:JSON.stringify(body)});
export const body=e=>JSON.parse(e.body||'{}');