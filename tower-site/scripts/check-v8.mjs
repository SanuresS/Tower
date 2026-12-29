// Run from tower-site with Node 24.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { cities } from "../data/cities.ts";
import { creatures } from "../data/bestiary.ts";
import { factions } from "../data/factions.ts";
import { loreSections, terminology } from "../data/lore.ts";
import { towerSections, sectionGroups, towerZones } from "../data/tower.ts";
import chronology from "../data/chronology.json" with { type: "json" };
import archives from "../data/archives.json" with { type: "json" };
import economy from "../data/economy.json" with { type: "json" };

const ids = list => new Set(list.map(item => item.id));
for (const list of [cities, creatures, factions, towerSections, loreSections]) {
  assert.equal(ids(list).size, list.length);
}
assert.deepEqual([cities.length, creatures.length, towerSections.length, chronology.length, economy.coins.length], [55,38,27,34,9]);
for (const f of factions) {
  assert.equal(Boolean(f.hasArchive), Object.hasOwn(archives,f.id), f.id);
  for (const id of f.cityIds) assert(ids(cities).has(id),id);
  for (const item of f.protectedCommunities ?? []) if (item.id) assert(ids(cities).has(item.id),item.id);
  for (const rel of f.relations ?? []) assert(Object.hasOwn(archives,rel.targetId),rel.target);
}
for (const item of [...loreSections,...terminology]) {
  for (const id of item.relatedFactions ?? []) assert(ids(factions).has(id),id);
  for (const id of item.relatedCreatures ?? []) assert(ids(creatures).has(id),id);
  if (item.relatedTowerZone) assert(ids(towerZones).has(item.relatedTowerZone));
}
for (const e of chronology) if (e.owner) assert(Object.hasOwn(archives,e.owner));
for (const s of towerSections) assert(ids(sectionGroups).has(s.zone),s.id);
for (const c of cities) {
  assert.equal(c.religions.reduce((sum,r) => sum+r.percent,0),100,c.id);
  if (c.factionId !== "independent") {
    const f = factions.find(x => x.id === c.factionId);
    assert(f.cityIds.includes(c.id) || f.protectedCommunities?.some(x=>x.id===c.id),c.id);
  }
}
const rows = readFileSync("../Бащня_v8.md","utf8").split('## Элементы быта')[0].split(/\r?\n/).filter(s=>s.startsWith("|")).map(s=>s.split("|").slice(1,-1).map(t=>t.trim()));
const metrics = rows.filter(r=>r.length===4 && /^\d+$/.test(r[1]));
const documented = cities.filter(c=>!c.estimated);
assert.deepEqual(cities.filter(c=>c.estimated).map(c=>c.id),["tatkabat","sarta"]);
assert.equal(metrics.length,documented.length);
for (const c of documented) {
  const name = c.name.replaceAll("́","");
  const row = metrics.find(r=>r[0].replaceAll("́","")===name);
  assert.deepEqual(row.slice(1).map(Number),[c.religiosity,c.powerStability,c.crimeLevel],c.id);
}
const encounters = rows.filter(r=>r.length===6 && r[2].endsWith("/5"));
for (const c of creatures) {
  if(c.image) assert(existsSync("public"+c.image),c.id);
  const row=encounters.find(r=>r[0].replaceAll("<br>",". ")===c.classification && r[2]===c.dangerLevel+"/5" && r.slice(3).join()===Object.values(c.encounter).join());
  assert(row,c.id);
  encounters.splice(encounters.indexOf(row),1);
}
assert.equal(encounters.length,0);
console.log("v8 OK");

