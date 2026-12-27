# Pomodoro Web Push

This directory contains an optional Cloudflare Worker. GitHub Pages serves the app separately. Leaving both pushConfig fields empty disables subscriptions and scheduling. No push backend is deployed by the Pages build.

## Activation

1. In this directory run `npm ci`, then `npx wrangler login`. Select the intended Cloudflare account and review Workers and Durable Objects limits.
2. Generate one VAPID key pair locally using `npx web-push generate-vapid-keys`. Keep the private key in a secret manager. Use the uncompressed base64url public key and raw base64url private key. Keep this pair stable across releases.
3. Run `npx wrangler deploy`. Set both values via the prompts from `npx wrangler secret put PRIVATE_KEY` and `npx wrangler secret put PUBLIC_KEY`. Never put the private key in a client file or Git.
4. In pomodoro/index.html set pushConfig.endpoint to the deployed HTTPS Worker URL and pushConfig.publicKey to the public key. Bump cacheName in pomodoro/sw.js, commit the two app files, and publish through GitHub Pages.
5. On a test device, enable session alerts and opt in under Closed-app notifications. On iOS use the installed Home Screen app. Start a one-minute session and check for the scheduled status before closing. Test pause, reset, skip, disable, locked-screen delivery and notification clicks. Verify with an actual provider before announcing availability.

## Operations

Only the production origin is accepted by the browser CORS policy. Rate limits and a push-service host allowlist protect the public endpoint. Review quotas, abuse protections and privacy disclosures before activation. A pending alarm stores the subscription, session mode, deadline and revision. Cancellation clears subscription data and keeps a short-lived revision marker to reject stale requests. No tasks or listening history are submitted. A schedule needs internet access, as does cancellation. Provider and device delays are possible. The worker requests a five-minute delivery TTL.
