import { existsSync, readFileSync } from "node:fs"
import assert from "node:assert/strict"

const routes = ["/","/explore/","/speaking-lab/","/community/","/partners/","/projects/","/immersion/","/founders/","/hackathon/"]
let checked = 0
for (const route of routes) {
  const html = readFileSync("out" + route + "index.html", "utf8")
  assert.equal(html.match(/<h1[ >]/g)?.length,1, route + " needs one main heading")
  assert.ok(!html.includes("BREEZE_TOKEN"))
  for (const [,link] of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
    const [path,fragment] = link.split("#")
    const dest = "out" + (path || route).split("?")[0]
    const file = dest.endsWith("/") ? dest + "index.html" : dest
    assert.ok(existsSync(file), route + " has a missing file at " + link)
    if (fragment) assert.ok(readFileSync(file, "utf8").includes('id="' + fragment + '"'), "Missing " + link)
    checked++
  }
  if (route === "/explore/") assert.equal(html.match(/<article /g)?.length,16)
  assert.ok(html.includes('id="main"') && html.includes('href="#main"'))
  assert.ok(html.includes("2026-12-22"))
  if (route === "/") {
    assert.ok(html.includes("https://interactup.in/#announcements") && html.includes("May 2026"))
    assert.ok(html.includes("6,000+") && html.includes("45+"))
  }
  if (route === "/community/") {
    assert.ok(html.includes("Remix Speaker design") && html.includes("interactup-speaker-1.png"))
    assert.ok(html.includes("https://interactup.in/#nutrients"))
  }
  if (route === "/hackathon/") {
    assert.ok(html.includes("2026-12-31T00:00:00+05:30"))
    assert.ok(html.includes("interactup-nexus-national-hackathon-interactup-1828645"))
    assert.equal(html.match(/type="checkbox"/g)?.length,7)
  }
  if (route === "/immersion/") {
    assert.ok(html.includes("₹1,20,000") && html.includes("https://interactup.in/immersion.html#simulations"))
    assert.equal(html.match(/<option /g)?.length,10)
  }
}
assert.ok(!existsSync("out/responsive-test.html"))
console.log("Validated", routes.length, "routes and", checked, "internal references.")
