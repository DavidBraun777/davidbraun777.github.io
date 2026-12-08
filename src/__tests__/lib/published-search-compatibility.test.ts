import { createHash } from 'node:crypto'
import { beforeAll, describe, expect, test } from 'vitest'
import { allSystems } from '@/data/systems'
import { buildSearchIndex } from '@/lib/search/build-index'
import { createProjectContent } from '@/lib/search/project-destinations'
import { searchContent } from '@/lib/search/search'
import type { SearchIndex } from '@/lib/search/types'

// Captured BEFORE the Sonar refactor from published master ba84b4d73d6f93a8af7622737cdc6c12998d2fa7.
// These compact digests cover complete values, including ordering, labels, ancestry
// and fallbacks. Update only after reviewing intentional content/URL changes;
// insertion-stability tests alone cannot establish compatibility with published links.
// Reviewed Time2Move editorial update on 2026-10-29 against b75e8c7e488a11fabdaa94f1aacbdace06afc91a:
// only Time2Move and its People's Connection experience reference changed. All
// unrelated records, nine other project manifests, and unrelated ranking values
// and relative order matched exactly. Major section/audit IDs remained; rewritten
// content-derived blocks intentionally changed, with evidence inside a disclosure.
// Reviewed the concise Time2Move revision on 2026-10-29 against bb0b88bacb3572c5b5cd519df042773fd0971c57:
// public technical/audit/screenshot evidence and its targets were intentionally
// removed. Only Time2Move records and its project manifest changed; all 581 other
// records, nine other project manifests, and unrelated ranking values/order match.
// Reviewed the subsequent ownership refinement against that captured concise
// working tree (index 81f642c62b7ab2a33bd40938ee0b0317688a4c83b4201c07a320903606736d44):
// five Time2Move records changed, including its six-technology stack and two
// section labels. Record identities/order and navigation targets stayed exact;
// all unrelated records, manifests and ranking values/order remained unchanged.
// Reviewed the concluded-engagement copy against the captured ownership working
// tree (index 7132c87043e734f4690e68870657b6827c12ff4725e87d336fa80aef1059e680):
// four Time2Move records and its experience reference changed. All destinations,
// manifests and ranked identities/scores/order stayed exact; snippets changed for
// four queries. The other 580 records and 16 query expectations stayed unchanged.
// Reviewed the bounded enhancement against the restored concise working tree on
// d73f923832859f88fee8ab0878fec32d7f1c7ee6 (index 6471cc84afbf7f313335d3caed8a78b972e83cef724a8bdf02525aa20c3cc3b3):
// LLC attribution changed one Time2Move record; architecture, review-pipeline and
// illustrative AI-lesson targets added three records. Every existing destination,
// all 581 unrelated records and nine other project manifests stayed exact. Four
// query expectations changed; unrelated ranked values/order and 16 queries did not.
// Final accuracy refinement names Pydantic validation and contact normalization
// in the architecture record only; all destinations and 20 ranked queries stayed exact.
// Reviewed the final editing pass against 087511bb5f0aad759b4f46e1c2edd6b1cde3985a:
// Time2Move's title, concise narrative and diagram text changed across its nine
// records. All record IDs/order and navigation targets remained exact; only the
// title breadcrumbs changed destination metadata. All 581 unrelated records,
// nine other project manifests and unrelated ranked values/order stayed exact.
// Five query expectations changed; the other 15 remain from the prior baseline.
// PR #154's merge repair replaces the stale four-workflow overview caption with
// the single-inquiry description. Record destinations and ranked queries stay exact.
// Reviewed the Matt Laur addition against master 292d35e. All 590 existing records
// and ten project manifests match in order and content. Only "Next.js" gains
// two Matt Laur results. Existing targets, scores and snippets remain intact.
// Reviewed ARK Landscaping against master 0299abd. Five project records were
// added and the homepage gained the Live client websites heading. All 595
// previous records retain their identities, destinations and relative order.
// All 11 existing project manifests and 20 ranked queries remain identical.
// Reviewed the portfolio and client-copy changes against master a4755af.
// Nine records changed and one obsolete Time2Move section was retired. The
// remaining 590 records match exactly. Every retained URL and anchor is stable.
// One Matt Laur section has a new label. Unrelated ranked results retain their
// scores, snippets and relative order across all sampled queries.
// Reviewed the homepage restoration against master 2c9a8fd. Only the home
// record changed. All 598 other records, every destination and project manifest,
// and all non-home ranked results remain identical across the 20 queries.
// Reviewed the evidence and editorial pass against master 2826fa9 on 2026-11-02.
// All 505 retained records preserve their hrefs and relative order; 355 retain
// their complete values. The 94 retired and 46 new records come from rewritten
// articles, removed capability scores, and unpublished/duplicate project proof.
// All 23 section URLs in the two rewritten articles remain valid. RAG's surviving
// method rows and cells retain their URLs; removed score/interpretation links
// resolve to visible comparison ancestors. Planned proof and generic editorial
// placeholders no longer publish search targets. Time2Move, Matt Laur, and ARK
// manifests stay exact, as do seven sampled queries. Other changed manifests
// reflect evidence labels and removal of generic unpublished sections.
// Reviewed the application-consistency update against master a718da8 on 2026-12-08.
// Five records changed: Research, Resumes, Urarina, Augsburg education, and the
// research CV. All 551 record identities/order, every destination and all project
// manifests stay exact. AI gains the Research overview; AI, ML and research
// snippets reflect the corrected copy. Existing scores/order and 17 other sampled
// queries remain unchanged.
function canonical(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonical)
  if (value && typeof value === 'object') return Object.fromEntries(
    Object.entries(value).sort(([a], [b]) => a.localeCompare(b, 'en')).map(([key, item]) => [key, canonical(item)])
  )
  return value
}
const digest = (value: unknown) => createHash('sha256').update(JSON.stringify(canonical(value))).digest('hex')
let index: SearchIndex
beforeAll(async () => { index = await buildSearchIndex() })

const queries = [
  ["BM25",2,"440da89ab9e5fe3da72653315846865e8edea43f0f7c1ca4263110b471279685"],
  ["RAGeATM BM25",3,"957260454bfbbe59d0de5c19b14fbe8c3b6ad1f8da67123a721e48abeb5cdeab"],
  ["RAGeATM",4,"8df1b0224dbebf587b46e9c80183efeb5ee5fe74c55215b8707e10388e272662"],
  ["Static embeddings",1,"7f69323d6d7b8b0e8cc97c8f7b28211cc36524277cde14abd4928c4ee87a65a1"],
  ["BM25 keyword",1,"f1586054eb7b9a219a9079d1a91d503e919864fc385d3a930d54fcde3efb34d6"],
  ["BM25 weak",1,"07974c6c00835b6b6125de33e7fae4406ed7d38e11fdc9d76a221e4d9efca211"],
  ["Time2Move",5,"32187ba37ad5969becb3e6c1f8a04d386ebc1dc20e1ffbc5c30b1cfba300105c"],
  ["property inquiry",1,"e7e822d9b3639aed62b3db76fa9b174e79706faa1d2863caac9f84f9331024c2"],
  ["work arrives unevenly",2,"838a2a186ddf11d069b795a3e58217b172fae0d517dffea6f1e1004ad3cbedc9"],
  ["AI",35,"69169164e5c23cf5410c983c45b14b88d106c6f7c64f442de6c41e2c56f90ea1"],
  ["ML",3,"961686f9c58eb0df13f0e9f7a8d6a374462db1d24cc72790d5d615386890281c"],
  ["Next.js",12,"3525345bcebc41134fd987d86f7bf0029f6745ef2c24664b6416f8cf9daf4b32"],
  ["Urarina",1,"8bd51e9b2651570c1fe0c8926a4124211740fbe9a23d48219c952d41a854e866"],
  ["VIFG",7,"dde44002c6ba93fa217d14f314a24c19f73a6b95d65933ea078b4a09eb4e1c35"],
  ["research",17,"ad3453945e8e921af4617c4efd920823f41f1e4564a83d0b2cd4623e3be7c65b"],
  ["semantic retrieval",2,"8fcaf82a1e9c9489d792d3982bdf10e7922b2b07de2b49877304f1bda68ab763"],
  ["automation workflow",14,"42d6f004d09197bf016ab7c80a430f4ee51e8fea3060c53b0acbfbbd2d50fedb"],
  ["data platform",10,"9c9c4de03b75afd0aeb28fea0ce171e11ae20d495d7c82182b9851c448842b6e"],
  ["north star",0,"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"],
  ["zzzz-no-match",0,"4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"],
] as const

describe('published search compatibility with ba84b4d and reviewed editorial updates', () => {
  test('preserves all public records, destinations and project target metadata', () => {
    expect(index.records).toHaveLength(551)
    expect(digest(index)).toBe('7e1f61806c15406782b4fd3e727a0a016444eb987af304604982098ba3830267')
    const inventory = index.records.map(record => ({ id: record.id, href: record.href, destination: record.destination, cells: record.cells }))
    expect(index.records.reduce((count, record) => count + Number(!!record.destination) + (record.cells?.length ?? 0), 0)).toBe(513)
    expect(digest(inventory)).toBe('c038b9bed6c9d9d70c0462d2e9be1d995c6c0ba33c4f6ff00f66a4a1be71dd1a')
    const projects = allSystems.map(system => ({ id: system.id, destinations: createProjectContent(system).destinations }))
    expect(digest(projects)).toBe('4c41ead1b27ba12f16fd1419cf0b92f0ccd21e0464bb48652dec82c4b410aeb4')
  })

  test.each(queries)('preserves ordered results, scores, selected targets and snippets for %s', (query, count, expected) => {
    const results = searchContent(index.records, query).map(result => ({
      id: result.record.id, href: result.record.href, destination: result.record.destination,
      score: result.score, snippet: result.snippet,
    }))
    expect(results).toHaveLength(count)
    expect(digest(results)).toBe(expected)
  })
})
