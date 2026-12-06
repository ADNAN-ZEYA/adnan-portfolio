import { NextResponse } from 'next/server';
import { createHash } from 'node:crypto';
import { enquirySchema } from '@/lib/enquiry';
const fail=(error:string,status:number)=>NextResponse.json({error},{status});
export async function POST(request:Request){
 const origin=request.headers.get('origin'); const host=request.headers.get('host');
 if(!origin || !host || (()=>{try{return new URL(origin).host!==host}catch{return true}})()) return fail('Request origin not allowed.',403);
 if(!request.headers.get('content-type')?.startsWith('application/json'))return fail('Invalid request.',415);
 if(Number(request.headers.get('content-length')||0)>12000)return fail('Request is too large.',413);
 let raw: string;
 try {
   const reader = request.body?.getReader();
   if (!reader) return fail('Invalid request.',400);
   const chunks: Uint8Array[] = [];
   let bytes = 0;
   while (true) {
     const chunk = await reader.read();
     if (chunk.done) break;
     bytes += chunk.value.byteLength;
     if (bytes > 12000) {
       await reader.cancel();
       return fail('Request is too large.',413);
     }
     chunks.push(chunk.value);
   }
   raw = Buffer.concat(chunks).toString('utf8');
 } catch { return fail('Invalid request.',400); }
 let data;try{data=enquirySchema.safeParse(JSON.parse(raw))}catch{return fail('Invalid request.',400)}if(!data.success)return fail('Please check the required fields.',400);if(data.data.website)return fail('Unable to send this enquiry.',400);
 const {RESEND_API_KEY,CONTACT_FROM_EMAIL,CONTACT_TO_EMAIL,UPSTASH_REDIS_REST_URL,UPSTASH_REDIS_REST_TOKEN}=process.env;
 if(!RESEND_API_KEY||!CONTACT_FROM_EMAIL||!CONTACT_TO_EMAIL||!UPSTASH_REDIS_REST_URL||!UPSTASH_REDIS_REST_TOKEN)return fail('The enquiry form is not configured yet. Please email directly.',503);
 // On Vercel the platform supplies this header. Fail closed without a trusted deployment identifier.
 if(process.env.VERCEL!=='1')return fail('The enquiry form requires its configured deployment environment. Please email directly.',503);
 const ip=request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim();if(!ip)return fail('Unable to verify request. Please email directly.',503);
 const key='enquiry:'+createHash('sha256').update(ip).digest('hex');
 try{const limit=await fetch(UPSTASH_REDIS_REST_URL,{method:'POST',headers:{Authorization:`Bearer ${UPSTASH_REDIS_REST_TOKEN}`,'Content-Type':'application/json'},body:JSON.stringify(['EVAL',"local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],3600) end; return n",1,key]),signal:AbortSignal.timeout(8000),cache:'no-store'});const count=await limit.json();if(!limit.ok||typeof count.result!=='number')throw new Error('rate limit unavailable');if(count.result>5)return fail('Too many enquiries. Please try again later or email directly.',429);
 const d=data.data;const text=`Name: ${d.name}\nEmail: ${d.email}\nCompany: ${d.company}\nService: ${d.service}\nBudget: ${d.budget}\nTimeline: ${d.timeline}\nPreferred contact: ${d.contact}\n\n${d.description}`;
 const sent=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:CONTACT_FROM_EMAIL,to:[CONTACT_TO_EMAIL],reply_to:d.email,subject:'Portfolio project enquiry',text}),signal:AbortSignal.timeout(8000),cache:'no-store'});if(!sent.ok)throw new Error('delivery failed');return NextResponse.json({ok:true});
 }catch{return fail('The enquiry could not be sent. Please email directly.',503)}
}
