// The data behind the island. Everything the page knows about the research is in this file.
// Keep it in the same folder as the page. You can edit it in any text editor and reload the page.
//
//   background   what was known before: the islands ("continents"), their districts, the bridges,
//                the main goals, the primer, and the classical theorems and open problems ("nodes")
//   foreground   the new work: the guided tour, the results and new questions ("nodes"),
//                the manuscripts, and the techniques
//   edges        in both parts: how one entry bears on another
//
// In any text, write every LaTeX backslash twice, as in "$\\Sigma^1_2$".
window.ISLAND_DATA = {
  "background": {
    "meta": {
      "baseline_sources": [
        "A. S. Kechris, The Theory of Countable Borel Equivalence Relations (CUP 2024/2025)",
        "Selected baseline literature through Dec 2026 (incl. KST, Gao, Miller, Tserunyan-Tucker-Drob)"
      ],
      "domain": "Countable Borel Equivalence Relations (CBERs)",
      "role": "background",
      "schema_version": "0.3",
      "snapshot_cutoff": "2026-12-13",
      "title": "CBER Research Atlas",
      "search_hint": "e.g. HDRT, 8.48, 3.34, Steifer, Kalton..."
    },
    "continents": [
      {
        "accent": "#38bdf8",
        "center": [0, -18],
        "color": "#0f2942",
        "id": "amenability_hyperfiniteness",
        "name": "Amenability, Width & Hyperfiniteness",
        "radius": 31,
        "summary": "Finite approximations, density/summable ideals, bounded-width strata, solvable actions, and the hyperfiniteness-vs-amenability frontier."
      },
      {
        "accent": "#f59e0b",
        "center": [-32, -2],
        "color": "#332211",
        "id": "e0_successors",
        "name": "E_0-Successors, Expansion & Bases",
        "radius": 24,
        "summary": "Lossless expanders, random lifts, explicit shift & geometric successors, solid ergodicity, von Neumann bases, and anti-basis obstructions."
      },
      {
        "accent": "#a78bfa",
        "center": [-24, 28],
        "color": "#231942",
        "id": "polish_quotients",
        "name": "Polish Groups, Quotients & Model Theory",
        "radius": 18,
        "summary": "Quotient Borel isomorphisms, non-locally compact Polish groups with essentially countable actions, countable sections, and first-order isomorphism degrees."
      },
      {
        "accent": "#2dd4bf",
        "center": [-56, 36],
        "color": "#113336",
        "id": "projective_hierarchies",
        "name": "Projective Hierarchies & Higher Dichotomies",
        "radius": 23,
        "summary": "Higher-projective G_0 dichotomies, uniform sequential local coloring, ordinal reflection, continuous one-class obstructions, and Ulm-type classification."
      },
      {
        "accent": "#34d399",
        "center": [30, -2],
        "color": "#0e2f26",
        "id": "treeability_structurability",
        "name": "Treeability, Finite Index & Structurability",
        "radius": 20,
        "summary": "Finite-index extensions of treeable and essentially free CBERs, measure treeability, simplicial C_n-structurability, and L_{omega_1,omega} characterizations."
      },
      {
        "accent": "#f472b6",
        "center": [16, 26],
        "color": "#38142b",
        "id": "turing_boundedness",
        "name": "Turing Degrees, Boundedness & Realizations",
        "radius": 22,
        "summary": "Non-universality and non-Borel-boundedness of Turing equivalence, cone localization, universal amenable tests, recursive isomorphism, and compact realizations."
      }
    ],
    "districts": [
      {
        "cluster": "amenability_hyperfiniteness",
        "id": "dist_amen_defects",
        "name": "Uniform & Intrinsic Defects",
        "pos": [-14, -31]
      },
      {
        "cluster": "amenability_hyperfiniteness",
        "id": "dist_amen_fibers",
        "name": "Hyperfinite Fibers & Pi^1_2 Hardness",
        "pos": [-5, -27]
      },
      {
        "cluster": "amenability_hyperfiniteness",
        "id": "dist_amen_lotteries",
        "name": "Lotteries, Property A & Covers",
        "pos": [-14, -12]
      },
      {
        "cluster": "amenability_hyperfiniteness",
        "id": "dist_amen_tests",
        "name": "Universal Tests & Cyclic Models",
        "pos": [4, -7]
      },
      {
        "cluster": "amenability_hyperfiniteness",
        "id": "dist_amen_width",
        "name": "Finite Width, Cocycles & Unions",
        "pos": [18, -19]
      },
      {
        "cluster": "e0_successors",
        "id": "dist_e0_antibasis",
        "name": "Anti-Basis & E_2 / l^1 Obstructions",
        "pos": [-42, 10]
      },
      {
        "cluster": "e0_successors",
        "id": "dist_e0_forcing",
        "name": "Amenable Successor Forcing & Kernels",
        "pos": [-24, -14]
      },
      {
        "cluster": "e0_successors",
        "id": "dist_e0_lossless",
        "name": "Lossless Lifts & Finite Covers",
        "pos": [-34, -4]
      },
      {
        "cluster": "e0_successors",
        "id": "dist_e0_shifts",
        "name": "Binary & Biased-Coin Shifts",
        "pos": [-30, 14]
      },
      {
        "cluster": "e0_successors",
        "id": "dist_e0_vn",
        "name": "von Neumann & Mixing Bases",
        "pos": [-20, 4]
      },
      {
        "cluster": "polish_quotients",
        "id": "dist_pol_fo",
        "name": "First-Order Theories & Sections",
        "pos": [-16, 32]
      },
      {
        "cluster": "polish_quotients",
        "id": "dist_pol_groups",
        "name": "Quotient Isomorphism & Kalton Groups",
        "pos": [-30, 27]
      },
      {
        "cluster": "projective_hierarchies",
        "id": "dist_ph_conflicts",
        "name": "Analytic Search & Diagram Reflection",
        "pos": [-41, 34]
      },
      {
        "cluster": "projective_hierarchies",
        "id": "dist_ph_local",
        "name": "Local Coloring & Sequential Ranks",
        "pos": [-63, 41]
      },
      {
        "cluster": "projective_hierarchies",
        "id": "dist_ph_ulm",
        "name": "First-Limit & Transfinite Ulm",
        "pos": [-56, 26]
      },
      {
        "cluster": "treeability_structurability",
        "id": "dist_tree_fi",
        "name": "Finite-Index Treeability & Cost",
        "pos": [26, -8]
      },
      {
        "cluster": "treeability_structurability",
        "id": "dist_tree_struct",
        "name": "Structurability, Simplicial & HDRT",
        "pos": [38, 4]
      },
      {
        "cluster": "turing_boundedness",
        "id": "dist_tur_bb",
        "name": "Borel Boundedness & Cardinals",
        "pos": [6, 21]
      },
      {
        "cluster": "turing_boundedness",
        "id": "dist_tur_real",
        "name": "Steifer, Rec. Isomorphism & Compactness",
        "pos": [26, 28]
      },
      {
        "cluster": "turing_boundedness",
        "id": "dist_tur_split",
        "name": "Splitting Degrees & Thompson Tests",
        "pos": [12, 15]
      }
    ],
    "bridges": [
      [
        "amenability_hyperfiniteness",
        "e0_successors"
      ],
      [
        "amenability_hyperfiniteness",
        "treeability_structurability"
      ],
      [
        "amenability_hyperfiniteness",
        "turing_boundedness"
      ],
      [
        "e0_successors",
        "polish_quotients"
      ],
      [
        "e0_successors",
        "projective_hierarchies"
      ],
      [
        "polish_quotients",
        "projective_hierarchies"
      ],
      [
        "polish_quotients",
        "turing_boundedness"
      ],
      [
        "treeability_structurability",
        "turing_boundedness"
      ]
    ],
    "goals": [
      {
        "node_id": "prob_hyp_vs_amen",
        "subproblems": [
          "prob_cber_union",
          "prob_hf_over_hf",
          "prob_kechris_8_32",
          "open_amen_finite_width",
          "open_w2_implies_h",
          "open_bb_amen_hf",
          "open_hfq01_amenable_satisfies_p",
          "open_adq10_hhf_z_star_z",
          "open_hhf_from_lupini_obstruction"
        ]
      },
      {
        "node_id": "goal_g0_dichotomies",
        "subproblems": [
          "open_ulm_dichotomies",
          "open_q10a_dual_first_limit",
          "open_q10e_higher_difference_levels"
        ]
      }
    ],
    "primer": [
      {
        "term": "Countable Borel equivalence relation",
        "text": "A Borel equivalence relation on a standard Borel space, all of whose classes are countable. Orbit relations of Borel actions of countable groups are exactly these."
      },
      {
        "term": "Borel reducibility, $E \\le_B F$",
        "text": "There is a Borel map $f$ with $x \\mathrel{E} y$ exactly when $f(x) \\mathrel{F} f(y)$. Then classifying points up to $E$ is no harder than classifying points up to $F$."
      },
      {
        "term": "$E_0$",
        "text": "Two infinite binary sequences are related when they agree from some point on. It is the simplest relation that is not smooth, meaning that its classes cannot be labelled by real numbers in a Borel way."
      },
      {
        "term": "Hyperfinite",
        "text": "An increasing union of countably many Borel equivalence relations with finite classes. Up to Borel reducibility, these are the countable relations no more complicated than $E_0$."
      },
      {
        "term": "Treeable",
        "text": "The classes can be made into connected graphs without cycles, all at once and in a Borel way. Free Borel actions of free groups give examples."
      },
      {
        "term": "$\\mathbb{G}_0$",
        "text": "A particular graph without cycles on the infinite binary sequences. It has no countable Borel coloring, and it is the canonical obstacle to having one."
      },
      {
        "term": "Successor of $E_0$",
        "text": "A relation strictly above $E_0$ with nothing strictly between the two."
      }
    ],
    "nodes": [
      {
        "id": "bg_bc19_cgvtvh26",
        "title": "Strong Convergence of Random Lifts",
        "kind": "tool",
        "status": "proved",
        "cluster": "e0_successors",
        "statement": "Strong convergence for matrix-valued polynomials of random permutations and stable representations of $\\mathrm{Sym}(k)$.",
        "aliases": [
          "Bordenave-Collins",
          "CGVTvH26"
        ],
        "horizon_tier": "bedrock",
        "pos": [-46, 2],
        "reference": "Bordenave-Collins (2019); Chen-Garza-Vargas-Tropp-van Handel (2026)"
      },
      {
        "id": "bg_bgh19",
        "title": "Edge-Vertex Entropy Inequality",
        "kind": "tool",
        "status": "proved",
        "cluster": "e0_successors",
        "statement": "Edge-vertex mutual-information vs. vertex-entropy inequality for factors of i.i.d. on $d$-regular trees.",
        "aliases": ["BGH19"],
        "horizon_tier": "bedrock",
        "pos": [-42, -10],
        "reference": "Backhausz-Gerencser-Harangi (2019)"
      },
      {
        "id": "bg_bj07",
        "title": "Boykin-Jackson Borel Boundedness Criterion",
        "kind": "theorem",
        "status": "proved",
        "cluster": "amenability_hyperfiniteness",
        "statement": "Every Borel-bounded increasing union of hyperfinite CBERs is hyperfinite.",
        "aliases": ["Boykin-Jackson"],
        "horizon_tier": "bedrock",
        "pos": [4, -10],
        "reference": "Boykin-Jackson (2007)"
      },
      {
        "id": "bg_cjmstd23",
        "title": "Finite Borel Asymptotic Dimension => Hyperfinite",
        "kind": "theorem",
        "status": "proved",
        "cluster": "e0_successors",
        "statement": "A proper Borel extended metric space with finite Borel asymptotic dimension generates a hyperfinite CBER.",
        "aliases": ["CJM+23"],
        "horizon_tier": "bedrock",
        "pos": [-22, -12],
        "reference": "Conley-Jackson-Marks-Seward-Tucker-Drob (2023)"
      },
      {
        "id": "bg_cm17",
        "title": "Conley-Miller Measure Reducibility Theory",
        "kind": "theorem",
        "status": "proved",
        "cluster": "e0_successors",
        "statement": "Measure reducibility theory, uncountability of non-measure-hyperfinite bases, projective separability, and the Proposition 2.4.2 successor criterion.",
        "aliases": ["Conley-Miller"],
        "horizon_tier": "bedrock",
        "pos": [-36, 8],
        "reference": "Conley-Miller (Ann. of Math. 2017; Israel J. Math. 2017)"
      },
      {
        "id": "bg_cs17",
        "title": "Borel Non-Domination",
        "kind": "tool",
        "status": "proved",
        "cluster": "amenability_hyperfiniteness",
        "statement": "Defines Borel non-domination and cardinal-characteristic properties of CBERs.",
        "aliases": ["Coskey-Schneider"],
        "horizon_tier": "bedrock",
        "pos": [10, -14],
        "reference": "Coskey-Schneider (2017)"
      },
      {
        "id": "bg_djk94_hkl90",
        "title": "Glimm-Effros Dichotomy & Universality of $E_0$",
        "kind": "theorem",
        "status": "proved",
        "cluster": "e0_successors",
        "statement": "Glimm-Effros dichotomy for $E_0$ and universality of $E_0$ among hyperfinite CBERs.",
        "aliases": [
          "DJK94",
          "HKL90"
        ],
        "horizon_tier": "bedrock",
        "pos": [-28, -14],
        "reference": "Harrington-Kechris-Louveau (1990); Dougherty-Jackson-Kechris (1994)"
      },
      {
        "id": "bg_et24",
        "title": "Elek-Timar Uniform Borel Amenability",
        "kind": "theorem",
        "status": "proved",
        "cluster": "amenability_hyperfiniteness",
        "statement": "Uniform and strict Borel amenability, finite partition constructions, and Question 7.2 on relaxations of randomized hyperfiniteness.",
        "aliases": ["Elek-Timar"],
        "horizon_tier": "bedrock",
        "pos": [-10, -24],
        "reference": "Elek-Timar (arXiv:2408.12565v5, 2024/2026)"
      },
      {
        "id": "bg_fsv24_hhf_complexity",
        "title": "Frisch-Shinko-Vidnyanszky $\\boldsymbol{\\Sigma}^1_2$-Hardness Criterion",
        "kind": "theorem",
        "status": "proved",
        "cluster": "amenability_hyperfiniteness",
        "statement": "If some countable increasing union of hyperfinite CBERs is not hyperfinite ($\\mathsf{HHF} \\neq \\mathsf{HF}$), then the set of codes of hyperfinite CBERs is $\\boldsymbol{\\Sigma}^1_2$-complete (via a general $\\boldsymbol{\\Sigma}^1_2$-hardness criterion for Borel homomorphisms).",
        "aliases": [
          "FSV",
          "arXiv:2409.16445"
        ],
        "horizon_tier": "bedrock",
        "pos": [10, -32],
        "reference": "J. Frisch, F. Shinko, and Z. Vidnyanszky (arXiv:2409.16445, 2024)"
      },
      {
        "id": "bg_gab00_km04",
        "title": "Cost of Treeings & Compression Formula",
        "kind": "theorem",
        "status": "proved",
        "cluster": "treeability_structurability",
        "statement": "Cost of treeings and compression formula under stable orbit equivalence.",
        "aliases": [
          "Gaboriau",
          "KM04"
        ],
        "horizon_tier": "bedrock",
        "pos": [22, -8],
        "reference": "Gaboriau (2000); Kechris-Miller (2004)"
      },
      {
        "id": "bg_hjorth_kechris_ulm",
        "title": "Hjorth-Kechris Ulm-Type Classification",
        "kind": "theorem",
        "status": "proved",
        "cluster": "projective_hierarchies",
        "statement": "Classical Ulm-type classification of countable structures and equivalence relations by marked countable wellorders, forming the baseline for higher-projective difference-hierarchy dichotomies.",
        "aliases": ["Hjorth-Kechris Ulm"],
        "horizon_tier": "bedrock",
        "pos": [-56, 22],
        "reference": "Hjorth-Kechris (1995/2001)"
      },
      {
        "id": "bg_kl97_hypersmooth",
        "title": "Kechris-Louveau Classification of Hypersmooth Relations",
        "kind": "theorem",
        "status": "proved",
        "cluster": "amenability_hyperfiniteness",
        "statement": "A Borel equivalence relation is hypersmooth iff it is Borel reducible to $E_1$, and up to Borel bireducibility $E_0$ and $E_1$ are the only non-smooth hypersmooth relations.",
        "aliases": [
          "KL97",
          "Kechris-Louveau"
        ],
        "horizon_tier": "bedrock",
        "pos": [12, -28],
        "reference": "A. S. Kechris and A. Louveau (J. Amer. Math. Soc. 1997)"
      },
      {
        "id": "bg_kst99_g0",
        "title": "Kechris-Solecki-Todorcevic $G_0$ Dichotomy",
        "kind": "theorem",
        "status": "proved",
        "cluster": "projective_hierarchies",
        "statement": "An analytic graph on a Polish space either has countable Borel chromatic number or admits a continuous homomorphism from $\\mathbb{G}_0$.",
        "aliases": [
          "KST99",
          "G_0 Dichotomy"
        ],
        "horizon_tier": "bedrock",
        "pos": [-58, 32],
        "reference": "Kechris-Solecki-Todorcevic (1999)"
      },
      {
        "id": "bg_martin_det",
        "title": "Martin's Borel & $\\alpha\\text{-}\\boldsymbol{\\Pi}^1_1$ Determinacy",
        "kind": "theorem",
        "status": "proved",
        "cluster": "projective_hierarchies",
        "statement": "Borel determinacy in $\\mathrm{ZFC}$, and $\\alpha\\text{-}\\boldsymbol{\\Pi}^1_1$ determinacy for all $\\alpha < \\omega^2$ from analytic determinacy ($x^\\#$ for all reals).",
        "aliases": ["Martin Determinacy"],
        "horizon_tier": "bedrock",
        "pos": [-60, 22],
        "reference": "D. A. Martin (1970/1975)"
      },
      {
        "id": "bg_nv26",
        "title": "Naryshkin-Vaccaro Hyper-u-Amenability Theorem",
        "kind": "theorem",
        "status": "proved",
        "cluster": "amenability_hyperfiniteness",
        "statement": "Every hyper-u-amenable treeable CBER is hyperfinite; partial orientation criterion for finite Borel asymptotic dimension on forests.",
        "aliases": ["Naryshkin-Vaccaro"],
        "horizon_tier": "bedrock",
        "pos": [-12, -16],
        "reference": "Naryshkin-Vaccaro (Forum Math. Sigma 2026)"
      },
      {
        "id": "bg_s26",
        "title": "Measure Hyperfiniteness <=> Borel Amenability",
        "kind": "theorem",
        "status": "proved",
        "cluster": "amenability_hyperfiniteness",
        "statement": "A CBER is measure-hyperfinite iff it is Borel amenable, and $\\alpha$-amenability collapses to Borel amenability for all countable $\\alpha \\ge 1$.",
        "aliases": ["Slutsky Hexagon"],
        "horizon_tier": "bedrock",
        "pos": [-2, -26],
        "reference": "K. Slutsky (organizer, hexagon:2612.00062v1, Dec 1, 2026)"
      },
      {
        "id": "bg_silver_hkl",
        "title": "Silver & Glimm-Effros ($\\mathbb{E}_0$) Dichotomies",
        "kind": "theorem",
        "status": "proved",
        "cluster": "projective_hierarchies",
        "statement": "Coanalytic equivalence relations have either countably many or perfectly many classes (Silver), and Borel equivalence relations are either smooth or continuously embed $\\mathbb{E}_0$ (HKL).",
        "aliases": [
          "Silver80",
          "HKL90"
        ],
        "horizon_tier": "bedrock",
        "pos": [-52, 28],
        "reference": "Silver (1980); Harrington-Kechris-Louveau (1990)"
      },
      {
        "id": "bg_ttd26_antitree",
        "title": "Amenable Subrelations of Treeable CBERs & Anti-Treeability",
        "kind": "theorem",
        "status": "proved",
        "cluster": "treeability_structurability",
        "statement": "Structural theory of amenable subrelations of treeable CBERs with applications to anti-treeability.",
        "aliases": [
          "Tserunyan-Tucker-Drob 2026",
          "arXiv:2610.32038"
        ],
        "horizon_tier": "bedrock",
        "pos": [27, -14],
        "reference": "A. Tserunyan and R. Tucker-Drob (arXiv:2610.32038v2, Oct/Nov 2026)"
      },
      {
        "id": "bg_zhu17_higher_sharps",
        "title": "Zhu Higher-Sharp & Higher Kechris-Martin Theory",
        "kind": "tool",
        "status": "proved",
        "cluster": "projective_hierarchies",
        "statement": "Higher-sharp companion theorems, higher-level Kechris-Martin closure, and ordinal representations for projective levels via EM blueprints and inner models.",
        "aliases": [
          "Zhu17",
          "Higher Sharps"
        ],
        "horizon_tier": "bedrock",
        "pos": [-64, 28],
        "reference": "Y. Zhu (arXiv:1706.00661, arXiv:1706.00660, 2017)"
      },
      {
        "id": "prob_cber_union",
        "title": "Increasing Union Problem",
        "kind": "open_problem",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "statement": "Is every countable increasing union of hyperfinite CBERs hyperfinite?",
        "aliases": ["Increasing Union Problem"],
        "horizon_tier": "skyline",
        "pos": [6, -30],
        "reference": "Classical / DJK94"
      },
      {
        "id": "prob_cm17_successor",
        "title": "Conley-Miller $E_0$-Successor Question",
        "kind": "open_problem",
        "status": "open",
        "cluster": "e0_successors",
        "statement": "Does there exist an immediate successor of $E_0$ under measure reducibility (or Borel reducibility)?",
        "aliases": ["CM17 Successor Question"],
        "horizon_tier": "bedrock",
        "pos": [-34, -8],
        "reference": "Conley-Miller (2017)"
      },
      {
        "id": "prob_et24_q72_1",
        "title": "Elek-Timar Question 7.2 (Part 1)",
        "kind": "open_problem",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "statement": "Is strict Borel amenability (u-amenability) equivalent to the first relaxation of randomized hyperfiniteness?",
        "aliases": ["ET24 Q7.2 (1)"],
        "horizon_tier": "bedrock",
        "pos": [-14, -20],
        "reference": "Elek-Timar (2024/2026, Q7.2 part 1)"
      },
      {
        "id": "prob_et24_q72_2",
        "title": "Elek-Timar Question 7.2 (Part 2)",
        "kind": "open_problem",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "statement": "Does Borel amenability imply almost-sure randomized coalescence (second relaxation of randomized hyperfiniteness)?",
        "aliases": ["ET24 Q7.2 (2)"],
        "horizon_tier": "bedrock",
        "pos": [-6, -20],
        "reference": "Elek-Timar (2024/2026, Q7.2 part 2)"
      },
      {
        "id": "prob_gao_min_subshift",
        "title": "Gao's Question: Conjugacy of Minimal Subshifts",
        "kind": "open_problem",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "statement": "Is topological conjugacy on minimal subshifts (in particular, of finite rank) a hyperfinite equivalence relation?",
        "aliases": ["Gao finite-rank conjugacy"],
        "horizon_tier": "bedrock",
        "pos": [18, -20],
        "reference": "S. Gao (conjugacy complexity of minimal subshifts)"
      },
      {
        "id": "prob_hdrt",
        "title": "Homogeneous Dual Ramsey Theorem",
        "kind": "open_problem",
        "status": "open",
        "cluster": "treeability_structurability",
        "statement": "For positive integers $k, \\ell, m$ with $k \\mid m$, does there exist $N$ such that every $\\ell$-coloring of the $k$-equipartitions of $N$ admits an $m$-equipartition whose $k$-coarsenings are monochromatic?",
        "aliases": ["HDRT"],
        "horizon_tier": "bedrock",
        "pos": [41, 9],
        "reference": "Kechris-Sokic-Todorcevic (Problem 7.3; Problem 5.24 of Bodirsky-Bodor; external benchmark)"
      },
      {
        "id": "prob_hyp_vs_amen",
        "title": "Hyperfiniteness vs. Amenability",
        "short_title": "Is hyperfinite the same as amenable?",
        "kind": "open_problem",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "statement": "Is every Borel amenable (equivalently, measure-hyperfinite) CBER hyperfinite?",
        "summary": "Hyperfinite relations are the ones built up from finite pieces, and all of them are amenable. The central open question is whether the converse holds. Two special cases are open as well. Must an increasing union of hyperfinite relations be hyperfinite? And must a relation be hyperfinite if its classes can be ordered, in a Borel way, like subsets of $\\mathbb{Z}\\times\\mathbb{Z}$ with the lexicographic order?",
        "aliases": [
          "Amenable vs. Hyperfinite",
          "Weiss Question"
        ],
        "horizon_tier": "skyline",
        "pos": [-4, -34],
        "reference": "Classical / Kechris CBER Book",
        "goal": true,
        "importance": 1
      },
      {
        "id": "prob_kechris_10_31",
        "title": "Problem 10.31: Downward Closure of $\\mathcal{C}_n$-Structurability",
        "kind": "book_problem",
        "status": "open",
        "cluster": "treeability_structurability",
        "statement": "If $F$ is $\\mathcal{C}_n$-structurable ($n \\ge 2$) and $E \\sqsubseteq_B F$, is $E$ also $\\mathcal{C}_n$-structurable?",
        "aliases": [
          "Ch. 15",
          "Problem 10.31"
        ],
        "horizon_tier": "bedrock",
        "pos": [36, -4],
        "reference": "Kechris CBER Book, Problem 10.31 (Ch. 15, p. 430)"
      },
      {
        "id": "prob_kechris_10_7",
        "title": "Problem 10.7: Finite-Index Extensions of Treeable CBERs",
        "kind": "book_problem",
        "status": "open",
        "cluster": "treeability_structurability",
        "statement": "Jackson-Kechris-Louveau question: if $E \\subseteq F$ is treeable of finite index, must $F$ be treeable?",
        "aliases": [
          "Ch. 13",
          "Problem 10.7"
        ],
        "horizon_tier": "bedrock",
        "pos": [24, -12],
        "reference": "Kechris CBER Book, Problem 10.7 (Ch. 13, p. 350)"
      },
      {
        "id": "prob_kechris_10_9",
        "title": "Problem 10.9: Measure Treeability & Finite Index",
        "kind": "book_problem",
        "status": "open",
        "cluster": "treeability_structurability",
        "statement": "(i) Is every measure-treeable CBER treeable? (ii) Does the finite-index theorem hold for $\\mu$-treeability?",
        "aliases": [
          "Ch. 14",
          "Problem 10.9"
        ],
        "horizon_tier": "bedrock",
        "pos": [30, -10],
        "reference": "Kechris CBER Book, Problem 10.9 (Ch. 14, p. 376)"
      },
      {
        "id": "prob_kechris_11_4",
        "title": "Problem 11.4: Finite-Index Extensions of Essentially Free CBERs",
        "kind": "book_problem",
        "status": "open",
        "cluster": "treeability_structurability",
        "statement": "If $E \\subseteq F$ has finite index and $E$ is essentially free, must $F$ be essentially free?",
        "aliases": [
          "Ch. 16",
          "Problem 11.4"
        ],
        "horizon_tier": "bedrock",
        "pos": [24, 2],
        "reference": "Kechris CBER Book, Problem 11.4 (Ch. 16, p. 440)"
      },
      {
        "id": "prob_kechris_12_22",
        "title": "Problem 12.22: Weak Universality vs. Universality",
        "kind": "book_problem",
        "status": "open",
        "cluster": "turing_boundedness",
        "statement": "Is every weakly universal CBER universal?",
        "aliases": [
          "Ch. 18",
          "Problem 12.22"
        ],
        "horizon_tier": "bedrock",
        "pos": [22, 26],
        "reference": "Kechris CBER Book, Problem 12.22 (Ch. 18, p. 459)"
      },
      {
        "id": "prob_kechris_12_25",
        "title": "Problem 12.25: Cone Constancy for $\\equiv_T \\to E_0$",
        "kind": "book_problem",
        "status": "open",
        "cluster": "turing_boundedness",
        "statement": "Does every Borel homomorphism $f: \\equiv_T \\to E_0$ map some Turing cone into a single $E_0$-class?",
        "aliases": [
          "Ch. 19",
          "Problem 12.25"
        ],
        "horizon_tier": "distant_open",
        "pos": [12, 38],
        "reference": "Kechris CBER Book, Problem 12.25 (Ch. 19, p. 469)"
      },
      {
        "id": "prob_kechris_12_7",
        "title": "Problem 12.7: Universality of Recursive Isomorphism",
        "kind": "book_problem",
        "status": "open",
        "cluster": "turing_boundedness",
        "statement": "Is recursive isomorphism $\\cong^2_{\\mathrm{rec}}$ on $2^{\\mathbb{N}}$ a universal CBER?",
        "aliases": [
          "Ch. 17",
          "Problem 12.7"
        ],
        "horizon_tier": "distant_open",
        "pos": [26, 36],
        "reference": "Kechris CBER Book, Problem 12.7 (Ch. 17, p. 444)"
      },
      {
        "id": "prob_kechris_13_3",
        "title": "Problem 13.3: Existence of Meets & Joins of CBER Degrees",
        "kind": "book_problem",
        "status": "open",
        "cluster": "turing_boundedness",
        "statement": "Do any two Borel bireducibility degrees of CBERs have an infimum (meet)?",
        "aliases": [
          "Ch. 20",
          "Problem 13.3"
        ],
        "horizon_tier": "bedrock",
        "pos": [4, 30],
        "reference": "Kechris CBER Book, Problem 13.3 (Ch. 20, p. 487)"
      },
      {
        "id": "prob_kechris_14_12",
        "title": "Problem 14.12: Hyperfiniteness-Forcing $L_{\\omega_1\\omega}$ Theories",
        "kind": "book_problem",
        "status": "open",
        "cluster": "treeability_structurability",
        "statement": "Characterize $L_{\\omega_1\\omega}$ theories $\\sigma$ for which every $\\sigma$-structurable CBER is hyperfinite.",
        "aliases": [
          "Ch. 21",
          "Problem 14.12"
        ],
        "horizon_tier": "bedrock",
        "pos": [34, 6],
        "reference": "Kechris CBER Book, Problem 14.12 (Ch. 21, p. 493)"
      },
      {
        "id": "prob_kechris_14_13",
        "title": "Problem 14.13: Universal Structurability Theories",
        "kind": "book_problem",
        "status": "open",
        "cluster": "treeability_structurability",
        "statement": "Characterize $L_{\\omega_1\\omega}$ theories $\\sigma$ that structure every aperiodic CBER.",
        "aliases": [
          "Ch. 22",
          "Problem 14.13"
        ],
        "horizon_tier": "bedrock",
        "pos": [40, 2],
        "reference": "Kechris CBER Book, Problem 14.13 (Ch. 22, p. 500)"
      },
      {
        "id": "prob_kechris_15_5",
        "title": "Problem 15.5: Compact Action Realization of $\\equiv_T$",
        "kind": "book_problem",
        "status": "open",
        "cluster": "turing_boundedness",
        "statement": "Does Turing equivalence $\\equiv_T$ admit a compact action realization?",
        "aliases": [
          "Ch. 23",
          "Problem 15.5"
        ],
        "horizon_tier": "distant_open",
        "pos": [32, 28],
        "reference": "Kechris CBER Book, Problem 15.5 (Ch. 23, p. 507)"
      },
      {
        "id": "prob_kechris_16_2",
        "title": "Problem 16.2: Generic Hyperfiniteness of Subshifts",
        "kind": "book_problem",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "statement": "Is hyperfiniteness comeager in the space $\\mathrm{Sh}(G, I^{\\mathbb{N}})$ of subshifts?",
        "aliases": [
          "Ch. 24",
          "Problem 16.2"
        ],
        "horizon_tier": "bedrock",
        "pos": [16, -16],
        "reference": "Kechris CBER Book, Problem 16.2 (Ch. 24, p. 525)"
      },
      {
        "id": "prob_kechris_3_34",
        "title": "Problem 3.34: Quotient Borel Isomorphism",
        "kind": "book_problem",
        "status": "open",
        "cluster": "polish_quotients",
        "statement": "If two CBERs have isomorphic quotient Borel spaces ($E \\cong^q_B F$), must they be Borel bireducible ($E \\sim_B F$)?",
        "aliases": [
          "Ch. 1",
          "Problem 3.34"
        ],
        "horizon_tier": "bedrock",
        "pos": [-28, 22],
        "reference": "Kechris CBER Book, Problem 3.34 (Ch. 1, p. 4)"
      },
      {
        "id": "prob_kechris_4_16",
        "title": "Problem 4.16: Property $EC(G)$ vs. Local Compactness",
        "kind": "book_problem",
        "status": "open",
        "cluster": "polish_quotients",
        "statement": "If every Borel action of a Polish group $G$ has an essentially countable orbit relation, must $G$ be locally compact?",
        "aliases": [
          "Ch. 2",
          "Problem 4.16"
        ],
        "horizon_tier": "bedrock",
        "pos": [-34, 30],
        "reference": "Kechris CBER Book, Problem 4.16 (Ch. 2, p. 25)"
      },
      {
        "id": "prob_kechris_4_18",
        "title": "Problem 4.18: Countable Sections from Equivalent Measures",
        "kind": "book_problem",
        "status": "open",
        "cluster": "polish_quotients",
        "statement": "Does a Borel kernel $x \\mapsto \\mu_x$ with $\\mu_x([x]_E)=1$ and $xEy \\Rightarrow \\mu_x \\sim \\mu_y$ imply $E$ has a complete countable Borel section?",
        "aliases": [
          "Ch. 3",
          "Problem 4.18"
        ],
        "horizon_tier": "bedrock",
        "pos": [-22, 34],
        "reference": "Kechris CBER Book, Problem 4.18 (Ch. 3, p. 71)"
      },
      {
        "id": "prob_kechris_4_27",
        "title": "Problem 4.27: Essentially Countable First-Order Isomorphism",
        "kind": "book_problem",
        "status": "open",
        "cluster": "polish_quotients",
        "statement": "Can isomorphism of countable models of a first-order theory $T$ be Borel, non-smooth, and essentially countable?",
        "aliases": [
          "Ch. 4",
          "Problem 4.27"
        ],
        "horizon_tier": "bedrock",
        "pos": [-14, 30],
        "reference": "Kechris CBER Book, Problem 4.27 (Ch. 4, p. 76)"
      },
      {
        "id": "prob_kechris_8_25",
        "title": "Problem 8.25: Borel Boundedness vs. Hyperfiniteness",
        "kind": "book_problem",
        "status": "open",
        "cluster": "turing_boundedness",
        "statement": "(i) Is every Borel-bounded CBER hyperfinite? (ii) Is every CBER Borel-bounded?",
        "aliases": [
          "Ch. 5",
          "Problem 8.25"
        ],
        "horizon_tier": "bedrock",
        "pos": [6, 18],
        "reference": "Kechris CBER Book, Problem 8.25 (Ch. 5, p. 83)"
      },
      {
        "id": "prob_kechris_8_32",
        "title": "Problem 8.32: Hyperfiniteness of Amenable Group Actions",
        "kind": "book_problem",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "statement": "Does every Borel action of a countable amenable group generate a hyperfinite equivalence relation?",
        "aliases": [
          "Ch. 6",
          "Problem 8.32"
        ],
        "horizon_tier": "skyline",
        "pos": [14, -24],
        "reference": "Kechris CBER Book, Problem 8.32 (Ch. 6, p. 126)"
      },
      {
        "id": "prob_kechris_8_42",
        "title": "Problem 8.42: Hjorth-Kechris $E_2$ Dichotomy",
        "kind": "book_problem",
        "status": "open",
        "cluster": "e0_successors",
        "statement": "Hjorth-Kechris $E_2$ dichotomy: if $E \\le_B E_2$, must $E$ be essentially hyperfinite or bireducible with $E_2$?",
        "aliases": [
          "Ch. 7",
          "Problem 8.42"
        ],
        "horizon_tier": "bedrock",
        "pos": [-42, 16],
        "reference": "Kechris CBER Book, Problem 8.42 (Ch. 7, p. 133)"
      },
      {
        "id": "prob_kechris_8_48",
        "title": "Problem 8.48: Bases & von Neumann Conjecture for CBERs",
        "kind": "book_problem",
        "status": "open",
        "cluster": "e0_successors",
        "statement": "(i) Is there a countable basis under $\\le_B$ for non-hyperfinite CBERs? (ii) Do free pmp $\\mathbb{F}_2$ orbit relations form a basis?",
        "aliases": [
          "Ch. 8",
          "Problem 8.48"
        ],
        "horizon_tier": "bedrock",
        "pos": [-30, 4],
        "reference": "Kechris CBER Book, Problem 8.48 (Ch. 8, p. 159)"
      },
      {
        "id": "prob_kechris_8_50",
        "title": "Problem 8.50: Inclusion Basis of Free $\\mathbb{F}_2$-Actions",
        "kind": "book_problem",
        "status": "open",
        "cluster": "e0_successors",
        "statement": "For CBERs not $\\mu$-hyperfinite for any invariant probability $\\mu$, are free $\\mathbb{F}_2$-orbit relations a basis under inclusion?",
        "aliases": [
          "Ch. 9",
          "Problem 8.50"
        ],
        "horizon_tier": "bedrock",
        "pos": [-22, 10],
        "reference": "Kechris CBER Book, Problem 8.50 (Ch. 9, p. 241)"
      },
      {
        "id": "prob_kechris_8_51",
        "title": "Problem 8.51: Dynamic von Neumann-Day Dichotomy",
        "kind": "book_problem",
        "status": "open",
        "cluster": "e0_successors",
        "statement": "Dynamic von Neumann-Day problem: for ergodic pmp $(E,\\mu)$, is $E$ either $\\mu$-hyperfinite or containing a conull free $\\mathbb{F}_2$ orbit relation?",
        "aliases": [
          "Ch. 10",
          "Problem 8.51"
        ],
        "horizon_tier": "bedrock",
        "pos": [-16, 12],
        "reference": "Kechris CBER Book, Problem 8.51 (Ch. 10, p. 273)"
      },
      {
        "id": "prob_kechris_9_12",
        "title": "Problem 9.12: Frechet Amenability vs. Amenability & Hyperfiniteness",
        "kind": "book_problem",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "statement": "Is Frechet amenability equivalent to Borel amenability? Is it equivalent to hyperfiniteness?",
        "aliases": [
          "Ch. 11",
          "Problem 9.12"
        ],
        "horizon_tier": "bedrock",
        "pos": [-4, -22],
        "reference": "Kechris CBER Book, Problem 9.12 (Ch. 11, p. 305)"
      },
      {
        "id": "prob_kechris_9_13",
        "title": "Problem 9.13: Transfinite Frechet Amenability Hierarchy",
        "kind": "book_problem",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "statement": "Is the transfinite hierarchy of $\\alpha$-Frechet amenability proper?",
        "aliases": [
          "Ch. 12",
          "Problem 9.13"
        ],
        "horizon_tier": "bedrock",
        "pos": [2, -24],
        "reference": "Kechris CBER Book, Problem 9.13 (Ch. 12, p. 329)"
      },
      {
        "id": "prob_kl97_hypersmooth_union",
        "title": "Kechris-Louveau Hypersmooth Increasing Union Problem",
        "kind": "open_problem",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "statement": "Is every countable increasing union of hypersmooth Borel equivalence relations hypersmooth? Equivalently, is $E_0(E, T)$ hypersmooth for every hypersmooth $E$ and Borel endomorphism $T$ of $E$?",
        "aliases": [
          "KL97 Problem 1.2",
          "Problem 7.39 (hypersmooth)",
          "Hyperhypersmooth vs. Hypersmooth"
        ],
        "horizon_tier": "bedrock",
        "pos": [14, -32],
        "reference": "Kechris-Louveau (1997, Problem 1.2); Kechris CBER Book (Problem 7.39, hypersmooth part)"
      },
      {
        "id": "prob_l1_dichotomy",
        "title": "Dichotomy Question Below $\\mathbb{R}^{\\mathbb{N}}/\\ell^1$",
        "kind": "open_problem",
        "status": "open",
        "cluster": "e0_successors",
        "statement": "Is there a dichotomy below $\\mathbb{R}^{\\mathbb{N}}/\\ell^1$ separating hyperfinite CBERs from $\\mathbb{R}^{\\mathbb{N}}/\\ell^1$?",
        "aliases": ["l^1 dichotomy"],
        "horizon_tier": "bedrock",
        "pos": [-46, 18],
        "reference": "Classical Borel reducibility (related to Hjorth-Kechris E_2 dichotomy)"
      },
      {
        "id": "prob_mil18_se",
        "title": "Miller 2018 Strong Ergodicity & Antichains",
        "kind": "open_problem",
        "status": "open",
        "cluster": "e0_successors",
        "statement": "Must every non-measure-hyperfinite CBER admit a non-atomic strongly ergodic quasi-invariant probability measure? Existence of continuum antichains under countable-to-1 $\\le_m$.",
        "aliases": ["Mil18 Q14.3 & R18.2"],
        "horizon_tier": "bedrock",
        "pos": [-40, 12],
        "reference": "Miller (2018, Question 14.3 & Remark 18.2)"
      },
      {
        "id": "prob_miller_imh",
        "title": "Miller's Question: Invariant-Measure vs. Measure Hyperfiniteness",
        "kind": "open_problem",
        "status": "open",
        "cluster": "e0_successors",
        "statement": "Are invariant-measure hyperfinite CBERs (a.e. hyperfinite for every invariant $\\sigma$-finite measure) the same as measure-hyperfinite CBERs?",
        "aliases": ["Invariant-measure hyperfiniteness"],
        "horizon_tier": "bedrock",
        "pos": [-27, 17],
        "reference": "B. Miller (posed earlier; revisited in Dec 22, 2026 email)"
      },
      {
        "id": "goal_g0_dichotomies",
        "title": "Dichotomies Driven by $\\mathbb{G}_0$",
        "short_title": "How far does the G₀ dichotomy reach?",
        "kind": "open_problem",
        "status": "open",
        "cluster": "projective_hierarchies",
        "statement": "How far do the $\\mathbb{G}_0$ dichotomy, and the dichotomy theorems that can be derived from it or its analogues, extend beyond the classical Borel and analytic settings?",
        "summary": "The $\\mathbb{G}_0$ dichotomy is the driving force behind many other dichotomy theorems, in which either a problem has a well-behaved solution or one canonical obstacle appears inside it. The goal is to find how far this method reaches beyond the classical setting.",
        "aliases": ["G_0 dichotomies"],
        "horizon_tier": "skyline",
        "pos": [-50, 46],
        "reference": "Research goal",
        "goal": true,
        "importance": 2
      },
      {
        "id": "prob_hf_over_hf",
        "title": "$\\mathbb{Z}*\\mathbb{Z}$-Orderability Problem",
        "kind": "open_problem",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "statement": "Suppose that the classes of a CBER can be given, in a Borel way, linear orders that embed into $\\mathbb{Z}*\\mathbb{Z}$ (that is, $\\mathbb{Z}\\times\\mathbb{Z}$ with the lexicographic order). Must the relation be hyperfinite? Equivalently, if a CBER $F$ on $X$ is generated by a hyperfinite subequivalence relation $E$ and an aperiodic bijection $f\\colon X/E\\to X/E$ whose graph is Borel when viewed as a subset of $X\\times X$, must $F$ be hyperfinite?",
        "aliases": [
          "Hyperfinite-over-hyperfinite",
          "Z x Z orderability",
          "Z * Z orderability"
        ],
        "horizon_tier": "distant_open",
        "pos": [2, -36],
        "reference": "Folklore; Gao-Xiao, An order analysis of hyperfinite Borel equivalence relations (arXiv:2404.17516), Problem 2.13"
      },
      {
        "id": "bg_ccm16_smooth_ideal",
        "title": "Relative Glimm-Effros Dichotomy (The Smooth Ideal)",
        "kind": "theorem",
        "status": "proved",
        "cluster": "e0_successors",
        "statement": "Suppose that $F \\subseteq E$ are countable Borel equivalence relations. Either $E$ has $\\sigma$-bounded-finite-index over $F$, or $\\mathbb{E}_0$ embeds continuously into the restriction of $E$ to a set meeting each $F$-class in at most one point, but not both.",
        "aliases": [
          "CCM16",
          "The Smooth Ideal"
        ],
        "horizon_tier": "bedrock",
        "pos": [-27, 3],
        "reference": "J. Clemens, C. Conley & B. Miller, The smooth ideal, Proc. Lond. Math. Soc. 112 (2016), 57-80"
      }
    ],
    "edges": [
      {
        "from": "bg_bj07",
        "note": "Borel boundedness suffices for hyperfiniteness of increasing unions.",
        "to": "prob_cber_union",
        "type": "partial_progress_on"
      },
      {
        "from": "bg_bj07",
        "note": "Originates both halves of Problem 8.25.",
        "to": "prob_kechris_8_25",
        "type": "motivates"
      },
      {
        "from": "bg_cm17",
        "note": "Proposition 2.4.2 reduces measure successors to countably many non-hyperfinite ergodic measure classes.",
        "to": "prob_cm17_successor",
        "type": "motivates"
      },
      {
        "from": "bg_cm17",
        "note": "Shows every basis for non-measure-hyperfinite CBERs is uncountable.",
        "to": "prob_kechris_8_48",
        "type": "motivates"
      },
      {
        "from": "bg_cs17",
        "note": "Introduces Borel non-domination alongside Borel boundedness.",
        "to": "bg_bj07",
        "type": "relates_to"
      },
      {
        "from": "bg_et24",
        "note": "Poses Question 7.2 on relaxations of randomized hyperfiniteness.",
        "to": "prob_et24_q72_1",
        "type": "motivates"
      },
      {
        "from": "bg_et24",
        "note": "Poses second relaxation of randomized hyperfiniteness.",
        "to": "prob_et24_q72_2",
        "type": "motivates"
      },
      {
        "from": "bg_fsv24_hhf_complexity",
        "note": "Links failure of HHF = HF to Sigma^1_2-completeness of hyperfiniteness.",
        "to": "prob_cber_union",
        "type": "relates_to"
      },
      {
        "from": "bg_kl97_hypersmooth",
        "note": "Poses Problem 1.2 on increasing unions of hypersmooth relations.",
        "to": "prob_kl97_hypersmooth_union",
        "type": "motivates"
      },
      {
        "from": "bg_nv26",
        "note": "Hyper-u-amenable treeable CBERs are hyperfinite.",
        "to": "prob_hyp_vs_amen",
        "type": "partial_progress_on"
      },
      {
        "from": "bg_s26",
        "note": "Establishes measure-hyperfinite <=> Borel amenable.",
        "to": "prob_kechris_9_12",
        "type": "partial_progress_on"
      },
      {
        "from": "bg_ttd26_antitree",
        "note": "Anti-treeability and amenable subrelations of treeable CBERs.",
        "to": "prob_kechris_10_9",
        "type": "relates_to"
      },
      {
        "from": "bg_zhu17_higher_sharps",
        "note": "Higher-sharp machinery enabling projective generalizations of KST99.",
        "to": "bg_kst99_g0",
        "type": "relates_to"
      },
      {
        "from": "prob_cber_union",
        "note": "Increasing unions of hyperfinite CBERs are amenable.",
        "to": "prob_hyp_vs_amen",
        "type": "special_case_of"
      },
      {
        "from": "prob_cm17_successor",
        "note": "Directly linked to minimal non-hyperfinite Borel degrees.",
        "to": "prob_kechris_8_48",
        "type": "relates_to"
      },
      {
        "from": "prob_et24_q72_2",
        "note": "Intermediate step between amenability and hyperfiniteness.",
        "to": "prob_hyp_vs_amen",
        "type": "special_case_of"
      },
      {
        "from": "prob_kechris_10_7",
        "note": "Finite-index treeability directly informs measured finite-index treeability.",
        "to": "prob_kechris_10_9",
        "type": "relates_to"
      },
      {
        "from": "prob_kechris_12_22",
        "note": "Weak universality vs universality of Turing equivalence connects to recursive isomorphism.",
        "to": "prob_kechris_12_7",
        "type": "relates_to"
      },
      {
        "from": "prob_kechris_12_25",
        "note": "Cone constancy into E_0 would imply Turing equivalence is not Borel bounded.",
        "to": "prob_kechris_8_25",
        "type": "implies"
      },
      {
        "from": "prob_kechris_8_32",
        "note": "Amenable group actions are Borel amenable.",
        "to": "prob_hyp_vs_amen",
        "type": "special_case_of"
      },
      {
        "from": "prob_kechris_8_50",
        "note": "Inclusion basis for invariant-measure non-hyperfinite CBERs.",
        "to": "prob_kechris_8_51",
        "type": "relates_to"
      },
      {
        "from": "prob_kechris_9_12",
        "note": "With Slutsky's theorem, the open half equals Hyperfiniteness vs. Amenability.",
        "to": "prob_hyp_vs_amen",
        "type": "relates_to"
      },
      {
        "from": "prob_kechris_9_13",
        "note": "Transfinite hierarchy of Frechet amenability.",
        "to": "prob_kechris_9_12",
        "type": "relates_to"
      },
      {
        "from": "prob_kl97_hypersmooth_union",
        "note": "Uncountable-class analogue of the Increasing Union Problem (hyperfiniteness = hypersmoothness + countability).",
        "to": "prob_cber_union",
        "type": "relates_to"
      },
      {
        "from": "prob_l1_dichotomy",
        "note": "Parallel non-dichotomy question closely linked to the Hjorth-Kechris E_2 dichotomy.",
        "to": "prob_kechris_8_42",
        "type": "relates_to"
      },
      {
        "from": "prob_miller_imh",
        "note": "Failure of invariant-measure hyperfiniteness => measure hyperfiniteness directly impacts Borel-reducibility bases of pmp actions.",
        "to": "prob_kechris_8_48",
        "type": "relates_to"
      },
      {
        "from": "bg_djk94_hkl90",
        "note": "E_0 is the base point above which successors are sought.",
        "to": "prob_cm17_successor",
        "type": "relates_to"
      },
      {
        "from": "bg_silver_hkl",
        "note": "Silver's theorem can be derived from the G_0 dichotomy.",
        "to": "bg_kst99_g0",
        "type": "relates_to"
      },
      {
        "from": "bg_kst99_g0",
        "note": "One of the classical dichotomies this goal extends.",
        "to": "goal_g0_dichotomies",
        "type": "motivates"
      },
      {
        "from": "bg_silver_hkl",
        "note": "One of the classical dichotomies this goal extends.",
        "to": "goal_g0_dichotomies",
        "type": "motivates"
      },
      {
        "from": "prob_hf_over_hf",
        "note": "These relations are amenable, so this is a special case.",
        "to": "prob_hyp_vs_amen",
        "type": "special_case_of"
      },
      {
        "from": "bg_ccm16_smooth_ideal",
        "note": "The Glimm-Effros dichotomy, for a countable Borel equivalence relation, is the case in which $F$ is equality.",
        "to": "bg_djk94_hkl90",
        "type": "generalizes"
      }
    ]
  },
  "foreground": {
    "meta": {
      "baseline_ref": "background.json",
      "role": "foreground",
      "schema_version": "0.3",
      "window": "2026-12-01 to 2026-12-26 (Email Chain, Kechris CBER Book, Dec 2026 arXiv/Hexagon, Projective G_0 & Hypersmooth Unions, Relative Amenability)",
      "timeline": [
        {
          "date": "2026-12-13",
          "label": "Early Dec (Pre-Dec 14)"
        },
        {
          "date": "2026-12-14",
          "label": "Dec 14 (Lifts + 3.34)"
        },
        {
          "date": "2026-12-15",
          "label": "Dec 15 (Costs + Bases)"
        },
        {
          "date": "2026-12-16",
          "label": "Dec 16 (Amen + Width)"
        },
        {
          "date": "2026-12-17",
          "label": "Dec 17 (Audit + vN II)"
        },
        {
          "date": "2026-12-18",
          "label": "Dec 18 (HDRT + Torus)"
        },
        {
          "date": "2026-12-19",
          "label": "Dec 19 (CBER + l^1)"
        },
        {
          "date": "2026-12-20",
          "label": "Dec 20 (Turing + Shifts)"
        },
        {
          "date": "2026-12-21",
          "label": "Dec 21 (No Borel Basis)"
        },
        {
          "date": "2026-12-22",
          "label": "Dec 22 (Email Notes)"
        },
        {
          "date": "2026-12-25",
          "label": "Dec 25 (Projective G_0 & Cohomology)"
        },
        {
          "date": "2026-12-26",
          "label": "Dec 26 (All Updates)"
        }
      ],
      "featured": {
        "fg_borel_cardinal_hf": "Elementary bridge: characterizes hyperfiniteness via Borel pseudo-intersection & cov(M).",
        "fg_compact_real_prop_a": "Unifying framework: links finite lotteries, Borel property A, and compact realizations.",
        "fg_continuum_borel_successors": "Major breakthrough: continuum-many pairwise incomparable treeable successors of E_0.",
        "fg_hdrt_resolved": "Lean-formalized breakthrough: settles the Homogeneous Dual Ramsey Theorem.",
        "fg_no_borel_basis_uncond": "Unconditional anti-basis: rules out minimal Borel E_0-successor bases without caveats.",
        "fg_sigma12_g0_dichotomy": "New projective frontier: left-equivariant tree calculus for higher G_0 & Ulm dichotomies.",
        "fg_turing_not_bb": "ZFC breakthrough: Turing equivalence fails Borel boundedness without Martin's Conjecture.",
        "fg_von_neumann_cber": "Central dichotomy: direct Borel von Neumann proof & Thompson-group countable-to-1 obstruction.",
        "fg_width_and_unions": "Key prospect: places increasing unions & amenable treeables in width W_2.",
        "ut_universal_amenable_test": "High-prospect focal target: compresses all amenable CBERs to a single continuous test d.",
        "fg_relative_vn": "New: the von Neumann dichotomy for one relation inside another."
      }
    },
    "tour": [
      {
        "order": 1,
        "id": "goal_hyperfinite_amenable",
        "kind": "goal",
        "importance": 1,
        "title": "Is hyperfinite the same as amenable?",
        "summary": "Hyperfinite relations are the ones built up from finite pieces, and all of them are amenable. The central open question is whether the converse holds. Two special cases are open as well. Must an increasing union of hyperfinite relations be hyperfinite? And must a relation be hyperfinite if its classes can be ordered, in a Borel way, like subsets of $\\mathbb{Z}\\times\\mathbb{Z}$ with the lexicographic order?",
        "node_ids": [
          "prob_hyp_vs_amen",
          "prob_cber_union",
          "prob_hf_over_hf"
        ]
      },
      {
        "order": 2,
        "id": "successors",
        "kind": "result",
        "importance": 2,
        "title": "Continuum-many successors of E₀",
        "summary": "There is no single next step above $E_0$. Continuum-many pairwise incomparable relations lie strictly above $E_0$ with nothing strictly in between. This is already true among treeable relations, whose classes can be given the structure of a tree in a Borel way.",
        "node_ids": ["fg_continuum_borel_successors"]
      },
      {
        "order": 3,
        "id": "g0",
        "kind": "result",
        "importance": 2,
        "title": "G₀ dichotomies in the projective hierarchy",
        "summary": "The classical $G_0$ dichotomy says that an analytic graph either has a countable Borel coloring or receives a continuous homomorphism from one canonical graph, $\\mathbb{G}_0$. Analogues hold throughout the projective hierarchy, with colorings by ordinals. What is new is that each level needs at most local determinacy assumptions. That such results follow from the full axiom of determinacy was already well known. The newest proofs use only determinacy, through games, and no inner model theory.",
        "node_ids": [
          "fg_sigma12_g0_dichotomy",
          "fg_g0_odd_levels",
          "fg_g0_even_levels"
        ]
      },
      {
        "order": 4,
        "id": "ulm",
        "kind": "result",
        "importance": 2,
        "title": "Ulm-type dichotomy",
        "summary": "Assuming analytic determinacy, certain equivalence relations beyond the analytic and coanalytic ones satisfy a sharp alternative: either their classes can be classified by countable well-ordered invariants, in the spirit of Ulm's theorem, or $\\mathbb{E}_0$ embeds continuously.",
        "node_ids": ["fg_ph07_first_limit_ulm"]
      },
      {
        "order": 5,
        "id": "von_neumann",
        "kind": "result",
        "importance": 2,
        "title": "von Neumann dichotomy",
        "summary": "Every countable Borel equivalence relation is either amenable or contains the trace of a free group: it receives a continuous homomorphism, injective on each class, from the orbit relation of a free measure-preserving action of the free group on two generators. In general this map cannot be made countable-to-one. There is also a relative version, for one relation inside another.",
        "node_ids": ["fg_von_neumann_cber"]
      },
      {
        "order": 6,
        "id": "no_basis",
        "kind": "result",
        "importance": 3,
        "title": "The successors are not a basis",
        "summary": "Some relations above $E_0$ have no successor of $E_0$ at or below them. So the successors, although there are continuum-many, do not account for every way of failing to be hyperfinite.",
        "node_ids": [
          "fg_no_borel_basis_uncond",
          "fg_no_successor_basis"
        ]
      },
      {
        "order": 7,
        "id": "turing",
        "kind": "result",
        "importance": 3,
        "title": "Turing equivalence is not universal",
        "summary": "Turing equivalence relates two reals when each computes the other. It is not the most complicated countable Borel equivalence relation: even two disjoint copies of it cannot be reduced to one.",
        "node_ids": ["fg_ch18_steifer_nonuniv"]
      },
      {
        "order": 8,
        "id": "hypersmooth",
        "kind": "result",
        "importance": 3,
        "title": "Hyperhypersmooth is not hypersmooth",
        "summary": "A relation is hypersmooth if it is an increasing union of countably many smooth ones. An increasing union of hypersmooth relations need not be hypersmooth. The same question for hyperfinite relations is still open.",
        "node_ids": ["fg_lupini_hypersmooth_unions"]
      },
      {
        "order": 9,
        "id": "goal_dichotomies",
        "kind": "goal",
        "importance": 2,
        "title": "How far does the G₀ dichotomy reach?",
        "summary": "The $\\mathbb{G}_0$ dichotomy is the driving force behind many other dichotomy theorems, in which either a problem has a well-behaved solution or one canonical obstacle appears inside it. The goal is to find how far this method reaches beyond the classical setting.",
        "node_ids": [
          "goal_g0_dichotomies",
          "open_ulm_dichotomies"
        ]
      }
    ],
    "nodes": [
      {
        "id": "bar_cone_localization",
        "title": "Barrier: Cone Localization into Amenable Targets",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-20",
        "statement": "BARRIER: Every random homomorphism (or spectral-gap diagonal action) from $\\equiv_T$ into a Borel amenable $E$ maps a.s. on some cone into a hyperfinite invariant $Z$ where any Borel $\\varphi$ is bounded by a single $f$. Blocks pushing $\\equiv_T$'s non-boundedness into an amenable target.",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [10, 26],
        "proof_traits": ["probabilistic"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 1, Cor. 5 & 6",
            "manuscript_id": "ms_cone_local",
            "techniques": [
              "tech_random_cohen_forcing",
              "tech_exp_clock_rounding"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["cone-localization-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Exceptional null sets may depend on the tested pair; does not imply a countable cover of the target"],
          "status": "V0",
          "verdict": "audit_assignment_only_completed_verdict_not_recovered"
        }
      },
      {
        "id": "bar_fo_unary_dichotomy",
        "title": "Barrier: Smooth vs. $=^+$ Dichotomy for Single-Unary FO Theories",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "polish_quotients",
        "date": "2026-12-18",
        "statement": "BARRIER: For any complete first-order theory in one unary function + unary predicates (or colored undirected forests), Borel isomorphism is either smooth or $\\ge_B =^+$, ruling out essentially countable non-smooth examples.",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [-10, 36],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 4, Cor. 6 (CBER Ch. 4)",
            "manuscript_id": "ms_ch4_427",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "bar_invariant_thinning",
        "title": "Barrier: Failure of Invariant Bounded Lottery Thinning",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-17",
        "statement": "BARRIER: Even on a hyperfinite CBER with summable-error bounded-class lotteries, no Borel invariant choice of subsequence and bounded sublists captures every pair eventually (even after countable Borel partitioning).",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [14, -8],
        "proof_traits": ["playful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 5 (Sec. 3)",
            "manuscript_id": "ms_ordered_lotteries",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "bar_kurtz_forces_measure",
        "title": "Barrier: Kurtz Randomness Forces a Witnessing Measure",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-20",
        "statement": "BARRIER: On relative Kurtz-random points $R$ for any probability $\\rho$ on the free part of $2^{\\mathbb{F}_2}$, $E|_R$ is hyperfinite iff $E$ is $\\rho$-hyperfinite. Blocks finding an amenable non-hyperfinite successor via Kurtz randomness.",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [-28, 18],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 3, Cor. 4",
            "manuscript_id": "ms_biased_successors",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "bar_local_rules_d",
        "title": "Barrier: No Local Density-Zero Rule for Universal Test $d$",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-20",
        "statement": "BARRIER: Even allowing a point-dependent density-zero set $J$ of generators, local data $(H \\cap L, d\\text{ on orbit})$ cannot determine a random escape or avoidance response for the universal continuous test $d$.",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [-4, -4],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Sec. 6",
            "manuscript_id": "ms_amenable_tests",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["amenable-tests-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Method barrier for restricted local subgroup rules"],
          "status": "V0",
          "verdict": "audit_assignment_only_completed_verdict_not_recovered"
        }
      },
      {
        "id": "fg_ad01_quantifier_defect",
        "title": "Amenability vs. Homomorphisms as Quantifier Order on Uniform Defect",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-20",
        "statement": "For every CBER $E$, amenability is equivalent to $\\forall\\epsilon>0\\;\\exists(A_n)\\uparrow E\\;\\forall n\\;r(A_n)\\le\\epsilon$. For treeable $E$, existence of a hyperfinite-to-one Borel homomorphism to $E_0$ ($\\mathsf{P}(E)$) is equivalent to $\\exists(A_n)\\uparrow E\\;\\forall n\\;r(A_n)=0$ (and analogously for $\\mathsf{Q}(E)$ and hyperfiniteness)—isolating the gap as a quantifier interchange over exhaustions and tolerances.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-18, -28],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Threshold theorem",
            "manuscript_id": "ms_uniform_defect",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          },
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 1 & 3",
            "manuscript_id": "ms_compact_defect",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ad02_compact_defect_identity",
        "title": "Exact Compact & Measure-Theoretic Relaxation Identity",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-20",
        "statement": "For every symmetric Borel $A\\subseteq E$ (no treeability needed), five quantitative invariants coincide: $\\inf_{B_n\\uparrow A}\\sup_n r(B_n) = b(A) = m(A) = \\sup_{K\\in\\mathcal{K}(A)} c_X(K) = \\sup_{K\\in\\mathcal{K}(A)}\\inf_{p\\text{ simple}}\\sup_{e\\in K} d_p(e)$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-22, -23],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 3",
            "manuscript_id": "ms_compact_defect",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad03_defect_zero_one",
        "title": "Zero–One Law for the Global Relaxed Defect",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-20",
        "statement": "Zero–one law for the global relaxed defect: for every CBER $E$, $\\inf_{A_n\\uparrow E}\\sup_n r(A_n)$ equals $0$ if $E$ is amenable and $1$ if $E$ is nonamenable.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-24, -18],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Corollary 4",
            "manuscript_id": "ms_compact_defect",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad04_robust_invariant_obstruction",
        "title": "Uniform Obstructions Surviving Hyperfinite Deletions",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-20",
        "statement": "If $E$ is treeable and fails $\\mathsf{Q}(E)$, then for every increasing symmetric Borel exhaustion $A_n\\uparrow E$ there are $n$ and $\\epsilon>0$ such that every invariant Borel $h:X\\to 2^\\omega$ has a fiber $Y$ with $c_{Y\\setminus H}(A_n)\\ge\\epsilon$ for every invariant Borel hyperfinite deletion $H\\subseteq Y$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-14, -33],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 1",
            "manuscript_id": "ms_uniform_defect",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad05_robust_hom_obstruction",
        "title": "Robust Obstruction to Hyperfinite-to-One Homomorphisms",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-20",
        "statement": "Generalizes AD04 to $\\mathsf{P}(E)$: if $E$ is treeable and admits no hyperfinite-to-one Borel homomorphism to $E_0$, then for every $A_n\\uparrow E$ there are $n,\\epsilon>0$ such that every Borel homomorphism $h:E\\to E_0$ constant along $A_n$ has a point fiber $Y$ with $c_{Y\\setminus H}(A_n)\\ge\\epsilon$ for all permitted hyperfinite deletions $H$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-9, -36],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Corollary 2",
            "manuscript_id": "ms_compact_defect",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad06_intrinsic_union_obstruction",
        "title": "Intrinsic Obstructions for Increasing-Union Closures",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-21",
        "statement": "For $\\mathcal{C}=\\operatorname{Inc}(\\mathsf{HF})$ (treeable $E$) or $\\mathcal{C}=\\operatorname{Inc}(\\text{hyper-}u\\text{-amenable})$ (arbitrary $E$), if $\\mathsf{P}_{\\mathcal{C}}(E)$ fails and $G_n\\uparrow E$ are bounded-degree Borel graphs, there are $n,\\epsilon>0$ such that every $h:E\\to F$ ($F\\in\\mathcal{C}$) constant along $G_n$ has a point fiber $Y$ with intrinsic defect $c_{Y\\setminus H}(G_n)\\ge\\epsilon$ for every $E_{G_n}$-invariant $H\\subseteq Y$ with $E_{G_n}\\restriction H\\in\\mathcal{C}$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-1, -39],
        "proof_traits": [
          "deep_machinery",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 1",
            "manuscript_id": "ms_intrinsic_defect",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad07_exponential_amplification",
        "title": "Exponential Amplification of Intrinsic Defects on Forests",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-21",
        "statement": "Under the forest hypotheses of AD06, there are uniform constants $\\eta>0$ and $R_0$ (independent of target, homomorphism, fiber, and deletion) such that $c_{Y\\setminus H}(G_n^{[R]}) \\ge 1 - e^{-\\eta R}$ for every $R\\ge R_0$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [6, -39],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 1, second assertion",
            "manuscript_id": "ms_intrinsic_defect",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad08_hyperfinite_defect_example",
        "title": "Maximal-Looking Uniform Defects ($1-1/d$) on Hyperfinite Relations",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-20",
        "statement": "On the hyperfinite orbit relation of $L=\\mathbb{Z}*\\mathbb{F}_\\infty$ on $\\mathcal{H}(L)$, every invariant Borel $h:\\mathcal{H}(L)\\to 2^\\omega$ has a nonempty fiber $Y$ with exact uniform defect $\\operatorname{gap}_{T_d}(Y)=1-1/d$ simultaneously for all $d\\ge 2$—proving hyperfinite deletions are indispensable in AD04–AD07.",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [-19, -35],
        "proof_traits": ["playful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 2",
            "manuscript_id": "ms_uniform_defect",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad09_compact_relaxation_loss",
        "title": "Arbitrarily Large Loss Under Compact Relaxation",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-20",
        "statement": "For every $d\\ge 2$ and $N\\ge 1$, there is a nonamenable treeable CBER $E$, a bounded-degree treeing $G$, and a subforest $A\\subseteq G$ with hyperfinite component relation such that $r(G)\\ge r(A)\\ge 1-1/d$ while $b(A)=0$ and $b(G)\\le 1/N$—showing compact relaxation can lose almost the entire uniform obstruction.",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [-24, -29],
        "proof_traits": [
          "delicate",
          "surprising"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 5",
            "manuscript_id": "ms_compact_defect",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad10_purely_finitely_additive",
        "title": "Persistent Defects on Shrinking Domains & Purely Finitely Additive Witness",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-21",
        "statement": "If $G$ generates an amenable relation with positive intrinsic robust defect $v$, then for every $0<s<v$ there are $V_n\\downarrow\\varnothing$ preserving defect $\\ge s$ after all deletions, and a single purely finitely additive symmetric probability $\\nu$ on Borel edge sets with $\\nu(G\\restriction(V_n\\setminus H))=1$ and $\\inf_q\\int d_q\\,d\\nu\\ge s$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [12, -35],
        "proof_traits": [
          "deep_machinery",
          "surprising"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Escape theorem",
            "manuscript_id": "ms_intrinsic_defect",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad11_shrinking_forests",
        "title": "Preservation of Intrinsic Defects Under Shrinking & Contraction",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-21",
        "statement": "If a bounded-degree forest $G$ generates an amenable relation with positive intrinsic gap $v$, then for every $0<b<v$ there are nested $X_i\\downarrow\\varnothing$ and bounded-degree forests $G_i$ on $X_i$ with $G_i\\restriction X_{i+1}\\subseteq G_{i+1}$, bounded $G$-length edges at each stage, and intrinsic gap $\\ge b$ after all deletions.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [18, -31],
        "proof_traits": ["delicate"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Return proposition & final corollary",
            "manuscript_id": "ms_intrinsic_defect",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad12_kernel_factorization",
        "title": "Kernel Factorization of Generalized Homomorphism Properties",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-21",
        "statement": "For the increasing-union classes $\\mathcal{C}$ (and hyperfiniteness), $\\mathsf{P}_{\\mathcal{C}}(E)$ holds iff there is a Borel homomorphism $h:E\\to F$ ($F\\in\\mathcal{C}$) such that $\\mathsf{Q}_{\\mathcal{C}}(E\\cap\\ker h)$ holds, reducing generalized homomorphisms to an equality-fiber problem on the kernel.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-5, -31],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Hyperfinite kernel factorization",
            "manuscript_id": "ms_compact_defect",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          },
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Increasing-union kernel factorization",
            "manuscript_id": "ms_intrinsic_defect",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad13_hom_closure",
        "title": "Closure Under Generalized Homomorphisms ($\\mathcal{S}$)",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-21",
        "statement": "Constructs a downward-closed class $\\mathcal{S}$ of amenable CBERs saturated under its own generalized-homomorphism operation ($\\mathsf{P}_{\\mathcal{S}}(E)\\iff E\\in\\mathcal{S}$), with persistent intrinsic defect obstructions for bounded-degree forests outside $\\mathcal{S}$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [4, -34],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Closure principle",
            "manuscript_id": "ms_intrinsic_defect",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad14_coordinate_order_threshold",
        "title": "Sharp Coordinate-Order Threshold ($k/\\log k$) for Amenability",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-22",
        "statement": "Along appropriate increasing bounded-section exhaustions of $E$, polynomial randomized triangular covering cost $R_{k,m}(P)$ characterizes hyper-$u$-amenability when $m = o(k/\\log k)$ coordinate orders are permitted, and characterizes Borel amenability at $m = \\lceil k/\\log(k+1)\\rceil$ (achieved deterministically for countable unions of finite-width pieces).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-19, -12],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Main characterization",
            "manuscript_id": "ms_coordinate_orders",
            "techniques": [
              "tech_hellinger_tensor",
              "tech_mt06_lottery_metric_compact"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad15_sharp_covering_example",
        "title": "Sharpness of the Coordinate-Order Threshold on a Hyperfinite Graph",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-22",
        "statement": "Constructs a fixed reflexive bounded-section graph $P$ with hyperfinite component relation and uniform kernel defect $1/2$ such that $2^{\\lfloor k/m\\rfloor} \\le R_{k,m}(P) \\le D_{k,m}(P) \\le m\\,c(P)^{\\lceil k/m\\rceil}$ and $k+1 \\le D_{k,k}(P) \\le c(P)k$, proving sharpness of the $k/\\log k$ coordinate-order threshold.",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [-25, -13],
        "proof_traits": ["playful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Sharpness example",
            "manuscript_id": "ms_coordinate_orders",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad16_finite_lotteries_subexp",
        "title": "Deterministic Covering Growth & Finite Lotteries",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-22",
        "statement": "For the optimal finite-lottery failure probability $b_{\\mathrm{fin}}(P)$, $D_{k,m}(P) \\ge (1 - b_{\\mathrm{fin}}(P)/2)^{-\\lfloor k/m\\rfloor}$, and $b_{\\mathrm{fin}}(P)=0 \\iff D_{k,1}(P)^{1/k}\\to 1$—equating arbitrarily accurate finite lotteries with subexponential single-order deterministic covering growth.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-15, -5],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Finite-lottery proposition",
            "manuscript_id": "ms_coordinate_orders",
            "techniques": ["tech_hellinger_tensor"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad17_limit_partitions",
        "title": "Characterization by Limits of Finite Partitions & Separation Trees",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-22",
        "statement": "Classwise bounded-index subsequential limits of finite Borel subequivalence relations $L_b$ (equivalently, finite height of the classwise separation tree) characterize decomposability into countably many finite-width pieces; classwise finite-index limits (well-founded separation trees) imply amenability, while weak limits of random partitions characterize amenability.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [14, -27],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Limit-partition section",
            "manuscript_id": "ms_coordinate_orders",
            "techniques": [
              "tech_diagonal_averaging",
              "tech_mt06_lottery_metric_compact"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad18_deterministic_selection_barrier",
        "title": "Deterministic Selection Barrier (Well-Founded vs. Finite-Height Trees)",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-22",
        "statement": "Exhibits a sequence of finite partitions on a single countable class whose separation tree is well-founded (every subsequential limit has finite index) yet has infinite height (arbitrarily large finite indices)—highlighting the deterministic Borel selection barrier between random and coherent deterministic approximations.",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [21, -25],
        "proof_traits": ["delicate"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Selection barrier example",
            "manuscript_id": "ms_coordinate_orders",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad19_cyclic_coboundary_width",
        "title": "Finite Width Characterized by Cyclic Coboundary Approximation",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-22",
        "statement": "For a Borel cocycle $d:E\\to\\mathbb{Z}$ with kernel $F\\in\\mathsf{W}_M$, $E$ has finite width iff $\\liminf_{q\\to\\infty} w_q(d) < \\infty$ (cyclic $\\mathbb{Z}/q\\mathbb{Z}$ coboundary width): $E\\in\\mathsf{W}_N \\Rightarrow w_q(d)\\le N$ for all $q$, and $w_q(d)\\le k$ for arbitrarily large $q \\Rightarrow E\\in\\mathsf{W}_{4kM}$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [22, -16],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Main theorem",
            "manuscript_id": "ms_integer_cocycles_width",
            "techniques": ["tech_diagonal_averaging"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad20_irrational_character_approx",
        "title": "Irrational-Character Sphere & Parity Reformulations",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-22",
        "statement": "Reformulates the finite-width cocycle condition of AD19 via approximately equivariant Borel maps into a fixed finite-dimensional complex unit sphere for a single irrational character of $\\mathbb{Z}$, and via parity on successive subrelations.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [26, -12],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Geometric & parity reformulations",
            "manuscript_id": "ms_integer_cocycles_width",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad21_row_pasting_lemma",
        "title": "General Finite-Width Row-Pasting Lemma ($\\mathsf{W}_{2s}$)",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-22",
        "statement": "General row-pasting diagonalization: if increasing Borel sets $D_a\\uparrow E$ each admit a sequence of $s$-tuples of finite Borel subequivalence relations eventually capturing every pair in $D_a$, then $E\\in\\mathsf{W}_{2s}$ via stage heights differing by at most $1$ and two overlapping consecutive-pair partitions.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [16, -21],
        "proof_traits": ["playful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Pasting lemma",
            "manuscript_id": "ms_integer_cocycles_width",
            "techniques": ["tech_diagonal_averaging"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad22_fixed_translation_unions",
        "title": "Fixed-Translation Reformulation of the Ordered-Union Problem",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-22",
        "statement": "Every $E\\in\\mathsf{HHF}$ admitting an integer-valued Borel cocycle with hyperfinite kernel is hyperfinite iff for the fixed vertical shift $T(x,i)=(x,i+1)$ on $X\\times\\mathbb{Z}$ and $T$-invariant horizontal $K_n\\uparrow K$ ($K$ hyperfinite, meeting each vertical line $\\le 1$ time), hyperfiniteness of every $K_n\\vee E_T$ implies hyperfiniteness of $K\\vee E_T$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [24, -20],
        "proof_traits": ["unifying"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "First theorem",
            "manuscript_id": "ms_ordered_unions",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ad23_smooth_kernel_unions",
        "title": "Smooth-Kernel & Eventual-Coboundary Ordered-Union Hyperfiniteness",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-22",
        "statement": "If $E_n\\uparrow E$ are hyperfinite and $E$ admits an integer-valued Borel cocycle with hyperfinite kernel $F$, then $E$ is hyperfinite whenever $E_n\\cap F$ is smooth for every $n$ (plus a sufficient eventual integer-coboundary criterion without degree-growth bounds).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [27, -24],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Positive special cases",
            "manuscript_id": "ms_ordered_unions",
            "techniques": ["tech_diagonal_averaging"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ad24_strong_width_conversion",
        "title": "Exponential Strong-Width Conversion ($W_M \\subseteq S_{2^{M-1}}$)",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-17",
        "statement": "For every positive integer $M$, ordinary indexed width converts to strong indexed width via $W_M \\subseteq S_{2^{M-1}}$ (in particular $W_3 \\subseteq S_4$ and $W_2 = S_2$), proved by a bilinear-form argument improving the earlier $1 + M + \\cdots + M^M$ bound.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [12, -15],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Bilinear-form width bound",
            "manuscript_id": "ms_fa_audit",
            "techniques": [
              "tech_diagonal_averaging",
              "tech_mt11_bilinear_width_conversion"
            ],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "author_or_audit_extension",
          "outstanding_mathematical_gaps": [],
          "report": "finite-approximations-audit.pdf",
          "required_clarifications": ["New proof inside referee report; not yet independently re-audited"],
          "status": "V1",
          "verdict": "proved_inside_audit_report"
        }
      },
      {
        "id": "fg_ad25_unindexed_label_conversion",
        "title": "Unindexed-Label to Strong-Width Conversion ($L_M \\subseteq S_{\\frac12\\binom{2M}{M}}$)",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-17",
        "statement": "Converts approximations using at most $M$ unindexed labels per point into strong indexed width: $L_M \\subseteq S_{\\frac12\\binom{2M}{M}}$ (giving $1, 3, 10, 35, 126, 462$ for $M=1,\\ldots,6$).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [16, -15],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Unindexed-label bound",
            "manuscript_id": "ms_fa_audit",
            "techniques": [
              "tech_diagonal_averaging",
              "tech_mt11_bilinear_width_conversion"
            ],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "author_or_audit_extension",
          "outstanding_mathematical_gaps": [],
          "report": "finite-approximations-audit.pdf",
          "required_clarifications": ["New proof inside referee report; not yet independently re-audited"],
          "status": "V1",
          "verdict": "proved_inside_audit_report"
        }
      },
      {
        "id": "fg_ad26_structured_cartesian_covers",
        "title": "Structured Cartesian-Cover Criterion for $(U)$ and $(S)$",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-17",
        "statement": "Subexponential Cartesian-power covering growth implies hyper-$u$-amenability ($U$) under structural constraints on the covers (common coordinate order, finite output suffixes, countably many prefix tests), and an additional finite-coloring condition characterizes summable-ideal approximation ($S$).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-12, -8],
        "proof_traits": ["unifying"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Structured covering criterion",
            "manuscript_id": "ms_fa_audit",
            "techniques": ["tech_hellinger_tensor"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "author_or_audit_extension",
          "outstanding_mathematical_gaps": [],
          "report": "finite-approximations-audit.pdf",
          "required_clarifications": ["New proof inside referee report; not yet independently re-audited"],
          "status": "V1",
          "verdict": "proved_inside_audit_report"
        }
      },
      {
        "id": "fg_ad27_stabilizer_reversal",
        "title": "Stabilizer-Controlled Reversal ($A \\Rightarrow S$) on $\\sigma$-Compact Polish Spaces",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-17",
        "statement": "For continuous actions on $\\sigma$-compact Polish spaces, establishes the partial hierarchy reversal $A \\Rightarrow S$ under a stabilizer-limit condition (covering amenable stabilizers and stabilizer maps continuous on countably many compact pieces, even when stabilizers are nonamenable).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [7, -23],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Section 9 (stabilizer-limit reversal)",
            "manuscript_id": "ms_fa_audit",
            "techniques": ["tech_hellinger_tensor"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 2,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "author_or_audit_extension",
          "outstanding_mathematical_gaps": [],
          "report": "finite-approximations-audit.pdf",
          "required_clarifications": ["New proof inside referee report; exact general stabilizer-limit condition in Sec. 9"],
          "status": "V1",
          "verdict": "proved_inside_audit_report"
        }
      },
      {
        "id": "fg_ad28_subexp_overlap_forests",
        "title": "Subexponential Overlap Alternative on Borel Forests",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-16",
        "statement": "On a bounded-degree Borel forest $G$, if at arbitrarily large radii $R$ a single Borel probability kernel gives every pair at distance $\\le R$ overlap at least $\\exp(-o(R))$, then uniformly small edge defects are achieved by kernels with uniformly bounded propagation; otherwise, exponentially strong finitely additive obstructions exist.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-8, -32],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Subexponential overlap alternative",
            "manuscript_id": "ms_amenability_audit_3",
            "techniques": ["tech_kernel_defects"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 2,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "author_or_audit_extension",
          "outstanding_mathematical_gaps": [],
          "report": "amenability-audit(3).tex",
          "required_clarifications": ["New theorem proved inside referee report; no subsequent independent audit identified"],
          "status": "V1",
          "verdict": "proved_inside_audit_report"
        }
      },
      {
        "id": "fg_ad29_prescribed_dense_selection",
        "title": "Failure of Selection from Prescribed Universally Dense Families",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-16",
        "statement": "On the infinitely-often-one part of $E_0$, pointwise finite-lottery approximation can fail when constrained to a prescribed universally dense family: for any fixed sequence of column choices, gap lengths can be chosen to defeat them even though the iterated approximation limit vanishes (a selection-procedure obstruction within a hyperfinite relation).",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [18, -26],
        "proof_traits": ["playful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Selection obstruction on E_0",
            "manuscript_id": "ms_amenability_audit_3",
            "techniques": [],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "author_or_audit_extension",
          "outstanding_mathematical_gaps": [],
          "report": "amenability-audit(3).tex",
          "required_clarifications": ["Proved inside referee report; obstructs selection procedures rather than separating CBER classes"],
          "status": "V1",
          "verdict": "proved_inside_audit_report"
        }
      },
      {
        "id": "fg_alekos_sigma12_density",
        "title": "Partial $\\Sigma^1_2$-Completeness & Independent Density-Ideal Hit",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-17",
        "statement": "Partial results toward whether a measure-hyperfinite non-hyperfinite CBER forces hyperfiniteness to be $\\Sigma^1_2$-complete, independently rediscovering the density-zero ideal characterization of measure hyperfiniteness.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-10, -28],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Sec. 1.4 & Sec. 6.1 (email summary)",
            "manuscript_id": "ms_kechris_sigma12",
            "techniques": [],
            "verification": "email_claim"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_amenable_successor_necessary",
        "title": "Necessary Uniform Approximation Condition for Amenable $E_0$-Successors",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-19",
        "statement": "Establishes a necessary uniform approximation condition (single threshold, simultaneous applicability to every Borel restriction, finite-label approximation, and uniform kernel construction) for any amenable immediate successor of $E_0$, with treeability and non-domination consequences.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-25, -18],
        "proof_traits": ["delicate"],
        "proofs": [
          {
            "audits": [
              {
                "auditor_manuscript": "ms_successor_families_referee",
                "verdict": "V3: correct with minor repairs (deterministic tie-breaking rule & explicit family equivalence)"
              }
            ],
            "drops_dependencies": [],
            "location": "Main Theorem (A necessary condition for amenable successors)",
            "manuscript_id": "ms_biased_successors",
            "techniques": [],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "independent_ai_referee",
          "outstanding_mathematical_gaps": [],
          "report": "successor-families-referee.pdf",
          "required_clarifications": [
            "Deterministic tie-breaking rule for uniform kernel construction",
            "Explicit equivalence with previously published family formulation"
          ],
          "status": "V3",
          "verdict": "correct_with_minor_repairs"
        }
      },
      {
        "id": "fg_approx_hierarchy_u_s",
        "title": "Approximation Ladder $(H) \\Rightarrow (S) \\Rightarrow (U) \\Rightarrow (R) \\Rightarrow (A)$",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-16",
        "statement": "Establishes $(H) \\Rightarrow (S) \\Rightarrow (U) \\Rightarrow (R) \\Rightarrow (A)$: hyper-u-amenability $(U)$ equals finite expected coalescence time; locally finite u-amenability resolves Elek-Timar Q7.2(1); for treeable CBERs $(H) \\Leftrightarrow (S) \\Leftrightarrow (U)$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-12, -14],
        "proof_traits": [
          "probabilistic",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [
              {
                "auditor_manuscript": "ms_fa_audit",
                "verdict": "sound (repairs ET24 Prop. 7.2 sketch flaw)"
              }
            ],
            "drops_dependencies": ["Uniform support-radius bound"],
            "location": "Theorems 4-6, Prop. 7.3",
            "manuscript_id": "ms_amen_paper",
            "techniques": ["tech_exp_clock_rounding"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 2,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": ["Applies to supplied PDFs rather than LaTeX sources; external attribution clarifications requested"],
          "machine_verified": false,
          "method": "independent_ai_referee",
          "outstanding_mathematical_gaps": [],
          "report": "finite-approximations-audit.pdf",
          "required_clarifications": [
            "Joint Borelness of random objects must be stated explicitly",
            "Localized criticism of an auxiliary random binary-tree automorphism argument (does not affect principal theorems)"
          ],
          "status": "V3",
          "verdict": "correct_subject_to_explicit_conventions"
        }
      },
      {
        "id": "fg_bernoulli_antimodularity",
        "title": "Antimodularity & Strong-Ergodic Decomposition for Nonsingular Shifts",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-20",
        "statement": "Diffuse Borel homomorphisms from any positive subrelation $R$ of a nonsingular Bernoulli shift into a modular action, bi-Lipschitz doubling-space action, or compact isometric action force $\\mu$-hyperfiniteness—separating shift successors from all finite-tower successors.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-24, 14],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 1 & 2",
            "manuscript_id": "ms_bernoulli_hom",
            "techniques": ["tech_hellinger_tensor"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["astra-bernoulli-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Does not inherit V3 status from earlier successor referee reports (R02/R12)"],
          "status": "V0",
          "verdict": "audit_assignment_only_completed_verdict_not_recovered"
        }
      },
      {
        "id": "fg_between_e0_l1",
        "title": "Yang Zheng: CBER Strictly Between $E_0$ and $\\mathbb{R}^{\\mathbb{N}}/\\ell^1$",
        "kind": "result",
        "status": "proved",
        "cluster": "e0_successors",
        "date": "2026-12-19",
        "statement": "Constructs a countable Borel equivalence relation $F$ satisfying $E_0 <_B F <_B \\mathbb{R}^{\\mathbb{N}}/\\ell^1$, proving there is no dichotomy below $\\mathbb{R}^{\\mathbb{N}}/\\ell^1$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-46, 15],
        "proof_traits": ["delicate"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Main Theorem (arXiv:2612.31785v1)",
            "manuscript_id": "ms_zheng_l1",
            "techniques": [],
            "verification": "human_checked"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_biased_coin_successors",
        "title": "Biased-Coin & Single-Cantor-Set Type $\\mathrm{III}_1$ Successors",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-20",
        "statement": "Vaes-Wahl biased coin measures $\\mu_\\lambda$ on relative Kurtz-random points give continuum-many pairwise incomparable Borel & measure $E_0$-successors distinguished by closed Jacobian subgroups (extending to continuum $F_\\sigma$ type $\\mathrm{III}_1$ successors on one Cantor set $K$).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-34, 16],
        "proof_traits": [
          "playful",
          "probabilistic"
        ],
        "proofs": [
          {
            "audits": [
              {
                "auditor_manuscript": "ms_successor_families_referee",
                "verdict": "V3: correct with minor clarifications (RN transport direction, positive common mass, fixed oracle)"
              }
            ],
            "drops_dependencies": ["Random permutation models (pure finite conditional probabilities)"],
            "location": "Theorem 1 & sec. 2 (plus Cantor-set type III_1 family)",
            "manuscript_id": "ms_biased_successors",
            "techniques": [
              "tech_fractional_orient",
              "tech_jacobian_rigidity"
            ],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": ["Private sources [G] and [BC] unavailable for attribution checks (gluing/lottery arguments reconstructed in report)"],
          "machine_verified": false,
          "method": "independent_ai_referee",
          "outstanding_mathematical_gaps": [],
          "report": "successor-families-referee.pdf",
          "required_clarifications": [
            "Direction of measure transport in Radon-Nikodym calculation",
            "Fixed oracle in relativized construction",
            "Positive common mass in error estimate"
          ],
          "status": "V3",
          "verdict": "correct_with_minor_clarifications"
        }
      },
      {
        "id": "fg_binary_kurtz_successor",
        "title": "Explicit Binary-Shift Kurtz-Random & Full-Cantor Successors",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-20",
        "statement": "The fair $\\mathbb{F}_2$-Bernoulli shift on Kurtz-random points (and on any standard stronger algorithmic randomness class, all yielding the same degree) is an explicit Borel & measure $E_0$-successor with a computable $F_\\sigma$ Cantor section; Hall's theorem gives a free continuous action on all of Cantor space.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-30, 12],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [
              {
                "auditor_manuscript": "ms_binary_referee",
                "verdict": "sound (principal assertions endorsed by independent referee report)"
              }
            ],
            "drops_dependencies": ["Inverse-limit towers (elementary 5-page shift/Hall construction)"],
            "location": "Theorems 1 & 3 (plus 13 algorithmic randomness classes in email)",
            "manuscript_id": "ms_binary_successors",
            "techniques": ["tech_fractional_orient"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 2,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "independent_ai_referee",
          "outstanding_mathematical_gaps": [],
          "report": "binary-successors-referee.pdf",
          "required_clarifications": ["Computably parametrized Cantor set with computable points lives in an enlarged domain (computable points are not Kurtz-random)"],
          "status": "V3",
          "verdict": "favorable_referee_assessment"
        }
      },
      {
        "id": "fg_boolean_faithful_complete",
        "title": "Faithful Borel Completeness of Countable Boolean Algebras (Lean)",
        "kind": "result",
        "status": "proved",
        "cluster": "polish_quotients",
        "date": "2026-12-01",
        "statement": "Countable Boolean algebras are faithfully Borel complete (with Lean 4 formalization), strengthening Camerlo-Gao's Borel completeness theorem.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-12, 27],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Main Theorem & Sec. 1.4 (Lean 4 formalized)",
            "manuscript_id": "ms_ghm_boolean",
            "techniques": [],
            "verification": "lean_formalized"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_borel_cardinal_hf",
        "title": "Hyperfiniteness via Borel Cardinal Characteristics (Pseudo-Intersection & $\\operatorname{cov}(\\mathcal{M})$)",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-23",
        "statement": "Hyperfiniteness is equivalent to Borel pseudo-intersection (even in its single-function formulation) and to a Borel infinite-agreement property for sequences of finite alphabets associated with $\\operatorname{cov}(\\mathcal{M})$, answering questions from the Coskey-Schneider program.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [0, 22],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 1-2",
            "manuscript_id": "ms_borel_cardinal",
            "techniques": ["tech_mt02_cardinal_selection"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_cartesian_covers",
        "title": "Hellinger Tensorization & Cartesian-Power Covering Dichotomy",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-16",
        "statement": "Exact tensorization of Hellinger affinity yields an exponential obstruction for non-amenable CBERs: $E$ is amenable iff $\\gamma^\\times(P_n) < b$ for each $b > 1$ (else $\\gamma(P_n) \\to \\infty$), and $(S)$ holds iff one exhaustion has $\\gamma^\\times(P_n) = 1$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-8, -10],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [
              {
                "auditor_manuscript": "ms_fa_audit",
                "verdict": "sound"
              }
            ],
            "drops_dependencies": [],
            "location": "Theorems 2, 3; Cor. 5.4; Prop. 6.3",
            "manuscript_id": "ms_amen_paper",
            "techniques": ["tech_hellinger_tensor"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": ["Applies to supplied PDFs rather than LaTeX sources; external attribution clarifications requested"],
          "machine_verified": false,
          "method": "independent_ai_referee",
          "outstanding_mathematical_gaps": [],
          "report": "finite-approximations-audit.pdf",
          "required_clarifications": [
            "Joint Borelness of random objects must be stated explicitly",
            "Localized criticism of an auxiliary random binary-tree automorphism argument (does not affect principal theorems)"
          ],
          "status": "V3",
          "verdict": "correct_subject_to_explicit_conventions"
        }
      },
      {
        "id": "fg_ch12_frechet_collapse",
        "title": "Collapse of Transfinite Frechet Amenability (Problem 9.13)",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-16",
        "statement": "For every countable ordinal $\\alpha \\ge 1$, $\\alpha$-amenability coincides with Borel amenability, collapsing the transfinite Frechet amenability hierarchy at level 1 (Problem 9.13).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [4, -22],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 1.2(a) (CBER Ch. 11-12, p. 305, 329)",
            "manuscript_id": "ms_meas_hyp",
            "techniques": ["tech_diagonal_averaging"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch13_finite_index_treeable",
        "title": "Chen-Tserunyan-Tucker-Drob: Finite-Index Treeability (10.7)",
        "kind": "result",
        "status": "proved",
        "cluster": "treeability_structurability",
        "date": "2026-10-15",
        "statement": "Every finite-index Borel extension of a Borel treeable CBER is Borel treeable (settling Jackson-Kechris-Louveau, Problem 10.7) via canonical median-subalgebra merging of finitely many trees.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [24, -8],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "CBER Ch. 13, p. 350",
            "manuscript_id": "ms_ch13_ctt",
            "techniques": ["tech_median_merging"],
            "verification": "human_checked"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch14_measure_treeable",
        "title": "Measure-Treeable Non-Treeable CBER & $\\mu$-Treeable Finite Index (10.9)",
        "kind": "result",
        "status": "claimed",
        "cluster": "treeability_structurability",
        "date": "2026-12-16",
        "statement": "Settles Problem 10.9 completely: (ii) $\\mu$-treeability passes to finite-index extensions (from Ch. 13); (i) there exists a measure-treeable CBER that is not treeable (amalgamated free product + Baire category & relative cost).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [30, -6],
        "proof_traits": ["delicate"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "CBER Ch. 14, p. 402 (Slutsky hexagon:2612.04671 & note)",
            "manuscript_id": "ms_ch14_slutsky",
            "techniques": ["tech_median_merging"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch15_cn_structurable",
        "title": "Borel Restrictions of $\\mathcal{C}_n$-Simplicial Structures (10.31)",
        "kind": "result",
        "status": "claimed",
        "cluster": "treeability_structurability",
        "date": "2026-12-19",
        "statement": "Contractible simplicial $\\mathcal{C}_n$-structurability ($n \\ge 2$) is downward closed under $\\le_B$ for dimension $\\le n$ (aperiodic CBERs); exact dimension $n$ holds iff every class has $\\ge n+1$ points.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [36, -1],
        "proof_traits": ["delicate"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "CBER Ch. 15, p. 430",
            "manuscript_id": "ms_ch15_cn",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch16_finite_index_free",
        "title": "Chen: Finite-Index Extensions of Essentially Free CBERs (11.4)",
        "kind": "result",
        "status": "proved",
        "cluster": "treeability_structurability",
        "date": "2026-09-10",
        "statement": "The map $E \\mapsto E^{\\mathrm{fin}}$ preserves essential freeness via wreath-product actions $\\Gamma^n \\times S_n$, proving finite-index extensions of essentially free CBERs are essentially free (Problem 11.4).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [24, 5],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "CBER Ch. 16, p. 440",
            "manuscript_id": "ms_ch16_chen",
            "techniques": [],
            "verification": "human_checked"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch17_rec_iso_partial",
        "title": "Partial Results on $\\cong^2_{\\mathrm{rec}}$ & $\\equiv_T <_B \\cong^2_{\\mathrm{rec}}$ (12.7)",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-19",
        "statement": "Strengthens Marks's measure universality of $\\cong^2_{\\mathrm{rec}}$ to comeager $\\mu$-conull continuous equivariant injections; Buried Gem (Thm 6.1): $\\bigsqcup_\\omega \\equiv_T \\le_B \\cong^2_{\\mathrm{rec}}$, hence $\\equiv_T <_B \\cong^2_{\\mathrm{rec}}$ via Steifer.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [26, 32],
        "proof_traits": ["surprising"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 2.1 & 6.1 (CBER Ch. 17 & App., p. 444, 544)",
            "manuscript_id": "ms_ch17_rec",
            "techniques": ["tech_steifer_cofinality"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch18_steifer_nonuniv",
        "title": "Steifer: Nonuniversality of Turing Equivalence (12.22)",
        "short_title": "Turing equivalence is not universal",
        "kind": "result",
        "status": "proved",
        "cluster": "turing_boundedness",
        "date": "2026-12-09",
        "statement": "In $\\mathrm{ZF}+\\mathrm{DC}$, every countable-to-1 Borel homomorphism of $\\equiv_T$ has range meeting every Turing cone, yielding $\\equiv_T \\sqcup \\equiv_T \\not\\le_B \\equiv_T$ so $\\equiv_T$ is weakly universal but not universal (Problem 12.22).",
        "summary": "Turing equivalence relates two reals when each computes the other. It is not the most complicated countable Borel equivalence relation: even two disjoint copies of it cannot be reduced to one.",
        "axioms": "ZF+DC",
        "horizon_tier": "frontier",
        "pos": [22, 23],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Martin's Conjecture"],
            "location": "arXiv:2612.13960 / hexagon:2612.00938v1 (CBER Ch. 18, p. 459)",
            "manuscript_id": "ms_ch18_steifer",
            "techniques": ["tech_steifer_cofinality"],
            "verification": "human_checked"
          }
        ],
        "strength_tier": 3,
        "headline": "turing",
        "importance": 3
      },
      {
        "id": "fg_ch19_cone_constancy_partial",
        "title": "Partial Cone Constancy for $\\equiv_T \\to E_0$ (Problem 12.25)",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-19",
        "statement": "Proves random-real stability on a cone for Borel homomorphisms $\\equiv_T \\to E_0$, forces Turing incomparability on a cone for any counterexample, and proves cone constancy for hyperarithmetic-invariant and finite-rank arithmetic maps.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [14, 33],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "CBER Ch. 19, p. 479",
            "manuscript_id": "ms_ch19_1225",
            "techniques": ["tech_steifer_cofinality"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch1_qbi_independence",
        "title": "Independence of Quotient Borel Isomorphism (Problem 3.34)",
        "kind": "result",
        "status": "claimed",
        "cluster": "polish_quotients",
        "date": "2026-12-14",
        "statement": "Proposed independence for Problem 3.34: under CH (or $\\mathrm{cof}(\\mathcal{N})=\\aleph_1$), an $E_0$-successor $R$ inside the fair $\\mathbb{F}_2$-shift satisfies $R \\cong^q_B E_0$ despite $R \\not\\sim_M E_0$; from $\\omega$ Woodin cardinals + a measurable, every quotient isomorphism lifts; conull Pair is consistent from $\\mathrm{Con}(\\mathrm{ZFC})$.",
        "axioms": "ZFC + CH / Woodins",
        "horizon_tier": "frontier",
        "pos": [-28, 25],
        "proof_traits": ["deep_machinery"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 1.1-1.3 (CBER Ch. 1, p. 4)",
            "manuscript_id": "ms_ch1_qbi",
            "techniques": [
              "tech_admissible_entropy",
              "tech_fractional_orient"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch20_no_meets_joins",
        "title": "Failure of Meets and Joins for CBER Degrees (Problem 13.3)",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-19",
        "statement": "Constructs two free continuous $\\mathbb{F}_2$-actions (via profinite $\\prod_{p\\in S}\\mathrm{SL}_2(\\mathbb{Z}_p)$, Ioana rigidity, and Saint Raymond separation) having neither a meet nor a join under $\\le_B$ (refuting Problem 13.3).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [4, 27],
        "proof_traits": ["deep_machinery"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "CBER Ch. 20, p. 487",
            "manuscript_id": "ms_ch20_133",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch21_22_structurability",
        "title": "Quantifier-Free Structurability Characterizations (14.12 & 14.13)",
        "kind": "result",
        "status": "claimed",
        "cluster": "treeability_structurability",
        "date": "2026-12-19",
        "statement": "Characterizes both hyperfiniteness-forcing (14.12) and universally structuring (14.13) $L_{\\omega_1\\omega}$ theories via quantifier-free interpretability over the auxiliary theory $U$ of rigid commutative magmas; every aperiodic CBER admits a Borel $\\mathbb{Q}\\times\\mathbb{Z}$ ordering.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [37, 5],
        "proof_traits": ["unifying"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Trivial definable closure in Marks's criterion"],
            "location": "Theorems 1 & 2, Cor. 9 (CBER Ch. 21-22, p. 493)",
            "manuscript_id": "ms_ch21_struct",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch23_compact_realization",
        "title": "Countable-to-1 Martin's Conjecture & Compact Realization Constraints (15.5)",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-19",
        "statement": "Proves Part I of Martin's Conjecture for countable-to-1 Borel maps ($f(x) \\ge_T x$ on a cone), equates compact/locally-compact/partial-homeomorphism zero-dimensional realizations, and rules out piecewise-continuous or jump-coding candidates (Problem 15.5).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [30, 25],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "CBER Ch. 23, p. 507",
            "manuscript_id": "ms_ch23_compact",
            "techniques": ["tech_steifer_cofinality"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch24_generic_hf",
        "title": "Generic Hyperfiniteness & Comeager-Section Selector Criterion (16.2)",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-19",
        "statement": "Establishes generic hyperfiniteness $GH(G)$ for solvable/hyperabelian groups, locally finite-asdim ascending normal series, and tree products with finite edge groups; Buried Gem (Thm 6.1): $E$ hyperfinite $\\iff$ every Borel set with comeager sections admits a Borel selector invariant modulo $=^*$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [16, -12],
        "proof_traits": ["surprising"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "CBER Ch. 24 & Appendix (Thm 6.1), p. 525, 547",
            "manuscript_id": "ms_ch24_gh",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch2_kalton_ec",
        "title": "Kalton-Space Quotient Refuting Problem 4.16 ($EC(G)$)",
        "kind": "result",
        "status": "claimed",
        "cluster": "polish_quotients",
        "date": "2026-12-10",
        "statement": "Quotient $Y/D$ of Kalton's quasi-Banach space by a discrete subgroup $D$ with $\\pi(D)$ dense in $\\ell^1$ is a non-locally compact abelian Polish group with property $EC(G)$ (refuting Problem 4.16); lacunary complete sections do characterize local compactness.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-34, 33],
        "proof_traits": ["playful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 2.7, 4.7, 5.1, 6.1, A.2 (CBER Ch. 2, p. 25)",
            "manuscript_id": "ms_ch2_kalton",
            "techniques": ["tech_stormy_pseudolength"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch3_countable_sections",
        "title": "Countable Borel Sections from Equivalent Measures (Problem 4.18)",
        "kind": "result",
        "status": "claimed",
        "cluster": "polish_quotients",
        "date": "2026-12-18",
        "statement": "Classwise equivalent Borel probability kernels on $E$ automatically yield a complete countable Borel section without assuming $\\sigma$-smoothness (answering Problem 4.18 via averaged conditional laws and martingale convergence).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-22, 37],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["sigma-smoothness hypothesis in Kechris Thm 4.17"],
            "location": "Theorem 1, Cor. 6 (CBER Ch. 3, p. 71)",
            "manuscript_id": "ms_ch3_418",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch4_fo_isomorphism",
        "title": "Realizing Every CBER by a Complete Small First-Order Theory (Problem 4.27)",
        "kind": "result",
        "status": "claimed",
        "cluster": "polish_quotients",
        "date": "2026-12-18",
        "statement": "Every CBER with infinitely many classes is Borel bireducible with isomorphism of countable models of a complete small first-order theory (answering Problem 4.27 positively, with an explicit $E_0$ theory).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-14, 33],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 2 & 3 (CBER Ch. 4, p. 76)",
            "manuscript_id": "ms_ch4_427",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch5_bb_not_hf",
        "title": "Borel-Bounded Non-Hyperfinite Treeable CBER (Problem 8.25(i))",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-19",
        "statement": "A profinite lossless expander of Grebik-Lutz has hyperfinite null restrictions and is therefore treeable, non-hyperfinite, and Borel-bounded (refuting Problem 8.25(i)); also proves all CBERs Borel-bounded $\\iff \\equiv_T$ Borel-bounded and rules out $\\sigma$-continuous shift bounds.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [2, 16],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 1.1, 1.2, 7.2, 8.1 (CBER Ch. 5, p. 83)",
            "manuscript_id": "ms_ch5_bb",
            "techniques": [
              "tech_fractional_orient",
              "tech_hellinger_tensor"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch6_solvable_lean",
        "title": "Everywhere Hyperfiniteness for Countable Solvable Groups (Lean)",
        "kind": "result",
        "status": "proved",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-18",
        "statement": "Every Borel action of a countable solvable group (arbitrary stabilizers) generates a hyperfinite CBER everywhere, proved by derived-length induction with recurrent binary records and abelian grids (Lean-formalized).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [14, -22],
        "proof_traits": ["deep_machinery"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Freeness / measure-null exceptions"],
            "location": "CBER Ch. 6, p. 126 (references Lean formalization)",
            "manuscript_id": "ms_ch6_solvable",
            "techniques": [],
            "verification": "lean_formalized"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_ch7_e2_counterexample",
        "title": "Lupini Counterexample to the $E_2$ Dichotomy",
        "kind": "result",
        "status": "proved",
        "cluster": "e0_successors",
        "date": "2026-12-16",
        "statement": "Right translation of $\\mathbb{F}_2$ on its pro-2 completion realizes as a closed restriction of $E_2$ via successive homology covers, yielding $E_0 <_B R <_B E_2$ and refuting the Hjorth-Kechris $E_2$ dichotomy (Problem 8.42).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-44, 14],
        "proof_traits": ["playful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "CBER Ch. 7, p. 133",
            "manuscript_id": "ms_ch7_lupini",
            "techniques": ["tech_homology_covers"],
            "verification": "human_checked"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_compact_real_prop_a",
        "title": "Compact Realizations, Borel Property A & Summable Finite Approximations",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Connects summable separation proportions of bounded finite lotteries, Borel property A for bounded-geometry metrics, and compact realizations of CBERs—bridging coarse geometry and Borel finite-approximation theory.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-15, -8],
        "proof_traits": ["unifying"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Main Theorems",
            "manuscript_id": "ms_compact_realizations",
            "techniques": ["tech_mt06_lottery_metric_compact"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_continuum_borel_successors",
        "title": "Continuum Incomparable Borel Successors at Every Cost $[2,\\infty]$",
        "short_title": "Continuum-many successors of E₀",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-15",
        "statement": "Constructs a Borel family $(F_{t,c})_{2^{\\mathbb{N}} \\times [2,\\infty]}$ of pairwise incomparable Borel and measure successors of $E_0$ realizing every cost $c \\in [2,\\infty]$, with point-fiber collapse for cross-branch homomorphisms and compression-1 rigidity.",
        "summary": "There is no single next step above $E_0$. Continuum-many pairwise incomparable relations lie strictly above $E_0$ with nothing strictly in between. This is already true among treeable relations, whose classes can be given the structure of a tree in a Borel way.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-32, 0],
        "proof_traits": [
          "deep_machinery",
          "probabilistic"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Gaboriau cost & compression theory (elementary finite quotient linear algebra & equal-measure matching alternative)"],
            "location": "Theorem 1, Cor. 11",
            "manuscript_id": "ms_bse26",
            "techniques": [
              "tech_admissible_entropy",
              "tech_fractional_orient",
              "tech_mt08_elementary_cost_replacement",
              "tech_twisted_spectral"
            ],
            "verification": "ai_audited"
          },
          {
            "audits": [
              {
                "auditor_manuscript": "ms_finite_covers_review",
                "verdict": "V3: correct as stated in ZFC (minor metric-completeness & ordering clarifications)"
              }
            ],
            "drops_dependencies": ["Bordenave-Collins (replaced by self-contained trace bound)"],
            "location": "Theorem 1, Cor. 6.1 (also CBER Ch. 8)",
            "manuscript_id": "ms_successors",
            "techniques": [
              "tech_admissible_entropy",
              "tech_fractional_orient",
              "tech_twisted_spectral"
            ],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 3,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "independent_ai_referee",
          "outstanding_mathematical_gaps": [],
          "report": "finite-covers-review.tex; successorproofs-review.tex",
          "required_clarifications": [
            "Use compact inverse limit before restricting to the free part for metric completeness",
            "Clarify order of null-set hyperfiniteness vs. ergodic partitioning",
            "Clarify departure definition in shortest-connector argument",
            "Nested two-lift claim explicitly excluded from V3 verdict in successorproofs-review.tex"
          ],
          "status": "V3",
          "verdict": "correct_as_stated"
        },
        "headline": "successors",
        "importance": 2,
        "human_check": {
          "state": "in_progress",
          "note": "A group has started checking this result, for which there are many AI-written proofs. No one yet claims a full verification."
        }
      },
      {
        "id": "fg_cu01_commuting_pair_coboundary",
        "title": "Equal-Iterate Reduction & Eventual-Coboundary Criterion for $E_0(E_S, A)$",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-25",
        "statement": "Reduces the Increasing Union Problem to $E_0(E, T)$ for a hyperfinite $E$ and Borel automorphism $T$ preserving $E$ (Prop. 2.1). For any commuting countable-to-1 pair $(S, A)$ with $S$ aperiodic, $E_0(E_S, A)$ is hyperfinite iff its shift cocycle $\\beta$ is an eventual coboundary, even modulo integers $q_n \\to \\infty$ (Thm 2.2).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [22, -23],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Prop. 2.1 & Thm 2.2",
            "manuscript_id": "ms_countable_results",
            "techniques": ["tech_diagonal_averaging"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Written and hand-checked by Claude only; no independent human or referee check yet"],
          "status": "V0",
          "verdict": "author_only_unchecked"
        }
      },
      {
        "id": "fg_cu02_asdim_smooth_kernels",
        "title": "Smooth Stage-Kernel Hyperfiniteness for Finite-$\\mathrm{asdim}_B$ Group Cocycles",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-25",
        "statement": "If $\\beta: H \\to \\Gamma$ is a Borel cocycle into a finitely generated group $\\Gamma$ whose free Borel actions have Borel asymptotic dimension $\\le m$, and $H = \\bigcup_n H_n$ with $\\ker\\beta \\cap H_n$ smooth for every $n$, then $H$ is hyperfinite (directly extending the $\\Gamma = \\mathbb{Z}$ theorem of `ordered-unions.tex`).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [26, -26],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["CJM+23 asymptotic-dimension black box (direct quotient-orbit proof)"],
            "location": "Thm 3.1",
            "manuscript_id": "ms_countable_results",
            "techniques": ["tech_diagonal_averaging"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Written and hand-checked by Claude only; no independent human or referee check yet"],
          "status": "V0",
          "verdict": "author_only_unchecked"
        }
      },
      {
        "id": "fg_cu03_universal_pair_recovery",
        "title": "Universal Commuting Pair & Bounded Recovery Characterization",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-25",
        "statement": "Constructs an explicit universal commuting pair $(S, A)$ on a Borel space $U$ inside Turing equivalence (Thm 4.1). Bounded recovery of points from deep iterates $S^i A^k y$ via partial Borel maps forces hyperfiniteness (Thm 4.2); with a Borel homomorphism $t: H \\to E_0$ as an oracle $t(y)[k]$, bounded recovery characterizes hyperfiniteness exactly (Thm 4.3).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [16, -24],
        "proof_traits": ["unifying"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Thms 4.1, 4.2 & 4.3",
            "manuscript_id": "ms_countable_results",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Written and hand-checked by Claude only; no independent human or referee check yet"],
          "status": "V0",
          "verdict": "author_only_unchecked"
        }
      },
      {
        "id": "fg_cu04_single_test_cone_fibres",
        "title": "Single Universal Test for Commuting Pairs & Turing-Cone Fibre Dichotomy",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-25",
        "statement": "On the universal pair $U$, the single recursion-theoretic test $d(y)(n) = \\max(\\{0\\} \\cup \\{\\Phi_e^y(n) : e \\le n\\})$ decides hyperfiniteness of $E_0(E_S, A)$ for all commuting pairs via an $H$-invariant bound or escape (Thm 5.2). Moreover, $H$ on $U$ (and any hhf $E$ up to a jump $(y \\oplus p)^{(\\alpha)}$) is non-hyperfinite iff every Borel homomorphism to $E_0$ has a fibre meeting a full Turing cone up to a real parameter $T$ (Thms 5.3–5.4).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [12, 24],
        "proof_traits": [
          "surprising",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Lemma 5.1, Thms 5.2, 5.3 & 5.4",
            "manuscript_id": "ms_countable_results",
            "techniques": ["tech_escaping_mergers"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Written and hand-checked by Claude only; no independent human or referee check yet"],
          "status": "V0",
          "verdict": "author_only_unchecked"
        }
      },
      {
        "id": "fg_cu05_iterated_union_stages",
        "title": "Iterated Union Hierarchy $C_\\alpha$: Universal Elements & $\\delta^1_2$ Stopping Bound",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-25",
        "statement": "For the transfinite increasing-union hierarchy $C_\\alpha$ starting from $C_0 = \\mathsf{HF}$, the finite stages exhaust $C_\\dagger = \\bigcup_{\\alpha < \\omega_1} C_\\alpha$ iff $C_r = C_{r+1}$ for some finite $r$ (Prop. 6.1). Each $C_\\alpha$ has a universal element $U_\\alpha$ via $L_{\\omega_1\\omega}$ structurability (Chen–Kechris), $C_\\dagger$ has a universal element iff it collapses at some countable $\\alpha$, and any collapse occurs below lightface $\\delta^1_2$ (Thm 6.2).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [11, -29],
        "proof_traits": ["deep_machinery"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Prop. 6.1 & Thm 6.2",
            "manuscript_id": "ms_countable_results",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Written and hand-checked by Claude only; no independent human or referee check yet"],
          "status": "V0",
          "verdict": "author_only_unchecked"
        }
      },
      {
        "id": "fg_cu06_single_test_width_stages",
        "title": "Single Subrelation Test, Iterated Fréchet Invariance & Linear Width $C_r \\subseteq S_{r+1}$",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-25",
        "statement": "Every finite-width $E$ admits a single Borel test $\\phi_E: X \\to \\mathbb{N}^{\\mathbb{N}}$ deciding hyperfiniteness of all Borel subrelations $D \\subseteq E$ via $D$-invariant escapes (Thm 6.3), characterizing $E \\in C_r$ by escapes invariant modulo the $r$-fold iterated Fréchet ideal $\\mathrm{Fin}^r$ (Thm 6.4). Moreover, $C_r \\subseteq S_{r+1}$ for every finite $r$ (improving $S_{2^r}$ from `bounded-width.pdf`, Thm 6.5).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [6, -18],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Thms 6.3, 6.4 & 6.5",
            "manuscript_id": "ms_countable_results",
            "techniques": [
              "tech_diagonal_averaging",
              "tech_escaping_mergers"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Written and hand-checked by Claude only; no independent human or referee check yet"],
          "status": "V0",
          "verdict": "author_only_unchecked"
        }
      },
      {
        "id": "fg_cu07_quotient_fibres_compressible",
        "title": "Hyperfinite Quotient Fibres & Compressible Counterexample Reduction",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-25",
        "statement": "For an hhf relation $H$ with a Borel homomorphism $\\pi: H \\to K$ into a hyperfinite $K$, any Borel family of probability measures $\\mu_z$ on fibres (or Polish product projection) admits an $H$-invariant hyperfinite Borel subset $Y'$ that is $\\mu_z$-conull (or comeager) in every fibre (Thm 7.1). Via ergodic decomposition and Nadkarni's theorem, if any non-hyperfinite hhf relation exists, a compressible one exists (Cor. 7.2).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [0, -24],
        "proof_traits": [
          "beautiful",
          "surprising"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Thm 7.1 & Cor. 7.2",
            "manuscript_id": "ms_countable_results",
            "techniques": ["tech_escaping_mergers"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Written and hand-checked by Claude only; no independent human or referee check yet"],
          "status": "V0",
          "verdict": "author_only_unchecked"
        }
      },
      {
        "id": "fg_cu08_sigma_centered_laver_ideals",
        "title": "Hyperfiniteness Off $\\sigma$-Centered Ideals & on Laver-Property Positive Sets",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-25",
        "statement": "Extending Bursics–Vidnyánszky's distance-coloring method, every CBER is hyperfinite on an invariant Borel set with complement in any $\\sigma$-centered Borel $\\sigma$-ideal (covering meager, Hechler, and eventually-different ideals, Thm 7.4), and on a positive Borel subset inside any positive set of an ideal whose forcing has the Laver property (Laver, Mathias, Miller, Sacks, Cor. 7.5).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [14, -10],
        "proof_traits": ["playful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Thm 7.4 & Cor. 7.5",
            "manuscript_id": "ms_countable_results",
            "techniques": ["tech_mt02_cardinal_selection"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Written and hand-checked by Claude only; no independent human or referee check yet"],
          "status": "V0",
          "verdict": "author_only_unchecked"
        }
      },
      {
        "id": "fg_cu09_second_cohomology_lim1",
        "title": "Second Borel Cohomology of hhf Relations as $\\lim^1$ & Universal Coefficient $Z_1(E)$",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-25",
        "statement": "For $E = \\bigcup_n E_n$ hyperhyperfinite, $H^2(E, A) = 0$ iff every sequence of Borel 1-cocycles $e_n \\in Z^1(E_n, A)$ splits as $a_n - a_{n+1}|_{E_n}$ (Prop. 7.6). For any CBER $E$, vanishing of $H^2(E, A)$ for all Borel abelian groups $A$ is equivalent to $H^2(E, Z_1(E)) = 0$, equivalently a Borel additive 1-chain map $\\sigma: E \\to C_1(E)$ with $\\partial\\sigma(x,y) = y - x$ (Thm 7.7).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [18, -33],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Prop. 7.6 & Thm 7.7",
            "manuscript_id": "ms_countable_results",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Written and hand-checked by Claude only; no independent human or referee check yet"],
          "status": "V0",
          "verdict": "author_only_unchecked"
        }
      },
      {
        "id": "fg_diag_nbb_antibasis",
        "title": "Diagonal Obstructions & Failure of Bases for Non-Borel-Boundedness",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-23",
        "statement": "Multiplying any pmp $\\mathbb{F}_2$-action diagonally by a fixed Bernoulli factor produces a relation failing even randomized Borel non-domination; hence the source in the von Neumann dichotomy can fail randomized non-domination, ruling out bases of any cardinality for failure of Borel boundedness or non-domination under continuous classwise injective homomorphisms.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [16, 17],
        "proof_traits": [
          "probabilistic",
          "surprising"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Spectral-gap hypothesis on the arbitrary second pmp action (supplied by fixed Bernoulli factor)"],
            "location": "Main Theorems",
            "manuscript_id": "ms_diag_obstructions",
            "techniques": ["tech_mt03_fixed_factor_amplification"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["diagonal-obstructions-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "audit_prompt_only_completed_verdict_pending"
        }
      },
      {
        "id": "fg_elem_measure_hyp_amen",
        "title": "Elementary Equivalence: Amenability <=> Measure Hyperfiniteness <=> Density-1",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-16",
        "statement": "Elementary proof that Borel amenability, measure hyperfiniteness, and finite Borel approximation modulo density-zero exceptional sets (even along any countable family of subsequences) are equivalent.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-4, -18],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [
              {
                "auditor_manuscript": "ms_fa_audit",
                "verdict": "sound"
              },
              {
                "auditor_manuscript": "ms_amenability_audit_3",
                "verdict": "V3: Slutsky Thms 1.1–1.2 correct as stated; direct finite-partition proof supplied"
              }
            ],
            "drops_dependencies": [
              "Connes-Feldman-Weiss",
              "Bartl-Kupper pointwise bipolar theorem"
            ],
            "location": "Theorem 1, Lemma 1 (3 pp.; CBER Ch. 11, p. 326)",
            "manuscript_id": "ms_meas_hyp",
            "techniques": [
              "tech_capacitability_minimax",
              "tech_diagonal_averaging",
              "tech_mt10_direct_finite_partition"
            ],
            "verification": "ai_audited"
          },
          {
            "audits": [
              {
                "auditor_manuscript": "ms_fa_audit",
                "verdict": "sound"
              }
            ],
            "drops_dependencies": [
              "Connes-Feldman-Weiss",
              "Bartl-Kupper pointwise bipolar theorem"
            ],
            "location": "Theorem 1, Prop. 6.1",
            "manuscript_id": "ms_amen_paper",
            "techniques": [
              "tech_capacitability_minimax",
              "tech_diagonal_averaging"
            ],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 2,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": ["Applies to supplied PDFs rather than LaTeX sources; external attribution clarifications requested"],
          "machine_verified": false,
          "method": "independent_ai_referee",
          "outstanding_mathematical_gaps": [],
          "report": "amenability-audit(3).tex; finite-approximations-audit.pdf",
          "required_clarifications": [
            "Joint Borelness of random objects must be stated explicitly",
            "Localized criticism of an auxiliary random binary-tree automorphism argument (does not affect principal theorems)"
          ],
          "status": "V3",
          "verdict": "correct_subject_to_explicit_conventions"
        }
      },
      {
        "id": "fg_finite_rank_subshifts_hf",
        "title": "Hyperfiniteness of Conjugacy on Minimal Finite-Rank Subshifts",
        "kind": "result",
        "status": "proved",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-18",
        "statement": "Proves that the topological conjugacy relation on minimal subshifts of finite rank is hyperfinite, partially answering a question of Su Gao.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [18, -17],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Main Theorem (arXiv:2612.30064v1)",
            "manuscript_id": "ms_li_peng_subshifts",
            "techniques": [],
            "verification": "human_checked"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_free_group_overlap",
        "title": "Quantitative Free-Group Overlap Inequality ($\\|K_p\\| \\le \\sqrt{\\|\\lambda(p)\\|}$)",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-23",
        "statement": "For the generalized Bernoulli action of Thompson's group $F$, the overlap operator associated with a countable-to-1 Borel map from a free nonsingular $\\mathbb{F}_2$-action satisfies $\\|K_p\\| \\le \\sqrt{\\|\\lambda(p)\\|}$, supplying a quantitative obstruction underlying negative countable-to-1 homomorphism results.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-21, 11],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Main Inequality",
            "manuscript_id": "ms_free_group_overlap",
            "techniques": [
              "tech_mt04_overlap_operator",
              "tech_thompson_disjoint"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_g0_even_levels",
        "title": "The $\\mathbb{G}_0$ Dichotomy at Even Projective Levels ($\\boldsymbol{\\Sigma}^1_{2n+2}$)",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-25",
        "statement": "Under $\\mathrm{Det}(\\boldsymbol{\\Delta}^1_{2n})$, every $\\boldsymbol{\\Sigma}^1_{2n+2}$ digraph on a Polish space admits either a continuous homomorphism from $\\mathbb{G}_0$ or a prewellordering coloring of length at most $\\boldsymbol{\\delta}^1_{2n+1}$ defined by the club quantifier on the countable subsets of $\\boldsymbol{\\delta}^1_{2n+1}$. Under $\\mathrm{Det}((\\omega+1)\\text{-}\\boldsymbol{\\Pi}^1_{2n+1})$, which follows from $\\mathrm{Det}(\\boldsymbol{\\Delta}^1_{2n+2})$, every such coloring is $\\Delta(\\Game((\\omega+1)\\text{-}\\boldsymbol{\\Pi}^1_{2n+1}))$, hence $\\boldsymbol{\\Delta}^1_{2n+3}$ and $\\aleph_0$-universally Baire, so the alternatives are mutually exclusive. The stronger hypothesis in this second part cannot be weakened to $\\mathrm{Det}(\\boldsymbol{\\Delta}^1_{2n})$. The proof uses no inner models.",
        "axioms": "ZF+DC + Det(Delta^1_{2n}); for exclusivity, Det((omega+1)-Pi^1_{2n+1})",
        "horizon_tier": "frontier",
        "pos": [-58, 39],
        "proof_traits": [
          "beautiful",
          "deep_machinery"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Higher sharps & local companions (replaced by Kueker open games, club quantifier on [delta^1_{2n+1}]^{aleph_0}, and Solovay games)"],
            "location": "Theorem 2, Remark 6.3",
            "manuscript_id": "ms_even_levels_g0",
            "techniques": ["tech_first_failure_games"],
            "verification": "ai_unverified"
          },
          {
            "audits": [
              {
                "auditor": "AI systems",
                "verdict": "The original inner model theory proof was audited repeatedly by AI. The author has not checked it in detail."
              }
            ],
            "drops_dependencies": [],
            "location": "Theorem 1 (earlier Oct 19 higher-sharp / local-companion proof under Det(Sigma^1_{2n+1}))",
            "manuscript_id": "ms_even_projective_g0_oct",
            "techniques": ["tech_uniform_tree_ops"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 3,
        "headline": "g0",
        "importance": 2
      },
      {
        "id": "fg_g0_inductive_like",
        "title": "Inductive-Like $\\mathbb{G}_0$ Dichotomy via Global Companion",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-10-14",
        "statement": "For any boldface inductive-like pointclass $\\Gamma$ with the scale property, every $\\Delta_\\Gamma$ digraph on a Polish space admits either a $\\Delta_\\Gamma$ prewellordering coloring or a continuous homomorphism from $\\mathbb{G}_0$, proved by admissible recursion inside the global companion.",
        "axioms": "ZF+DC",
        "horizon_tier": "frontier",
        "pos": [-64, 32],
        "proof_traits": ["unifying"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 2",
            "manuscript_id": "ms_projective_g0_oct",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_g0_odd_levels",
        "title": "The $G_0$ Dichotomy at Odd Projective Levels ($\\boldsymbol{\\Sigma}^1_{2n+1}$)",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-25",
        "statement": "For $n \\ge 1$ under $\\mathrm{Det}(\\boldsymbol{\\Delta}^1_{2n})$, every $\\boldsymbol{\\Sigma}^1_{2n+1}$ digraph on a Polish space admits either a $\\boldsymbol{\\Delta}^1_{2n+1}$ prewellordering coloring or a continuous homomorphism from $\\mathbb{G}_0$, but not both. The proof uses only games on the integers and trees on ordinals: no inner models, sharps, or generic extensions.",
        "axioms": "ZF+DC + Det(Delta^1_{2n})",
        "horizon_tier": "frontier",
        "pos": [-60, 36],
        "proof_traits": [
          "beautiful",
          "deep_machinery"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Inner models, higher sharps, and generic extensions (pure integer games & trees on ordinals)"],
            "location": "Theorem 1",
            "manuscript_id": "ms_g0_odd_levels",
            "techniques": ["tech_first_failure_games"],
            "verification": "ai_unverified"
          },
          {
            "audits": [
              {
                "auditor": "AI systems",
                "verdict": "The original inner model theory proof was audited repeatedly by AI. The author has not checked it in detail."
              }
            ],
            "drops_dependencies": [],
            "location": "Theorem 1 (earlier Oct 14 higher-sharp / local-companion proof)",
            "manuscript_id": "ms_projective_g0_oct",
            "techniques": [],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 3,
        "headline": "g0",
        "importance": 2
      },
      {
        "id": "fg_hdrt_resolved",
        "title": "Homogeneous Dual Ramsey Theorem via Prescribed-Density Hales-Jewett (Lean)",
        "kind": "result",
        "status": "proved",
        "cluster": "treeability_structurability",
        "date": "2026-12-18",
        "statement": "Proves Hales-Jewett with prescribed rational variable density for finite group actions and deduces the Homogeneous Dual Ramsey Theorem (whenever $k \\mid m$, plus prescribed rational class proportions), showing the ground set size cannot always be a power of two; fully formalized in Lean.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [44, 12],
        "proof_traits": [
          "deep_machinery",
          "playful"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 1 & 2 (arXiv:2612.30251v1; Lean formalized)",
            "manuscript_id": "ms_hdrt_hkst",
            "techniques": ["tech_prescribed_density_hj"],
            "verification": "lean_formalized"
          },
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Hexagon preprint hexagon:2612.03457v1 (independent AI-generated proof)",
            "manuscript_id": "ms_hdrt_bkt",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_hf01_fiber_closure_equiv",
        "title": "Equivalence of Hyperfinite-Fiber Closure Problems ($P\\subseteq H \\iff Q\\subseteq H$)",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-23",
        "statement": "In ZFC, the global closure assertions $P \\subseteq H$ (every CBER with a hyperfinite-to-one Borel homomorphism to $E_0$ is hyperfinite), $Q \\subseteq H$ (every CBER with a hyperfinite-to-one invariant Borel map to equality is hyperfinite), and uniformization of Borel families of hyperfinite restrictions ($(\\Delta_{\\omega^\\omega}\\times E)\\restriction B$ hyperfinite whenever every $E\\restriction B_s$ is) are equivalent—and each implies the Increasing Union Conjecture.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-11, -24],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 1",
            "manuscript_id": "ms_hyperfinite_fibers",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_hf02_local_union_failure",
        "title": "Local Failure of Uniform Finite Exhaustion Inside Increasing Unions",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-23",
        "statement": "If $E$ is a nonhyperfinite increasing union of hyperfinite Borel equivalence relations, then there is a Borel family of hyperfinite restrictions of this same $E$ admitting no jointly Borel sequence of finite exhaustions—localizing failure of uniformization inside the counterexample itself.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-8, -28],
        "proof_traits": ["delicate"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Localizing failure of increasing unions",
            "manuscript_id": "ms_hyperfinite_fibers",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_hf03_nonamenability_fiber_reflection",
        "title": "Reflection of Nonamenability to Individual Point Fibers ($P \\Rightarrow A$)",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-23",
        "statement": "If $E$ is nonamenable and $h: E \\to E_0$ is a Borel homomorphism, then some point fiber $E \\restriction h^{-1}(y)$ is nonamenable; in particular $P(E) \\Rightarrow A(E)$, establishing the negative side of a potential hyperfinite-to-one von Neumann dichotomy.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-15, -20],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Amenability fiber reflection",
            "manuscript_id": "ms_hyperfinite_fibers",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_hf04_compact_reflection_reduction",
        "title": "Compact Reflection Reduction of the Hyperfinite-to-One Dichotomy",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-23",
        "statement": "For treeable CBERs, the hyperfinite-to-one von Neumann dichotomy is equivalent to compact reflection for $P$ (whenever $E$ fails $P$, some compact restriction in an appropriate Polish presentation also fails $P$); for arbitrary CBERs, it is equivalent to compact reflection plus hyper-$u$-amenability $\\Rightarrow P$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-19, -25],
        "proof_traits": ["unifying"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Final corollary",
            "manuscript_id": "ms_hyperfinite_fibers",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_hf05_pi12_hardness_dichotomy",
        "title": "Universal Validity or $\\boldsymbol{\\Pi}^1_2$-Hardness Dichotomy for $Q$",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-23",
        "statement": "For amenable treeable CBERs (and likewise for $W_2$, finite-width, or increasing-union-of-hyperfinite classes), either every relation in the class satisfies $Q$, or $Q$ is uniformly $\\boldsymbol{\\Pi}^1_2$-hard in Borel families from that class—so any $\\boldsymbol{\\Sigma}^1_2$ upper bound for $Q$ would prove $Q$ holds universally on the class.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-6, -34],
        "proof_traits": [
          "beautiful",
          "deep_machinery",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 1",
            "manuscript_id": "ms_equality_fibers",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_hf06_hardness_amplification",
        "title": "Parametrized $\\boldsymbol{\\Pi}^1_2$-Hardness Amplification Lemma",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-23",
        "statement": "General complexity amplification lemma: if $E$ fails $Q$ and admits a Borel family $U_u$ of hyperfinite restrictions with $K_\\sigma$ non-membership sections, then every $\\boldsymbol{\\Pi}^1_2$ set $A$ reduces via an Arsenin–Kunugui Borel family $B_{p,s}$ of invariant subsets (all hyperfinite for $p\\in A$, some equal to $X$ for $p\\notin A$).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-12, -37],
        "proof_traits": ["deep_machinery"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Uniform hardness amplification lemma",
            "manuscript_id": "ms_equality_fibers",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_hf07_orbit_closure_dichotomy",
        "title": "Orbit-Closure Topological Dichotomy for $Q(E)$",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-23",
        "statement": "Exactly one holds: either $E$ satisfies $Q$, or in every appropriate Polish presentation making a generating action continuous there is a nonempty invariant $G_\\delta$ orbit-closure fiber $Y$ on which every orbit is dense and $E\\restriction Y$ is nonhyperfinite.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [0, -30],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Orbit-closure characterization",
            "manuscript_id": "ms_equality_fibers",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_hf08_baire_space_localization",
        "title": "Baire-Space Localization of Potential Obstructions to $Q$",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-23",
        "statement": "If an amenable treeable CBER fails $Q$, then in every sufficiently fine presentation there is an invariant subspace $Y \\cong \\omega^\\omega$ with every orbit dense and every nonempty relatively open subset nonhyperfinite, yet every compact and $\\sigma$-compact subset hyperfinite.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [6, -33],
        "proof_traits": ["surprising"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Baire-space localization",
            "manuscript_id": "ms_equality_fibers",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_hf09_pervasive_domination",
        "title": "Pervasive Continuous Domination Compatible with Generic Hyperfiniteness",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-23",
        "statement": "On the Baire-space obstruction $Y$ of HF08, constructs a continuous $d: Y \\to \\omega^\\omega$ whose image is dominating on every nonempty relatively open subset even after removing any Borel hyperfinite restriction—while the invariant eventual-domination sets $Y_u$ can remain meager, explaining compatibility with generic hyperfiniteness.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [11, -25],
        "proof_traits": ["surprising"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Continuous domination on open subsets",
            "manuscript_id": "ms_equality_fibers",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_hf10_two_element_quotient",
        "title": "Two-Element Invariant Quotient Criterion ($\\mathbb{C}_E = 2 \\Rightarrow E_0$-Successor)",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-23",
        "statement": "If the invariant quotient Boolean algebra $\\mathbb{C}_E \\subseteq \\operatorname{Bor}(X)/\\mathcal{H}_E$ modulo hyperfinite restrictions has only two elements ($\\mathbb{C}_E = 2$), then $E$ is an immediate successor of $E_0$ under Borel reducibility.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-26, -15],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Two-element invariant quotient criterion",
            "manuscript_id": "ms_quotient_fibers",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["astra-quotient-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_hf11_diffuse_forcing_dichotomy",
        "title": "Forcing Alternative for Diffuse Homomorphisms from Successors",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-23",
        "statement": "For any $\\mathbb{C}_E = 2$ relation and diffuse Borel homomorphism $f: E \\to F$ (every class preimage $E\\restriction A_z$ hyperfinite), the quotient algebra $\\mathbb{D}_f$ either collapses $\\omega_1$ or is ccc; in the ccc case, if $K = E\\cap\\ker f$ is nonhyperfinite then forcing with $\\mathbb{D}_f$ produces a generic $E_0 <_B E\\restriction A_{\\dot z} <_B E$, destroying successorhood.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-22, -13],
        "proof_traits": [
          "deep_machinery",
          "surprising"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Principal forcing theorem",
            "manuscript_id": "ms_quotient_fibers",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["astra-quotient-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_hf12_absolute_successor_kernels",
        "title": "Hyperfinite Kernels of Forcing-Absolute Successors",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-23",
        "statement": "If $\\mathbb{C}_E = 2$ and forcing with $\\mathbb{B}_E = \\operatorname{Bor}(X)/\\mathcal{H}_E$ preserves both $\\omega_1$ and immediate successorhood of $E$, then every diffuse Borel homomorphism from $E$ to a CBER has hyperfinite kernel.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-18, -11],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Conditional corollary",
            "manuscript_id": "ms_quotient_fibers",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["astra-quotient-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_hf13_lexicographic_orderability",
        "title": "$\\mathbb{Z}*\\mathbb{Z}$-Orderability from Hyperfinite Kernels",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-23",
        "statement": "If $f: E \\to F$ is a Borel homomorphism into a hyperfinite relation with hyperfinite kernel $E\\cap\\ker f$, then $E$ is an increasing union of hyperfinite relations and admits a Borel classwise linear order embeddable into the lexicographic order on $\\mathbb{Z}\\times\\mathbb{Z}$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-14, -14],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Hyperfinite-kernel orderability theorem",
            "manuscript_id": "ms_quotient_fibers",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["astra-quotient-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_hf14_continuum_copies_growth",
        "title": "Strict Degree Growth Under Continuum Disjoint Copies ($E <_B E^*$)",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-23",
        "statement": "If $E$ is nonhyperfinite and either an increasing union of hyperfinite relations or amenable but not hyper-$u$-amenable, then $E^* = \\Delta_{2^\\omega}\\times E$ is not an immediate successor of $E_0$; hence if $E$ is a successor, $E <_B E^*$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-31, -11],
        "proof_traits": ["surprising"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Continuum-copies obstruction",
            "manuscript_id": "ms_quotient_fibers",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["astra-quotient-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_hf15_constructibility_fiber_bounds",
        "title": "Constructibility Bounds on Positive Fibers ($E \\le_B E\\restriction A_z \\Rightarrow z \\in L[a]$)",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-23",
        "statement": "If $E^* \\not\\le_B E$ and $f: E \\to F$ is a Borel homomorphism coded by $a$, then in every forcing extension $E \\le_B E\\restriction A_z \\Rightarrow z \\in L[a]$; hence at most $\\aleph_1$ parameters (countably many if $\\omega_1^{L[a]} < \\omega_1$) yield nonhyperfinite class preimages for a successor, and any new nonhyperfinite preimage in an extension gives a strict intermediate degree.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-35, -14],
        "proof_traits": [
          "beautiful",
          "deep_machinery"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Constructibility fiber rigidity theorem",
            "manuscript_id": "ms_quotient_fibers",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["astra-quotient-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_hypersmooth_sigma12_complete",
        "title": "Hypersmoothness Is $\\boldsymbol{\\Sigma}^1_2$-Complete",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "The set of codes of hypersmooth Borel equivalence relations is $\\boldsymbol{\\Sigma}^1_2$-complete (hence not $\\boldsymbol{\\Pi}^1_1$ and not effective), proved by combining Lupini's $E_0(E_0, T)$ with the Frisch-Shinko-Vidnyanszky criterion via a uniformity theorem (Theorem G) for level processes with externally supplied resets.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [11, -34],
        "proof_traits": [
          "beautiful",
          "surprising"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Countability of equivalence classes in FSV pair-to-point bounding"],
            "location": "Main Theorem & Theorem G",
            "manuscript_id": "ms_hypersmooth_sigma12",
            "techniques": ["tech_level_process_resets"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_intermediate_antibasis",
        "title": "No Minimal Basis for Any Class $\\mathcal{E}$ Between Hyperfinite and Amenable",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-22",
        "statement": "Observed corollary of Grebik's unconditional anti-basis theorem: if every non-hyperfinite $E' \\le_B E$ strictly bounds a non-amenable $E'' <_B E'$, then for ANY class $\\mathcal{E}$ sitting between the hyperfinites and Borel amenables, the minimal non-$\\mathcal{E}$ relations fail to form a $\\le_B$-basis for the non-$\\mathcal{E}$ relations.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-45, 7],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Email observation on No-Borel-successor-basis.pdf (Dec 22, 2026)",
            "manuscript_id": "ms_miller_dec22_emails",
            "techniques": [
              "tech_fractional_orient",
              "tech_jacobian_rigidity"
            ],
            "verification": "email_claim"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_inv_measure_hf_vs_vn",
        "title": "Invariant-Measure Hyperfiniteness $\\neq$ Measure Hyperfiniteness & Thompson-Free Borel vN Refutation",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-22",
        "statement": "Continuum-many Borel $E_0$-successors have a single non-hyperfinite measure class containing no $\\sigma$-finite invariant measure—refuting invariant-measure hyperfiniteness $\\Rightarrow$ measure hyperfiniteness and yielding an elementary refutation of the Borel-reducibility von Neumann basis conjecture without invoking non-amenability of Thompson's group $F$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-27, 15],
        "proof_traits": [
          "beautiful",
          "surprising"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Non-amenability of Thompson's group F (for Borel-reducibility basis refutation)"],
            "location": "Email deduction from type III_1 / biased-coin E_0-successors (Dec 22, 2026)",
            "manuscript_id": "ms_miller_dec22_emails",
            "techniques": ["tech_jacobian_rigidity"],
            "verification": "email_claim"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_jiang_wu_thompson",
        "title": "Jiang-Wu: Thompson's Group $L(F)$ & Dynamic von Neumann-Day",
        "kind": "result",
        "status": "proved",
        "cluster": "e0_successors",
        "date": "2026-12-13",
        "statement": "The nonamenable $\\mathrm{II}_1$ factor $L(F)$ of Thompson's group $F$ contains no copy of $L(\\mathbb{F}_2)$; a generalized Bernoulli action of $F$ yields an ergodic pmp nonamenable CBER whose positive restrictions contain no free pmp $\\mathbb{F}_2$ orbit relation, refuting Problems 8.50 and 8.51.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-19, 8],
        "proof_traits": ["deep_machinery"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem B, Theorem C, Cor. 6.2 (CBER Ch. 9-10)",
            "manuscript_id": "ms_jw26",
            "techniques": ["tech_thompson_disjoint"],
            "verification": "human_checked"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_lipschitz_obstruction",
        "title": "Failure of Lipschitz Cantor-Action Bases (Even with Measure-Hyperfinite Fibers)",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-24",
        "statement": "Constructs a non-measure-hyperfinite CBER into which no free pmp $\\mathbb{F}_2$-action by Lipschitz homeomorphisms of the standard binary Cantor space admits a measure-hyperfinite-to-1 Borel homomorphism, even after restriction to an invariant conull set.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-17, 4],
        "proof_traits": ["delicate"],
        "proofs": [
          {
            "audits": [
              {
                "auditor_manuscript": "ms_smooth_bases_referee",
                "verdict": "V2: substantial supporting reconstruction with scope qualifications (continuity vs. exact marginal; mixing vs. fixed relation; standard Borel required)"
              }
            ],
            "drops_dependencies": [],
            "location": "Theorem 1.2",
            "manuscript_id": "ms_smooth_bases",
            "techniques": ["tech_mt05_controlled_realizations"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "independent_ai_referee",
          "outstanding_mathematical_gaps": [],
          "report": "smooth-bases-referee-report.tex; smooth-bases-second-audit.tex",
          "required_clarifications": [
            "Continuity vs. exact marginal cannot be combined automatically",
            "Entropy vs. continuity/mixing are separate constructions",
            "Standard Borel category is essential for the isometric obstruction (see VF01)"
          ],
          "status": "V2",
          "verdict": "substantial_review_with_scope_qualifications"
        }
      },
      {
        "id": "fg_lossless_borel_null",
        "title": "Lossless Expansion => Borel Hyperfiniteness on Null Sets",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-14",
        "statement": "Dynamical lossless expansion for an isometric pmp action on a Polish metric space forces $\\mathrm{asdim}_B \\le 1$ and Borel hyperfiniteness on every null Borel restriction, upgrading Grebik-Lutz to Borel successors of $E_0$.",
        "axioms": "ZF+DC",
        "horizon_tier": "frontier",
        "pos": [-28, -6],
        "proofs": [
          {
            "audits": [
              {
                "auditor_manuscript": "ms_successor_audit",
                "verdict": "V3: correct with minor repair (disjointness of saturations suffices; Grebik-Lutz existence assumed as black box)"
              }
            ],
            "drops_dependencies": ["Compactness of ambient space"],
            "location": "Theorem 2, Sec. 2-5",
            "manuscript_id": "ms_bse26",
            "techniques": ["tech_fractional_orient"],
            "verification": "ai_audited"
          },
          {
            "audits": [],
            "drops_dependencies": ["Naryshkin-Vaccaro black box"],
            "location": "Sec. 4 (linear $41r$ diameter bound)",
            "manuscript_id": "ms_successors",
            "techniques": ["tech_fractional_orient"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": ["Assumes Grebik-Lutz random-lift existence theorem as an authorized black box"],
          "machine_verified": false,
          "method": "independent_ai_referee",
          "outstanding_mathematical_gaps": [],
          "report": "successor-audit.tex",
          "required_clarifications": [
            "Local repair: disjointness of saturations of embedded E_0 copies suffices (invariance unnecessary)",
            "State topological/dynamical hypotheses explicitly outside inverse-limit setting"
          ],
          "status": "V3",
          "verdict": "correct_with_minor_repairs_conditional_on_external_existence"
        }
      },
      {
        "id": "fg_lossless_measure_successor",
        "title": "Lossless Expansion => Measure-Reducibility Successor of $E_0$",
        "kind": "result",
        "status": "proved",
        "cluster": "e0_successors",
        "date": "2026-12-14",
        "statement": "A fully supported, measure-preserving, essentially free, isometric dynamical lossless-expanding action of $\\mathbb{F}_d$ ($d \\ge 2$) on a compact metric space generates a finite disjoint union of direct successors of $E_0$ under measure reducibility.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-34, -4],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 1, 2 (Sec. 2: human-authored)",
            "manuscript_id": "ms_gl26",
            "techniques": ["tech_admissible_entropy"],
            "verification": "human_checked"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_lupini_hypersmooth_unions",
        "title": "Lupini: Non-Hypersmooth Increasing Union of Hypersmooth Relations",
        "short_title": "Hyperhypersmooth is not hypersmooth",
        "kind": "result",
        "status": "proved",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Constructs a continuous open surjection $T: 2^{\\mathbb{N}} \\to 2^{\\mathbb{N}}$ preserving $E_0$ and fair Bernoulli measure (conjugate to a one-sided full shift on a Cantor alphabet) such that $H_r = (T^r \\times T^r)^{-1}(E_0)$ are strictly increasing, $F_\\sigma$, and continuously bireducible with $E_0$, yet their union $E_0(E_0, T)$ (and $E_t(E_0, T)$) is $F_\\sigma$ and not hypersmooth—refuting Kechris-Louveau (1997, Problem 1.2) and Kechris Problem 7.39 (hypersmooth part).",
        "summary": "A relation is hypersmooth if it is an increasing union of countably many smooth ones. An increasing union of hypersmooth relations need not be hypersmooth. The same question for hyperfinite relations is still open.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [15, -31],
        "proof_traits": [
          "beautiful",
          "playful"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 1.1, Cor. 1.2, Cor. 5.1",
            "manuscript_id": "ms_lupini_hypersmooth",
            "techniques": ["tech_future_only_box_selection"],
            "verification": "human_checked"
          }
        ],
        "strength_tier": 3,
        "headline": "hypersmooth",
        "importance": 3
      },
      {
        "id": "fg_no_borel_basis_uncond",
        "title": "Unconditional Failure of a Borel Successor Basis",
        "short_title": "The successors are not a basis",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-21",
        "statement": "Unconditional construction of a free $\\mathbb{F}_\\infty$ (and $\\mathbb{F}_2$) action strictly above $E_0$ whose every non-hyperfinite invariant restriction has a strictly smaller non-hyperfinite restriction in both $\\le_B$ and $\\le_m$, refuting a Borel successor basis unconditionally.",
        "summary": "Some relations above $E_0$ have no successor of $E_0$ at or below them. So the successors, although there are continuum-many, do not account for every way of failing to be hyperfinite.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-42, 4],
        "proof_traits": ["playful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Measure-hyperfinite => hyperfinite caveat"],
            "location": "Main Theorem & Cor. 6.1",
            "manuscript_id": "ms_no_borel_basis",
            "techniques": [
              "tech_fractional_orient",
              "tech_jacobian_rigidity"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 3,
        "headline": "no_basis",
        "importance": 3,
        "human_check": {
          "state": "in_progress",
          "note": "A group has started checking this result. No one yet claims a full verification."
        }
      },
      {
        "id": "fg_no_successor_basis",
        "title": "Projective Separability & Failure of Measure-Successor Bases",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-15",
        "statement": "Constructs a projectively separable treeable CBER with no non-atomic strongly ergodic quasi-invariant measure, ruling out minimal non-measure-hyperfinite CBERs forming a basis under any quasi-order from $\\le_B$ to countable-to-1 $\\le_m$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-38, 8],
        "proofs": [
          {
            "audits": [
              {
                "auditor_manuscript": "ms_successor_basis_audit",
                "verdict": "V3: correct in ZFC with SU03–SU04 spectral details supplied; leaves open measure-hyperfinite non-hyperfinite Borel successors"
              }
            ],
            "drops_dependencies": ["Grebik-Lutz lossless-expansion theorem (replaced by mixed spectral lifts & abelian cover propagation)"],
            "location": "Theorems 1-3, Cor. 1.5",
            "manuscript_id": "ms_successor_basis",
            "techniques": [
              "tech_admissible_entropy",
              "tech_hellinger_tensor",
              "tech_homology_covers",
              "tech_mt09_mixed_spectral_machinery",
              "tech_twisted_spectral"
            ],
            "verification": "ai_audited"
          },
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 9 (Sec. 7: diagonal action on $\\mathbb{T}^2 \\times K$)",
            "manuscript_id": "ms_g26_bmr",
            "techniques": ["tech_homology_covers"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 3,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": ["Grebik-Lutz lossless expansion not needed (does not assert lossless expansion of product)"],
          "machine_verified": false,
          "method": "independent_ai_referee",
          "outstanding_mathematical_gaps": [],
          "report": "successor-basis-audit.tex",
          "required_clarifications": ["Leaves open whether a measure-hyperfinite non-hyperfinite Borel E_0-successor could reduce to the example"],
          "status": "V3",
          "verdict": "correct_with_substantive_proof_details_supplied"
        },
        "headline": "no_basis",
        "importance": 3,
        "human_check": {
          "state": "in_progress",
          "note": "A group has started checking this result. No one yet claims a full verification."
        }
      },
      {
        "id": "fg_non_smc_treeable",
        "title": "Non-SMC Treeable Successor with Continuum Witness Classes",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-18",
        "statement": "Generalized $\\mathbb{F}_\\infty$ Bernoulli shift producing a treeable Borel & measure successor of $E_0$ with continuum-many pairwise singular witnesses and no SMC measure successor below it.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-38, -12],
        "proof_traits": ["delicate"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 8 (Sec. 6)",
            "manuscript_id": "ms_g26_bmr",
            "techniques": ["tech_fractional_orient"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_nontreeable_smc",
        "title": "Nontreeable SMC Borel Successor (Hyperbolic Property (T))",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-18",
        "statement": "The Bernoulli shift of an infinite word-hyperbolic group with Kazhdan's property (T) restricts on a conull set to a nontreeable SMC Borel successor of $E_0$, using finite $\\mathrm{asdim}_B$ of u-amenable $\\delta$-hyperbolic graphs.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-20, -14],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 7 (Sec. 5)",
            "manuscript_id": "ms_g26_bmr",
            "techniques": ["tech_modulus_duality"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_null_self_reproduction",
        "title": "Null-Set Self-Reproduction of Nonhyperfinite Measure-Hyperfinite CBERs",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Every nonhyperfinite measure-hyperfinite CBER is Borel bireducible with a restriction to an invariant null set for each prescribed probability measure (without needing any successor hypothesis).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-12, -22],
        "proof_traits": [
          "beautiful",
          "surprising"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["E_0-successor hypothesis"],
            "location": "Fourth principal verdict",
            "manuscript_id": "ms_binary_referee",
            "techniques": [],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ordered_lotteries",
        "title": "Ordered Lotteries, $\\sigma\\mathcal{W}$ Characterization & Discrete Quotients",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-17",
        "statement": "Characterizes $\\sigma\\mathcal{W}$ via shrinking failure-interval bounds $w_d(D_b(A)) \\to 0$ on ordered lotteries, lifts finite width across discrete linear quotients under finite-palette condition $(P)$, and isolates a width-2 synchronization test.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [8, -8],
        "proof_traits": ["playful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 1, 3; Cor. 2; Prop. 6",
            "manuscript_id": "ms_ordered_lotteries",
            "techniques": ["tech_diagonal_averaging"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_ph01_local_coloring",
        "title": "Uniform Sequential Local Coloring Dichotomy",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-22",
        "statement": "In $\\mathrm{ZF}+\\mathrm{DC}$, for very uniformly analytic families $F$ (equivalence relations) and $(G_i)_{i\\in\\omega}$ (digraphs) on $P\\times X$ ($P=\\omega_1^\\omega$), either there are countably many very uniformly bi-analytic $F_\\sigma$-invariant sets $D_j$ and a cover $B_m$ with indices $i_m$ preventing $(G_{i_m})_\\sigma$-edges on $D_j$-fibers, or at some $\\sigma$ a continuous $\\pi:2^\\omega\\to X$ sends $\\mathbb{H}_0$ into $F_\\sigma$ and every $\\mathbb{G}_0^i$ into $(G_i)_\\sigma$.",
        "axioms": "ZF+DC",
        "horizon_tier": "frontier",
        "pos": [-62, 34],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 1",
            "manuscript_id": "ms_local_ranks",
            "techniques": [
              "tech_mt01_tree_calculus",
              "tech_uniform_tree_ops"
            ],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "audited_revision_only",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Audited/reviewed manuscript revision located; independent verdict not recovered"],
          "status": "V1",
          "verdict": "audited_revision_located"
        }
      },
      {
        "id": "fg_ph02_rejected_obstruction",
        "title": "Single Continuous Obstruction for Rejected Entries",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-22",
        "statement": "Under analytic determinacy, for a dual-$(\\omega+1)\\text{-}\\boldsymbol{\\Pi}^1_1$ equivalence relation $E$ not continuously embedding $\\mathbb{E}_0$, either $E$ admits a $\\boldsymbol{\\Delta}^1_3$, $\\aleph_0$-universally Baire classification by marked countable wellorders, or at some limit $\\delta>\\omega$ a single continuous $\\pi:2^\\omega\\to L_\\delta$ inside one $E$-class and one $f_\\delta$-fiber sends $\\mathbb{H}_0$ into $K^-_\\delta$ and every $\\mathbb{G}_0^i$ into $G_{\\delta,i}$.",
        "axioms": "ZF+DC + Analytic Determinacy",
        "horizon_tier": "frontier",
        "pos": [-64, 41],
        "proof_traits": ["deep_machinery"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Main application theorem",
            "manuscript_id": "ms_local_ranks",
            "techniques": [
              "tech_mt01_tree_calculus",
              "tech_uniform_tree_ops"
            ],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "audited_revision_only",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Audited/reviewed manuscript revision located; independent verdict not recovered"],
          "status": "V1",
          "verdict": "audited_revision_located"
        }
      },
      {
        "id": "fg_ph03_joint_reflection",
        "title": "Uniform Separation of Joint-Reflection Conflicts",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-23",
        "statement": "When $\\mathbb{E}_0$ does not continuously embed into $E$, either there are very uniformly bi-analytic $K^-_\\delta$-invariant separators for the bounded-intersection conflict relation $Y_\\delta$ (enabling enlarged tables with joint reflection), or at an active $\\delta$ continuous maps $a,b:2^\\omega\\to X$ into one $E$-class satisfy $(a(c),b(c))\\in Y_\\delta$ and $c\\mathrel{\\mathbb{G}_0}d \\Rightarrow a(c)\\mathrel{K^-_\\delta}b(d)$.",
        "axioms": "ZF+DC",
        "horizon_tier": "frontier",
        "pos": [-50, 32],
        "proof_traits": ["unifying"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Main separation dichotomy",
            "manuscript_id": "ms_joint_reflection",
            "techniques": [
              "tech_mt01_tree_calculus",
              "tech_uniform_tree_ops"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_ph04_language_reflection",
        "title": "Reflection of an Entire Countable Language",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-23",
        "statement": "A countable family of uniformly analytic tests on ordinal-indexed classification tables (allowing arbitrary finite ordinal arguments) can be assembled into an additional table and reflected simultaneously with the original table while preserving the insertion property.",
        "axioms": "ZF+DC",
        "horizon_tier": "frontier",
        "pos": [-46, 38],
        "proof_traits": ["playful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Proposition on additional table tests",
            "manuscript_id": "ms_joint_reflection",
            "techniques": ["tech_uniform_tree_ops"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_ph05_reflection_counterexample",
        "title": "Failure of Joint Reflection Despite Closed Cofinal Agreement",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-23",
        "statement": "Counterexample on $X=\\mathrm{LO}\\times 2^\\omega$ with $E=\\Delta_X\\cup C^2$ and epsilon-number club $D=\\{\\gamma<\\omega_1:\\omega^\\gamma=\\gamma\\}$: valid tables can have relatively closed, cofinal agreement sets of order type $\\delta$ while exhibiting the PH03 two-map obstruction, refuting that closed cofinal agreement automatically implies joint reflection.",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [-51, 42],
        "proof_traits": ["delicate"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Final section",
            "manuscript_id": "ms_joint_reflection",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_ph06_rank_reduction",
        "title": "Reduction of Rank Control to Accepted Entries",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-23",
        "statement": "On a club of countable limit ordinals $\\delta$, joint reflection forces $(\\forall j<n\\;\\rho_j(x,y)<\\delta)\\Rightarrow \\rho_n(x,y)<\\delta$ for every odd $n$, separating rejected-entry rank control from accepted-entry (even-index) rank control.",
        "axioms": "ZF+DC",
        "horizon_tier": "frontier",
        "pos": [-58, 42],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Rank consequence",
            "manuscript_id": "ms_joint_reflection",
            "techniques": ["tech_uniform_tree_ops"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_ph07_first_limit_ulm",
        "title": "Ulm-Type Dichotomy at the First Limit of the Difference Hierarchy",
        "short_title": "Ulm-type dichotomy",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-23",
        "statement": "In $\\mathrm{ZF}+\\mathrm{DC}$ with analytic determinacy, for any equivalence relation $E$ given by a $\\boldsymbol{\\Delta}^1_2$ pullback of a nested first-entry relation $R=(B\\setminus\\bigcup_n A_n)\\cup\\bigcup_n[(A_n\\setminus\\bigcup_{k<n}A_k)\\cap D_n]$ ($A_n$ analytic, $D_n\\in\\mathcal{D}$, $B$ coanalytic), either $E$ admits a $\\boldsymbol{\\Delta}^1_3$, $\\aleph_0$-universally Baire classification by marked countable wellorders, or $\\mathbb{E}_0$ continuously embeds into $E$. Covers $\\omega\\text{-}\\boldsymbol{\\Pi}^1_1$, its dual, and $(\\omega+1)\\text{-}\\boldsymbol{\\Pi}^1_1$ unconditionally.",
        "summary": "Assuming analytic determinacy, certain equivalence relations beyond the analytic and coanalytic ones satisfy a sharp alternative: either their classes can be classified by countable well-ordered invariants, in the spirit of Ulm's theorem, or $\\mathbb{E}_0$ embeds continuously.",
        "axioms": "ZF+DC + Analytic Determinacy",
        "horizon_tier": "frontier",
        "pos": [-56, 28],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Principal theorem",
            "manuscript_id": "ms_upper_row",
            "techniques": ["tech_uniform_tree_ops"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 3,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "audited_revision_only",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Audited/reviewed manuscript revision located; independent verdict not recovered"],
          "status": "V1",
          "verdict": "audited_revision_located"
        },
        "headline": "ulm",
        "importance": 2,
        "human_check": {
          "state": "planned",
          "note": "The author plans to check this proof next."
        }
      },
      {
        "id": "fg_ph08_transfinite_borel_limits",
        "title": "Transfinite Extension Through Borel-Section Limits",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-23",
        "statement": "Generalizes PH07 from $\\omega$ to any nonzero countable ordinal length $\\tau$, provided that for every nonzero limit ordinal $\\lambda<\\tau$ the cumulative entry relation $C_\\lambda=\\bigcup_{i<\\lambda}A_i$ has Borel vertical sections (with no condition at the terminal ordinal $\\tau$).",
        "axioms": "ZF+DC + Analytic Determinacy",
        "horizon_tier": "frontier",
        "pos": [-63, 25],
        "proof_traits": ["deep_machinery"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Transfinite extension proposition",
            "manuscript_id": "ms_upper_row",
            "techniques": ["tech_uniform_tree_ops"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 2,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "audited_revision_only",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Audited/reviewed manuscript revision located; independent verdict not recovered"],
          "status": "V1",
          "verdict": "audited_revision_located"
        }
      },
      {
        "id": "fg_ph09_mixed_borel_sections",
        "title": "Mixed Borel-Section Ulm-Type Dichotomy",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-23",
        "statement": "For first-entry equivalence relations (and $\\boldsymbol{\\Delta}^1_2$ pullbacks) of length $\\tau$, the Ulm-type dichotomy holds if for every $x$ and nonzero limit $\\lambda<\\tau$, either $(C_\\lambda)_x$ is Borel or every $(A_j)_x$ ($\\lambda\\le j<\\tau$) is Borel (choice may depend on $x$). For dual-$(\\omega+1)\\text{-}\\boldsymbol{\\Pi}^1_1$, it suffices that for each $x$ at least one of $(C_\\omega)_x$ or $(A_\\omega)_x$ is Borel.",
        "axioms": "ZF+DC + Analytic Determinacy",
        "horizon_tier": "frontier",
        "pos": [-50, 24],
        "proof_traits": ["unifying"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Mixed-section theorem",
            "manuscript_id": "ms_upper_row",
            "techniques": ["tech_uniform_tree_ops"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 2,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "audited_revision_only",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Audited/reviewed manuscript revision located; independent verdict not recovered"],
          "status": "V1",
          "verdict": "audited_revision_located"
        }
      },
      {
        "id": "fg_ph10_highness_counterexample",
        "title": "Failure of Rank Highness to Distribute Over Countable Unions",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-23",
        "statement": "Exhibits valid separating tables and closed representations where no individual finite entry test has a fixed high root, yet their union and the final analytic test have high roots at the empty condition and comeagerly $y\\not\\mathrel{E}x$ with $\\rho_\\omega(x,y)\\ge\\theta$ on a club—obstructing distributing rank highness over countable unions.",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [-68, 30],
        "proof_traits": ["delicate"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Counterexample propositions",
            "manuscript_id": "ms_upper_row",
            "techniques": [],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "audited_revision_only",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Audited/reviewed manuscript revision located; independent verdict not recovered"],
          "status": "V1",
          "verdict": "audited_revision_located"
        }
      },
      {
        "id": "fg_ph11_class_separation",
        "title": "Classification by Separation Using Countably Many Class Representatives",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-23",
        "statement": "For dual-$(\\omega+1)\\text{-}\\boldsymbol{\\Pi}^1_1$, the Ulm-type dichotomy holds if each class $C$ has $x\\in C$, $\\vec z\\in C^\\omega$, and $K<\\omega$ such that for all odd $n=2k+1$ ($k\\ge K$) and arbitrarily large $\\nu<\\omega_1$, an analytic $U$ separates $M(\\vec z)\\cap D_{x,n,\\nu}$ from $(B_n)_x\\cap D_{x,n,\\nu}$ (using countably many class representatives without uniformity).",
        "axioms": "ZF+DC + Analytic Determinacy",
        "horizon_tier": "frontier",
        "pos": [-44, 30],
        "proof_traits": ["unifying"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Principal theorem",
            "manuscript_id": "ms_class_separation",
            "techniques": ["tech_uniform_tree_ops"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "audited_revision_only",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Audited/reviewed manuscript revision located; independent verdict not recovered"],
          "status": "V1",
          "verdict": "audited_revision_located"
        }
      },
      {
        "id": "fg_ph12_localized_separation",
        "title": "Localized Separation at Stationarily Many Ordinal Stages",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-23",
        "statement": "Strengthens PH11: when $\\mathbb{E}_0$ does not continuously embed into $E$, the class-separation hypothesis need only hold after restricting $M(\\vec z)$ to a single ordinal-table fiber $\\{y:f_\\delta(y)=t_\\delta(x)\\land H_\\delta(t_\\delta(x),y)\\}$ at stationarily many stages $\\delta$ (with $\\vec z, K$ depending on $\\delta$).",
        "axioms": "ZF+DC + Analytic Determinacy",
        "horizon_tier": "frontier",
        "pos": [-43, 35],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Restricted-row theorem",
            "manuscript_id": "ms_class_separation",
            "techniques": ["tech_uniform_tree_ops"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "audited_revision_only",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Audited/reviewed manuscript revision located; independent verdict not recovered"],
          "status": "V1",
          "verdict": "audited_revision_located"
        }
      },
      {
        "id": "fg_ph13_exact_rejected_growth",
        "title": "Exact Growth of the Least Attainable Rejected Index ($m(q)=2k+1$)",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-23",
        "statement": "Constructs valid separating tables where a condition $q$ with $k$ distinct ordinary row ordinals has least attainable rejected index exactly $m(q)=2k+1$, defeating local separation at every $2\\ell+1\\ge 2k+1$—showing finitely many ordinary rows push rejected indices up without eliminating them (eliminated in this example by a cofinal-agreement row requirement).",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [-44, 42],
        "proof_traits": ["playful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Exact-growth proposition",
            "manuscript_id": "ms_class_separation",
            "techniques": [],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "audited_revision_only",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Audited/reviewed manuscript revision located; independent verdict not recovered"],
          "status": "V1",
          "verdict": "audited_revision_located"
        }
      },
      {
        "id": "fg_ph14_tail_rank_sufficiency",
        "title": "Tail Rank Control Suffices for Classification",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-24",
        "statement": "Strengthens PH06 using two ordinary rows to eliminate the separate accepted-entry rank hypothesis: if $\\mathbb{E}_0$ does not continuously embed into $E$ and each class has a representative $x$ and cutoff $l<\\omega$ avoiding first-rank-reaching-$\\delta$ conflicts $D_{\\delta,k}(x,y)$ for all $k\\ge l$ on a club of $\\delta$, then the $\\boldsymbol{\\Delta}^1_3$, $\\aleph_0$-universally Baire classification exists.",
        "axioms": "ZF+DC + Analytic Determinacy",
        "horizon_tier": "frontier",
        "pos": [-62, 47],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Separate accepted-entry (even-index) rank control hypothesis"],
            "location": "First theorem",
            "manuscript_id": "ms_sequential_ranks",
            "techniques": ["tech_uniform_tree_ops"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_ph15_sequential_separation",
        "title": "Sequential Uniform Separation Dichotomy",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-24",
        "statement": "For very uniformly analytic equivalence relations $F_\\sigma$ and conflict families $Y_{\\sigma,k}\\subseteq X^2\\setminus F_\\sigma$, either countably many very uniformly bi-analytic $F_\\sigma$-invariant sets eventually separate $(x,y)\\in Y_{\\sigma,k}$ for $k\\ge l(\\sigma,x)$, or at some $\\sigma$ continuous maps $a,b_i:2^\\omega\\to X$ satisfy $\\exists k\\ge i\\;(a(c),b_i(c))\\in Y_{\\sigma,k}$ and $c\\mathrel{\\mathbb{G}_0^i}e\\Rightarrow a(c)\\mathrel{F_\\sigma}b_i(e)$ (inside one $E$-class under AD if $\\mathbb{E}_0\\not\\sqsubseteq_c E$).",
        "axioms": "ZF+DC",
        "horizon_tier": "frontier",
        "pos": [-69, 38],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Uniform separation theorem",
            "manuscript_id": "ms_sequential_ranks",
            "techniques": [
              "tech_mt01_tree_calculus",
              "tech_uniform_tree_ops"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_ph16_convergent_obstruction",
        "title": "Uniformly Convergent Sequential Continuous Obstruction",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-24",
        "statement": "Either the Ulm-type classification holds or at some limit $\\delta>\\omega$ continuous maps $a,b_i:2^\\omega\\to X$ inside a single $E$-class realize the PH15 sequential obstruction for rejected-entry conflicts with $b_i\\to a$ uniformly and eventual agreement $f_\\beta(b_i(c))=f_\\beta(a(c))$ for every $\\beta\\in Z_\\delta(a(c))$.",
        "axioms": "ZF+DC + Analytic Determinacy",
        "horizon_tier": "frontier",
        "pos": [-68, 45],
        "proof_traits": ["deep_machinery"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Application and strengthened application theorems",
            "manuscript_id": "ms_sequential_ranks",
            "techniques": [
              "tech_mt01_tree_calculus",
              "tech_uniform_tree_ops"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_ph17_presentation_obstruction",
        "title": "Presentation-Dependent Sequential Obstructions in Classifiable Relations",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-24",
        "statement": "Constructs valid table systems for an easily classifiable equivalence relation (using arrays of binary sequences where $b_i$ complements row $i$ of $a$) that nevertheless exhibit the PH16 sequential obstruction on a club of stages—separating presentation-dependent obstructions from intrinsic unclassifiability.",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [-52, 48],
        "proof_traits": ["delicate"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Concluding examples",
            "manuscript_id": "ms_sequential_ranks",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_ph18_compact_covering_counterexample",
        "title": "Failure of the Compact Covering Criterion",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-14",
        "statement": "Constructs valid dual-$(\\omega+1)\\text{-}\\boldsymbol{\\Pi}^1_1$ presentations where, on a club of limit stages $\\delta$, a compact set $C\\subseteq L^0_\\delta$ inside one $E$-class and one $f_\\delta$-fiber has $K^-_\\delta\\restriction C \\cong \\mathbb{E}_0$, admits a continuous map sending $\\mathbb{G}_0^i\\to G_{\\delta,i}$ and $\\mathbb{H}_0\\to K^-_\\delta$, and has no nonempty relatively open subset covered by countably many relative Borel $G_{\\delta,i}$-independent sets—yet $E$ admits a $\\boldsymbol{\\Delta}^1_2$ real invariant with $\\aleph_0$-universally Baire bit tests.",
        "axioms": "ZF+DC",
        "horizon_tier": "cliff",
        "pos": [-66, 50],
        "proof_traits": [
          "delicate",
          "surprising"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Compact covering counterexample",
            "manuscript_id": "ms_compact_conflicts",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_ph19_analytic_search_reflection",
        "title": "Reflection of Analytic Searches",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-14",
        "statement": "For uniformly analytic, transport-invariant $B_\\delta$ (containing every point on a club) and a countable family of analytic search predicates, there are uniformly analytic $L_\\delta\\subseteq B_\\delta$ (containing every point on a club under AD, stationarily in $\\mathrm{ZF}+\\mathrm{DC}$) such that every $x\\in L_\\delta$ lies in a countable $M\\subseteq L_\\delta$ closed under successful analytic searches and reflecting high rank ($\\forall j<n\\;\\rho_j(a,y)<\\nu<\\delta\\le\\rho_n(a,y)$) to a genuine first-entry witness at index $n$ inside $M$.",
        "axioms": "ZF+DC (+ AD for club)",
        "horizon_tier": "frontier",
        "pos": [-42, 24],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "General reflection principle",
            "manuscript_id": "ms_compact_conflicts",
            "techniques": [
              "tech_mt01_tree_calculus",
              "tech_uniform_tree_ops"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_ph20_genuine_rejection_approx",
        "title": "Approximation of Rank Conflicts by Genuine Rejections",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-14",
        "statement": "Applying PH19 to $B_\\delta=L^0_\\delta$: whenever $a\\mathrel{G_{\\delta,i}}y$ is witnessed at odd $n=2k+1$, every witnessing set $M$ contains a sequence $z_r\\to y$ with genuine first entry at $n$, identical earlier ranks $\\rho_j(a,z_r)=\\rho_j(a,y)$ ($j<n$), $f_\\beta(z_r)\\to f_\\beta(y)$ for all $\\beta<\\delta$, and $f_\\delta(z_r)\\ne f_\\delta(a)=f_\\delta(y)$.",
        "axioms": "ZF+DC (+ AD)",
        "horizon_tier": "frontier",
        "pos": [-38, 29],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Approximation theorem",
            "manuscript_id": "ms_compact_conflicts",
            "techniques": [
              "tech_mt01_tree_calculus",
              "tech_uniform_tree_ops"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_ph21_finite_diagram_realization",
        "title": "Simultaneous Realization of Finite Conflict Diagrams",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-14",
        "statement": "Strengthens PH19–PH20 by synchronizing an analytic search tree with a finite product of odd-entry presentation trees: any finite diagram of directed rank-conflict edges and positive $K^-_\\delta$-edges over finitely many fixed vertices in $M$ can be simultaneously realized inside $M$ with genuine rejected entries and preserved earlier ranks and positive bounds.",
        "axioms": "ZF+DC (+ AD)",
        "horizon_tier": "frontier",
        "pos": [-37, 36],
        "proof_traits": ["playful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Finite realization theorem",
            "manuscript_id": "ms_compact_conflicts",
            "techniques": [
              "tech_mt01_tree_calculus",
              "tech_uniform_tree_ops"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_ph22_countable_diagram_realization",
        "title": "Simultaneous Realization of Countable Bounded Diagrams",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-14",
        "statement": "Extends PH21 to countably many prescribed countable diagrams (with finitely many fixed vertices in $M$) by delayed activation of presentation trees, provided all positive edges lie in a common $K_\\mu$ ($\\mu<\\delta$) and all earlier ranks on conflict edges are bounded by a common $\\nu<\\delta$.",
        "axioms": "ZF+DC (+ AD)",
        "horizon_tier": "frontier",
        "pos": [-39, 43],
        "proof_traits": ["deep_machinery"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Countable realization theorem",
            "manuscript_id": "ms_compact_conflicts",
            "techniques": [
              "tech_mt01_tree_calculus",
              "tech_uniform_tree_ops"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_ph23_local_unboundedness",
        "title": "Local Unboundedness of the Continuous Obstruction",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-14",
        "statement": "For simultaneous continuous configurations from the local coloring dichotomy, on a club of stages $\\delta$, both common ordinal bounds required by PH22 fail locally inside every nonempty source cylinder: positive witnessing bounds $\\mu$ and earlier rank bounds $\\nu$ are each unbounded in $\\delta$ (the latter even for a single tag).",
        "axioms": "ZF+DC (+ AD)",
        "horizon_tier": "cliff",
        "pos": [-45, 49],
        "proof_traits": ["delicate"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Local unboundedness obstruction",
            "manuscript_id": "ms_compact_conflicts",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_ph24_determinacy_below_omega2",
        "title": "Determinacy Requirements Below $\\omega^2$",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-14",
        "statement": "Notes that analytic determinacy implies $x^\\#$ exists for all reals, so Martin's theorem yields $\\alpha\\text{-}\\boldsymbol{\\Pi}^1_1$ determinacy for all $\\alpha<\\omega^2$; hence the immediate barrier to extending classification past $\\omega+1$ lies in compression and uniform reflection machinery rather than payoff determinacy.",
        "axioms": "ZF+DC + Analytic Determinacy",
        "horizon_tier": "frontier",
        "pos": [-56, 20],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Determinacy observation",
            "manuscript_id": "ms_compact_conflicts",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_polish_graphings_hu",
        "title": "Low-Diameter & Outdegree-2 Borel Graphings of Polish Group Actions",
        "kind": "result",
        "status": "proved",
        "cluster": "polish_quotients",
        "date": "2026-12-01",
        "statement": "Constructs triangle-free diameter-$\\le 2$ Borel 3-colorable graphings and bipartite diameter-$\\le 3$ Borel 2-colorable graphings with Borel outdegree-$\\le 2$ orientations for Polish group actions.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-19, 25],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Main Theorems (arXiv:2612.11812v1)",
            "manuscript_id": "ms_hu_graphings",
            "techniques": [],
            "verification": "human_checked"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_pr01_successor_forcing",
        "title": "Forcing with the Ideal of Hyperfinite Restrictions",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-23",
        "statement": "Provisional research node investigating whether forcing with the ideal of hyperfinite restrictions can rule out amenable immediate successors of $E_0$ (generic fiber construction, $\\sigma$-FAM-linkedness, preservation of hyper-$u$-amenability).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-22, -16],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Provisional manuscript-level node (audit assignment only)",
            "manuscript_id": "ms_successor_forcing",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["astra-successor-forcing-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Excludes invalid shortcuts: ccc => sigma-FAM-linkedness and atomless ccc => adds a real"],
          "status": "V0",
          "verdict": "audit_assignment_only_completed_verdict_not_recovered"
        }
      },
      {
        "id": "fg_pr02_successor_quotients",
        "title": "Hyperfinite Kernels and Successor Quotients",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-23",
        "statement": "Provisional research node investigating whether a hypothetical amenable $E_0$-successor can be decomposed via diffuse homomorphisms to $E_0$ with hyperfinite kernels (point fibers vs. class preimages, intermediate forcing models, Frisch–Shinko–Vidnyánszky hardness).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-19, -18],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Provisional manuscript-level node (audit assignment only)",
            "manuscript_id": "ms_successor_quotients",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["astra-quotient-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Existence of a suitable diffuse homomorphism to E_0 remains a research objective"],
          "status": "V0",
          "verdict": "audit_assignment_only_completed_verdict_not_recovered"
        }
      },
      {
        "id": "fg_pr04_product_treeings_agreement",
        "title": "Product Treeings and Coloring Agreement",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-23",
        "statement": "Provisional research node investigating whether product treeings and agreement properties of Borel colorings (two-strip argument, Naryshkin–Vaccaro) yield new structural criteria for hyperfiniteness; central open question is whether amenability implies the agreement property.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [8, -28],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Provisional manuscript-level node (audit assignment only)",
            "manuscript_id": "ms_product_agreement",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["astra-agreement-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "audit_assignment_only_completed_verdict_not_recovered"
        }
      },
      {
        "id": "fg_pr08_cyclic_density_one",
        "title": "Cyclic Density-One Subgroup Model",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-23",
        "statement": "Provisional candidate-counterexample node developing a cyclic subgroup model contrasting the hyperfinite cofinite domain $D_0$ against the density-one domain (where failure of continuous, literally invariant, or relatively open choices does not yet defeat arbitrary Borel choices).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-6, -7],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Provisional manuscript-level node (audit assignment only)",
            "manuscript_id": "ms_cyclic_tests",
            "techniques": ["tech_mt02_cardinal_selection"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["cyclic-tests-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Defeating arbitrary Borel choices respecting conjugation mod finite differences remains open"],
          "status": "V0",
          "verdict": "audit_assignment_only_completed_verdict_not_recovered"
        }
      },
      {
        "id": "fg_pr09_cyclic_observations",
        "title": "Restricted Cyclic-Observation Obstructions",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-23",
        "statement": "Provisional method-barrier node targeting negative results for randomized eventual-difference procedures using restricted observations ($b_k = k + 2$), sparse pair reconstruction, and conditional random thinning—a barrier to restricted observation schemes rather than unrestricted Borel maps.",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [4, 21],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Provisional manuscript-level node (audit assignment only)",
            "manuscript_id": "ms_cyclic_observations",
            "techniques": ["tech_mt02_cardinal_selection"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["cyclic-observations-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Barrier to restricted observation schemes, not a counterexample to hyperfiniteness"],
          "status": "V0",
          "verdict": "audit_assignment_only_completed_verdict_not_recovered"
        }
      },
      {
        "id": "fg_pr10_row_selection_j",
        "title": "Row Selection and the Candidate Relation $J$",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-23",
        "statement": "Provisional candidate-counterexample & method-barrier node on deterministic row selection from finite partition alphabets, obstructing synchronization via common finite quotients and introducing the concrete candidate relation $J$ (Sec. 11) whose hyperfiniteness is open.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [19, -29],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Provisional manuscript-level node (audit assignment only)",
            "manuscript_id": "ms_row_selection",
            "techniques": ["tech_mt02_cardinal_selection"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["row-selection-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Hyperfiniteness of relation J (Sec. 11) is explicitly open"],
          "status": "V0",
          "verdict": "audit_assignment_only_completed_verdict_not_recovered"
        }
      },
      {
        "id": "fg_pr11_tail_translations",
        "title": "Sharp Eventual-Translation Thresholds",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-23",
        "statement": "Provisional research node on positive hyperfiniteness results for eventual translation relations and sharp logarithmic/iterated-logarithmic thresholds uniform over finite quotient sequences, leaving open whether fixed quotient sequences outside the summability regime are hyperfinite.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [10, -4],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Provisional manuscript-level node (audit assignment only)",
            "manuscript_id": "ms_tail_translations",
            "techniques": ["tech_mt02_cardinal_selection"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["tail-translations-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "audit_assignment_only_completed_verdict_not_recovered"
        }
      },
      {
        "id": "fg_pr12_cardinal_algebras",
        "title": "Cardinal Algebras and the Algebraic Structure of Successor Degrees",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-23",
        "statement": "Provisional research node deriving algebraic degree-structure consequences from immediate $E_0$-successors and projectively separable relations: cardinal-algebra quotients by measure-hyperfinite degrees, successor atoms and successor-free ideals, disjoint-sum multiplicity profiles, product factorization/cancellation, and embeddability.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-35, 4],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Provisional manuscript-level node (audit assignment only)",
            "manuscript_id": "ms_dual_addendum",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["dual-addendum-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Quotient order in a cardinal algebra must not be silently identified with measure reducibility"],
          "status": "V0",
          "verdict": "audit_assignment_only_completed_verdict_not_recovered"
        }
      },
      {
        "id": "fg_rand_coalescence_char",
        "title": "Characterization of Almost-Sure Randomized Coalescence $(R)$",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-16",
        "statement": "Almost-sure randomized coalescence $(R)$ (Elek-Timar's second relaxation) is equivalent to amenability together with randomized Borel non-domination.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-2, -12],
        "proof_traits": ["probabilistic"],
        "proofs": [
          {
            "audits": [
              {
                "auditor_manuscript": "ms_fa_audit",
                "verdict": "sound"
              }
            ],
            "drops_dependencies": [],
            "location": "Theorem 4 (Sec. 5)",
            "manuscript_id": "ms_bounded_width",
            "techniques": ["tech_escaping_mergers"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": ["Applies to supplied PDFs rather than LaTeX sources; external attribution clarifications requested"],
          "machine_verified": false,
          "method": "independent_ai_referee",
          "outstanding_mathematical_gaps": [],
          "report": "finite-approximations-audit.pdf",
          "required_clarifications": [
            "Joint Borelness of random objects must be stated explicitly",
            "Localized criticism of an auxiliary random binary-tree automorphism argument (does not affect principal theorems)"
          ],
          "status": "V3",
          "verdict": "correct_subject_to_explicit_conventions"
        }
      },
      {
        "id": "fg_random_lifts_lossless",
        "title": "Towers of Random Lifts Are Lossless Expanders",
        "kind": "result",
        "status": "proved",
        "cluster": "e0_successors",
        "date": "2026-12-14",
        "statement": "Iterated random $k_n$-lifts (and reportedly random 2-lifts) of a finite regular graph form a.s. discrete lossless expanders whose inverse-limit $\\mathbb{F}_d$-actions satisfy dynamical lossless expansion.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-40, -6],
        "proof_traits": ["probabilistic"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 3, 9 (Sec. 3 & App. A)",
            "manuscript_id": "ms_gl26",
            "techniques": ["tech_admissible_entropy"],
            "verification": "human_checked"
          },
          {
            "audits": [],
            "drops_dependencies": ["Trace method (single successor)"],
            "location": "Sec. 2 & Appendix A",
            "manuscript_id": "ms_successors",
            "techniques": ["tech_admissible_entropy"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_sd01_splitting_turing_degrees",
        "title": "Splitting Turing Degrees with Countable-to-One $\\mathbb{F}_2$ Obstruction",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-21",
        "statement": "On the space $X$ of binary-tree Turing-degree splittings ($x_s \\equiv_T x_{s0}\\oplus x_{s1}$), the Thompson-style subtree-rearrangement relation $E$ is a nonamenable CBER whose root map $\\pi(x)=x_\\varnothing$ satisfies $\\pi([x]_E)=[\\pi(x)]_{\\equiv_T}$, yet no positive-measure restriction of a free pmp $\\mathbb{F}_2$-action admits a countable-to-1 Borel homomorphism into $E$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [8, 12],
        "proof_traits": [
          "beautiful",
          "deep_machinery"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 1",
            "manuscript_id": "ms_splitting_degrees",
            "techniques": ["tech_thompson_disjoint"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_sd02_integer_thompson_obstruction",
        "title": "Integer-Labelled Thompson Obstruction ($\\mathbb{Z}^{(D)} \\rtimes \\mathsf{F}$)",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-21",
        "statement": "For any standard Borel $Y \\cong Y \\times \\mathbb{Z} \\times Y$, the natural Borel action of $G = \\mathbb{Z}^{(D)} \\rtimes \\mathsf{F}$ (interior dyadic integer labels + Thompson's group $\\mathsf{F}$) satisfies the same countable-to-1 free pmp $\\mathbb{F}_2$ obstruction as SD01 via compatible local clopen coordinate systems.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [4, 10],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Generalized overlap obstruction",
            "manuscript_id": "ms_splitting_degrees",
            "techniques": [
              "tech_mt04_overlap_operator",
              "tech_thompson_disjoint"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_sd03_essential_splitting_region",
        "title": "Localization of Unbounded Root Tests to the Essential Splitting Region $X_\\infty$",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-21",
        "statement": "The invariant Borel essential splitting region $X_\\infty \\subseteq X$ consists of trees whose root degree cannot be recovered from any proper forest omitting a nonempty clopen set; on $X \\setminus X_\\infty$, every root-dependent test $x \\mapsto d(\\pi(x))$ admits a Borel bound.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [12, 16],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Essential splitting localization",
            "manuscript_id": "ms_splitting_degrees",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_sd04_nonamenable_essential_region",
        "title": "Nonamenability & Full Turing Cone on the Essential Splitting Region",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-21",
        "statement": "The restriction $E \\restriction X_\\infty$ remains nonamenable (inheriting the countable-to-1 free-group obstruction from SD01) and its root projection contains the entire Turing cone above $0'$ (via Martin-Löf random labelings and Kučera–Gács coding).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [15, 19],
        "proof_traits": ["probabilistic"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Nonamenability & Turing cone on X_infty",
            "manuscript_id": "ms_splitting_degrees",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_sd05_local_domination_global_bound",
        "title": "Simultaneous Local Domination & Global Boundedness (Method Obstruction)",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-21",
        "statement": "For any prescribed countable lists of local proper-forest tests $L_j$ and global tests $H_j$, there is an invariant Borel $B \\subseteq X$ with $\\pi(B) = C_a$, essential splitting, nonamenable fibers, and $L_j(u) \\le^* f <^* d(\\pi(x))$, yet a single invariant Borel function bounds $d\\circ\\pi$ and every $H_j$ on $B$—obstructing proving SDQ01 from domination of prescribed local tests.",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [18, 22],
        "proof_traits": [
          "delicate",
          "surprising"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 1",
            "manuscript_id": "ms_proper_subtrees",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["The invariant set B depends on the prescribed countable lists of tests; does not assert E|_B is Borel bounded"],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_sd06_additive_invisible_encoding",
        "title": "Additive Mod-2 Encoding Invisible to Proper Forests",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-21",
        "statement": "Using independent Haar-distributed $r_t \\in 2^\\omega$ at interior dyadics with $r_0=0, r_1=p$ and interval increments $c_s = r_{l_s} + r_{h_s}$ (so $c_s = c_{s0} + c_{s1}$), the distribution of every fixed proper forest is independent of the global parameter $p$, while the full tree recovers $p$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [20, 18],
        "proof_traits": [
          "beautiful",
          "playful"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Additive Haar increment construction",
            "manuscript_id": "ms_proper_subtrees",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_sd07_binary_thompson_comparison",
        "title": "Bidirectional Countable-to-One Comparison with the Binary Thompson Relation",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-21",
        "statement": "On the distinguished subspace $W \\subseteq X$, $E\\restriction W$ and the binary Thompson orbit equivalence relation $F$ admit countable-to-1 Borel homomorphisms in both directions; hence $E\\restriction W$ is Borel bounded iff $F$ is Borel bounded.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [6, 15],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Comparison proposition on subspace W",
            "manuscript_id": "ms_proper_subtrees",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Applies to the distinguished subspace W, not to all of E or X_infty"],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_sd08_canonical_test_finite_baire",
        "title": "Canonical Root Test Controls All Finite Baire-Class Tests on $F$",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-21",
        "statement": "For the binary Thompson relation $F$, the canonical test $d$ has a Borel bound iff $d\\circ\\pi$ has a Borel bound on $E\\restriction W$ iff every finite Baire-class test has a Borel bound for $F$; moreover, if these hold yet $F$ is not Borel bounded, the least Baire class of an unbounded test is a nonzero limit ordinal.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [8, 19],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Finite Baire-class characterization",
            "manuscript_id": "ms_proper_subtrees",
            "techniques": ["tech_mt02_cardinal_selection"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_sd09_thompson_jump_encoding",
        "title": "Encoding Borel Bounds and Turing Jumps into Thompson Configurations",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-21",
        "statement": "Given an eventual-equality-respecting Borel bound $b$, constructs a Borel homomorphism $J: F \\to F$ with $x \\oplus p \\oplus b(x) \\le_T J(x)$ by scaling $x$ into one half-interval and encoding $b(x)$ in disjoint dyadic intervals on the other half, allowing bounds for $d$ to control Turing jumps and pointwise limits.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [4, 18],
        "proof_traits": ["playful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Self-homomorphism jump encoding",
            "manuscript_id": "ms_proper_subtrees",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": [],
          "status": "V0",
          "verdict": "no_completed_audit_identified"
        }
      },
      {
        "id": "fg_sigma12_g0_dichotomy",
        "title": "The $\\boldsymbol{\\Sigma}^1_2$ $G_0$ Dichotomy",
        "short_title": "G₀ dichotomies in the projective hierarchy",
        "kind": "result",
        "status": "proved",
        "cluster": "projective_hierarchies",
        "date": "2026-12-15",
        "statement": "Higher-projective analogue of the classical $G_0$ dichotomy for $\\boldsymbol{\\Sigma}^1_2$ relations, replacing countable Borel colorings by prewellordering colorings of length at most $\\omega_1$, with controlled descriptive complexity and $\\boldsymbol{\\Delta}^1_3$ comparison under AD via a uniform tree-operator framework.",
        "summary": "The classical $G_0$ dichotomy says that an analytic graph either has a countable Borel coloring or receives a continuous homomorphism from one canonical graph, $\\mathbb{G}_0$. Analogues hold throughout the projective hierarchy, with colorings by ordinals. What is new is that each level needs at most local determinacy assumptions. That such results follow from the full axiom of determinacy was already well known. The newest proofs use only determinacy, through games, and no inner model theory.",
        "axioms": "ZFC (+ AD comparison)",
        "horizon_tier": "frontier",
        "pos": [-56, 36],
        "proof_traits": [
          "beautiful",
          "deep_machinery"
        ],
        "proofs": [
          {
            "audits": [
              {
                "auditor": "Author; ChatGPT; Gemini",
                "verdict": "Checked by the author, who wrote and revised the paper jointly with ChatGPT. Also audited repeatedly by ChatGPT and Gemini."
              }
            ],
            "drops_dependencies": [],
            "location": "Main Dichotomy & Uniform Tree-Operator Framework",
            "manuscript_id": "ms_sigma12_g0",
            "techniques": [
              "tech_mt01_tree_calculus",
              "tech_uniform_tree_ops"
            ],
            "verification": "human_checked"
          }
        ],
        "strength_tier": 3,
        "headline": "g0",
        "importance": 2
      },
      {
        "id": "fg_smooth_mixing_bases",
        "title": "Mixing Cantor-Action Bases & Prescribed Marginals for Nonamenability",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-24",
        "statement": "Non-measure-hyperfiniteness is characterized by a smooth-to-1 homomorphism from a free continuous mixing pmp $\\mathbb{F}_2$-action on Cantor space; any quasi-invariant probability $\\mu$ can be prescribed as the pushforward iff the target is $\\mu$-nowhere hyperfinite (with mixing source for ergodic $\\mu$).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-22, 1],
        "proof_traits": ["unifying"],
        "proofs": [
          {
            "audits": [
              {
                "auditor_manuscript": "ms_smooth_bases_referee",
                "verdict": "V2: substantial supporting reconstruction with scope qualifications (continuity vs. exact marginal; mixing vs. fixed relation; standard Borel required)"
              }
            ],
            "drops_dependencies": [],
            "location": "Main Theorems (R14-R15)",
            "manuscript_id": "ms_smooth_bases",
            "techniques": ["tech_mt05_controlled_realizations"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "independent_ai_referee",
          "outstanding_mathematical_gaps": [],
          "report": "smooth-bases-referee-report.tex; smooth-bases-second-audit.tex",
          "required_clarifications": [
            "Continuity vs. exact marginal cannot be combined automatically",
            "Entropy vs. continuity/mixing are separate constructions",
            "Standard Borel category is essential for the isometric obstruction (see VF01)"
          ],
          "status": "V2",
          "verdict": "substantial_review_with_scope_qualifications"
        }
      },
      {
        "id": "fg_solid_ergodicity_smc",
        "title": "Solid Ergodicity Characterization of SMC Successors",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-18",
        "statement": "Lying above a single-measure-class (SMC) measure successor is equivalent to solid ergodicity of a witness (and hyper-u-amenability on null sets); for treeable/free-group actions this equates to SMC Borel successors, singular-measure TV bounds, and Borel edge splittings.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-26, -10],
        "proof_traits": ["unifying"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Ambient topology for lossless => Borel successor"],
            "location": "Theorems 4, 5, 6 (Sec. 2-4)",
            "manuscript_id": "ms_g26_bmr",
            "techniques": [
              "tech_fractional_orient",
              "tech_modulus_duality"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_su01_exact_measure_rigidity",
        "title": "Exact Unnormalized Measure Rigidity on Successor Branches",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-15",
        "statement": "Within a branch of the finite-cover successor family, every Borel isomorphism between positive restrictions of intermediate relations preserves the unnormalized measure (forcing equality of original masses) with no measure-compatibility hypothesis.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-29, -2],
        "proof_traits": [
          "beautiful",
          "surprising"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Measure-rigidity strengthening",
            "manuscript_id": "ms_finite_covers_review",
            "techniques": [
              "tech_admissible_entropy",
              "tech_mt08_elementary_cost_replacement"
            ],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "author_or_audit_extension",
          "outstanding_mathematical_gaps": [],
          "report": "finite-covers-review.tex",
          "required_clarifications": ["New strengthening proved inside referee review; not yet independently re-audited"],
          "status": "V1",
          "verdict": "proved_inside_audit_report"
        }
      },
      {
        "id": "fg_su02_finite_cover_simplifications",
        "title": "Elementary Simplifications of Finite-Cover Successors & Twisted-Energy Barrier",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-15",
        "statement": "Substantive simplifications of the finite-cover successor construction (single incidence count, bidirectional absolute-continuity alternative, finite max-flow/compactness, direct spectral-gap contradiction, scalar counting for a single successor), paired with an example showing coordinatewise scalar estimates cannot replace twisted spectral estimates for the full family.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-35, -1],
        "proof_traits": ["playful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Variational allocation (replaced by finite max-flow & compactness)"],
            "location": "Proof simplifications & twisted-energy example",
            "manuscript_id": "ms_finite_covers_review",
            "techniques": [
              "tech_admissible_entropy",
              "tech_mt08_elementary_cost_replacement"
            ],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "author_or_audit_extension",
          "outstanding_mathematical_gaps": [],
          "report": "finite-covers-review.tex",
          "required_clarifications": ["New simplifications proved inside referee review"],
          "status": "V1",
          "verdict": "proved_inside_audit_report"
        }
      },
      {
        "id": "fg_su03_mixed_spectral_lifts",
        "title": "Mixed Spectral Estimates for Random Lifts (Exponent $4r$)",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-15",
        "statement": "Extends strong-convergence spectral machinery beyond CGVTvH26 to edge-dependent mixed spectral estimates for random lifts with exponent $4r$, separating order-one diagrams for noncommensurable words and controlling varying character weights on commensurable words via positivity of scalar walk coefficients.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-42, 10],
        "proof_traits": ["deep_machinery"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Reconstructed mixed spectral estimate",
            "manuscript_id": "ms_successor_basis_audit",
            "techniques": [
              "tech_mt09_mixed_spectral_machinery",
              "tech_twisted_spectral"
            ],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "author_or_audit_extension",
          "outstanding_mathematical_gaps": [],
          "report": "successor-basis-audit.tex",
          "required_clarifications": ["Substantive proof step supplied inside referee audit; not yet independently re-audited"],
          "status": "V1",
          "verdict": "proved_inside_audit_report"
        }
      },
      {
        "id": "fg_su04_homology_spectral_propagation",
        "title": "Uniform Spectral Propagation Through Abelian Homology Covers",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-15",
        "statement": "Propagates uniform spectral gaps through successive abelian homology covers by retaining the original conjugation representation on the orthogonal complement of its commutant and applying Fourier decomposition on finite abelian torsors (without requiring cover connectivity, monodromy surjectivity, or Grebík–Lutz lossless expansion).",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-43, 12],
        "proof_traits": ["deep_machinery"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Grebik-Lutz lossless-expansion theorem (not needed for successor-basis construction)"],
            "location": "Abelian homology-cover spectral propagation",
            "manuscript_id": "ms_successor_basis_audit",
            "techniques": [
              "tech_homology_covers",
              "tech_mt09_mixed_spectral_machinery",
              "tech_twisted_spectral"
            ],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "author_or_audit_extension",
          "outstanding_mathematical_gaps": [],
          "report": "successor-basis-audit.tex",
          "required_clarifications": ["Substantive proof step supplied inside referee audit; not yet independently re-audited"],
          "status": "V1",
          "verdict": "proved_inside_audit_report"
        }
      },
      {
        "id": "fg_su05_dynamical_small_set_expansion",
        "title": "Dynamical Small-Set Expansion $\\Rightarrow$ Null-Set Hyperfiniteness",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-14",
        "statement": "Separates null-set hyperfiniteness from random-lift towers: full support of the invariant measure, isometric free-group dynamics, and a dynamical small-set edge inequality ($|E(H_n[A])|\\le(1+\\eta)|A|$ via max-flow/min-cut on labelled Schreier multigraphs) directly yield null-set hyperfiniteness without discrete finite towers or zero-dimensionality.",
        "axioms": "ZF+DC",
        "horizon_tier": "frontier",
        "pos": [-25, -7],
        "proof_traits": [
          "beautiful",
          "unifying"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Discrete finite expansion towers & zero-dimensionality"],
            "location": "Shortened dynamical small-set expansion proof",
            "manuscript_id": "ms_successor_audit",
            "techniques": ["tech_fractional_orient"],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "author_or_audit_extension",
          "outstanding_mathematical_gaps": [],
          "report": "successor-audit.tex",
          "required_clarifications": ["Generalization proved inside referee report; no subsequent independent audit identified"],
          "status": "V1",
          "verdict": "proved_inside_audit_report"
        }
      },
      {
        "id": "fg_torus_sphere_borel",
        "title": "Full-Space Borel Successors: $\\mathrm{SL}_2(\\mathbb{Z}) \\curvearrowright \\mathbb{T}^2$ & Sphere Rotations",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-18",
        "statement": "Both the linear action $\\mathrm{SL}_2(\\mathbb{Z}) \\curvearrowright \\mathbb{T}^2$ (via Gaussian concavity & torsion blow-up) and explicit $\\arccos(-3/5)$ rotations of $\\mathbb{S}^2$ (via Benoist-de Saxce flattening & reversible walk entropy) are SMC Borel successors on the full spaces.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-20, -4],
        "proof_traits": ["deep_machinery"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 10 & 11 (Sec. 8-9)",
            "manuscript_id": "ms_g26_bmr",
            "techniques": [
              "tech_fractional_orient",
              "tech_hellinger_tensor"
            ],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_treeable_nonbounded",
        "title": "Continuum Incomparable Non-Borel-Bounded Treeable CBERs",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-20",
        "statement": "Constructs continuum-many free continuous $\\mathbb{F}_2$-actions on Cantor space failing Borel boundedness and pairwise incomparable under countable-to-1 Borel homomorphisms (via Bourgain-Varju + Ioana rigidity); any non-Borel-bounded Borel $E_0$-successor needs uncountably many disjoint self-bireducible restrictions.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [12, 13],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Email synopsis (treeable-nonbounded.pdf)",
            "manuscript_id": "ms_treeable_nbb",
            "techniques": ["tech_random_cohen_forcing"],
            "verification": "email_claim"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": ["treeable-nonbounded-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Takes non-Borel-boundedness of Turing equivalence as an input (requires separate verification)"],
          "status": "V0",
          "verdict": "audit_assignment_only_completed_verdict_not_recovered"
        }
      },
      {
        "id": "fg_turing_not_bb",
        "title": "Turing Equivalence Fails Borel Boundedness in ZFC (Problem 8.25(ii))",
        "kind": "result",
        "status": "claimed",
        "cluster": "turing_boundedness",
        "date": "2026-12-20",
        "statement": "In ZFC, the image of some Turing cone under any Borel homomorphism $\\equiv_T \\to =^*$ is non-dominating, proving $\\equiv_T$ is not Borel-bounded (refuting Problem 8.25(ii)); under $\\mathrm{ZF}+\\mathrm{AD}$, the Baire ultrafilter is not Rudin-Keisler below Martin measure.",
        "axioms": "ZFC (+ ZF+AD cor.)",
        "horizon_tier": "frontier",
        "pos": [10, 20],
        "proof_traits": [
          "playful",
          "probabilistic"
        ],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Martin's Conjecture"],
            "location": "Main Theorem & p. 7 (CBER Ch. 5, p. 118)",
            "manuscript_id": "ms_turing_nbb",
            "techniques": ["tech_random_cohen_forcing"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_vf01_nonstandard_isometric_counterexample",
        "title": "Failure of the Isometric Obstruction Outside the Standard Borel Category",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-24",
        "statement": "Constructs a full-outer-measure nonstandard subspace of a profinite completion of $\\mathbb{F}_2$ (selected with countable fibers under a dyadic quotient) admitting a prohibited countable-to-1 homomorphism—proving that the standard Borel category hypothesis is essential to the isometric-action obstruction.",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [-14, 7],
        "proof_traits": [
          "delicate",
          "surprising"
        ],
        "proofs": [
          {
            "audits": [
              {
                "auditor_manuscript": "ms_smooth_bases_referee",
                "verdict": "V2: constructed directly in smooth-bases-second-audit.tex"
              }
            ],
            "drops_dependencies": [],
            "location": "Second audit boundary counterexample",
            "manuscript_id": "ms_smooth_bases_referee",
            "techniques": [],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "independent_ai_referee",
          "outstanding_mathematical_gaps": [],
          "report": "smooth-bases-second-audit.tex",
          "required_clarifications": [],
          "status": "V2",
          "verdict": "boundary_counterexample_establishing_hypothesis_necessity"
        }
      },
      {
        "id": "fg_von_neumann_cber",
        "title": "von Neumann Conjecture for CBERs (Classwise Injective vs. Countable-to-1)",
        "short_title": "von Neumann dichotomy",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-17",
        "statement": "Every nonamenable CBER admits a continuous classwise injective (locally finite-to-1) homomorphism from a free pmp $\\mathbb{F}_2$ action, but Thompson's group $F \\curvearrowright 2^D$ admits no countable-to-1 Borel homomorphism from any positive restriction of a free pmp $\\mathbb{F}_2$ action.",
        "summary": "Every countable Borel equivalence relation is either amenable or contains the trace of a free group: it receives a continuous homomorphism, injective on each class, from the orbit relation of a free measure-preserving action of the free group on two generators. In general this map cannot be made countable-to-one. There is also a relative version, for one relation inside another.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-24, 4],
        "proof_traits": ["unifying"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [
              "Fujiwara & Jiang-Wu (replaced by direct overlap-operator inequality ||K_p|| <= sqrt(||lambda(p)||))",
              "Measured von Neumann theorem (direct diagonal averaging, weighted affinity & walk counting)",
              "Operator-algebra representation theory of Jiang-Wu"
            ],
            "location": "Parts I & II, Thms 1 & 1.1 (CBER Ch. 8, p. 226)",
            "manuscript_id": "ms_vonneumann",
            "techniques": [
              "tech_mt03_fixed_factor_amplification",
              "tech_mt04_overlap_operator",
              "tech_mt07_direct_von_neumann",
              "tech_thompson_disjoint"
            ],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 3,
        "headline": "von_neumann",
        "importance": 2,
        "human_check": {
          "state": "in_progress",
          "note": "The author is checking this proof now."
        }
      },
      {
        "id": "fg_width_and_unions",
        "title": "Bounded-Width Strata ($W_M$), Width-2 Unions & Polynomial Covers",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-16",
        "statement": "Every amenable treeable CBER and every increasing union of hyperfinite CBERs has strong width at most 2 ($W_2$); throughout the increasing-union closure of finite-width relations, hyperfiniteness $\\iff$ Borel non-domination; width $M$ yields polynomial arbitrary Cartesian-power covers $N_k(P) = O(k^2)$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [4, -14],
        "proof_traits": ["unifying"],
        "proofs": [
          {
            "audits": [
              {
                "auditor_manuscript": "ms_fa_audit",
                "verdict": "sound"
              }
            ],
            "drops_dependencies": [],
            "location": "Theorems 1-3, Cor. 3.3",
            "manuscript_id": "ms_bounded_width",
            "techniques": [
              "tech_diagonal_averaging",
              "tech_escaping_mergers"
            ],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 2,
        "verification_record": {
          "audit_requested": [],
          "dependency_caveats": ["Applies to supplied PDFs rather than LaTeX sources; external attribution clarifications requested"],
          "machine_verified": false,
          "method": "independent_ai_referee",
          "outstanding_mathematical_gaps": [],
          "report": "finite-approximations-audit.pdf",
          "required_clarifications": [
            "Joint Borelness of random objects must be stated explicitly",
            "Localized criticism of an auxiliary random binary-tree automorphism argument (does not affect principal theorems)"
          ],
          "status": "V3",
          "verdict": "correct_subject_to_explicit_conventions"
        }
      },
      {
        "id": "fg_width_bilinear_audit",
        "title": "Audit + Bilinear Width Bounds & Stabilizer-Core $A \\Leftrightarrow S$",
        "kind": "result",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-17",
        "statement": "Independently certifies FA & BW, sharpens $W_M \\subseteq S_{2^{M-1}}$ and $L_M \\subseteq S_{\\binom{2M}{M}/2}$ via exterior/tensor bilinear forms, gives ordered-cover criteria for $(U)/(S)$, and proves $A \\Leftrightarrow R \\Leftrightarrow U \\Leftrightarrow S$ for continuous actions on $\\sigma$-compact Polish spaces with amenable stabilizer-core quotients.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [10, -18],
        "proof_traits": ["beautiful"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 2, 4, 6; Prop. 1, 3",
            "manuscript_id": "ms_fa_audit",
            "techniques": [
              "tech_diagonal_averaging",
              "tech_hellinger_tensor",
              "tech_mt11_bilinear_width_conversion"
            ],
            "verification": "ai_audited"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "open_adq01_quantifier_interchange",
        "title": "Open Problem: Interchange Exhaustion & Tolerance Quantifiers?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Can the exhaustion and tolerance quantifiers in AD01 be interchanged to bridge amenability and hyperfiniteness / $\\mathsf{P}(E)$?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-16, -26],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_adq02_compact_intrinsic",
        "title": "Open Problem: Compact Witnesses for Intrinsic Positive Defects?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Can compact witnesses be obtained for positive intrinsic kernel defects beyond the compact-relaxation barrier AD09?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-21, -31],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_adq03_uniform_shrinking",
        "title": "Open Problem: Shrinking Intrinsic Defects with Uniformly Bounded Edge Lengths?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Can positive intrinsic defect be preserved under shrinking domains (AD11) with uniformly bounded original edge lengths?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [21, -28],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_adq04_closure_amenability",
        "title": "Open Problem: Characterize Amenability via Union & Homomorphism Closures?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Can Borel amenability be characterized through increasing-union and generalized-homomorphism closure operations?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [9, -32],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_adq05_width_defect",
        "title": "Open Problem: Quantitative Defect Characterization of Bounded Width?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Does bounded width ($W_M$) admit a quantitative characterization in terms of uniform or intrinsic kernel defects?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [0, -21],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_adq06_derandomize_partitions",
        "title": "Open Problem: Derandomize Partitions to Well-Founded Trees?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Can random partition approximations of every amenable CBER be derandomized to obtain a Borel sequence with classwise well-founded separation trees?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [16, -30],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_adq07_wellfounded_to_finite_height",
        "title": "Open Problem: Replace Well-Founded Separation Trees by Finite-Height Trees?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Can a Borel sequence of finite partitions with classwise well-founded separation trees always be replaced by one with classwise finite-height trees?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [23, -28],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_adq08_det_poly_covers",
        "title": "Open Problem: Deterministic Polynomial Cartesian-Power Covers for Amenable CBERs?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Does every Borel amenable CBER admit deterministic polynomial Cartesian-power triangular covers at the $k/\\log k$ coordinate-order scale?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-21, -8],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_adq09_cocycle_preserves_width",
        "title": "Open Problem: Do Integer-Cocycle Extensions Preserve Finite Width?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Do integer-cocycle extensions with finite-width kernel always preserve finite width?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [25, -16],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_adq10_hhf_z_star_z",
        "title": "Open Problem: Hyperfiniteness of $\\mathsf{HHF}$ $\\mathbb{Z}*\\mathbb{Z}$-Orderable Relations?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Is every hyperhyperfinite ($\\mathsf{HHF}$) $\\mathbb{Z}*\\mathbb{Z}$-orderable CBER (equivalently, every $\\mathsf{HHF}$ relation with a hyperfinite integer-cocycle kernel) hyperfinite?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [28, -20],
        "proofs": [],
        "strength_tier": 2
      },
      {
        "id": "open_adq11_cyclic_vs_strong_width",
        "title": "Open Problem: Cyclic Approximation Bounds vs. Strong Width?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "What is the precise quantitative relationship between cyclic coboundary approximation bounds $w_q(d)$ and strong width?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [20, -12],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_amen_finite_width",
        "title": "Open Problem: Amenable $\\Rightarrow$ Finite Width & Closure of $W_2$?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-16",
        "statement": "Does every Borel amenable CBER have finite width (or lie in $\\sigma\\mathcal{W}$)? Is $W_2$ closed under countable increasing unions?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [0, -16],
        "proofs": [],
        "strength_tier": 2
      },
      {
        "id": "open_bb_amen_hf",
        "title": "Open Problem: Borel Bounded + Amenable $\\Rightarrow$ Hyperfinite?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Does Borel boundedness together with Borel amenability imply hyperfiniteness?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [2, -13],
        "proofs": [],
        "strength_tier": 2
      },
      {
        "id": "open_ctbl_nbb_basis",
        "title": "Open Problem: Countable-to-1 Basis for Non-Borel-Bounded Nonamenable CBERs?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "turing_boundedness",
        "date": "2026-12-24",
        "statement": "Is there a countable-to-1 basis for non-Borel-bounded nonamenable CBERs?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [14, 15],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_cuq01_parity_coboundary",
        "title": "Open Problem: Is $\\beta \\bmod 2$ Always an Eventual Coboundary?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-25",
        "statement": "For every commuting countable-to-1 pair $(S, A)$, is the shift cocycle $\\beta \\bmod 2$ always an eventual coboundary? (A negative answer refutes the Increasing Union Problem.)",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [23, -22],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_cuq02_c1_equals_c2",
        "title": "Open Problem: Does $C_1 = C_2$ & Pushing Up Counterexamples?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-25",
        "statement": "Does $C_1 = C_2$ (every increasing union of hhf relations is hhf), and can a counterexample to the union conjecture be pushed up one stage?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [12, -28],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_cuq03_hhf_h2_vanishing",
        "title": "Open Problem: Does $H^2(E, A) = 0$ for Every hhf Relation?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-25",
        "statement": "Does $H^2(E, A) = 0$ hold for every hyperhyperfinite CBER $E$ and Borel abelian group $A$? (A nonzero $H^2$ would refute both the union conjecture and treeability of $E$.)",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [19, -34],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_explicit_2lift",
        "title": "Open Problem: Explicit 2-Lift Lossless Expander?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "e0_successors",
        "date": "2026-12-16",
        "statement": "Can an explicit (non-random) tower of 2-lifts producing a lossless expander be constructed?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-44, -8],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_grigorchuk_gh",
        "title": "Open Problem: Generic Hyperfiniteness for Grigorchuk & Exact Groups?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-19",
        "statement": "Does generic hyperfiniteness $GH(G)$ hold for the first Grigorchuk group and all exact or amenable countable groups?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [18, -14],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_hfq01_amenable_satisfies_p",
        "title": "Open Problem: Does Every Amenable CBER Satisfy $P$?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Does every Borel amenable CBER satisfy $P(E)$ (admit a hyperfinite-to-one Borel homomorphism to $E_0$)?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-13, -22],
        "proofs": [],
        "strength_tier": 2
      },
      {
        "id": "open_hfq02_amenable_treeable_q",
        "title": "Open Problem: Does Every Amenable Treeable CBER Satisfy $Q$?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Does every amenable treeable CBER satisfy $Q(E)$ (admit an invariant Borel map to equality with hyperfinite point fibers)?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-9, -31],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_hfq03_compact_reflection_p",
        "title": "Open Problem: Does Failure of $P$ Reflect to Compact Restrictions?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Does failure of $P(E)$ always reflect to a compact restriction in an appropriate Polish presentation?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-20, -27],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_hfq04_q_sigma12_characterization",
        "title": "Open Problem: Is $Q$ Expressible by a $\\boldsymbol{\\Sigma}^1_2$ Condition?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Is $Q$ expressible by a $\\boldsymbol{\\Sigma}^1_2$ condition within Borel families of amenable treeable CBERs?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-4, -36],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_hfq05_diffuse_hom_to_e0",
        "title": "Open Problem: Diffuse Homomorphism to $E_0$ for $\\mathbb{C}_E = 2$ Amenable Successors?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "e0_successors",
        "date": "2026-12-24",
        "statement": "Must an amenable immediate $E_0$-successor with $\\mathbb{C}_E = 2$ admit a diffuse Borel homomorphism to $E_0$?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-23, -15],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_hfq06_forcing_absolute_successor",
        "title": "Open Problem: When Is Immediate Successorhood Forcing-Absolute?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "e0_successors",
        "date": "2026-12-24",
        "statement": "Under what conditions is immediate $E_0$-successorhood forcing-absolute?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-19, -13],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_hfq07_strengthen_constructibility_bounds",
        "title": "Open Problem: Strengthen Constructibility Bounds on Positive Fibers?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "e0_successors",
        "date": "2026-12-24",
        "statement": "Can the constructibility restriction on positive fibers ($E \\le_B E\\restriction A_z \\Rightarrow z \\in L[a]$) be strengthened?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-36, -16],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_hhf_from_lupini_obstruction",
        "title": "Open Problem: Countable-to-One Analogue of Lupini's Obstruction ($\\mathsf{HHF} \\neq \\mathsf{HF}$)?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-24",
        "statement": "Can a countable-to-one analogue of Lupini's future-only finite-set selection obstruction separate $\\mathsf{HHF}$ from $\\mathsf{HF}$ (settling the Increasing Union Problem and making hyperfiniteness $\\boldsymbol{\\Sigma}^1_2$-complete)?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [9, -30],
        "proofs": [],
        "strength_tier": 2
      },
      {
        "id": "open_non_ap_rn_cocycles",
        "title": "Open Problem: Successors with Non-Almost-Periodic Radon-Nikodym Cocycles?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "e0_successors",
        "date": "2026-12-24",
        "statement": "Can immediate $E_0$-successors be constructed with non-almost-periodic Radon-Nikodym cocycles?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-32, 15],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_nonbounded_successor",
        "title": "Open Problem: Non-Borel-Bounded Successor of $E_0$?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "turing_boundedness",
        "date": "2026-12-20",
        "statement": "Does there exist a Borel successor of $E_0$ that fails Borel boundedness (necessarily admitting uncountably many disjoint invariant restrictions bireducible with itself)?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [15, 11],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_q10a_dual_first_limit",
        "title": "Open Problem: Unrestricted Dual First-Limit Ulm-Type Dichotomy?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "projective_hierarchies",
        "date": "2026-12-24",
        "statement": "Establish the unrestricted Ulm-type dichotomy for the dual of $(\\omega+1)\\text{-}\\boldsymbol{\\Pi}^1_1$.",
        "axioms": "ZF+DC + Analytic Determinacy",
        "horizon_tier": "near_open",
        "pos": [-54, 46],
        "proofs": [],
        "strength_tier": 2
      },
      {
        "id": "open_q10b_admissible_presentations",
        "title": "Open Problem: Admissible Presentations Eliminating Continuous Conflicts?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "projective_hierarchies",
        "date": "2026-12-24",
        "statement": "Find admissible presentations and row predicates eliminating simultaneous continuous rank conflicts.",
        "axioms": "ZF+DC + Analytic Determinacy",
        "horizon_tier": "near_open",
        "pos": [-60, 52],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_q10c_cofinal_reflection",
        "title": "Open Problem: Analytic Search Reflection with Cofinal Ordinal Bounds?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "projective_hierarchies",
        "date": "2026-12-24",
        "statement": "Extend analytic search reflection (PH19–PH22) to countable diagrams with cofinal ordinal bounds.",
        "axioms": "ZF+DC + Analytic Determinacy",
        "horizon_tier": "near_open",
        "pos": [-42, 47],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_q10d_intrinsic_obstructions",
        "title": "Open Problem: Can Continuous Obstructions Be Made Intrinsic?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "projective_hierarchies",
        "date": "2026-12-24",
        "statement": "Determine whether the continuous rank-conflict obstructions can be made intrinsic to the underlying equivalence relation rather than presentation-dependent.",
        "axioms": "ZF+DC + Analytic Determinacy",
        "horizon_tier": "near_open",
        "pos": [-57, 50],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_q10e_higher_difference_levels",
        "title": "Open Problem: Classification at Higher Countable Difference Levels?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "projective_hierarchies",
        "date": "2026-12-24",
        "statement": "Extend the Ulm-type classification dichotomy to subsequent countable levels of the projective difference hierarchy.",
        "axioms": "ZF+DC + Analytic Determinacy",
        "horizon_tier": "near_open",
        "pos": [-62, 20],
        "proofs": [],
        "strength_tier": 2
      },
      {
        "id": "open_qbi_large_cardinals",
        "title": "Open Problem: Optimal Consistency Strength for Problem 3.34?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "polish_quotients",
        "date": "2026-12-14",
        "statement": "Can the large cardinal assumption ($\\omega$ Woodin cardinals + measurable above) be eliminated from the positive consistency proof of QBI / Lift in Problem 3.34?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-32, 24],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_relative_vn",
        "title": "Open Problem: Relative von Neumann Dichotomy?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "e0_successors",
        "date": "2026-12-24",
        "statement": "Is there a relative von Neumann dichotomy for CBERs?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-24, 2],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_sdq01_canonical_root_test",
        "title": "Open Problem: Does the Canonical Root Test Lack a Borel Bound on $X_\\infty$?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "turing_boundedness",
        "date": "2026-12-24",
        "statement": "Does the canonical root test $x \\mapsto d(\\pi(x))$ admit a Borel bound on the essential splitting region $X_\\infty$? (A negative answer would settle Q07 negatively.)",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [16, 21],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_sdq02_binary_thompson_bb",
        "title": "Open Problem: Is the Binary Thompson Relation Borel Bounded?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "turing_boundedness",
        "date": "2026-12-24",
        "statement": "Is the binary Thompson orbit equivalence relation $F$ Borel bounded?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [6, 17],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_sdq03_canonical_test_thompson",
        "title": "Open Problem: Does the Canonical Test $d$ Have a Borel Bound for $F$?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "turing_boundedness",
        "date": "2026-12-24",
        "statement": "Does the canonical recursion-theoretic test $d$ admit a Borel bound for the binary Thompson relation $F$?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [9, 17],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_sdq04_limit_baire_accessibility",
        "title": "Open Problem: Extend Accessibility Through Limit Baire Classes?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "turing_boundedness",
        "date": "2026-12-24",
        "statement": "Can the SD08/SD09 accessibility and jump-encoding argument be extended through limit Baire classes?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [7, 21],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_sdq05_transfer_nonboundedness_fibers",
        "title": "Open Problem: Transfer Non-Borel-Boundedness Across Controlled Fibers?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "turing_boundedness",
        "date": "2026-12-24",
        "statement": "Can non-Borel-boundedness be transferred through a classwise surjective Borel homomorphism with controlled fibers?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [11, 14],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_smooth_no_basis",
        "title": "Open Problem: Smooth-to-1 Strengthening of Anti-Basis Theorem?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "e0_successors",
        "date": "2026-12-15",
        "statement": "Can the failure of minimal elements below $E$ in `successorbasis.pdf` be strengthened from countable-to-1 to smooth-to-1 or measure-hyperfinite-to-1 homomorphisms?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-38, 12],
        "proofs": [],
        "strength_tier": 2
      },
      {
        "id": "open_spanning_subtreeings",
        "title": "Open Problem: Borel Spanning Subtreeings of Borel Graphings?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "treeability_structurability",
        "date": "2026-12-24",
        "statement": "Which Borel graphings admit Borel spanning subtreeings?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [26, -4],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_successors_of_successors",
        "title": "Open Problem: Structure of Successors of Successors?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "e0_successors",
        "date": "2026-12-24",
        "statement": "What is the structure of successors of $E_0$-successors, at finite and countable heights?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-35, 1],
        "proofs": [],
        "strength_tier": 2
      },
      {
        "id": "open_u_implies_s",
        "title": "Open Problem: $(U) \\Rightarrow (S)$ & Unrestricted Base-1 Covers?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-16",
        "statement": "Does hyper-u-amenability $(U)$ imply finite-lottery summable-ideal approximation $(S)$? Do general base-one arbitrary covers imply $(U)$?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-14, -12],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_ulm_dichotomies",
        "title": "Open Problem: Higher-Projective Ulm-Type Dichotomies?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "projective_hierarchies",
        "date": "2026-12-24",
        "statement": "Can the higher-projective $\\boldsymbol{\\Sigma}^1_2$ $G_0$ dichotomy methods yield further Ulm-type dichotomies?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-56, 44],
        "proofs": [],
        "strength_tier": 2
      },
      {
        "id": "open_w2_implies_h",
        "title": "Open Problem: $W_2 \\Rightarrow$ Hyperfiniteness?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-16",
        "statement": "Does width two ($W_2$) imply hyperfiniteness? Equivalently, is every increasing union of hyperfinite CBERs Borel non-dominating? (Would settle the Increasing Union Problem.)",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [4, -17],
        "proofs": [],
        "strength_tier": 2
      },
      {
        "id": "ut_universal_amenable_test",
        "title": "Universal Amenable Relation $\\mathcal{U}$ & Continuous Test $d$",
        "kind": "universal_target",
        "status": "claimed",
        "cluster": "amenability_hyperfiniteness",
        "date": "2026-12-20",
        "statement": "Explicit amenable CBER $\\mathcal{U}$ on a $\\Pi^0_3$ space with one continuous test $d: \\mathcal{U} \\to \\omega^\\omega$ reducing Borel boundedness, hyperfiniteness (via $b_n = 2 + \\lfloor n^{1/3}\\rfloor$ avoidance), and randomized coalescence (sharp $\\sum 1/b_n = \\infty$ threshold) of ALL amenable CBERs to $d$.",
        "axioms": "ZFC",
        "horizon_tier": "focal_portal",
        "pos": [2, -6],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 1, 2, 4; Cor. 5",
            "manuscript_id": "ms_amenable_tests",
            "techniques": ["tech_escaping_mergers"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2,
        "verification_record": {
          "audit_requested": ["amenable-tests-audit.txt"],
          "dependency_caveats": [],
          "machine_verified": false,
          "method": "none_completed",
          "outstanding_mathematical_gaps": [],
          "report": "",
          "required_clarifications": ["Exact comparison relation for universality must be extracted from the manuscript"],
          "status": "V0",
          "verdict": "audit_assignment_only_completed_verdict_not_recovered"
        }
      },
      {
        "id": "ut_universal_amenable_treeable",
        "title": "Universal Effective $G_\\delta$ Domain for Amenable Treeable CBERs",
        "kind": "universal_target",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-20",
        "statement": "Single invariant effective $G_\\delta$ free domain $U \\subseteq 2^{\\mathbb{F}_2}$ with $E|_U$ amenable and universal for all amenable treeable CBERs (and containing no point Kurtz-random for any computable probability).",
        "axioms": "ZFC",
        "horizon_tier": "focal_portal",
        "pos": [-16, -2],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 5 (Sec. 2)",
            "manuscript_id": "ms_biased_successors",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_relative_vn",
        "title": "Relative von Neumann Dichotomy",
        "short_title": "Relative von Neumann dichotomy",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-26",
        "statement": "Suppose that $F \\subseteq E$ are countable Borel equivalence relations on a Polish space. Then exactly one of the following holds: (1) $E$ is hereditarily amenable relative to $F$, that is, every Borel subequivalence relation of every class-bijective extension of $E$ is amenable relative to the pullback of $F$; (2) there is a continuous homomorphism to $E$, from the orbit equivalence relation of a free continuous action of $\\mathbb{F}_2$ on $2^{\\mathbb{N}}$ preserving an ergodic Borel probability measure of full support, that sends distinct related points to $F$-inequivalent points. In particular, (2) holds whenever $E$ is not amenable relative to $F$. Moreover, (1) is equivalent to amenability of a single relation $E^{\\perp F}$ on partial transversals of $F$, whose smoothness is equivalent to $E$ having $\\sigma$-bounded-finite-index over $F$.",
        "summary": "This is the von Neumann dichotomy for a pair of relations, one inside the other. Either the larger relation is amenable relative to the smaller one, in a strong hereditary sense, or a free group action maps into the larger relation so that distinct related points stay apart even modulo the smaller one. It is the analogue for amenability of the relative Glimm-Effros dichotomy of Clemens, Conley and Miller.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-22, 3],
        "proof_traits": ["unifying"],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorems 1, 2 & 4.4, Proposition 4.5",
            "manuscript_id": "ms_relative_amenability",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_relative_vn_normal",
        "title": "Relative von Neumann Dichotomy over Amenable or Normal Subrelations",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-26",
        "statement": "Suppose that $F \\subseteq E$ are countable Borel equivalence relations and $F$ is amenable or normal in $E$. Then either $E$ is amenable relative to $F$, or the free-group witness of the relative von Neumann dichotomy exists, but not both: no hereditary condition is needed. When $F$ is amenable, relative amenability is just amenability, so the witness that $E$ is not amenable can always be chosen transverse to a given amenable $F$. For a free probability-measure-preserving action of $\\Gamma$ and a subgroup $\\Lambda$, relative amenability of the orbit equivalence relations is co-amenability of $\\Lambda$ in $\\Gamma$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-20, 2],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 3, Propositions 5.1, 5.5 & 5.6",
            "manuscript_id": "ms_relative_amenability",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "bar_relative_restrictions",
        "title": "Barrier: Relative Amenability of Every Restriction Is Not Enough",
        "kind": "barrier",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-26",
        "statement": "BARRIER: There are treeable countable Borel equivalence relations $F \\subseteq E$ such that $E \\restriction A$ is amenable relative to $F \\restriction A$ for every Borel set $A$, yet $E$ contains the orbit equivalence relation $R$ of a free probability-measure-preserving Borel action of $\\mathbb{F}_2$ for which $R \\cap F$ is equality. So hereditary relative amenability cannot be replaced by relative amenability of all Borel restrictions.",
        "axioms": "ZFC",
        "horizon_tier": "cliff",
        "pos": [-22, -1],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Proposition 6.4 (using actions of Grebík & Lutz)",
            "manuscript_id": "ms_relative_amenability",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_relative_property_t",
        "title": "Relative Amenability for Actions of Groups with Property (T)",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-26",
        "statement": "Let $E$ be the orbit equivalence relation of a Borel action of a countable group with property (T) preserving a Borel probability measure $\\mu$, and let $F \\subseteq E$ be a Borel equivalence relation. Then exactly one of the following holds: $E$ has $\\sigma$-bounded-finite-index over $F$ on a $\\mu$-conull Borel set; or there is a Borel set $B$ of positive measure such that, for every $\\mu$-null Borel set $N$, the restriction of $E$ to $B \\setminus N$ is not amenable relative to that of $F$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-19, -2],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 4",
            "manuscript_id": "ms_relative_amenability",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_relative_coset_spaces",
        "title": "Relative Amenability of Group-Subgroup Pairs via Coset Spaces",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-26",
        "statement": "For a countable group $\\Gamma$ and $\\Lambda \\le \\Gamma$, hereditary amenability of the orbit equivalence relation of $\\Gamma$ relative to that of $\\Lambda$ depends only on the action of $\\Gamma$ on $\\Gamma/\\Lambda$. It holds for every Borel action of $\\Gamma$ if and only if it holds for some free action preserving a Borel probability measure, if and only if there are Borel functions assigning to each non-empty $A \\subseteq \\Gamma/\\Lambda$ probability measures $p_n(A)$ on $A$ with $\\|p_n(\\gamma A) - \\gamma_* p_n(A)\\|_1 \\to 0$ for all $\\gamma \\in \\Gamma$. It can also be read off from a single restriction of the orbit equivalence relation of the binary shift of $\\Gamma$.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-17, 2],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 5",
            "manuscript_id": "ms_relative_amenability",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_relative_extensive_amenability",
        "title": "Extensive Amenability & Stabilizers in Thompson's Group",
        "kind": "result",
        "status": "claimed",
        "cluster": "e0_successors",
        "date": "2026-12-26",
        "statement": "If the action of a countable group $\\Gamma$ on $\\Gamma/\\Lambda$ is extensively amenable, then the orbit equivalence relation of $\\Gamma$ is hereditarily amenable relative to that of $\\Lambda$, for every Borel action of $\\Gamma$. There are examples in which the subrelation is neither amenable nor normal. Extensive amenability is not necessary: the conclusion also holds for the pointwise stabilizers in Thompson's group of non-empty finite sets of dyadic rationals in $(0,1)$, although the action of Thompson's group on those dyadic rationals is not extensively amenable.",
        "axioms": "ZFC",
        "horizon_tier": "frontier",
        "pos": [-16, 6],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Propositions 8.3 & 8.5, Example 8.4",
            "manuscript_id": "ms_relative_amenability",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "open_relative_subrelations",
        "title": "Open Problem: Do Subrelations of $E$ Itself Detect the Relative Dichotomy?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "e0_successors",
        "date": "2026-12-26",
        "statement": "Suppose that every Borel equivalence relation $E^\\prime \\subseteq E$ is amenable relative to $E^\\prime \\cap F$. Is $E$ hereditarily amenable relative to $F$? The answer is yes when $F$ is amenable or normal in $E$, and for the orbit equivalence relations of a countable group and a subgroup on the free part of the binary shift.",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-24, 0],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "open_relative_subgroups",
        "title": "Open Problem: Do Subgroups Detect Amenability on Subsets of $\\Gamma/\\Lambda$?",
        "kind": "open_boundary",
        "status": "open",
        "cluster": "e0_successors",
        "date": "2026-12-26",
        "statement": "Suppose that every subgroup of $\\Gamma$ acts amenably on each of its orbits in $\\Gamma/\\Lambda$. Is the action of $\\Gamma$ on $\\Gamma/\\Lambda$ amenable on subsets, that is, does it satisfy the condition that characterizes hereditary relative amenability of the orbit equivalence relations?",
        "axioms": "ZFC",
        "horizon_tier": "near_open",
        "pos": [-15, 3],
        "proofs": [],
        "strength_tier": 1
      },
      {
        "id": "fg_odd_level_closure",
        "title": "Closure of $\\boldsymbol{\\Pi}^1_{2n+1}$ under Ordinal Quantifiers, by Games Alone",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-26",
        "statement": "For $n \\ge 1$ under $\\mathrm{Det}(\\boldsymbol{\\Delta}^1_{2n})$, there are ordinals $\\kappa_c$, for $c \\in \\mathbb{N}^{<\\mathbb{N}}$, such that the ordinals below them are coded by $\\boldsymbol{\\Pi}^1_{2n}$ sets of reals, and $\\boldsymbol{\\Pi}^1_{2n+1}$ and $\\boldsymbol{\\Sigma}^1_{2n+1}$ are closed under both quantifiers over them, as well as over the well-ordered set $D$ of finite sequences of integers and such ordinals. For $n = 1$ this is the closure theorem of Kechris and Martin, with a different description of the ordinals. Zhu proved theorems of this kind for all $n$ by means of higher sharps. The new proof uses only games on the integers and trees on ordinals.",
        "axioms": "ZF+DC + Det(Delta^1_{2n})",
        "horizon_tier": "frontier",
        "pos": [-64, 34],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Inner models, higher sharps, and generic extensions"],
            "location": "Theorem 2",
            "manuscript_id": "ms_g0_odd_levels",
            "techniques": ["tech_first_failure_games"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_odd_level_souslin",
        "title": "Souslin Representations of $\\boldsymbol{\\Sigma}^1_{2n+1}$ Sets by $\\boldsymbol{\\Delta}^1_{2n+1}$-Coded Trees",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-26",
        "statement": "For $n \\ge 1$ under $\\mathrm{Det}(\\boldsymbol{\\Delta}^1_{2n})$, every $\\boldsymbol{\\Sigma}^1_{2n+1}$ set of reals is the projection of a tree on $\\mathbb{N} \\times D$ that is $\\boldsymbol{\\Delta}^1_{2n+1}$ in the codes, where $D$ is the well-ordered set from the closure theorem. For $n = 1$ this is due to Martin and Solovay. Together with closure, this is what keeps the colorings in the odd-level $\\mathbb{G}_0$ dichotomy inside $\\boldsymbol{\\Delta}^1_{2n+1}$.",
        "axioms": "ZF+DC + Det(Delta^1_{2n})",
        "horizon_tier": "frontier",
        "pos": [-63, 37],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": ["Inner models, higher sharps, and generic extensions"],
            "location": "Theorem 3",
            "manuscript_id": "ms_g0_odd_levels",
            "techniques": ["tech_first_failure_games"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      },
      {
        "id": "fg_odd_level_cofinalities",
        "title": "Cofinalities of Limit Ordinals Below $\\boldsymbol{\\delta}^1_{2n+1}$",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-26",
        "statement": "For $n \\ge 1$ under $\\mathrm{Det}(\\boldsymbol{\\Delta}^1_{2n})$, every limit ordinal $\\beta < \\boldsymbol{\\delta}^1_{2n+1}$ either has cofinality $\\omega$, or is the supremum of the range of a function $\\varphi \\colon A \\to \\beta$ on a $\\boldsymbol{\\Delta}^1_{2n+1}$ set $A$ of reals that is bounded below $\\beta$ on every $\\boldsymbol{\\Sigma}^1_1$ subset of $A$, and whose values can be compared at level $2n+1$ with the ranks of nodes in a $\\boldsymbol{\\Delta}^1_{2n+1}$-coded tree that represents $\\beta$. This is used to define the colorings at even levels.",
        "axioms": "ZF+DC + Det(Delta^1_{2n})",
        "horizon_tier": "frontier",
        "pos": [-66, 35],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 4",
            "manuscript_id": "ms_g0_odd_levels",
            "techniques": ["tech_first_failure_games"],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 1
      },
      {
        "id": "fg_g0_souslin_club",
        "title": "A $\\mathbb{G}_0$ Dichotomy for All $\\kappa$-Souslin Digraphs, via Clubs",
        "kind": "result",
        "status": "claimed",
        "cluster": "projective_hierarchies",
        "date": "2026-12-26",
        "statement": "Suppose that $\\kappa$ is an infinite ordinal and $G$ is a digraph on $\\mathbb{N}^\\mathbb{N}$ that is the projection of a tree $S$ on $\\kappa \\times \\mathbb{N}^2 \\times \\mathbb{N}$. Then there is a continuous homomorphism from $\\mathbb{G}_0$ to $G$, or $G$ has a prewellordering coloring that is $\\Delta(\\Sigma^{\\clubsuit}_S(\\boldsymbol{\\Pi}^1_1))$, that is, both it and its complement are defined by applying an isomorphism-invariant $\\boldsymbol{\\Pi}^1_1$ condition to the restrictions of $S$ to a club of countable subsets of $\\kappa$. No determinacy is assumed.",
        "axioms": "ZF+DC",
        "horizon_tier": "frontier",
        "pos": [-55, 40],
        "proofs": [
          {
            "audits": [],
            "drops_dependencies": [],
            "location": "Theorem 1",
            "manuscript_id": "ms_even_levels_g0",
            "techniques": [],
            "verification": "ai_unverified"
          }
        ],
        "strength_tier": 2
      }
    ],
    "manuscripts": [
      {
        "audience": "human",
        "authors": ["Ben Miller (with Sol / Astra)"],
        "date": "2026-12-16",
        "file": "amenability-announcement.pdf",
        "id": "ms_amen_announce",
        "role": "announcement",
        "title": "Between Hyperfiniteness and Amenability: An Announcement",
        "verification": "ai_audited"
      },
      {
        "audience": "llm_optimized",
        "authors": ["Ben Miller (with Sol / Astra)"],
        "date": "2026-12-16",
        "file": "amenability-paper.pdf",
        "id": "ms_amen_paper",
        "role": "draft",
        "title": "Finite Approximations of Amenable Borel Equivalence Relations",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Independent AI Referee (GPT-6.3 Astra)"],
        "date": "2026-12-16",
        "file": "amenability-audit(3).tex",
        "id": "ms_amenability_audit_3",
        "role": "referee_report",
        "title": "Independent Audit of Borel Amenability <=> Measure Hyperfiniteness (Slutsky 2612.00062v1) & Research Note",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-20",
        "file": "amenable-tests.pdf",
        "id": "ms_amenable_tests",
        "role": "draft",
        "title": "A Universal Amenable Relation and Finite Tests for Hyperfiniteness",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-20",
        "file": "bernoulli-homomorphisms.pdf",
        "id": "ms_bernoulli_hom",
        "role": "draft",
        "title": "Homomorphisms from Nonsingular Bernoulli Shifts",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-20",
        "file": "biased-successors.pdf",
        "id": "ms_biased_successors",
        "role": "draft",
        "title": "Successors of E_0 from Biased Coins",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-24",
        "file": "binary-successors-referee.pdf",
        "id": "ms_binary_referee",
        "role": "referee_report",
        "title": "Independent Referee Report on Binary-Shift Successors & Null-Set Self-Reproduction",
        "verification": "ai_audited"
      },
      {
        "audience": "human",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-20",
        "file": "binary-successors.pdf",
        "id": "ms_binary_successors",
        "role": "draft",
        "title": "Successors of E_0 from the Binary Shift",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "borel-cardinal-characteristics-final.pdf",
        "id": "ms_borel_cardinal",
        "role": "draft",
        "title": "Characterizations of Hyperfiniteness by Borel Cardinal Characteristics",
        "verification": "ai_unverified"
      },
      {
        "audience": "llm_optimized",
        "authors": ["Ben Miller (with Sol / Astra)"],
        "date": "2026-12-16",
        "file": "bounded-width.pdf",
        "id": "ms_bounded_width",
        "role": "draft",
        "title": "Bounded-Width Approximations of Countable Borel Equivalence Relations",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with Sol / Astra)"],
        "date": "2026-12-14",
        "file": "borel-successors-consolidated.pdf",
        "id": "ms_bse26",
        "role": "consolidated",
        "title": "Borel Successors of E_0: Lossless Expansion and Spectral Separation",
        "verification": "ai_audited"
      },
      {
        "audience": "human",
        "authors": [
          "Ruiyuan Chen",
          "Anush Tserunyan",
          "Robin Tucker-Drob"
        ],
        "date": "2026-10-15",
        "file": "arXiv:2610.08986v2 (also CBER solutions combined.pdf, Ch. 13-14, p. 350)",
        "id": "ms_ch13_ctt",
        "role": "preprint",
        "title": "Finite Index Extensions of Treeable Equivalence Relations Are Treeable",
        "verification": "human_checked"
      },
      {
        "audience": "hybrid",
        "authors": ["K. Slutsky (organizer, AI-produced)"],
        "date": "2026-12-16",
        "file": "CBER solutions combined.pdf (Ch. 14, p. 402, hexagon:2612.04671)",
        "id": "ms_ch14_slutsky",
        "role": "preprint",
        "title": "A Measure Treeable Equivalence Relation That Is Not Treeable",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Alexander Kechris (with GPT-6.3 Astra)"],
        "date": "2026-12-19",
        "file": "CBER solutions combined.pdf (Ch. 15, p. 430)",
        "id": "ms_ch15_cn",
        "role": "draft",
        "title": "Borel Restrictions of Contractible Simplicial Structures",
        "verification": "ai_unverified"
      },
      {
        "audience": "human",
        "authors": ["Jason Zesheng Chen"],
        "date": "2026-09-17",
        "file": "arXiv:2609.02997v2 (also CBER solutions combined.pdf, Ch. 16, p. 440)",
        "id": "ms_ch16_chen",
        "role": "preprint",
        "title": "Finite-Index Extensions of Essentially Free CBERs",
        "verification": "human_checked"
      },
      {
        "audience": "hybrid",
        "authors": ["Alexander Kechris (with GPT-6.3 Astra)"],
        "date": "2026-12-19",
        "file": "CBER solutions combined.pdf (Ch. 17 & App., p. 444, 544)",
        "id": "ms_ch17_rec",
        "role": "draft",
        "title": "The Full Binary Shift and Recursive Isomorphism (Partial Results on 12.7)",
        "verification": "ai_unverified"
      },
      {
        "audience": "human",
        "authors": ["Tomasz Steifer (mixed human/AI; human understanding: all parts)"],
        "date": "2026-12-09",
        "file": "arXiv:2612.13960 / hexagon:2612.00938v1 (also CBER Ch. 18-19, p. 459)",
        "id": "ms_ch18_steifer",
        "role": "preprint",
        "title": "On the Nonuniversality of Turing Equivalence",
        "verification": "human_checked"
      },
      {
        "audience": "hybrid",
        "authors": ["Alexander Kechris (with GPT-6.3 Astra)"],
        "date": "2026-12-19",
        "file": "CBER solutions combined.pdf (Ch. 19, p. 479)",
        "id": "ms_ch19_1225",
        "role": "draft",
        "title": "Cone Constancy for Homomorphisms from Turing Equivalence to Eventual Equality",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Alexander Kechris (with GPT-6.3 Astra)"],
        "date": "2026-12-14",
        "file": "CBER solutions combined.pdf (Ch. 1, p. 4)",
        "id": "ms_ch1_qbi",
        "role": "draft",
        "title": "Quotient Borel Isomorphism and Countable Borel Equivalence Relations",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Alexander Kechris (with GPT-6.3 Astra)"],
        "date": "2026-12-19",
        "file": "CBER solutions combined.pdf (Ch. 20, p. 487)",
        "id": "ms_ch20_133",
        "role": "draft",
        "title": "Failure of Meets and Joins for CBERs",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Alexander Kechris (with GPT-6.3 Astra)"],
        "date": "2026-12-19",
        "file": "CBER solutions combined.pdf (Ch. 21-22, p. 493)",
        "id": "ms_ch21_struct",
        "role": "draft",
        "title": "Hyperfiniteness and Universal Structurability (Problems 14.12 & 14.13)",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Alexander Kechris (with GPT-6.3 Astra)"],
        "date": "2026-12-19",
        "file": "CBER solutions combined.pdf (Ch. 23, p. 507)",
        "id": "ms_ch23_compact",
        "role": "draft",
        "title": "Notes on Compact Action Realizations of Turing Equivalence",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Alexander Kechris (with GPT-6.3 Astra)"],
        "date": "2026-12-19",
        "file": "CBER solutions combined.pdf (Ch. 24 & App., p. 525, 547)",
        "id": "ms_ch24_gh",
        "role": "draft",
        "title": "Generic Hyperfiniteness for Countable Groups",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Konstantin Slutsky (organizer, AI-produced)"],
        "date": "2026-12-10",
        "file": "hexagon:2612.01012v1 (also CBER Ch. 2, p. 25)",
        "id": "ms_ch2_kalton",
        "role": "preprint",
        "title": "A Non-Locally Compact Abelian Polish Group Whose Borel Actions Are All Essentially Countable",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Alexander Kechris (with GPT-6.3 Astra)"],
        "date": "2026-12-18",
        "file": "CBER solutions combined.pdf (Ch. 3, p. 71)",
        "id": "ms_ch3_418",
        "role": "draft",
        "title": "Countable Borel Sections from Classwise Equivalent Measures",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Alexander Kechris (with GPT-6.3 Astra)"],
        "date": "2026-12-18",
        "file": "CBER solutions combined.pdf (Ch. 4, p. 76)",
        "id": "ms_ch4_427",
        "role": "draft",
        "title": "Countable Borel Degrees of Isomorphism for Small First-Order Theories",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Alexander Kechris (with GPT-6.3 Astra)"],
        "date": "2026-12-19",
        "file": "CBER solutions combined.pdf (Ch. 5, p. 83)",
        "id": "ms_ch5_bb",
        "role": "draft",
        "title": "Borel Boundedness and Lossless Expansion / Turing Equivalence",
        "verification": "ai_unverified"
      },
      {
        "audience": "human",
        "authors": ["Lean-backed draft (Ch. 6)"],
        "date": "2026-12-18",
        "file": "CBER solutions combined.pdf (Ch. 6, p. 126, solvable.tex)",
        "id": "ms_ch6_solvable",
        "role": "formalized_draft",
        "title": "Hyperfiniteness of Borel Actions of Countable Solvable Groups",
        "verification": "lean_formalized"
      },
      {
        "audience": "human",
        "authors": ["M. Lupini"],
        "date": "2026-12-16",
        "file": "CBER solutions combined.pdf (Ch. 7, p. 133)",
        "id": "ms_ch7_lupini",
        "role": "preprint",
        "title": "A Counterexample to the E_2 Dichotomy",
        "verification": "human_checked"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "class-separation-audited.tex",
        "id": "ms_class_separation",
        "role": "draft",
        "title": "Class Separation, Localized Row Predicates, and Exact Rejected-Index Growth",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-14",
        "file": "compact-conflicts.tex",
        "id": "ms_compact_conflicts",
        "role": "draft",
        "title": "Compact Conflicts and Reflection of Analytic Searches",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-20",
        "file": "compact-defect.tex",
        "id": "ms_compact_defect",
        "role": "draft",
        "title": "Compact Obstructions and Homomorphisms to E_0",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-24",
        "file": "compact-realizations-final.pdf",
        "id": "ms_compact_realizations",
        "role": "draft",
        "title": "Compact Realizations, Borel Property A, and Summable Finite Approximations",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-20",
        "file": "cone-localization.pdf",
        "id": "ms_cone_local",
        "role": "draft",
        "title": "Cone Bounds and Hyperfinite Restrictions of Amenable Equivalence Relations",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-22",
        "file": "coordinate-orders.tex",
        "id": "ms_coordinate_orders",
        "role": "draft",
        "title": "Coordinate Orders and Limits of Finite Borel Partitions",
        "verification": "ai_unverified"
      },
      {
        "audience": "human",
        "authors": ["Claude (project note for Ben Miller)"],
        "date": "2026-12-25",
        "file": "countable-results.pdf",
        "id": "ms_countable_results",
        "role": "draft",
        "title": "Countable Results on the Increasing Union Problem",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "cyclic-observations-audit.txt (audit assignment)",
        "id": "ms_cyclic_observations",
        "role": "provisional_draft",
        "title": "Observations of Cyclic Orbits and Randomized Eventual Difference",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "cyclic-tests-audit.txt (audit assignment)",
        "id": "ms_cyclic_tests",
        "role": "provisional_draft",
        "title": "Cyclic Orbits and Borel Amenability",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "diagonal-obstructions-revised.pdf",
        "id": "ms_diag_obstructions",
        "role": "draft",
        "title": "Diagonal Obstructions and Failure of Bases for Non-Borel-Boundedness",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "dual-addendum-audit.txt (audit assignment)",
        "id": "ms_dual_addendum",
        "role": "provisional_draft",
        "title": "Further Consequences of Two Finite-Cover Constructions (Cardinal Algebras & Successor Degrees)",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "equality-fibers.tex",
        "id": "ms_equality_fibers",
        "role": "draft",
        "title": "Hyperfinite Fibers Over Equality",
        "verification": "ai_unverified"
      },
      {
        "audience": "human",
        "authors": ["Ben Miller (with Claude)"],
        "date": "2026-12-26",
        "file": "even-levels.pdf",
        "id": "ms_even_levels_g0",
        "role": "draft",
        "title": "The G_0 Dichotomy at Even Levels of the Projective Hierarchy",
        "verification": "ai_unverified"
      },
      {
        "audience": "human",
        "authors": ["Ben Miller (with ChatGPT)"],
        "date": "2026-10-19",
        "file": "even_projective_g0.pdf",
        "id": "ms_even_projective_g0_oct",
        "role": "draft",
        "title": "An Even-Projective-Level G_0 Dichotomy",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Patrick Lutz (via GPT-6.3 Astra Max)"],
        "date": "2026-12-17",
        "file": "finite-approximations-audit.pdf",
        "id": "ms_fa_audit",
        "role": "audit_and_extension",
        "title": "Independent Audit and Research Note: Finite Approximations of CBERs",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Independent AI Referee (GPT-6.3 Astra)"],
        "date": "2026-12-15",
        "file": "finite-covers-review.tex",
        "id": "ms_finite_covers_review",
        "role": "referee_report",
        "title": "Independent Referee Review: Successors of E_0 from Finite Covers",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "free-group-overlap.pdf",
        "id": "ms_free_group_overlap",
        "role": "draft",
        "title": "Quantitative Free-Group Overlap Inequality for Thompson's Group Actions",
        "verification": "ai_unverified"
      },
      {
        "audience": "human",
        "authors": ["Ben Miller (with Claude)"],
        "date": "2026-12-26",
        "file": "g0-odd-levels.pdf",
        "id": "ms_g0_odd_levels",
        "role": "draft",
        "title": "The G_0 Dichotomy at Odd Levels of the Projective Hierarchy",
        "verification": "ai_unverified"
      },
      {
        "audience": "human",
        "authors": ["Jan Grebik (with GPT-6.3 Astra)"],
        "date": "2026-12-18",
        "file": "Borel-and-measure-reducibility-proofs.pdf",
        "id": "ms_g26_bmr",
        "role": "consolidated",
        "title": "Borel and Measure Reducibility",
        "verification": "ai_unverified"
      },
      {
        "audience": "human",
        "authors": [
          "David Gonzalez",
          "Matthew Harrison-Trainor",
          "Antonio Montalban"
        ],
        "date": "2026-12-01",
        "file": "hexagon:2612.00044v1 / arXiv:2612.00354v1 (Lean 4 formalized)",
        "id": "ms_ghm_boolean",
        "role": "preprint",
        "title": "Boolean Algebras Are Faithfully Borel Complete",
        "verification": "lean_formalized"
      },
      {
        "audience": "human",
        "authors": [
          "Jan Grebik",
          "Patrick Lutz (with GPT-6.2 Astra)"
        ],
        "date": "2026-12-14",
        "file": "arXiv:2612.23305v1 (Random_lifts (15).pdf & (17).pdf)",
        "id": "ms_gl26",
        "role": "preprint",
        "title": "Measure Hyperfiniteness and Lossless Expansion",
        "verification": "human_checked"
      },
      {
        "audience": "hybrid",
        "authors": [
          "Romain Bourneuf",
          "Antonin Kiladjian",
          "Stephan Thomasse (AI-generated)"
        ],
        "date": "2026-12-17",
        "file": "hexagon:2612.03457v1 (Hexagon preprint)",
        "id": "ms_hdrt_bkt",
        "role": "preprint",
        "title": "The Homogeneous Dual Ramsey Theorem",
        "verification": "ai_unverified"
      },
      {
        "audience": "human",
        "authors": [
          "Jan Hubicka",
          "Matej Konecny",
          "Miodrag Sokic",
          "Stevo Todorcevic"
        ],
        "date": "2026-12-18",
        "file": "arXiv:2612.30251v1 [math.CO / math.LO] (Lean formalized)",
        "id": "ms_hdrt_hkst",
        "role": "preprint",
        "title": "The Homogeneous Dual Ramsey Theorem via Hales-Jewett with Prescribed Variable Density",
        "verification": "lean_formalized"
      },
      {
        "audience": "human",
        "authors": ["Xing-Yu Hu"],
        "date": "2026-12-01",
        "file": "arXiv:2612.11812v1 [math.LO]",
        "id": "ms_hu_graphings",
        "role": "preprint",
        "title": "Borel Graphings of Polish Group Actions",
        "verification": "human_checked"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "hyperfinite-fibers.tex",
        "id": "ms_hyperfinite_fibers",
        "role": "draft",
        "title": "Hyperfinite Fibers and the Increasing Union Problem",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Alexander Kechris (with Claude)"],
        "date": "2026-12-24",
        "file": "hypersmooth.pdf",
        "id": "ms_hypersmooth_sigma12",
        "role": "draft",
        "title": "Hypersmoothness Is Sigma^1_2-Complete",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-22",
        "file": "integer-cocycles-width.tex",
        "id": "ms_integer_cocycles_width",
        "role": "draft",
        "title": "Finite Width and Integer Cocycles",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-21",
        "file": "intrinsic-defect.tex",
        "id": "ms_intrinsic_defect",
        "role": "draft",
        "title": "Increasing Unions and Intrinsic Kernel Obstructions",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "joint-reflection.tex",
        "id": "ms_joint_reflection",
        "role": "draft",
        "title": "Joint Reflection, Countable-Language Reflection, and Rank Control",
        "verification": "ai_unverified"
      },
      {
        "audience": "human",
        "authors": [
          "Baojie Jiang",
          "Wenming Wu"
        ],
        "date": "2026-12-13",
        "file": "arXiv:2612.20580v1 (also CBER Ch. 9-10, p. 242)",
        "id": "ms_jw26",
        "role": "preprint",
        "title": "Thompson's Group Factor and the von Neumann-Day Problem",
        "verification": "human_checked"
      },
      {
        "audience": "hybrid",
        "authors": ["Alexander Kechris (with GPT-6.3 Astra)"],
        "date": "2026-12-17",
        "file": "Email thread (Alekos, Dec 17)",
        "id": "ms_kechris_sigma12",
        "role": "email_note",
        "title": "Partial Results on Sigma^1_2-Completeness of Hyperfiniteness",
        "verification": "email_claim"
      },
      {
        "audience": "human",
        "authors": [
          "Ruiwen Li",
          "Bo Peng"
        ],
        "date": "2026-12-18",
        "file": "arXiv:2612.30064v1 [math.DS]",
        "id": "ms_li_peng_subshifts",
        "role": "preprint",
        "title": "The Conjugacy Relation on Minimal Subshifts of Finite Rank Is Hyperfinite",
        "verification": "human_checked"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-22",
        "file": "local-ranks-audited.tex",
        "id": "ms_local_ranks",
        "role": "draft",
        "title": "Uniform Sequential Local Coloring and Continuous Obstructions for Rejected Entries",
        "verification": "ai_audited"
      },
      {
        "audience": "human",
        "authors": ["Martino Lupini (with ChatGPT / Codex / Claude)"],
        "date": "2026-12-24",
        "file": "Hypersmooth-unions-revised.pdf",
        "id": "ms_lupini_hypersmooth",
        "role": "preprint",
        "title": "Increasing Unions of Hypersmooth Borel Equivalence Relations",
        "verification": "human_checked"
      },
      {
        "audience": "human",
        "authors": ["Ben Miller (with Sol / Astra)"],
        "date": "2026-12-16",
        "file": "measure-hyperfiniteness.pdf (also CBER Ch. 11, p. 326)",
        "id": "ms_meas_hyp",
        "role": "exposition",
        "title": "Measure Hyperfiniteness and Borel Amenability (3-page elementary proof)",
        "verification": "ai_audited"
      },
      {
        "audience": "human",
        "authors": ["Ben Miller"],
        "date": "2026-12-22",
        "file": "Email thread (Ben Miller, Dec 22, 2026)",
        "id": "ms_miller_dec22_emails",
        "role": "email_note",
        "title": "Intermediate Anti-Basis Classes & Invariant-Measure Hyperfiniteness vs. Borel von Neumann",
        "verification": "email_claim"
      },
      {
        "audience": "hybrid",
        "authors": ["Jan Grebik (with GPT-6.3 Astra)"],
        "date": "2026-12-21",
        "file": "No-Borel-successor-basis.pdf",
        "id": "ms_no_borel_basis",
        "role": "draft",
        "title": "On the Failure of a Borel Successor Basis",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Alexander Kechris (via GPT-6.3 Astra)"],
        "date": "2026-12-17",
        "file": "ordered-lotteries.pdf",
        "id": "ms_ordered_lotteries",
        "role": "draft",
        "title": "Ordered Finite Lotteries and Approximate Colorings of Discrete Quotients",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-22",
        "file": "ordered-unions.tex",
        "id": "ms_ordered_unions",
        "role": "draft",
        "title": "Increasing Unions with a Hyperfinite Integer-Cocycle Kernel",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "astra-agreement-audit.txt (audit assignment)",
        "id": "ms_product_agreement",
        "role": "provisional_draft",
        "title": "Treeings of Products and Agreement of Borel Colorings",
        "verification": "ai_unverified"
      },
      {
        "audience": "human",
        "authors": ["Ben Miller (with ChatGPT & Gemini)"],
        "date": "2026-10-14",
        "file": "projectivegzero.pdf",
        "id": "ms_projective_g0_oct",
        "role": "draft",
        "title": "Projective and Inductive-Like G_0 Dichotomies",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-21",
        "file": "proper-subtrees.tex",
        "id": "ms_proper_subtrees",
        "role": "draft",
        "title": "Bounds on Proper Subtrees and the Binary Thompson Relation",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "quotient-fibers.tex",
        "id": "ms_quotient_fibers",
        "role": "draft",
        "title": "Hyperfinite Kernels and Successors of E_0",
        "verification": "ai_unverified"
      },
      {
        "audience": "human",
        "authors": ["Ben Miller (with Claude, ChatGPT & Gemini)"],
        "date": "2026-12-26",
        "file": "relative-amenability-v5.pdf",
        "id": "ms_relative_amenability",
        "role": "draft",
        "title": "Relative Amenability of Countable Borel Equivalence Relations",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "row-selection-audit.txt (audit assignment)",
        "id": "ms_row_selection",
        "role": "provisional_draft",
        "title": "Selecting Rows of Finite Partitions (and the Relation J)",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-24",
        "file": "sequential-ranks.tex",
        "id": "ms_sequential_ranks",
        "role": "draft",
        "title": "Sequential Ranks, Uniform Sequential Separation, and Presentation Obstructions",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-15",
        "file": "sigma12gzero(20261215-225038).tex",
        "id": "ms_sigma12_g0",
        "role": "draft",
        "title": "The Sigma^1_2 G_0 Dichotomy",
        "verification": "human_checked"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-24",
        "file": "smooth-bases.pdf",
        "id": "ms_smooth_bases",
        "role": "draft",
        "title": "Mixing Cantor-Action Bases, Prescribed Marginals, and Lipschitz Obstructions",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Independent AI Referee (GPT-6.3 Astra)"],
        "date": "2026-12-24",
        "file": "smooth-bases-referee-report.tex; smooth-bases-second-audit.tex",
        "id": "ms_smooth_bases_referee",
        "role": "referee_report",
        "title": "Independent Referee Report & Second Audit on Smooth-to-One Bases and Metric Obstructions",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-21",
        "file": "splitting-degrees.tex",
        "id": "ms_splitting_degrees",
        "role": "draft",
        "title": "Splitting Turing Degrees and Countable-to-One Free-Group Obstructions",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Independent AI Referee (GPT-6.3 Astra)"],
        "date": "2026-12-14",
        "file": "successor-audit.tex",
        "id": "ms_successor_audit",
        "role": "referee_report",
        "title": "Independent Audit of the Original Borel Successor of E_0 & Dynamical Small-Set Expansion",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with Sol / Astra)"],
        "date": "2026-12-15",
        "file": "successorbasis.pdf (also CBER Ch. 8, p. 172)",
        "id": "ms_successor_basis",
        "role": "draft",
        "title": "Projective Separability and the Failure of Successor Bases",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Independent AI Referee (GPT-6.3 Astra)"],
        "date": "2026-12-15",
        "file": "successor-basis-audit.tex",
        "id": "ms_successor_basis_audit",
        "role": "referee_report",
        "title": "Independent Audit: Projective Separability and the Failure of Successor Bases",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Independent AI Referee (GPT-6.3 Astra)"],
        "date": "2026-12-19",
        "file": "successor-families-referee.pdf",
        "id": "ms_successor_families_referee",
        "role": "referee_report",
        "title": "Independent Referee Report on Incomparable Successors on One Cantor Set & Necessary Conditions for Amenable Successors",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "astra-successor-forcing-audit.txt (audit assignment)",
        "id": "ms_successor_forcing",
        "role": "provisional_draft",
        "title": "Successors of E_0 and the Ideal of Hyperfinite Restrictions",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "astra-quotient-audit.txt (audit assignment)",
        "id": "ms_successor_quotients",
        "role": "provisional_draft",
        "title": "Hyperfinite Kernels and Successors of E_0",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Independent AI Referee (GPT-6.3 Astra)"],
        "date": "2026-12-15",
        "file": "successorproofs-review.tex",
        "id": "ms_successorproofs_review",
        "role": "referee_report",
        "title": "Independent Confirmation of the Finite-Cover Successor Proof",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with Sol / Astra)"],
        "date": "2026-12-15",
        "file": "successors.pdf (also CBER Ch. 8, p. 204)",
        "id": "ms_successors",
        "role": "consolidated",
        "title": "Successors of E_0 from Finite Covers",
        "verification": "ai_audited"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "tail-translations-audit.txt (audit assignment)",
        "id": "ms_tail_translations",
        "role": "provisional_draft",
        "title": "Hyperfiniteness of Eventual Translations",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-20",
        "file": "treeable-nonbounded.pdf (email synopsis)",
        "id": "ms_treeable_nbb",
        "role": "draft",
        "title": "Treeable Equivalence Relations That Fail Borel Boundedness",
        "verification": "email_claim"
      },
      {
        "audience": "hybrid",
        "authors": ["Patrick Lutz (with GPT-6.3 Astra)"],
        "date": "2026-12-20",
        "file": "CBER solutions combined.pdf (Ch. 5, p. 118)",
        "id": "ms_turing_nbb",
        "role": "draft",
        "title": "Turing Equivalence Is Not Borel Bounded",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-20",
        "file": "uniform-defect.tex",
        "id": "ms_uniform_defect",
        "role": "draft",
        "title": "Uniform Defect on Hyperfinite Relations",
        "verification": "ai_unverified"
      },
      {
        "audience": "hybrid",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-23",
        "file": "upper-row-reviewed.tex",
        "id": "ms_upper_row",
        "role": "draft",
        "title": "Upper-Row Constructions and Ulm-Type Dichotomies at the First Limit",
        "verification": "ai_audited"
      },
      {
        "audience": "human",
        "authors": ["Ben Miller (with GPT-6.3 Astra)"],
        "date": "2026-12-17",
        "file": "vonneumann-II.pdf (also CBER Ch. 8, p. 226-240)",
        "id": "ms_vonneumann",
        "role": "draft",
        "title": "The von Neumann Conjecture for Countable Borel Equivalence Relations I & II",
        "verification": "ai_audited"
      },
      {
        "audience": "human",
        "authors": ["Yang Zheng"],
        "date": "2026-12-19",
        "file": "arXiv:2612.31785v1 [math.LO]",
        "id": "ms_zheng_l1",
        "role": "preprint",
        "title": "A Countable Borel Equivalence Relation Strictly Between E_0 and R^N / l^1",
        "verification": "human_checked"
      }
    ],
    "techniques": [
      {
        "color": "#38bdf8",
        "description": "Converting dense subgraphs via max-flow/min-cut to rho-admissible distributions and telescoping relative entropy against Dirichlet energy across graph coverings.",
        "id": "tech_admissible_entropy",
        "name": "rho-Admissible Energy-Entropy Telescoping"
      },
      {
        "color": "#22d3ee",
        "description": "Analytic capacitability paired with finite-dimensional minimax on compact spaces, replacing the pointwise bipolar theorem.",
        "id": "tech_capacitability_minimax",
        "name": "Capacitability Minimax Principle"
      },
      {
        "color": "#818cf8",
        "description": "Recursive Borel height functions h_m(x) with eventually |h_m(x)-h_m(y)| <= 1 along orbits to average kernels or interleave finite approximations.",
        "id": "tech_diagonal_averaging",
        "name": "Diagonal Height Averaging"
      },
      {
        "color": "#c084fc",
        "description": "Using Borel non-domination to produce escaping index sequences s(x) and retaining unused tails in finite mergers.",
        "id": "tech_escaping_mergers",
        "name": "Escaping-Index Tail-Retaining Mergers"
      },
      {
        "color": "#60a5fa",
        "description": "Splitting kernel atoms across consecutive distance bands for finite reverse incidence, then exponential-clock correlated sampling.",
        "id": "tech_exp_clock_rounding",
        "name": "Distance-Band Exponential-Clock Rounding"
      },
      {
        "color": "#2dd4bf",
        "description": "First-failure integer games, short and long orders, and finite-tree ordinal names yielding Kechris-Martin closure and Souslin representations without inner models or higher sharps.",
        "id": "tech_first_failure_games",
        "name": "First-Failure Games & Finite-Tree Ordinal Names"
      },
      {
        "color": "#f59e0b",
        "description": "Borel fractional orientations of load <= 1+eta glued via threshold averaging to obtain Borel asymptotic dimension <= 1 on null forests.",
        "id": "tech_fractional_orient",
        "name": "Fractional Orientations => asdim_B <= 1"
      },
      {
        "color": "#38bdf8",
        "description": "Baire category in the box topology on an uncountable discrete array space obstructing future-only Borel finite-set selection along trajectories.",
        "id": "tech_future_only_box_selection",
        "name": "Future-Only Box-Topology Selection Obstruction"
      },
      {
        "color": "#fb7185",
        "description": "Variational Hellinger affinity tensorization and martingale/Hellinger discrepancy estimates across products or quotient trees.",
        "id": "tech_hellinger_tensor",
        "name": "Hellinger Affinity & Tensorization"
      },
      {
        "color": "#a78bfa",
        "description": "Mod-2 homology covers of high-girth Schreier graphs with random parity colorings to force concentration or embed into E_2.",
        "id": "tech_homology_covers",
        "name": "High-Girth Homology Covers"
      },
      {
        "color": "#fbbf24",
        "description": "Algebraically independent biased-coin weights and spectral-gap constancy forcing exact recovery of closed Jacobian subgroups.",
        "id": "tech_jacobian_rigidity",
        "name": "Biased-Coin Jacobian Rigidity"
      },
      {
        "color": "#0ea5e9",
        "description": "Quantitative L^1 kernel defect c_Y(A) = inf_p sup d_p(x,y), robust fiber deletions, intrinsic component-relation defects, and purely finitely additive witnesses.",
        "id": "tech_kernel_defects",
        "name": "Uniform & Intrinsic Kernel Defect Obstructions"
      },
      {
        "color": "#818cf8",
        "description": "Level processes driven by externally supplied resets yielding uniform hypersmoothness on <=^infty-large sets for equivalence classes of arbitrary size.",
        "id": "tech_level_process_resets",
        "name": "Level Processes with Externally Supplied Resets"
      },
      {
        "color": "#34d399",
        "description": "Canonical Borel merging of finitely many trees via median subalgebra filtrations.",
        "id": "tech_median_merging",
        "name": "Median-Subalgebra Tree Merging"
      },
      {
        "color": "#2dd4bf",
        "description": "2-modulus duality of Ambrosio-Di Marino-Savare separating singular witness measures from a solidly ergodic probability.",
        "id": "tech_modulus_duality",
        "name": "2-Modulus Measure Duality"
      },
      {
        "color": "#2dd4bf",
        "contribution_type": "unifying_framework",
        "description": "(Unification, 10/10): Continuous left-equivariant tree operators, pullbacks through continuous surjections, separation operators, well-founded recursion, and category reflection for uniform analytic dichotomies.",
        "id": "tech_mt01_tree_calculus",
        "name": "Left-Equivariant Tree Calculus",
        "significance": 10
      },
      {
        "color": "#38bdf8",
        "contribution_type": "elementary_characterization",
        "description": "(Elementary characterization, 10/10): Finite equivalence relations capturing finite subsets, combinatorial coding, Borel pseudo-intersection, and eventual agreement characterizing hyperfiniteness.",
        "id": "tech_mt02_cardinal_selection",
        "name": "Cardinal-Characteristic Selection",
        "significance": 10
      },
      {
        "color": "#f472b6",
        "contribution_type": "uniform_amplification",
        "description": "(Uniform amplification, 9.5/10): Multiplying an arbitrary pmp action diagonally by a fixed Bernoulli factor supplies a relative spectral gap and amplifies non-domination obstructions without spectral-gap hypotheses on the second factor.",
        "id": "tech_mt03_fixed_factor_amplification",
        "name": "Fixed-Factor Obstruction Amplification",
        "significance": 9.5
      },
      {
        "color": "#f97316",
        "contribution_type": "dependency_elimination",
        "description": "(Dependency elimination, 10/10): Direct overlap-operator estimate ||K_p|| <= sqrt(||lambda(p)||) converting countable-to-1 Borel homomorphism obstructions into quantitative regular-representation bounds without Fujiwara or Jiang-Wu.",
        "id": "tech_mt04_overlap_operator",
        "name": "Direct Overlap-Operator Estimates",
        "significance": 10
      },
      {
        "color": "#fbbf24",
        "contribution_type": "construction_framework",
        "description": "(Construction framework, 9.5/10): Controlled realizations of free-group sources with mixing, compact realizations, and prescribed measured marginals (distinguishing separate constructions where simultaneous properties are obstructed).",
        "id": "tech_mt05_controlled_realizations",
        "name": "Controlled Free-Group Realizations",
        "significance": 9.5
      },
      {
        "color": "#60a5fa",
        "contribution_type": "unifying_framework",
        "description": "(Unification, 10/10): Correspondence linking summable separation proportions (S_b), bounded finite lotteries, Borel property A for bounded-geometry metrics, uniformly amenable graph exhaustions, coherent finite compositions, and compact realizations.",
        "id": "tech_mt06_lottery_metric_compact",
        "name": "Lottery-Metric-Compact Correspondence",
        "significance": 10
      },
      {
        "color": "#34d399",
        "contribution_type": "dependency_elimination",
        "description": "(Dependency elimination, 10/10): Direct derivation of the positive Borel von Neumann dichotomy from failure of amenability via diagonal averaging, weighted affinity estimates, and walk counting, without invoking the measured von Neumann theorem as a black box.",
        "id": "tech_mt07_direct_von_neumann",
        "name": "Direct von Neumann Construction",
        "significance": 10
      },
      {
        "color": "#f59e0b",
        "contribution_type": "dependency_elimination",
        "description": "(Dependency elimination, 9.5/10): Elementary replacements for Gaboriau cost and compression theory in finite-cover successor proofs via finite quotient linear algebra, equal-measure matching, finite max-flow/compactness, and incidence counting.",
        "id": "tech_mt08_elementary_cost_replacement",
        "name": "Elementary Replacements for Cost Theory",
        "significance": 9.5
      },
      {
        "color": "#fb923c",
        "contribution_type": "new_technical_machinery",
        "description": "(New technical machinery, 9.5/10): Edge-dependent mixed spectral estimates for random lifts (exponent 4r) and uniform spectral propagation through abelian homology covers, removing Grebik-Lutz lossless expansion from the successor-basis obstruction.",
        "id": "tech_mt09_mixed_spectral_machinery",
        "name": "Mixed Spectral Machinery Replacing Lossless Expansion",
        "significance": 9.5
      },
      {
        "color": "#22d3ee",
        "contribution_type": "proof_simplification",
        "description": "(Proof simplification, 9/10): Direct finite-partition proof that measure hyperfiniteness implies Borel amenability, isolating the finite approximation and separation mechanisms.",
        "id": "tech_mt10_direct_finite_partition",
        "name": "Direct Finite-Partition Amenability Proof",
        "significance": 9
      },
      {
        "color": "#818cf8",
        "contribution_type": "quantitative_combinatorics",
        "description": "(Quantitative combinatorics, 9/10): Bilinear-form combinatorial arguments yielding sharp strong-width conversions W_M subseteq S_{2^{M-1}} and L_M subseteq S_{C(2M,M)/2}.",
        "id": "tech_mt11_bilinear_width_conversion",
        "name": "Bilinear-Form Width Conversion",
        "significance": 9
      },
      {
        "color": "#10b981",
        "description": "Shelah alphabet-reduction, involution-word density 1/2, and Palvolgyi composition yielding group-action Hales-Jewett with prescribed rational variable density.",
        "id": "tech_prescribed_density_hj",
        "name": "Prescribed-Density Group Hales-Jewett"
      },
      {
        "color": "#f472b6",
        "description": "Random forcing + paired Cohen tables with tree automorphisms and Shoenfield Sigma^1_2 absoluteness on Turing cones.",
        "id": "tech_random_cohen_forcing",
        "name": "Random + Paired-Cohen-Table Forcing"
      },
      {
        "color": "#e879f9",
        "description": "Range cofinality of countable-to-1 Borel homomorphisms of Turing equivalence in ZF+DC.",
        "id": "tech_steifer_cofinality",
        "name": "Steifer Range Cofinality"
      },
      {
        "color": "#a3e635",
        "description": "Stormy invariant pseudo-lengths, digit systems, and Kalton lattice additivity-defect bounds via boosted potentials.",
        "id": "tech_stormy_pseudolength",
        "name": "Stormy Pseudo-Lengths & Kalton Defect"
      },
      {
        "color": "#f97316",
        "description": "Disjoint-support operator bounds and dyadic prefix subdivisions obstructing free-group embeddings into Thompson's group F.",
        "id": "tech_thompson_disjoint",
        "name": "Thompson's Group Disjoint-Support Estimates"
      },
      {
        "color": "#fb923c",
        "description": "Spectral gaps for permutation-twisted or pair-representation transports on random lifts (Bordenave-Collins / trace / CGVTvH26).",
        "id": "tech_twisted_spectral",
        "name": "Twisted Spectral Gaps on Random Lifts"
      },
      {
        "color": "#2dd4bf",
        "description": "Equivariant tree-operator recursion and uniform ordinal-parametrized separation for higher-projective dichotomies.",
        "id": "tech_uniform_tree_ops",
        "name": "Equivariant Tree Operators & Uniform Ordinal Reflection"
      }
    ],
    "edges": [
      {
        "from": "bar_cone_localization",
        "note": "Blocks transferring equiv_T's failure of non-domination into any amenable target via random homomorphisms.",
        "to": "fg_turing_not_bb",
        "type": "blocks_strategy"
      },
      {
        "from": "bar_cone_localization",
        "note": "Reduces cone constancy into amenable targets to Problem 12.25 (E_0 case).",
        "to": "prob_kechris_12_25",
        "type": "reframes"
      },
      {
        "from": "bar_fo_unary_dichotomy",
        "note": "Blocks single-unary-function or colored-forest theories from witnessing Problem 4.27.",
        "to": "fg_ch4_fo_isomorphism",
        "type": "blocks_strategy"
      },
      {
        "from": "bar_invariant_thinning",
        "note": "Blocks Borel invariant bounded thinning of summable-error lotteries.",
        "to": "fg_ordered_lotteries",
        "type": "blocks_strategy"
      },
      {
        "from": "bar_kurtz_forces_measure",
        "note": "Blocks isolating an amenable non-hyperfinite successor via Kurtz randomness.",
        "to": "fg_biased_coin_successors",
        "type": "blocks_strategy"
      },
      {
        "from": "bar_local_rules_d",
        "note": "Blocks density-zero local subgroup rules from solving the universal amenable test d.",
        "to": "ut_universal_amenable_test",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_ad01_quantifier_defect",
        "note": "Reframes Hyperfiniteness vs. Amenability (and P(E)/Q(E)) as an exhaustion-vs-tolerance quantifier interchange.",
        "to": "prob_hyp_vs_amen",
        "type": "reframes"
      },
      {
        "from": "fg_ad02_compact_defect_identity",
        "note": "Quantifies the exact compact and measure-theoretic relaxation of the uniform defect in AD01.",
        "to": "fg_ad01_quantifier_defect",
        "type": "relates_to"
      },
      {
        "from": "fg_ad03_defect_zero_one",
        "note": "Zero–one law corollary of the compact-defect relaxation identity.",
        "to": "fg_ad02_compact_defect_identity",
        "type": "depends_on"
      },
      {
        "from": "fg_ad03_defect_zero_one",
        "note": "Numerical amenability dichotomy parallel to the von Neumann dichotomy.",
        "to": "fg_von_neumann_cber",
        "type": "relates_to"
      },
      {
        "from": "fg_ad04_robust_invariant_obstruction",
        "note": "Uniform obstruction form of AD01 for failure of invariant-fiber hyperfiniteness Q(E).",
        "to": "fg_ad01_quantifier_defect",
        "type": "relates_to"
      },
      {
        "from": "fg_ad05_robust_hom_obstruction",
        "note": "Generalizes AD04 from invariant maps to Borel homomorphisms into E_0.",
        "to": "fg_ad04_robust_invariant_obstruction",
        "type": "generalizes"
      },
      {
        "from": "fg_ad06_intrinsic_union_obstruction",
        "note": "Generalizes AD05 using intrinsic component relations and increasing-union classes.",
        "to": "fg_ad05_robust_hom_obstruction",
        "type": "generalizes"
      },
      {
        "from": "fg_ad07_exponential_amplification",
        "note": "Quantitative strengthening of AD06 on forests: c >= 1 - exp(-eta R).",
        "to": "fg_ad06_intrinsic_union_obstruction",
        "type": "strengthens"
      },
      {
        "from": "fg_ad08_hyperfinite_defect_example",
        "note": "Proves hyperfinite deletions cannot be omitted in AD04–AD07 (exact defect 1-1/d on hyperfinite H(L)).",
        "to": "fg_ad04_robust_invariant_obstruction",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_ad09_compact_relaxation_loss",
        "note": "Exhibits arbitrarily large information loss under compact relaxation (r >= 1-1/d while b <= 1/N).",
        "to": "fg_ad02_compact_defect_identity",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_ad09_compact_relaxation_loss",
        "note": "Motivates switching from ambient defects to intrinsic component-relation defects.",
        "to": "fg_ad06_intrinsic_union_obstruction",
        "type": "relates_to"
      },
      {
        "from": "fg_ad10_purely_finitely_additive",
        "note": "Conditional localization of positive intrinsic defects inside amenable relations to purely finitely additive witnesses.",
        "to": "fg_ad06_intrinsic_union_obstruction",
        "type": "depends_on"
      },
      {
        "from": "fg_ad11_shrinking_forests",
        "note": "Strengthens AD10 by preserving intrinsic defects across nested shrinking forests.",
        "to": "fg_ad10_purely_finitely_additive",
        "type": "strengthens"
      },
      {
        "from": "fg_ad12_kernel_factorization",
        "note": "Structural factorization of P_C(E) into a target homomorphism and Q_C on its kernel.",
        "to": "fg_ad05_robust_hom_obstruction",
        "type": "reframes"
      },
      {
        "from": "fg_ad13_hom_closure",
        "note": "Extends the intrinsic obstruction framework to a class S saturated under generalized homomorphisms.",
        "to": "fg_ad06_intrinsic_union_obstruction",
        "type": "extends"
      },
      {
        "from": "fg_ad14_coordinate_order_threshold",
        "note": "Combinatorial counterpart of AD01 distinguishing uniform approximation (hyper-u-amenability) from relaxed amenability.",
        "to": "fg_ad01_quantifier_defect",
        "type": "relates_to"
      },
      {
        "from": "fg_ad15_sharp_covering_example",
        "note": "Reinforces AD08: fixed graphings of hyperfinite relations can carry large uniform obstructions.",
        "to": "fg_ad08_hyperfinite_defect_example",
        "type": "relates_to"
      },
      {
        "from": "fg_ad15_sharp_covering_example",
        "note": "Establishes sharpness of the k/log k coordinate-order threshold in AD14.",
        "to": "fg_ad14_coordinate_order_threshold",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_ad16_finite_lotteries_subexp",
        "note": "Deterministic subexponential covering-growth counterpart to AD14.",
        "to": "fg_ad14_coordinate_order_threshold",
        "type": "relates_to"
      },
      {
        "from": "fg_ad17_limit_partitions",
        "note": "Methodological analogy: well-founded separation trees vs. finite-height trees (no formal implication).",
        "to": "fg_ph19_analytic_search_reflection",
        "type": "relates_to"
      },
      {
        "from": "fg_ad17_limit_partitions",
        "note": "Extends the finite-width framework via classwise bounded-index limits of finite Borel partitions.",
        "to": "fg_width_and_unions",
        "type": "extends"
      },
      {
        "from": "fg_ad18_deterministic_selection_barrier",
        "note": "Identifies the deterministic Borel selection barrier between well-founded and finite-height separation trees.",
        "to": "fg_ad17_limit_partitions",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_ad19_cyclic_coboundary_width",
        "note": "Characterizes when integer-cocycle extensions preserve finite width.",
        "to": "fg_width_and_unions",
        "type": "extends"
      },
      {
        "from": "fg_ad20_irrational_character_approx",
        "note": "Equivalent geometric (unit-sphere irrational character) and parity reformulations of AD19.",
        "to": "fg_ad19_cyclic_coboundary_width",
        "type": "reframes"
      },
      {
        "from": "fg_ad21_row_pasting_lemma",
        "note": "General diagonalization pasting lemma used in the proof of AD19 (and finite-width arguments).",
        "to": "fg_ad19_cyclic_coboundary_width",
        "type": "implies"
      },
      {
        "from": "fg_ad22_fixed_translation_unions",
        "note": "Reduces the integer-cocycle ordered-union special case of the Increasing Union Problem to a fixed vertical translation.",
        "to": "prob_cber_union",
        "type": "reframes"
      },
      {
        "from": "fg_ad23_smooth_kernel_unions",
        "note": "Shared method: approximation of integer cocycles by coboundaries.",
        "to": "fg_ad19_cyclic_coboundary_width",
        "type": "relates_to"
      },
      {
        "from": "fg_ad23_smooth_kernel_unions",
        "note": "Solves the smooth-kernel-intersection and eventual-coboundary special cases of AD22.",
        "to": "fg_ad22_fixed_translation_unions",
        "type": "partial_resolves"
      },
      {
        "from": "fg_ad24_strong_width_conversion",
        "note": "Quantitative strengthening of finite-width to strong-width conversion: W_M subseteq S_{2^{M-1}}.",
        "to": "fg_width_and_unions",
        "type": "strengthens"
      },
      {
        "from": "fg_ad25_unindexed_label_conversion",
        "note": "Parallel conversion from unindexed labels L_M to strong indexed width S_{C(2M,M)/2}.",
        "to": "fg_ad24_strong_width_conversion",
        "type": "relates_to"
      },
      {
        "from": "fg_ad26_structured_cartesian_covers",
        "note": "Complementary characterization to AD14 controlling inter-coordinate dependence to characterize (U) and (S).",
        "to": "fg_ad14_coordinate_order_threshold",
        "type": "relates_to"
      },
      {
        "from": "fg_ad27_stabilizer_reversal",
        "note": "Partial structural progress reversing A => S under controlled stabilizer-limit conditions.",
        "to": "prob_hyp_vs_amen",
        "type": "partial_progress_on"
      },
      {
        "from": "fg_ad28_subexp_overlap_forests",
        "note": "Quantitative obstruction framework linking subexponential overlap to uniform edge defects vs. exponentially strong finitely additive obstructions.",
        "to": "fg_ad04_robust_invariant_obstruction",
        "type": "relates_to"
      },
      {
        "from": "fg_ad28_subexp_overlap_forests",
        "note": "Partial structural progress toward strengthening approximation properties for treeable relations.",
        "to": "prob_hyp_vs_amen",
        "type": "partial_progress_on"
      },
      {
        "from": "fg_ad29_prescribed_dense_selection",
        "note": "Related selection obstruction contrasting existence of approximations with uniform selection.",
        "to": "fg_ad18_deterministic_selection_barrier",
        "type": "relates_to"
      },
      {
        "from": "fg_ad29_prescribed_dense_selection",
        "note": "Methodological barrier to fixed column-selection procedures from prescribed dense families.",
        "to": "fg_pr10_row_selection_j",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_alekos_sigma12_density",
        "note": "Section 6.1 independently hits density-zero ideal characterization of measure hyperfiniteness.",
        "to": "fg_elem_measure_hyp_amen",
        "type": "converges_with"
      },
      {
        "from": "fg_amenable_successor_necessary",
        "note": "Companion theorem audited alongside the single-Cantor-set successor family.",
        "to": "fg_biased_coin_successors",
        "type": "relates_to"
      },
      {
        "from": "fg_amenable_successor_necessary",
        "note": "Necessary uniform approximation condition for any amenable E_0-successor.",
        "to": "prob_hyp_vs_amen",
        "type": "relates_to"
      },
      {
        "from": "fg_approx_hierarchy_u_s",
        "note": "Builds on finite-lottery equivalence of amenability.",
        "to": "fg_elem_measure_hyp_amen",
        "type": "depends_on"
      },
      {
        "from": "fg_approx_hierarchy_u_s",
        "note": "Establishes H => S => U => R => A and resolves Elek-Timar Question 7.2(1).",
        "to": "prob_et24_q72_1",
        "type": "resolves"
      },
      {
        "from": "fg_bernoulli_antimodularity",
        "note": "Applies to biased-coin and binary-shift successors.",
        "to": "fg_biased_coin_successors",
        "type": "separates"
      },
      {
        "from": "fg_bernoulli_antimodularity",
        "note": "Separates shift-based successors from all modular/profinite/tower successors.",
        "to": "fg_continuum_borel_successors",
        "type": "separates"
      },
      {
        "from": "fg_between_e0_l1",
        "note": "Independent non-dichotomy counterexample parallel to Lupini's E_2 counterexample.",
        "to": "fg_ch7_e2_counterexample",
        "type": "converges_with"
      },
      {
        "from": "fg_between_e0_l1",
        "note": "Refutes a dichotomy below R^N / l^1.",
        "to": "prob_l1_dichotomy",
        "type": "resolves"
      },
      {
        "from": "fg_biased_coin_successors",
        "note": "Extends binary Kurtz-random successor to continuum-many incomparable biased-coin / type III_1 successors.",
        "to": "fg_binary_kurtz_successor",
        "type": "strengthens"
      },
      {
        "from": "fg_binary_kurtz_successor",
        "note": "Independently converges with Ch. 1 Bernoulli-shift null-restriction theorem.",
        "to": "fg_ch1_qbi_independence",
        "type": "converges_with"
      },
      {
        "from": "fg_binary_kurtz_successor",
        "note": "Explicit Bernoulli shift successor on Kurtz-random points and full Cantor space.",
        "to": "prob_cm17_successor",
        "type": "resolves"
      },
      {
        "from": "fg_boolean_faithful_complete",
        "note": "Model-theoretic Borel completeness context alongside Problem 4.27.",
        "to": "prob_kechris_4_27",
        "type": "relates_to"
      },
      {
        "from": "fg_borel_cardinal_hf",
        "note": "Answers Coskey-Schneider questions characterizing hyperfiniteness via Borel cardinal characteristics.",
        "to": "bg_cs17",
        "type": "strengthens"
      },
      {
        "from": "fg_borel_cardinal_hf",
        "note": "Connects Borel pseudo-intersection and cov(M) agreement directly to hyperfiniteness.",
        "to": "prob_hyp_vs_amen",
        "type": "relates_to"
      },
      {
        "from": "fg_cartesian_covers",
        "note": "Hellinger tensorization yields exponential covering dichotomy and gamma^x = 1 <=> (S).",
        "to": "fg_elem_measure_hyp_amen",
        "type": "depends_on"
      },
      {
        "from": "fg_ch12_frechet_collapse",
        "note": "Collapses transfinite Frechet amenability hierarchy at level 1.",
        "to": "prob_kechris_9_13",
        "type": "resolves"
      },
      {
        "from": "fg_ch13_finite_index_treeable",
        "note": "Settles Jackson-Kechris-Louveau: finite-index extensions of treeable CBERs are treeable.",
        "to": "prob_kechris_10_7",
        "type": "resolves"
      },
      {
        "from": "fg_ch14_measure_treeable",
        "note": "Uses Chen-Tserunyan-Tucker-Drob for part (ii).",
        "to": "fg_ch13_finite_index_treeable",
        "type": "depends_on"
      },
      {
        "from": "fg_ch14_measure_treeable",
        "note": "Resolves Problem 10.9: (ii) Yes via Ch. 13; (i) No via amalgamated free product counterexample.",
        "to": "prob_kechris_10_9",
        "type": "resolves"
      },
      {
        "from": "fg_ch15_cn_structurable",
        "note": "Downward closed for dim <= n (aperiodic); exact dim n fails unless classes have >= n+1 points.",
        "to": "prob_kechris_10_31",
        "type": "resolves"
      },
      {
        "from": "fg_ch16_finite_index_free",
        "note": "Finite-index extensions of essentially free CBERs are essentially free via wreath products.",
        "to": "prob_kechris_11_4",
        "type": "resolves"
      },
      {
        "from": "fg_ch17_rec_iso_partial",
        "note": "Uses Steifer's theorem to separate equiv_T strictly below recursive isomorphism.",
        "to": "fg_ch18_steifer_nonuniv",
        "type": "depends_on"
      },
      {
        "from": "fg_ch17_rec_iso_partial",
        "note": "Comeager mu-conull embedding of F_2-shift plus buried gem equiv_T <_B cong^2_rec.",
        "to": "prob_kechris_12_7",
        "type": "partial_resolves"
      },
      {
        "from": "fg_ch18_steifer_nonuniv",
        "note": "Resolves Problem 12.22 negatively in ZF+DC: equiv_T is weakly universal but not universal.",
        "to": "prob_kechris_12_22",
        "type": "resolves"
      },
      {
        "from": "fg_ch19_cone_constancy_partial",
        "note": "Uses Steifer's range-cofinality machinery.",
        "to": "fg_ch18_steifer_nonuniv",
        "type": "depends_on"
      },
      {
        "from": "fg_ch19_cone_constancy_partial",
        "note": "Random-real cone stability, Turing incomparability of counterexamples, hyperarithmetic constancy.",
        "to": "prob_kechris_12_25",
        "type": "partial_resolves"
      },
      {
        "from": "fg_ch1_qbi_independence",
        "note": "Proposed independence of Problem 3.34: No under CH / cof(N)=aleph_1; Yes from Woodin cardinals; Pair from Con(ZFC).",
        "to": "prob_kechris_3_34",
        "type": "resolves"
      },
      {
        "from": "fg_ch20_no_meets_joins",
        "note": "Refutes Problem 13.3: two free F_2-actions have neither meet nor join under <=_B.",
        "to": "prob_kechris_13_3",
        "type": "resolves"
      },
      {
        "from": "fg_ch21_22_structurability",
        "note": "Quantifier-free characterization of hyperfiniteness-forcing theories via rigid commutative magmas U.",
        "to": "prob_kechris_14_12",
        "type": "resolves"
      },
      {
        "from": "fg_ch21_22_structurability",
        "note": "Quantifier-free characterization of universally structuring theories; Borel Q x Z orderings.",
        "to": "prob_kechris_14_13",
        "type": "resolves"
      },
      {
        "from": "fg_ch23_compact_realization",
        "note": "Uses Steifer's theorem.",
        "to": "fg_ch18_steifer_nonuniv",
        "type": "depends_on"
      },
      {
        "from": "fg_ch23_compact_realization",
        "note": "Proves Part I of Martin's Conjecture for countable-to-1 maps and structural constraints on compact realizations.",
        "to": "prob_kechris_15_5",
        "type": "partial_resolves"
      },
      {
        "from": "fg_ch24_generic_hf",
        "note": "Extends generic hyperfiniteness to solvable/hyperabelian & tree-product groups; proves comeager-section selector criterion.",
        "to": "prob_kechris_16_2",
        "type": "partial_resolves"
      },
      {
        "from": "fg_ch24_generic_hf",
        "note": "Comeager-section selector characterization parallels finite-test criteria in amenable-tests.",
        "to": "ut_universal_amenable_test",
        "type": "converges_with"
      },
      {
        "from": "fg_ch2_kalton_ec",
        "note": "Refutes Problem 4.16 via quotient of Kalton's quasi-Banach space.",
        "to": "prob_kechris_4_16",
        "type": "resolves"
      },
      {
        "from": "fg_ch3_countable_sections",
        "note": "Resolves Problem 4.18 positively without sigma-smoothness.",
        "to": "prob_kechris_4_18",
        "type": "resolves"
      },
      {
        "from": "fg_ch4_fo_isomorphism",
        "note": "Resolves Problem 4.27 positively; realizes every infinite-class CBER via a complete small FO theory.",
        "to": "prob_kechris_4_27",
        "type": "resolves"
      },
      {
        "from": "fg_ch5_bb_not_hf",
        "note": "Uses Grebik-Lutz lossless expander.",
        "to": "fg_random_lifts_lossless",
        "type": "depends_on"
      },
      {
        "from": "fg_ch5_bb_not_hf",
        "note": "Answers Problem 8.25(i) negatively via lossless expander with hyperfinite null restrictions.",
        "to": "prob_kechris_8_25",
        "type": "partial_resolves"
      },
      {
        "from": "fg_ch6_solvable_lean",
        "note": "Proves everywhere hyperfiniteness for all countable solvable group actions (Lean-formalized).",
        "to": "prob_kechris_8_32",
        "type": "partial_resolves"
      },
      {
        "from": "fg_ch7_e2_counterexample",
        "note": "Refutes Hjorth-Kechris E_2 dichotomy via pro-2 completion of F_2.",
        "to": "prob_kechris_8_42",
        "type": "resolves"
      },
      {
        "from": "fg_compact_real_prop_a",
        "note": "Bridges summable finite lotteries, Borel property A, and compact realizations.",
        "to": "fg_approx_hierarchy_u_s",
        "type": "extends"
      },
      {
        "from": "fg_continuum_borel_successors",
        "note": "Refutes countable basis for non-hyperfinite CBERs (least size is continuum).",
        "to": "prob_kechris_8_48",
        "type": "resolves"
      },
      {
        "from": "fg_cu01_commuting_pair_coboundary",
        "note": "Extends ordered-union eventual-coboundary criterion to commuting pairs E_0(E_S, A).",
        "to": "fg_ad22_fixed_translation_unions",
        "type": "extends"
      },
      {
        "from": "fg_cu01_commuting_pair_coboundary",
        "note": "Reduces Increasing Union Problem to E_0(E, T) and characterizes hyperfiniteness of E_0(E_S, A) by eventual coboundaries mod q_n -> infinity.",
        "to": "prob_cber_union",
        "type": "reframes"
      },
      {
        "from": "fg_cu02_asdim_smooth_kernels",
        "note": "Generalizes smooth-kernel hyperfiniteness from Gamma = Z to any finitely generated group with finite Borel asymptotic dimension.",
        "to": "fg_ad23_smooth_kernel_unions",
        "type": "generalizes"
      },
      {
        "from": "fg_cu03_universal_pair_recovery",
        "note": "Universal commuting pair U and oracle bounded-recovery characterization of hyperfiniteness for E_0(E_S, A).",
        "to": "fg_cu01_commuting_pair_coboundary",
        "type": "reframes"
      },
      {
        "from": "fg_cu04_single_test_cone_fibres",
        "note": "Single recursion-theoretic test d on the universal pair U decides hyperfiniteness for all commuting pairs.",
        "to": "fg_cu03_universal_pair_recovery",
        "type": "depends_on"
      },
      {
        "from": "fg_cu04_single_test_cone_fibres",
        "note": "Removing parameter T from Thm 5.3 would link commuting-pair hyperfiniteness to cone constancy for equiv_T -> E_0.",
        "to": "prob_kechris_12_25",
        "type": "relates_to"
      },
      {
        "from": "fg_cu04_single_test_cone_fibres",
        "note": "Parallel single-test reduction for commuting pairs alongside the universal amenable test.",
        "to": "ut_universal_amenable_test",
        "type": "relates_to"
      },
      {
        "from": "fg_cu05_iterated_union_stages",
        "note": "Transfinite iterated-union hierarchy C_alpha with universal elements and delta^1_2 stopping bound.",
        "to": "prob_cber_union",
        "type": "extends"
      },
      {
        "from": "fg_cu06_single_test_width_stages",
        "note": "Characterizes each finite stage C_r by escapes of phi_E invariant modulo Fin^r.",
        "to": "fg_cu05_iterated_union_stages",
        "type": "relates_to"
      },
      {
        "from": "fg_cu06_single_test_width_stages",
        "note": "Improves C_r subseteq S_{2^r} to linear strong width C_r subseteq S_{r+1} and gives a single subrelation test phi_E.",
        "to": "fg_width_and_unions",
        "type": "strengthens"
      },
      {
        "from": "fg_cu07_quotient_fibres_compressible",
        "note": "Uses the single subrelation test phi_E of Thm 6.3 to build conull/comeager hyperfinite quotient fibres and reduce counterexamples to compressible hhf relations.",
        "to": "fg_cu06_single_test_width_stages",
        "type": "depends_on"
      },
      {
        "from": "fg_cu07_quotient_fibres_compressible",
        "note": "Any counterexample to the Increasing Union Problem yields a compressible counterexample.",
        "to": "prob_cber_union",
        "type": "reframes"
      },
      {
        "from": "fg_cu08_sigma_centered_laver_ideals",
        "note": "Connects ideal-based hyperfiniteness obstructions to Borel cardinal-characteristic characterizations.",
        "to": "fg_borel_cardinal_hf",
        "type": "relates_to"
      },
      {
        "from": "fg_cu08_sigma_centered_laver_ideals",
        "note": "Extends generic hyperfiniteness to all sigma-centered ideals and positive sets of Laver-property ideals.",
        "to": "fg_ch24_generic_hf",
        "type": "generalizes"
      },
      {
        "from": "fg_cu09_second_cohomology_lim1",
        "note": "Nonzero H^2(E, A) for an hhf relation E would refute the Increasing Union Problem.",
        "to": "prob_cber_union",
        "type": "relates_to"
      },
      {
        "from": "fg_diag_nbb_antibasis",
        "note": "Strengthens the von Neumann dichotomy source to fail randomized Borel non-domination and rules out continuous classwise-injective bases for non-Borel-boundedness.",
        "to": "fg_von_neumann_cber",
        "type": "strengthens"
      },
      {
        "from": "fg_diag_nbb_antibasis",
        "note": "Rules out bases of any cardinality for failure of Borel boundedness.",
        "to": "prob_kechris_8_25",
        "type": "relates_to"
      },
      {
        "from": "fg_elem_measure_hyp_amen",
        "note": "Elementary reproof dropping CFW & Bartl-Kupper plus density-one finite approximations.",
        "to": "bg_s26",
        "type": "strengthens"
      },
      {
        "from": "fg_elem_measure_hyp_amen",
        "note": "Partially resolves Problem 9.12 (Frechet amenable <=> amenable).",
        "to": "prob_kechris_9_12",
        "type": "partial_resolves"
      },
      {
        "from": "fg_finite_rank_subshifts_hf",
        "note": "Partially answers Gao's question for minimal subshifts of finite rank.",
        "to": "prob_gao_min_subshift",
        "type": "partial_resolves"
      },
      {
        "from": "fg_finite_rank_subshifts_hf",
        "note": "Hyperfiniteness in subshift dynamics.",
        "to": "prob_kechris_16_2",
        "type": "relates_to"
      },
      {
        "from": "fg_free_group_overlap",
        "note": "Supplies the quantitative overlap inequality ||K_p|| <= sqrt(||lambda(p)||) underlying the countable-to-1 obstruction in von Neumann II.",
        "to": "fg_von_neumann_cber",
        "type": "implies"
      },
      {
        "from": "fg_g0_even_levels",
        "note": "Depends on odd-level closure, Souslin representations, and cofinality results.",
        "to": "fg_g0_odd_levels",
        "type": "depends_on"
      },
      {
        "from": "fg_g0_even_levels",
        "note": "Generalizes the Sigma^1_2 G_0 dichotomy to all even projective levels Sigma^1_{2n+2}.",
        "to": "fg_sigma12_g0_dichotomy",
        "type": "generalizes"
      },
      {
        "from": "fg_g0_inductive_like",
        "note": "Generalizes KST99 to boldface inductive-like pointclasses with scales.",
        "to": "bg_kst99_g0",
        "type": "generalizes"
      },
      {
        "from": "fg_g0_odd_levels",
        "note": "Generalizes KST99 to all odd projective levels Sigma^1_{2n+1} under Det(Delta^1_{2n}).",
        "to": "bg_kst99_g0",
        "type": "generalizes"
      },
      {
        "from": "fg_g0_odd_levels",
        "note": "Elementary integer-game proof of closure and Souslin representations without inner models or higher sharps.",
        "to": "bg_zhu17_higher_sharps",
        "type": "strengthens"
      },
      {
        "from": "fg_hdrt_resolved",
        "note": "Resolves the Homogeneous Dual Ramsey Theorem (Lean formalized in arXiv:2612.30251; independent AI proof in hexagon:2612.03457).",
        "to": "prob_hdrt",
        "type": "resolves"
      },
      {
        "from": "fg_hf01_fiber_closure_equiv",
        "note": "Reduces the hyperfinite-to-one closure problem P subseteq H to Q subseteq H and uniformization of hyperfinite exhaustions.",
        "to": "prob_hyp_vs_amen",
        "type": "reframes"
      },
      {
        "from": "fg_hf02_local_union_failure",
        "note": "Supports HF01 by localizing failure of uniform finite exhaustion inside any counterexample to the Increasing Union Conjecture.",
        "to": "fg_hf01_fiber_closure_equiv",
        "type": "implies"
      },
      {
        "from": "fg_hf03_nonamenability_fiber_reflection",
        "note": "Establishes the negative side (P => A) of a potential hyperfinite-to-one von Neumann dichotomy.",
        "to": "fg_von_neumann_cber",
        "type": "extends"
      },
      {
        "from": "fg_hf04_compact_reflection_reduction",
        "note": "Connects compact reflection for P directly to the compact-defect relaxation framework.",
        "to": "fg_ad02_compact_defect_identity",
        "type": "relates_to"
      },
      {
        "from": "fg_hf05_pi12_hardness_dichotomy",
        "note": "Converts universal validity of Q on amenable treeable / width-2 / union classes into a Sigma^1_2 vs. Pi^1_2-hardness complexity dichotomy.",
        "to": "prob_hyp_vs_amen",
        "type": "reframes"
      },
      {
        "from": "fg_hf06_hardness_amplification",
        "note": "Supplies the Arsenin-Kunugui parametrized hardness amplification mechanism underlying HF05.",
        "to": "fg_hf05_pi12_hardness_dichotomy",
        "type": "implies"
      },
      {
        "from": "fg_hf07_orbit_closure_dichotomy",
        "note": "Complementary topological characterization of Q(E) via dense-orbit G_delta orbit-closure fibers.",
        "to": "fg_hf05_pi12_hardness_dichotomy",
        "type": "relates_to"
      },
      {
        "from": "fg_hf08_baire_space_localization",
        "note": "Strengthens the HF07 dense-orbit obstruction to an invariant Baire-space subspace where every sigma-compact subset is hyperfinite.",
        "to": "fg_hf07_orbit_closure_dichotomy",
        "type": "strengthens"
      },
      {
        "from": "fg_hf09_pervasive_domination",
        "note": "Quantitative strengthening of HF08 exhibiting pervasive continuous domination compatible with generic hyperfiniteness.",
        "to": "fg_hf08_baire_space_localization",
        "type": "strengthens"
      },
      {
        "from": "fg_hf09_pervasive_domination",
        "note": "Conditional structural obstruction linking failure of Q to pervasive domination in amenable relations.",
        "to": "open_bb_amen_hf",
        "type": "relates_to"
      },
      {
        "from": "fg_hf10_two_element_quotient",
        "note": "Abstract ideal-theoretic criterion (C_E = 2) implying immediate E_0-successorhood.",
        "to": "fg_continuum_borel_successors",
        "type": "relates_to"
      },
      {
        "from": "fg_hf11_diffuse_forcing_dichotomy",
        "note": "Conditional forcing obstruction to amenable immediate successors of E_0.",
        "to": "fg_amenable_successor_necessary",
        "type": "relates_to"
      },
      {
        "from": "fg_hf11_diffuse_forcing_dichotomy",
        "note": "Analyzes diffuse homomorphisms and quotient forcing algebras for C_E = 2 successors.",
        "to": "fg_hf10_two_element_quotient",
        "type": "depends_on"
      },
      {
        "from": "fg_hf12_absolute_successor_kernels",
        "note": "Conditional corollary of HF11: forcing-absolute C_E = 2 successors have hyperfinite diffuse kernels.",
        "to": "fg_hf11_diffuse_forcing_dichotomy",
        "type": "depends_on"
      },
      {
        "from": "fg_hf13_lexicographic_orderability",
        "note": "Connects hyperfinite-kernel homomorphisms into hyperfinite targets directly to ordered unions and $\\mathbb{Z}*\\mathbb{Z}$-orderability.",
        "to": "fg_ad22_fixed_translation_unions",
        "type": "relates_to"
      },
      {
        "from": "fg_hf14_continuum_copies_growth",
        "note": "Establishes strict degree growth E <_B E* under continuum disjoint copies for hypothetical amenable/union successors.",
        "to": "open_successors_of_successors",
        "type": "relates_to"
      },
      {
        "from": "fg_hf15_constructibility_fiber_bounds",
        "note": "Supports generic intermediate degrees at new parameters in forcing extensions.",
        "to": "fg_hf11_diffuse_forcing_dichotomy",
        "type": "relates_to"
      },
      {
        "from": "fg_hf15_constructibility_fiber_bounds",
        "note": "Complementary constructibility rigidity theorem triggered by E* not <=_B E.",
        "to": "fg_hf14_continuum_copies_growth",
        "type": "depends_on"
      },
      {
        "from": "fg_hypersmooth_sigma12_complete",
        "note": "Extends the FSV Sigma^1_2-hardness framework to uncountable equivalence classes via Theorem G.",
        "to": "bg_fsv24_hhf_complexity",
        "type": "extends"
      },
      {
        "from": "fg_hypersmooth_sigma12_complete",
        "note": "Applies Theorem G and FSV to Lupini's non-hypersmooth union E_0(E_0, T).",
        "to": "fg_lupini_hypersmooth_unions",
        "type": "depends_on"
      },
      {
        "from": "fg_intermediate_antibasis",
        "note": "Proposed corollary extending Grebik's unconditional anti-basis result to any class between hyperfinite and amenable.",
        "to": "fg_no_borel_basis_uncond",
        "type": "strengthens"
      },
      {
        "from": "fg_inv_measure_hf_vs_vn",
        "note": "Follows directly from single-measure-class type III_1 / biased-coin Borel E_0-successors with no sigma-finite invariant measure.",
        "to": "fg_biased_coin_successors",
        "type": "depends_on"
      },
      {
        "from": "fg_inv_measure_hf_vs_vn",
        "note": "Weaker than the countable-to-1 obstruction in vonneumann-II.pdf, but avoids Thompson's group non-amenability.",
        "to": "fg_von_neumann_cber",
        "type": "relates_to"
      },
      {
        "from": "fg_inv_measure_hf_vs_vn",
        "note": "Elementary refutation of the Borel-reducibility von Neumann basis analog without Thompson's group F.",
        "to": "prob_kechris_8_48",
        "type": "partial_resolves"
      },
      {
        "from": "fg_inv_measure_hf_vs_vn",
        "note": "Refutes invariant-measure hyperfiniteness => measure hyperfiniteness.",
        "to": "prob_miller_imh",
        "type": "resolves"
      },
      {
        "from": "fg_jiang_wu_thompson",
        "note": "Inspires the quantitative countable-to-1 obstruction in von Neumann II.",
        "to": "fg_von_neumann_cber",
        "type": "depends_on"
      },
      {
        "from": "fg_jiang_wu_thompson",
        "note": "Answers Problem 8.50 negatively via L(F) containing no L(F_2).",
        "to": "prob_kechris_8_50",
        "type": "resolves"
      },
      {
        "from": "fg_jiang_wu_thompson",
        "note": "Answers Problem 8.51 negatively via generalized Bernoulli action of Thompson's group F.",
        "to": "prob_kechris_8_51",
        "type": "resolves"
      },
      {
        "from": "fg_lipschitz_obstruction",
        "note": "Obstructs strengthening the smooth/mixing Cantor-action basis to Lipschitz homeomorphisms.",
        "to": "fg_smooth_mixing_bases",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_lossless_borel_null",
        "note": "Provides Borel null-ideal control for Borel minimality.",
        "to": "fg_continuum_borel_successors",
        "type": "depends_on"
      },
      {
        "from": "fg_lossless_borel_null",
        "note": "Upgrades measure-reducibility criterion to Borel reducibility (asdim_B <= 1 on null sets).",
        "to": "fg_lossless_measure_successor",
        "type": "strengthens"
      },
      {
        "from": "fg_lossless_measure_successor",
        "note": "Resolves existence of a measure-reducibility successor of E_0.",
        "to": "prob_cm17_successor",
        "type": "resolves"
      },
      {
        "from": "fg_lupini_hypersmooth_unions",
        "note": "Resolves the uncountable-class hypersmooth analogue of the Increasing Union Problem.",
        "to": "prob_cber_union",
        "type": "relates_to"
      },
      {
        "from": "fg_lupini_hypersmooth_unions",
        "note": "Answers Kechris-Louveau (1997, Problem 1.2) and Kechris Problem 7.39 (hypersmooth part) negatively.",
        "to": "prob_kl97_hypersmooth_union",
        "type": "resolves"
      },
      {
        "from": "fg_no_borel_basis_uncond",
        "note": "Adapts Jacobian separation from biased-coin successors.",
        "to": "fg_biased_coin_successors",
        "type": "depends_on"
      },
      {
        "from": "fg_no_borel_basis_uncond",
        "note": "Removes measure-hyperfinite => hyperfinite caveat via level-dependent biased coins.",
        "to": "fg_no_successor_basis",
        "type": "strengthens"
      },
      {
        "from": "fg_no_borel_basis_uncond",
        "note": "Adapts conditional product measures from Theorem 8.",
        "to": "fg_non_smc_treeable",
        "type": "depends_on"
      },
      {
        "from": "fg_no_successor_basis",
        "note": "Although there are continuum-many successors, they do not form a basis.",
        "to": "fg_continuum_borel_successors",
        "type": "relates_to"
      },
      {
        "from": "fg_no_successor_basis",
        "note": "Negative answer to non-atomic Question 14.3 and positive antichain answer to Remark 18.2.",
        "to": "prob_mil18_se",
        "type": "resolves"
      },
      {
        "from": "fg_non_smc_treeable",
        "note": "Separates SMC from general treeable Borel/measure successors.",
        "to": "fg_solid_ergodicity_smc",
        "type": "separates"
      },
      {
        "from": "fg_nontreeable_smc",
        "note": "Separates treeability from SMC Borel successors.",
        "to": "fg_solid_ergodicity_smc",
        "type": "separates"
      },
      {
        "from": "fg_null_self_reproduction",
        "note": "Removes the E_0-successor hypothesis: every nonhyperfinite measure-hyperfinite CBER reproduces on an invariant null set for any prescribed probability.",
        "to": "fg_binary_kurtz_successor",
        "type": "generalizes"
      },
      {
        "from": "fg_null_self_reproduction",
        "note": "Directly informs the structure of hypothetical nonhyperfinite amenable CBERs.",
        "to": "prob_hyp_vs_amen",
        "type": "relates_to"
      },
      {
        "from": "fg_ordered_lotteries",
        "note": "Characterizes sigma-W via shrinking intervals on ordered lotteries and lifts width across discrete linear quotients.",
        "to": "fg_width_and_unions",
        "type": "extends"
      },
      {
        "from": "fg_ph01_local_coloring",
        "note": "Uses the equivariant tree-operator recursion underlying the Sigma^1_2 G_0 dichotomy.",
        "to": "fg_sigma12_g0_dichotomy",
        "type": "depends_on"
      },
      {
        "from": "fg_ph02_rejected_obstruction",
        "note": "Applies the uniform sequential local coloring dichotomy to rejected-entry rank conflicts.",
        "to": "fg_ph01_local_coloring",
        "type": "depends_on"
      },
      {
        "from": "fg_ph03_joint_reflection",
        "note": "Enables odd-index rank control via uniform separation of joint-reflection conflicts.",
        "to": "fg_ph06_rank_reduction",
        "type": "implies"
      },
      {
        "from": "fg_ph03_joint_reflection",
        "note": "Cross-region conceptual analogy: continuous obstructions localized within individual equivalence classes.",
        "to": "fg_von_neumann_cber",
        "type": "relates_to"
      },
      {
        "from": "fg_ph04_language_reflection",
        "note": "Supports enlarging classification tables to recognize reflection clubs on a tail.",
        "to": "fg_ph03_joint_reflection",
        "type": "strengthens"
      },
      {
        "from": "fg_ph05_reflection_counterexample",
        "note": "Exhibits the PH03 two-map obstruction even under closed cofinal agreement of full ordinal order type.",
        "to": "fg_ph03_joint_reflection",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_ph06_rank_reduction",
        "note": "Narrows higher-projective Ulm-type classification to controlling accepted (even-index) entry ranks.",
        "to": "open_ulm_dichotomies",
        "type": "reframes"
      },
      {
        "from": "fg_ph08_transfinite_borel_limits",
        "note": "Generalizes first-limit Ulm-type dichotomy to arbitrary countable ordinal lengths with Borel-section limits.",
        "to": "fg_ph07_first_limit_ulm",
        "type": "generalizes"
      },
      {
        "from": "fg_ph09_mixed_borel_sections",
        "note": "Partial solution on the unresolved dual-(omega+1)-Pi^1_1 side via point-dependent Borel section choices.",
        "to": "open_ulm_dichotomies",
        "type": "partial_resolves"
      },
      {
        "from": "fg_ph10_highness_counterexample",
        "note": "Obstructs extending PH07 directly by distributing rank highness over countably many finite entry tests.",
        "to": "fg_ph07_first_limit_ulm",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_ph12_localized_separation",
        "note": "Motivates stronger admissible row predicates and joint-reflection separation.",
        "to": "fg_ph03_joint_reflection",
        "type": "relates_to"
      },
      {
        "from": "fg_ph12_localized_separation",
        "note": "Strengthens class separation by localizing inside ordinal-table fibers at stationarily many stages.",
        "to": "fg_ph11_class_separation",
        "type": "strengthens"
      },
      {
        "from": "fg_ph13_exact_rejected_growth",
        "note": "Obstructs unconditional finite-row class separation via exact rejected-index growth m(q)=2k+1.",
        "to": "fg_ph11_class_separation",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_ph14_tail_rank_sufficiency",
        "note": "Strengthens PH06 by removing the separate accepted-entry (even-index) rank hypothesis.",
        "to": "fg_ph06_rank_reduction",
        "type": "strengthens"
      },
      {
        "from": "fg_ph15_sequential_separation",
        "note": "Sequential eventual-separation analogue of uniform local coloring PH01.",
        "to": "fg_ph01_local_coloring",
        "type": "relates_to"
      },
      {
        "from": "fg_ph16_convergent_obstruction",
        "note": "Canonical continuous obstruction alternative to the tail-rank sufficient condition PH14.",
        "to": "fg_ph14_tail_rank_sufficiency",
        "type": "relates_to"
      },
      {
        "from": "fg_ph16_convergent_obstruction",
        "note": "Applies the sequential uniform separation dichotomy PH15 to rejected-entry conflicts.",
        "to": "fg_ph15_sequential_separation",
        "type": "depends_on"
      },
      {
        "from": "fg_ph17_presentation_obstruction",
        "note": "Exhibits PH16 sequential obstructions in easily classifiable relations, showing they can be presentation-dependent.",
        "to": "fg_ph16_convergent_obstruction",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_ph18_compact_covering_counterexample",
        "note": "Realizes the simultaneous continuous configuration of PH02 inside a compact set with exact E_0 positive approximation.",
        "to": "fg_ph02_rejected_obstruction",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_ph18_compact_covering_counterexample",
        "note": "Strengthens presentation-dependent obstructions to a compact set with exact E_0 positive approximation.",
        "to": "fg_ph17_presentation_obstruction",
        "type": "strengthens"
      },
      {
        "from": "fg_ph19_analytic_search_reflection",
        "note": "Reflects existence of witnesses to analytic searches rather than table predicates.",
        "to": "fg_ph04_language_reflection",
        "type": "relates_to"
      },
      {
        "from": "fg_ph20_genuine_rejection_approx",
        "note": "Applies analytic search reflection PH19 to approximate apparent rank conflicts by genuine rejections.",
        "to": "fg_ph19_analytic_search_reflection",
        "type": "depends_on"
      },
      {
        "from": "fg_ph21_finite_diagram_realization",
        "note": "Generalizes PH20 from single conflicts to finite conflict-and-positive diagrams.",
        "to": "fg_ph20_genuine_rejection_approx",
        "type": "generalizes"
      },
      {
        "from": "fg_ph22_countable_diagram_realization",
        "note": "Generalizes PH21 to countable diagrams with common ordinal bounds via delayed tree activation.",
        "to": "fg_ph21_finite_diagram_realization",
        "type": "generalizes"
      },
      {
        "from": "fg_ph23_local_unboundedness",
        "note": "Shows both common ordinal bounds required by PH22 fail locally inside every nonempty source cylinder.",
        "to": "fg_ph22_countable_diagram_realization",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_ph24_determinacy_below_omega2",
        "note": "Clarifies that analytic determinacy already supplies alpha-Pi^1_1 determinacy below omega^2.",
        "to": "open_ulm_dichotomies",
        "type": "relates_to"
      },
      {
        "from": "fg_polish_graphings_hu",
        "note": "Borel graphings of Polish group actions.",
        "to": "prob_kechris_4_16",
        "type": "relates_to"
      },
      {
        "from": "fg_pr01_successor_forcing",
        "note": "Forcing approach to ruling out amenable immediate successors of E_0.",
        "to": "fg_amenable_successor_necessary",
        "type": "relates_to"
      },
      {
        "from": "fg_pr02_successor_quotients",
        "note": "Applies hyperfinite-kernel homomorphism factorizations to hypothetical amenable E_0-successors.",
        "to": "fg_ad12_kernel_factorization",
        "type": "relates_to"
      },
      {
        "from": "fg_pr04_product_treeings_agreement",
        "note": "Connects product treeings and coloring agreement to finite-width and partition-limit criteria.",
        "to": "fg_ad17_limit_partitions",
        "type": "relates_to"
      },
      {
        "from": "fg_pr08_cyclic_density_one",
        "note": "Defeating arbitrary Borel choices connects directly to Borel pseudo-intersection characterizations.",
        "to": "fg_borel_cardinal_hf",
        "type": "relates_to"
      },
      {
        "from": "fg_pr08_cyclic_density_one",
        "note": "Density-one vs. cofinite cyclic subgroup model linked to the universal amenable test.",
        "to": "ut_universal_amenable_test",
        "type": "relates_to"
      },
      {
        "from": "fg_pr09_cyclic_observations",
        "note": "Method barrier for restricted randomized eventual-difference observations (b_k = k+2).",
        "to": "fg_pr08_cyclic_density_one",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_pr10_row_selection_j",
        "note": "Concrete candidate relation J and synchronization barrier connected to deterministic partition limits.",
        "to": "fg_ad18_deterministic_selection_barrier",
        "type": "relates_to"
      },
      {
        "from": "fg_pr11_tail_translations",
        "note": "Sharp eventual-translation thresholds over finite quotient sequences.",
        "to": "fg_pr08_cyclic_density_one",
        "type": "relates_to"
      },
      {
        "from": "fg_pr12_cardinal_algebras",
        "note": "Proposed algebraic degree-structure consequences of the immediate E_0-successor families.",
        "to": "fg_continuum_borel_successors",
        "type": "depends_on"
      },
      {
        "from": "fg_pr12_cardinal_algebras",
        "note": "Proposed algebraic degree-structure consequences of projectively separable successor-free relations.",
        "to": "fg_no_successor_basis",
        "type": "depends_on"
      },
      {
        "from": "fg_pr12_cardinal_algebras",
        "note": "Uses exact unnormalized measure rigidity on successor branches.",
        "to": "fg_su01_exact_measure_rigidity",
        "type": "depends_on"
      },
      {
        "from": "fg_rand_coalescence_char",
        "note": "Equates Elek-Timar Q7.2(2) with amenability + randomized Borel non-domination.",
        "to": "prob_et24_q72_2",
        "type": "reframes"
      },
      {
        "from": "fg_random_lifts_lossless",
        "note": "Concrete inverse-limit action satisfying conditions (I)-(V).",
        "to": "fg_lossless_measure_successor",
        "type": "implies"
      },
      {
        "from": "fg_sd01_splitting_turing_degrees",
        "note": "Extends the Thompson overlap-operator obstruction framework to splitting Turing degrees.",
        "to": "fg_free_group_overlap",
        "type": "extends"
      },
      {
        "from": "fg_sd01_splitting_turing_degrees",
        "note": "Establishes the nonamenable countable-to-1 free-group obstruction component toward a negative answer to Q07.",
        "to": "open_ctbl_nbb_basis",
        "type": "partial_progress_on"
      },
      {
        "from": "fg_sd02_integer_thompson_obstruction",
        "note": "Supports SD01 by extending the countable-to-1 overlap obstruction to Z^(D) rtimes F.",
        "to": "fg_sd01_splitting_turing_degrees",
        "type": "implies"
      },
      {
        "from": "fg_sd03_essential_splitting_region",
        "note": "Localizes any unbounded root-dependent test on SD01 to the invariant essential splitting region X_infty.",
        "to": "fg_sd01_splitting_turing_degrees",
        "type": "relates_to"
      },
      {
        "from": "fg_sd04_nonamenable_essential_region",
        "note": "Shows the localized essential splitting region X_infty retains nonamenability and a full Turing cone above 0'.",
        "to": "fg_sd03_essential_splitting_region",
        "type": "strengthens"
      },
      {
        "from": "fg_sd04_nonamenable_essential_region",
        "note": "Localizes the remaining bounding problem SDQ01 to E|_{X_infty}.",
        "to": "open_sdq01_canonical_root_test",
        "type": "relates_to"
      },
      {
        "from": "fg_sd05_local_domination_global_bound",
        "note": "Obstructs proving SDQ01 merely from domination of prescribed countable lists of local proper-forest tests.",
        "to": "open_sdq01_canonical_root_test",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_sd06_additive_invisible_encoding",
        "note": "Supplies the additive mod-2 Haar increment mechanism underlying SD05.",
        "to": "fg_sd05_local_domination_global_bound",
        "type": "implies"
      },
      {
        "from": "fg_sd07_binary_thompson_comparison",
        "note": "Supplies the bidirectional countable-to-1 comparison between E|_W and the binary Thompson relation F used in SD08.",
        "to": "fg_sd08_canonical_test_finite_baire",
        "type": "implies"
      },
      {
        "from": "fg_sd08_canonical_test_finite_baire",
        "note": "Methodological analogy: limit-stage uniformization barrier parallel to higher-projective transfinite limits (no formal implication).",
        "to": "fg_ph08_transfinite_borel_limits",
        "type": "relates_to"
      },
      {
        "from": "fg_sd08_canonical_test_finite_baire",
        "note": "Related Borel-boundedness characterization connecting the canonical recursion-theoretic test d to finite Baire classes.",
        "to": "fg_turing_not_bb",
        "type": "relates_to"
      },
      {
        "from": "fg_sd09_thompson_jump_encoding",
        "note": "Supplies the self-homomorphism jump-encoding mechanism proving SD08.",
        "to": "fg_sd08_canonical_test_finite_baire",
        "type": "implies"
      },
      {
        "from": "fg_smooth_mixing_bases",
        "note": "Strengthens the von Neumann dichotomy with mixing Cantor-action bases and prescribed marginal distributions.",
        "to": "fg_von_neumann_cber",
        "type": "strengthens"
      },
      {
        "from": "fg_solid_ergodicity_smc",
        "note": "Unifies lossless expansion, Borel splittings, and TV criteria for SMC successors.",
        "to": "fg_lossless_borel_null",
        "type": "generalizes"
      },
      {
        "from": "fg_su01_exact_measure_rigidity",
        "note": "Rigidity strengthening: every Borel isomorphism between positive restrictions within a branch preserves unnormalized measure.",
        "to": "fg_continuum_borel_successors",
        "type": "strengthens"
      },
      {
        "from": "fg_su02_finite_cover_simplifications",
        "note": "Simplifies several steps of the finite-cover successor construction while isolating the twisted-energy barrier.",
        "to": "fg_continuum_borel_successors",
        "type": "relates_to"
      },
      {
        "from": "fg_su03_mixed_spectral_lifts",
        "note": "Supplies the edge-dependent mixed spectral estimate (exponent 4r) required by the successor-basis construction.",
        "to": "fg_no_successor_basis",
        "type": "implies"
      },
      {
        "from": "fg_su04_homology_spectral_propagation",
        "note": "Propagates the mixed spectral gap through successive abelian homology covers for the successor-basis construction.",
        "to": "fg_no_successor_basis",
        "type": "implies"
      },
      {
        "from": "fg_su04_homology_spectral_propagation",
        "note": "Propagates the SU03 mixed spectral estimate across abelian homology covers.",
        "to": "fg_su03_mixed_spectral_lifts",
        "type": "depends_on"
      },
      {
        "from": "fg_su05_dynamical_small_set_expansion",
        "note": "Isolates the underlying descriptive-set-theoretic mechanism behind finite-cover successor constructions.",
        "to": "fg_continuum_borel_successors",
        "type": "relates_to"
      },
      {
        "from": "fg_su05_dynamical_small_set_expansion",
        "note": "Generalizes the null-set hyperfiniteness mechanism beyond discrete inverse-limit towers.",
        "to": "fg_lossless_borel_null",
        "type": "generalizes"
      },
      {
        "from": "fg_torus_sphere_borel",
        "note": "Concrete geometric SMC Borel successors on T^2 and S^2.",
        "to": "fg_solid_ergodicity_smc",
        "type": "depends_on"
      },
      {
        "from": "fg_treeable_nonbounded",
        "note": "Transfers non-Borel-boundedness from equiv_T to continuum incomparable free continuous F_2 actions.",
        "to": "fg_turing_not_bb",
        "type": "depends_on"
      },
      {
        "from": "fg_turing_not_bb",
        "note": "Answers Problem 8.25(ii) negatively in ZFC via random forcing + paired Cohen table.",
        "to": "prob_kechris_8_25",
        "type": "resolves"
      },
      {
        "from": "fg_vf01_nonstandard_isometric_counterexample",
        "note": "Establishes necessity of the standard Borel hypothesis for the isometric-action obstruction.",
        "to": "fg_lipschitz_obstruction",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_von_neumann_cber",
        "note": "Resolves Problem 8.48(ii): positive for classwise injective, negative for countable-to-1 via Thompson's group F.",
        "to": "prob_kechris_8_48",
        "type": "resolves"
      },
      {
        "from": "fg_width_and_unions",
        "note": "Weakens Boykin-Jackson to Borel non-domination across finite-width closure; places increasing unions in W_2.",
        "to": "bg_bj07",
        "type": "strengthens"
      },
      {
        "from": "fg_width_and_unions",
        "note": "Reduces Increasing Union Problem to W_2 => H or Borel non-domination.",
        "to": "prob_cber_union",
        "type": "reframes"
      },
      {
        "from": "fg_width_bilinear_audit",
        "note": "Certifies FA & BW, improves W_M subseteq S_{2^{M-1}}, proves stabilizer-core A <=> S.",
        "to": "fg_width_and_unions",
        "type": "strengthens"
      },
      {
        "from": "open_adq01_quantifier_interchange",
        "note": "Open quantifier-interchange boundary of AD01.",
        "to": "fg_ad01_quantifier_defect",
        "type": "open_boundary_of"
      },
      {
        "from": "open_adq02_compact_intrinsic",
        "note": "Open boundary across the compact-relaxation loss barrier AD09.",
        "to": "fg_ad09_compact_relaxation_loss",
        "type": "open_boundary_of"
      },
      {
        "from": "open_adq03_uniform_shrinking",
        "note": "Open boundary of AD11 on uniformly bounded original edge lengths.",
        "to": "fg_ad11_shrinking_forests",
        "type": "open_boundary_of"
      },
      {
        "from": "open_adq04_closure_amenability",
        "note": "Open boundary of AD13 on characterizing amenability by closure operations.",
        "to": "fg_ad13_hom_closure",
        "type": "open_boundary_of"
      },
      {
        "from": "open_adq05_width_defect",
        "note": "Open boundary linking bounded width W_M to kernel defect invariants.",
        "to": "fg_width_and_unions",
        "type": "open_boundary_of"
      },
      {
        "from": "open_adq06_derandomize_partitions",
        "note": "Open derandomization boundary of AD17–AD18.",
        "to": "fg_ad17_limit_partitions",
        "type": "open_boundary_of"
      },
      {
        "from": "open_adq07_wellfounded_to_finite_height",
        "note": "Open tree-height boundary across the AD18 selection barrier.",
        "to": "fg_ad18_deterministic_selection_barrier",
        "type": "open_boundary_of"
      },
      {
        "from": "open_adq08_det_poly_covers",
        "note": "Open deterministic covering boundary of AD14.",
        "to": "fg_ad14_coordinate_order_threshold",
        "type": "open_boundary_of"
      },
      {
        "from": "open_adq09_cocycle_preserves_width",
        "note": "Open extension boundary of AD19.",
        "to": "fg_ad19_cyclic_coboundary_width",
        "type": "open_boundary_of"
      },
      {
        "from": "open_adq10_hhf_z_star_z",
        "note": "Open ordered-union boundary of AD22.",
        "to": "fg_ad22_fixed_translation_unions",
        "type": "open_boundary_of"
      },
      {
        "from": "open_adq11_cyclic_vs_strong_width",
        "note": "Open quantitative boundary between cyclic coboundary width and strong width.",
        "to": "fg_ad19_cyclic_coboundary_width",
        "type": "open_boundary_of"
      },
      {
        "from": "open_amen_finite_width",
        "note": "Converse of finite width => amenability.",
        "to": "fg_width_and_unions",
        "type": "open_boundary_of"
      },
      {
        "from": "open_bb_amen_hf",
        "note": "Natural open question uniting Borel cardinal characteristics, finite width, and amenability.",
        "to": "fg_borel_cardinal_hf",
        "type": "open_boundary_of"
      },
      {
        "from": "open_ctbl_nbb_basis",
        "note": "Open countable-to-1 counterpart to the continuous classwise-injective anti-basis theorem.",
        "to": "fg_diag_nbb_antibasis",
        "type": "open_boundary_of"
      },
      {
        "from": "open_cuq01_parity_coboundary",
        "note": "Open parity question (Question 2.4) for commuting pairs.",
        "to": "fg_cu01_commuting_pair_coboundary",
        "type": "open_boundary_of"
      },
      {
        "from": "open_cuq02_c1_equals_c2",
        "note": "Open collapse & pushing-up boundary for iterated union stages.",
        "to": "fg_cu05_iterated_union_stages",
        "type": "open_boundary_of"
      },
      {
        "from": "open_cuq03_hhf_h2_vanishing",
        "note": "Open H^2 vanishing boundary for hhf relations.",
        "to": "fg_cu09_second_cohomology_lim1",
        "type": "open_boundary_of"
      },
      {
        "from": "open_explicit_2lift",
        "note": "Random 2-lifts work, explicit deterministic construction open.",
        "to": "fg_random_lifts_lossless",
        "type": "open_boundary_of"
      },
      {
        "from": "open_grigorchuk_gh",
        "note": "Generic hyperfiniteness for general exact/amenable groups (e.g. Grigorchuk group).",
        "to": "fg_ch24_generic_hf",
        "type": "open_boundary_of"
      },
      {
        "from": "open_hfq01_amenable_satisfies_p",
        "note": "Open boundary of HF01/HF03 on whether every amenable CBER satisfies P.",
        "to": "fg_hf01_fiber_closure_equiv",
        "type": "open_boundary_of"
      },
      {
        "from": "open_hfq02_amenable_treeable_q",
        "note": "Open boundary of HF05 on whether every amenable treeable CBER satisfies Q.",
        "to": "fg_hf05_pi12_hardness_dichotomy",
        "type": "open_boundary_of"
      },
      {
        "from": "open_hfq03_compact_reflection_p",
        "note": "Open compact-reflection boundary of HF04.",
        "to": "fg_hf04_compact_reflection_reduction",
        "type": "open_boundary_of"
      },
      {
        "from": "open_hfq04_q_sigma12_characterization",
        "note": "Open descriptive-complexity boundary of HF05.",
        "to": "fg_hf05_pi12_hardness_dichotomy",
        "type": "open_boundary_of"
      },
      {
        "from": "open_hfq05_diffuse_hom_to_e0",
        "note": "Open existence boundary for diffuse homomorphisms from C_E = 2 amenable successors.",
        "to": "fg_hf11_diffuse_forcing_dichotomy",
        "type": "open_boundary_of"
      },
      {
        "from": "open_hfq06_forcing_absolute_successor",
        "note": "Open forcing-absoluteness boundary of HF12.",
        "to": "fg_hf12_absolute_successor_kernels",
        "type": "open_boundary_of"
      },
      {
        "from": "open_hfq07_strengthen_constructibility_bounds",
        "note": "Open rigidity boundary of HF15.",
        "to": "fg_hf15_constructibility_fiber_bounds",
        "type": "open_boundary_of"
      },
      {
        "from": "open_hhf_from_lupini_obstruction",
        "note": "Open countable-to-one boundary of Lupini's future-only selection obstruction.",
        "to": "fg_lupini_hypersmooth_unions",
        "type": "open_boundary_of"
      },
      {
        "from": "open_hhf_from_lupini_obstruction",
        "note": "A positive construction would settle the Increasing Union Problem negatively and make hyperfiniteness Sigma^1_2-complete.",
        "to": "prob_cber_union",
        "type": "implies"
      },
      {
        "from": "open_non_ap_rn_cocycles",
        "note": "Open cocycle-type boundary beyond biased-coin / type III_1 successors.",
        "to": "fg_biased_coin_successors",
        "type": "open_boundary_of"
      },
      {
        "from": "open_nonbounded_successor",
        "note": "Must have uncountably many disjoint invariant restrictions bireducible with itself.",
        "to": "fg_treeable_nonbounded",
        "type": "open_boundary_of"
      },
      {
        "from": "open_q10a_dual_first_limit",
        "note": "Core unresolved dual side of the first-limit Ulm-type dichotomy.",
        "to": "fg_ph07_first_limit_ulm",
        "type": "open_boundary_of"
      },
      {
        "from": "open_q10b_admissible_presentations",
        "note": "Open boundary motivated by compact and sequential presentation obstructions.",
        "to": "fg_ph18_compact_covering_counterexample",
        "type": "open_boundary_of"
      },
      {
        "from": "open_q10c_cofinal_reflection",
        "note": "Open boundary directly across the PH23 local-unboundedness barrier.",
        "to": "fg_ph23_local_unboundedness",
        "type": "open_boundary_of"
      },
      {
        "from": "open_q10d_intrinsic_obstructions",
        "note": "Open boundary separating presentation-dependent from intrinsic obstructions.",
        "to": "fg_ph17_presentation_obstruction",
        "type": "open_boundary_of"
      },
      {
        "from": "open_q10e_higher_difference_levels",
        "note": "Open boundary extending PH08 beyond Borel-section limits.",
        "to": "fg_ph08_transfinite_borel_limits",
        "type": "open_boundary_of"
      },
      {
        "from": "open_qbi_large_cardinals",
        "note": "Can Woodin cardinals be eliminated from positive consistency of Lift/QBI?",
        "to": "fg_ch1_qbi_independence",
        "type": "open_boundary_of"
      },
      {
        "from": "open_relative_vn",
        "note": "Relative formulation motivated by the von Neumann dichotomy and prescribed marginals.",
        "to": "fg_smooth_mixing_bases",
        "type": "open_boundary_of"
      },
      {
        "from": "open_sdq01_canonical_root_test",
        "note": "Open canonical root-test boundary of SD04.",
        "to": "fg_sd04_nonamenable_essential_region",
        "type": "open_boundary_of"
      },
      {
        "from": "open_sdq01_canonical_root_test",
        "note": "A negative answer to SDQ01 would yield a counterexample to Q07 (no countable-to-1 basis for non-Borel-bounded nonamenable CBERs).",
        "to": "open_ctbl_nbb_basis",
        "type": "implies"
      },
      {
        "from": "open_sdq02_binary_thompson_bb",
        "note": "Open Borel-boundedness boundary of SD07.",
        "to": "fg_sd07_binary_thompson_comparison",
        "type": "open_boundary_of"
      },
      {
        "from": "open_sdq03_canonical_test_thompson",
        "note": "Open canonical-test boundary of SD08.",
        "to": "fg_sd08_canonical_test_finite_baire",
        "type": "open_boundary_of"
      },
      {
        "from": "open_sdq04_limit_baire_accessibility",
        "note": "Open limit-Baire-class accessibility boundary of SD08/SD09.",
        "to": "fg_sd08_canonical_test_finite_baire",
        "type": "open_boundary_of"
      },
      {
        "from": "open_sdq05_transfer_nonboundedness_fibers",
        "note": "Open fiber-transfer boundary of SD01/SD03.",
        "to": "fg_sd01_splitting_turing_degrees",
        "type": "open_boundary_of"
      },
      {
        "from": "open_smooth_no_basis",
        "note": "Smooth-to-1 or measure-hyperfinite-to-1 strengthening of Theorem 2(3).",
        "to": "fg_no_successor_basis",
        "type": "open_boundary_of"
      },
      {
        "from": "open_spanning_subtreeings",
        "note": "Open structural question on treeings and amenable/treeable graphings.",
        "to": "fg_ch13_finite_index_treeable",
        "type": "open_boundary_of"
      },
      {
        "from": "open_successors_of_successors",
        "note": "Higher-level degree branching above immediate E_0-successors.",
        "to": "fg_continuum_borel_successors",
        "type": "open_boundary_of"
      },
      {
        "from": "open_u_implies_s",
        "note": "Finite lotteries vs arbitrary random finite relations with summable errors.",
        "to": "fg_approx_hierarchy_u_s",
        "type": "open_boundary_of"
      },
      {
        "from": "open_ulm_dichotomies",
        "note": "Ulm-type classification frontier motivated by the Sigma^1_2 G_0 dichotomy.",
        "to": "fg_sigma12_g0_dichotomy",
        "type": "open_boundary_of"
      },
      {
        "from": "open_w2_implies_h",
        "note": "Would settle Increasing Union Problem immediately.",
        "to": "fg_width_and_unions",
        "type": "open_boundary_of"
      },
      {
        "from": "ut_universal_amenable_test",
        "note": "Connects to finite-list amenability and random coalescence.",
        "to": "fg_rand_coalescence_char",
        "type": "depends_on"
      },
      {
        "from": "ut_universal_amenable_test",
        "note": "Compresses Borel boundedness, hyperfiniteness, and randomized coalescence of all amenable CBERs to one test d.",
        "to": "prob_hyp_vs_amen",
        "type": "reduces_to_universal"
      },
      {
        "from": "ut_universal_amenable_treeable",
        "note": "Compresses hyperfiniteness of all amenable treeable CBERs to one effective G_delta domain U.",
        "to": "prob_hyp_vs_amen",
        "type": "reduces_to_universal"
      },
      {
        "from": "fg_sigma12_g0_dichotomy",
        "note": "Analogue of the classical G_0 dichotomy one projective level up.",
        "to": "bg_kst99_g0",
        "type": "generalizes"
      },
      {
        "from": "fg_ph07_first_limit_ulm",
        "note": "Carries the Ulm-type classification alternative to the first limit of the difference hierarchy.",
        "to": "bg_hjorth_kechris_ulm",
        "type": "extends"
      },
      {
        "from": "fg_ph07_first_limit_ulm",
        "note": "Has the same non-classifiable alternative as the Glimm-Effros dichotomy: a continuous embedding of E_0.",
        "to": "bg_silver_hkl",
        "type": "relates_to"
      },
      {
        "from": "fg_ph07_first_limit_ulm",
        "note": "An Ulm-type dichotomy beyond the first projective level.",
        "to": "open_ulm_dichotomies",
        "type": "partial_progress_on"
      },
      {
        "from": "fg_lupini_hypersmooth_unions",
        "note": "Increasing unions leave the class described by the Kechris-Louveau theorem.",
        "to": "bg_kl97_hypersmooth",
        "type": "relates_to"
      },
      {
        "from": "fg_sigma12_g0_dichotomy",
        "note": "A step in extending dichotomies up the projective hierarchy.",
        "to": "goal_g0_dichotomies",
        "type": "partial_progress_on"
      },
      {
        "from": "fg_g0_odd_levels",
        "note": "A step in extending dichotomies up the projective hierarchy.",
        "to": "goal_g0_dichotomies",
        "type": "partial_progress_on"
      },
      {
        "from": "fg_g0_even_levels",
        "note": "A step in extending dichotomies up the projective hierarchy.",
        "to": "goal_g0_dichotomies",
        "type": "partial_progress_on"
      },
      {
        "from": "fg_ph07_first_limit_ulm",
        "note": "A step in extending dichotomies up the projective hierarchy.",
        "to": "goal_g0_dichotomies",
        "type": "partial_progress_on"
      },
      {
        "from": "open_ulm_dichotomies",
        "note": "One of the next cases to settle.",
        "to": "goal_g0_dichotomies",
        "type": "relates_to"
      },
      {
        "from": "open_q10a_dual_first_limit",
        "note": "One of the next cases to settle.",
        "to": "goal_g0_dichotomies",
        "type": "relates_to"
      },
      {
        "from": "open_q10e_higher_difference_levels",
        "note": "One of the next cases to settle.",
        "to": "goal_g0_dichotomies",
        "type": "relates_to"
      },
      {
        "from": "open_amen_finite_width",
        "note": "With width two implying hyperfinite, one possible route from amenable to hyperfinite.",
        "to": "prob_hyp_vs_amen",
        "type": "relates_to"
      },
      {
        "from": "open_w2_implies_h",
        "note": "A positive answer would settle the Increasing Union Problem.",
        "to": "prob_cber_union",
        "type": "relates_to"
      },
      {
        "from": "open_bb_amen_hf",
        "note": "Asks for the converse under the extra assumption of Borel boundedness.",
        "to": "prob_hyp_vs_amen",
        "type": "relates_to"
      },
      {
        "from": "open_hfq01_amenable_satisfies_p",
        "note": "A necessary condition for every amenable relation to be hyperfinite.",
        "to": "prob_hyp_vs_amen",
        "type": "relates_to"
      },
      {
        "from": "open_adq10_hhf_z_star_z",
        "note": "A special case of the Increasing Union Problem.",
        "to": "prob_cber_union",
        "type": "relates_to"
      },
      {
        "from": "open_adq10_hhf_z_star_z",
        "note": "The same question for relations that are also hyperhyperfinite.",
        "to": "prob_hf_over_hf",
        "type": "relates_to"
      },
      {
        "from": "fg_hf13_lexicographic_orderability",
        "note": "Produces relations of this kind.",
        "to": "prob_hf_over_hf",
        "type": "relates_to"
      },
      {
        "from": "fg_relative_vn",
        "note": "The von Neumann dichotomy is the case in which $F$ is equality.",
        "to": "fg_von_neumann_cber",
        "type": "generalizes"
      },
      {
        "from": "fg_relative_vn",
        "note": "Gives a relative von Neumann dichotomy for countable Borel equivalence relations.",
        "to": "open_relative_vn",
        "type": "resolves"
      },
      {
        "from": "fg_relative_vn",
        "note": "The analogue for amenability. The earlier dichotomy also shows when the relation on partial transversals is smooth.",
        "to": "bg_ccm16_smooth_ideal",
        "type": "relates_to"
      },
      {
        "from": "fg_relative_vn_normal",
        "note": "Relative amenability is already hereditary when $F$ is amenable or normal in $E$.",
        "to": "fg_relative_vn",
        "type": "extends"
      },
      {
        "from": "bar_relative_restrictions",
        "note": "Rules out a version of the dichotomy that only looks at Borel restrictions.",
        "to": "fg_relative_vn",
        "type": "blocks_strategy"
      },
      {
        "from": "fg_relative_property_t",
        "note": "For property (T), restrictions suffice after discarding an invariant null set.",
        "to": "fg_relative_vn",
        "type": "extends"
      },
      {
        "from": "fg_relative_coset_spaces",
        "note": "Characterizes the first alternative for a countable group and a subgroup.",
        "to": "fg_relative_vn",
        "type": "extends"
      },
      {
        "from": "fg_relative_extensive_amenability",
        "note": "Gives a sufficient condition, and examples showing that it is not necessary.",
        "to": "fg_relative_coset_spaces",
        "type": "extends"
      },
      {
        "from": "open_relative_subrelations",
        "note": "Asks whether the extensions in the definition of hereditary relative amenability are needed.",
        "to": "fg_relative_vn",
        "type": "open_boundary_of"
      },
      {
        "from": "open_relative_subgroups",
        "note": "Asks whether subgroups are enough to decide the condition on the coset space.",
        "to": "fg_relative_coset_spaces",
        "type": "open_boundary_of"
      },
      {
        "from": "fg_g0_odd_levels",
        "note": "Closure keeps the recursion that builds the coloring at the same level.",
        "to": "fg_odd_level_closure",
        "type": "depends_on"
      },
      {
        "from": "fg_g0_odd_levels",
        "note": "Supplies the tree from which the coloring or the homomorphism is built.",
        "to": "fg_odd_level_souslin",
        "type": "depends_on"
      },
      {
        "from": "fg_g0_even_levels",
        "note": "Handles the limit ordinals of uncountable cofinality.",
        "to": "fg_odd_level_cofinalities",
        "type": "depends_on"
      },
      {
        "from": "fg_g0_even_levels",
        "note": "The even levels are obtained by applying this to suitably coded trees.",
        "to": "fg_g0_souslin_club",
        "type": "depends_on"
      },
      {
        "from": "fg_g0_souslin_club",
        "note": "Analytic digraphs are the case $\\kappa = \\omega$.",
        "to": "bg_kst99_g0",
        "type": "relates_to"
      },
      {
        "from": "fg_odd_level_closure",
        "note": "Theorems of this kind were first proved for all $n$ with higher sharps. Here the proof uses only games.",
        "to": "bg_zhu17_higher_sharps",
        "type": "relates_to"
      },
      {
        "from": "fg_odd_level_souslin",
        "note": "The trees are built on the well-ordered set from the closure theorem.",
        "to": "fg_odd_level_closure",
        "type": "depends_on"
      }
    ]
  }
};
