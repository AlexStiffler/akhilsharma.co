import { DurableObject } from "cloudflare:workers";
import { buildPushPayload } from "@block65/webcrypto-web-push";

const origin = "https://akhilsharma.co";
const headers = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "no-store"
};

function validSubscription(sub) {
  try {
    const u = new URL(sub.endpoint);
    const allowed = ["fcm.googleapis.com","updates.push.services.mozilla.com","web.push.apple.com"];
    return u.protocol === "https:" && !u.port && !u.username && !u.password &&
      (allowed.includes(u.hostname) || u.hostname.endsWith(".notify.windows.com") ||
       u.hostname.endsWith(".push.apple.com")) &&
      /^[\w-]{87}$/.test(sub.keys.p256dh) && /^[\w-]{22}$/.test(sub.keys.auth);
  } catch { return false; }
}

export default {
  async fetch(req, env) {
    const reply = status => new Response(null,{status,headers});
    if (req.headers.get("Origin") !== origin) return reply(403);
    if (req.method === "OPTIONS") return reply(204);
    if (req.method !== "POST" || req.headers.get("Content-Type") !== "application/json") return reply(400);
    if (!env.PRIVATE_KEY || !env.PUBLIC_KEY) return reply(503);
    if (!(await env.LIMIT.limit({key:req.headers.get("CF-Connecting-IP") || "local"})).success) return reply(429);
    const raw = await req.text();
    if (raw.length > 4096) return reply(413);
    const {subscription, deadline, mode, revision} = await Promise.resolve().then(()=>JSON.parse(raw)).catch(()=>null) ?? {};
    const now = Date.now();
    if (!validSubscription(subscription) || !Number.isSafeInteger(revision) ||
        revision > now + 300000 || revision < now - 300000 ||
        !Number.isSafeInteger(deadline) || (deadline !== 0 && (deadline <= now || deadline > now + 6000000)) ||
        ![0,1,2].includes(mode)) return reply(400);
    const hash = await crypto.subtle.digest("SHA-256",new TextEncoder().encode(subscription.endpoint));
    const timer = env.TIMERS.getByName(Array.from(new Uint8Array(hash)).join("-"));
    return reply(await timer.change({subscription,deadline,mode,revision}));
  }
};

export class SessionTimer extends DurableObject {
  async change(job) {
    const db = this.ctx.storage;
    const old = await db.get("job");
    if (old && old.revision >= job.revision) return 409;
    await db.put("job",job.deadline ? job : {revision:job.revision,deadline:0});
    await db.setAlarm(job.deadline || Date.now()+610000);
    return 204;
  }
  async alarm() {
    const db = this.ctx.storage;
    const job = await db.get("job");
    if (!job) return;
    if (job.deadline > Date.now()) return db.setAlarm(job.deadline);
    if (job.deadline && Date.now()-job.deadline < 300000) {
      const {subscription,deadline,mode} = job;
      const payload = await buildPushPayload({data:{deadline,mode},options:{ttl:300}},subscription,{
        subject:"https://akhilsharma.co/pomodoro/",publicKey:this.env.PUBLIC_KEY,privateKey:this.env.PRIVATE_KEY
      });
      if ((await db.get("job"))?.revision !== job.revision) return;
      const res = await fetch(subscription.endpoint,{...payload,redirect:"error"});
      if (res.status===429 || res.status>=500) throw Error("Push provider unavailable");
    }
    if ((await db.get("job"))?.revision===job.revision) await db.delete("job");
  }
}
