# Prompt for Making Your Own Island

Give the prompt below to an AI you have been working with, along with your papers, notes, or bibliography. It will write one file, `island-data.js`, which holds everything the page knows about the research.

To see your island, put that file in the same folder as `cber-atlas.html`, replacing the one that is there, and open the page. This works by double-click and on any website, and anyone you send the folder to will see your island. To look at a file without replacing anything, open the page and drop the file on it.

The file is plain text, so you can read it and correct it in any text editor. If the page reports a problem with it, paste the message back to the AI and ask for a corrected file.

---

Write one file, `island-data.js`, that represents my research field and recent results for a 3D interactive Research Atlas viewer. It has exactly this form:

```js
window.ISLAND_DATA = {
  "background": { ... },
  "foreground": { ... }
};
```

`background` holds what was known before: islands, classical theorems, open problems and goals. `foreground` holds the new work: results, new questions, manuscripts, techniques and the guided tour. Both parts are described below.

### Before You Write the File

Ask me these questions and wait for my answers:
1. Which 5 to 10 results matter most to me?
2. Which one to three goals or open problems is the work aimed at?
3. Who is the audience?
4. Which proofs has a person actually checked, and who?

If I have many papers, work in batches: first agree on the islands and the list of entries with me, then write the file. Reuse the same `id`s in every batch.

### Accuracy Rules
- Use only what is in my materials. If something is missing or unclear, leave the field out and list it under "Questions for me" after the file. Never guess a date, author, reference or verification level.
- Keep the hypotheses of every theorem, including any axioms beyond ZFC.
- Set `verification` to the weakest level you can support. `human_checked` requires that a person checked the proof. A proof written by an AI and read by nobody is `ai_unverified`, even if it looks right.
- Set `status` to `"proved"` only if the result is published, formalized or checked by a person. Otherwise use `"claimed"`.
- If a person is still checking a proof, or plans to, add `"human_check": {"state": "in_progress", "note": "Who is checking what"}` to the entry (`state` is `in_progress` or `planned`). Leave `verification` as it is until they finish.
- Use `resolves` only if the whole question is answered. Otherwise use `partial_resolves` and say in `note` which part.
- Use `blocks` only if one result rules another out, not when two results are merely in contrast.

### Making It Readable
- **Prominence must be scarce.** Give `strength_tier` 3 only to my headline results, at most 10 or 5% of entries, whichever is larger. Use 2 for results that answer a known problem or bear directly on one of my goals. Everything else is 1.
- **Merge small steps.** A lemma belongs in the entry for the theorem it serves, unless it is of interest by itself.
- **Balance the islands.** Use 4 to 8. If one holds more than about a third of all entries, split it.
- **Connect everything.** Every entry needs at least one edge, and each headline result needs an edge to the classical result or problem it builds on.
- **Do not duplicate** a classical theorem in two background entries.
- **Write for a mathematician outside the field.** Each headline result and goal needs a `short_title` (at most 40 characters) and a `summary` (two or three sentences, no unexplained notation).
- **Use `proof_traits` sparingly**, for at most a third of the results.

### General Rules
- Give me the whole of `island-data.js` as one file. If you can create files, create it under exactly this name. Otherwise use one code block. If it is too long for one reply, stop between two entries and continue exactly there when I say "continue".
- After `window.ISLAND_DATA =`, follow the rules of strict JSON: double quotes around every key and string, no comments, no trailing commas, no calculations or variables.
- Use LaTeX math wrapped in `$...$` (or `$$...$$`) inside `statement` and `title` strings where appropriate; write every LaTeX backslash twice, as in `"$\\mathbb{Z}$"`.
- Every `id` must be unique across both parts, and every `from`, `to`, `cluster`, `manuscript_id`, and `techniques` reference must match an existing `id`.
- **Leave the layout to the viewer unless I ask for a particular one.** If you omit `center`, `radius` and `pos`, it places and sizes the islands, spreads the entries over them, and joins the islands with bridges. If you do set positions, set `center` and `radius` for every island, keep `x` within `[-85, 85]` and `z` within `[-70, 70]`, and make neighbouring islands just touch.
- Use `YYYY-MM-DD` for all dates so the timeline slider works chronologically.

---

### Part 1: `background` (Baseline literature, islands, and open problems)

```json
{
  "continents": [
    {
      "accent": "#38bdf8",
      "id": "island_id_1",
      "name": "Island Name",
      "summary": "One-sentence overview of this research area."
    }
  ],
  "districts": [
    {
      "cluster": "island_id_1",
      "id": "dist_1",
      "name": "Sub-topic District Name"
    }
  ],
  "edges": [
    {
      "from": "bg_node_1",
      "note": "Brief explanation of the connection.",
      "to": "prob_1",
      "type": "motivates"
    }
  ],
  "goals": [
    {
      "node_id": "prob_1",
      "subproblems": []
    }
  ],
  "meta": {
    "baseline_sources": ["Key textbook or survey"],
    "domain": "Name of Research Field",
    "role": "background",
    "schema_version": "0.3",
    "snapshot_cutoff": "2026-12-01",
    "title": "Title Shown at the Top of the Page"
  },
  "primer": [
    {
      "term": "Key term",
      "text": "Definition in one or two plain sentences."
    }
  ],
  "nodes": [
    {
      "aliases": ["Short name or citation"],
      "cluster": "island_id_1",
      "horizon_tier": "bedrock",
      "id": "bg_node_1",
      "kind": "theorem",
      "reference": "Author (Year)",
      "statement": "Concise mathematical statement with $LaTeX$.",
      "status": "proved",
      "title": "Readable Landmark Title"
    },
    {
      "aliases": ["Problem 1.1"],
      "cluster": "island_id_1",
      "goal": true,
      "horizon_tier": "skyline",
      "id": "prob_1",
      "kind": "book_problem",
      "reference": "Book / Paper Reference",
      "short_title": "Short goal name",
      "statement": "Statement of the open problem.",
      "status": "open",
      "summary": "What is being asked and why it matters, for a mathematician outside the field.",
      "title": "Open Problem Title"
    }
  ]
}
```

**Allowed values in `background`:**
- `continents[].accent`: a different six-digit hex color for each island.
- `nodes[].kind`: `"book_problem"` (stone lectern with book), `"open_problem"`, `"theorem"` (stone cairn), `"tool"` (stone cairn).
- `nodes[].horizon_tier`: `"bedrock"` (on the island), `"distant_open"` (high soaring frigatebird), `"skyline"` (horizon cloud for major overarching goals).
- `nodes[].status`: `"open"`, `"proved"`.
- `edges[].type`: `"implies"`, `"motivates"`, `"partial_progress_on"`, `"relates_to"`, `"special_case_of"`.

---

### Part 2: `foreground` (Recent results, manuscripts, proof engines, and new open boundaries)

```json
{
  "edges": [
    {
      "from": "fg_res_1",
      "note": "How this result connects to the target node.",
      "to": "prob_1",
      "type": "resolves"
    }
  ],
  "manuscripts": [
    {
      "audience": "human",
      "authors": ["Author A", "Author B"],
      "date": "2026-12-15",
      "file": "preprint-filename-or-arxiv-id.pdf",
      "id": "ms_1",
      "role": "preprint",
      "title": "Full Manuscript Title",
      "verification": "human_checked"
    }
  ],
  "meta": {
    "role": "foreground",
    "schema_version": "0.3",
    "window": "Date range covered"
  },
  "nodes": [
    {
      "axioms": "ZFC",
      "cluster": "island_id_1",
      "date": "2026-12-15",
      "headline": "result_1",
      "horizon_tier": "frontier",
      "id": "fg_res_1",
      "kind": "result",
      "proof_traits": ["beautiful", "unifying"],
      "proofs": [
        {
          "audits": [
            {
              "auditor_manuscript": "ms_1",
              "verdict": "Optional referee/audit summary"
            }
          ],
          "drops_dependencies": ["Optional heavy black-box theorem eliminated"],
          "location": "Theorem 1.1",
          "manuscript_id": "ms_1",
          "techniques": ["tech_1"],
          "verification": "human_checked"
        }
      ],
      "short_title": "Short result name",
      "statement": "Concise statement of the new result.",
      "status": "proved",
      "strength_tier": 3,
      "summary": "What was proved and why it matters, for a mathematician outside the field.",
      "title": "New Result Title"
    },
    {
      "axioms": "ZFC",
      "cluster": "island_id_1",
      "date": "2026-12-16",
      "horizon_tier": "near_open",
      "id": "open_1",
      "kind": "open_boundary",
      "proofs": [],
      "statement": "Follow-up open question raised by the new work.",
      "status": "open",
      "strength_tier": 2,
      "title": "Open Problem: Short Question?"
    }
  ],
  "techniques": [
    {
      "color": "#38bdf8",
      "description": "One-sentence summary of this proof method or engine.",
      "id": "tech_1",
      "name": "Proof Engine Name"
    }
  ],
  "tour": [
    {
      "id": "goal_1",
      "kind": "goal",
      "node_ids": ["prob_1"],
      "order": 1,
      "summary": "Same text as the entry's summary.",
      "title": "Short goal name"
    },
    {
      "id": "result_1",
      "kind": "result",
      "node_ids": ["fg_res_1"],
      "order": 2,
      "summary": "Same text as the entry's summary.",
      "title": "Short result name"
    }
  ]
}
```

**Allowed values in `foreground`:**
- `nodes[].kind`: `"barrier"` (obstruction/no-go result), `"open_boundary"` (new open question), `"result"` (theorem/proposition), `"universal_target"` (universal test/reduction target).
- `nodes[].horizon_tier`: `"cliff"` (for barriers), `"focal_portal"` (for universal targets), `"frontier"` (for results), `"near_open"` (low-circling macaw for new open boundaries).
- `nodes[].status`: `"claimed"`, `"open"`, `"proved"`.
- `nodes[].strength_tier`: `1`, `2`, or `3` (higher = more prominent).
- `verification` (on manuscripts and proofs, controls bench/craft appearance):
  - `"lean_formalized"` (marble bench + laurel)
  - `"human_checked"` (oak bench + brass lantern)
  - `"ai_audited"` (cedar bench + teal marker)
  - `"ai_unverified"` (driftwood bench + fluttering pages)
  - `"email_claim"` (trail signpost)
- `nodes[].proof_traits` (optional array, adds matching visual landmarks):
  - `"beautiful"` (a steeper hill)
  - `"deep_machinery"` (ancient oak)
  - `"delicate"` (balanced river stones)
  - `"playful"` (iguana / turtle)
  - `"probabilistic"` (butterflies / fireflies)
  - `"surprising"` (treasure chest)
  - `"unifying"` (perched toucan)
- `edges[].type`: `"blocks"`, `"blocks_strategy"`, `"converges_with"`, `"depends_on"`, `"extends"`, `"generalizes"`, `"implies"`, `"open_boundary_of"`, `"partial_progress_on"`, `"partial_resolves"`, `"reduces_to_universal"`, `"reframes"`, `"relates_to"`, `"resolves"`, `"separates"`, `"strengthens"`.

**Optional extras, only if I ask for them:**
- In `background`: `"bridges": [["island_id_1", "island_id_2"]]` chooses which islands are joined, and `meta.search_hint` is the grey example text in the search box.
- In `background`, on every island: `"center": [x, z]` and `"radius"`; on any district or entry in either part: `"pos": [x, z]`.
- In `foreground`: `meta.timeline`, such as `[{"date": "2026-12-15", "label": "December"}]`, names the steps of the date slider (otherwise there is one step per date), and `meta.featured`, such as `{"fg_res_1": "One sentence on why"}`, chooses the results that get dolphins offshore.

**Fields for newcomers:**
- `goal`, `goals`: only for my main goals. Give each `horizon_tier: "skyline"`.
- `headline`: only on headline results. Its value is the `id` of that result's tour stop. Leave it off everything else.
- `tour`: 5 to 10 stops, in the order a newcomer should meet them, starting with a goal.
- `primer`: the 4 to 8 terms a newcomer needs, each defined using only earlier ones.

### Check Before You Finish

Check each of these and fix any failure, then report the counts to me:
1. The text after `window.ISLAND_DATA =` is valid JSON apart from the final semicolon, with every LaTeX backslash doubled.
2. All `id`s are unique, and every reference points to an existing `id`.
3. The number of entries at each `strength_tier`, on each island, and at each `verification` level.
4. No entry is without an edge.
5. No entry marked `"proved"` rests only on an `ai_unverified` or `email_claim` proof.

Now use the research materials I provide below to write `island-data.js`.
