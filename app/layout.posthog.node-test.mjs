import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const layout = readFileSync(new URL("./layout.tsx", import.meta.url), "utf8");

const INIT =
  'posthog.init("phc_LJWZz9uB1AvuD3xqw4dqrtQA9NJMkDLxbznYaKKNC3z",{api_host:"https://us.i.posthog.com",person_profiles:"identified_only",session_recording:{maskAllInputs:true}})';

test("PostHog se carga una sola vez en el layout raíz", () => {
  assert.equal((layout.match(/id="posthog"/g) ?? []).length, 1);
  assert.match(layout, /from "next\/script"/);
  assert.match(layout, /strategy="afterInteractive"/);
  assert.equal((layout.match(/posthog\.init\(/g) ?? []).length, 1);
  assert.ok(layout.includes(INIT));
  assert.match(layout, /\/static\/array\.js/);
  assert.doesNotMatch(layout, /posthog-js/);
});
