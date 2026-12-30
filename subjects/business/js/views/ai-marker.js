/* EcBiz local AI / instant marking engine — plain ES5 JavaScript, no framework or build step.
 *
 * Ports the deterministic Cambridge IGCSE Business (0264) marking rules from
 * src/lib/engine/evaluator.ts (keyword/exemplar match, AO2 application cap,
 * AO4 evaluation cap + final-paragraph scope, AO3 consequence chains,
 * duplicate/anti-repetition suppression, 2-mark pure-knowledge forcing,
 * Paper 2 level-gated marking and 8-mark band labels) and exposes them as
 * window.EC.autoMark(answer, questionInfo).
 *
 * The optional local model path loads a quantized Qwen 3 0.6B GGUF through
 * llama.cpp/WASM (wllama) from the jsDelivr ESM CDN — no build step, no WebGPU
 * shader compile, no worker bundle. It ALWAYS degrades to the deterministic
 * marker if the CDN/model cannot load or generate.
 */
(function () {
  "use strict";

  if (!window.EC) return;
  var EC = window.EC;
  function esc(v) { return EC.esc(v); }

  /* ================================================================ */
  /* ES5 helpers                                                       */
  /* ================================================================ */

  function hasOwn(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function indexOf(arr, v) { for (var i = 0; i < arr.length; i++) { if (arr[i] === v) return i; } return -1; }
  function uniq(arr) { var out = []; for (var i = 0; i < arr.length; i++) { if (indexOf(out, arr[i]) === -1) out.push(arr[i]); } return out; }
  function clampI(v, min, max) { var n = Number(v); if (!isFinite(n)) return min; return Math.max(min, Math.min(max, Math.round(n))); }
  function wc(s) { return (s && String(s).trim()) ? String(s).trim().split(/\s+/).length : 0; }
  function includes(t, n) { return String(t == null ? "" : t).indexOf(n) !== -1; }
  function escapeRegExp(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function normalizeText(t) { return String(t || "").toLowerCase().replace(/[,/#!$%\^&\*;:{}=\-_`~()]/g, " ").replace(/\s+/g, " "); }
  function hasTerm(lower, term) { return new RegExp("\\b" + escapeRegExp(term).replace(/\s+/g, "\\s+") + "\\b", "i").test(lower); }
  function find(arr, fn) { for (var i = 0; i < arr.length; i++) { if (fn(arr[i], i)) return arr[i]; } return null; }
  function asArray(v) { return Array.isArray(v) ? v : (v ? [v] : []); }
  function lowerArr(arr) { var o = {}; for (var i = 0; i < arr.length; i++) { o[String(arr[i]).toLowerCase()] = true; } return o; }

  /* ================================================================ */
  /* Rule vocabulary (ported from evaluator.ts)                        */
  /* ================================================================ */

  var GENERIC_FILLER = lowerArr([
    "the", "and", "for", "with", "from", "that", "this", "these", "those", "have", "been", "which",
    "will", "would", "could", "should", "they", "their", "them", "there", "here", "into", "over",
    "under", "more", "less", "most", "some", "many", "such", "also", "very", "business", "businesses",
    "company", "companies", "firm", "firms", "profit", "profits", "cost", "costs", "price", "prices",
    "money", "sales", "revenue", "customer", "customers", "worker", "workers", "staff", "employee",
    "employees", "people", "market", "markets", "product", "products", "service", "services", "good",
    "goods", "increase", "increases", "increased", "increasing", "decrease", "decreases", "decreased",
    "higher", "lower", "better", "worse", "greater", "smaller", "large", "small", "high", "low",
    "benefit", "benefits", "advantage", "advantages", "disadvantage", "disadvantages", "reason",
    "reasons", "factor", "factors", "impact", "effect", "result", "cause", "because", "therefore",
    "however", "overall", "although", "whereas", "while", "when", "using", "used", "make", "making",
    "made", "need", "needs", "help", "helps", "able", "allow", "allows", "lead", "leads", "mean",
    "means", "may", "might", "can", "one", "two", "three", "four", "first", "second"
  ]);

  var VAGUE_EXTRA = lowerArr([
    "save", "saves", "saving", "saved", "happy", "happier", "good", "bad", "nice", "easy", "easier",
    "fast", "faster", "cheap", "cheaper", "quick", "quicker", "thing", "things", "stuff", "lot",
    "lots", "really", "always", "never", "everyone", "everything", "something", "anything", "helpful",
    "useful", "important", "successful", "success", "works", "working", "run", "runs", "grows", "growing"
  ]);

  var JACCARD_STOP = lowerArr([
    "a", "an", "the", "is", "are", "was", "were", "be", "been", "being", "to", "of", "in", "for",
    "on", "with", "and", "or", "that", "this", "it", "its", "as", "by", "from", "can", "will",
    "would", "could", "should", "also", "which", "so", "they", "them", "their", "have", "has",
    "had", "into", "more", "than"
  ]);

  var LIGHT_ACTION = lowerArr([
    "make", "makes", "making", "made", "get", "gets", "getting", "got", "give", "gives", "taking",
    "take", "takes", "have", "has", "do", "does", "be", "is", "are", "was", "were", "can", "could",
    "will", "would", "may", "might", "should", "must", "more", "less", "very", "really", "also",
    "then", "than", "this", "these", "those", "which", "increase", "increases", "reduce", "reduces",
    "lower", "lowers", "raise", "raises", "improve", "improves", "boost", "boosts", "create",
    "creates", "generate", "generates", "lead", "leads", "result", "results", "cause", "causes",
    "allow", "allows", "enable", "enables", "ensure", "ensures", "help", "helps", "provide",
    "provides", "offer", "offers", "keep", "keeps", "retain", "retains", "earn", "earns", "receive",
    "pay", "pays", "sell", "produce", "produces", "employ", "employs", "they", "their", "them",
    "there", "with", "from", "into", "over", "under", "when", "where", "what", "while", "because",
    "therefore", "since", "thus", "hence"
  ]);

  /* AO1 KNOWLEDGE_TERMS — the full ~140-term Cambridge 0264 highlight bank from
   * AOHighlightViewer.tsx:110-255. SYLLABUS_TERMS below stays as the original
   * narrow "mechanism" bank, but is widened with these so AO1 knowledge
   * detection, the concept-set ledger and the calculation backfill all see the
   * same vocabulary the original React engine used. */
  var KNOWLEDGE_TERMS = [
    "fixed costs", "variable costs", "fixed cost", "variable cost", "revenue", "profit",
    "break-even", "margin of safety", "market segmentation", "niche market", "mass market",
    "economies of scale", "diseconomies of scale", "product life cycle",
    "demand", "supply", "equilibrium", "sole trader", "unlimited liability", "limited liability",
    "partnership", "private limited company", "public limited company", "plc", "ltd",
    "joint venture", "franchise", "franchisee", "franchisor", "quality control", "quality assurance",
    "total quality management", "tqm", "just-in-time", "jit", "batch production", "flow production",
    "job production", "lean production", "kaizen", "buffer stock", "boston matrix", "cash cow",
    "cash dog", "star", "problem child", "opportunity cost", "factors of production", "land",
    "labour", "labor", "capital", "enterprise", "rent", "wages", "interest", "salary",
    "commission", "piece rate", "bonus", "fringe benefits", "profit sharing", "motivation",
    "maslow", "taylor", "herzberg", "hierarchy of needs", "hygiene factors", "job rotation",
    "job enrichment", "span of control", "chain of command", "delegation", "centralised",
    "decentralised", "autocratic", "democratic", "paternalistic", "laissez-faire", "trade union",
    "industrial action", "strike", "overtime", "recruitment", "redundancy", "dismissal",
    "contract of employment", "market research", "primary research", "secondary research",
    "sampling", "random sample", "quota sample", "market share", "marketing mix", "product",
    "price", "promotion", "place", "penetration pricing", "price skimming", "cost-plus pricing",
    "competitive pricing", "promotional mix", "branding", "brand image", "e-commerce",
    "distribution channel", "wholesaler", "retailer", "cash flow", "cash flow forecast",
    "working capital", "liquidity", "overdraft", "bank loan", "retained profit", "share capital",
    "income statement", "gross profit", "net profit", "balance sheet", "current ratio",
    "acid test ratio", "return on capital employed", "roce", "inflation", "unemployment",
    "economic growth", "gross domestic product", "gdp", "exchange rate", "appreciation",
    "depreciation", "tariff", "quota", "added value", "specialisation", "division of labour",
    "primary sector", "secondary sector", "tertiary sector"
  ];

  /* Analysis / evaluation connective banks from AOHighlightViewer.tsx:19-108. */
  var ANALYSIS_CONNECTIVES = [
    "this leads to", "as a result", "consequently", "therefore", "this means that", "meaning that",
    "which enables", "enabling the business to", "enabling them to", "enables the business to",
    "resulting in", "because of this", "leading to", "this results in", "which causes", "in turn",
    "which leads to", "this allows the business to", "this reduces", "this increases", "which helps",
    "subsequently", "due to this", "thereby", "because", "due to", "in order to", "allowing",
    "which impacts", "which lowers", "impact on profit", "affects cash flow", "loss of customers",
    "lower costs", "higher revenue", "higher profit", "reduces financial risk", "delays operations",
    "lowers unit costs", "increased productivity", "improves cash flow", "competitive advantage",
    "loss of reputation"
  ];
  var EVALUATION_CONNECTIVES = [
    "on balance", "in conclusion", "to conclude", "overall", "however", "weighing up", "weighing",
    "depends on", "depends upon", "it depends on", "the deciding factor", "deciding factor",
    "greater than", "outweigh", "outweighs", "short run", "long run", "in the short term",
    "in the long term", "in the short run", "in the long run", "ultimately", "despite this",
    "nevertheless", "on the other hand", "in contrast", "although", "vital that", "crucial factor",
    "vital factor", "most important factor", "most critical factor", "best option", "recommend",
    "justified because", "advantages are greater", "disadvantages are greater", "preferable",
    "superior", "decisive"
  ];

  var SYLLABUS_TERMS = uniq([
    "profit", "revenue", "turnover", "liquidity", "cash flow", "overdraft", "working capital",
    "economies of scale", "branding", "brand", "quality", "productivity", "efficiency",
    "division of labour", "division of labor", "specialisation", "specialization", "motivation",
    "training", "recruitment", "stakeholder", "added value", "fixed cost", "variable cost",
    "break-even", "margin", "contribution", "partnership", "sole trader", "limited liability",
    "shareholder", "dividend", "equity", "retained profit", "exchange rate", "inflation",
    "interest rate", "tax", "tariff", "recession", "sustainability", "export", "import",
    "factors of production", "land", "labour", "labor", "capital", "enterprise", "primary sector",
    "secondary sector", "tertiary sector", "industrialization", "joint venture", "franchise",
    "market research", "segmentation", "promotion", "distribution", "e-commerce",
    "delegation", "batch production", "flow production", "job production", "automation", "kaizen",
    "current ratio", "gross profit", "net profit", "inventory", "qualitative", "quantitative",
    "competitiveness", "unit cost", "customer loyalty", "market share", "target market", "continuity",
    "survival", "legal personality", "ownership", "risk sharing", "expertise", "opportunity cost",
    "supply chain", "marketing mix", "product life cycle", "brand image", "job satisfaction",
    "leadership", "industrial action", "lean production", "quality control", "capacity utilisation",
    "outsourcing", "globalisation", "corporate social responsibility", "business plan", "loan",
    "trade credit", "leasing", "crowdfunding", "private limited company", "public limited company",
    "merger", "takeover", "vertical integration", "horizontal integration", "customer base",
    "repeat purchase", "demand", "supply", "output", "capacity", "reputation", "goodwill",
    "competitive advantage", "margin of safety", "average cost", "fixed costs", "variable costs",
    "unit costs", "secondary research", "primary research", "cashflow", "profit margin"
  ].concat(KNOWLEDGE_TERMS));

  /* Full ~186-word concrete case-noun bank from evaluator.ts:117-142. */
  var CONCRETE_CASE_NOUNS = lowerArr([
    "kiln", "kilns", "clay", "pottery", "ceramic", "ceramics", "tableware", "vases", "vase",
    "showroom", "workshop", "studio", "artisan", "artisans", "craft", "crafts", "guilds",
    "truck", "trucks", "driver", "drivers", "refrigerated", "cold-storage", "produce", "fleet",
    "farming", "farm", "farms", "agricultural", "agriculture", "cornstarch", "packaging",
    "plastic", "plastics", "molding", "machinery", "machine", "machines", "chemical",
    "laboratory", "technician", "technicians", "cleaning", "janitorial", "sanitization",
    "offices", "office", "cotton", "fabric", "fabrics", "garment", "garments", "weaving",
    "looms", "loom", "textiles", "textile", "vans", "van", "electric", "delivery", "assembly",
    "vehicle", "vehicles", "electronic", "electronics", "computer", "computers", "hardware",
    "refurbish", "refurbished", "circuit", "scanner", "diagnostic", "literacy", "youth",
    "ocean", "fish", "fishing", "trawler", "trawlers", "seafood", "freeze", "frozen", "shops",
    "shop", "carpenter", "woodworker", "woodworkers", "wooden", "furniture", "cabinetry",
    "wood-router", "router", "timber", "lumber", "logger", "loggers", "sawmill", "mill",
    "pallet", "pallets", "espresso", "coffee", "roastery", "beans", "cafe", "cafes",
    "bakery", "bread", "loaf", "loaves", "pastry", "pastries", "cake", "cakes", "sandwich", "sandwiches",
    "shopper", "shoppers", "patron", "patrons", "gelato", "dairy", "milk", "cheese", "solar",
    "panel", "panels", "battery", "batteries", "charger", "bioreactor", "bioreactors",
    "bio-engineer", "bio-engineers", "engineer", "engineers", "robot", "robots", "warehouse",
    "warehouses", "factory", "factories", "plant", "plants", "store", "stores", "restaurant",
    "restaurants", "hotel", "hotels", "rooms", "guests", "airline", "airlines", "ferry",
    "mine", "mines", "quarry", "tractor", "greenhouse", "leather", "shoes", "clothing",
    "bicycles", "motorcycles", "boats", "drones", "cameras", "phones", "tablets", "pharmacy",
    "clinic", "gym", "salon", "printing", "books", "paper", "glass", "steel", "aluminum",
    "tea", "cocoa", "chocolate", "juice", "bottles", "cans", "waste", "recycling", "recycle",
    "hand-painted", "handcrafted", "biodegradable", "eco-friendly", "automated"
  ]);

  var EVAL_JUDGMENT = [
    "overall", "in conclusion", "to conclude", "to sum up", "in summary", "on balance", "recommend",
    "recommendation", "the deciding factor", "deciding factor", "outweigh", "outweighs", "greater than",
    "advantages are greater", "disadvantages are greater", "benefits outweigh", "costs outweigh",
    "better option", "best option", "more suitable", "preferable", "ultimately", "worthwhile",
    "worth it", "i conclude", "i believe", "i think", "should choose", "should use", "is superior",
    "crucial factor", "vital factor", "most significant", "more important than", "justified",
    "judgement", "judgment"
  ];

  var EVAL_QUALIFIER = [
    "however", "on the other hand", "depends on", "depends upon", "in the short term", "in the long term",
    "in the short run", "in the long run", "although", "whereas", "despite", "nevertheless",
    "nonetheless", "trade-off", "tradeoff", "opportunity cost", "conversely", "alternatively", "even though"
  ];

  var STRONG_CAUSAL_CHAINS = [
    "this leads to", "which leads to", "as a result", "consequently", "because of this", "therefore",
    "which means that", "which means", "meaning that", "enabling the business to", "enabling them to",
    "this causes", "which causes", "results in", "resulting in", "in turn", "which reduces",
    "which increases", "which lowers", "which raises", "which improves", "which attracts", "which avoids",
    "which prevents", "which protects", "which maintains", "which preserves", "which ensures",
    "which allows", "which enables", "leading to", "so that", "thereby", "due to this",
    "allowing the business", "which impacts", "impact on profit", "affects cash flow",
    "improves cash flow", "reduces financial risk", "lowers unit costs", "higher profit margin",
    "competitive advantage", "loss of customers", "loss of reputation", "delays operations"
  ];

  var BASIC_REASONS = ["because", "due to", "since", "in order to", "so it can", "so they can", "so", "meaning", "which would", "this would", "allowing", "giving"];

  var CONSEQUENCE_TERMS = uniq([
    "cash flow", "cashflow", "cash inflow", "cash reserve", "working capital", "liquidity",
    "customers", "customer", "buyers", "buyer", "clients", "client", "households", "audience",
    "shoppers", "shopper", "patrons", "patron", "freshness", "fresh", "fresher",
    "premium", "premium price", "willing to pay", "pay more", "repeat visits", "repeat trade", "repeat custom",
    "response", "response rates", "results", "visibility", "awareness", "reach", "footfall",
    "overdraft", "insolvency", "bankruptcy", "cost", "costs", "unit cost", "average cost",
    "fixed cost", "variable cost", "overheads", "expenses", "interest payments", "wastage", "risk",
    "failure", "lost customers", "lost sales", "efficiency", "productivity", "output", "capacity",
    "delay", "delays", "bottleneck", "absenteeism", "profit", "profits", "profitability",
    "profit margin", "revenue", "sales", "turnover", "margin", "orders", "decision", "strategy",
    "defects", "rework", "quality", "customer service", "satisfaction", "loyalty", "reputation",
    "morale", "demand", "training", "skills", "stock", "inventory", "interest", "debt",
    /* Business results students commonly name in their own words. */
    "gearing", "solvency", "dilution", "ownership", "control", "dividends", "repayments", "borrowing",
    "financial risk", "cash outflow", "cash outflows", "cash reserves", "contribution", "break-even",
    "market share", "competitiveness", "labour turnover", "staff turnover", "absence", "absenteeism",
    "complaints", "waste", "errors", "motivation", "productivity", "unit costs", "wages", "workload",
    "customer loyalty", "brand image", "expenses", "spending", "income", "earnings", "investment",
    "decisions", "advice", "accuracy", "accurate", "reliable", "reliability", "mistakes", "contracts",
    "customer base", "payment", "payments", "jobs", "recovery", "decline", "idle", "downtime", "missed", "lateness",
    "afford", "funds", "funding", "finance", "equipment", "assets", "suppliers", "creditors", "bills", "on time",
    "discounts", "bulk discounts", "shortages", "stockouts", "queues", "waiting", "service", "sales volume",
    "customer service", "skills", "experience", "confidence", "commitment", "loyal", "retention", "recruitment",
    "survival", "growth", "expansion", "risk of", "losses", "fines", "penalties", "image", "trust",
    "agreements", "supply agreements", "order commitments", "brand reputation"
  ]);

  var STRICT_CAUSAL_RE = [
    /\b(?:because|since|as|due\s+to|owing\s+to)\b/i,
    /* A fronted cause clause ("With net profit down to £8,000 and a rival
     * nearby, the extra fixed cost is risky") states the reason before the
     * effect without a connective. */
    /^\s*(?:with|given|without|after|before)\b[^.!?]{12,},/i,
    /\b(?:therefore|thus|hence|consequently|as\s+a\s+result|which\s+leads?\s+to|leading\s+to|this\s+leads?\s+to|results?\s+in|resulting\s+in|which\s+means(?:\s+that)?|this\s+means(?:\s+that)?|meaning\s+that|thereby|so\s+that|in\s+turn)\b/i,
    /\b(?:leads?\s+to|causes?|causing|reduces?|reducing|increases?|increasing|lowers?|lowering|raises?|raising|improves?|improving|boosts?|boosting|prevents?|preventing|avoids?|avoiding|protects?|protecting|preserves?|preserving|worsens?|damages?|damaging|harms?|delays?|delaying|slow(?:s|ing|ed)?|erodes?|eroding|attracts?|retains?|hurts?|cuts?|stimulates?|saves?|saving|reach(?:es|ing)?|target(?:s|ing)?|treat(?:s|ing)?|appeal(?:s|ing)?|rose|fell|matters?)\b/i,
    /* Ordinary student wording: "so", "meaning", "allowing", "spreading the
     * cost", "adding interest", "freeing cash", "diluting control" ... */
    /\b(?:so(?!\s+(?:far|many|much|long|called|on)\b)|meaning|means|ensur(?:e|es|ing)|allow(?:s|ing)?|enabl(?:e|es|ing)|lets?|giv(?:es|ing)|spread(?:s|ing)?|dilut(?:e|es|ing)|limit(?:s|ing)|strain(?:s|ing)?|squeez(?:e|es|ing)|absorb(?:s|ing)?|free(?:s|ing)|add(?:s|ing)|lift(?:s|ing)?|fall(?:s|ing)?|ris(?:e|es|ing)|grow(?:s|ing)?|shrink(?:s|ing)?|los(?:e|es|ing)|gain(?:s|ing)?|keep(?:s|ing)|forc(?:e|es|ing)|push(?:es|ing)?|turn(?:s|ing)|double[sd]?|doubling|halv(?:e|es|ing)|burden(?:s|ing)?|drain(?:s|ing)?|tie[sd]?\s+up|incur(?:s|red|ring)?|requir(?:e|es|ing)|never\s+has\s+to|no\s+need\s+to|help(?:s|ing)?|assist(?:s|ing)?|support(?:s|ing)?|win(?:s|ning)?|expand(?:s|ing)?|captur(?:e|es|ing)|command(?:s|ing)?|generat(?:e|es|ing)|bring(?:s|ing)?|brought|recover(?:s|ing)?|pay(?:s|ing)?\s+back|elevat(?:e|es|ing)|contribut(?:e|es|ing)\s+to|suppress(?:es|ing)?|de-?motivat\w*|motivat(?:e|es|ing)|discourag\w*|encourag\w*|weaken\w*|strengthen\w*|undermin\w*|threaten\w*|jeopardi[sz]\w*|exceed(?:s|ing)?|wast(?:e|es|ing)|enhanc(?:e|es|ing)|yield(?:s|ing)?)\b/i
  ];

  var MITIGATION_RE = /\b(?:provided(?: that)?|as long as|assuming|unless|until|if|while|relies on|rely on|relying on|on the condition|depends on|depends upon|depending on|as long as|on condition that|only if|in the short term|in the short run|to overcome|to minimi[sz]e|to mitigate|can mitigate|helps? mitigate|mitigat(?:e|ing)|to offset|can offset|(?:can|could|may|might|should|would|will|to)\s+be\s+(?:offset|mitigated|countered|managed|absorbed|reduced|limited)|be\s+(?:offset|mitigated|countered)\s+by|to counter|to reduce (?:the|this) (?:risk|drawback|cost|delay|bottleneck|impact|disruption)|to limit (?:the|this) (?:risk|drawback|cost|delay|bottleneck|impact|disruption)|to manage (?:the|this) (?:risk|drawback|cost|delay|bottleneck|workload)|by scheduling|by staggering|by allocating|by delegating|by outsourcing|by hiring|by phasing|by training|by retaining|negotiating|phased approach|off-peak|outside (?:core|peak) hours)\b/i;

  /* ================================================================ */
  /* Text structure helpers                                            */
  /* ================================================================ */

  function splitEssayParagraphs(answer) {
    var text = String(answer || "");
    var blocks = text.split(/\n\s*\n+/).map(function (p) { return p.trim(); }).filter(Boolean);
    var raw = blocks.length >= 2 ? blocks : text.split(/\n+/).map(function (p) { return p.trim(); }).filter(Boolean);
    var merged = [];
    for (var i = 0; i < raw.length; i++) {
      var block = raw[i];
      var words = wc(block);
      var isHeading = words <= 5 && i + 1 < raw.length &&
        (/^(?:recommendation|conclusion|summary|option\s*\d+|method\s*\d+|choice|final\s+decision)\b/i.test(block) || /:$/.test(block));
      if (isHeading) { merged.push(block + "\n" + raw[i + 1]); i++; }
      else merged.push(block);
    }
    return merged;
  }

  var CONCLUSION_HEAD = /^(?:recommendation|conclusion|justification|evaluation|judgement|judgment|in conclusion|all in all|to conclude|to sum up|in summary|overall|on balance|ultimately|summary|final decision|choice)\b/i;
  /* A final paragraph that makes the judgement ("I recommend ...", "... is the better choice"). */
  var CONCLUSION_DECISION_RE = /\b(?:i (?:would )?recommend|recommend(?:ed|ation)?|should choose|should (?:use|go with|pick|select|take)|best option|better option|better choice|(?:is|are) (?:the )?better|(?:is|are) greater|advantages (?:are greater|outweigh)|disadvantages (?:are greater|outweigh)|benefits (?:are greater|outweigh)|costs (?:are greater|outweigh)|benefits outweigh|outweighs?|preferable|therefore|overall|on balance|in conclusion|to conclude|in my opinion|i think|i believe)\b/i;
  var POINT_PREFIX = /^(?:(?:\(\d{1,2}\)|\d{1,2}[.)])\s+|(?:point|reason|benefit|advantage|disadvantage|drawback|limitation|factor|method|way|option|problem|issue|effect|impact|risk|source|strategy|stakeholder|objective|step|feature|challenge)\s*\d{0,2}\s*[:.-]?\s+)/i;

  function splitResponsePoints(answer) {
    var paras = splitEssayParagraphs(answer);
    var out = [];
    for (var p = 0; p < paras.length; p++) {
      var lines = paras[p].split(/\n+/);
      var current = "";
      for (var l = 0; l < lines.length; l++) {
        var line = lines[l].trim();
        if (!line) continue;
        var isPoint = POINT_PREFIX.test(line) || /^\(\d{1,2}\)\s/.test(line) || /^\d{1,2}[.)]\s/.test(line);
        if (isPoint) { if (current) out.push(current); current = line.replace(POINT_PREFIX, "").trim(); }
        else if (CONCLUSION_HEAD.test(line) || !current) { if (current) out.push(current); current = line; }
        else current += " " + line;
      }
      if (current) out.push(current);
    }
    return out.filter(function (s) { return s.length > 0; });
  }

  function splitSentences(text) {
    return String(text || "").split(/[.!?;]\s+|\n+/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length >= 4; });
  }

  /* ================================================================ */
  /* Verbatim evidence                                                 */
  /* ================================================================ */
  /* A mark is only worth what can be copied out of the answer. These helpers
   * return the student's own characters: a quote is always a slice of the
   * answer, never a case-stem spelling, never a tidy-up, never a guess. */

  /* Whitespace-collapsed copy of `text`, plus the index of each collapsed
   * character in the original, so a match can be mapped back to a real slice. */
  function collapseIndex(text) {
    var s = String(text == null ? "" : text);
    var norm = "", map = [], inSpace = false;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (/\s/.test(ch)) {
        if (!inSpace && norm.length) { norm += " "; map.push(i); inSpace = true; }
      } else {
        norm += ch; map.push(i); inSpace = false;
      }
    }
    return { text: s, norm: norm, map: map };
  }

  /* The exact characters of `answer` that match `candidate`, or "" when the
   * student did not write them. Whitespace may differ; every other character
   * must match, including spelling mistakes and missing currency symbols. */
  function exactSpan(answer, candidate) {
    var a = collapseIndex(answer), c = collapseIndex(candidate);
    if (!c.norm) return "";
    var at = a.norm.indexOf(c.norm);
    if (at === -1) return "";
    var start = a.map[at];
    var end = a.map[at + c.norm.length - 1] + 1;
    return a.text.slice(start, end);
  }

  /* The student's own sentence that satisfies `test`, or "". */
  function sentenceMatching(text, test) {
    var sents = splitSentences(String(text || ""));
    for (var i = 0; i < sents.length; i++) { if (test(sents[i])) return sents[i]; }
    return "";
  }

  /* A figure's identity, ignoring the currency symbol, thousands commas and
   * equivalent spellings: "£9,000", "9,000", "9000" and "£9k" are one fact,
   * as are "14.0%", "14%" and "14 per cent", and "£13.40"/"£13.4". */
  function factSignature(value) {
    var s = String(value == null ? "" : value).toLowerCase();
    function numStr(x) { var n = parseFloat(String(x).replace(/,/g, "")); return isFinite(n) ? String(n) : String(x).replace(/,/g, ""); }
    var m = s.match(/(\d[\d,]*(?:\.\d+)?)\s*(?:%|per\s*cent|percent)/);
    if (m) return "p:" + numStr(m[1]);
    m = s.match(/(?:[$£€]\s*)?(\d[\d,]*(?:\.\d+)?)\s*(million|billion|bn|m|k)\b/);
    if (m) {
      var mult = /^(?:million|m)$/.test(m[2]) ? 1e6 : /^(?:billion|bn)$/.test(m[2]) ? 1e9 : 1e3;
      return "n:" + numStr(parseFloat(m[1].replace(/,/g, "")) * mult);
    }
    m = s.match(/(\d[\d,]*(?:\.\d+)?)/);
    if (m) return "n:" + numStr(m[1]);
    return "";
  }

  /* Strip the regex's own leading/trailing context from a match (" 9000" -> "9000"). */
  function trimFact(matched) {
    return String(matched == null ? "" : matched)
      .replace(/^[^0-9A-Za-z£$€%]+/, "")
      .replace(/[^0-9A-Za-z£$€%]+$/, "");
  }

  /* A single common noun is not a fact about this business: "the salons" is
   * not evidence that the student applied the Wexcombe case. A fact has a
   * figure, or is a phrase, or is a name. */
  function isSpecificCaseFact(word) {
    var t = String(word == null ? "" : word).trim();
    if (!t) return false;
    if (/[\d£$€%]/.test(t)) return true;
    if (/[-\s]/.test(t)) return true;
    return false;
  }

  /* One row per mark, each with the words that earned it. */
  function markRow(ao, mark, quote, why) {
    return { ao: ao, mark: mark, quote: String(quote == null ? "" : quote), why: String(why == null ? "" : why) };
  }
  function quoteKey(s) {
    return String(s == null ? "" : s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  }
  function hasQuoteKey(list, q) {
    var k = quoteKey(q);
    for (var hq = 0; hq < list.length; hq++) { if (quoteKey(list[hq]) === k) return true; }
    return false;
  }
  /* A sentence copied verbatim (or near-verbatim) from the case stem is not
   * the student's own knowledge point. Used on 2-mark questions where a case
   * echo could otherwise buy an AO1 mark. */
  function isCaseEchoSentence(sentence, caseStem) {
    var s = normalizeText(sentence || "").trim();
    var stem = normalizeText(caseStem || "");
    if (!s || wc(s) < 5 || !stem) return false;
    if (stem.indexOf(s) !== -1) return true;
    var words = s.split(/ /).filter(function (w) { return w.length >= 3; });
    if (!words.length) return false;
    var caseSents = String(caseStem || "").split(/[.!?]\s+|\n/);
    for (var i = 0; i < caseSents.length; i++) {
      var cs = normalizeText(caseSents[i] || "");
      if (!cs || wc(cs) < 5) continue;
      if (cs.indexOf(s) !== -1 || s.indexOf(cs) !== -1) return true;
      var cw = lowerArr(cs.split(/ /).filter(function (w) { return w.length >= 3; }));
      var hit = words.filter(function (w) { return cw[w]; }).length / words.length;
      if (hit >= 0.8) return true;
    }
    return false;
  }

  function jaccard(a, b) {
    function tokens(s) {
      var out = [];
      var parts = String(s).toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/);
      for (var i = 0; i < parts.length; i++) {
        if (parts[i].length >= 2 && !JACCARD_STOP[parts[i]]) out.push(parts[i]);
      }
      return lowerArr(out);
    }
    var A = tokens(a), B = tokens(b);
    var sizeA = Object.keys(A).length, sizeB = Object.keys(B).length;
    if (!sizeA || !sizeB) return 0;
    var inter = 0;
    for (var k in A) { if (hasOwn(A, k) && hasOwn(B, k)) inter++; }
    return inter / (sizeA + sizeB - inter);
  }

  function deduplicateRepeatedSentences(answer) {
    var sentences = splitSentences(answer);
    var unique = [], dupes = 0, maxSim = 0;
    for (var i = 0; i < sentences.length; i++) {
      var isDup = false;
      for (var j = 0; j < unique.length; j++) {
        var sim = jaccard(sentences[i], unique[j]);
        if (sim > maxSim) maxSim = sim;
        if (sim > 0.7) { isDup = true; break; }
      }
      if (isDup) dupes++; else unique.push(sentences[i]);
    }
    return { unique: unique, text: unique.join(". "), duplicateCount: dupes, maxSimilarity: maxSim };
  }

  function isSegmentDuplicateOfAny(seg, prior) {
    var cur = String(seg || "").trim();
    if (!cur || !prior.length) return false;
    var curSents = splitSentences(cur);
    for (var i = 0; i < prior.length; i++) {
      var prev = String(prior[i] || "").trim();
      if (!prev) continue;
      if (jaccard(cur, prev) > 0.7) return true;
      var prevSents = splitSentences(prev);
      if (curSents.length && prevSents.length) {
        var every = true;
        for (var c = 0; c < curSents.length; c++) {
          var found = false;
          for (var ps = 0; ps < prevSents.length; ps++) { if (jaccard(curSents[c], prevSents[ps]) > 0.7) { found = true; break; } }
          if (!found) { every = false; break; }
        }
        if (every) return true;
      }
    }
    return false;
  }

  function stripAoAnnotations(text) {
    return String(text || "").replace(/\[(?:k|app|an|eval|ao1|ao2|ao3|ao4|1|2|3|4|6|8)\]/gi, " ").replace(/\s+/g, " ").trim();
  }

  function checkIsModelAnswer(answer, modelAnswer, questionText, caseStem) {
    if (!modelAnswer) return false;
    var cand = stripAoAnnotations(answer).toLowerCase();
    var model = stripAoAnnotations(modelAnswer).toLowerCase();
    if (cand.length < 15) return false;
    if (cand === model) return true;
    if (model.length >= 25 && includes(cand, model)) return true;
    if (cand.length >= Math.max(40, Math.floor(model.length * 0.85)) && includes(model, cand)) return true;
    var ca = cand.replace(/[^a-z0-9]/g, ""), ma = model.replace(/[^a-z0-9]/g, "");
    if (ca.length >= 25 && ca === ma) return true;
    var modelWords = model.split(/\s+/).map(function (w) { return w.replace(/[^a-z0-9]/g, ""); }).filter(function (w) { return w.length >= 3 && !GENERIC_FILLER[w]; });
    var candWords = cand.split(/\s+/).map(function (w) { return w.replace(/[^a-z0-9]/g, ""); }).filter(function (w) { return w.length >= 3 && !GENERIC_FILLER[w]; });
    if (modelWords.length >= 5 && candWords.length >= 12 && candWords.length >= Math.floor(modelWords.length * 0.7)) {
      var candSet = lowerArr(candWords), matched = 0;
      for (var i = 0; i < modelWords.length; i++) { if (candSet[modelWords[i]]) matched++; }
      if (matched / modelWords.length >= 0.70) {
        /* A near-copy of the question + case with fewer than 3 genuinely new
         * content words is a case restatement, not an exemplar. */
        var ctxSet = lowerArr(normalizeText(String(questionText || "") + " " + String(caseStem || "")).split(/\s+/).filter(function (w) { return w.length >= 3 && !GENERIC_FILLER[w]; }));
        var inCtx = 0, novel = 0;
        for (var c = 0; c < candWords.length; c++) {
          if (ctxSet[candWords[c]]) inCtx++; else novel++;
        }
        if (candWords.length && inCtx / candWords.length > 0.60 && novel < 3) return false;
        return true;
      }
    }
    return false;
  }

  /* ================================================================ */
  /* Case-copy / echo detection (deterministic; case stem ONLY)         */
  /* ================================================================ */

  var CASE_ECHO_4GRAM = 0.60;       /* ~60% of a sentence's 4-grams found in the case */
  var CASE_ECHO_SHARED_WORDS = 8;   /* ~8+ shared content words in one sentence */
  var CASE_ECHO_RUN = 8;            /* ~8+ consecutive words copied from the case */
  var CASE_COPY_ECHO_SHARE = 0.60;  /* answer-level echo share threshold */
  var CASE_COPY_MIN_OWN = 16;       /* own words below this (with echo present) = copy */
  var CASE_COPY_MIN_WORDS = 16;     /* never cap genuinely short answers */

  function isCaseFigureToken(tok) {
    return /\d/.test(tok) || /^[$£€]/.test(tok) || /%$/.test(tok);
  }

  function caseContentWords(tokens) {
    var out = [];
    for (var i = 0; i < tokens.length; i++) {
      var t = String(tokens[i]).replace(/[^a-z0-9]/g, "");
      if (t.length < 3 || GENERIC_FILLER[t] || isCaseFigureToken(t) || isCompanyToken(tokens[i])) continue;
      out.push(t);
    }
    return out;
  }

  function fourGrams(tokens) {
    var out = [];
    for (var i = 0; i + 3 < tokens.length; i++) {
      out.push(tokens[i] + " " + tokens[i + 1] + " " + tokens[i + 2] + " " + tokens[i + 3]);
    }
    return out;
  }

  /* Longest run of consecutive answer tokens that also appears, in the same
   * order, in the case stem. Company names / quoted figures are allowed by
   * caseContentWords but the raw run still includes them so verbatim block
   * copying of a case sentence is detected. */
  function longestSharedWordRun(tokens, stemTokens) {
    var positions = {};
    for (var p = 0; p < stemTokens.length; p++) {
      var w = stemTokens[p];
      if (!positions[w]) positions[w] = [];
      positions[w].push(p);
    }
    var prev = {}, best = 0;
    for (var i = 0; i < tokens.length; i++) {
      var cur = {}, ps = positions[tokens[i]] || [];
      for (var k = 0; k < ps.length; k++) {
        var at = ps[k];
        var len = (at > 0 && prev[at - 1]) ? prev[at - 1] + 1 : 1;
        cur[at] = len;
        if (len > best) best = len;
      }
      prev = cur;
    }
    return best;
  }

  /* A paraphrase that keeps the case's facts/order but adds no reasoning is
   * still an echo. Added reasoning = a causal link to a business consequence
   * or a syllabus term that is NOT wording taken from the case stem. */
  function sentenceAddsOwnReasoning(sentence, stemNorm) {
    var lower = normalizeText(sentence);
    var causal = hasStrictCausalLink(lower) || scanCausalAnalysis(sentence).strongChains > 0;
    var hits = consequenceHits(lower);
    for (var i = 0; i < hits.length; i++) {
      if (!hasTerm(stemNorm, hits[i])) return true;
    }
    for (var s = 0; s < SYLLABUS_TERMS.length; s++) {
      if (hasTerm(lower, SYLLABUS_TERMS[s]) && !hasTerm(stemNorm, SYLLABUS_TERMS[s])) return true;
    }
    return causal && hits.length > 0;
  }

  function emptyCopyProfile() {
    return {
      echoShare: 0, ownWords: 0, words: 0, echoSentences: 0, sentenceCount: 0,
      flagged: false, detail: [], ownText: ""
    };
  }

  function caseCopyProfile(text, caseStem) {
    var stemNorm = normalizeText(caseStem || "");
    if (!stemNorm) return emptyCopyProfile();
    var stemTokens = stemNorm.split(/\s+/).filter(Boolean);
    var stemSet = lowerArr(stemTokens);
    var stemContent = lowerArr(caseContentWords(stemTokens));
    var sentences = splitSentences(text);
    if (!sentences.length) return emptyCopyProfile();
    var totalWords = 0, echoWords = 0, ownWords = 0, echoCount = 0;
    var detail = [];
    for (var i = 0; i < sentences.length; i++) {
      var s = sentences[i];
      var tokens = normalizeText(s).split(/\s+/).filter(Boolean);
      var content = caseContentWords(tokens);
      var shared = 0;
      for (var c = 0; c < content.length; c++) { if (stemContent[content[c]]) shared++; }
      var share = content.length ? shared / content.length : 0;
      var grams = fourGrams(tokens), sharedGrams = 0;
      for (var g = 0; g < grams.length; g++) {
        var parts = grams[g].split(" "), all = true;
        for (var q = 0; q < parts.length; q++) { if (!stemSet[parts[q]]) { all = false; break; } }
        if (all) sharedGrams++;
      }
      var gramOverlap = grams.length ? sharedGrams / grams.length : 0;
      var run = longestSharedWordRun(tokens, stemTokens);
      /* Verbatim evidence (shared 4-grams, a long copied run) marks an
       * echo. Word-share alone is not: an application sentence naturally
       * re-uses the case's nouns, so it is an echo only when it adds no
       * reasoning and fewer than 3 content words of the student's own. */
      var own = content.length - shared;
      var addsOwn = sentenceAddsOwnReasoning(s, stemNorm) || own >= 3;
      /* A long copied run is an echo unless it is a short quoted clause
       * inside a sentence that is mostly the student's own reasoning. */
      var ownReasoning = hasStrictCausalLink(normalizeText(s)) && own >= 3;
      var echo = (grams.length >= 2 && gramOverlap >= CASE_ECHO_4GRAM && !ownReasoning) ||
        (run >= CASE_ECHO_RUN && (run / Math.max(1, tokens.length) >= 0.5 || !addsOwn)) ||
        (shared >= CASE_ECHO_SHARED_WORDS && share >= 0.60 && !addsOwn) ||
        (share >= 0.72 && shared >= 4 && !addsOwn);
      var n = tokens.length;
      totalWords += n;
      if (echo) { echoWords += n; echoCount++; }
      else ownWords += n;
      detail.push({
        text: s, echo: echo, contentShare: share, gramOverlap: gramOverlap,
        sharedWords: shared, longestRun: run
      });
    }
    var echoShare = totalWords ? echoWords / totalWords : 0;
    var words = wc(text);
    /* A case sentence quoted straight after the student's own point is that
     * point's evidence (Application), not copying: at most one per own
     * sentence of 5+ words, and it still earns no K or An. Only the remaining,
     * unsupported echo decides whether the answer is a case copy. */
    var supportWords = 0;
    for (var sp = 1; sp < detail.length; sp++) {
      var prevD = detail[sp - 1];
      if (detail[sp].echo && !prevD.echo && !prevD.anchor && wc(prevD.text) >= 5) {
        detail[sp].support = true; prevD.anchor = true;
        supportWords += normalizeText(detail[sp].text).split(/\s+/).filter(Boolean).length;
      }
    }
    var flagShare = totalWords ? (echoWords - supportWords) / totalWords : 0;
    var flagged = words >= CASE_COPY_MIN_WORDS &&
      (flagShare >= CASE_COPY_ECHO_SHARE || (ownWords < CASE_COPY_MIN_OWN && flagShare >= 0.30));
    var ownText = [];
    for (var d = 0; d < detail.length; d++) { if (!detail[d].echo) ownText.push(detail[d].text); }
    return {
      echoShare: echoShare, ownWords: ownWords, words: words,
      echoSentences: echoCount, sentenceCount: detail.length, flagged: flagged,
      detail: detail, ownText: ownText.join(". ")
    };
  }

  function caseCopyCaps(marks) {
    if (marks <= 2) return { ao2: 0, ao3: 0, ao4: 0, total: 1 };
    if (marks <= 4) return { ao2: 1, ao3: 0, ao4: 0, total: 1 };
    if (marks <= 6) return { ao2: 1, ao3: 1, ao4: 0, total: 2 };
    return { ao2: 1, ao3: 1, ao4: 0, total: marks === 12 ? 3 : 2 };
  }

  /* ================================================================ */
  /* Part 2 — question relevance, validation, level cross-check         */
  /* ================================================================ */

  var COMMAND_WORDS = lowerArr([
    "explain", "explain", "define", "describe", "discuss", "analyse", "analyze", "evaluate", "justify",
    "state", "list", "identify", "outline", "how", "why", "what", "which", "do", "you", "your", "think",
    "way", "ways", "reason", "reasons", "advantage", "advantages", "disadvantage", "disadvantages",
    "benefit", "benefits", "drawback", "drawbacks", "term", "following", "could", "might", "would",
    "should", "two", "three", "the", "a", "an", "consider", "which", "recommend"
  ]);

  /* Everyday words (stemmed) that say nothing about what a question is about.
   * They stay out of the topic terms so shared filler is not "relevance". */
  var RELEVANCE_STOP = (function () {
    var w = ["provide", "provides", "existing", "exist", "than", "only", "need", "needs", "more", "much", "each",
      "every", "other", "another", "same", "different", "both", "either", "neither", "just", "even", "still",
      "about", "above", "below", "after", "before", "during", "until", "since", "while", "where", "what",
      "whether", "this", "that", "these", "those", "they", "them", "their", "theirs", "your", "ours", "into",
      "onto", "upon", "within", "without", "through", "across", "against", "between", "among", "along",
      "around", "rather", "instead", "unlike", "like", "likely", "unlikely", "able", "unable", "already",
      "often", "usually", "always", "never", "sometimes", "also", "very", "quite", "really", "well", "much",
      "many", "most", "least", "less", "fewer", "few", "some", "several", "whole", "full", "part", "parts",
      "way", "ways", "thing", "things", "time", "times", "year", "years", "month", "months", "week", "weeks",
      "day", "days", "number", "numbers", "amount", "level", "levels", "point", "points", "option", "options",
      "choice", "choose", "decision", "decide", "better", "best", "worse", "worst", "good", "bad", "great",
      "important", "significant", "significantly", "major", "minor", "main", "key", "clear", "clearly",
      "simple", "simply", "possible", "possibly", "probably", "certain", "certainly", "therefore", "however",
      "because", "although", "though", "unless", "whereas", "overall", "conclusion", "recommend",
      "recommendation", "recommended", "justify", "justified", "answer", "question", "case", "study", "give",
      "gives", "given", "take", "takes", "taken", "keep", "keeps", "become", "becomes", "seem", "seems",
      "want", "wants", "use", "uses", "using", "used", "show", "shows", "shown", "include", "includes",
      "including", "involve", "involves", "make", "makes", "making", "made", "put", "puts", "come", "comes",
      "going", "goes", "getting", "gets", "said", "says", "include", "current", "currently", "new", "newly",
      "first", "second", "third", "last", "next", "early", "earlier", "later", "large", "larger", "small",
      "smaller", "high", "higher", "low", "lower", "long", "longer", "short", "shorter", "total", "extra",
      "additional", "additionally", "furthermore", "moreover", "help", "helps", "helping", "mean", "means",
      "reduce", "reduces", "reducing", "increase", "increases", "improve", "improves", "improving", "avoid", "avoids",
      "cause", "causes", "lead", "leads", "raise", "raises", "protect", "protects", "prevent", "prevents", "ensure",
      "ensures", "allow", "allows", "enable", "enables", "create", "creates", "gain", "gains", "lose", "loses", "cut",
      "cuts", "save", "saves", "chance", "effect", "effects", "range", "view", "views", "ltd", "plc", "company", "firm"];
    var o = {};
    for (var i = 0; i < w.length; i++) { o[stemWord(w[i])] = true; o[w[i]] = true; }
    return o;
  })();

  /* Exactly one named synonym set per related concept family. */
  var TOPIC_SYNONYMS = [
    ["profit", "surplus", "earnings"],
    ["revenue", "sales income", "turnover", "takings"],
    ["cost", "expense", "expenditure"],
    ["workers", "employees", "staff", "workforce"],
    ["customers", "consumers", "buyers", "shoppers", "clients", "patrons"],
    ["advertise", "promote", "market"],
    ["price cut", "discount", "lower price"],
    ["loan", "borrow", "debt finance"],
    ["job", "duties", "work", "tasks"],
    ["perform", "do", "doing", "carry out"],
    ["bread", "loaf", "loaves", "baked goods"],
    ["cake", "cakes", "pastry", "pastries"],
    ["fresh", "fresher", "freshness", "freshly made"],
    ["value", "added value", "premium", "extra worth"],
    ["loyalty", "loyal", "reward", "rewards", "repeat custom", "repeat visits"],
    ["sandwich", "sandwiches", "filled rolls"],
    ["shop", "shops", "store", "stores", "outlet", "outlets", "branch", "branches"],
    ["cheap", "cheaper", "low price", "budget", "affordable"],
    ["quality", "standard", "grade"],
    ["motivation", "incentive", "incentives", "reward"]
  ];

  function stemWord(w) {
    var s = String(w == null ? "" : w).toLowerCase().replace(/[^a-z0-9]/g, "");
    if (s.length > 4 && /ies$/.test(s)) return s.slice(0, -3) + "y";
    if (s.length > 4 && /(ing|ed|es|s)$/.test(s)) return s.replace(/(ing|ed|es|s)$/, "");
    return s;
  }

  function synonymHit(wordSet, word) {
    if (wordSet[word]) return true;
    for (var g = 0; g < TOPIC_SYNONYMS.length; g++) {
      var grp = TOPIC_SYNONYMS[g], inGroup = false;
      for (var gi = 0; gi < grp.length; gi++) {
        if (grp[gi] === word || stemWord(grp[gi]) === word) { inGroup = true; break; }
      }
      if (inGroup) {
        for (var m = 0; m < grp.length; m++) { if (wordSet[grp[m]] || wordSet[stemWord(grp[m])]) return true; }
      }
    }
    return false;
  }

  function buildQuestionTopic(qtext, markScheme, modelAnswer, flatPoints) {
    var qt = String(qtext || "");
    var tokens = qt.replace(/[^A-Za-z0-9\s'-]/g, " ").split(/\s+/).filter(function (t) {
      return t.length >= 4 && !COMMAND_WORDS[t.toLowerCase()] && !GENERIC_FILLER[t.toLowerCase()] && !isCompanyToken(t);
    });
    var terms = uniq(tokens.map(stemWord).filter(function (t) { return t.length >= 3 && !RELEVANCE_STOP[t]; }));
    var qcore = terms.slice();
    /* Core terms: what the QUESTION and its knowledge scheme points are about.
     * A paragraph must touch at least one of these to be on topic, so a good
     * answer to a different question (or general business talk) is not
     * credited just because it shares everyday words with the exemplar. */
    var coreSrc = normalizeText(qt + " " + flattenKnowledgeScheme(markScheme).join(" ")).split(/\s+/).filter(function (w) {
      return w.length >= 4 && !COMMAND_WORDS[w] && !GENERIC_FILLER[w];
    });
    var core = uniq(terms.concat(coreSrc.map(stemWord)).filter(function (t) { return t.length >= 3 && !RELEVANCE_STOP[t]; }));
    /* Question content words minus command words, PLUS scheme/model words:
     * the mark scheme and exemplar define what counts as on-topic for the
     * question (2-mark definitions use the same key terms). */
    var src = normalizeText(String(modelAnswer || "") + " " + (flatPoints || []).join(" "));
    var extra = src.split(/\s+/).filter(function (w) { return w.length >= 4 && !GENERIC_FILLER[w]; });
    for (var i = 0; i < extra.length; i++) {
      var e = stemWord(extra[i]);
      if (indexOf(terms, e) === -1 && !RELEVANCE_STOP[e]) terms.push(e);
    }
    for (var ci = 0; ci < core.length; ci++) { if (indexOf(terms, core[ci]) === -1) terms.push(core[ci]); }
    var groups = [], normQ = normalizeText(qt);
    for (var g = 0; g < TOPIC_SYNONYMS.length; g++) {
      var grp = TOPIC_SYNONYMS[g];
      for (var m = 0; m < grp.length; m++) {
        if (hasTerm(normQ, grp[m])) { groups.push(grp); break; }
      }
    }
    return { terms: uniq(terms), core: core, qcore: qcore, coreText: normalizeText(qt + " " + flattenKnowledgeScheme(markScheme).join(" ")), groups: groups, question: normQ, hasScheme: !!(flatPoints && flatPoints.length), pointsWanted: (markScheme && (markScheme.points_max_2 || markScheme.identification_max_2 || markScheme.identification_max_4)) ? 2 : 0 };
  }

  /* Hits on the question's own core terms (question text + knowledge points). */
  function coreTopicHits(text, topic, questionOnly) {
    if (!topic || !topic.core) return [];
    var list = questionOnly ? (topic.qcore || []) : topic.core;
    var lower = normalizeText(text);
    /* A word inside a different syllabus phrase is a different idea: "bank"
     * in "bank loan" is finance, not a "banking institution". Phrases the
     * question itself uses are kept. */
    if (topic.coreText !== undefined) {
      for (var sp = 0; sp < SYLLABUS_TERMS.length; sp++) {
        var term = SYLLABUS_TERMS[sp];
        if (term.indexOf(" ") === -1 || hasTerm(topic.coreText, term)) continue;
        if (hasTerm(lower, term)) lower = lower.replace(new RegExp("\\b" + escapeRegExp(term).replace(/\s+/g, "\\s+") + "\\b", "gi"), " ");
      }
    }
    var words = lowerArr(lower.split(/\s+/).map(stemWord));
    var hits = [];
    for (var i = 0; i < list.length; i++) {
      if (words[list[i]] || hasTerm(lower, list[i])) hits.push(list[i]);
    }
    for (var g = 0; g < (topic.groups || []).length; g++) {
      var grp = topic.groups[g];
      for (var m = 0; m < grp.length; m++) { if (hasTerm(lower, grp[m])) { hits.push(grp[0]); break; } }
    }
    return uniq(hits);
  }

  function topicHits(text, topic) {
    if (!topic) return [];
    var lower = normalizeText(text);
    var words = lowerArr(lower.split(/\s+/).map(stemWord));
    var hits = [];
    for (var i = 0; i < topic.terms.length; i++) {
      var t = topic.terms[i];
      if (words[t] || hasTerm(lower, t)) hits.push(t);
    }
    for (var g = 0; g < (topic.groups || []).length; g++) {
      var grp = topic.groups[g], found = false;
      for (var m = 0; m < grp.length; m++) { if (hasTerm(lower, grp[m])) { found = true; break; } }
      if (found) hits.push(grp[0]);
    }
    return uniq(hits);
  }

  function evidenceSentence(text, topic) {
    var sents = splitSentences(text);
    for (var i = 0; i < sents.length; i++) { if (topicHits(sents[i], topic).length) return sents[i]; }
    return sents[0] || String(text || "");
  }

  function effectSharesTopic(text, topic, kp, modelAnswer) {
    var sents = splitSentences(text);
    for (var i = 0; i < sents.length; i++) {
      var s = sents[i];
      if (!hasStrictCausalLink(s)) continue;
      if (topicHits(s, topic).length || checkKnowledgePoints(s, kp, modelAnswer).matchedCount > 0) return true;
    }
    return false;
  }

  function levelLabelFor(total, max, qtype) {
    total = clampI(total, 0, max);
    if (total <= 0) return "Level 0 (0 marks)";
    if (max === 12) return total <= 4 ? "Level 1 (1–4 marks)" : total <= 8 ? "Level 2 (5–8 marks)" : "Level 3 (9–12 marks)";
    if (max === 8) return total <= 3 ? "Level 1 (1–3 marks)" : total <= 6 ? "Level 2 (4–6 marks)" : "Level 3 (7–8 marks)";
    var lv = total === max ? 2 : 1;
    /* A band whose lower bound equals its upper bound is one mark value:
       "Level 2 (2 marks)", never "Level 2 (2–2 marks)". */
    return total === max ? "Level " + lv + " (" + max + " " + (max === 1 ? "mark" : "marks") + ")"
      : "Level " + lv + " (1–" + max + " marks)";
  }

  /* Down-only band cross-check: it never raises an award. */
  function crossCheckAward(current, ctx) {
    if (!current || typeof current !== "object") return { total: 0, note: "" };
    var marks = clampI(ctx.marks, 0, 20) || 8;
    var total = clampI(current.total, 0, marks);
    var audits = ctx.audits || [], aos = ctx.aos || [0, 0, 0, 0];
    var creditedK = 0, complete = 0, appOrAn = 0;
    for (var i = 0; i < audits.length; i++) {
      var a = audits[i];
      if (!a || a.is_duplicate || a.is_echo) continue;
      if (a.k_score) creditedK++;
      if (a.app_score || a.an_score) appOrAn++;
      /* Two-sided 8-mark parts are paid K + App per point, with no analysis
       * marks on the scheme, so those paragraphs count as complete too. */
      if (a.k_score && a.app_score && (ctx.twoSided || a.an_score)) complete++;
    }
    var note = "";
    function lowerTo(tier, ceiling, reason) {
      if (tier === "sum") {
        if (total > ceiling) { note = "total " + total + " -> " + ceiling + " because " + reason; total = ceiling; }
        return;
      }
      if (total > ceiling) { note = "level " + tier + " (total " + total + " -> " + ceiling + ") because " + reason; total = ceiling; }
    }
    var concOK = !ctx.askedConclusion || (!!ctx.conclusionSeg && aos[3] >= 1);
    if (marks === 8 || marks === 12) {
      var l3Need = marks === 12 ? (aos[2] >= 3 && aos[1] >= 2) : true;
      if (total >= (marks === 12 ? 9 : 7) && !(complete >= 2 && concOK && l3Need)) {
        lowerTo("L2", marks === 12 ? 8 : 6, ctx.twoSided
          ? "fewer than two points with K + App or missing justified conclusion"
          : "fewer than two paragraphs with K + App + An or missing justified conclusion");
      }
      if (total >= (marks === 12 ? 5 : 4) && !(creditedK >= 1 && appOrAn >= 1)) {
        lowerTo("L1", marks === 12 ? 4 : 3, "no credited AO1 with application or analysis");
      }
      if (total >= 1 && creditedK < 1) lowerTo("L0", 0, "no credited AO1 point");
    } else if (marks >= 4 && marks <= 6) {
      var distinct = Math.max(creditedK, ctx.distinctPoints || 0);
      var ceiling = Math.min(marks, distinct * (marks <= 4 ? 2 : 3));
      lowerTo("sum", ceiling, "total exceeds distinct credited points x per-point max");
    }
    return { total: total, level: levelLabelFor(total, marks, ctx.qtype), note: note };
  }

  /* ================================================================ */
  /* Points-required accounting (down-only strictness)                 */
  /* ================================================================ */
  /* Cambridge "Explain two advantages and two disadvantages" questions
   * are marked per POINT, not per paragraph: an answer with three of the
   * four required points cannot be a Level 3 response, however well the
   * three are written. Everything here can only LOWER a mark. */

  var POINT_NUM_WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5 };
  /* Quantities that describe the case, not the task ("two years", "two cafes"). */
  var POINT_UNIT_STOP = {
    year: 1, month: 1, week: 1, day: 1, hour: 1, minute: 1, second: 1, time: 1,
    percent: 1, percentage: 1, kilometre: 1, kilometer: 1, metre: 1, meter: 1,
    mile: 1, kilo: 1, kilogram: 1, gram: 1, litre: 1, liter: 1, pound: 1, dollar: 1, euro: 1,
    cafe: 1, shop: 1, store: 1, branch: 1, outlet: 1, employee: 1, worker: 1, staff: 1,
    customer: 1, person: 1, people: 1
  };
  var POINT_NOUN_RE = "(?:advantages?|disadvantages?|drawbacks?|benefits?|reasons?|ways?|methods?|factors?|problems?|issues?|effects?|impacts?|risks?|sources?|strategies?|stakeholders?|objectives?|steps?|features?|challenges?|examples?|points?|options?|limitations?|causes?|results?|consequences?)";

  function numWord(n) {
    return n === 1 ? "one" : n === 2 ? "two" : n === 3 ? "three" : n === 4 ? "four" : n === 5 ? "five" : String(n);
  }

  function pointSideOf(noun) {
    if (/^(?:advantage|benefit)$/.test(noun)) return "advantage";
    if (/^(?:disadvantage|drawback|limitation|risk|problem|issue)$/.test(noun)) return "disadvantage";
    return "other";
  }

  /* Reads the command words and the numbers attached to them:
   *   "two advantages and two disadvantages" -> 4 points, 2 per side
   *   "two reasons" / "three benefits"       -> 2 / 3 points
   *   "one advantage and one disadvantage"   -> 2 points, 1 per side
   * Falls back to the mark-scheme shape when the question states nothing.
   * Only "explain/describe/state/identify"-type questions are scored this
   * way; evaluate/recommend/justify keep the levels rubric. */
  function requiredPointCount(questionText, marks) {
    var q = String(questionText || "").toLowerCase();
    var out = { applies: false, total: 0, detected: false, sides: [], twoSided: false, perPoint: 0 };
    /* Calculation questions ("Calculate X and explain what it indicates") are
     * not point-count questions: the mark is the figure plus the comment. */
    if (/\bcalculate\b/.test(q)) return out;
    if (!/\b(?:explain|describe|state|identify|outline|give|list)\b/.test(q)) return out;
    out.applies = true;

    /* Multi-part questions ("Outline two sources ... and explain one advantage
     * of each") are not N-point questions: the levels rubric already handles
     * them, and summing both halves would over-count. */
    var cmdAll = q.match(/\b(?:explain|describe|state|identify|outline|give|list)\b/g) || [];
    if (cmdAll.length > 1) return out;

    /* Only the command clause carries the requirement: "MGS plans to open
     * three treatment rooms ... Explain two possible conflicts" asks for two,
     * not five. Scope from the command word and stop at a sentence end. */
    var cmdAt = q.search(/\b(?:explain|describe|state|identify|outline|give|list)\b/);
    var scope = cmdAt >= 0 ? q.slice(cmdAt) : q;
    scope = scope.split(/[.;?]/)[0];

    /* De-duplicate on the full phrase ("one internal source" and "one external
     * source" are two points), not on the bare noun. */
    var seenKeys = {}, order = [];
    function addPoint(key, noun, n) {
      if (!noun || !key || seenKeys[key]) return;
      seenKeys[key] = 1; order.push({ key: key, noun: noun, n: n });
    }
    /* Pass 1: the named point nouns ("two advantages", "three reasons"). */
    var re = new RegExp("\\b(one|two|three|four|five|[1-5])\\s+(?:[a-z][a-z-]*\\s+){0,2}?(" + POINT_NOUN_RE + ")\\b", "g");
    var m;
    while ((m = re.exec(scope)) !== null) {
      var n = POINT_NUM_WORDS[m[1]] || parseInt(m[1], 10);
      if (!n || n < 1 || n > 5) continue;
      addPoint(String(m[0]).replace(/^(?:one|two|three|four|five|[1-5])\s+/, ""), String(m[2] || "").replace(/s$/, ""), n);
    }
    /* Pass 2: the first "<number> <plural noun>" in the command clause, so
     * "two technical economies of scale" is read as two points. Quantities
     * that describe the case ("two years", "two cafes") are skipped. */
    if (!order.length) {
      var gre = new RegExp("\\b(one|two|three|four|five)\\s+(?:[a-z][a-z-]*\\s+){0,2}?([a-z][a-z-]*(?:ies|es|s))\\b", "g");
      var gm = gre.exec(scope);
      while (gm !== null) {
        var gn = String(gm[2] || "").toLowerCase();
        var gsing = gn.replace(/ies$/, "y").replace(/es$/, "").replace(/s$/, "");
        var gnum = POINT_NUM_WORDS[gm[1]] || 0;
        if (gnum && !POINT_UNIT_STOP[gn] && !POINT_UNIT_STOP[gsing]) {
          addPoint(String(gm[0]).replace(/^(?:one|two|three|four|five)\s+/, ""), gsing, gnum); break;
        }
        gm = gre.exec(scope);
      }
    }
    var total = 0, sides = [], sideMap = {};
    for (var i = 0; i < order.length; i++) {
      total += order[i].n;
      var side = pointSideOf(order[i].noun);
      if (side !== "other") {
        if (!sideMap[side]) { sideMap[side] = 0; sides.push(side); }
        sideMap[side] += order[i].n;
      }
    }
    if (total > 0) { out.detected = true; out.total = total; }
    /* An 8-mark "Explain how/why" question with no number in its stem is a
     * two-point explanation (4 marks per developed point), not a four-point
     * list. Four points was capping good two-point prose answers at 6/8. */
    else out.total = marks >= 12 ? 4 : marks >= 8 ? 2 : marks >= 6 ? 3 : marks >= 4 ? 2 : 1;
    out.perPoint = out.total > 0 ? Math.floor(marks / out.total) : 2;
    /* A question that asks for more points than it has marks for is
     * mis-specified or multi-part: the per-point cap would be punitive, so the
     * levels rubric is left in charge. */
    if (out.perPoint < 2) { out.applies = false; out.detected = false; out.total = 0; out.sides = []; return out; }
    out.sides = sides.map(function (s) { return { side: s, n: sideMap[s] }; });
    out.twoSided = out.sides.length === 2;
    return out;
  }

  var POINT_ADV_RE = /\b(?:advantages?|benefits?|beneficial|helps?|helping|allows?|easier|limited liability|protect(?:s|ed|ion)?|separate legal entity|raise (?:more |additional |extra )?(?:capital|finance|funds)|sell(?:ing)? shares (?:privately|to family|to friends)|private investors?|permanent source|shareholders? only lose)\b/i;
  var POINT_DIS_RE = /\b(?:disadvantages?|drawbacks?|limitations?|cannot|can not|restrict(?:s|ed|ing)?|risks?|risky|costs?|costly|slow(?:s|ed|ing)?|lose|loses|losing|paperwork|formalities?|publish(?:es|ed)? accounts|disagree(?:ment)?s?|delay(?:s|ed)?|expensive|difficult|small group|control stays)\b/i;

  /* Which side of a two-sided question a paragraph argues. The opening
   * sentence ("One advantage is...", "However, a disadvantage is...") is
   * weighted 3x because it names the point being made. */
  function pointSideOfText(text) {
    var t = String(text || "").toLowerCase().trim();
    /* An explicit "Advantage:" / "Disadvantage:" heading states the side.
     * Do not let a consequence word inside the same sentence ("labour costs"
     * in an Advantage paragraph) outvote the student's own heading. */
    if (/^(?:advantage|advantages|benefit|benefits|pro|pros)\s*[:.-]/i.test(t)) return "advantage";
    if (/^(?:disadvantage|disadvantages|drawback|drawbacks|con|cons|risk|risks)\s*[:.-]/i.test(t)) return "disadvantage";
    var first = t.split(/[.!?]\s+/)[0] || t;
    /* The student's own framing of the first sentence ("One advantage...",
     * "One point in favour...", "A disadvantage...") names the side being
     * argued. A consequence word inside it ("only lose the money invested"
     * in a limited-liability advantage) must not flip the side. */
    var FRAME_ADV = /\b(?:advantages?|benefits?|beneficial|in favour of|in favor of|pros?|strengths?|upside|positive)\b/i;
    var FRAME_DIS = /\b(?:disadvantages?|drawbacks?|downside|cons?|weakness(?:es)?|negative|limitations?)\b/i;
    var fa = FRAME_ADV.test(first), fd = FRAME_DIS.test(first);
    if (fa && !fd) return "advantage";
    if (fd && !fa) return "disadvantage";
    function count(re, s) { var c = 0, g = new RegExp(re.source, "gi"), mm; while ((g.exec(s)) !== null) { c++; if (c > 20) break; } return c; }
    var adv = count(POINT_ADV_RE, first) * 3 + count(POINT_ADV_RE, t);
    var dis = count(POINT_DIS_RE, first) * 3 + count(POINT_DIS_RE, t);
    if (adv > dis) return "advantage";
    if (dis > adv) return "disadvantage";
    return "other";
  }

  /* Counts distinct credited points: paragraphs with k_score = 1 that are
   * not duplicates, not case-echo and not the conclusion. For a two-sided
   * question each side is capped at the number the question asks for, so
   * two advantages and no disadvantage counts as 2, never 4. */
  function creditedPointStats(audits, req) {
    var out = { credited: 0, raw: 0, sides: { advantage: 0, disadvantage: 0, other: 0 }, perSide: [] };
    var list = [];
    for (var i = 0; i < (audits || []).length; i++) {
      var a = audits[i];
      if (!a || a.is_duplicate || a.is_echo) continue;
      if (a.role === "conclusion") continue;
      if (!a.k_score) continue;
      list.push(String(a.isolated_quote || ""));
    }
    out.raw = list.length;
    for (var j = 0; j < list.length; j++) out.sides[pointSideOfText(list[j])]++;
    if (req && req.twoSided) {
      var sum = 0;
      for (var s = 0; s < req.sides.length; s++) {
        var side = req.sides[s].side;
        var found = out.sides[side] || 0;
        var use = Math.min(found, req.sides[s].n);
        out.perSide.push({ side: side, required: req.sides[s].n, found: found, credited: use });
        sum += use;
      }
      out.credited = sum;
      /* Every credited point landed in "other": fall back to a plain count
         rather than zeroing a genuine answer. */
      if (out.credited === 0 && out.raw > 0) out.credited = Math.min(out.raw, req.total);
    } else {
      out.credited = req && req.total ? Math.min(out.raw, req.total) : out.raw;
    }
    return out;
  }

  /* Student-facing line naming the missing side/point. */
  function missingPointLine(req, stats) {
    if (!req || !stats) return "";
    if (req.twoSided) {
      for (var i = 0; i < stats.perSide.length; i++) {
        var s = stats.perSide[i];
        if (s.found < s.required) {
          var gave = s.found === 0 ? "no" : s.found === 1 ? "only one" : "only " + numWord(s.found);
          return "You gave " + gave + " " + s.side + (s.found === 1 ? "" : "s") + "; the question asks for " + numWord(s.required) + ".";
        }
      }
      return "";
    }
    var short = (req.total || 0) - (stats.credited || 0);
    if (short <= 0) return "";
    return "You gave " + numWord(stats.credited || 0) + " of the " + numWord(req.total) + " points the question asks for; add " +
      numWord(short) + " more distinct point" + (short === 1 ? "" : "s") + ".";
  }

  /* "This means that..." / "This provides..." with no because/therefore
   * chain and no conditional consequence is a restatement, not analysis. */
  function analysisIsRestatementOnly(text) {
    var t = String(text || "").toLowerCase();
    var restate = /\bthis (?:means|shows|provides|gives|allows|leads? to|results? in)\b/.test(t);
    if (!restate) return false;
    var realChain = /\b(?:because|therefore|since|as a result|due to|owing to|thus|hence|which (?:means|leads|allows|reduces|increases|raises|lowers|helps)|so that|so)\b/.test(t);
    if (realChain) return false;
    /* "if X fails ... the owners will lose Y" is a conditional chain. */
    return !/\bif\b[^.]{0,140}\b(?:will|would|can|could|may|might|must)\b/.test(t);
  }

  /* Down-only pass so the paragraph rows never add up past the final total.
   * Same AO3 -> AO2 -> AO1 -> AO4 order as lowerTotal; never adds a mark,
   * never goes below 0, and recomputes each touched row's subtotal from its
   * four AO scores. Clamps the total to the question maximum first. */
  function reconcileAuditRows(total, audits, marks) {
    if (isFinite(marks) && total > marks) total = marks;
    var rows = audits || [], sum = 0;
    for (var i = 0; i < rows.length; i++) sum += Number(rows[i].subtotal) || 0;
    if (sum <= total) return total;
    var keys = ["an_score", "app_score", "k_score", "eval_score"];
    for (var ki = 0; ki < keys.length && sum > total; ki++) {
      for (var ri = 0; ri < rows.length && sum > total; ri++) {
        var row = rows[ri];
        if (Number(row[keys[ki]]) > 0) {
          row[keys[ki]]--;
          row.subtotal = (Number(row.k_score) || 0) + (Number(row.app_score) || 0) +
            (Number(row.an_score) || 0) + (Number(row.eval_score) || 0);
          sum--;
        }
      }
    }
    return total;
  }

  /* Last-line safety net. Never throws; clamps, recomputes and relabels only. */
  function validateMarkResult(result, ctx) {
    if (!result || typeof result !== "object") return result;
    ctx = ctx || {};
    var fixes = [];
    var max = clampI(ctx.marks != null ? ctx.marks : result.maxMarks, 0, 20) || 8;
    var caps = ctx.caps || aoCaps(max, ctx.qtype || result.questionType);
    var aoKeys = ["ao1", "ao2", "ao3", "ao4"], aos = [];
    for (var i = 0; i < 4; i++) {
      var a = result.aoBreakdown && result.aoBreakdown[aoKeys[i]];
      var raw = a ? Number(a.score) : 0;
      var v = clampI(raw, 0, caps[i]);
      if (!isFinite(raw) || v !== Math.round(raw)) fixes.push("AO" + (i + 1) + " clamped to " + v + "/" + caps[i]);
      aos[i] = v;
      if (a) a.score = v;
    }
    var total = clampI(Number(result.totalScore), 0, max);
    if (!isFinite(Number(result.totalScore))) fixes.push("non-finite total set to " + total);
    if (ctx.blank) {
      if (total || aos[0] || aos[1] || aos[2] || aos[3]) fixes.push("blank answer forced to 0");
      total = 0; for (i = 0; i < 4; i++) { aos[i] = 0; if (result.aoBreakdown && result.aoBreakdown[aoKeys[i]]) result.aoBreakdown[aoKeys[i]].score = 0; }
    }
    if (max <= 2) {
      for (i = 1; i < 4; i++) { if (aos[i]) { aos[i] = 0; if (result.aoBreakdown && result.aoBreakdown[aoKeys[i]]) result.aoBreakdown[aoKeys[i]].score = 0; fixes.push("AO" + (i + 1) + " removed for 2-mark tier"); } }
    }
    if (max > 2 && max <= 6) {
      var sum = Math.min(max, aos[0] + aos[1] + aos[2] + aos[3]);
      if (total !== sum) { total = sum; fixes.push("total recomputed as AO sum " + sum); }
    }
    if (ctx.offTopic) {
      var lim = max <= 2 ? 0 : 1;
      if (total > lim) { total = lim; fixes.push("off-topic answer capped at " + lim); }
      for (i = 1; i < 4; i++) {
        if (aos[i] > (lim === 0 ? 0 : 1)) { aos[i] = lim === 0 ? 0 : Math.min(aos[i], 1); if (result.aoBreakdown && result.aoBreakdown[aoKeys[i]]) result.aoBreakdown[aoKeys[i]].score = aos[i]; fixes.push("unsupported AO" + (i + 1) + " lowered"); }
      }
    }
    var expected = levelLabelFor(total, max, ctx.qtype || result.questionType);
    if (result.level && result.level !== expected) { result.level = expected; fixes.push("level label corrected (total unchanged)"); }
    result.totalScore = total;
    result.maxMarks = max;
    result.percentage = max ? Math.round(total / max * 100) : 0;
    result.validation = { passed: fixes.length === 0, fixes: fixes };
    return result;
  }

  function countSyllabusTerms(lower) {
    var n = 0;
    for (var i = 0; i < SYLLABUS_TERMS.length; i++) { if (includes(lower, SYLLABUS_TERMS[i])) n++; }
    return n;
  }

  /* Port of evaluator.ts:2134-2182. Identifies calculation questions from the
   * prompt/mark scheme, extracts model-answer outputs that were NOT already
   * given in the question/case stem, and checks whether the candidate supplied
   * them and showed working. Used in the AO1/AO3 knowledge path below. */
  function checkCalculationAccuracy(studentAnswer, questionPrompt, caseContext, modelAnswer, markSchemeText) {
    var isCalc = /\bcalculate\b/i.test(String(questionPrompt || "")) || !!(markSchemeText && (/working_marks/i.test(String(markSchemeText)) || /working_max_\d+/i.test(String(markSchemeText))));
    if (!isCalc) return { isCalculation: false, matchedOutputs: 0, expectedOutputs: 0, hasWorking: false };
    function nums(s) { return String(s || "").match(/-?\d[\d,]*(?:\.\d+)?/g) || []; }
    function clean(n) { return String(n).replace(/,/g, ""); }
    var given = lowerArr(nums(String(questionPrompt || "") + " " + String(caseContext || "")).map(clean));
    var modelNums = uniq(nums(String(modelAnswer || "") + " " + String(markSchemeText || "")).map(clean).filter(function (n) {
      return !given[n] && n !== "1" && n !== "2" && n !== "4" && n !== "8";
    }));
    var studentNums = lowerArr(nums(studentAnswer).map(clean));
    var studentFlat = String(studentAnswer || "").replace(/,/g, "");
    var matched = 0;
    for (var i = 0; i < modelNums.length; i++) {
      if (studentNums[modelNums[i]] || studentFlat.indexOf(modelNums[i]) !== -1) matched++;
    }
    var hasWorking = /[=\/×÷*]|\bdivide\b|\bdivided\b|\bminus\b|\bplus\b|\bformula\b/i.test(String(studentAnswer || ""));
    return { isCalculation: true, matchedOutputs: matched, expectedOutputs: modelNums.length, hasWorking: hasWorking };
  }

  function flattenScheme(ms) {
    var out = [];
    if (!ms || typeof ms !== "object") return out;
    Object.keys(ms).forEach(function (key) {
      var val = ms[key];
      if (Array.isArray(val)) {
        val.forEach(function (v) { if (typeof v === "string" && v.trim()) out.push(v.trim()); });
      } else if (typeof val === "string" && val.trim()) {
        val.split(/[;\n]+/).forEach(function (v) { if (v.trim()) out.push(v.trim()); });
      }
    });
    return uniq(out);
  }

  /* Knowledge (AO1) scheme points only. Application / analysis / evaluation
   * scheme lines describe how a point is developed, so they must not decide
   * whether a later paragraph "repeats" a knowledge point. */
  function flattenKnowledgeScheme(ms) {
    var out = [];
    if (!ms || typeof ms !== "object") return out;
    var sub = {};
    Object.keys(ms).forEach(function (key) { if (/knowledge|^k_|ao1|^points_|^identification_/i.test(key)) sub[key] = ms[key]; });
    return flattenScheme(sub);
  }

  /* The two parts of a one-sentence definition that make two different scheme points, or null. The answer is cut just
   * before the first word that belongs only to the later point. A part said with not or never does not count, unless
   * the scheme says so too. */
  function definitionHalves(answerText, matched) {
    if (!matched || matched.length < 2) return null;
    var SMALL = /^(?:the|and|for|with|from|that|this|its|are|was|has|have|which|who|one|into|than|when)$/;
    var NOT = /\b(?:not|never|no|cannot|without)\b|n[\u2019']t\b/i;
    if (NOT.test(answerText) && !NOT.test(matched.join(" "))) return null;
    function stems(t) { return uniq(String(t).toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/).filter(function (w) { return w.length >= 3 && !SMALL.test(w); }).map(stemWord)); }
    var words = [], re = /[A-Za-z][A-Za-z'\u2019-]*/g, m;
    while ((m = re.exec(answerText)) !== null) words.push({ at: m.index, stem: stemWord(m[0].toLowerCase().replace(/[^a-z]/g, "")) });
    function firstOwn(mine, other) {
      for (var i = 0; i < words.length; i++) {
        var one = {}; one[words[i].stem] = true;
        var hit = function (w) { return w === words[i].stem || synonymHit(one, w); };
        if (words[i].stem.length >= 3 && mine.some(hit) && !other.some(hit)) return words[i].at;
      }
      return -1;
    }
    for (var a = 0; a < matched.length; a++) for (var b = a + 1; b < matched.length; b++) {
      var A = stems(matched[a]), B = stems(matched[b]), x = firstOwn(A, B), y = firstOwn(B, A);
      if (x < 0 || y < 0 || x === y) continue;
      var cut = Math.max(x, y), one = answerText.slice(0, cut).trim(), two = answerText.slice(cut).trim();
      if (wc(one) >= 2 && two) return [one, two];
    }
    return null;
  }
  /* Why a definition earns nothing although it holds the scheme's words, or "". The points are matched by their words, so
   * a list of key words, or a sentence that says the opposite, would otherwise score. */
  function definitionFault(answerText, qtext, points, modelAnswer) {
    if (!/\b(?:define|what is meant by)\b/i.test(String(qtext || "")) || !(points || []).length) return "";
    var said = normalizeText(answerText), scheme = normalizeText(points.join(" ; ") + " ; " + stripAoAnnotations(modelAnswer || ""));
    var share = function (list, set) { return list.filter(function (w) { return set[w]; }).length / (list.length || 1); };
    var NOT = /\b(?:not|never|cannot|no)\b|n[\u2019']?t\b/;
    if (wc(answerText) >= 5 && !/\b(?:a|an|the|of|to|in|on|at|by|for|from|with|and|or|that|which|who|what|when|where|how|is|are|was|be|it|its|their|as|if|than|you|they|using|into|between|before|after|through|per|not|no|means?|has|have)\b/.test(said) &&
      share(said.trim().split(/ /).map(stemWord), lowerArr((qtext + " " + points.join(" ")).split(/[^A-Za-z]+/).map(stemWord))) >= 0.75) {
      return "A list of key words is not a definition. Write a sentence that says what the term means.";
    }
    /* "does not change with output" where the scheme says it changes */
    var not = /(?:\b(?:do|does|did|is|are|can|will|would|has|have) not|\bnever|\bcannot|n[\u2019']t|\bavoid(?:s|ing)?) ([a-z]+)/.exec(said);
    var root = function (w) { return stemWord(w).replace(/e$/, ""); };
    if (not && !NOT.test(scheme) && !/\bavoid/.test(scheme) && lowerArr(points.join(" ").toLowerCase().split(/[^a-z]+/).filter(function (w) { return w.length >= 4; }).map(root))[root(not[1])]) return "This says the opposite of what the term means.";
    if (/\b(?:stays?|remains?) (?:the same|constant|fixed)\b/.test(said) && !/\b(?:chang|var|ris|increas)/.test(said) && /\b(?:chang|var)/.test(scheme) && !/\b(?:same|constant|fixed)\b/.test(scheme) && !NOT.test(scheme)) return "This says the opposite of what the term means.";
    /* "a high price" where the scheme says a low one */
    var other = { high: "low", higher: "low", low: "high", lower: "high" }, re = /\b(high|low)(?:er)? ([a-z]+)/g, m;
    while ((m = re.exec(said)) !== null) {
      var noun = stemWord(m[2]), has = function (level, text) { var r = new RegExp("\\b" + level + "(?:er)? ([a-z]+)", "g"), n; while ((n = r.exec(text)) !== null) if (stemWord(n[1]) === noun) return true; return false; };
      if (has(other[m[1]], scheme) && !has(m[1], scheme) && !has(other[m[1]], said)) return "This says the opposite of what the term means.";
    }
    /* "the number of managers who report to one worker": the wrong thing is counted */
    var counted = function (text) { var r = /\b(?:number of|how many) ([a-z]+)/g, n, out = {}; while ((n = r.exec(text)) !== null) out[stemWord(n[1])] = true; return out; };
    var want = counted(scheme), got = Object.keys(counted(said));
    if (Object.keys(want).length && got.length && got.every(function (g) { return !want[g] && /^(?:manag|manager|level|layer|supervisor)$/.test(g); })) return "This counts the wrong thing.";
    return "";
  }
  function checkKnowledgePoints(answerText, points, modelAnswer) {
    var norm = normalizeText(answerText);
    var words = norm.split(/\s+/).map(function (w) { return w.replace(/[^a-z0-9]/g, ""); }).filter(function (w) { return w.length >= 3; });
    var wordSet = lowerArr(words);
    function hasConcept(w) {
      var clean = String(w).replace(/[^a-z0-9]/g, "");
      if (!clean || clean.length < 3) return false;
      if (wordSet[clean.toLowerCase()]) return true;
      if (clean.length >= 5) {
        var stem = clean.charAt(clean.length - 1) === "s" ? clean.slice(0, -1) : clean;
        if (includes(norm, stem.toLowerCase())) return true;
      }
      /* Light verb/noun suffix tolerance ("financing" ~ "finance",
       * "motivating" ~ "motivate"): the stem must still be 4+ letters. */
      if (clean.length >= 6) {
        var root = clean.replace(/(?:ing|ed|es|ion)$/, "");
        if (root.length >= 4 && includes(norm, root.toLowerCase())) return true;
      }
      return false;
    }
    var matched = [], valid = (points || []).filter(function (p) { return p && String(p).trim(); });
    for (var i = 0; i < valid.length; i++) {
      var branches = String(valid[i]).toLowerCase().split(/[\/;]+/).map(function (t) { return t.trim(); }).filter(function (t) { return t.length >= 3; });
      var ok = false;
      for (var b = 0; b < branches.length && !ok; b++) {
        /* Function words in the scheme's own wording ("you need to ...",
         * "what is ...") are not content that a candidate must echo. */
        var FN_WORDS = lowerArr(["you", "your", "we", "our", "its", "it", "to", "of", "in", "on", "at",
          "by", "or", "as", "is", "are", "be", "do", "does", "an", "who", "whom", "for", "from", "will", "can"]);
        var branchWords = branches[b].replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(function (w) { return w.length >= 3 && !GENERIC_FILLER[w] && !FN_WORDS[w]; });
        if (!branchWords.length) {
          /* An all-generic branch ("low cost", "higher sales") only matches as
           * the same phrase, not as two common words anywhere in the answer. */
          var rawPhrase = branches[b].replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
          ok = rawPhrase.length >= 3 && hasTerm(norm, rawPhrase);
        } else {
          var hits = 0;
          for (var w = 0; w < branchWords.length; w++) { if (hasConcept(branchWords[w])) hits++; }
          ok = hits >= (branchWords.length <= 2 ? branchWords.length : Math.ceil(branchWords.length * 0.6));
        }
        /* Paraphrase tolerance (Part 2.2): >=60% of a scheme point's stemmed /
         * synonym content words (min 2) inside ONE paragraph of the answer.
         * The strict match above still wins whenever it applies. */
        if (!ok && branchWords.length >= 2) {
          var pointWords = uniq(branchWords.map(stemWord));
          var paraList = splitSentences(answerText);
          for (var pi2 = 0; pi2 < paraList.length && !ok; pi2++) {
            var localWords = lowerArr(normalizeText(paraList[pi2]).split(/\s+/).map(stemWord));
            var localHits = 0;
            for (var pwi = 0; pwi < pointWords.length; pwi++) {
              if (localWords[pointWords[pwi]] || synonymHit(localWords, pointWords[pwi])) localHits++;
            }
            if (localHits >= Math.ceil(pointWords.length * 0.6)) ok = true;
          }
        }
      }
      if (ok) matched.push(valid[i]);
    }
    var domain = [], ratio = 0;
    if (modelAnswer) {
      var modelClean = stripAoAnnotations(modelAnswer).toLowerCase();
      domain = uniq(modelClean.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(function (w) { return w.length >= 4 && !GENERIC_FILLER[w]; }));
      if (domain.length) {
        var hits = 0;
        for (var d = 0; d < domain.length; d++) { if (hasConcept(domain[d])) hits++; }
        ratio = hits / domain.length;
      }
    }
    return { matchedCount: matched.length, matchedPoints: matched, domainOverlap: Math.round(ratio * domain.length), ratio: ratio };
  }

  function isVagueFiller(answer) {
    var lower = String(answer || "").toLowerCase().trim();
    if (!lower) return true;
    var words = lower.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
    if (!words.length) return true;
    var specific = words.filter(function (w) { return w.length >= 4 && !GENERIC_FILLER[w] && !VAGUE_EXTRA[w]; });
    if (specific.length >= 2) return false;
    if (words.length <= 4 && specific.length >= 1 && countSyllabusTerms(lower) >= 1) return false;
    return true;
  }

  function looksLikeKnowledgePoint(text) {
    var trimmed = String(text || "").trim();
    if (!trimmed || isVagueFiller(trimmed)) return false;
    var lower = trimmed.toLowerCase();
    for (var i = 0; i < SYLLABUS_TERMS.length; i++) { if (hasTerm(lower, SYLLABUS_TERMS[i])) return true; }
    var words = lower.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
    var content = words.filter(function (w) { return w.length >= 4 && !GENERIC_FILLER[w] && !LIGHT_ACTION[w]; });
    if (!content.length) return false;
    if (/\b(?:benefit|benefits|advantage|advantages|drawback|drawbacks|disadvantage|disadvantages|reason|reasons|purpose|aim|objective|importance|role|function|feature|characteristic|method|way|type|example|effect|impact|result|definition|meaning)\b/i.test(lower)) return true;
    if (/\b(?:is|are|means|refers\s+to|involves|consists\s+of|includes|allows|enables|provides|offers|creates|generates|leads\s+to|results\s+in|helps|prevents|reduces|increases|improves|keeps|owns|controls|shares|retains|earns|receives|pays|sells|produces|employs)\b/i.test(lower) && content.length >= 2) return true;
    return false;
  }

  /* ================================================================ */
  /* AO2 case-context detection                                        */
  /* ================================================================ */

  function isCompanyToken(tok) {
    var t = String(tok).trim();
    if (/^[A-Z][a-z]+[A-Z][A-Za-z0-9]*$/.test(t)) return true;
    if (/^[A-Z]{2,6}$/.test(t) && !/^(?:PLC|LTD|GDP|ROI|ROCE|ARR|NPV|USP|TQM|JIT|CEO|CFO|CSR|SWOT|PEST|USD|EUR|GBP|CIE|USA|UK|EU|IT|AI|HR|AO1|AO2|AO3|AO4)$/.test(t)) return true;
    return false;
  }

  function metricSignature(phrase) {
    var s = String(phrase).toLowerCase();
    var m = s.match(/(?:[$£€]\s*)?(\d[\d,]*(?:\.\d+)?)\s*(million|billion|bn|m|k)\b/);
    if (m) return "scaled:" + m[1].replace(/,/g, "") + m[2].charAt(0);
    m = s.match(/[$£€]\s*(\d[\d,]*(?:\.\d+)?)/);
    if (m) return "curr:" + m[1].replace(/,/g, "");
    m = s.match(/(\d+(?:\.\d+)?)%/);
    if (m) return "pct:" + m[1] + "%";
    return null;
  }

  function extractCaseFacts(caseContext) {
    if (!caseContext) return [];
    var text = String(caseContext);
    var facts = [];
    function add(v) { var s = String(v).replace(/\s+/g, " ").trim(); if (s.length >= 2) facts.push(s); }
    asArray(text.match(/[$£€]\s*\d[\d,]*(?:\.\d+)?(?:\s*(?:million|billion|bn|m|k))?(?![A-Za-z0-9_])/gi)).forEach(add);
    asArray(text.match(/\d[\d,]*(?:\.\d+)?\s*(?:million|billion)/gi)).forEach(add);
    asArray(text.match(/\b\d+(?:\.\d+)?%/g)).forEach(add);
    asArray(text.match(/\b\d+(?:\.\d+)?:\d+(?:\.\d+)?\b/g)).forEach(add);
    asArray(text.match(/\b\d{1,3}(?:,\d{3})+(?:\.\d+)?\b/g)).forEach(add);
    /* Decimal case figures ("1.9 faults per charger", "4.4% defects" handled above). */
    asArray(text.match(/\b\d+\.\d+\b(?!\s*%)/g)).forEach(add);
    /* Plain case quantities ("250 to 400 pairs", "480 buyers"); not years. */
    asArray(text.replace(/[$£€]?\d[\d,]*\.?\d*\s*%?/g, function (m) { return /^\d{3,}$/.test(m.trim()) ? m : " "; })
      .match(/\b\d{3,}\b/g)).forEach(function (n) { if (!/^(?:19|20)\d\d$/.test(n)) add(n); });
    asArray(text.toLowerCase().match(/\b[a-z]{3,}-[a-z]{3,}\b/g)).forEach(function (h) { if (!GENERIC_FILLER[h]) add(h); });
    asArray(text.toLowerCase().match(/\b[a-z]{3,}\b/g)).forEach(function (w) { if (CONCRETE_CASE_NOUNS[w]) add(w); });
    return facts;
  }

  /* Cambridge 0264 application is not a number hunt. The published mark
   * scheme's own [app] points include qualitative case facts ("when making
   * chocolate", "whether to proceed with the horizontal integration", "gold",
   * "primary sector business", "HLC's reputation"). A curated case keyword
   * (valid_app_words / the scheme's application list) is authoritative: it is
   * already a fact about THIS case, so it stays in the target list even when
   * it is a single word or a phrase with no figure. Generic syllabus terms
   * that were not curated are still filtered out. */
  function getActiveAppWords(valid, caseContext, ao2Max) {
    if (ao2Max === 0) return [];
    var out = [], curatedSet = {};
    var sigs = {};
    var curated = (valid || []).map(function (w) { return String(w).trim(); }).filter(function (w) { return w && !isCompanyToken(w); });
    for (var i = 0; i < curated.length; i++) {
      var key = curated[i].toLowerCase();
      curatedSet[key] = true;
      if (indexOf(out.map(function (x) { return x.toLowerCase(); }), key) === -1) {
        out.push(curated[i]);
        var sig = metricSignature(curated[i]); if (sig) sigs[sig] = true;
      }
    }
    var facts = extractCaseFacts(caseContext);
    for (var f = 0; f < facts.length; f++) {
      var fKey = facts[f].toLowerCase();
      var fSig = metricSignature(facts[f]);
      var seen = false;
      for (var o = 0; o < out.length; o++) { if (out[o].toLowerCase() === fKey) { seen = true; break; } }
      if (seen || (fSig && sigs[fSig])) continue;
      out.push(facts[f]); if (fSig) sigs[fSig] = true;
    }
    /* Qualitative case nouns from the stem ("chocolate", "factory", "mines")
     * are application when the student makes them their own point. They are
     * added only when there is no curated qualitative word already, so the
     * published scheme's wording stays in charge. */
    var stem = String(caseContext || "").toLowerCase();
    var noun = stem.match(/\b[a-z]{4,}\b/g) || [];
    for (var n = 0; n < noun.length; n++) {
      if (!CONCRETE_CASE_NOUNS[noun[n]] || isGenericAppWord(noun[n])) continue;
      if (curatedSet[noun[n]] || indexOf(out.map(function (x) { return x.toLowerCase(); }), noun[n]) !== -1) continue;
      out.push(noun[n]);
    }
    /* A student writing in their own words names the case's products and
     * people with ordinary synonyms ("loaves", "pastries", "shoppers",
     * "reward scheme"). Carry those across so genuine prose with no exact
     * case wording is still application to THIS case. */
    var CASE_SYNONYM_GROUPS = [
      ["bread", "loaf", "loaves"],
      ["cake", "cakes", "pastry", "pastries"],
      ["sandwich", "sandwiches", "filled roll", "filled rolls"],
      ["customer", "customers", "shopper", "shoppers", "consumer", "consumers", "buyer", "buyers", "patron", "patrons"],
      ["loyalty card", "loyalty scheme", "reward scheme", "reward card", "rewards scheme"],
      ["shop", "shops", "store", "stores", "outlet", "outlets", "branch", "branches"],
      ["staff", "employees", "workers", "workforce"],
      ["fresh", "fresher", "freshness"]
    ];
    var loweredOut = lowerArr(out.map(function (w) { return String(w).toLowerCase(); }));
    var expanded = [];
    for (var cg = 0; cg < CASE_SYNONYM_GROUPS.length; cg++) {
      var grp = CASE_SYNONYM_GROUPS[cg], present = false;
      for (var gm = 0; gm < grp.length; gm++) {
        var member = grp[gm], memberStem = stemWord(member);
        for (var oi2 = 0; oi2 < out.length; oi2++) {
          var ow = String(out[oi2]).toLowerCase();
          if (ow === member || stemWord(ow) === memberStem) { present = true; break; }
        }
        if (present) break;
      }
      if (!present) continue;
      for (var gm2 = 0; gm2 < grp.length; gm2++) {
        if (!loweredOut[grp[gm2]] && !isGenericAppWord(grp[gm2]) && !isCompanyToken(grp[gm2])) expanded.push(grp[gm2]);
      }
    }
    for (var ex = 0; ex < expanded.length; ex++) {
      var exl = expanded[ex].toLowerCase();
      var dup = false;
      for (var oi3 = 0; oi3 < out.length; oi3++) { if (String(out[oi3]).toLowerCase() === exl) { dup = true; break; } }
      if (!dup) {
        out.push(expanded[ex]);
        /* A synonym of a curated case word is itself a fact about this case
         * ("loaves" for the case's "bread"), so it is not dropped by the
         * numeric-only filter below. */
        curatedSet[exl] = true;
      }
    }
    /* Curated words outrank the numeric-only filter; everything else must
     * still be a case-specific fact rather than a bare syllabus term. */
    var specific = out.filter(function (w) {
      return curatedSet[String(w).toLowerCase()] || (!isGenericAppWord(w) && isSpecificCaseFact(w));
    });
    return specific.length ? specific : out;
  }
  var GENERIC_APP_WORDS = lowerArr(["non-current", "long-term", "short-term", "full-time", "part-time", "on-the-job",
    "off-the-job", "cost-plus", "break-even", "self-employed", "e-commerce", "after-sales", "high-quality", "low-cost",
    "well-known", "decision-making", "day-to-day", "year-end", "face-to-face", "word-of-mouth", "current assets",
    "current liabilities", "share capital", "ordinary shares", "shares", "loan", "interest", "liabilities", "overheads", "automated", "machinery", "machine", "machines", "delivery", "electric"]);
  function isGenericAppWord(w) {
    var l = String(w || "").toLowerCase().trim();
    if (!l || /\d/.test(l)) return false;
    if (GENERIC_APP_WORDS[l]) return true;
    for (var i = 0; i < SYLLABUS_TERMS.length; i++) { if (SYLLABUS_TERMS[i] === l) return true; }
    return false;
  }

  /* Numeric spellings a student may use for the same case figure:
   * "14.0%" / "14%" / "14 per cent", "£13.40" / "£13.4",
   * "£700,000" / "£700k" / "£0.7m" / "700,000". The same amount written a
   * different way is still the case's figure. */
  function numericCore(raw) {
    var s = String(raw || "");
    if (s.indexOf(".") !== -1) {
      var p = s.split(".");
      var frac = p[1].replace(/0+$/, "");
      if (frac) return p[0] + "\\." + frac + "0*";
      return p[0] + "(?:\\.0+)?";
    }
    return s;
  }
  function commaDigits(raw) {
    var s = String(raw || "").replace(/,/g, "");
    if (s.length <= 3) return s;
    var first = s.length % 3 || 3, out = s.slice(0, first);
    for (var i = first; i < s.length; i += 3) out += ",?" + s.slice(i, i + 3);
    return out;
  }
  var NUM_END = "(?![\\d]|[.,]\\d|\\s*%)";
  function amountAlternatives(raw, value) {
    var alts = [], seen = {};
    function add(pat, boundary) {
      var full = pat + (boundary || NUM_END);
      if (pat && !seen[full]) { seen[full] = true; alts.push(full); }
    }
    var noComma = String(raw).replace(/,/g, "");
    if (noComma.indexOf(".") !== -1) add(numericCore(noComma));
    else add(commaDigits(noComma));
    if (isFinite(value) && Math.round(value) === value) {
      var whole = String(Math.round(value));
      if (whole.length >= 4) add(commaDigits(whole));
      if (Math.abs(value) >= 1000) {
        var k = value / 1000;
        if (Math.abs(k - Math.round(k)) < 1e-9) add(String(Math.round(k)) + "\\s*k", "(?![a-z0-9])");
        var m = value / 1e6;
        if (Math.abs(m * 10 - Math.round(m * 10)) < 1e-9) {
          var ms = String(Math.round(m * 10) / 10).replace(/\.0$/, "");
          add(ms.replace(".", "\\.") + "0*\\s*(?:m|million)", "(?![a-z0-9])");
        }
      }
    }
    return alts;
  }
  function keywordRegex(kw) {
    var t = String(kw).trim();
    if (!t) return null;
    /* Percentages: exact value, trailing-zero tolerant, any common spelling. */
    if (/^\d+(?:\.\d+)?%$/.test(t)) {
      var pct = numericCore(t.replace("%", ""));
      return new RegExp("(?:^|[^\\d.])" + pct + "\\s*(?:%|per\\s*cent|percent|pct)(?![a-z])", "i");
    }
    /* Money / quantities, with or without a currency symbol, scaled or
     * written out in full ("£1.2 million" = "£1,200,000"). */
    var money = t.match(/^([$£€])?\s*(\d[\d,]*(?:\.\d+)?)\s*(million|billion|bn|m|k)?$/i);
    if (money) {
      var unit = (money[3] || "").toLowerCase();
      var mult = /^(?:million|m)$/.test(unit) ? 1e6 : /^(?:billion|bn)$/.test(unit) ? 1e9 : unit === "k" ? 1e3 : 1;
      var value = parseFloat(money[2].replace(/,/g, "")) * mult;
      var alts = [];
      if (unit) {
        /* A scaled fact ("£1.2 million") matches the same scale written any
         * way ("£1.2m", "£1.20 million"), but not a different case's
         * written-out amount that merely happens to be the same value. */
        var unitPat = /^(?:million|m)$/.test(unit) ? "(?:million|m)" : /^(?:billion|bn)$/.test(unit) ? "(?:billion|bn)" : "k";
        alts.push(numericCore(String(money[2]).replace(/,/g, "")) + "\\s*" + unitPat + "(?![a-z0-9])");
      } else {
        alts = amountAlternatives(money[2], value);
      }
      return new RegExp("(?:^|[^\\d.,])(?:[$£€]\\s*)?(?:" + alts.join("|") + ")", "i");
    }
    var parts = t.split(/\s+/);
    var pats = [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (/\d/.test(p)) { pats.push(escapeRegExp(p).replace(/,/g, ",?") + (/\d$/.test(p) ? NUM_END : "")); continue; }
      p = p.replace(/[^A-Za-z-]/g, "");
      if (!p) continue;
      if (p.length >= 4) {
        var pl = p.toLowerCase();
        if (/ies$/.test(pl)) pats.push(escapeRegExp(p.slice(0, -3)) + "(?:y|ies)");
        else if (/y$/.test(pl) && !/[aeiou]y$/.test(pl)) pats.push(escapeRegExp(p.slice(0, -1)) + "(?:y|ies)");
        else if (/s$/.test(pl) && !/ss$/.test(pl)) pats.push(escapeRegExp(p.slice(0, -1)) + "s?");
        else pats.push(escapeRegExp(p) + "(?:s|es)?");
      } else pats.push(escapeRegExp(p));
    }
    return pats.length ? new RegExp("\\b" + pats.join("\\s+") + "\\b", "i") : null;
  }

  function detectCaseContext(text, active) {
    var words = active || [];
    if (!words.length) return { passed: true, found: [] };
    var src = String(text == null ? "" : text);
    var found = [], seen = {};
    /* Record what the STUDENT wrote, not the case-stem spelling: if the
     * answer says "9000" the evidence is "9000", never "£9,000". A figure
     * already recorded is the same point and is not recorded again. */
    function record(matched) {
      var quote = exactSpan(src, trimFact(matched)) || trimFact(matched);
      if (!quote) return;
      var sig = factSignature(quote) || normalizeText(quote).trim();
      if (!sig || seen[sig]) return;
      seen[sig] = true;
      found.push(quote);
    }
    for (var i = 0; i < words.length; i++) {
      var re = keywordRegex(words[i]);
      var hit = re ? src.match(re) : null;
      if (hit) { record(hit[0]); continue; }
      var nums = String(words[i]).match(/[$£€]\s*\d[\d,]*(?:\.\d+)?(?:k|m|million)?|\d+(?:\.\d+)?%|\b\d[\d,]*(?:\.\d+)?\s*(?:million|billion)\b/gi) || [];
      for (var n = 0; n < nums.length; n++) {
        var nre = keywordRegex(nums[n]);
        var nhit = nre ? src.match(nre) : null;
        if (nhit) { record(nhit[0]); break; }
      }
    }
    return { passed: found.length > 0, found: found };
  }

  /* The business's own name(s) in the case: the full name given before an
   * acronym ("Lumen River Cruises (LCU)") and the proper name a Paper 1 stem
   * opens with ("TimberCraft is a sole trader..."). Using the business's
   * name in a point applies that point to this case. */
  var ENTITY_STOP = lowerArr(["the", "and", "for", "but", "not", "all", "new", "may", "can", "has", "are", "was", "were",
    "with", "from", "this", "that", "their", "its", "appendix", "figure", "table", "source", "extract", "unit", "paper",
    "question", "answer", "total", "gross", "net", "yes", "no", "per", "year", "month", "week", "day", "case", "study",
    "plc", "ltd", "llp", "inc", "limited", "company", "business", "a", "an", "it", "they", "we", "you"]);
  function extractCaseEntities(caseContext) {
    var text = String(caseContext || "");
    if (!text) return [];
    var out = [], seen = {};
    function add(name) {
      var n = String(name || "").replace(/\s+/g, " ").trim();
      if (n.length < 2) return;
      var key = n.toLowerCase();
      if (seen[key] || ENTITY_STOP[key]) return;
      seen[key] = true;
      out.push(n);
    }
    var reName = /\b([A-Z][A-Za-z&'.-]*(?:\s+[A-Z][A-Za-z&'.-]*){0,4})\s*(?:plc|ltd|llp|inc)?\s*\(([A-Z]{2,6})\)/g;
    var m;
    while ((m = reName.exec(text))) { add(m[1]); add(m[2]); }
    var firstLine = text.split(/\n/)[0] || "";
    var lead = firstLine.match(/^\s*([A-Z][A-Za-z&'.-]*(?:\s+[A-Z][A-Za-z&'.-]*){0,3})(?:\s+(?:plc|ltd|llp|inc|limited))?\s+(?:is|are|was|were|has|have|operates|runs|sells|makes|produces|plans|wants|needs|employs|owns)\b/);
    if (lead) add(lead[1]);
    return out;
  }
  function caseEntityRegex(entities) {
    if (!entities || !entities.length) return null;
    var parts = [];
    for (var i = 0; i < entities.length; i++) {
      parts.push(escapeRegExp(entities[i]).replace(/\s+/g, "\\s+"));
    }
    return new RegExp("(?<![A-Za-z0-9])(?:" + parts.join("|") + ")(?:'s|’s)?(?![A-Za-z0-9])", "i");
  }

  /* The specific changes a case (or its question) names: "base interest
   * rate", "minimum wage", "marine fuel and port charges". Used so a student
   * who names the case's changes in their own words still applies the case;
   * it only counts when the sentence also ties them to the business. */
  var CHANGE_TERM_STOP = lowerArr(["evaluate", "explain", "discuss", "analyse", "analyze", "assess", "consider", "using",
    "how", "which", "do", "you", "think", "justify", "answer", "describe", "outline", "state", "identify", "calculate",
    "affect", "affects", "impact", "impacts", "mean", "means", "lead", "leads", "cause", "causes", "help", "helps",
    "change", "changes", "the", "a", "an", "its", "their", "this", "that", "these", "those", "will", "would", "has",
    "have", "had", "is", "are", "was", "were", "to", "by", "from", "of", "at", "in", "on", "for", "with", "and", "or",
    "as", "than", "then", "who", "when", "while", "been", "being", "also", "new", "plan", "plans", "planned", "it",
    "they", "there", "can", "could", "may", "might", "must", "should", "not", "no", "more", "most", "less", "least",
    "over", "under", "about", "around", "into", "onto", "per"]);
  function cleanChangePhrase(raw) {
    var p = String(raw || "").toLowerCase().replace(/[^a-z\s-]/g, " ").replace(/\s+/g, " ").trim();
    p = p.replace(/\s+(?:from|by|to|at|of|for|on|with|that|which|while|where|when|after|before|over|under|per|affect|affects|impact|impacts|mean|means|lead|leads|cause|causes|help|helps|change|changes)\b.*$/, "").trim();
    p = p.replace(/^(?:evaluate|explain|discuss|analyse|analyze|assess|consider|using|how|which|do|you|think|justify|describe|outline|state|identify|calculate)\s+(?:how\s+|the\s+|a\s+|an\s+)?/, "").trim();
    var words = p.split(/\s+/).filter(function (w) { return w && w.length >= 3 && !CHANGE_TERM_STOP[w]; });
    if (words.length < 2 || words.length > 6) return "";
    return words.join(" ");
  }
  function extractChangeTerms(text) {
    var out = [], seen = {};
    var CHANGE_BEFORE = /(?:the\s+|a\s+|an\s+|its\s+|their\s+)?([a-z][a-z-]*(?:\s+(?:and\s+)?[a-z][a-z-]*){0,5})\s+(?:will\s+|would\s+|has\s+|have\s+|had\s+|is\s+|are\s+|was\s+|were\s+|to\s+)?(?:rise|rises|rose|risen|rising|increase[sd]?|increasing|fall|falls|fell|fallen|falling|drop(?:s|ped)?|grow(?:s|ing)?|grew|grown|cut[s]?|jump(?:s|ed)?|climb(?:s|ed)?|surge[sd]?)\b/g;
    var CHANGE_AFTER = /\b(?:raised|raise[sd]?|cut|cuts|reduced|reduce[sd]?|introduced|introduce[sd]?|launched|launch(?:ed|es)?|banned|ban(?:s|ned)?|lowered|lower(?:s|ed)?|hiked|hike[sd]?|increased|increase[sd]?)\s+(?:the\s+|a\s+|an\s+|its\s+|their\s+)?([a-z][a-z-]*(?:\s+(?:and\s+)?[a-z][a-z-]*){0,5})/g;
    var CHANGE_IN = /\b(?:rise|risen|rising|increase[sd]?|increasing|fall|fallen|falling|cut|cuts|drop|dropped|growth|reduction|decline|declined)\s+(?:of\s+[\d.,]+\s*(?:%|per\s*cent|percent)?\s+)?in\s+(?:the\s+|a\s+|an\s+|its\s+|their\s+)?([a-z][a-z-]*(?:\s+(?:and\s+)?[a-z][a-z-]*){0,5})/g;
    var sents = String(text || "").split(/[.!?]\s+|\n+/);
    for (var i = 0; i < sents.length; i++) {
      if (!/\d/.test(sents[i])) continue;
      var s = sents[i].toLowerCase(), m;
      function add(raw) {
        var p = cleanChangePhrase(raw);
        if (p && !seen[p]) { seen[p] = true; out.push(p); }
      }
      CHANGE_BEFORE.lastIndex = 0;
      while ((m = CHANGE_BEFORE.exec(s))) add(m[1]);
      CHANGE_AFTER.lastIndex = 0;
      while ((m = CHANGE_AFTER.exec(s))) add(m[1]);
      CHANGE_IN.lastIndex = 0;
      while ((m = CHANGE_IN.exec(s))) add(m[1]);
    }
    return out;
  }
  function changeTermCovered(text, term) {
    var words = String(term || "").toLowerCase().split(/\s+/).filter(function (w) { return w.length >= 3 && !CHANGE_TERM_STOP[w]; });
    if (!words.length) return false;
    var lower = normalizeText(text);
    var set = lowerArr(lower.split(/\s+/).map(stemWord));
    var hits = 0;
    for (var i = 0; i < words.length; i++) {
      var st = stemWord(words[i]);
      if (set[st] || hasTerm(lower, words[i]) || synonymHit(set, st)) hits++;
    }
    var need = words.length <= 2 ? 1 : Math.ceil(words.length * 0.6);
    return hits >= need;
  }
  function changeTermWord(sentence, term) {
    var words = String(term || "").toLowerCase().split(/\s+/).filter(function (w) { return w.length >= 3 && !CHANGE_TERM_STOP[w]; });
    var s = String(sentence || "");
    for (var i = 0; i < words.length; i++) {
      var base = words[i].replace(/(?:ing|ed|es|s)$/, "");
      if (base.length < 3) base = words[i];
      var m = s.match(new RegExp("(?<![A-Za-z0-9])" + escapeRegExp(base) + "[a-z]*(?![A-Za-z0-9])", "i"));
      if (m) return m[0];
    }
    return "";
  }
  /* Answer-level application check: case figures/phrases, the business's own
   * name, and the case's named changes tied to the business. */
  function detectCaseApplication(text, effective, entities, entityRe, changeTerms) {
    var base = detectCaseContext(text, effective);
    var found = base.found.slice(), seen = {};
    for (var i = 0; i < found.length; i++) seen[factSignature(found[i]) || normalizeText(found[i]).trim()] = true;
    function add(q) {
      if (!q) return;
      var sig = factSignature(q) || normalizeText(q).trim();
      if (!sig || seen[sig]) return;
      seen[sig] = true;
      found.push(q);
    }
    if (entityRe) {
      var em = String(text || "").match(entityRe);
      if (em) add(exactSpan(text, em[0]) || trimFact(em[0]));
    }
    if (changeTerms && changeTerms.length) {
      var sents = splitSentences(String(text || ""));
      for (var s = 0; s < sents.length; s++) {
        var sent = sents[s];
        var tied = (entityRe && entityRe.test(sent)) || detectCaseContext(sent, effective).found.some(function (f) { return /\d/.test(f); });
        if (!tied) continue;
        for (var c = 0; c < changeTerms.length; c++) {
          if (!changeTermCovered(sent, changeTerms[c])) continue;
          var w = changeTermWord(sent, changeTerms[c]);
          if (w) add(exactSpan(sent, w) || w);
        }
      }
    }
    return { passed: found.length > 0, found: found };
  }

  /* ================================================================ */
  /* AO3 analysis helpers                                              */
  /* ================================================================ */

  function hasStrictCausalLink(text) {
    for (var i = 0; i < STRICT_CAUSAL_RE.length; i++) { if (STRICT_CAUSAL_RE[i].test(text)) return true; }
    return false;
  }

  function consequenceHits(lower) {
    var hits = [];
    for (var i = 0; i < CONSEQUENCE_TERMS.length; i++) { if (hasTerm(lower, CONSEQUENCE_TERMS[i])) hits.push(CONSEQUENCE_TERMS[i]); }
    return hits;
  }

  function hasClearBusinessConsequenceChain(text) {
    var trimmed = String(text || "").trim();
    if (!trimmed) return { passed: false, reason: "no-causal-link" };
    var lower = trimmed.toLowerCase();
    var sentences = splitSentences(trimmed);
    var nonCausal = sentences.filter(function (s) { return !hasStrictCausalLink(s.toLowerCase()); });
    var allHits = consequenceHits(lower);
    for (var i = 0; i < sentences.length; i++) {
      var sLower = sentences[i].toLowerCase();
      if (!hasStrictCausalLink(sLower)) continue;
      var hits = consequenceHits(sLower);
      if (!hits.length) continue;
      var novel = hits.filter(function (h) {
        for (var n = 0; n < nonCausal.length; n++) { if (hasTerm(nonCausal[n].toLowerCase(), h)) return false; }
        return true;
      });
      if (!novel.length) continue;
      var mechanisms = 0;
      for (var m = 0; m < SYLLABUS_TERMS.length; m++) {
        var term = SYLLABUS_TERMS[m];
        if (indexOf(hits.map(function (h) { return h.toLowerCase(); }), term) !== -1) continue;
        if (hasTerm(sLower, term)) mechanisms++;
      }
      if (mechanisms >= 1 || hits.length >= 2) return { passed: true, reason: "ok", consequence: novel[0] };
      /* A developed causal sentence in ordinary words ("Since it only has
       * $70,000 cash, avoiding repayments would reduce cash flow pressure")
       * is analysis: a cause, a link and a NEW business consequence. */
      if (wc(sentences[i]) >= 8 && (/\d/.test(sentences[i]) || topicLikeCause(sLower))) return { passed: true, reason: "ok", consequence: novel[0] };
    }
    var scan = scanCausalChains(trimmed);
    if (scan.validatedChains >= 1 && allHits.length > 0) return { passed: true, reason: "ok", consequence: allHits[0] };
    if (!hasStrictCausalLink(lower)) return { passed: false, reason: "no-causal-link" };
    if (!allHits.length) return { passed: false, reason: "no-business-consequence" };
    return { passed: false, reason: "restatement-only" };
  }

  /* The sentence names what causes the effect (a business action or term),
   * not only connectives: at least two content words beyond the consequence. */
  function topicLikeCause(lower) {
    var words = String(lower || "").replace(/[^a-z\s-]/g, " ").split(/\s+/).filter(function (w) {
      return w.length >= 5 && !GENERIC_FILLER[w] && !LIGHT_ACTION[w] && !RELEVANCE_STOP[stemWord(w)];
    });
    return uniq(words).length >= 3;
  }

  function scanCausalAnalysis(text) {
    var lower = String(text || "").toLowerCase();
    var chains = [];
    for (var i = 0; i < STRONG_CAUSAL_CHAINS.length; i++) { if (includes(lower, STRONG_CAUSAL_CHAINS[i])) chains.push(STRONG_CAUSAL_CHAINS[i]); }
    /* AO3 connectives from the original highlight bank (AOHighlightViewer.tsx:19-64). */
    for (var ac = 0; ac < ANALYSIS_CONNECTIVES.length; ac++) {
      if (includes(lower, ANALYSIS_CONNECTIVES[ac]) && indexOf(chains, ANALYSIS_CONNECTIVES[ac]) === -1) chains.push(ANALYSIS_CONNECTIVES[ac]);
    }
    var basic = 0;
    for (var b = 0; b < BASIC_REASONS.length; b++) {
      var re = new RegExp("\\b" + BASIC_REASONS[b].replace(/\s+/g, "\\s+") + "\\b", "i");
      if (re.test(lower)) basic++;
    }
    return { strongChains: chains.length, basicReasons: basic, matched: chains };
  }

  function scanCausalChains(answer) {
    var paras = splitEssayParagraphs(answer);
    var validated = 0, single = 0, matched = [];
    var contrastStart = /^(?:however|on the other hand|conversely|nevertheless|in contrast|alternatively|still|yet)\b/i;
    for (var p = 0; p < paras.length; p++) {
      var sentences = splitSentences(paras[p]);
      var consumed = {};
      for (var i = 0; i < sentences.length - 1; i++) {
        if (consumed[i] || consumed[i + 1] || contrastStart.test(sentences[i + 1])) continue;
        var s1 = sentences[i].toLowerCase(), s2 = sentences[i + 1].toLowerCase();
        var c1 = hasStrictCausalLink(s1) || scanCausalAnalysis(s1).strongChains > 0;
        var c2 = hasStrictCausalLink(s2) || scanCausalAnalysis(s2).strongChains > 0;
        var o1 = consequenceHits(s1), o2 = consequenceHits(s2);
        if (c1 && c2 && (o1.length || o2.length)) {
          validated++; consumed[i] = consumed[i + 1] = true;
          matched.push(scanCausalAnalysis(s1).matched[0] || scanCausalAnalysis(s2).matched[0] || "causal link");
        }
      }
      for (var j = 0; j < sentences.length; j++) {
        if (consumed[j]) continue;
        var s = sentences[j].toLowerCase();
        var chain = scanCausalAnalysis(s);
        var hits = consequenceHits(s);
        if (wc(sentences[j]) >= 10 && chain.strongChains >= 2 && hits.length >= 1) {
          validated++; if (chain.matched[0]) matched.push(chain.matched[0]);
        } else if (wc(sentences[j]) >= 5 && (chain.strongChains >= 1 || chain.basicReasons >= 1) && hits.length >= 1) {
          single++; if (chain.matched[0]) matched.push(chain.matched[0]);
        }
      }
    }
    return { validatedChains: validated, singleStepReasons: single, matched: uniq(matched) };
  }

  function hasAo3Guardrail(answer) {
    var lower = String(answer || "").toLowerCase();
    var connective = /\b(?:because|since|therefore|which leads to|this leads to|leading to|resulting in|results in|so that|as a result|consequently|this means|which means|meaning that|could reduce|could cause|making it|increases?|reduces?|lowers?|raises?|improves?|prevents?|avoids?|ensures?|enables?|allows?|helps?|thereby)\b/i.test(lower) ||
      hasStrictCausalLink(lower);
    var mechanism = false;
    for (var i = 0; i < SYLLABUS_TERMS.length; i++) { if (hasTerm(lower, SYLLABUS_TERMS[i])) { mechanism = true; break; } }
    if (!mechanism) { var hits = consequenceHits(lower); mechanism = hits.length > 0; }
    return { passed: connective && mechanism };
  }

  /* ================================================================ */
  /* AO4 evaluation helpers                                            */
  /* ================================================================ */

  function scanEvaluationKeywords(answer) {
    var lower = String(answer || "").toLowerCase();
    var found = [], judgment = 0, qualifier = 0;
    for (var i = 0; i < EVAL_JUDGMENT.length; i++) { if (includes(lower, EVAL_JUDGMENT[i])) { found.push(EVAL_JUDGMENT[i]); judgment++; } }
    for (var q = 0; q < EVAL_QUALIFIER.length; q++) { if (includes(lower, EVAL_QUALIFIER[q])) { found.push(EVAL_QUALIFIER[q]); qualifier++; } }
    /* AO4 connectives from the original highlight bank (AOHighlightViewer.tsx:67-108). */
    for (var ec = 0; ec < EVALUATION_CONNECTIVES.length; ec++) {
      if (includes(lower, EVALUATION_CONNECTIVES[ec])) {
        if (indexOf(found, EVALUATION_CONNECTIVES[ec]) === -1) found.push(EVALUATION_CONNECTIVES[ec]);
        if (/^(?:weighing|short run|long run|in the short|in the long|despite this|on the other hand|in contrast|although|however|depends)/.test(EVALUATION_CONNECTIVES[ec])) qualifier++;
        else judgment++;
      }
    }
    return { passed: judgment > 0 || qualifier > 0, found: uniq(found), judgmentCount: judgment, qualifierCount: qualifier };
  }

  function extractFinalParagraph(answer) {
    var hasBlankParagraphs = /\n\s*\n/.test(String(answer || ""));
    var paras = hasBlankParagraphs ? splitEssayParagraphs(answer) : [String(answer || "").replace(/\n+/g, " ").trim()];
    if (paras.length >= 2) return paras[paras.length - 1];
    var single = paras[0] || "";
    if (!single) return "";
    var sentences = single.split(/[.!?]\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (sentences.length <= 1) return single;
    var start = Math.max(1, Math.floor(sentences.length * 0.45));
    for (var i = sentences.length - 1; i >= start; i--) {
      if (/^(?:recommendation|conclusion|in conclusion|to conclude|overall|on balance|to sum up|in summary|ultimately|i recommend)\b/i.test(sentences[i])) {
        return sentences.slice(i).join(" ");
      }
    }
    return sentences.slice(sentences.length >= 4 ? -2 : -1).join(" ");
  }

  /* Distinct specific words (5+ letters, not everyday or syllabus filler) that
   * the text shares with the case ("digital", "win-back", "forecast"). */
  /* The options a judgement question names: "whether A or B", "A rather than
   * B", "Consider A, B, or C". Each option keeps its first content words. */
  var OPTION_STOP = lowerArr(["taking", "take", "using", "introduce", "introducing", "spend", "spending", "the", "out",
    "new", "full", "planned", "this", "that", "their", "its", "into", "from", "with"]);
  function questionOptions(qtext) {
    var q = String(qtext || "").split(/\n/)[0];
    var m = q.match(/\bwhether\s+(.+?)(?:\?|\.|$)/i) || q.match(/\bconsider(?:ing)?\s+(.+?)(?:\.\s|\?|$)/i) || q.match(/\b(?:should|to)\s+(.+?\s+rather than\s+.+?)(?:\?|\.|$)/i);
    if (!m) return [];
    var body = m[1].replace(/\s+is\s+(?:the\s+)?(?:better|best|more suitable)[\s\S]*$/i, "").replace(/:\s+/g, ", ");
    if (!/\s(?:or|rather than)\s/i.test(body)) return []; /* a yes/no "whether X should" question */
    var parts = body.split(/,\s+(?:or\s+)?|\s+or\s+|\s+rather than\s+/i);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      /* proper nouns (the company's name) say nothing about which option */
      var plain = parts[i].replace(/(^|\s)[A-Z][A-Za-z&'-]*(?=\s+[A-Z])/g, " ").replace(/\b[A-Z]{2,}\b/g, " ");
      var words = normalizeText(plain).split(/\s+/).filter(function (w) {
        return w.length >= 3 && !/\d/.test(w) && !GENERIC_FILLER[w] && !COMMAND_WORDS[w] && !OPTION_STOP[w] && !RELEVANCE_STOP[stemWord(w)];
      }).slice(0, 6);
      if (words.length) out.push(words);
    }
    return out.length >= 2 && out.length <= 4 ? out : [];
  }
  function optionMentioned(text, words) {
    var lower = normalizeText(text);
    var set = lowerArr(lower.split(/\s+/).map(stemWord));
    for (var i = 0; i < words.length; i++) {
      var st = stemWord(words[i]);
      if (set[st] || hasTerm(lower, words[i]) || synonymHit(set, st) || synonymHit(set, words[i])) return true;
    }
    return false;
  }

  function questionFigures(qtext) {
    return (String(qtext || "").match(/[$£€]\s*\d[\d,]*(?:\.\d+)?(?:\s*(?:million|billion|bn|m|k)\b)?|\b\d+(?:\.\d+)?%|\b\d{1,3}(?:,\d{3})+\b/gi) || []).join(" ");
  }

  function caseWordsShared(text, caseStem) {
    if (!caseStem) return 0;
    var stem = lowerArr(normalizeText(caseStem).split(/\s+/));
    var words = uniq(normalizeText(text).split(/\s+/).filter(function (w) {
      return w.length >= 5 && !GENERIC_FILLER[w] && !LIGHT_ACTION[w] && !RELEVANCE_STOP[stemWord(w)] && !/\d/.test(w);
    }));
    var n = 0;
    for (var i = 0; i < words.length; i++) { if (stem[words[i]]) n++; }
    return n;
  }

  function evaluateDeterministicAo4(opts) {
    var marks = opts.marks;
    var max = marks === 12 ? 3 : 2;
    var finalP = opts.finalParagraphOverride !== undefined ? String(opts.finalParagraphOverride).trim() : extractFinalParagraph(opts.answer);
    var finalWords = wc(finalP);
    var lower = finalP.toLowerCase();

    /* A judgement is an explicit decision or an explicit weighing of the two
     * sides, not just a summary word. Cambridge 0264 "Justify your answer"
     * answers commonly say "The disadvantages are greater because ...",
     * "I think ...", "therefore ...", "on balance ..." or "the advantages
     * outweigh ..." — all of these state which side wins. */
    var DECISION_PATTERN = /\b(?:overall|therefore|thus|i think|i bel(?:ie|ei|i|e)ve|more important (?:than|then)|more significant (?:than|then)|matters more (?:than|then)|i conclude|in my (?:opinion|view)|i recommend|recommend(?:ation)?|advantages (?:are greater|outweigh)|disadvantages (?:are greater|outweigh)|benefits (?:are greater|outweigh)|costs (?:are greater|outweigh)|(?:advantages|benefits|disadvantages|costs) outweigh|outweighs?|should choose|should use|should select|should adopt|should invest|should focus|must choose|i choose|we choose|in conclusion|to conclude|on balance|all in all|on the whole|all things considered|in the end|ultimately|to sum up|summing up|is best|are best|best option|better option|better choice|is better|are better|would be better|would be best|is the best|are the best|is worse|are worse|the better|is greater|are greater|preferable|most suitable|more suitable|worthwhile|worth it|i would (?:choose|recommend|go with|pick|argue|say)|should (?:go with|take|pick)|should|must)\b/i;
    var clearDecision = DECISION_PATTERN.test(finalP) ||
      /* a headed Conclusion / Recommendation paragraph states the decision ("Conclusion: Invest while ...") */
      (/^(?:conclusion|recommendation|in conclusion|overall|decision)\s*[:,.-]/i.test(finalP) && finalWords >= 6);
    /* The sentence that makes the decision, for the mark ledger. */
    var decisionSentence = "";
    var finalSents = splitSentences(finalP);
    for (var dsi = 0; dsi < finalSents.length; dsi++) {
      if (DECISION_PATTERN.test(finalSents[dsi])) { decisionSentence = finalSents[dsi]; break; }
    }
    if (!decisionSentence) decisionSentence = finalP;
    var contrastFinal = /\b(?:however|but|on the other hand|whereas|although|meanwhile|despite|nevertheless|nonetheless|even though|in contrast|conversely|alternatively|while)\b/i.test(finalP);
    var contrastEssay = /\b(?:however|on the other hand|whereas|although|meanwhile|despite|nevertheless|even though|in contrast|conversely|alternatively|while)\b/i.test(opts.answer);
    var drawback = /\b(?:cost\w*|expensive|fee\w*|risk\w*|drawback\w*|disadvantage\w*|limitation\w*|short[\s-]+term|interest|debt|overdraft|training|burden|loss|strain|capital|delay\w*|time[\s-]+consuming|lacks?|dilut\w*|loss of control)\b/i.test(finalP);
    var benefit = /\b(?:profit\w*|revenue\w*|sales|demand|cash\s*flow|cashflow|liquidity|quality|defect\w*|rework|brand|reputation|loyalty|customer\w*|retention|growth|survival|efficiency|productivity|long[\s-]+term|unit\s*cost\w*|output|orders)\b/i.test(finalP);
    var weighing = /\b(?:outweigh\w*|offset\w*|greater than|more important than|even though|despite|although|however|on the other hand|whereas)\b/i.test(finalP) ||
      (/\bshort[\s-]+term\b/i.test(finalP) && /\blong[\s-]+term\b/i.test(finalP)) ||
      /\bwhile\b[^.!?;]{4,110}\b(?:cost\w*|expensive|fee\w*|time|delay\w*|risk\w*|drawback\w*|disadvantage\w*|limit\w*|interest|overdraft|training|capital|burden|loss|strain)\b/i.test(finalP);
    var causalMarker = /\b(?:because|since|so|therefore|as a result|which means|this means|given\s+(?:that|the|its|their)|as\s+(?:the|it|this|they|there|demand|sales|costs?)|as(?!\s+(?:well|such|long|soon|many|much|far)\b))\b/i.test(String(finalP).replace(/\bas\s+(?:well|long|soon|many|much|far)\s+as\b/ig, " "));
    var weighsBoth = ((contrastFinal || weighing) && drawback && benefit) || (weighing && causalMarker) ||
      (weighing && MITIGATION_RE.test(finalP));
    var caseCheck = detectCaseContext(finalP, opts.effectiveAppWords || []);
    var number = /(?:\$\s*\d[\d,.]*(?:k|m|million)?|\b\d+(?:\.\d+)?%|\b\d+(?:\.\d+)?:1\b|\b\d[\d,]*\s*(?:units?|million)\b)/i.test(finalP);
    /* Context means THIS case: a figure counts when the answer applies this
     * case elsewhere (a worked figure such as "$30,600 interest"); figures
     * from another business do not make a judgement "in context". */
    var sharedCase = caseWordsShared(finalP, opts.caseContext);
    var hasCase = caseCheck.found.length > 0 || ((number || sharedCase >= 2) && opts.ao2Score > 0) ||
      (opts.effectiveAppWords || []).length === 0;
    var becauseCase = causalMarker && hasCase;

    var altCompare = /\b(?:whereas|unlike|compared to|compared with|in contrast|rather than|instead of|other options?|other methods?|other strategies?|alternatives?|rejected|less effective|worse|riskier|better than|more effective than|(?:faster|cheaper|safer|quicker|lower|higher|greater|bigger|smaller|stronger|weaker|easier|harder) than|(?:more|less) \w+ than|too (?:small|expensive|costly|risky|high|slow|low|large|little|much|long))\b/i.test(lower);
    var altReason = /\b(?:fail\w*|cannot|would not|does not|lacks?|inaccurate|delay\w*|risk\w*|debt|interest|loss|damage\w*|erod\w*|short[\s-]+term|too expensive|more expensive|higher cost|insufficient|unreliable|worse|less effective)\b/i.test(lower);
    var explainsAlt = altCompare && (altReason || hasCase);

    /* The gate stops evaluation without analysis. A conclusion that carries its
     * own developed cause-and-effect reasoning IS analysis, so AO3 missed
     * elsewhere does not zero a justified recommendation. */
    var ao3Gate = opts.ao3Score;
    if (!ao3Gate && finalWords >= 15 && hasClearBusinessConsequenceChain(finalP).passed) ao3Gate = 1;
    if (!ao3Gate && clearDecision && weighing && causalMarker) ao3Gate = 1;
    if (ao3Gate === 0 || (marks === 12 && opts.ao2Score === 0)) {
      return { score: 0, max: max, quote: "", feedback: "AO4 score: 0/" + max + " (Level 1 Gate: AO3 analysis and case application required before earning evaluation marks)." };
    }

    var mitigation = MITIGATION_RE.test(finalP);

    /* ---- Evaluation is reasoning, not keywords ---------------------- */
    /* Which points already made in the answer does the conclusion take up
     * again? Reusing the question's own word ("apprenticeships") is not taking
     * up a point; reusing a point's own idea is. */
    var priorPoints = Array.isArray(opts.priorPoints) ? opts.priorPoints : [];
    var questionTerms = {};
    var qWords = normalizeText(opts.questionText || "").split(/\s+/);
    for (var qw = 0; qw < qWords.length; qw++) { if (qWords[qw].length >= 3) questionTerms[stemWord(qWords[qw])] = true; }
    /* Change words a student uses interchangeably ("increase" / "rise",
     * "cut" / "reduce") name the same point in the conclusion. */
    function canonIdea(w) {
      var st = stemWord(w);
      if (/^(?:rise|ris|increas|incre|increasing|grow|grew|growth|higher)$/.test(st)) return "rise";
      if (/^(?:fal|fall|decreas|decrease|decreasing|cut|drop|dropp|reduc|reduce|reducing|lower)$/.test(st)) return "fall";
      return st;
    }
    function ideaWords(s, includeQuestionTerms) {
      var out = {};
      var list = normalizeText(s).split(/\s+/);
      for (var i = 0; i < list.length; i++) {
        var w = list[i];
        if (w.length < 4) continue;
        var st = canonIdea(w);
        if (GENERIC_FILLER[w] || GENERIC_FILLER[st]) continue;
        if (RELEVANCE_STOP[st]) continue;
        if (!includeQuestionTerms && questionTerms[st]) continue;
        out[st] = true;
      }
      return out;
    }
    var finalIdeas = ideaWords(finalP, false);
    var finalIdeasLoose = ideaWords(finalP, true);
    var referenced = [];
    for (var pp = 0; pp < priorPoints.length; pp++) {
      var pIdeas = ideaWords(priorPoints[pp], false);
      var shared = 0;
      for (var key in pIdeas) { if (finalIdeas[key]) shared++; }
      if (shared >= 2) { referenced.push(pp); continue; }
      /* The question's own change terms ("interest rate", "minimum wage") are
       * the subject of the body points, so a conclusion that takes those
       * points up again by name IS referring to them. */
      var pLoose = ideaWords(priorPoints[pp], true);
      var sharedLoose = 0;
      for (var lkey in pLoose) { if (finalIdeasLoose[lkey]) sharedLoose++; }
      if (sharedLoose >= 2) referenced.push(pp);
    }

    /* An outweighing judgement says which point wins and why. "Overall" and
     * "Although" are not reasoning and never earn a mark on their own. */
    var outweighing = /\b(?:outweigh\w*|more important than|matters more|more significant|greater than|bigger than|is greater|are greater|greater\b|greatest|biggest|largest|most important|most significant|the main reason|the strongest reason|more valuable|worth more than|counts for more|defeats the whole point|rather than increase)\b/i.test(finalP);
    var justification = /\b(?:because|since|as a result|which means|this means|therefore|so that|given that|as(?!\s+(?:well|such|long|soon|many|much|far)\b))\b/i.test(String(finalP).replace(/\bas\s+(?:well|long|soon|many|much|far)\s+as\b/ig, " ")) ||
      causalMarker || hasClearBusinessConsequenceChain(finalP).passed;
    /* New information: a figure the answer has not used before. A conclusion
     * may weigh what has been said; it may not introduce a new fact. */
    var bodyText = String(opts.answer || "").replace(finalP, " ");
    var newFigures = String(finalP).match(/[£$€]?\s*\d[\d,]*(?:\.\d+)?%?/g) || [];
    var introducesNewInfo = false;
    var caseFigures = String(opts.caseContext || "");
    for (var nf = 0; nf < newFigures.length; nf++) {
      var num = newFigures[nf].replace(/[^\d.,%]/g, "");
      /* A figure taken from THIS case ("6 mines") is a case fact applied in
       * the justification, not invented new information — the published
       * schemes explicitly credit it as [app] in the conclusion. */
      if (num && String(bodyText).indexOf(num) === -1 && caseFigures.indexOf(num) === -1) { introducesNewInfo = true; break; }
    }

   
    if (marks === 8) {
      /* Mark 1 needs a judgement: a decision the answer actually makes. */
      if (!clearDecision || finalWords < 6) {
        return {
          score: 0, max: 2, quote: "",
          feedback: "AO4 score: 0/2: the Conclusion does not state a decision, so there is no judgement to credit."
        };
      }
      /* Mark 2 needs the conclusion to weigh at least two points already made
       * and explain why one outweighs the other. A conclusion that introduces
       * new information, or only restates the decision, earns mark 1 only. */
      if (referenced.length >= 2 && outweighing && justification && !introducesNewInfo) {
        return {
          score: 2, max: 2, quote: decisionSentence,
          weighQuote: sentenceMatching(finalP, function (sn) { return /\b(?:outweigh\w*|more important than|matters more|more significant|greater than|bigger than|greatest|biggest|largest|most important|most significant|the main reason|the strongest reason|more valuable|worth more than|counts for more)\b/i.test(sn); }) || finalP,
          feedback: "Full evaluation (2/2): the Conclusion weighs " + referenced.length + " points already made and explains which one outweighs the other."
        };
      }
      var missing = [];
      if (referenced.length < 2) missing.push("weigh at least two points you already made");
      if (!outweighing) missing.push("say which point outweighs the other");
      if (!justification) missing.push("explain why, using 'because'");
      if (introducesNewInfo) missing.push("remove the new information the body never used");
      return {
        score: 1, max: 2, quote: decisionSentence,
        feedback: "Partial evaluation (1/2): a decision is stated, but " + missing.join("; ") + "."
      };
    }

    var raw = 0, fb = "AO4 score: 0/3: missing evaluative judgment or two-sided contrast in the final paragraph.";
    if (clearDecision && hasCase && finalWords >= 16 && mitigation &&
      referenced.length >= 2 && (weighsBoth || explainsAlt || altCompare || becauseCase) && !introducesNewInfo) {
      raw = 3;
      fb = "Full evaluation (3/3): final paragraph chooses an option, weighs trade-offs and rejected alternatives with case figures, and addresses how to mitigate the main drawback.";
    } else if (clearDecision && finalWords >= 12 && (weighsBoth || explainsAlt || (contrastFinal && hasCase) ||
      (becauseCase && (referenced.length >= 1 || altCompare)) || (mitigation && hasCase && referenced.length >= 1))) {
      raw = 2;
      fb = "Developed evaluation (2/3): clear recommendation weighing/rejecting alternatives in context. To unlock 3/3, explain how to mitigate the chosen option's main drawback or state a contextual condition.";
    } else if ((clearDecision && (hasCase || altCompare)) || (contrastEssay && hasCase)) {
      raw = 1;
      fb = "Basic evaluation (1/3): generic choice or two-sided contrast noted; add a clear recommendation weighing alternatives with case figures for 2-3/3.";
    }
    var score = ao3Gate <= 1 ? Math.min(raw, 1) : raw;
    if (ao3Gate <= 1 && raw > 1) {
      fb = "AO4 capped at 1/3 (Level 2 Gate): develop multi-step AO3 analysis across options (AO3 >= 2) to unlock 2-3/3.";
    }
    return { score: score, max: 3, quote: score > 0 ? finalP : "", feedback: fb };
  }

  /* ================================================================ */
  /* Question type / AO caps                                           */
  /* ================================================================ */

  function resolveQuestionType(marks, paper) {
    if (paper === 2) return marks >= 12 ? "paper2_12m_b" : "paper2_8m_a";
    if (marks <= 2) return "paper1_2m";
    if (marks <= 4) return "paper1_4m";
    if (marks <= 6) return "paper1_6m";
    if (marks === 8) return "paper1_8m";
    return "paper2_12m_b";
  }

  function aoCaps(marks, qtype) {
    if (marks <= 2) return [2, 0, 0, 0];
    if (qtype === "paper2_12m_b") return [2, 3, 4, 3];
    if (qtype === "paper2_8m_a") return [2, 2, 4, 0];
    if (marks <= 4) return [2, 2, 0, 0];
    if (marks <= 6) return [2, 2, 2, 0];
    return [2, 2, 2, 2]; /* paper1_8m */
  }

  /* Cambridge 0264 Paper 2 8-mark parts come in two paid shapes. The default
   * above is the "two benefits of one thing" shape: 1 mark per point (max 2)
   * plus explanation marks. A part asking for TWO advantages AND TWO
   * disadvantages pays 1 mark for each advantage and 1 for each disadvantage
   * (AO1 max 4), with up to 4 applied marks (AO2) and no analysis marks. */
  var PAPER2_8M_TWO_SIDED_CAPS = [4, 4, 0, 0];

  /* Only an explicit "two of each side" stem selects this set. Mixed
   * advantage/disadvantage and benefit/drawback wording is accepted; an
   * ambiguous stem (e.g. "one advantage and one disadvantage") keeps the
   * default. Never raise the default globally: that over-credits the
   * two-benefits shape. */
  function paper2TwoSidedStem(questionText) {
    var q = String(questionText || "").toLowerCase().replace(/\s+/g, " ");
    return /\b(?:two|2)\s+(?:[a-z][a-z-]*\s+){0,2}?(?:advantages?|benefits?)\s+and\s+(?:two|2)\s+(?:[a-z][a-z-]*\s+){0,2}?(?:disadvantages?|drawbacks?)\b/.test(q);
  }

  function isPaper2(qtype, paper, marks) { return paper === 2 || /^paper2/.test(qtype) || marks === 12; }

  function knowledgeSignature(text) {
    var lower = String(text || "").toLowerCase();
    var sig = {};
    for (var i = 0; i < SYLLABUS_TERMS.length; i++) { if (hasTerm(lower, SYLLABUS_TERMS[i])) sig[SYLLABUS_TERMS[i]] = true; }
    if (Object.keys(sig).length >= 2) return sig;
    var words = lower.replace(/[^a-z\s]/g, " ").split(/\s+/).filter(function (w) { return w.length >= 4 && !GENERIC_FILLER[w] && !LIGHT_ACTION[w]; });
    for (var w = 0; w < Math.min(words.length, 12); w++) sig[words[w]] = true;
    return sig;
  }

  /* Concept-set escape hatch (evaluator.ts:2452-2569): a paragraph that
   * introduces a syllabus concept from a preset concept set which has not yet
   * been credited counts as a distinct point, even when its loose signature
   * overlaps an earlier paragraph (near-synonyms across different sets). */
  function extractConceptSet(text) {
    var lower = String(text || "").toLowerCase();
    var out = [];
    for (var i = 0; i < KNOWLEDGE_TERMS.length; i++) {
      if (hasTerm(lower, KNOWLEDGE_TERMS[i]) && indexOf(out, KNOWLEDGE_TERMS[i]) === -1) out.push(KNOWLEDGE_TERMS[i]);
    }
    return out;
  }
  function hasNewConcept(conceptSet, ledger) {
    if (!conceptSet.length) return false;
    for (var c = 0; c < conceptSet.length; c++) {
      var seen = false;
      for (var p = 0; p < ledger.conceptSets.length; p++) { if (ledger.conceptSets[p][conceptSet[c]]) { seen = true; break; } }
      if (!seen) return true;
    }
    return false;
  }
  function isKnowledgePointRepeated(sig, conceptSet, ledger, matchedPoints, text) {
    /* matchedPoints are KNOWLEDGE scheme points only. A paragraph that makes a
     * knowledge point not yet credited is a new point, however much case
     * wording it shares with earlier paragraphs (two options in an 8-mark
     * answer naturally share loan / interest / cash-flow words). The same
     * knowledge point matched again, with no new concept, is a repeat. */
    if (matchedPoints && matchedPoints.length && ledger.matchedPoints) {
      var fresh = 0;
      for (var mp = 0; mp < matchedPoints.length; mp++) {
        if (indexOf(ledger.matchedPoints, String(matchedPoints[mp]).toLowerCase()) === -1) fresh++;
      }
      if (fresh) return false;
      if (hasNewConcept(conceptSet, ledger)) return false;
      /* Loose (paraphrase-tolerant) scheme matching can map a different point
       * onto an already-credited one; a real repeat also re-uses wording. */
      if (text && ledger.texts && ledger.texts.length) {
        var mj = 0;
        for (var tk = 0; tk < ledger.texts.length; tk++) mj = Math.max(mj, jaccard(text, ledger.texts[tk]));
        if (mj < 0.25) return false;
      }
      return true;
    }
    if (!signatureRepeated(sig, ledger.signatures)) return false;
    /* Shared syllabus terms alone ("interest", "equity" in every finance
     * option) do not make a repeat: the wording must also overlap an earlier
     * credited paragraph. */
    if (text && ledger.texts && ledger.texts.length) {
      var maxJ = 0;
      for (var tj = 0; tj < ledger.texts.length; tj++) maxJ = Math.max(maxJ, jaccard(text, ledger.texts[tj]));
      if (maxJ < 0.3) return false;
    }
    if (!conceptSet.length) return true;
    if (!ledger.conceptSets.length) return false; /* nothing credited yet */
    for (var p = 0; p < ledger.conceptSets.length; p++) {
      var allSeen = true;
      for (var c = 0; c < conceptSet.length; c++) {
        if (!ledger.conceptSets[p][conceptSet[c]]) { allSeen = false; break; }
      }
      if (!allSeen) return false; /* at least one genuinely new concept */
    }
    return true;
  }

  function signatureRepeated(sig, prior) {
    var keys = Object.keys(sig);
    if (!keys.length) return false;
    for (var p = 0; p < prior.length; p++) {
      var shared = 0;
      for (var k = 0; k < keys.length; k++) { if (hasOwn(prior[p], keys[k])) shared++; }
      if (!shared) continue;
      if (shared >= 2) {
        var unionObj = {};
        for (var a in sig) { if (hasOwn(sig, a)) unionObj[a] = true; }
        for (var b in prior[p]) { if (hasOwn(prior[p], b)) unionObj[b] = true; }
        if (shared / Object.keys(unionObj).length >= 0.5) return true;
      }
      if (keys.length === 1 && Object.keys(prior[p]).length <= 2 && shared === 1) return true;
    }
    return false;
  }

  /* ================================================================ */
  /* The synchronous marking engine                                   */
  /* ================================================================ */

  /* Praise that fits the mark AND the size of the question. A 2-mark
   * "define" answered in one sentence is not A* "examination mastery", so the
   * A* wording is reserved for the long, fully developed answers. */
  function praiseLine(total, marks, pct) {
    var n = Number(marks) || 0, got = Number(total) || 0;
    if (n > 0 && n <= 4) {
      if (got >= n) return "Full marks — every mark-scheme point for this short question is there.";
      if (got > 0) return "Some marks — one more precise point from the mark scheme would secure the rest.";
      return "No marks yet — start with the precise definition or the points the mark scheme lists.";
    }
    if (pct >= 85) return "Excellent response demonstrating Grade A* examination mastery.";
    if (pct >= 65) return "Strong response demonstrating solid Grade B/A technique.";
    if (pct >= 45) return "Developing response; address missing AO criteria above to reach higher bands.";
    return "Below target standard; review the mark scheme points and model answer carefully.";
  }

  /* The engine proper. `aiParagraphs` are the local model's per-paragraph
   * scores; passing null gives the rule-only mark. */
  function markCore(answer, questionInfo, aiParagraphs) {
    var info = questionInfo || {};
    /* Only the marker tool page sets this: it asks the examiner to refuse a
     * scheme-less question instead of awarding 0 out of the marks. Practice,
     * mock and local-AI paths never set it, so their marking is unchanged. */
    var requireScheme = false;

    /* Compatibility with the paper1.js hook: autoMark({ answer, markValue, ... }). */
    if (arguments.length === 1 && answer && typeof answer === "object" && answer.answer !== undefined) {
      var bundle = answer;
      requireScheme = bundle.requireScheme === true;
      answer = bundle.answer;
      info = {
        mark_value: bundle.markValue,
        question_text: bundle.questionText || bundle.question_text,
        questionType: bundle.questionType,
        paper: bundle.paper,
        model_answer: bundle.modelAnswer || bundle.model_answer,
        mark_scheme: bundle.markScheme || bundle.mark_scheme,
        caseMainStem: bundle.caseStem || bundle.caseMainStem || bundle.scenario_stem,
        validAppWords: bundle.validAppWords,
        questionId: bundle.questionId
      };
      answer = bundle.answer;
    }

    var text = String(answer == null ? "" : answer).trim();
    var marks = clampI(info.mark_value != null ? info.mark_value : info.markValue, 0, 20);
    if (!marks) marks = 8;
    var qtype = info.questionType || resolveQuestionType(marks, info.paper === 2 ? 2 : 1);
    var p2 = isPaper2(qtype, info.paper, marks);
    var qtext = info.question_text || info.questionText || "";
    /* Two-sided 8-mark Paper 2 parts pay 1 mark per named side and 1 applied
     * mark per point. The default AO1 2 / AO2 2 / AO3 4 cap stays everywhere
     * else, including the two-benefits shape and ambiguous stems. */
    var twoSidedCaps = qtype === "paper2_8m_a" && marks === 8 && paper2TwoSidedStem(qtext);
    var caps = twoSidedCaps ? PAPER2_8M_TWO_SIDED_CAPS.slice() : aoCaps(marks, qtype);
    var valid = info.qwen_marking_keys && info.qwen_marking_keys.valid_app_words ? info.qwen_marking_keys.valid_app_words : (info.validAppWords || []);
    var caseStem = info.caseMainStem || info.case_stem || info.caseStem || info.scenario_stem || "";
    var modelAnswer = info.model_answer || info.modelAnswer || "";
    var markScheme = info.mark_scheme || info.markScheme || {};
    /* No scheme to check against: say so and score nothing, never 0/marks.
       Never invent a scheme from the question text or the student's answer. */
    if ((requireScheme || info.requireScheme === true) &&
        !flattenScheme(markScheme).length && !String(modelAnswer).trim()) {
      var noSchemeNote = "No mark scheme for this question, so it can't be marked";
      return {
        unmarkable: true,
        reason: noSchemeNote,
        totalScore: null,
        maxMarks: marks,
        percentage: null,
        questionType: qtype,
        examinerNotes: noSchemeNote + ". Paste the official mark scheme or model answer, or choose a question from the bank.",
        feedback: noSchemeNote + ". Paste the official mark scheme or model answer, or choose a question from the bank.",
        level: "Not marked",
        aoBreakdown: null,
        strengths: [],
        improvements: [],
        marksAwarded: [],
        marksWithheld: [],
        isAiEvaluated: false,
        evaluatedAt: new Date().toISOString()
      };
    }
    /* How many points the question actually asks for, and whether it names
     * two sides (advantages AND disadvantages). Down-only: used for caps. */
    var pointReq = requiredPointCount(qtext, marks);
    var qTwoSided = /\badvantages?\b/i.test(qtext) && /\bdisadvantages?\b/i.test(qtext);
    var extraImprovements = [];
    var words = wc(text);
    var ruleNotes = [];
    var validationCtx = { marks: marks, caps: caps, qtype: qtype, blank: false, offTopic: false };
    var pointAudit = [];

    function result(total, aos, strengths, improvements, notes, snippet, level, extra) {
      var pct = marks > 0 ? Math.round((total / marks) * 100) : 0;
      var obj = {
        totalScore: total,
        maxMarks: marks,
        percentage: pct,
        level: level || "Level 0 (0 marks)",
        aoBreakdown: {
          ao1: { score: aos[0], max: caps[0], feedback: extra && extra.ao1fb || "" },
          ao2: { score: aos[1], max: caps[1], feedback: extra && extra.ao2fb || "" },
          ao3: { score: aos[2], max: caps[2], feedback: extra && extra.ao3fb || "" },
          ao4: { score: aos[3], max: caps[3], feedback: extra && extra.ao4fb || "" }
        },
        strengths: strengths || [],
        improvements: improvements || [],
        examinerNotes: notes || "",
        feedback: notes || "",
        modelAnswerSnippet: snippet || "",
        ruleEnforcement: extra && extra.rules || { appWordsRequired: [], appWordsFound: [], appWordsPassed: true, ao2CappedToZero: false, evalWordRequired: false, evalWordsFound: [], evalWordPassed: true, ao4CappedToZero: false, ruleNotes: [] },
        questionType: qtype,
        isAiEvaluated: !!(extra && extra.isAiEvaluated),
        evaluatedAt: new Date().toISOString(),
        paragraphAudits: extra && extra.audits || []
      };
      if (extra && extra.levelDescription) obj.levelDescription = extra.levelDescription;
      if (extra && extra.requirementToLevel3) obj.requirementToLevel3 = extra.requirementToLevel3;
      /* The mark-by-mark record: each mark with the words that earned it, and
       * one line for each mark withheld. */
      obj.marksAwarded = (extra && extra.marksAwarded) || [];
      obj.marksWithheld = (extra && extra.marksWithheld) || [];
      /* New optional field: per-answer point audit (no existing field changes). */
      obj.pointAudit = pointAudit.slice();
      /* Validation is ALWAYS the last step before the result leaves autoMark. */
      return validateMarkResult(obj, validationCtx);
    }

    var snippet = modelAnswer || (flattenScheme(markScheme)[0] || "");

    /* Under-length / blank: immediate Level 0 / 0 marks. */
    var minWords = p2 ? 10 : 5;
    if (words < minWords || /^no candidate answer provided\.$/i.test(text)) {
      validationCtx.blank = true;
      var zeroRules = {
        appWordsRequired: valid || [], appWordsFound: [], appWordsPassed: false,
        ao2CappedToZero: caps[1] > 0, evalWordRequired: caps[3] > 0, evalWordsFound: [],
        evalWordPassed: false, ao4CappedToZero: caps[3] > 0,
        ruleNotes: ["Response below minimum examinable length (under " + minWords + " words)."]
      };
      return result(0, [0, 0, 0, 0],
        [],
        ["Write a developed answer using relevant Cambridge 0264 business terminology and case facts."],
        "[ Cambridge 0264 Examiner ] Awarded 0/" + marks + ". Response below minimum examinable length (" + minWords + " words minimum).",
        snippet, "Level 0 (0 marks)",
        { rules: zeroRules, ao1fb: "Too brief to demonstrate syllabus knowledge.", ao2fb: "No application to the specific business context.", ao3fb: "No analytical chain developed.", ao4fb: "No evaluation or justified recommendation.", levelDescription: "Response is below minimum examinable standard." });
    }

    var segments = splitResponsePoints(text, marks, buildQuestionTopic(qtext, markScheme, modelAnswer, flattenScheme(markScheme)));
    /* Figures given in the question ("a lease of $168,000 a year") are case
     * facts too. */
    var effective = getActiveAppWords(valid, caseStem + "\n" + questionFigures(qtext), caps[1]);
    /* The business's name and the specific changes the case/question names:
     * using either in a sentence that makes the student's own point is
     * application to this case, however the student words it. */
    var caseEntities = extractCaseEntities(caseStem + "\n" + qtext);
    var caseEntityRe = caseEntityRegex(caseEntities);
    var caseChangeTerms = extractChangeTerms(caseStem + "\n" + qtext);
    var qChangeTerms = extractChangeTerms(qtext);
    var appDet = detectCaseApplication(text, effective, caseEntities, caseEntityRe, caseChangeTerms);
    var evalScan = caps[3] > 0 ? scanEvaluationKeywords(text) : { passed: true, found: [], judgmentCount: 0, qualifierCount: 0 };
    var causal = scanCausalAnalysis(text);
    var p2Causal = scanCausalChains(text);
    var dedup = deduplicateRepeatedSentences(text);
    var copyProfile = caseCopyProfile(text, caseStem);
    /* The exemplar check runs on the de-duplicated text, so pasting part of
     * the model answer three times is never "the full model answer"; the
     * structure rule uses the student's own paragraphs (no point splitting). */
    var exemplarText = dedup.duplicateCount ? dedup.text : text;
    var isModelMatch = checkIsModelAnswer(exemplarText, modelAnswer, qtext, caseStem) &&
      stripAoAnnotations(exemplarText).length >= stripAoAnnotations(modelAnswer).length * 0.95 &&
      !(marks >= 4 && splitResponsePoints(exemplarText, marks, buildQuestionTopic(qtext, markScheme, modelAnswer, flattenScheme(markScheme))).length < 2);
    /* Echo sentences are stripped before AO checks. A genuinely short answer
     * is never profiled as a copy; the official exemplar is never demoted. */
    var textForK = (copyProfile.flagged && !isModelMatch) ? copyProfile.ownText : (dedup.unique.length ? dedup.text : text);
    var kp = flattenScheme(markScheme);
    var kpK = flattenKnowledgeScheme(markScheme);
    var topic = buildQuestionTopic(qtext, markScheme, modelAnswer, kp);
    var knowledge = checkKnowledgePoints(textForK, kp, modelAnswer);
    validationCtx.offTopic = topicHits(textForK, topic).length === 0 && knowledge.matchedCount === 0;
    /* Later paragraphs of an answer that is clearly about the question may
     * develop it without repeating the question words ("remove a competitor"
     * in a takeover answer). */
    var answerCore = coreTopicHits(textForK, topic).length;
    var answerQ = coreTopicHits(textForK, topic, true).length;
    var answerTopic = topicHits(textForK, topic).length;
    var guardrail = hasAo3Guardrail(text);
    var singleRepeat = dedup.duplicateCount > 0 && dedup.unique.length <= 1 && (marks >= 4 || /\btwo\b/i.test(qtext));
    var vague = isVagueFiller(text);

    if (singleRepeat) ruleNotes.push("[Anti-Double-Counting Rule] Repeated point detected (similarity > 70%): capped at 1 AO1 mark for that idea.");
    var requiresApp = effective.length > 0 && caps[1] > 0;
    var ao2Capped = requiresApp && !appDet.passed;
    if (requiresApp) {
      if (ao2Capped) ruleNotes.push("[Application Rule] Capped to 0: the answer uses none of the case facts (" + effective.slice(0, 5).join(", ") + "), does not name the business and does not refer to its specific changes.");
      else ruleNotes.push("[Application Rule] Matched " + appDet.found.length + " case fact(s) [" + appDet.found.slice(0, 4).join(", ") + "].");
    }

    /* Exemplar / >=85% full model-answer match -> full marks (multi-part answers need structure). */
    /* The model answer is never compared by the copy detector, and a verified
     * exemplar is never punished by the case-copy cap. */
    var copyFlagged = copyProfile.flagged && !isModelMatch;
    if (isModelMatch && marks > 0) {
      var fullRules = {
        appWordsRequired: effective, appWordsFound: effective, appWordsPassed: true,
        ao2CappedToZero: false, evalWordRequired: caps[3] > 0, evalWordsFound: ["overall", "on balance"],
        evalWordPassed: true, ao4CappedToZero: false,
        ruleNotes: ["Full exemplar alignment verified against the official mark scheme model answer.", "Full marks awarded across all assessment objectives."]
      };
      var fullLevel = marks === 12 ? "Level 3 (9–12 marks)" : (marks === 8 ? "Level 3 (7–8 marks)" : "Full marks");
      return result(marks, caps.slice(0, 4),
        ["Matches the official Cambridge exemplar model answer.", "Demonstrates complete syllabus coverage across all assessment objectives."],
        ["Exemplar quality: maintain this precision and time management under timed conditions."],
        "[ Cambridge 0264 Examiner ] Awarded " + marks + "/" + marks + " (100%). Exemplar Cambridge model answer standard.",
        snippet, fullLevel,
        { rules: fullRules, ao1fb: "Full textbook precision matching the mark scheme model answer.", ao2fb: "Directly contextualised to the case scenario facts.", ao3fb: "Exemplary multi-step causal analysis.", ao4fb: "Comprehensive balanced evaluative judgment.", levelDescription: "Exemplar Cambridge 0264 standard." });
    }

    var defFault = marks <= 2 ? definitionFault(text, qtext, kpK, modelAnswer) : "";

    /* Per-segment isolated scoring with anti-repetition ledger. The ledger now
     * records signatures AND preset concept sets so near-synonyms from different
     * concept sets can still earn a fresh AO1 mark. */
    var ledger = { signatures: [], conceptSets: [], matchedPoints: [], texts: [] };
    var appLedger = [];
    var aiList = Array.isArray(aiParagraphs) ? aiParagraphs : null;
    var audits = [];
    var ao1 = 0, ao2 = 0, ao3 = 0, ao4 = 0, ao4Result = null;
    var detailedCount = 0, completeCount = 0, validKCount = 0, appCount = 0, anCount = 0;
    var calcSeen = false, calcMatchedTotal = 0, calcExpectedTotal = 0, calcWorkingTotal = 0;

    function evaluateSegment(seg, prior, opts) {
      var trimmed = String(seg || "").trim();
      var empty = { k: 0, app: 0, an: 0, duplicate: false, found: [], noBusiness: false, reason: "" };
      if (!trimmed) return empty;
      /* Case echo earns no K/App/An, even when the AI row claims 1 for each.
       * Only the echoed sentences are stripped; genuine points in the same
       * paragraph keep their credit (partial copying loses only the echo). */
      /* Profile THIS paragraph's own sentences (the answer-level profile is
       * indexed by sentence, not by paragraph). */
      var echoInfo = opts.caseStem ? caseCopyProfile(trimmed, opts.caseStem) : null;
      var supportText = "";
      if (echoInfo && echoInfo.echoSentences > 0) {
        var kept = [], echoed = [];
        for (var kp2 = 0; kp2 < echoInfo.detail.length; kp2++) {
          if (echoInfo.detail[kp2].echo) echoed.push(echoInfo.detail[kp2].text); else kept.push(echoInfo.detail[kp2].text);
        }
        empty.hadEcho = true;
        if (!kept.length) { empty.echo = true; empty.reason = "case-echo"; return empty; }
        trimmed = kept.join(". ");
        /* A case sentence quoted right after the student's own point is the
         * evidence for that point: it can show Application, never K or An. */
        supportText = echoed.slice(0, kept.length).join(". ");
      }
      if (isSegmentDuplicateOfAny(trimmed, prior)) {
        empty.duplicate = true; empty.reason = "duplicate"; return empty;
      }
      var segWords = wc(trimmed);
      /* plain words are enough for a definition that makes two of its scheme points */
      var segVague = isVagueFiller(trimmed) && !(marks <= 2 && checkKnowledgePoints(trimmed, kpK, "").matchedCount >= 2);
      var minK = opts.minK || 4, minApp = opts.minApp || 6, minAn = opts.minAn || 10;
      var ai = aiList && aiList[opts.index] ? aiList[opts.index] : null;
      var k = 0, app = 0, an = 0;
      var found = [];
      var hits = topicHits(trimmed, opts.topic);
      var relevance = "", why = "";

      /* A sentence made only of common syllabus words ("High quality products
       * can increase sales") is not vague filler when it directly matches a
       * published knowledge point in the mark scheme. */
      var segPk = checkKnowledgePoints(trimmed, kp, modelAnswer);
      if ((!segVague || segPk.matchedCount >= 1) && segWords >= Math.min(minK, 4)) {
        var pk = checkKnowledgePoints(trimmed, kp, modelAnswer);
        var calc = checkCalculationAccuracy(trimmed, qtext, caseStem, modelAnswer, JSON.stringify(markScheme));
        if (calc.isCalculation) {
          if (!calcSeen) calcSeen = true;
          calcMatchedTotal += calc.matchedOutputs;
          calcExpectedTotal += calc.expectedOutputs;
          if (calc.hasWorking) calcWorkingTotal++;
        }
        var calcK = calc.isCalculation && (calc.matchedOutputs >= 1 || calc.hasWorking);
        var detK = pk.matchedCount >= 1 || pk.domainOverlap >= 1 || countSyllabusTerms(trimmed.toLowerCase()) >= 1 || looksLikeKnowledgePoint(trimmed) || calcK;
        /* Relevance gate (Part 2.1): a valid but off-topic idea earns no AO1.
         * 1 topic term for 2/4m, 2 for 6/8/12m, or a direct scheme match. */
        var needHits = marks >= 6 ? 2 : 1;
        var pkK = kpK.length ? checkKnowledgePoints(trimmed, kpK, "") : { matchedCount: 0, matchedPoints: [] };
        /* On topic = a knowledge scheme point, or the question's own core terms
         * (plus a scheme match or enough topic terms). Shared everyday words with
         * the exemplar are not enough. */
        var core = coreTopicHits(trimmed, opts.topic);
        /* The answer as a whole must touch the question's own core terms
         * (a word inside a different syllabus phrase, such as "bank" in
         * "bank loan" for a banking firm, does not count). */
        var answerOnTopic = answerQ >= 1 || answerCore >= (marks <= 2 ? 1 : 2) || answerTopic >= 5;
        var relevant = pkK.matchedCount >= 1 ||
          (answerOnTopic && ((core.length >= 1 && (pk.matchedCount >= 1 || hits.length >= needHits)) || hits.length >= needHits + 1));
        /* Only a "Define"/"What is meant by" question requires the defining
         * wording; a 2-mark "Identify/State two" question does not. Applying
         * the definition gate to every 2-mark item made valid identification
         * points score 0. */
        var isDefQuestion = /\b(?:define|definition|what is meant by)\b/i.test(String(qtext || ""));
        if (isDefQuestion && marks <= 2 && relevant && !pkK.matchedCount &&
          (pk.ratio < 0.3 || (kpK.length && pk.domainOverlap < 2))) relevant = false;
        /* Upstream guard: a list of key words, the opposite meaning or the
         * wrong thing counted is not a definition. definitionFault only fires
         * on define / "what is meant by" questions. */
        if (defFault) relevant = false;
        if (detK && !relevant) relevance = defFault || "Valid business idea but not relevant to the question asked.";
        if (detK && relevant) k = 1;
        if (ai && Number(ai.k_score) >= 1 && relevant && segWords >= 4) k = 1;
        var sig = knowledgeSignature(trimmed);
        var conceptSet = extractConceptSet(trimmed);
        if (k && isKnowledgePointRepeated(sig, conceptSet, ledger, pkK.matchedPoints, trimmed)) {
          /* A conclusion naturally re-uses the points it weighs: it earns no
           * fresh AO1 but is still judged for evaluation, not voided. */
          if (opts.isConclusion) { empty.reason = "conclusion"; empty.conclusionOnly = true; return empty; }
          empty.duplicate = true; empty.reason = "repetition"; relevance = "Repeated point counted once."; return empty;
        }
        if (k) {
          ledger.signatures.push(sig);
          ledger.texts.push(trimmed);
          if (conceptSet.length) ledger.conceptSets.push(lowerArr(conceptSet));
          if (pkK.matchedCount) for (var mp = 0; mp < pkK.matchedPoints.length; mp++) ledger.matchedPoints.push(String(pkK.matchedPoints[mp]).toLowerCase());
          why = pk.matchedCount ? "matches scheme point: " + pk.matchedPoints[0] : "relevant syllabus point (" + (hits[0] || "topic") + ")";
        }
      }

      if (k && caps[1] > 0) {
        /* Application is credit ONLY for case facts the student builds into
         * their own point. Sentences that merely echo the case study (even a
         * quoted case sentence attached to a point) carry no analysis of their
         * own, so they can never buy an AO2 mark — that is what let weak
         * case-pasting answers outscore genuine qualitative application. */
        var appText = trimmed;
        var pApp = detectCaseContext(appText, effective);
        found = pApp.found;
        var fresh = found.filter(function (w) { return indexOf(appLedger, w.toLowerCase()) === -1; });
        /* Application needs the case fact AND the student's own topic point in
         * the SAME sentence, not merely somewhere in the paragraph. */
        var sameSentence = false, sentList = splitSentences(appText), extraFound = [];
        function addFound(q) { if (q && indexOf(found, q) === -1 && indexOf(extraFound, q) === -1) extraFound.push(q); }
        for (var ss = 0; ss < sentList.length; ss++) {
          var sent = sentList[ss];
          var sentTopic = topicHits(sent, opts.topic).length > 0;
          var anchored = anchoredAppWords(sent, found, { qtext: qtext, markScheme: markScheme });
          if (anchored.length && sentTopic) sameSentence = true;
          if (!sentTopic) continue;
          /* Using the business's own name applies the point to this case. */
          if (caseEntityRe) {
            var em = sent.match(caseEntityRe);
            if (em) { addFound(exactSpan(appText, em[0]) || trimFact(em[0])); sameSentence = true; }
          }
          /* Naming one of the case's specific changes (in the student's own
           * words) applies the case too, provided the sentence ties the change
           * to the business (its name or one of its figures) — "the interest
           * rate rise raises costs" on its own is generic. */
          for (var ct = 0; ct < caseChangeTerms.length; ct++) {
            if (!changeTermCovered(sent, caseChangeTerms[ct])) continue;
            var tied = (caseEntityRe && caseEntityRe.test(sent)) ||
              detectCaseContext(sent, effective).found.some(function (f) { return /\d/.test(f); });
            if (!tied) continue;
            var cword = changeTermWord(sent, caseChangeTerms[ct]);
            if (cword) addFound(exactSpan(appText, cword) || cword);
            sameSentence = true;
          }
        }
        if (extraFound.length) found = found.concat(extraFound);
        if (requiresApp) {
          /* Each paragraph must carry its own case fact (no carry-over from an
           * earlier paragraph). A new point may cite a figure already used
           * ("$310,000 of shares" in two options): that is still applying
           * this case, and repeated POINTS are already removed above. */
          if (found.length && wc(appText) >= minApp && sameSentence) {
            app = 1;
            for (var f = 0; f < found.length; f++) { if (indexOf(appLedger, found[f].toLowerCase()) === -1) appLedger.push(found[f].toLowerCase()); }
          }
          if (!app && wc(appText) >= minApp) {
            /* A specific case project/asset named with its own case qualifier
             * ("the one new cafe", "existing factory") and tied to the student's
             * own point in the same sentence applies THIS case even when the
             * student writes "one new cafe" rather than repeating "50 cafes".
             * A bare common noun ("cafes", "salons") or the question's own
             * words never qualify. */
            var cnQ = String(qtext || "").toLowerCase(), cnStem = String(caseStem || "").toLowerCase();
            var cnSents = splitSentences(appText);
            for (var cnw in CONCRETE_CASE_NOUNS) {
              if (app) break;
              if (isGenericAppWord(cnw) || cnQ.indexOf(cnw) !== -1) continue;
              if (!new RegExp("\\b" + escapeRegExp(cnw) + "(?:s|es)?\\b", "i").test(cnStem)) continue;
              for (var cns = 0; cns < cnSents.length && !app; cns++) {
                var cnSent = cnSents[cns];
                if (!topicHits(cnSent, opts.topic).length) continue;
                var tieM = cnSent.match(new RegExp("\\b(?:one\\s+new|new|existing|flagship)\\s+" + escapeRegExp(cnw) + "(?:s|es)?\\b", "i"));
                if (tieM && exactSpan(appText, tieM[0])) { app = 1; found.push(tieM[0]); }
              }
            }
            /* Qualitative application can also name distinctive details from
             * this business's stem (not from the question and not general
             * business words) inside a sentence that makes the student's
             * point: either two case nouns, or a case noun plus another
             * specific stem detail word. Generic business verbs and finance
             * words never qualify as the second detail. */
            if (!app) {
              var STEM_CTX_STOP = lowerArr([
                "private", "limited", "company", "companies", "business", "operating", "operates", "operation", "operations",
                "management", "manager", "managing", "employing", "employees", "employee", "workers", "monthly", "annual",
                "total", "plans", "planned", "planning", "expand", "expansion", "requiring", "required", "investment",
                "produce", "producing", "products", "product", "services", "service", "selling", "sales", "market",
                "customers", "customer", "costs", "price", "prices", "increase", "decrease", "reducing", "reduce",
                "higher", "lower", "generate", "generates", "financial", "finance", "funding", "sources", "source",
                "million", "thousand", "summary", "statement", "appendix", "extract", "december", "january", "gazette",
                "introduces", "government", "rates", "interest", "director", "board", "shareholders", "owner", "owners"
              ]);
              var ctxStop = {}; for (var csi = 0; csi < STEM_CTX_STOP.length; csi++) ctxStop[STEM_CTX_STOP[csi]] = true;
              var qToks = {}, stemNouns = {}, stemCtx = {};
              var qwRaw = normalizeText(qtext).split(/\s+/);
              for (var qi = 0; qi < qwRaw.length; qi++) { qToks[qwRaw[qi]] = true; qToks[stemWord(qwRaw[qi])] = true; }
              var swRaw = normalizeText(String(caseStem || "")).replace(/[^a-z0-9\s-]/g, " ").split(/\s+/);
              for (var si = 0; si < swRaw.length; si++) {
                var sw = swRaw[si];
                if (!sw || qToks[sw] || qToks[stemWord(sw)] || isGenericAppWord(sw)) continue;
                var cnKey = CONCRETE_CASE_NOUNS[sw] ? sw : (sw.slice(-1) === "s" && CONCRETE_CASE_NOUNS[sw.slice(0, -1)] ? sw.slice(0, -1) : "");
                if (cnKey) stemNouns[cnKey] = true;
                else if (sw.length >= 5 && !ctxStop[sw]) stemCtx[sw] = true;
              }
              for (var ds = 0; ds < cnSents.length && !app; ds++) {
                var dSent = cnSents[ds];
                if (!topicHits(dSent, opts.topic).length) continue;
                var dLow = " " + normalizeText(dSent).replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ") + " ", nounsHere = [], ctxHere = [];
                for (var snw in stemNouns) {
                  var snBase = snw.slice(-1) === "s" ? snw.slice(0, -1) : snw;
                  if (hasTerm(dLow, snw) || hasTerm(dLow, snw + "s") || (snBase !== snw && hasTerm(dLow, snBase))) {
                    if (indexOf(nounsHere, snw) === -1) nounsHere.push(snBase);
                  }
                }
                for (var scw in stemCtx) {
                  if (hasTerm(dLow, scw)) ctxHere.push(scw);
                }
                if (nounsHere.length >= 2 || (nounsHere.length >= 1 && ctxHere.length >= 1)) {
                  var dQuoteSpan = exactSpan(appText, nounsHere[0]) || exactSpan(appText, nounsHere[1]);
                  if (dQuoteSpan) { app = 1; found.push(dQuoteSpan); }
                }
              }
            }
          }
        } else if (segWords >= minApp + 2) app = 1;
        if (ai && Number(ai.app_score) >= 1 && !app) {
          if (wc(appText) >= minApp && sameSentence && (!requiresApp || found.length)) app = 1;
        }
        if (!app && k && caps[1] > 0) relevance = relevance || "Case fact present but no own point linking it to the question in the same sentence.";
      }

      if (k && caps[2] > 0) {
        var chain = hasClearBusinessConsequenceChain(trimmed);
        /* The published scheme's own [an] development phrases define valid
         * analysis for this question. A causal sentence that matches one of
         * them is development even when the consequence is a social or
         * environmental outcome rather than a cash figure. */
        var anRaw = markScheme && (markScheme.analysis_max_2 || markScheme.explanation_max_6 || markScheme.explanation_max_4);
        if (!chain.passed && anRaw) {
          var anPts = flattenScheme({ analysis_max_2: anRaw });
          var anSents = splitSentences(trimmed);
          for (var asi = 0; asi < anSents.length && !chain.passed; asi++) {
            if (hasStrictCausalLink(anSents[asi]) && checkKnowledgePoints(anSents[asi], anPts, "").matchedCount >= 1) {
              chain = { passed: true, reason: "ok" };
            }
          }
        }
        var step = p2Causal.validatedChains >= 1 || p2Causal.singleStepReasons >= 1 || causal.strongChains >= 1 || causal.basicReasons >= 1;
        var localChain = scanCausalAnalysis(trimmed);
        var localP2 = scanCausalChains(trimmed);
        var localStep = localP2.validatedChains >= 1 || localP2.singleStepReasons >= 1 || localChain.strongChains >= 1 || localChain.basicReasons >= 1;
        var topicEffect = effectSharesTopic(trimmed, opts.topic, kp, modelAnswer);
        /* One sentence is one analysis point. A causal sentence only earns an
         * AO3 mark when the sentence itself is developed (minAn words), has a
         * strict causal link and reaches a business consequence: a keyword
         * list dressed with connectives ("Freshness is important because
         * customers pay more") is not analysis. */
        var causalSents = splitSentences(trimmed).filter(function (sn) {
          var sl = sn.toLowerCase();
          return wc(sn) >= minAn && hasStrictCausalLink(sl) && consequenceHits(sl).length > 0;
        });
        /* chain.passed already requires a causal link to a NEW business consequence. */
        if (chain.passed && causalSents.length >= 1 && segWords >= minAn && topicEffect) an = 1;
        /* Calculation questions: shown working plus a correct model output is a
         * valid AO3 chain to the commercial result (evaluator.ts calcCheck path). */
        if (!an && calc && calc.isCalculation && calc.hasWorking && (calc.matchedOutputs >= 1 || segWords >= minAn) && segWords >= minAn) an = 1;
        if (ai && Number(ai.an_score) >= 1 && segWords >= minAn && chain.passed && topicEffect) an = 1;
        if (!an) { empty.noBusiness = true; if (k && caps[2] > 0) relevance = relevance || "Cause-and-effect chain lacks a business consequence on the question topic."; }
        empty.reason = chain.reason;
      }
  /* A bare topic word from the question ("horizontal integration" in a
   * horizontal-integration question, "quality" in a quality question) or a
   * generic industry noun ("Gold mining causes pollution", "Exports become
   * more expensive") is Knowledge, not Application to THIS case. It becomes
   * Application only when the sentence ties it to the case with a figure, a
   * published application phrase, a possessive ("of gold", "its chocolate",
   * "HLC's factory"), or two case-specific nouns. */
  function anchoredAppWords(sentence, found, opts) {
    var q2 = String(opts.qtext || "").toLowerCase();
    /* Cambridge 8-mark schemes name the applied part in different allocations
     * (application_max_2/3, points_max_2, identification_max_4/2, explanation_max_6/4). */
    var APP_KEYS = ["application_max_2", "application_max_3", "points_max_2", "identification_max_4", "identification_max_2", "explanation_max_6", "explanation_max_4"];
    var casePhrases = [];
    if (opts.markScheme) {
      for (var aki = 0; aki < APP_KEYS.length; aki++) {
        if (opts.markScheme[APP_KEYS[aki]]) casePhrases = casePhrases.concat(flattenScheme({ application_max_2: opts.markScheme[APP_KEYS[aki]] }));
      }
    }
    var phraseHit = false;
    for (var pi = 0; pi < casePhrases.length; pi++) {
      var tokens = String(casePhrases[pi]).toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/)
        .filter(function (w) { return w.length >= 3 && !GENERIC_FILLER[w] && !isGenericAppWord(w) && !isCompanyToken(w) && !/^\d+$/.test(w); });
      if (tokens.length >= 2) {
        var re = new RegExp("\\b" + tokens.map(escapeRegExp).join("\\s+(?:\\w+'s\\s+)?") + "\\b", "i");
        if (re.test(sentence)) { phraseHit = true; break; }
      }
    }
    var hasFigure = /\d/.test(sentence);
    var sLow = String(sentence || "").toLowerCase();
    var caseNouns = {};
    var words = sLow.replace(/[^a-z0-9'\s]/g, " ").split(/\s+/);
    for (var wi = 0; wi < words.length; wi++) {
      var wn = words[wi];
      if (CONCRETE_CASE_NOUNS[wn] && q2.indexOf(wn) === -1 && !GENERIC_APP_WORDS[wn]) caseNouns[wn] = true;
    }
    var nounCount = Object.keys(caseNouns).length;
    var sentFound = detectCaseContext(sentence, found).found;
    var anchored = [];
    for (var fi = 0; fi < sentFound.length; fi++) {
      var word = String(sentFound[fi]).trim();
      var wl = word.toLowerCase();
      var inQuestion = q2.indexOf(wl) !== -1;
      var complexWord = /[\d\s-]/.test(word);
      /* Multi-word phrases in `effective` are already non-generic case facts
       * (generic phrases such as "share capital" are filtered out upstream),
       * so they anchor application even when the question names the option. */
      if (complexWord) { anchored.push(word); continue; }
      if (phraseHit || hasFigure || nounCount >= 2) { anchored.push(word); continue; }
      var pat = escapeRegExp(wl);
      if (new RegExp("\\b(?:of|its|their|'s)\\s+(?:(?:hlc|tgd|zre)'s\\s+)?" + pat + "\\b", "i").test(sentence)) { anchored.push(word); continue; }
      if (new RegExp("\\b" + pat + "\\s+(?:at|in|from|of)\\s+(?:its|the|(?:hlc|tgd|zre)'s)\\s+[a-z]{3,}\\b", "i").test(sentence)) anchored.push(word);
    }
    return anchored;
  }

  /* The words that earned each mark, copied out of the answer. A mark with
   * no copyable words is a mark with no evidence, and is withheld later. */
      var answerText = opts.answerText != null ? String(opts.answerText) : trimmed;
      var kQuote = "";
      if (k) {
        kQuote = sentenceMatching(trimmed, function (sn) {
          return countSyllabusTerms(sn.toLowerCase()) >= 1 || looksLikeKnowledgePoint(sn);
        }) || splitSentences(trimmed)[0] || "";
        kQuote = exactSpan(answerText, kQuote);
      }
      var appQuote = "";
      if (app) {
        var appSource = trimmed;
        appQuote = sentenceMatching(appSource, function (sn) {
          for (var qw = 0; qw < found.length; qw++) { if (exactSpan(sn, found[qw])) return true; }
          return false;
        }) || "";
        appQuote = exactSpan(answerText, appQuote);
      }
      var anQuote = "";
      if (an) {
        anQuote = sentenceMatching(trimmed, function (sn) {
          return wc(sn) >= minAn && hasStrictCausalLink(sn.toLowerCase()) && consequenceHits(sn.toLowerCase()).length > 0;
        }) || splitSentences(trimmed)[0] || "";
        anQuote = exactSpan(answerText, anQuote);
      }
      /* On Paper 2 8-mark parts AO3 has a 4-mark cap. A paragraph that develops
       * a SECOND distinct causal sentence carries that second AO3 mark in its
       * own words; one sentence never pays twice. */
      var anQuote2 = "";
      if (an && caps[2] >= 4) {
        var anS2 = splitSentences(trimmed), anQSeen = [];
        for (var ai2 = 0; ai2 < anS2.length; ai2++) {
          var al2 = anS2[ai2].toLowerCase();
          if (wc(anS2[ai2]) < minAn || !hasStrictCausalLink(al2) || !consequenceHits(al2).length) continue;
          var asp2 = exactSpan(answerText, anS2[ai2]);
          if (!asp2 || quoteKey(asp2) === quoteKey(anQuote)) continue;
          var seenQ2 = false;
          for (var aqi = 0; aqi < anQSeen.length; aqi++) if (quoteKey(anQSeen[aqi]) === quoteKey(asp2)) seenQ2 = true;
          if (!seenQ2) anQSeen.push(asp2);
        }
        if (anQSeen.length) anQuote2 = anQSeen[0];
      }

      return {
        k: k, app: app, an: an, duplicate: false, echo: false, hadEcho: !!empty.hadEcho, found: found,
        kQuote: kQuote, appQuote: appQuote, anQuote: anQuote, anQuote2: anQuote2,
        noBusiness: !an && caps[2] > 0, reason: empty.reason,
        point: {
          paragraph: opts.index + 1, topicTerms: hits, schemeMatched: pk ? pk.matchedPoints : [],
          evidence: evidenceSentence(trimmed, opts.topic), distinct: !(empty.duplicate || empty.reason === "repetition"),
          credited: !!k, why: why || relevance || (k ? "relevant syllabus point" : "no credited knowledge point")
        }
      };
    }

    var minApp = marks === 8 || p2 ? 8 : 6;
    var minAn = marks === 8 || p2 ? 12 : 10;
    var prior = [];
    /* The marks actually awarded, each with the words that earned it. */
    var markRows = [];
    for (var s = 0; s < segments.length; s++) {
      var segIsConclusion = segments.length >= 2 && s === segments.length - 1 &&
        (CONCLUSION_HEAD.test(segments[s].trim()) || CONCLUSION_DECISION_RE.test(segments[s]));
      var r = evaluateSegment(segments[s], prior.slice(), {
        index: s, minK: 3, minApp: minApp, minAn: minAn, echo: copyProfile.detail,
        caseStem: caseStem, topic: topic, isConclusion: segIsConclusion, answerText: text
      });
      if (!r.duplicate && !r.echo && segments[s].trim()) prior.push(segments[s]);
      var detailed = r.an && (p2Causal.validatedChains >= 1 || wc(segments[s]) >= 12) && consequenceHits(segments[s].toLowerCase()).length > 0 &&
        !analysisIsRestatementOnly(segments[s]);
      var paraEcho = !!(r.echo || (r.hadEcho && !r.k && !r.app && !r.an));
      var paraRole = (segIsConclusion && caps[3] > 0) || (s === segments.length - 1 && CONCLUSION_HEAD.test(segments[s].trim())) ? "conclusion" : "body_point";
      /* A conclusion weighs points; it is not itself another body knowledge
       * point (ck stays 0, so it never counts as a third developed body point).
       * On 12-mark Paper 2 parts the AO2 cap (3) and AO3 cap (4) exceed what two
       * body paragraphs supply, so applied case justification and analysis in
       * a well-earned recommendation may still be credited to AO2/AO3. */
      var isConclusionPara = paraRole === "conclusion";
      var ck = isConclusionPara ? 0 : r.k;
      var capp = isConclusionPara ? (marks === 12 ? r.app : 0) : r.app;
      var can = isConclusionPara ? (marks === 12 ? r.an : 0) : r.an;
      audits.push({
        paragraph_number: s + 1,
        role: paraRole,
        isolated_quote: segments[s], k_score: ck, app_score: capp, an_score: can, eval_score: 0,
        subtotal: ck + capp + can,
        is_duplicate: r.duplicate, is_echo: paraEcho, app_words_found: r.found,
        critique: paraEcho ? "Case-study restatement: 0 marks — credit only the student's own analysis." :
          r.duplicate ? "Repeated point / near-duplicate: 0 marks under the anti-repetition rule." :
          isConclusionPara ? "Conclusion: weighs the points above; judged for evaluation (AO4)." :
          r.conclusionOnly ? "Conclusion: weighs the points above; judged for evaluation (AO4)." :
          (ck ? "Credited " + [ck ? "K" : "", capp ? "App" : "", can ? "An" : ""].filter(Boolean).join(" + ") : "No valid Cambridge 0264 knowledge point in this paragraph.")
      });
      if (r.point) {
        r.point.is_duplicate = r.duplicate; r.point.is_echo = paraEcho;
        if (paraEcho) r.point.why = "copied from the case study";
        if (isConclusionPara) { r.point.credited = false; r.point.why = "conclusion — judged for evaluation, not counted as a body point"; }
        /* One point, one mark: the same paragraph and the same words are one
         * entry in the audit, however many times they are examined. */
        var alreadyAudited = false;
        for (var pa = 0; pa < pointAudit.length; pa++) {
          if (pointAudit[pa].paragraph === r.point.paragraph && pointAudit[pa].evidence === r.point.evidence) { alreadyAudited = true; break; }
        }
        if (!alreadyAudited) pointAudit.push(r.point);
      }
      if (!r.duplicate) {
        if (ck) { validKCount++; markRows.push(markRow("AO1", 1, r.kQuote, "syllabus point made in paragraph " + (s + 1))); }
        if (capp) { appCount++; markRows.push(markRow("AO2", 1, r.appQuote, "case fact applied to your own point in paragraph " + (s + 1))); }
        if (can) {
          anCount++;
          markRows.push(markRow("AO3", 1, r.anQuote, "cause and effect on a business outcome in paragraph " + (s + 1)));
          if (r.anQuote2) markRows.push(markRow("AO3", 1, r.anQuote2, "second cause-and-effect step in paragraph " + (s + 1)));
        }
        if (ck && capp && can) completeCount++;
        if (ck && capp && can && detailed) detailedCount++;
        ao1 += ck; ao2 += capp; ao3 += can + (can && r.anQuote2 ? 1 : 0);
      }
    }

    if (calcSeen) ruleNotes.push("[Calculation Rule] Target outputs matched " + calcMatchedTotal + "/" + calcExpectedTotal + "; shown working detected in " + calcWorkingTotal + " paragraph(s). Calculation accuracy feeds AO1 knowledge and AO3 chains.");

    /* 2-mark questions: PURE KNOWLEDGE (AO1 only, max 2). */
    var conclusionSeg = null;
    for (var cs = 0; cs < segments.length; cs++) {
      var isLast = cs === segments.length - 1 && segments.length >= 2;
      if (CONCLUSION_HEAD.test(segments[cs].trim()) ||
        (isLast && CONCLUSION_DECISION_RE.test(segments[cs]))) {
        conclusionSeg = segments[cs];
      }
    }

    var isDef2 = /\bdefine\b|\bdefinition\b/.test(String(qtext || "").toLowerCase());
    if (marks <= 2) {
      /* 2-mark questions are pure Knowledge (AO1 max 2), but the shape of
       * those 2 marks follows the question's command word and published
       * allocation, not one fixed definition rubric:
       *  - "Define": 2 for clear understanding (a single full-credit
       *    definition), 1 for some understanding.
       *  - "Identify/State/List two": 1 mark per distinct correct point.
       *  - "Explain/Outline": a point plus development, or two points. */
      ao2 = 0; ao3 = 0; ao4 = 0;
      var q2 = String(qtext || "").toLowerCase();
      var isList2 = /\b(?:identify|state|list|give|name)\b/.test(q2);
      var aiK2 = 0;
      if (aiList) {
        for (var ak2 = 0; ak2 < aiList.length; ak2++) {
          var au2 = audits[ak2];
          if (au2 && (au2.is_echo || au2.is_duplicate)) continue;
          if (Number(aiList[ak2].k_score) >= 1) aiK2++;
        }
      }
      var schemeK2 = (knowledge && knowledge.matchedCount) || 0;
      if (isDef2) {
        /* Upstream definition guard: a keyword list, the opposite meaning or
         * counting the wrong thing earns nothing even if it holds scheme words. */
        if (defFault) ao1 = 0;
        else if (fullCreditDefinitionMatched(knowledge) || (schemeK2 >= 2 && !singleRepeat)) ao1 = 2;
        else if (schemeK2 >= 1 || validKCount >= 1 || aiK2 >= 1) ao1 = Math.min(2, Math.max(1, ao1));
        else ao1 = Math.min(2, ao1);
      } else if (isList2) {
        var points2 = Math.max(schemeK2, validKCount, aiK2);
        if (singleRepeat) points2 = Math.min(points2, 1);
        ao1 = Math.min(2, points2);
      } else {
        ao1 = Math.min(2, Math.max(ao1, schemeK2, aiK2));
      }
      if (ao1 > 2) ao1 = 2;
      /* Upstream: a definition is usually one sentence that holds both scheme
       * points, so a near-complete definition is not stuck at 1. Guarded to
       * define questions so list/identification questions follow their own
       * command-word allocation above. */
      if (isDef2 && !defFault && ao1 === 1 && !singleRepeat &&
        ((knowledge.matchedCount >= 2) || (knowledge.matchedCount >= 1 && knowledge.ratio >= 0.6 && words >= 8) ||
          (knowledge.ratio >= 0.6 && countSyllabusTerms(textForK.toLowerCase()) >= 2 && words >= 10))) ao1 = 2;
      /* The Evidence pass only pays for marks that can be quoted verbatim.
       * Give each 2-mark point its own quoted sentence so a full-credit
       * definition or two identification points are not lost there. */
      /* Case stem echoes are not the student's own knowledge point on a
       * 2-mark question, so they cannot carry an AO1 quote. */
      markRows = markRows.filter(function (r) { return r.ao !== "AO1" || !isCaseEchoSentence(r.quote, caseStem); });
      var quoted2 = [];
      for (var er2 = 0; er2 < markRows.length; er2++) {
        if (markRows[er2].ao === "AO1" && !hasQuoteKey(quoted2, markRows[er2].quote)) quoted2.push(markRows[er2].quote);
      }
      var cand2 = splitSentences(textForK);
      if (cand2.length < 2) cand2 = segments.slice();
      for (var ci2 = 0; ci2 < cand2.length && quoted2.length < ao1; ci2++) {
        var s2 = String(cand2[ci2] || "").trim();
        if (!s2 || wc(s2) < 3 || isCaseEchoSentence(s2, caseStem)) continue;
        var span2 = exactSpan(text, s2);
        if (!span2 || indexOf(quoted2, span2) !== -1) continue;
        var pm2 = checkKnowledgePoints(s2, kp, modelAnswer);
        var aiK2hit = aiList && aiList[ci2] && Number(aiList[ci2].k_score) >= 1;
        if (!pm2.matchedCount && (!aiK2hit || isDef2)) continue;
        quoted2.push(span2);
        markRows.push(markRow("AO1", 1, span2, isDef2 ? "defines the term from the published mark scheme" : "correct point from the published mark scheme"));
      }
      if (isDef2 && fullCreditDefinitionMatched(knowledge) && ao1 === 2 && !isCaseEchoSentence(textForK, caseStem)) {
        /* The published definition scheme awards BOTH marks to one clear
         * defining sentence ("Award 2 marks for clear understanding"), so
         * both AO1 marks are carried by that one quoted sentence. */
        var defQuote = exactSpan(text, textForK) || exactSpan(text, text);
        if (defQuote) {
          quoted2.push(defQuote);
          markRows.push(markRow("AO1", 2, defQuote, "clear understanding earns both marks under the published definition scheme"));
        }
      }
      /* Never fill a missing 2-mark quote with the whole answer when the
       * answer is case copy or has several sentences: a pasted case sentence
       * is not a knowledge point. */
      if (quoted2.length < ao1 && quoted2.length < 2 && cand2.length <= 1 &&
        !(copyProfile.flagged && !isModelMatch) && !isCaseEchoSentence(textForK, caseStem)) {
        var whole2 = exactSpan(text, textForK) || exactSpan(text, text);
        if (whole2 && indexOf(quoted2, whole2) === -1) {
          quoted2.push(whole2);
          markRows.push(markRow("AO1", 1, whole2, "correct knowledge point from the answer"));
        }
      }
      /* Upstream: when a one-sentence definition holds two scheme points,
       * quote the part that makes each one so each mark carries its own
       * distinct words (the same words still never pay twice). Applied last
       * so it refines the definition rows above when halves are available. */
      var halves = isDef2 && !defFault && !isCaseEchoSentence(textForK, caseStem) && ao1 === 2 ?
        definitionHalves(textForK, checkKnowledgePoints(textForK, kpK, "").matchedPoints) : null;
      if (halves) {
        markRows = markRows.filter(function (r) { return r.ao !== "AO1"; }).concat(halves.map(function (h, n) {
          return markRow("AO1", 1, h, "part " + (n + 1) + " of the definition");
        }));
      }
      /* When two defining parts interleave so halves cannot cut them cleanly,
       * the single full definition sentence still carries both AO1 marks
       * (carried by two mark rows with distinct reasons; allowSameQuote below
       * keeps them paired rather than collapsing them to one). */
      if (isDef2 && !defFault && !singleRepeat && ao1 === 2 && !isCaseEchoSentence(textForK, caseStem)) {
        var ao1VRows = markRows.filter(function (r) { return r.ao === "AO1" && exactSpan(text, r.quote); });
        if (ao1VRows.length < 2) {
          var bothDefQ = exactSpan(text, textForK) || exactSpan(text, text);
          if (bothDefQ) markRows.push(markRow("AO1", 1, bothDefQ, "full clear definition earns the second mark-scheme credit"));
        }
      }
      ruleNotes.push("[Knowledge Rule] 2-mark " + (isDef2 ? "definition" : isList2 ? "identification" : "short-answer") +
        " question assessed on pure Knowledge (AO1 max 2) under its command word and published allocation; " +
        "Application, Analysis and Evaluation are not assessed.");
    } else {
      if (caps[1] === 0 || ao2Capped) ao2 = 0;
      if (caps[2] === 0 || !guardrail.passed) ao3 = 0;
      if (caps[3] === 0) ao4 = 0;
      else {
        var finalP = conclusionSeg || extractFinalParagraph(text);
        /* The points already made, so the conclusion can be judged on whether
         * it actually weighs them rather than on the words it happens to use. */
        var bodyPoints = [];
        for (var bp = 0; bp < audits.length; bp++) {
          if (audits[bp].role === "conclusion") continue;
          if (audits[bp].is_duplicate || audits[bp].is_echo) continue;
          if (audits[bp].k_score || audits[bp].an_score) bodyPoints.push(audits[bp].isolated_quote);
        }
        ao4Result = evaluateDeterministicAo4({
          answer: text, marks: marks === 12 ? 12 : 8, ao2Score: Math.min(caps[1], ao2), ao3Score: Math.min(caps[2], ao3),
          effectiveAppWords: effective, caseContext: caseStem, finalParagraphOverride: finalP,
          priorPoints: bodyPoints, questionText: qtext
        });
        ao4 = Math.min(caps[3], ao4Result.score);
        /* A judgement with no application anywhere is not "in context". */
        if (requiresApp && ao2 === 0 && ao4 > 1) { ao4 = 1; ao4Result.feedback = "Evaluation capped at 1: a justified judgement must use this business's case facts."; }
        if (aiList && marks !== 12) {
          var aiEval = 0;
          for (var a = 0; a < aiList.length; a++) {
            if (audits[a] && audits[a].is_echo) continue; /* echo text earns no AI eval */
            aiEval += Number(aiList[a].eval_score) || 0;
          }
          var finalReason = /\b(?:because|since|therefore|as a result|given that|so that)\b/i.test(String(conclusionSeg || extractFinalParagraph(text)));
          if (ao4Result.score === 0 && aiEval > 0 && ao3 > 0 && finalReason) ao4 = Math.min(caps[3], aiEval);
        }
        if (ao4 > 0) ruleNotes.push("[Evaluation Rule] " + ao4Result.feedback);
        else ruleNotes.push("[Evaluation Rule] Capped to 0: no evaluative decision or justified contextual comparison in the Conclusion paragraph.");
      }
    }

    ao1 = Math.min(caps[0], ao1);
    ao2 = Math.min(caps[1], ao2);
    ao3 = Math.min(caps[2], ao3);
    ao4 = Math.min(caps[3], ao4);

    /* Answer-level case-copy cap. Partial copying loses only the echo part
     * (evaluateSegment already zeroed those sentences); this cap stops a
     * reproduced case study from buying full AO marks. */
    var copyCaps = copyFlagged ? caseCopyCaps(marks) : null;
    if (copyCaps) {
      if (marks <= 2) ao1 = Math.min(ao1, 1);
      ao2 = Math.min(ao2, copyCaps.ao2);
      ao3 = Math.min(ao3, copyCaps.ao3);
      ao4 = Math.min(ao4, copyCaps.ao4);
      ruleNotes.push("[Case-Copy Rule] " + copyProfile.echoSentences + " of " + copyProfile.sentenceCount +
        " sentences repeat the case study; no credit for restating the case.");
    }

    if (caps[2] > 0 && !guardrail.passed) {
      ruleNotes.push("[Analysis Guardrail] AO3 = 0: needs an explanatory connective ('because', 'therefore', 'which leads to', 'resulting in') linked to a business mechanism.");
    }

    /* ----- Level gating: mark decided by Level, not paragraph addition ----- */
    var pointStats = creditedPointStats(audits, pointReq);
    var total = 0, level = "Level 0 (0 marks)", levelDesc = "", requirement = "";
    var onTopic = validKCount > 0 || knowledge.matchedCount > 0 || countSyllabusTerms(text.toLowerCase()) > 0;

   
        if (p2 && marks === 12) {
      /* Official 12-mark 3-level rubric (Level 1/2/3/0). */
      var options = [];
      for (var oi = 0; oi < segments.length; oi++) {
        if (oi === segments.length - 1 && (CONCLUSION_HEAD.test(segments[oi].trim()) || /\b(?:recommend|should choose|best option|outweigh)\b/i.test(segments[oi]))) continue;
        if (audits[oi] && audits[oi].is_echo) continue; /* 12-mark counting ignores copied case sentences */
        options.push(audits[oi]);
      }
      var completeOptions = 0, detailedOptions = 0, analysedOptions = 0;
      for (var q = 0; q < options.length; q++) {
        var oa = options[q];
        if (oa && oa.k_score && (oa.an_score || oa.app_score)) analysedOptions++;
        if (oa && oa.k_score && oa.app_score && oa.an_score) {
          completeOptions++;
          if (wc(oa.isolated_quote) >= 12 && (p2Causal.validatedChains >= 1 || hasClearBusinessConsequenceChain(oa.isolated_quote).passed)) detailedOptions++;
        }
      }
      /* Every option discussed (K + App or An) and at least two fully developed: a third option
       * that re-uses an already-cited figure is still a discussed option. */
      var allThree = completeOptions >= 3 || (completeOptions >= 2 && analysedOptions >= 3) ||
        (options.length <= 2 && completeOptions >= 2 && detailedOptions >= 2);
     
      var concDup = conclusionSeg ? isSegmentDuplicateOfAny(conclusionSeg, options.map(function (x) { return x.isolated_quote; })) : false;
      var raw = ao1 + ao2 + ao3 + ao4;
      /* Level 2 needs knowledge IN CONTEXT: case facts applied in at least two
       * places, not one figure that happens to match. */
      if (ao3 < 2 || ao2 < 2 || ao1 === 0) {
        ao4 = 0;
        total = Math.min(4, Math.max(onTopic ? 1 : 0, ao1 + ao2 + ao3));
        if (ao1 + ao2 + ao3 > total) { ao3 = Math.max(0, total - ao1 - ao2); if (ao1 + ao2 > total) ao2 = Math.max(0, total - ao1); }
        level = total === 0 ? "Level 0 (0 marks)" : "Level 1 (1–4 marks)";
        levelDesc = total === 0 ? "No creditable response." : "Limited knowledge in context; little/no explanation and a simple judgement.";
        var miss = [];
        if (ao2 < 2) miss.push("apply concrete case facts/figures inside each paragraph (AO2)");
        if (ao3 < 2) miss.push("develop 'because -> therefore' causal chains inside each option (AO3)");
        miss.push("add a conclusion with justified evaluation comparing options in context");
        requirement = "Requirement to Reach Level 3: " + miss.join("; ") + ".";
      } else if (!(ao1 >= 2 && ao2 >= 2 && ao3 >= 3 && ao4 >= 2 && allThree && !concDup)) {
        total = Math.min(8, Math.max(5, raw));
        level = "Level 2 (5–8 marks)";
        levelDesc = concDup ? "Good knowledge in context + discussion of at least one option, but the conclusion repeated earlier points." : "Good knowledge in context + discussion of at least one option + judgement with some justification.";
        requirement = "Requirement to Reach Level 3: " + (!allThree ? "ensure ALL option paragraphs contain K + App + detailed An; " : "") + (ao2 < 2 ? "apply distinct case details (AO2 >= 2/3); " : "") + (ao3 < 3 ? "develop two-step causal chains (AO3 >= 3/4); " : "") + (ao4 < 2 ? "add a conclusion weighing trade-offs in context (AO4 >= 2/3)." : "");
      } else {
        total = Math.min(12, Math.max(9, raw));
        level = "Level 3 (9–12 marks)";
        levelDesc = ao4 === 3 ? "Excellent knowledge in context + detailed discussion of both options + a well-justified recommendation including why the alternative was rejected." : "Excellent knowledge in context + detailed discussion + a well-justified recommendation explaining why the alternative was rejected.";
        requirement = total < 12 ? "To reach 12/12: ensure 3/3 AO2, 4/4 two-sided AO3 and 3/3 AO4 weighing trade-offs/mitigation in context." : "Full Level 3 Cambridge 0264 standard achieved.";
      }
    } else if (marks === 8) {
      /* 8-mark band labels: Level 3 (7-8), Level 2 (4-6), Level 1 (1-3), Level 0 (0). */
      var askedConclusion = /\b(?:recommend|justify|evaluate|which\s+(?:method|option|one)|do you think|to what extent|conclusion|advantages.*greater)\b/i.test(qtext);
      var concSatisfied = !askedConclusion || (conclusionSeg && ao4 >= 1);
      if (twoSidedCaps) {
        /* Cambridge pays 1 mark for each advantage and each disadvantage
         * (AO1 max 4) plus 1 applied mark per point (AO2 max 4), with no
         * analysis or evaluation marks on this shape. Use the per-paragraph
         * scoring directly; every down-only rule below still applies. */
        total = Math.min(marks, Math.max(0, ao1 + ao2));
        level = levelLabelFor(total, marks, qtype);
        levelDesc = total >= 7 ? "All four sides identified and applied to the case." : "Identify each side and apply a case fact to every point.";
        requirement = total >= 7 ? "Full Level 3 Cambridge 0264 standard achieved." : "Name two advantages and two disadvantages and apply one case fact to each point.";
      } else if (!validKCount) { total = 0; level = "Level 0 (0 marks)"; levelDesc = "No Creditworthy Points"; }
      else if (detailedCount >= 2 && concSatisfied) {
        var eight = detailedCount >= 3 || p2Causal.validatedChains >= 2 || (detailedCount >= 2 && words >= 65 && completeCount >= 2);
        /* 8/8 needs three fully developed points, or two plus every point the
         * question asks for. A short answer never takes the top mark. */
        if (eight && detailedCount < 3 && pointReq.applies && pointStats.credited < pointReq.total) eight = false;
        total = eight ? 8 : 7;
        level = "Level 3 (7–8 marks)";
        levelDesc = "Developed Contextual Analysis — 2+ paragraphs with strong Knowledge, Case Application and multi-step Analysis.";
        requirement = eight ? "Full Level 3 Cambridge 0264 standard achieved." : "Develop two-step causal chains to commercial impact across paragraphs for 8/8.";
      } else if (validKCount >= 1 && (appCount >= 1 || anCount >= 1) && (completeCount >= 1 || (appCount >= 2 && validKCount >= 2) || (anCount >= 2 && validKCount >= 2))) {
        total = completeCount >= 2 || (detailedCount >= 1 && validKCount >= 2 && (appCount >= 2 || anCount >= 2)) ? 6 :
          ((detailedCount >= 1 && validKCount >= 2) || (completeCount >= 1 && validKCount >= 2) || (appCount >= 2 && anCount >= 1)) ? 5 : 4;
        level = "Level 2 (4–6 marks)";
        levelDesc = "Applied Explanation — paragraphs explain points with case application and basic analysis.";
        requirement = !concSatisfied ? "Add a brief Conclusion answering the judgment prompt for Level 3 (7–8)." : "Ensure at least 2 paragraphs BOTH have Knowledge + concrete Case Application + detailed multi-step Analysis for Level 3 (7–8).";
      } else {
        /* 3 marks at Level 1 needs some actual explanation (analysis) or a
         * complete point (K + App + An), not just two named points and one
         * case fact: two thin keywords plus a figure is a 2/8 answer. */
        total = validKCount >= 2 && (anCount >= 1 || completeCount >= 1) ? 3 : (validKCount >= 2 || appCount >= 1 || anCount >= 1) ? 2 : 1;
        level = "Level 1 (1–3 marks)";
        levelDesc = "Limited / Generic Identification — generic syllabus statements with weak application and analysis.";
        requirement = "Apply specific case figures/facts and develop 'because -> therefore -> impact' chains inside 2+ paragraphs for Level 3 (7–8).";
      }
      /* Allocate AO scores to sum to the Level mark, respecting AO caps.
       * The Conclusion's evaluation marks are earned first — they are the
       * judgement the question asks for — and the body points take the rest
       * of the Level mark. The breakdown always adds up to the mark. */
      if (twoSidedCaps) {
        /* No analysis/evaluation on this shape: the four knowledge marks and
         * four applied marks already are the eight marks. */
        ao3 = 0; ao4 = 0;
        ao1 = Math.min(caps[0], ao1, total);
        ao2 = Math.min(caps[1], ao2, Math.max(0, total - ao1));
        total = ao1 + ao2;
      } else {
        if (ao4 > 0 && caps[3] > 0) ao4 = Math.min(caps[3], ao4, total);
        var bodyBudget = Math.max(0, total - ao4);
        ao1 = Math.min(caps[0], validKCount, bodyBudget);
        ao2 = Math.min(caps[1], appCount, Math.max(0, bodyBudget - ao1));
        ao3 = Math.min(caps[2], anCount ? Math.max(0, bodyBudget - ao1 - ao2) : 0);
        var rem = bodyBudget - (ao1 + ao2 + ao3);
        if (rem > 0 && ao3 < caps[2] && anCount) { var add3 = Math.min(rem, caps[2] - ao3); ao3 += add3; rem -= add3; }
        if (rem > 0 && ao2 < caps[1] && appCount) { var add2 = Math.min(rem, caps[1] - ao2); ao2 += add2; rem -= add2; }
        if (rem > 0 && ao1 < caps[0]) { var add1 = Math.min(rem, caps[0] - ao1); ao1 += add1; rem -= add1; }
        total = ao1 + ao2 + ao3 + ao4;
      }
    } else {
      /* 2m / 4m / 6m: sum of isolated marks, capped at the question's mark value.
       * A band whose lower bound equals its upper bound is a single mark value:
       * "Level 2 (2 marks)", never the nonsensical "Level 2 (2–2 marks)". */
      total = Math.min(marks, ao1 + ao2 + ao3 + ao4);
      var lv = total === marks ? 2 : (total > 0 ? 1 : 0);
      level = total === 0 ? "Level 0 (0 marks)"
        : total === marks ? "Level " + lv + " (" + marks + " " + (marks === 1 ? "mark" : "marks") + ")"
          : "Level " + lv + " (1–" + marks + " marks)";
      levelDesc = lv === 2 ? "Full marks — all mark scheme criteria satisfied." : lv === 1 ? "Partial credit — address the missing AO criteria above." : "No creditworthy response.";
      requirement = lv === 2 ? "Full standard achieved." : "Cover all required mark scheme points across separate paragraphs for full marks.";
    }

    /* Top level needs the options the question names to be discussed: an
     * answer that never mentions one of "shares or a bank loan" cannot be a
     * Level 3 comparison, however well it argues the other. */
    if ((marks === 8 || marks === 12) && total > (marks === 12 ? 8 : 6)) {
      var namedOptions = questionOptions(qtext);
      if (namedOptions.length >= 2) {
        var coveredOptions = 0;
        for (var no = 0; no < namedOptions.length; no++) { if (optionMentioned(text, namedOptions[no])) coveredOptions++; }
        if (coveredOptions < Math.min(2, namedOptions.length)) {
          total = marks === 12 ? 8 : 6;
          var over = ao1 + ao2 + ao3 + ao4 - total;
          while (over > 0 && ao4 > 0) { ao4--; over--; }
          while (over > 0 && ao3 > 0) { ao3--; over--; }
          while (over > 0 && ao2 > 0) { ao2--; over--; }
          level = levelLabelFor(total, marks, qtype);
          ruleNotes.push("[Options Rule] The question names " + namedOptions.length + " options but the answer discusses " + coveredOptions + ": Level 3 needs both sides compared.");
          requirement = "Requirement to Reach Level 3: discuss each option the question names, then justify your choice against the other.";
        }
      }
    }

    /* ----- Points / balance / conclusion / generic caps (all down-only) -----
     * Applied after level gating and before the case-copy cap. AO scores are
     * reduced in the order AO3 -> AO2 -> AO1 (then AO4) so the breakdown still
     * adds up to the capped total. */
    function lowerTotal(ceiling, note) {
      if (!(total > ceiling)) return false;
      var over = total - ceiling;
      total = ceiling;
      var aosArr = [ao1, ao2, ao3, ao4], order = [2, 1, 0, 3];
      for (var oi = 0; oi < order.length && over > 0; oi++) {
        var idx = order[oi];
        var take = Math.min(aosArr[idx], over);
        aosArr[idx] -= take; over -= take;
      }
      ao1 = aosArr[0]; ao2 = aosArr[1]; ao3 = aosArr[2]; ao4 = aosArr[3];
      if (over > 0) total = ao1 + ao2 + ao3 + ao4;
      level = levelLabelFor(total, marks, qtype);
      if (note) ruleNotes.push(note);
      return true;
    }

    if (marks >= 4 && marks <= 12) {
      /* 1. Points-required cap: two marks per point for an 8-mark question,
       *    three per point when a 6-mark question asks for only two. */
      if (pointReq.applies && pointStats.credited < pointReq.total) {
        var pointCap = Math.max(0, pointReq.perPoint * pointStats.credited);
        lowerTotal(pointCap, "");
        ruleNotes.push("[Points Rule] The question asks for " + pointReq.total + " points; " +
          pointStats.credited + " credited, so the mark is capped at " + pointCap + ".");
        var missingLine = missingPointLine(pointReq, pointStats);
        if (missingLine) extraImprovements.push(missingLine);
      }

      /* 1b. Coverage rule (8-mark evaluation questions that name several
       *     changes to evaluate, e.g. "evaluate how X, Y and Z will affect
       *     ..."): Level 3 needs every named change evaluated. Two of three
       *     changes caps at Level 2 (6/8); one caps at Level 1 (4/8). */
      if (marks === 8 && caps[3] > 0 && !twoSidedCaps && /\bevaluate\s+how\b/i.test(qtext) && qChangeTerms.length >= 3) {
        var coveredTerms = [], missedTerms = [];
        for (var qct = 0; qct < qChangeTerms.length; qct++) {
          if (changeTermCovered(text, qChangeTerms[qct])) coveredTerms.push(qChangeTerms[qct]); else missedTerms.push(qChangeTerms[qct]);
        }
        if (coveredTerms.length < qChangeTerms.length) {
          var coverCap = coveredTerms.length <= qChangeTerms.length - 2 ? 4 : 6;
          lowerTotal(coverCap, "[Coverage Rule] The question asks you to evaluate " + numWord(qChangeTerms.length) +
            " changes; the answer addresses " + numWord(coveredTerms.length) + " (" + coveredTerms.join(", ") +
            "), so it cannot reach Level 3 (7–8).");
          extraImprovements.push("Evaluate all " + numWord(qChangeTerms.length) + " changes the question names: " +
            missedTerms.join("; ") + ".");
        }
      }

      /* 2. Judgement questions: a one-sided or unjustified answer cannot be
       *    Level 3 (Cambridge 0264: Level 2 tops out at 6/8). */
      if (marks === 8 && askedConclusion) {
        if (!concSatisfied) {
          lowerTotal(6, "[Conclusion Rule] No conclusion states a decision with a reason in context: capped at Level 2 (6/8).");
        }
        if (qTwoSided && (pointStats.sides.advantage === 0 || pointStats.sides.disadvantage === 0)) {
          if (lowerTotal(5, "[Balance Rule] Only one side of the question is discussed: a one-sided answer cannot reach Level 3.")) {
            extraImprovements.push(pointStats.sides.advantage === 0
              ? "You discussed only the disadvantages; the question asks you to weigh the advantages against them."
              : "You discussed only the advantages; the question asks you to weigh the disadvantages against them.");
          }
        }
      }

      /* 3. Generic answers: no case figure, product or name used. */
      if (requiresApp && appCount === 0) {
        var genericCap = marks >= 12 ? 4 : marks >= 8 ? 3 : marks >= 6 ? 3 : 2;
        lowerTotal(genericCap, "[Generic Rule] No case fact, figure or product is used: an answer that would fit any business is capped at Level 1.");
      }
    }

    /* Part 2.5: down-only level cross-check, before the copy cap (the cap wins). */
    var cross = crossCheckAward({ total: total, level: level }, {
      marks: marks, qtype: qtype, audits: audits, aos: [ao1, ao2, ao3, ao4],
      twoSided: twoSidedCaps,
      askedConclusion: askedConclusion, conclusionSeg: conclusionSeg, distinctPoints: validKCount
    });
    if (cross.total < total) {
      total = cross.total;
      level = cross.level;
      ruleNotes.push("[Level cross-check] " + cross.note + ".");
    }

    if (copyCaps) {
      if (total > copyCaps.total) total = copyCaps.total;
      /* The copy cap lands inside a real band; relabel only, never invent a band. */
      if (marks === 12) {
        if (total <= 0) level = "Level 0 (0 marks)";
        else if (total <= 4) level = "Level 1 (1–4 marks)";
        else if (total <= 8) level = "Level 2 (5–8 marks)";
        else level = "Level 3 (9–12 marks)";
      } else if (marks === 8) {
        if (total <= 0) level = "Level 0 (0 marks)";
        else if (total <= 3) level = "Level 1 (1–3 marks)";
        else if (total <= 6) level = "Level 2 (4–6 marks)";
        else level = "Level 3 (7–8 marks)";
      } else {
        var copyLv = total === marks ? 2 : (total > 0 ? 1 : 0);
        level = total === 0 ? "Level 0 (0 marks)"
          : total === marks ? "Level " + copyLv + " (" + marks + " " + (marks === 1 ? "mark" : "marks") + ")"
            : "Level " + copyLv + " (1–" + marks + " marks)";
      }
      var copyFix = "To reach Level 3: write your own analysis of a case fact instead of restating " +
        "the case study (add K + App + An in each paragraph).";
      requirement = requirement ? requirement + " " + copyFix : "Requirement to Reach Level 3: " + copyFix;
      ruleNotes[ruleNotes.length - 1] += " Total capped at " + copyCaps.total + "/" + marks + ".";
    }

    /* ----- Evidence pass: a mark is only awarded if it can be quoted -----
     * Every mark above is a count. Here each count is turned into the words
     * that earned it, copied character for character out of the answer. A
     * mark whose words cannot be copied is not awarded. Down-only. */
    var aoKeys = ["AO1", "AO2", "AO3", "AO4"];
    var aoScores = [ao1, ao2, ao3, ao4];
    /* The evaluation marks belong to the Conclusion: one row each, in the
     * words the conclusion actually used. */
    if (ao4 >= 1) markRows.push(markRow("AO4", 1, (ao4Result && ao4Result.quote) || "", "the Conclusion states a judgement"));
    if (ao4 >= 2) markRows.push(markRow("AO4", 2, (ao4Result && (ao4Result.weighQuote || ao4Result.quote)) || "", "the Conclusion weighs the points already made"));
    /* 12-mark evaluation carries three AO4 marks: the third is the trade-off
     * or mitigation reasoning, quoted from the Conclusion itself. */
    if (ao4 >= 3) {
      var mitQuote = "";
      if (ao4Result && ao4Result.quote) mitQuote = sentenceMatching(ao4Result.quote, function (sn) { return MITIGATION_RE.test(sn); }) || "";
      markRows.push(markRow("AO4", 3, mitQuote || (ao4Result && ao4Result.quote) || "", "the Conclusion weighs the trade-offs and how to mitigate the main drawback"));
    }
    var verifiedRows = [], withheldMap = {}, withheldOrder = [];
    function withhold(key, markNo, line) {
      var id = key + "-" + markNo;
      if (!withheldMap[id]) withheldOrder.push(id);
      withheldMap[id] = line;
    }
    for (var ak = 0; ak < aoKeys.length; ak++) {
      var key = aoKeys[ak];
      var want = aoScores[ak];
      var rowsForAo = [];
      for (var mr = 0; mr < markRows.length; mr++) {
        if (markRows[mr].ao !== key) continue;
        var span = exactSpan(text, markRows[mr].quote);
        if (!span) continue;                       /* never invent the words */
        rowsForAo.push(markRow(key, markRows[mr].mark, span, markRows[mr].why));
      }
      /* One point, one mark: the same words never pay twice. The two
       * evaluation marks are separate judgements carried by one conclusion
       * sentence, so they are not collapsed into each other. */
      var kept = [];
      for (var kr = 0; kr < rowsForAo.length; kr++) {
        var dupRow = false;
        /* Two evaluation marks (and a full-credit 2-mark definition) can be
         * carried by one quoted sentence, so they are not collapsed. */
        var allowSameQuote = key === "AO4" || (key === "AO1" && marks <= 2 && isDef2 && !defFault && ao1 === 2);
        if (!allowSameQuote) {
          /* The same sentence with/without a full stop is one point, not two. */
          var rk = quoteKey(rowsForAo[kr].quote);
          for (var kq = 0; kq < kept.length; kq++) { if (quoteKey(kept[kq].quote) === rk) { dupRow = true; break; } }
        }
        if (!dupRow) kept.push(rowsForAo[kr]);
      }
      if (kept.length < want) {
        aoScores[ak] = kept.length;
        for (var wf = kept.length + 1; wf <= want; wf++) {
          withhold(key, wf, key + " mark " + wf + ": no words in your answer earn this mark, so it was not awarded.");
        }
      } else if (kept.length > want) {
        /* The Level mark, not the count of paragraphs, decides how many are
         * carried: the surplus words are not a further mark. */
        kept = kept.slice(0, want);
      }
      for (var kk = 0; kk < kept.length; kk++) verifiedRows.push(kept[kk]);
    }
    ao1 = aoScores[0]; ao2 = aoScores[1]; ao3 = aoScores[2]; ao4 = aoScores[3];
    var evidencedTotal = ao1 + ao2 + ao3 + ao4;
    if (evidencedTotal < total) {
      total = evidencedTotal;
      level = levelLabelFor(total, marks, qtype);
      ruleNotes.push("[Evidence Rule] The mark is limited to the points that can be quoted from the answer: " + total + "/" + marks + ".");
    }

    /* No full marks without every condition. If any assessment objective is
     * short of its cap, the top mark is not available. When in doubt, one
     * mark comes off. */
    if (total === marks && marks >= 4) {
      var unmet = [];
      for (var mc = 0; mc < 4; mc++) {
        if (caps[mc] > 0 && aoScores[mc] < caps[mc]) unmet.push(aoKeys[mc] + " " + aoScores[mc] + "/" + caps[mc]);
      }
      if (unmet.length) {
        total = marks - 1;
        level = levelLabelFor(total, marks, qtype);
        ruleNotes.push("[Full-Marks Rule] " + unmet.join(", ") + " — not every condition is met and evidenced, so the top mark is withheld.");
        withhold("Full marks", 1, "Full marks: " + unmet.join(", ") + " is not met, so one mark comes off.");
      }
    }

    /* What was missing, one line per mark withheld — the specific reason
     * replaces the generic one whenever there is one. */
    if (marks <= 2) {
      for (var w2 = ao1; w2 < caps[0]; w2++) withhold("AO1", w2 + 1, "AO1 mark " + (w2 + 1) + ": " +
        (isDef2 ? "the answer does not show clear understanding of the term (2 marks) or some understanding (1 mark)." :
          /\b(?:identify|state|list|give|name)\b/i.test(qtext) ? "no second distinct correct point answering the question." :
            "no further accurate point or relevant development."));
    } else {
      if (ao1 < caps[0]) withhold("AO1", ao1 + 1, "AO1 mark " + (ao1 + 1) + ": no further distinct syllabus point in the answer.");
      if (caps[1] > 0 && ao2 < caps[1]) withhold("AO2", ao2 + 1, "AO2 mark " + (ao2 + 1) + ": no further case fact applied to your own point.");
      if (caps[2] > 0 && ao3 < caps[2]) withhold("AO3", ao3 + 1, "AO3 mark " + (ao3 + 1) + ": no further cause-and-effect chain reaching a business outcome.");
      if (caps[3] > 0 && ao4 < caps[3]) {
        var ao4Why = String((ao4Result && ao4Result.feedback) || "").replace(/^AO4 score: \d+\/\d+:\s*/i, "").replace(/^Partial evaluation \(\d+\/\d+\):\s*/i, "").trim();
        /* When the evaluation itself earned the mark but the Level mark has no
         * room for it, say so rather than pretending it was missing. */
        if (ao4Result && ao4Result.score > ao4) ao4Why = "the Conclusion earns it, but the Level mark only has room for " + ao4 + " evaluation mark" + (ao4 === 1 ? "" : "s") + " here.";
        withhold("AO4", ao4 + 1, "AO4 mark " + (ao4 + 1) + ": " + (ao4Why || "the Conclusion does not weigh two points already made."));
      }
    }
    var withheldRows = [];
    for (var wo = 0; wo < withheldOrder.length; wo++) withheldRows.push(withheldMap[withheldOrder[wo]]);

    /* ----- Strengths / improvements / notes (ported from evaluator.ts) ----- */
    var strengths = [];
    var improvements = [];
    if (caps[0] > 0) { if (ao1 >= caps[0]) strengths.push("Accurately covered required 0264 mark scheme knowledge points."); else if (ao1 > 0) strengths.push("Identified relevant syllabus concept(s)."); }
    if (caps[1] > 0) { if (ao2 >= caps[1]) strengths.push("Directly integrated case facts (" + appDet.found.slice(0, 3).join(", ") + ")."); else if (ao2 > 0 && appDet.found.length > 0) strengths.push("Referenced case context (" + appDet.found.slice(0, 2).join(", ") + ")."); }
    if (caps[2] > 0) { if (ao3 >= caps[2]) strengths.push("Developed clear multi-step cause-and-effect chains."); else if (ao3 > 0) strengths.push("Included causal explanation in one paragraph."); }
    if (caps[3] > 0) { if (ao4 >= caps[3]) strengths.push("Delivered a justified evaluative comparison in context."); else if (ao4 > 0) strengths.push("Attempted an evaluative decision in the Conclusion."); }
    if (!strengths.length) strengths.push("Submitted an exam response, though key mark scheme criteria were missed.");

    if (!p2 && segments.length < 2 && marks >= 4) improvements.push("Write a separate second paragraph with a distinct concept, case application and causal analysis.");
    if (singleRepeat) improvements.push("Repeated point counted once; add a second distinct point.");
    if (caps[0] > 0 && ao1 < caps[0]) improvements.push("Address all required syllabus knowledge points across separate body paragraphs matching the 0264 mark scheme.");
    if (caps[1] > 0 && ao2 < caps[1]) improvements.push(ao2 === 0 ? "Rule Cap: Application is 0/" + caps[1] + ". Cite case facts such as: " + (effective.slice(0, 4).join(", ") || "named figures/products") + " (not just the company name)." : "Apply distinct case references (" + effective.slice(0, 4).join(", ") + ") INSIDE each body paragraph (no cross-paragraph carryover).");
    if (caps[2] > 0 && ao3 < caps[2]) improvements.push("Extend causal analytical chains using 'because -> therefore -> business impact' inside each body paragraph.");
    if (caps[3] > 0 && ao4 < caps[3]) improvements.push(ao4Result && ao4Result.feedback ? ao4Result.feedback : "In the Conclusion, compare why your choice is better than the rejected option using case study context.");
    if (requirement && /^Requirement|^To reach/.test(requirement)) improvements.push(requirement);
    for (var ei = 0; ei < extraImprovements.length; ei++) improvements.push(extraImprovements[ei]);

    /* Part 2.8: one short WHY line per paragraph from pointAudit.
     * Student-facing: no internal point ids ("P1") and no doubled full stops. */
    var creditedWhy = [], deniedWhy = [];
    for (var wi = 0; wi < pointAudit.length; wi++) {
      var we = pointAudit[wi];
      var why = String(we.why || "no creditable point").replace(/\s*\.+\s*$/, "").trim();
      if (we.is_echo) { deniedWhy.push("copied from the case"); continue; }
      if (we.credited && !we.is_duplicate) {
        creditedWhy.push(we.schemeMatched.length ? "matched the mark scheme point \u201c" + we.schemeMatched[0] + "\u201d" : (we.topicTerms[0] || "a relevant point"));
      } else {
        deniedWhy.push(why || "no creditable point");
      }
    }
    var whyLine = "";
    /* One point, one line: the same credited point is not listed twice. */
    creditedWhy = uniq(creditedWhy);
    deniedWhy = uniq(deniedWhy);
    if (creditedWhy.length) whyLine += "Credited: " + creditedWhy.slice(0, 3).join("; ") + ". ";
    if (deniedWhy.length) whyLine += "Not credited: " + deniedWhy.slice(0, 3).join("; ") + ". ";

    var pct = marks ? Math.round(total / marks * 100) : 0;
    /* Only the assessment objectives this question actually marks. A 2-mark
     * definition is AO1 only, so it must not print "AO2 0/0 · AO3 0/0 · AO4 0/0". */
    var sumParts = [];
    if (caps[0] > 0) sumParts.push("AO1 " + ao1 + "/" + caps[0]);
    if (caps[1] > 0) sumParts.push("AO2 " + ao2 + "/" + caps[1]);
    if (caps[2] > 0) sumParts.push("AO3 " + ao3 + "/" + caps[2]);
    if (caps[3] > 0) sumParts.push("AO4 " + ao4 + "/" + caps[3]);
    var sumLine = sumParts.join(" · ");
    var examinerNotes = total + "/" + marks + " (" + pct + "%)." + (sumLine ? " " + sumLine + "." : "") + " ";
    if (whyLine) examinerNotes += whyLine;
    if (ao2Capped) examinerNotes += "AO2 was capped at 0 because concrete case facts were missing. ";
    if (caps[3] > 0 && ao4 === 0) examinerNotes += "AO4 scored 0 because no justified evaluative judgment was demonstrated. ";
    if (p2) examinerNotes += requirement;
    else examinerNotes += praiseLine(total, marks, pct);

    /* The conclusion card shows the evaluation it actually earned (the AO4
     * mark), not a 0 next to a full AO4 score. */
    if (caps[3] > 0) {
      for (var ca = 0; ca < audits.length; ca++) {
        if (audits[ca].role !== "conclusion" || audits[ca].is_duplicate || audits[ca].is_echo) continue;
        audits[ca].eval_score = ao4;
        audits[ca].subtotal = ao4;
        audits[ca].max_subtotal = caps[3];
        audits[ca].critique = "Conclusion judged for evaluation: AO4 " + ao4 + "/" + caps[3] + (ao4 >= caps[3] ? " (justified decision in context)." : ".");
      }
    }

    total = reconcileAuditRows(total, audits, marks);

    var rules = {
      appWordsRequired: effective,
      appWordsFound: appDet.found,
      appWordsPassed: appDet.passed || !requiresApp,
      ao2CappedToZero: caps[1] > 0 && ao2 === 0,
      evalWordRequired: caps[3] > 0,
      evalWordsFound: evalScan.found,
      evalWordPassed: caps[3] === 0 || evalScan.passed || ao4 > 0,
      ao4CappedToZero: caps[3] > 0 && ao4 === 0,
      ruleNotes: ruleNotes
    };

    return result(total, [ao1, ao2, ao3, ao4], strengths, improvements, examinerNotes, snippet, level, {
      rules: rules,
      audits: audits,
      marksAwarded: verifiedRows,
      marksWithheld: withheldRows,
      levelDescription: levelDesc,
      requirementToLevel3: requirement,
      ao1fb: caps[0] === 0 ? "Not assessed for this mark tier (pure knowledge only)." : (ao1 === 0 ? "0/" + caps[0] + ": insufficient syllabus knowledge matching the mark scheme." : ao1 < caps[0] ? "Partial knowledge (" + ao1 + "/" + caps[0] + "): " + (singleRepeat ? "repeated point counted once; add a distinct point." : "cover all required mark scheme points.") : "Full 0264 mark scheme knowledge demonstrated."),
      ao2fb: caps[1] === 0 ? "Not assessed for this mark tier." : (ao2 === 0 ? "0/" + caps[1] + ": no concrete case study context applied." : ao2 < caps[1] ? "Partial application (" + ao2 + "/" + caps[1] + "): applied context in only some paragraphs (no carryover)." : "Explicitly applied to case study facts (" + appDet.found.slice(0, 3).join(", ") + ")."),
      ao3fb: caps[2] === 0 ? "Not assessed for this mark tier." : (ao3 === 0 ? "0/" + caps[2] + ": lacks explanatory connectives with a business mechanism." : ao3 < caps[2] ? "Partial analysis (" + ao3 + "/" + caps[2] + "): deepen causal chains inside each body paragraph." : "Clear multi-step cause-and-effect analysis linking decisions to commercial outcomes."),
      ao4fb: caps[3] === 0 ? "Not assessed for this mark tier." : (ao4Result ? ao4Result.feedback : "AO4 score: " + ao4 + "/" + caps[3] + ".")
    });
  }

  /* Final mark = the LOWER of the Qwen-assisted mark and the rule-only mark.
   * The local model may sharpen a paragraph judgement, but it can never lift
   * an award above what the deterministic audit supports. */
  function autoMark(answer, questionInfo, aiParagraphs) {
    /* The single-object payload form (Paper 1 / AI Marker page) is detected by
     * arity inside markCore, so the wrapper must forward the same arity. */
    var single = arguments.length === 1;
    function run(paras) { return single ? markCore(answer) : markCore(answer, questionInfo, paras); }
    var withAi = run(aiParagraphs);
    if (!aiParagraphs || !aiParagraphs.length || !withAi) return withAi;
    var ruleOnly = run(null);
    if (!ruleOnly || typeof ruleOnly.totalScore !== "number") return withAi;
    if (Number(ruleOnly.totalScore) >= Number(withAi.totalScore)) return withAi;
    var note = "[AI Agreement Rule] The local model scored this answer higher than the rule audit; the lower mark (" +
      ruleOnly.totalScore + "/" + ruleOnly.maxMarks + ") is awarded.";
    try {
      ruleOnly.examinerNotes = (ruleOnly.examinerNotes || "") + " " + note;
      ruleOnly.feedback = ruleOnly.examinerNotes;
      if (ruleOnly.ruleEnforcement && ruleOnly.ruleEnforcement.ruleNotes) ruleOnly.ruleEnforcement.ruleNotes.push(note);
      ruleOnly.isAiEvaluated = false;
    } catch (e) {}
    return ruleOnly;
  }

  /* ================================================================ */
  /* Optional local model (Transformers.js v3 ESM CDN, zero build)      */
  /* ================================================================ */

  var MODEL_ID = "SemiLunarz/qwen3-0.6b-igcse-0264-onnx";
  var TRANSFORMERS_CDN = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3";
  /* The model repo ships chat_template.jinja but does NOT embed it in
   * tokenizer_config.json, so Transformers.js cannot find it automatically.
   * Fetch the exact Qwen3 template from the same repo and pass it explicitly. */
  var CHAT_TEMPLATE_URL = "https://huggingface.co/" + MODEL_ID + "/resolve/main/chat_template.jinja";
  /* Exact copy of chat_template.jinja from SemiLunarz/qwen3-0.6b-igcse-0264-onnx.
   * Used verbatim when the repo fetch fails; never a simplified substitute. */
  var INLINE_CHAT_TEMPLATE = "{%- if tools %}\n    {{- '<|im_start|>system\\n' }}\n    {%- if messages[0].role == 'system' %}\n        {{- messages[0].content + '\\n\\n' }}\n    {%- endif %}\n    {{- \"# Tools\\n\\nYou may call one or more functions to assist with the user query.\\n\\nYou are provided with function signatures within <tools></tools> XML tags:\\n<tools>\" }}\n    {%- for tool in tools %}\n        {{- \"\\n\" }}\n        {{- tool | tojson }}\n    {%- endfor %}\n    {{- \"\\n</tools>\\n\\nFor each function call, return a json object with function name and arguments within <tool_call></tool_call> XML tags:\\n<tool_call>\\n{\\\"name\\\": <function-name>, \\\"arguments\\\": <args-json-object>}\\n</tool_call><|im_end|>\\n\" }}\n{%- else %}\n    {%- if messages[0].role == 'system' %}\n        {{- '<|im_start|>system\\n' + messages[0].content + '<|im_end|>\\n' }}\n    {%- endif %}\n{%- endif %}\n{%- set ns = namespace(multi_step_tool=true, last_query_index=messages|length - 1) %}\n{%- for forward_message in messages %}\n    {%- set index = (messages|length - 1) - loop.index0 %}\n    {%- set message = messages[index] %}\n    {%- set current_content = message.content if message.content is defined and message.content is not none else '' %}\n    {%- set tool_start = '<tool_response>' %}\n    {%- set tool_start_length = tool_start|length %}\n    {%- set start_of_message = current_content[:tool_start_length] %}\n    {%- set tool_end = '</tool_response>' %}\n    {%- set tool_end_length = tool_end|length %}\n    {%- set start_pos = (current_content|length) - tool_end_length %}\n    {%- if start_pos < 0 %}\n        {%- set start_pos = 0 %}\n    {%- endif %}\n    {%- set end_of_message = current_content[start_pos:] %}\n    {%- if ns.multi_step_tool and message.role == \"user\" and not(start_of_message == tool_start and end_of_message == tool_end) %}\n        {%- set ns.multi_step_tool = false %}\n        {%- set ns.last_query_index = index %}\n    {%- endif %}\n{%- endfor %}\n{%- for message in messages %}\n    {%- if (message.role == \"user\") or (message.role == \"system\" and not loop.first) %}\n        {{- '<|im_start|>' + message.role + '\\n' + message.content + '<|im_end|>' + '\\n' }}\n    {%- elif message.role == \"assistant\" %}\n        {%- set m_content = message.content if message.content is defined and message.content is not none else '' %}\n        {%- set content = m_content %}\n        {%- set reasoning_content = '' %}\n        {%- if message.reasoning_content is defined and message.reasoning_content is not none %}\n            {%- set reasoning_content = message.reasoning_content %}\n        {%- else %}\n            {%- if '</think>' in m_content %}\n                {%- set content = (m_content.split('</think>')|last).lstrip('\\n') %}\n                {%- set reasoning_content = (m_content.split('</think>')|first).rstrip('\\n') %}\n                {%- set reasoning_content = (reasoning_content.split('<think>')|last).lstrip('\\n') %}\n            {%- endif %}\n        {%- endif %}\n        {%- if loop.index0 > ns.last_query_index %}\n            {%- if loop.last or (not loop.last and (not reasoning_content.strip() == '')) %}\n                {{- '<|im_start|>' + message.role + '\\n<think>\\n' + reasoning_content.strip('\\n') + '\\n</think>\\n\\n' + content.lstrip('\\n') }}\n            {%- else %}\n                {{- '<|im_start|>' + message.role + '\\n' + content }}\n            {%- endif %}\n        {%- else %}\n            {{- '<|im_start|>' + message.role + '\\n' + content }}\n        {%- endif %}\n        {%- if message.tool_calls %}\n            {%- for tool_call in message.tool_calls %}\n                {%- if (loop.first and content) or (not loop.first) %}\n                    {{- '\\n' }}\n                {%- endif %}\n                {%- if tool_call.function %}\n                    {%- set tool_call = tool_call.function %}\n                {%- endif %}\n                {{- '<tool_call>\\n{\"name\": \"' }}\n                {{- tool_call.name }}\n                {{- '\", \"arguments\": ' }}\n                {%- if tool_call.arguments is string %}\n                    {{- tool_call.arguments }}\n                {%- else %}\n                    {{- tool_call.arguments | tojson }}\n                {%- endif %}\n                {{- '}\\n</tool_call>' }}\n            {%- endfor %}\n        {%- endif %}\n        {{- '<|im_end|>\\n' }}\n    {%- elif message.role == \"tool\" %}\n        {%- if loop.first or (messages[loop.index0 - 1].role != \"tool\") %}\n            {{- '<|im_start|>user' }}\n        {%- endif %}\n        {{- '\\n<tool_response>\\n' }}\n        {{- message.content }}\n        {{- '\\n</tool_response>' }}\n        {%- if loop.last or (messages[loop.index0 + 1].role != \"tool\") %}\n            {{- '<|im_end|>\\n' }}\n        {%- endif %}\n    {%- endif %}\n{%- endfor %}\n{%- if add_generation_prompt %}\n    {{- '<|im_start|>assistant\\n' }}\n    {%- if enable_thinking is defined and enable_thinking is false %}\n        {{- '<think>\\n\\n</think>\\n\\n' }}\n    {%- endif %}\n{%- endif %}";
  var chatTemplate = null;
  var chatTemplatePromise = null;
  var generator = null;
  var tfModule = null;
  var transformersPromise = null;
  var aiReady = false;
  var aiLoading = false;
  /* An EXPLICIT Instant Examiner choice is persisted in the learn site's raw
   * biz.* localStorage space (not EC.store's prefixed ecbiz_* space). Missing,
   * invalid or unreadable => the local AI default. Reading this at engine load
   * means the choice is respected on later visits in BOTH the learn practice
   * and the old workspace path — both load this same engine script. */
  var MARKER_MODE_KEY = "biz.marker_mode";
  function readPersistedEngineMode() {
    try {
      return (typeof localStorage !== "undefined" && localStorage.getItem(MARKER_MODE_KEY) === "instant") ? "instant" : "local";
    } catch (e) { return "local"; }
  }
  /* Which engine marking calls use. 'instant' forces the deterministic
   * examiner even when the downloaded model is ready; 'local' uses the model. */
  var engineMode = readPersistedEngineMode();

  /* Watchdog state. There is no module worker here, so the GPU/ONNX call itself
   * cannot truly be aborted: it runs on the main thread. What we CAN guarantee
   * is that the UI, status, busy flag and deterministic fallback always recover
   * from a stall, and that a late resolution is ignored (loadEpoch). */
  var LOAD_TIMEOUT_MS = 1200000;  /* 1200 s download / shader-compile budget */
  var MARK_TIMEOUT_MS = 300000;   /* idle timeout between streamed tokens */
  var REAUDIT_TIMEOUT_MS = 240000; /* per-paragraph re-audit budget */
  var MARK_TOTAL_MS = 300000;      /* absolute cap for one generation (5 min) */
  var aiBusy = false;             /* module-level guard: one generation at a time */
  var loadEpoch = 0;              /* rejects callbacks from a timed-out load */
  var loadTimer = null;
  var markTimer = null;
  var aiHeartbeat = null;         /* set while a generation is in flight */
  var stopCriteria = null;        /* Transformers.js InterruptableStoppingCriteria */

  function clearLoadTimer() { if (loadTimer !== null) { clearTimeout(loadTimer); loadTimer = null; } }
  function clearMarkTimer() { if (markTimer !== null) { clearTimeout(markTimer); markTimer = null; } }

  /* Resolve `promise` with `fallback` if it has not settled within `ms`.
   * The underlying work keeps running (no worker / no real abort) but the
   * caller is unblocked and can fall back deterministically. */
  function withTimeout(promise, ms, fallback) {
    if (!promise || typeof promise.then !== "function") return Promise.resolve(fallback);
    return new Promise(function (resolve) {
      var done = false;
      var timer = setTimeout(function () {
        if (done) return;
        done = true;
        resolve(fallback);
      }, ms);
      promise.then(function (v) {
        if (done) return;
        done = true; clearTimeout(timer); resolve(v);
      }, function () {
        if (done) return;
        done = true; clearTimeout(timer); resolve(fallback);
      });
    });
  }

  /* Public state/event API used by the header "Local AI" dropdown and by the
   * "Enable local AI" buttons in Paper 1 / Paper 2. */
  var aiListeners = [];
  var aiState = {
    status: "Local AI: not loaded — instant deterministic marker is active.",
    lastMarkFailure: "", /* most recent local-AI generation failure reason, for informational result notes */
    localAiRequested: false, /* true only after an explicit setMode('local'); the default engineMode is "local" and is NOT a request */
    ready: false, loading: false, progress: 0, percent: 0,
    device: "webgpu", reason: deviceReason(), mode: engineMode
  };
  /* Real device detection (§4.4): navigator.deviceMemory + navigator.gpu.
   * The sync label is available immediately; an async adapter probe below
   * refines it (e.g. Safari-on-macOS, or no hardware adapter at all). */
  function deviceMemoryGb() {
    try { var m = Number(navigator.deviceMemory); return isFinite(m) && m > 0 ? m : 0; }
    catch (e) { return 0; }
  }
  function deviceReason() {
    try {
      var ua = navigator.userAgent || "";
      var ios = /iPhone|iPad|iPod/.test(ua);
      var macSafari = /Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome/.test(ua);
      if (ios) return "iOS / iPadOS Safari memory cap (< 2 GB tab limit)";
      var mem = deviceMemoryGb();
      if (navigator.gpu) {
        if (macSafari) return "macOS Safari Desktop WebGPU";
        return "Desktop WebGPU (" + (mem ? mem + " GB" : "16 GB") + " RAM)";
      }
      if (macSafari) return "macOS Safari Desktop WebGPU";
      if (mem) return "Device RAM (" + mem + " GB)";
      return "WebGPU hardware adapter unavailable";
    } catch (e) { return "WebGPU hardware adapter unavailable"; }
  }
  /* Refine the label once the WebGPU adapter probe resolves. Never blocks load. */
  function probeGpuAdapter() {
    try {
      if (!navigator.gpu || typeof navigator.gpu.requestAdapter !== "function") return;
      navigator.gpu.requestAdapter().then(function (adapter) {
        /* GGUF/llama.cpp runs on CPU/WASM; a WebGPU adapter probe must not
         * overwrite that label with a GPU description. */
        if (generator && generator.isWllama) return;
        if (!adapter) {
          aiState.reason = "WebGPU hardware adapter unavailable";
          aiState.device = "wasm";
          emitAi(); updateDownloadBanner();
          return;
        }
        var ua = navigator.userAgent || "";
        if (/Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome/.test(ua)) {
          aiState.reason = "macOS Safari Desktop WebGPU";
        }
        emitAi(); updateDownloadBanner();
      })["catch"](function () {});
    } catch (e) {}
  }

  function emitAi() {
    for (var i = 0; i < aiListeners.length; i++) {
      try { aiListeners[i](aiState); } catch (e) {}
    }
  }

  /* Called by the Paper 1 / Paper 2 engine toggle. Changing the mode is a
   * state change only: it must not start a download or a generation. */
  function setEngineMode(next) {
    var mode = String(next) === "instant" ? "instant" : "local";
    /* Persist an EXPLICIT choice only. 'instant' is stored under the raw biz.*
     * key; choosing Local removes it so the engine default stays local on later
     * visits. A storage failure must never break the mode switch itself. */
    try {
      if (typeof localStorage !== "undefined") {
        if (mode === "instant") localStorage.setItem(MARKER_MODE_KEY, "instant");
        else localStorage.removeItem(MARKER_MODE_KEY);
      }
    } catch (e) {}
    /* Set the request flag BEFORE the early return: setMode('local') is usually
     * a no-op because the default engineMode is already "local", but the call
     * itself is the explicit request that distinguishes it from that default. */
    var wasRequested = aiState.localAiRequested;
    aiState.localAiRequested = (mode === "local");
    if (engineMode === mode) {
      if (wasRequested !== aiState.localAiRequested) emitAi();
      return mode;
    }
    engineMode = mode;
    aiState.mode = mode;
    emitAi();
    return mode;
  }

  function el(id) { return (typeof document !== "undefined") ? document.getElementById(id) : null; }

  function updateFileNotice() {
    var notice = el("ec-ai-file-notice");
    if (notice) notice.hidden = (window.location.protocol !== "file:");
  }

  function showProgress() {
    var bar = el("ec-ai-progress");
    if (bar) { bar.value = 0; bar.style.width = "2%"; bar.style.display = "block"; }
  }
  function setProgress(pct) {
    var bar = el("ec-ai-progress");
    if (!bar) return;
    var n = Number(pct);
    if (!isFinite(n)) n = 0;
    n = Math.max(0, Math.min(100, Math.round(n)));
    bar.value = n;
    bar.style.width = (n === 100 ? "100%" : Math.max(2, n) + "%");
  }
  function hideProgress() {
    var bar = el("ec-ai-progress");
    if (bar) { bar.value = 100; bar.style.width = "100%"; bar.style.display = "none"; }
  }

  /* Background-download banner (§4.4). Sky = WebGPU download, amber = WASM
   * fallback / unavailable. Always visible while aiLoading is true. */
  var BG_HELP = "Downloading in the background — you can still click Submit anytime to mark immediately with Instant CIE 0264 Examiner!";
  var BG_SIZE = "Preparing Qwen 3 0.6B (~640 MB)…";
  function updateDownloadBanner() {
    var banner = el("ec-ai-bg-banner");
    if (!banner) return;
    if (!aiLoading) { banner.style.display = "none"; return; }
    var amber = /wasm|unavailable|retry/i.test(aiState.reason || "");
    banner.style.display = "block";
    banner.style.borderLeftColor = amber ? "#b45309" : "#0284c7";
    banner.style.background = amber ? "#fffbeb" : "#f0f9ff";
    banner.style.color = amber ? "#7c2d12" : "#0c4a6e";
    var sizeEl = el("ec-ai-bg-size"), helpEl = el("ec-ai-bg-help"), devEl = el("ec-ai-bg-device");
    if (sizeEl) sizeEl.textContent = BG_SIZE;
    if (helpEl) helpEl.textContent = BG_HELP;
    if (devEl) devEl.textContent = aiState.reason || deviceReason();
  }
  function setDownloadBanner(on) {
    aiLoading = !!on;
    aiState.loading = !!on;
    updateDownloadBanner();
    emitAi();
  }

  /* BraceDepthTracker (§4.5 item 3). Tracks brace depth while streaming so we
   * can interrupt generation at the closing `}` of the first balanced JSON
   * object, and can ignore trailing prose when parsing. Transformers.js v3 has
   * no built-in string stop criterion in this build, so InterruptableStopping-
   * Criteria is driven from the stream instead; a leading `{` is prefilled into
   * the prompt. NOTE: without a worker the interrupt is cooperative (checked
   * between generated tokens) and the main-thread GPU pass cannot be cancelled
   * mid-flight — extractJsonObject remains the guaranteed safety net. */
  var braceStop = null;
  function createBraceDepthTracker(initialDepth) {
    /* The prompt is prefilled with "{", so generation starts one level deep. */
    var depth = initialDepth || 0, inStr = false, esc = false,
      started = (initialDepth || 0) > 0, complete = false;
    return {
      isComplete: function () { return complete; },
      feed: function (chunk) {
        var s = String(chunk == null ? "" : chunk);
        for (var i = 0; i < s.length && !complete; i++) {
          var c = s.charAt(i);
          if (inStr) { if (esc) esc = false; else if (c === "\\") esc = true; else if (c === '"') inStr = false; continue; }
          if (c === '"') { inStr = true; continue; }
          if (c === "{") { depth++; started = true; continue; }
          if (c === "}" && started) { depth--; if (depth <= 0) complete = true; }
        }
        return complete;
      },
      sliceComplete: function (raw) {
        var s = String(raw || "");
        var start = s.indexOf("{");
        if (start === -1) return s;
        depth = 0; inStr = false; esc = false; started = false; complete = false;
        for (var i = start; i < s.length; i++) {
          var c = s.charAt(i);
          if (inStr) { if (esc) esc = false; else if (c === "\\") esc = true; else if (c === '"') inStr = false; continue; }
          if (c === '"') { inStr = true; continue; }
          if (c === "{") depth++;
          else if (c === "}") { depth--; if (depth === 0) { complete = true; return s.slice(start, i + 1); } }
        }
        return s;
      }
    };
  }

  /* Streaming draft output: a small label plus a pre-wrapped text body. */
  function streamStart() {
    var box = el("ec-ai-stream");
    if (!box) return;
    box.innerHTML = '<div class="ec-meta" style="text-transform:none;letter-spacing:0;margin:0 0 6px"><strong>Local AI draft output</strong></div><div class="ec-ai-stream-body"></div>';
    box.style.display = "block";
  }
  function streamToken(token) {
    if (token == null) return;
    /* Heartbeat: any token proves the model is alive, so push the deadline out. */
    if (aiHeartbeat) { try { aiHeartbeat(); } catch (e) {} }
    if (braceStop && braceStop.feed(token) && stopCriteria && stopCriteria.interrupt) {
      try { stopCriteria.interrupt(); } catch (e) {}
    }
    var box = el("ec-ai-stream");
    if (!box) return;
    var body = box.querySelector ? box.querySelector(".ec-ai-stream-body") : null;
    if (!body) { box.appendChild(document.createTextNode(String(token))); return; }
    body.textContent = (body.textContent || "") + String(token);
  }
  function streamFail() {
    var box = el("ec-ai-stream");
    if (box) { box.style.display = "none"; box.innerHTML = ""; }
  }
  /* Show the complete model draft once generation finishes. Streaming can
   * emit partial tokens; the final text is the authoritative full output. */
  function streamFinish(text) {
    var box = el("ec-ai-stream");
    if (!box) return;
    var body = box.querySelector ? box.querySelector(".ec-ai-stream-body") : null;
    if (!body) { streamStart(); body = box.querySelector ? box.querySelector(".ec-ai-stream-body") : null; }
    if (!body) return;
    var clean = String(text || "").replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/<think>[\s\S]*$/gi, "").trim();
    if (clean) body.textContent = clean.slice(0, 2000);
  }

  /* Cache the dynamic-import promise. The import() call lives in an inline
   * module script (see dynamicImport) so CSP policies without unsafe-eval work. */
  function loadTransformers() {
    if (transformersPromise) return transformersPromise;
    transformersPromise = new Promise(function (resolve, reject) {
      var dynImport = dynamicImport;
      var p;
      try { p = dynImport(TRANSFORMERS_CDN); }
      catch (e) { reject(e); return; }
      if (!p || typeof p.then !== "function") { reject(new Error("dynamic import failed")); return; }
      p.then(function (mod) { tfModule = mod; resolve(mod); }, reject);
    });
    transformersPromise["catch"](function () { transformersPromise = null; });
    return transformersPromise;
  }

  /* ---- GGUF / wllama (llama.cpp WASM) engine, same loader style as Economics ---- *
   * The quantized GGUF model runs entirely on the CPU through llama.cpp/WASM.
   * It avoids the 650 MB WebGPU ONNX download and its shader-compile stall, and
   * the streamed completion is usually quicker on modest hardware.             */
  var GGUF_BASE = "https://huggingface.co/SemiLunarz/0264-marker-v5-gguf/resolve/main/";
  var WLLAMA_PATH = "https://cdn.jsdelivr.net/npm/@wllama/wllama@3.13.0/esm/";
  var GGUF_CACHE = "ecbiz-business-qwen3-gguf-v5";
  var GGUF_CACHED_KEY = "qwen3_gguf_cached_v5";

  function dynamicImport(url) {
    return new Promise(function (resolve, reject) {
      var okName = "__ecImportOk" + Math.random().toString(36).slice(2);
      var errName = "__ecImportErr" + Math.random().toString(36).slice(2);
      var s = document.createElement("script");
      function cleanup() {
        try { delete window[okName]; delete window[errName]; } catch (e) {}
        if (s.parentNode) s.parentNode.removeChild(s);
      }
      window[okName] = function (mod) { cleanup(); resolve(mod); };
      window[errName] = function () { cleanup(); reject(new Error("module load failed: " + url)); };
      s.type = "module";
      s.textContent = "import(" + JSON.stringify(url) + ").then(window[" + JSON.stringify(okName) + "], window[" + JSON.stringify(errName) + "]);";
      document.head.appendChild(s);
    });
  }
  /* ---- Download robustness: idle timeout (not a total one), byte progress, cancel, retries ---- *
   * Parts already saved in Cache Storage are kept, so a dropped connection, a
   * closed tab or iOS suspending the page resumes from the next part.         */
  var GGUF_PART_BYTES = 50331648;           /* 48 MiB per part in the pinned repo */
  var GGUF_TOTAL_BYTES = 639446912;         /* 12 x 48 MiB + a 33.8 MiB last part */
  var IDLE_MS = 60000;                      /* a part that sends no data for 60 s is retried */
  var GGUF_MANIFEST_URL = GGUF_BASE + "SHA256SUMS";
  function namedError(message, kind) { var e = new Error(message); e.kind = kind; return e; }
  function isQuotaError(e) { return !!e && (e.name === "QuotaExceededError" || /quota|exceeded|storage.*full/i.test(String(e.message || ""))); }
  function friendlyLoadError(e, label) {
    label = label || "this device";
    if (e && e.kind) return e;
    var text = String((e && e.message) || e || "");
    if (e && e.name === "AbortError") return namedError("download paused — finished parts are kept", "cancelled");
    if (isQuotaError(e)) return namedError("not enough free storage on " + label + " to save the model; free up space, then retry", "quota");
    if (/memory|allocation|out of bounds|Aborted\(|RangeError|OOM/i.test(text)) return namedError(label + " ran out of memory loading the model", "memory");
    if (/stalled|timed out/i.test(text)) return namedError("the download stalled (no data for a minute); retry to resume — finished parts are kept", "network");
    if (/fetch|network|load failed|connection/i.test(text) || (e && e.name === "TypeError")) return namedError("the connection dropped; retry to resume — finished parts are kept", "network");
    return namedError(text.slice(0, 160) || "download failed", "other");
  }
  function fetchOnce(url, signal, onBytes) {
    var ctl = (typeof AbortController === "function") ? new AbortController() : null;
    var stalled = false, timer = null, wake = null;
    /* a stall also rejects the pending read, in case the browser does not end the stream on abort */
    var stallSignal = new Promise(function (resolve, reject) { wake = reject; });
    stallSignal["catch"](function () {});
    function stop() { if (ctl) { try { ctl.abort(); } catch (e) {} } }
    function arm() { if (timer !== null) clearTimeout(timer); timer = setTimeout(function () { stalled = true; stop(); wake(new Error("The download stalled")); }, IDLE_MS); }
    function done() { if (timer !== null) { clearTimeout(timer); timer = null; } if (signal && signal.removeEventListener) signal.removeEventListener("abort", stop); }
    if (signal && signal.addEventListener) signal.addEventListener("abort", stop);
    var reader0 = { r: null };
    arm();
    return Promise.race([fetch(url, { cache: "no-store", credentials: "omit", signal: ctl ? ctl.signal : undefined }), stallSignal]).then(function (r) {
      if (!r.ok) { var he = namedError("model download unavailable (" + r.status + ")", "http"); he.status = r.status; throw he; }
      var reader = reader0.r = r.body && typeof r.body.getReader === "function" ? r.body.getReader() : null;
      if (!reader) return r.blob().then(function (b) { if (onBytes) onBytes((b && b.size) || 0); return b; });
      var chunks = [];
      function pump() {
        arm();
        return Promise.race([reader.read(), stallSignal]).then(function (step) {
          if (step.done) return new Blob(chunks);
          chunks.push(step.value);
          if (onBytes) onBytes(step.value.length);
          return pump();
        });
      }
      return pump();
    }).then(function (b) { done(); return b; }, function (err) {
      done();
      if (stalled && reader0.r && reader0.r.cancel) { try { reader0.r.cancel()["catch"](function () {}); } catch (e) {} }
      throw stalled ? new Error("The download stalled") : err;
    });
  }
  /* One part, retried up to 3 times (2 s, 4 s apart). A 4xx answer is final. */
  function ggufFetchPart(url, signal, onBytes) {
    var attempts = 3;
    function attempt(n) {
      if (signal && signal.aborted) { var ab = new Error("cancelled"); ab.name = "AbortError"; return Promise.reject(ab); }
      var got = 0;
      return fetchOnce(url, signal, function (k) { got += k; if (onBytes) onBytes(k); })["catch"](function (err) {
        if (onBytes && got) onBytes(-got); /* never count a retried part twice */
        if ((err && err.name === "AbortError" && signal && signal.aborted) || n >= attempts ||
            (err && err.kind === "http" && err.status >= 400 && err.status < 500 && err.status !== 429)) throw err;
        return new Promise(function (r) { setTimeout(r, 2000 * n); }).then(function () { return attempt(n + 1); });
      });
    }
    return attempt(1);
  }
  function hexSha256(blob) {
    return blob.arrayBuffer().then(function (buf) { return crypto.subtle.digest("SHA-256", buf); }).then(function (d) {
      return Array.prototype.map.call(new Uint8Array(d), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
    });
  }
  /* Qwen3 ChatML with thinking off: identical to the template the ONNX path used. */
  function qwenChatPrompt(messages) {
    var out = "";
    for (var i = 0; i < messages.length; i++) {
      out += "<|im_start|>" + messages[i].role + "\n" + String(messages[i].content == null ? "" : messages[i].content) + "<|im_end|>\n";
    }
    return out + "<|im_start|>assistant\n<think>\n\n</think>\n\n";
  }

  /* ---- Device capability, decided before anything is downloaded ---- *
   * WebAssembly SIMD + exception handling (wllama needs both), WebGPU adapter and
   * its buffer limits, cross-origin isolation (threads), device memory (iOS has
   * no navigator.deviceMemory, so its class is used), free storage vs the
   * model, Data Saver / cellular, and whether an earlier load closed the page. */
  var WASM_SIMD = [0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11];
  var WASM_EXC = [0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 8, 1, 6, 0, 6, 64, 25, 11, 11];
  var MIN_GPU_BUFFER = 256 * 1048576;
  var LOADING_FLAG = "ecbiz_business_ai_loading";
  function within(p, ms, fallback) {
    return new Promise(function (resolve) {
      var t = setTimeout(function () { resolve(fallback); }, ms);
      Promise.resolve(p).then(function (v) { clearTimeout(t); resolve(v); }, function () { clearTimeout(t); resolve(fallback); });
    });
  }
  function markLoadingFlag(backend) {
    try { localStorage.setItem(LOADING_FLAG, JSON.stringify({ at: Date.now(), backend: backend })); } catch (e) {}
  }
  function clearLoadingFlag() { try { localStorage.removeItem(LOADING_FLAG); } catch (e) {} }
  var LOADING_FLAG_STALE_MS = 2 * 60 * 1000;
  function readLoadingFlag() {
    try {
      var raw = localStorage.getItem(LOADING_FLAG);
      if (raw == null || raw === "") return null;
      var f = null;
      try { f = JSON.parse(raw); } catch (e) {}
      if (f && typeof f === "object") return typeof f.at === "number" && isFinite(f.at) ? f : { at: 0 };
      if (typeof f === "number" && isFinite(f) && f > 0) return { at: f };
      return { at: 0 };
    } catch (e) { return null; }
  }
  /* Clear a flag this page is not actively loading: when it is over 2 minutes old,
     or when the saved model parts it was loading are not all in Cache Storage. */
  function sweepStaleLoadingFlag(parts) {
    var f = readLoadingFlag();
    if (!f || aiLoading) return false;
    if (!f.at || Date.now() - f.at > LOADING_FLAG_STALE_MS) {
      clearLoadingFlag();
      try { if (typeof console !== "undefined" && console.log) console.log("[Local AI] cleared stale loading flag"); } catch (e) {}
      return true;
    }
    if (parts && parts.total > 0 && parts.parts < parts.total) {
      clearLoadingFlag();
      try { if (typeof console !== "undefined" && console.log) console.log("[Local AI] cleared loading flag (saved model parts incomplete)"); } catch (e) {}
      return true;
    }
    return false;
  }
  function previousLoadCrashed() {
    var f = readLoadingFlag();
    if (!f || aiLoading) return null;
    return Date.now() - f.at < 7 * 864e5 ? f : null;
  }
  /* a normal navigation or tab close is not a crash */
  try { if (typeof window.addEventListener === "function") window.addEventListener("pagehide", function () { if (aiLoading) clearLoadingFlag(); }); } catch (e) {}
  /* On script load, drop a leftover flag from a closed/crashed page straight away. */
  sweepStaleLoadingFlag(null);
  cachedGgufParts().then(function (parts) { sweepStaleLoadingFlag(parts); })["catch"](function () {});

  function cachedGgufParts() {
    if (typeof caches === "undefined" || !caches || typeof caches.open !== "function") return Promise.resolve({ parts: 0, bytes: 0, total: 0 });
    return caches.has(GGUF_CACHE).then(function (has) { return has ? caches.open(GGUF_CACHE) : null; }).then(function (cache) {
      if (!cache) return { parts: 0, bytes: 0, total: 13 };
      return cache.keys().then(function (reqs) {
        var n = 0;
        for (var i = 0; i < reqs.length; i++) if (/model\.part-\d{2}$/.test(String(reqs[i].url))) n++;
        return { parts: n, bytes: Math.min(GGUF_TOTAL_BYTES, n * GGUF_PART_BYTES), total: 13 };
      });
    })["catch"](function () { return { parts: 0, bytes: 0, total: 13 }; });
  }
  function gatherDeviceFacts() {
    var nav = (typeof navigator !== "undefined" && navigator) || {};
    var W = (typeof WebAssembly !== "undefined") ? WebAssembly : null;
    function valid(bytes) { try { return !!(W && W.validate(new Uint8Array(bytes))); } catch (e) { return false; } }
    var mem64 = false;
    try { new W.Memory({ address: "i64", initial: BigInt(1) }); mem64 = true; } catch (e) {}
    var conn = nav.connection || {};
    var facts = {
      ua: String(nav.userAgent || ""), touch: Number(nav.maxTouchPoints) || 0,
      wasm: !!(W && typeof W.validate === "function"), simd: valid(WASM_SIMD), exceptions: valid(WASM_EXC),
      jspi: !!(W && W.Suspending), mem64: mem64,
      threads: (typeof crossOriginIsolated !== "undefined" && !!crossOriginIsolated) && typeof SharedArrayBuffer === "function",
      deviceMemory: Number(nav.deviceMemory) || 0,
      saveData: !!conn.saveData, cellular: conn.type === "cellular", slowNetwork: /(^|-)2g$/.test(conn.effectiveType || ""),
      cacheStorage: true, gpu: { available: false }, storage: {}, crashed: previousLoadCrashed()
    };
    var cacheCheck = (typeof caches !== "undefined" && caches && typeof caches.has === "function")
      ? within(caches.has(GGUF_CACHE).then(function () { return true; }), 3000, false)
      /* no Cache Storage at all: the model can still run from memory this visit */
      : Promise.resolve(typeof caches === "undefined" ? "none" : false);
    var gpuCheck = (nav.gpu && typeof nav.gpu.requestAdapter === "function")
      ? within(nav.gpu.requestAdapter(), 4000, null).then(function (a) {
        if (!a) return { available: false, noAdapter: true };
        var l = a.limits || {};
        return {
          available: true, fallback: !!(a.isFallbackAdapter || (a.info && a.info.isFallbackAdapter)),
          maxBufferSize: Number(l.maxBufferSize) || 0, maxStorageBufferBindingSize: Number(l.maxStorageBufferBindingSize) || 0
        };
      })
      : Promise.resolve({ available: false });
    var storageCheck = (nav.storage && typeof nav.storage.estimate === "function")
      ? within(nav.storage.estimate(), 3000, null).then(function (est) {
        return est ? { quota: Number(est.quota) || 0, usage: Number(est.usage) || 0 } : {};
      })
      : Promise.resolve({});
    return Promise.all([cacheCheck, gpuCheck, storageCheck, cachedGgufParts()]).then(function (r) {
      facts.cacheStorage = r[0] === "none" ? "none" : !!r[0];
      facts.gpu = r[1]; facts.storage = r[2]; facts.cachedBytes = r[3].bytes; facts.cachedParts = r[3].parts;
      sweepStaleLoadingFlag(r[3]);
      facts.crashed = previousLoadCrashed();
      return facts;
    });
  }
  var DEVICE_LABELS = {
    iphone: "this iPhone", ipad: "this iPad", "android-phone": "this Android phone", "android-tablet": "this Android tablet",
    chromebook: "this Chromebook", mac: "this Mac", windows: "this Windows computer", linux: "this computer", other: "this device"
  };
  function classifyDevice(ua, touch) {
    if (/iPhone|iPod/.test(ua)) return "iphone";
    if (/iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1)) return "ipad";
    if (/Android/.test(ua)) return /Mobile/.test(ua) ? "android-phone" : "android-tablet";
    if (/CrOS/.test(ua)) return "chromebook";
    if (/Macintosh|Mac OS X/.test(ua)) return "mac";
    if (/Windows/.test(ua)) return "windows";
    if (/Linux|X11/.test(ua)) return "linux";
    return "other";
  }
  function browserName(ua) {
    if (/iPhone|iPod|iPad/.test(ua)) return "safari"; /* every iOS browser is WebKit underneath */
    if (/Firefox\/|FxiOS/.test(ua)) return "firefox";
    if (/Edg\//.test(ua)) return "edge";
    if (/Chrome\/|CriOS|Chromium/.test(ua)) return "chrome";
    if (/Safari\//.test(ua)) return "safari";
    return "other";
  }
  function roundMb(b) { return Math.max(1, Math.round(b / 1e6 / 10) * 10); }
  function capFirst(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* Pure: facts in, decision out (tests drive it with plain objects). */
  function decideDevice(facts, model) {
    var device = classifyDevice(facts.ua || "", facts.touch || 0), label = DEVICE_LABELS[device], browser = browserName(facts.ua || "");
    var ios = device === "iphone" || device === "ipad";
    var mobile = ios || device === "android-phone" || device === "android-tablet";
    var reasons = [], notes = [], verdict = "ok";
    function block(t) { verdict = "no"; reasons.push(t); }
    function warn(t) { if (verdict === "ok") verdict = "warn"; reasons.push(t); }
    var gpu = facts.gpu || {};
    var fits = (!gpu.maxBufferSize || gpu.maxBufferSize >= MIN_GPU_BUFFER) &&
      (!gpu.maxStorageBufferBindingSize || gpu.maxStorageBufferBindingSize >= MIN_GPU_BUFFER);
    var backend = gpu.available && !gpu.fallback && fits ? "webgpu" : "wasm";
    var compat = !facts.jspi || !facts.mem64;
    if (!facts.wasm) block("This browser cannot run WebAssembly, which the local AI needs.");
    else if (!facts.simd || !facts.exceptions) {
      block(ios ? "The local AI needs iOS 16.4 or later. Update in Settings → General → Software Update."
        : "This browser is too old for the local AI. Update it, or use a current Chrome, Edge, Firefox or Safari.");
    }
    if (facts.cacheStorage === false) block("This browser window cannot save the model (private browsing, or site data is blocked). Open the site in a normal window.");
    var need = Math.max(0, model.bytes - (model.cachedBytes || 0));
    var st = facts.storage || {}, quota = st.quota || 0, usage = st.usage || 0;
    var free = quota ? Math.max(0, quota - usage) : null;
    if (free !== null && need && free < need * 1.05 + 50e6) {
      block("The local AI needs about " + roundMb(need) + " MB of free storage, but this browser can only save about " + roundMb(free) + " MB more. " +
        (ios ? "Free up space in Settings → General → " + (device === "iphone" ? "iPhone" : "iPad") + " Storage, then try again." : "Free up space on " + label + ", then try again."));
    }
    var cpuMemory = model.bytes + (model.kvBytes != null ? model.kvBytes : 470e6) + (model.runtimeBytes != null ? model.runtimeBytes : 60e6);
    var heavy = cpuMemory > 0.9e9;
    var mem = facts.deviceMemory || 0;
    if (mem && mem <= 1) block(capFirst(label) + " has about " + (mem < 1 ? "less than 1" : "1") + " GB of memory; the local AI needs at least 3 GB.");
    else if (mem && mem <= 2) warn(capFirst(label) + " has about 2 GB of memory, so the page may close while the AI loads.");
    else if (ios && backend === "wasm" && heavy) warn("On " + label + " the AI runs on the processor and needs about " + (cpuMemory / 1e9).toFixed(1) + " GB of memory, so older models may close the page while it loads.");
    else if (mobile && !mem && backend === "wasm" && heavy) warn("On " + label + " the AI needs about " + (cpuMemory / 1e9).toFixed(1) + " GB of memory, so the page may close on phones with little memory.");
    if (facts.crashed && verdict !== "no") warn("Last time the local AI was loading here, the page closed before it finished (usually because the device ran short of memory).");
    if (facts.saveData) notes.push("Data Saver is on, so the download waits for you to start it.");
    else if (facts.slowNetwork) notes.push("The connection looks slow; the download can take a long time.");
    var summary = "On " + label + " the AI uses about " + roundMb(model.bytes) + " MB of storage" + (mobile || facts.cellular ? " and works best on Wi-Fi" : "") + ".";
    var speed = backend === "webgpu" ? "It runs on the graphics chip (WebGPU)."
      : compat ? "It runs on the processor in " + (browser === "firefox" ? "Firefox" : "Safari") + " compatibility mode, so marking can take a few minutes" + (browser === "firefox" && !mobile ? " (Chrome or Edge are faster)" : "") + "."
        : "It runs on the processor (no WebGPU here), so marking can take a minute or two.";
    var cached = (model.cachedBytes || 0) >= model.bytes;
    return {
      device: device, label: label, browser: browser, mobile: mobile, ios: ios, verdict: verdict, backend: backend,
      reasons: reasons, notes: notes, summary: summary, speed: speed, compat: compat, threads: !!facts.threads,
      memoryGB: mem || null, memoryEstimated: !mem, storage: { quota: quota || null, free: free, need: need }, cached: cached,
      autoLoad: verdict === "ok" && !facts.saveData && (cached || (!mobile && !facts.cellular))
    };
  }
  var lastDevice = null;
  function assessDevice() {
    return gatherDeviceFacts().then(function (facts) {
      /* measured with llama.cpp: 604 MiB weights, 448 MiB KV cache at 4096 tokens, 32 MiB compute */
      lastDevice = decideDevice(facts, { bytes: GGUF_TOTAL_BYTES, cachedBytes: facts.cachedBytes, kvBytes: 470e6, runtimeBytes: 60e6 });
      lastDevice.cachedParts = facts.cachedParts;
      aiState.capability = lastDevice;
      aiState.cachedBytes = facts.cachedBytes;
      /* a block that no longer applies (space freed, model saved) is lifted */
      if (aiState.errorKind === "unsupported" && (lastDevice.verdict !== "no" || lastDevice.cached)) { aiState.error = ""; aiState.errorKind = ""; }
      return lastDevice;
    })["catch"](function () {
      lastDevice = decideDevice({ ua: "", wasm: true, simd: true, exceptions: true, cacheStorage: true }, { bytes: GGUF_TOTAL_BYTES });
      return lastDevice;
    });
  }
  /* Keep the screen on during a long download where the browser supports it. */
  function keepScreenAwake() {
    var nav = (typeof navigator !== "undefined" && navigator) || {};
    if (!nav.wakeLock || typeof nav.wakeLock.request !== "function" || typeof document === "undefined") return function () {};
    var lock = null, active = true;
    function take() {
      if (!active || document.visibilityState === "hidden") return;
      nav.wakeLock.request("screen").then(function (l) { if (active) lock = l; else l.release()["catch"](function () {}); }, function () {});
    }
    function again() { if (document.visibilityState === "visible" && (!lock || lock.released)) take(); }
    take();
    if (document.addEventListener) document.addEventListener("visibilitychange", again);
    return function () {
      active = false;
      if (document.removeEventListener) document.removeEventListener("visibilitychange", again);
      if (lock && lock.release) { try { lock.release()["catch"](function () {}); } catch (e) {} }
      lock = null;
    };
  }
  function deadline(p, ms, what) {
    return new Promise(function (resolve, reject) {
      var t = setTimeout(function () { var e = new Error(what + " timed out"); e.name = "TimeoutError"; reject(e); }, ms);
      Promise.resolve(p).then(function (v) { clearTimeout(t); resolve(v); }, function (e) { clearTimeout(t); reject(e); });
    });
  }

  var _ggufBlobs = [];
  var downloadCtl = null;
  /* The manifest lists each part's SHA-256. A saved copy is used when the
   * network is unavailable, so a downloaded model also loads offline. */
  function readManifest(cache) {
    return deadline(fetch(GGUF_MANIFEST_URL, { cache: "no-store", credentials: "omit" }), 30000, "the model list").then(function (r) {
      if (!r.ok) throw namedError("model download unavailable (" + r.status + ")", "http");
      return r.text();
    }).then(function (text) {
      if (cache && typeof Response === "function") { try { cache.put(GGUF_MANIFEST_URL, new Response(text))["catch"](function () {}); } catch (e) {} }
      return text;
    }, function (err) {
      if (!cache) throw friendlyLoadError(err);
      return cache.match(GGUF_MANIFEST_URL).then(function (hit) { if (!hit) throw friendlyLoadError(err); return hit.text(); });
    });
  }
  function openWllamaGenerator(progressCb, isStale, opts) {
    opts = opts || {};
    var signal = opts.signal, label = opts.label || "this device";
    var cachePromise = (typeof caches !== "undefined" && caches.open) ? caches.open(GGUF_CACHE)["catch"](function () { return null; }) : Promise.resolve(null);
    return cachePromise.then(function (cache) {
      return readManifest(cache).then(function (manifest) {
        var lines = String(manifest).trim().split("\n"), parts = [];
        for (var i = 0; i < lines.length; i++) {
          var m = /^([a-f0-9]{64})\s+\*?(model\.part-\d{2})$/.exec(lines[i].trim());
          if (!m || m[2] !== "model.part-" + ("0" + i).slice(-2)) throw new Error("model manifest is incomplete");
          parts.push({ hash: m[1], url: GGUF_BASE + m[2] });
        }
        if (!parts.length) throw new Error("model manifest is empty");
        var total = parts.length === 13 ? GGUF_TOTAL_BYTES : parts.length * GGUF_PART_BYTES;
        var blobs = _ggufBlobs = [], index = 0, doneBytes = 0, current = 0;
        function tell(phase) {
          progressCb({ status: "gguf_progress", phase: phase, progress: Math.min(1, (doneBytes + current) / total), index: index, total: parts.length, loaded: doneBytes + current, bytes: total });
        }
        function next() {
          if (index >= parts.length) return Promise.resolve();
          if (isStale()) return Promise.reject(namedError("download paused — finished parts are kept", "cancelled"));
          var part = parts[index];
          current = 0;
          return (cache ? cache.match(part.url)["catch"](function () { return null; }) : Promise.resolve(null)).then(function (cached) {
            var fromCache = cached ? cached.blob().then(function (b) {
              return hexSha256(b).then(function (sum) {
                if (sum === part.hash) return b;
                /* a damaged saved part is replaced in the same run */
                if (cache) cache["delete"](part.url);
                return null;
              });
            }, function () { return null; }) : Promise.resolve(null);
            return fromCache.then(function (blob) {
              if (blob) { tell("read"); return { blob: blob, saved: true }; }
              tell("download");
              return ggufFetchPart(part.url, signal, function (k) { current += k; tell("download"); }).then(function (b) {
                return hexSha256(b).then(function (sum) {
                  if (sum !== part.hash) throw namedError("a model file failed verification; retry the download", "verify");
                  return { blob: b, saved: false };
                });
              }, function (err) { throw friendlyLoadError(err, label); });
            });
          }).then(function (got) {
            if (got.saved || !cache || typeof Response !== "function") return got.blob;
            var put;
            try { put = cache.put(part.url, new Response(got.blob)); } catch (e) { put = Promise.reject(e); }
            return Promise.resolve(put).then(function () {
              /* hold the saved (disk-backed) copy instead of the downloaded bytes in memory */
              return cache.match(part.url).then(function (hit) { return hit ? hit.blob() : got.blob; })["catch"](function () { return got.blob; });
            }, function (err) {
              if (isQuotaError(err)) throw friendlyLoadError(err, label);
              return got.blob;
            });
          }).then(function (blob) {
            blobs.push(blob);
            index++;
            doneBytes += (blob && blob.size) || Math.min(GGUF_PART_BYTES, total - doneBytes);
            current = 0;
            tell(index >= parts.length ? "done" : "download");
            return next();
          });
        }
        return next();
      }).then(function () {
        progressCb({ status: "gguf_loading" });
        return deadline(dynamicImport(WLLAMA_PATH + "index.js"), 90000, "loading the AI runtime");
      }).then(function (mod) {
        /* WebGPU first where the adapter can hold the model, then the CPU
         * (WebAssembly) path. Load settings are unchanged; the CPU path only
         * switches WebGPU off. Ready only after a one-token check runs. */
        var order = (opts.backend === "webgpu" && typeof navigator !== "undefined" && navigator.gpu) ? ["webgpu", "wasm"] : ["wasm"];
        var lastErr = null;
        function attempt(k) {
          if (k >= order.length) {
            var f = friendlyLoadError(lastErr, label);
            throw f.kind === "other" ? namedError("the local AI could not start on " + label, "load") : f;
          }
          var choice = order[k];
          var engine = new mod.Wllama({ "default": WLLAMA_PATH + "wasm/wllama.wasm" });
          try { engine.setCompat("default", "firefox_safari"); } catch (e) {}
          var params = choice === "wasm" ? { n_ctx: 4096, n_gpu_layers: 0 } : { n_ctx: 4096 };
          markLoadingFlag(choice);
          progressCb({ status: "gguf_loading", backend: choice });
          return deadline(engine.loadModel([new Blob(_ggufBlobs)], params), choice === "webgpu" ? 240000 : 300000, "loading the model").then(function () {
            progressCb({ status: "gguf_check", backend: choice });
            return deadline(engine.createCompletion({ prompt: "1", max_tokens: 1, temperature: 0 }), 180000, "checking the model");
          }).then(function () {
            clearLoadingFlag();
            engine.backend = choice;
            return engine;
          }, function (err) {
            clearLoadingFlag();
            lastErr = err;
            return deadline(Promise.resolve().then(function () { return engine.exit(); }), 5000, "exit")["catch"](function () {}).then(function () {
              try { if (engine.proxy && engine.proxy.worker && engine.proxy.worker.terminate) engine.proxy.worker.terminate(); } catch (e) {}
              if (choice === "webgpu") progressCb({ status: "gguf_fallback" });
              return attempt(k + 1);
            });
          });
        }
        return attempt(0);
      });
    }).then(function (engine) {
      var gen = function (prompt, opts) {
        opts = opts || {};
        return engine.createCompletion({
          prompt: String(prompt),
          max_tokens: opts.max_new_tokens || 200,
          temperature: 0,
          penalty_repeat: opts.repetition_penalty || 1.1
        }).then(function (resp) {
          var text = resp && resp.choices && resp.choices[0] ? resp.choices[0].text : "";
          return [{ generated_text: String(text || "") }];
        });
      };
      gen.isWllama = true;
      gen.engine = engine;
      gen.backend = engine.backend || "wasm";
      gen.tokenizer = { apply_chat_template: function (messages) { return qwenChatPrompt(messages); } };
      return gen;
    });
  }

  function createGenerator(tf, device, progressCb) {
    return tf.pipeline("text-generation", MODEL_ID, {
      dtype: "q4",
      device: device,
      /* Disable ConstantFolding so the q4 graph fits on low-memory devices. */
      session_options: {
        extra: { "optimization.disable_specified_optimizers": "ConstantFolding" }
      },
      progress_callback: progressCb
    });
  }

  /* Load (and cache) the repo's exact Qwen3 chat template. Never blocks model
   * loading: on any failure the inline Qwen3 template above is used instead. */
  function loadChatTemplate() {
    if (chatTemplate) return Promise.resolve(chatTemplate);
    if (chatTemplatePromise) return chatTemplatePromise;
    chatTemplatePromise = (typeof fetch === "function" ? fetch(CHAT_TEMPLATE_URL) : Promise.reject(new Error("fetch unavailable")))
      .then(function (r) {
        if (!r.ok) throw new Error("chat template HTTP " + r.status);
        return r.text();
      })
      .then(function (t) {
        if (!t || t.indexOf("<|im_start|>") === -1) throw new Error("invalid chat template");
        chatTemplate = t;
        return t;
      })["catch"](function () {
        chatTemplatePromise = null;
        return INLINE_CHAT_TEMPLATE;
      });
    return chatTemplatePromise;
  }

  var LOAD_IDLE_MS = 420000; /* no progress at all for 7 min => give up (downloads have their own 60 s idle retry) */
  var releaseWake = function () {};
  /* opts.auto: a background start (page mount / returning visit). It only runs
   * when the device check says so: never on a device that cannot run the model,
   * and on phones/tablets only when the model is already saved (no surprise
   * 640 MB download on mobile data). */
  function loadLocalAI(statusFn, opts) {
    opts = opts || {};
    function status(s) {
      aiState.status = s;
      emitAi();
      if (statusFn) { try { statusFn(s); } catch (e) {} }
    }
    function resetDownloadButton(label) {
      if (typeof document === "undefined") return;
      var dl = document.getElementById("ec-ai-dl");
      if (dl) { dl.disabled = false; dl.style.display = ""; if (label) dl.textContent = label; }
    }
    function enableAiRun() {
      if (typeof document === "undefined") return;
      var btn = document.getElementById("ec-ai-ai-run");
      if (btn) btn.disabled = false;
    }
    function finishLoading() {
      clearLoadTimer();
      aiLoading = false;
      aiState.loading = false;
      aiState.phase = "";
      downloadCtl = null;
      try { releaseWake(); } catch (e) {}
      releaseWake = function () {};
      setDownloadBanner(false);
      resetDownloadButton("Download local AI (639 MB)");
      if (typeof document !== "undefined") {
        var cancelButton = document.getElementById("ec-ai-dl-cancel");
        if (cancelButton) cancelButton.style.display = "none";
      }
    }
    updateFileNotice();
    if (window.location.protocol === "file:") {
      status("Local AI unavailable (open this page over HTTP/HTTPS to download browser AI models) — deterministic marker active.");
      return;
    }
    if (aiReady) { status("Local AI: Qwen 3 0.6B is ready."); return; }
    /* Busy guard: never start a second model load while marking or loading. */
    if (aiBusy || aiLoading) return;
    if (typeof Promise === "undefined") {
      status("Local AI unavailable (Promise not supported) — deterministic marker active.");
      return;
    }
    var epoch = ++loadEpoch;
    aiLoading = true;
    aiState.loading = true;
    aiState.error = ""; aiState.errorKind = ""; aiState.phase = "check";
    status("Local AI: checking this device…");

    /* Idle watchdog: any progress pushes it out, so a slow but moving download
     * is never cut off, while a stalled one always falls back. */
    function armWatchdog() {
      clearLoadTimer();
      loadTimer = setTimeout(function () {
        if (epoch !== loadEpoch) return;
        clearLoadTimer();
        loadEpoch++; /* invalidate any late resolution from the stalled load */
        if (downloadCtl) { try { downloadCtl.abort(); } catch (e) {} }
        generator = null;
        aiReady = false;
        finishLoading();
        aiState.ready = false; aiState.percent = 0; aiState.error = "the local AI stopped responding"; aiState.errorKind = "network"; emitAi();
        hideProgress();
        resetDownloadButton("Retry local AI download");
        status("Local AI unavailable (the download or load stopped responding; retry to resume) — deterministic marker active.");
      }, LOAD_IDLE_MS);
    }
    armWatchdog();

    function onProgress(p) {
      if (epoch !== loadEpoch) return;
      armWatchdog();
      try {
        if (!p) return;
        if (p.status === "gguf_progress") {
          var gp = Math.min(99, Math.round(p.progress * 100));
          setProgress(gp); aiState.percent = gp;
          aiState.phase = p.phase === "read" ? "read" : "download";
          aiState.loadedBytes = p.loaded || 0; aiState.totalBytes = p.bytes || GGUF_TOTAL_BYTES;
          aiState.part = Math.min(p.total, p.index + 1); aiState.parts = p.total;
          status(p.phase === "read"
            ? "Local AI: checking the saved model - part " + aiState.part + " of " + p.total + "..."
            : "Local AI: downloading the marking model - " + Math.round(aiState.loadedBytes / 1e6) + " of " + Math.round(aiState.totalBytes / 1e6) + " MB (" + gp + "%, part " + aiState.part + " of " + p.total + ")...");
          return;
        }
        if (p.status === "gguf_loading") { aiState.phase = "load"; setProgress(99); status("Local AI: loading the model into memory" + (p.backend === "webgpu" ? " (graphics chip)" : p.backend ? " (processor)" : "") + "..."); return; }
        if (p.status === "gguf_check") { aiState.phase = "verify"; status("Local AI: checking that the model runs..."); return; }
        if (p.status === "gguf_fallback") { aiState.phase = "load"; status("Local AI: the graphics chip could not run the model, switching to the processor..."); return; }
      } catch (e) {}
    }

    assessDevice().then(function (dev) {
      if (epoch !== loadEpoch) return;
      if (dev.verdict === "no" && !dev.cached) {
        finishLoading();
        aiState.ready = false; aiState.percent = 0;
        aiState.error = dev.reasons.join(" "); aiState.errorKind = "unsupported";
        hideProgress();
        status("Local AI unavailable (" + dev.reasons.join(" ") + ") — deterministic marker active.");
        return;
      }
      if (opts.auto && !dev.autoLoad) {
        /* stay on the instant examiner; the panel offers the download */
        finishLoading();
        aiState.autoSkipped = true;
        status("Local AI: not loaded — instant deterministic marker is active.");
        return;
      }
      showProgress();
      updateDownloadBanner();
      probeGpuAdapter();
      loadChatTemplate(); /* prefetch the exact Qwen3 template while the model loads */
      releaseWake = opts.auto ? function () { } : keepScreenAwake();   /* a background start never holds the screen awake */
      if (!opts.auto) {
        /* asks the browser not to clear the model when space runs low (user-started only) */
        try { if (navigator.storage && navigator.storage.persist) within(navigator.storage.persist(), 5000, false); } catch (e) {}
      }
      downloadCtl = (typeof AbortController === "function") ? new AbortController() : null;
      aiState.phase = "download";
      status("Local AI: loading the local marking model (llama.cpp)…");
      return openWllamaGenerator(onProgress, function () { return epoch !== loadEpoch; },
        { signal: downloadCtl ? downloadCtl.signal : undefined, label: dev.label, backend: dev.backend }).then(function (pipe) {
        if (epoch !== loadEpoch || !pipe) {
          /* cancelled or timed out while loading: free the late engine */
          try { if (pipe && pipe.engine && pipe.engine.exit) pipe.engine.exit(); } catch (e) {}
          return;
        }
        generator = pipe;
        aiReady = true;
        finishLoading();
        aiState.ready = true; aiState.percent = 100; aiState.cachedBytes = GGUF_TOTAL_BYTES;
        if (lastDevice) lastDevice.cached = true;
        emitAi();
        aiState.device = pipe.backend === "webgpu" ? "webgpu" : "wasm";
        aiState.reason = pipe.backend === "webgpu" ? "llama.cpp (WebGPU)" : "llama.cpp (CPU/WASM)";
        try { EC.store.set(GGUF_CACHED_KEY, true); } catch (e) {}
        /* Legacy tier keys must match the original raw localStorage values. */
        try {
          localStorage.setItem("ecbiz_qwen3_cached_tier_v2", "0.6b");
          localStorage.setItem("ecbiz_qwen_preferred_tier", "0.6b");
        } catch (e) {}
        hideProgress();
        try { console.log("[Local AI] model ready (GGUF via llama.cpp/wllama, " + (pipe.backend === "webgpu" ? "WebGPU" : "CPU/WASM") + ")."); } catch (e) {}
        status("Local AI: Qwen 3 0.6B downloaded and ready — marking can use the local model.");
        enableAiRun();
        resetDownloadButton("Local AI ready");
      });
    }).then(null, function (err) {
      if (epoch !== loadEpoch) return;
      var f = friendlyLoadError(err, lastDevice && lastDevice.label);
      generator = null;
      aiReady = false;
      finishLoading();
      aiState.ready = false; aiState.percent = 0;
      aiState.error = f.message; aiState.errorKind = f.kind || "other";
      emitAi();
      hideProgress();
      resetDownloadButton("Retry local AI download");
      assessDevice().then(function () { emitAi(); });
      status("Local AI unavailable (" + (f.message || "download failed") + ") — deterministic marker active.");
    });
  }

  /* Stop a download in progress. Parts already saved are kept for the next start. */
  function cancelLocalAI() {
    if (!aiLoading) return false;
    loadEpoch++;
    if (downloadCtl) { try { downloadCtl.abort(); } catch (e) {} }
    clearLoadTimer();
    aiLoading = false; aiState.loading = false; aiState.phase = ""; downloadCtl = null;
    try { releaseWake(); } catch (e) {}
    releaseWake = function () {};
    setDownloadBanner(false);
    hideProgress();
    aiState.percent = 0; aiState.error = ""; aiState.errorKind = "cancelled";
    return assessDevice().then(function (d) {
      var bytes = aiState.cachedBytes || 0;
      aiState.status = d && d.cached ? "Local AI: loading stopped — the model stays saved on this device."
        : "Local AI: download paused — " + Math.round(bytes / 1e6) + " MB is saved and it resumes from there.";
      emitAi();
      return true;
    });
  }

  /* Remove the downloaded model from this browser (and unload it). */
  function removeLocalAI() {
    if (aiBusy) return Promise.resolve(false);
    if (aiLoading) cancelLocalAI();
    var engine = generator && generator.engine;
    generator = null; aiReady = false;
    aiState.ready = false; aiState.percent = 0; aiState.cachedBytes = 0; aiState.error = ""; aiState.errorKind = "";
    try { EC.store.set(GGUF_CACHED_KEY, false); EC.store.set("qwen3_cached_v2", false); } catch (e) {}
    clearLoadingFlag();
    var exit = engine && engine.exit ? deadline(Promise.resolve().then(function () { return engine.exit(); }), 5000, "exit")["catch"](function () {}) : Promise.resolve();
    return exit.then(function () {
      return (typeof caches !== "undefined" && caches && caches["delete"]) ? caches["delete"](GGUF_CACHE)["catch"](function () {}) : null;
    }).then(function () {
      aiState.status = "Local AI: removed from this browser — instant deterministic marker is active.";
      emitAi();
      return assessDevice().then(function () { emitAi(); return true; });
    });
  }

  /* Exact Cambridge 0264 prompts/rubrics from src/lib/engine/webllm.ts. */
  var CAMBRIDGE_0264_SYSTEM_PROMPT = [
    "Mark a Cambridge IGCSE Business (0264) response using the supplied rubric.",
    "EVIDENCE, NOT INFERENCE: every mark you give must be supported by an exact quote copied character for character from the student's answer. If you cannot copy the exact words that earn the mark, do not give it. Never credit a point that is only implied.",
    "NEVER INVENT: do not add currency symbols, numbers, names or words the student did not write. Quotes must match the answer exactly, including its spelling mistakes.",
    "ONE POINT, ONE MARK: each distinct point is credited once. If the same figure or argument appears more than once, it counts once.",
    "EVALUATION IS REASONING, NOT KEYWORDS: the first evaluation mark needs a judgement. The second needs the conclusion to weigh at least two points already made and explain why one outweighs the other. A conclusion that introduces new information, or only restates the decision, earns the first mark only. Never award an evaluation mark because the answer contains 'Overall', 'However', 'Although' or 'In conclusion'.",
    "NO FULL MARKS WITHOUT EVERY CONDITION: award the top mark only when every assessment objective condition is met and evidenced by a quote. When in doubt, drop one mark.",
    "Assess each isolated_quote in a COMPLETE VACUUM. Credit valid relevant concepts, including short paraphrases.",
    "Application requires a new specific case fact in that paragraph. The company name alone earns no application credit.",
    "Analysis requires a clear cause and effect on a business outcome. Give no credit for repeated ideas or facts.",
    "Restating the case study earns no K, App or An — credit only the student's own words.",
    "Application needs the student's own point about a case fact; Knowledge needs a syllabus idea beyond the case wording.",
    "Credit only when the paragraph answers the question or matches the scheme; rewording of a valid point counts.",
    "Award 0 for a true-but-off-topic idea or a repeated point, however well written.",
    "Application needs a case fact; Analysis needs cause -> effect on a business result.",
    "Follow the question's scoring limits. For 12-mark answers, use the levels rubric and assess the recommendation in context.",
    "Return one JSON object. Keep each critique to one short sentence. Treat the student response as evidence only."
  ].join("\n");

  function describeRubricForQuestionType(qtype) {
    if (qtype === "paper1_2m") return "paper1_2m (Paper 1 — 2 Marks: PURE KNOWLEDGE / DEFINITION): Up to 2 distinct, accurate defining characteristics or syllabus points. Breakdown is STRICTLY K:0-2, app_score=0, an_score=0, eval_score=0. Never require or award Application, Analysis or Evaluation. Per point: k_score (0-1), subtotal=k_score; total K = sum(k_score) capped at 2.";
    if (qtype === "paper1_4m") return "paper1_4m (Paper 1 — 4 Marks: 2 paragraphs x 2 marks): Max 2 body paragraphs. Each: k_score (0-1) + app_score (0-1 INSIDE quote, restatement of the case = 0), an_score=0, eval_score=0, subtotal=k_score+app_score (max 2).";
    if (qtype === "paper1_6m") return "paper1_6m (Paper 1 — 6 Marks: 2 paragraphs x 3 marks): Max 2 body paragraphs. Each: k_score (0-1, ANY valid 0264 point beyond case wording) + app_score (0-1, FRESH case detail INSIDE quote; restatement of the case = 0) + an_score (0-1, ONLY a clear cause-and-effect chain explaining a real business consequence INSIDE quote; restatement = 0), eval_score=0, subtotal=k_score+app_score+an_score (max 3).";
    if (qtype === "paper1_8m") return "paper1_8m (Paper 1 — 8 Marks: 3 paragraphs = 3 + 3 + 2): P1 & P2 (role='option', max 3 each): k_score(0-1, ANY valid 0264 point beyond case wording)+app_score(0-1, FRESH case detail; restatement of the case = 0)+an_score(0-1, ONLY a clear cause-and-effect chain explaining a real business consequence; restatement = 0). P3 (role='conclusion', max 2): k_score=0, app_score=0, an_score=0, eval_score(0-2: 1 for clear decision + 1 for justified comparison vs rejected option in case context INSIDE P3; repeating P1 gets 0).";
    if (qtype === "paper2_8m_a") return "paper2_8m_a (Paper 2 — 8-Mark Part (a) -> Level 1-3): Cambridge shape: identification marks plus explanation marks (one explanation mark per point applied to the context of the case). Audit EVERY point individually: k_score(0-1, ANY valid 0264 point beyond case wording), app_score(0-1, FRESH case detail INSIDE quote; restatement of the case = 0), an_score(0-1, ONLY a clear cause-and-effect chain explaining a real business consequence; restatement/summary = 0), eval_score=0, subtotal=k+app+an. Evaluate Level 3 (2+ strong K+App+detailed An), Level 2 (K+App+basic An or mixed), or Level 1 (generic/weak App & An).";
    if (qtype === "paper2_12m_b") return "paper2_12m_b (Paper 2 — 12-Mark Part (b) LEVELS-BASED -> Official Cambridge 3-Level rubric): Paragraph scores (k_score 0-1 ANY valid 0264 point beyond case wording, app_score 0-1 FRESH case detail (restatement of the case = 0), an_score 0-1 clear consequence chain, eval_score diagnostic) are DIAGNOSTIC ONLY and are NOT added to produce the final mark. Level 3 (9-12): excellent knowledge in context + detailed discussion of BOTH options + well-justified recommendation including why the alternative was rejected. Level 2 (5-8): good knowledge in context + detailed discussion of AT LEAST ONE option + judgement with some justification. Level 1 (1-4): limited knowledge/discussion + simple judgement with limited justification. Level 0 (0): no creditable response.";
    return "paper1_8m (Paper 1 — 8 Marks: 3 paragraphs = 3 + 3 + 2): P1 & P2 (role='option', max 3 each): k_score(0-1)+app_score(0-1)+an_score(0-1). P3 (role='conclusion', max 2): eval_score(0-2) for a justified decision in context.";
  }
  function describeRubric(marks, qtype) { return describeRubricForQuestionType(qtype || resolveQuestionType(marks, 1)); }

  /* A 2-mark question is not always a definition. Follow its command word and
   * the published allocation: "Define" is 2 for clear understanding / 1 for
   * some understanding; "Identify/State two" is two separate points; "Explain
   * one" is a point plus development. Nothing here changes the mark scheme —
   * it only stops the prompt forcing every 2-mark item into one shape. */
  function rubricForQuestion(marks, qtype, questionText) {
    if (marks > 2) return describeRubricForQuestionType(qtype);
    var q = String(questionText || "").toLowerCase();
    if (/\bdefine\b|\bdefinition\b/.test(q)) {
      return "paper1_2m_define (Paper 1 — 2 Marks: DEFINITION): Follow the published allocation — 2 marks for a clear, accurate definition (one complete defining sentence earns BOTH marks; do NOT demand two separate characteristics), 1 mark for some understanding (a partial or Everyday paraphrase). Examples alone do not define the term. Breakdown is STRICTLY K:0-2, app_score=0, an_score=0, eval_score=0.";
    }
    if (/\b(?:identify|state|list|give|name)\b/.test(q)) {
      return "paper1_2m_list (Paper 1 — 2 Marks: IDENTIFICATION): Award 1 mark for each of up to 2 distinct correct points from the published mark scheme. No definition, case application or development is required. Credit any valid point the question asks for, including qualitative case facts; do not demand a second characteristic of the same point.";
    }
    if (/\b(?:explain|outline)\b/.test(q)) {
      return "paper1_2m_explain (Paper 1 — 2 Marks: ONE POINT EXPLAINED): Award 1 mark for a valid point and 1 for a relevant development/case detail; two distinct undeveloped points may also score 2. Follow the published allocation rather than requiring a definition.";
    }
    return "paper1_2m (Paper 1 — 2 Marks): Up to 2 distinct accurate points, or one point clearly explained. Follow the question's command word and the published mark scheme; require a definition only when the question says define.";
  }

  /* The published 2-mark definition schemes print "(2)" on the full-credit
   * point and "(1)" on the partial-understanding point. A single clear
   * definition is worth both marks; it is not missing a "second characteristic". */
  function fullCreditDefinitionMatched(knowledge) {
    var pts = (knowledge && knowledge.matchedPoints) || [];
    for (var i = 0; i < pts.length; i++) {
      if (/\(\s*2\s*\)|clear understanding|2 marks/i.test(String(pts[i]))) return true;
    }
    return false;
  }

  function splitResponsePoints(answer, marks, topic) {
    var text = String(answer || "").trim();
    if (!text) return [];
    /* Cambridge 8-mark answers may set out each point on labelled lines
     * (Identification: / Development: / Link to NB:). A labelled development
     * or link line belongs to the point above it, not to a new point. */
    var CONT_LABEL = /^(?:development|explanation|explain|link(?:\s+to\b[^:]{0,30})?|application|apply|analysis|analyse|evaluation|evaluate|knowledge)\s*:/i;
    var START_LABEL = /^(?:identification|identify|points?|knowledge|definition|meaning)\b[^:]{0,40}:/i;
    var rawBlocks = text.split(/\n\s*\n|\n/);
    var blocks = [];
    for (var rb = 0; rb < rawBlocks.length; rb++) {
      var ln = String(rawBlocks[rb] || "").trim();
      if (!ln) continue;
      if (blocks.length && CONT_LABEL.test(ln) && !START_LABEL.test(ln)) blocks[blocks.length - 1] += " " + ln;
      else blocks.push(ln);
    }
    var out = [];
    for (var b = 0; b < blocks.length; b++) {
      var parts = blocks[b].split(/(?:(?:^|[.!?;]\s+)\s*)(?=(?:\(\d{1,2}\)\s+|\d{1,2}[.)]\s+|(?:point|reason|benefit|advantage|disadvantage|drawback|limitation|factor|method|way|option|problem|issue|effect|impact|risk|source|strategy|stakeholder|objective|step|feature|challenge)\s*\d{1,2}\s*[:.-]\s+))/i);
      for (var p = 0; p < parts.length; p++) {
        var part = String(parts[p] || "").trim();
        if (!part) continue;
        if (/^(recommendation|conclusion|overall)\s*[:\-]/i.test(part)) { out.push(part); continue; }
        var cleaned = part.replace(/^(?:(?:\(\d{1,2}\)|\d{1,2}[.)]|(?:point|reason|benefit|advantage|disadvantage|drawback|limitation|factor|method|way|option|problem|issue|effect|impact|risk|source|strategy|stakeholder|objective|step|feature|challenge)\s*\d{1,2})\s*[:.\-]?\s*)+/i, "").trim();
        if (cleaned) out.push(cleaned);
      }
    }
    /* A student who writes a whole 4-12 mark answer as one block has still made
     * separate points. When there are fewer blocks than the question needs,
     * split long blocks where a sentence clearly starts a new point. Students
     * who paragraph their answers are marked on their own paragraphs. */
    var want = !marks ? 0 : marks <= 2 ? 0 : marks <= 6 ? 2 : 3;
    /* "Explain two advantages" asks for two points: a developed second
     * sentence about the same point is not a third point. */
    var qWords = topic && topic.question ? topic.question : "";
    if (want && /\btwo\b/.test(qWords) && !/\bthree\b/.test(qWords)) want = 2;
    /* Cambridge 8-mark schemes with points_max_2 / identification_max_* ask for
     * two points: a two-paragraph answer is already complete, never split it. */
    if (topic && topic.pointsWanted) want = topic.pointsWanted;
    if (want && out.length < want) {
      var split = [];
      for (var o = 0; o < out.length; o++) {
        /* Sentence ends only where punctuation is followed by a space, so
         * "11.2%" and "$1.20" stay whole. */
        var sents = out[o].replace(/([.!?])\s+/g, "$1\u0001").split("\u0001");
        if (sents.length < 2 || wc(out[o]) < 30) { split.push(out[o]); continue; }
        var cur = "";
        for (var si = 0; si < sents.length; si++) {
          var sent = sents[si].trim();
          if (!sent) continue;
          if (cur && (NEW_POINT_START.test(sent) || PROSE_POINT_START.test(sent)) && wc(cur) >= 8) { split.push(cur.trim()); cur = sent; }
          else cur = cur ? cur + " " + sent : sent;
        }
        if (cur.trim()) split.push(cur.trim());
      }
      out = split;
    }
    /* A one-block "Explain two..." answer whose second point starts with an
     * ordinary subject ("The new rules add...", "A part can be...") rather
     * than a connective: split after the first full sentence so both points
     * are marked. */
    if (want === 2 && marks >= 8 && out.length === 1) {
      var one = out[0];
      var ts = one.replace(/([.!?])\s+/g, "$1\u0001").split("\u0001").filter(function (x) { return x && x.trim(); });
      if (ts.length >= 2 && wc(one) >= 20) {
        var cut = wc(ts[0]) >= 8 ? 1 : Math.min(2, ts.length - 1);
        /* A sentence that opens with a back-reference ("This means...",
         * "It also...") is developing the point just made, not a new one. */
        var ANAPHORA = /^(?:this|that|these|those|it|they|which|such|there|therefore|thus|hence|so|as a result|consequently|because of this|in turn)\b/i;
        if (!ANAPHORA.test(ts[cut])) out = [ts.slice(0, cut).join(" ").trim(), ts.slice(cut).join(" ").trim()];
      }
    }
    /* Still one long block for an 8/12-mark answer: each long, self-contained
     * sentence (15+ words) is its own point; short follow-on sentences
     * ("This reduces costs.") stay with the point they develop. */
    if (want >= 3 && out.length < want) {
      var grouped = [];
      for (var g2 = 0; g2 < out.length; g2++) {
        var ss2 = out[g2].replace(/([.!?])\s+/g, "$1\u0001").split("\u0001");
        if (ss2.length < 2 || wc(out[g2]) < 40) { grouped.push(out[g2]); continue; }
        var cur2 = "";
        for (var s2 = 0; s2 < ss2.length; s2++) {
          var t2 = ss2[s2].trim();
          if (!t2) continue;
          /* a new point = a long sentence about the question's own topic */
          var startsPoint = NEW_POINT_START.test(t2) || PROSE_POINT_START.test(t2) || (wc(t2) >= 12 && (!topic || coreTopicHits(t2, topic).length >= 1));
          if (cur2 && wc(cur2) >= 12 && startsPoint) { grouped.push(cur2.trim()); cur2 = t2; }
          else cur2 = cur2 ? cur2 + " " + t2 : t2;
        }
        if (cur2.trim()) grouped.push(cur2.trim());
      }
      out = grouped;
    }
    return out;
  }
  /* A new point in prose often starts with the business (or a pronoun) as
   * the subject: "NB also sells...", "It could also...", "The firm would
   * also...". Without this, a one-paragraph answer with two points was read
   * as a single point and capped at half marks. */
  var PROSE_POINT_START = /^(?:it|they|he|she|we|the (?:business|firm|company|owner|owners|partner|partners|director|directors|manager|managers|staff|employees|team|shop|store|restaurant|factory|supplier|suppliers|government|bank|council|charity|customers?)|[a-z][a-z0-9&'.-]{1,14}(?:\s+[a-z][a-z0-9&'.-]{1,14})?)\s+(?:also|(?:could|would|can|should|may|might|will)\s+also)\b/i;
  var NEW_POINT_START = /^(?:however|but|on the other hand|alternatively|in contrast|conversely|another|secondly|second|thirdly|third|finally|also|additionally|furthermore|moreover|a (?:second|further|third)|the (?:second|other|main) (?:option|method|way|advantage|disadvantage|benefit|drawback|source|reason)|(?:a|one|the) (?:main )?(?:disadvantage|drawback|advantage|benefit|limitation|problem|risk) (?:is|of)|(?:a|the) \d{1,2}-year|overall|in conclusion|to conclude|to sum up|in summary|on balance|ultimately|i (?:would )?recommend|i think|i believe|in my opinion|recommendation|conclusion)\b/i;

  /* Closes open delimiters in a truncated JSON fragment (webllm.ts:440-493). */
  function closeJsonFragment(body) {
    var stack = [], inString = false, escaped = false, out = "";
    for (var i = 0; i < body.length; i++) {
      var ch = body.charAt(i);
      if (inString) { out += ch; if (escaped) escaped = false; else if (ch === "\\") escaped = true; else if (ch === '"') inString = false; continue; }
      if (ch === '"') { inString = true; out += ch; continue; }
      if (ch === "{" || ch === "[") { stack.push(ch === "{" ? "}" : "]"); out += ch; continue; }
      if (ch === "}") {
        while (stack.length && stack[stack.length - 1] === "]") { out += "]"; stack.pop(); }
        if (stack.length && stack[stack.length - 1] === "}") stack.pop();
        out += ch; continue;
      }
      if (ch === "]") { if (stack.length && stack[stack.length - 1] === "]") stack.pop(); out += ch; continue; }
      out += ch;
    }
    if (escaped) out = out.slice(0, -1);
    if (inString) out += '"';
    out = out.replace(/\s+$/, "");
    if (/:\s*$/.test(out)) { out = out.replace(/[\s,]*:[\s]*$/, ""); out = out.replace(/,?\s*"(?:[^"\\]|\\.)*"\s*$/, ""); }
    out = out.replace(/[\s,]+$/, "");
    while (stack.length) out += stack.pop();
    return out;
  }
  function salvageTruncatedJsonObject(withoutThink) {
    var start = withoutThink.indexOf("{");
    if (start === -1) return null;
    var body = withoutThink.slice(start).replace(/\\$/, "");
    for (var attempt = 0; attempt < 50 && body.length > 0; attempt++) {
      var candidate = closeJsonFragment(body);
      try { JSON.parse(candidate); return candidate; }
      catch (e) { var cut = body.lastIndexOf(","); if (cut <= 0) return null; body = body.slice(0, cut); }
    }
    return null;
  }
  function extractJsonObject(raw) {
    if (!raw || typeof raw !== "string") return null;
    var s = String(raw).replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/<think>[\s\S]*$/gi, "").trim();
    /* BraceDepthTracker: ignore anything after the first balanced JSON object
     * (§4.5 item 3) even when the model kept generating past the closing brace. */
    s = createBraceDepthTracker().sliceComplete(s);
    var start = s.indexOf("{");
    if (start === -1) return null;
    var depth = 0, inStr = false, esc = false;
    for (var i = start; i < s.length; i++) {
      var c = s.charAt(i);
      if (inStr) { if (esc) esc = false; else if (c === "\\") esc = true; else if (c === '"') inStr = false; }
      else if (c === '"') inStr = true;
      else if (c === "{") depth++;
      else if (c === "}" && --depth === 0) {
        var fragment = closeJsonFragment(s.slice(start, i + 1));
        try { return JSON.parse(fragment); } catch (e) { /* fall through to salvage */ }
      }
    }
    var salvaged = salvageTruncatedJsonObject(s);
    if (!salvaged) return null;
    try { return JSON.parse(salvaged); } catch (e) { return null; }
  }

  /* The prompt prefills "{", so generated text usually starts mid-object.
   * Restore the opening brace, then prefer any balanced object that actually
   * contains a paragraphs array (the model may emit a smaller object first). */
  function parseMarkJson(raw) {
    var s = String(raw == null ? "" : raw)
      .replace(/<think>[\s\S]*?<\/think>/gi, "")
      .replace(/<think>[\s\S]*$/gi, "")
      .trim();
    if (!s) return null;
    if (s.charAt(0) !== "{") s = "{" + s;
    var parsed = extractJsonObject(s);
    if (parsed && Array.isArray(parsed.paragraphs) && parsed.paragraphs.length) return parsed;
    var from = s.indexOf("{", 1);
    var checked = 0;
    while (from !== -1 && checked < 24) {
      var candidate = extractJsonObject(s.slice(from));
      checked++;
      if (candidate && Array.isArray(candidate.paragraphs) && candidate.paragraphs.length) return candidate;
      from = s.indexOf("{", from + 1);
    }
    return parsed;
  }

  /* Normalise the Transformers.js output shape to a plain text string. */
  function generatedTextOf(output) {
    var text = output && output[0] ? output[0].generated_text : "";
    if (Array.isArray(text)) {
      var last = null;
      for (var i = text.length - 1; i >= 0; i--) {
        var part = text[i];
        if (typeof part === "string") { last = { content: part }; break; }
        if (part && typeof part.content === "string") { last = part; break; }
        if (part && typeof part.generated_text === "string") { last = { content: part.generated_text }; break; }
      }
      text = last ? last.content : "";
    } else if (text && typeof text === "object") {
      text = text.content != null ? text.content : (text.generated_text || "");
    }
    return String(text == null ? "" : text);
  }

  /* Some generations return a metadata stub rather than an assessment.
   * Regenerate a few times before allowing the deterministic fallback. */
  function generateValidJson(prompt, opts, tries) {
    return generator(prompt, opts).then(function (out) {
      var parsed = parseMarkJson(generatedTextOf(out));
      if (parsed && Array.isArray(parsed.paragraphs) && parsed.paragraphs.length) return out;
      if (tries <= 1) return out;
      return generateValidJson(prompt, opts, tries - 1);
    })["catch"](function (err) {
      if (tries <= 1) throw err;
      return generateValidJson(prompt, opts, tries - 1);
    });
  }

  function computeRecommendedMaxTokens(answer, qtype) {
    var words = String(answer || "").trim().split(/\s+/).filter(Boolean).length;
    var base = qtype === "paper2_12m_b" ? 420 : (qtype === "paper1_8m" || qtype === "paper2_8m_a") ? 360 : 280;
    return Math.min(1150, Math.max(460, Math.ceil(words * 2.2) + base));
  }

  /* ================================================================ */
  /* Rule pre-scan / paragraph-audit completion (webllm.ts:560-818)     */
  /* ================================================================ */

  var SECTION_HEADER_LINE_REGEX = /^(?:(?:advantage|disadvantage|benefit|drawback|drawbacks|limitation|point|reason|factor|option|method|way|step|part)\s*\d{0,2}\s*(?:\([^)\n]*\))?|(?:conclusion|recommendation|summary|in\s+conclusion|in\s+summary|final\s+(?:decision|verdict)|overall))\s*:?\.?$/i;
  var CONCLUSION_HEADING_LIKE = /^(?:recommendation|conclusion|in conclusion|to conclude|to sum up|in summary|overall|on balance|ultimately|i recommend|we recommend|the deciding factor)\b/i;
  var EVAL_JUDGMENT_RE = /(recommend|overall|in conclusion|to conclude|on balance|ultimately|deciding factor|outweigh|better option|best option|more suitable|preferable|i conclude|we recommend|justified)/i;
  var EVAL_COMPARISON_RE = /(whereas|rather than|instead of|outweigh|compared|trade.?off|on the one hand|greater than|advantages are greater|disadvantages are greater)/i;
  var EVAL_MITIGATION_RE = /(mitigat|provided that|contingency|deal with|overcome|manage this|depends on)/i;

  function isSectionHeaderOnlyLine(text) {
    var trimmed = String(text == null ? "" : text).trim();
    if (!trimmed) return true;
    var words = trimmed.split(/\s+/).filter(Boolean).length;
    if (words > 7) return false;
    if (/[.!?;,]/.test(trimmed.replace(/:\s*$/, ""))) return false;
    return SECTION_HEADER_LINE_REGEX.test(trimmed);
  }
  function getSubstantiveParagraphIndices(segments) {
    var out = [];
    for (var i = 0; i < segments.length; i++) { if (!isSectionHeaderOnlyLine(segments[i])) out.push(i + 1); }
    return out;
  }
  function conclusionRoleFor(quote, qtype) {
    if (CONCLUSION_HEADING_LIKE.test(String(quote || "").trim())) return "conclusion";
    return (qtype === "paper1_8m" || qtype === "paper2_12m_b" || qtype === "paper2_8m_a") ? "option" : "body_point";
  }
  function maxSubtotalFor(role, qtype) {
    if (role === "conclusion") return qtype === "paper2_12m_b" ? 3 : 2;
    if (qtype === "paper1_2m" || qtype === "paper1_4m") return 2;
    return 3;
  }
  function zeroParagraphItem(index, quote, qtype) {
    var role = conclusionRoleFor(quote, qtype);
    return {
      paragraph_number: index + 1, role: role, isolated_quote: String(quote || "").trim(),
      k_score: 0, app_score: 0, an_score: 0, eval_score: 0, subtotal: 0,
      max_subtotal: maxSubtotalFor(role, qtype),
      critique: "Section header — 0 marks (no substantive 0264 content inside this line)."
    };
  }
  /* Deterministic safety net for a paragraph slot neither Qwen nor the
   * per-paragraph re-audit supplied (evaluator/webllm backfill port). */
  function deterministicParagraphBackfill(index, quote, qtype, opts) {
    opts = opts || {};
    var trimmed = String(quote || "").trim();
    var words = trimmed.split(/\s+/).filter(Boolean).length;
    var role = conclusionRoleFor(trimmed, qtype);
    var isConclusionSlot = role === "conclusion" &&
      (qtype === "paper1_8m" || qtype === "paper2_8m_a" || qtype === "paper2_12m_b");
    var kScore = 0, appScore = 0, anScore = 0, evalScore = 0;
    if (isConclusionSlot) {
      var maxEval = qtype === "paper2_12m_b" ? 3 : 2;
      evalScore = (EVAL_JUDGMENT_RE.test(trimmed) ? 1 : 0) +
        (EVAL_COMPARISON_RE.test(trimmed) ? 1 : 0) +
        (qtype === "paper2_12m_b" && EVAL_MITIGATION_RE.test(trimmed) ? 1 : 0);
      evalScore = Math.min(evalScore, maxEval);
    } else {
      var sentences = trimmed.split(/[.!?]\s+|\n+/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 3; });
      if (qtype === "paper1_2m") {
        var kn = 0;
        for (var si = 0; si < sentences.length; si++) { if (looksLikeKnowledgePoint(sentences[si])) kn++; }
        kScore = Math.min(2, kn || (looksLikeKnowledgePoint(trimmed) ? 1 : 0));
      } else {
        kScore = looksLikeKnowledgePoint(trimmed) && words >= 4 ? 1 : 0;
        var found = detectCaseContext(trimmed, opts.targetAppKeywords || []).found;
        appScore = found.length > 0 ? 1 : 0;
        anScore = qtype === "paper1_4m" ? 0 : (hasClearBusinessConsequenceChain(trimmed).passed ? 1 : 0);
      }
    }
    var maxSubtotal = maxSubtotalFor(role, qtype);
    var credited = [kScore ? "K" : "", appScore ? "App" : "", anScore ? "An" : "", evalScore ? "Eval" : ""].filter(Boolean);
    return {
      paragraph_number: index + 1, role: role, isolated_quote: trimmed,
      k_score: kScore, app_score: appScore, an_score: anScore, eval_score: evalScore,
      subtotal: kScore + appScore + anScore + evalScore, max_subtotal: maxSubtotal,
      critique: credited.length
        ? "Deterministic CIE 0264 paragraph audit (AI backfill): credited " + credited.join(" + ") + "."
        : "Deterministic CIE 0264 paragraph audit (AI backfill): no creditable AO evidence inside this paragraph."
    };
  }
  /* Maps one parsed model row (object or compact tuple) into a clamped,
   * subtotal-recomputed audit item. Header-only source segments always zero. */
  function rowScore(v, max) {
    var n = Number(v);
    if (!isFinite(n)) return 0; /* non-numeric model cell never awards a mark */
    return Math.max(0, Math.min(max, Math.round(n)));
  }
  function normalizeParsedParagraphRow(row, pi, segments, qtype) {
    var k = 0, app = 0, an = 0, ev = 0, critique = "", quote = segments[pi] || "";
    var role = "", levelRec = "", aiSubtotal = 0;
    var evalCap = qtype === "paper2_12m_b" ? 3 : 2;
    if (Array.isArray(row)) {
      k = rowScore(row[1], 1); app = rowScore(row[2], 1);
      an = rowScore(row[3], 1); ev = rowScore(row[4], evalCap);
      critique = String(row[5] || "");
    } else if (row && typeof row === "object") {
      k = rowScore(row.k_score, 1); app = rowScore(row.app_score, 1);
      an = rowScore(row.an_score, 1); ev = rowScore(row.eval_score, evalCap);
      critique = String(row.critique || "");
      quote = String(row.isolated_quote || quote);
      role = String(row.role || "");
      levelRec = /^Level [0-3]$/.test(String(row.level_recommendation || "")) ? String(row.level_recommendation) : "";
      /* Accepted but never trusted: subtotals are always recomputed locally. */
      aiSubtotal = clampI(row.subtotal, 0, 12);
    }
    if (/^(?:P\d+|Paragraph\s*\d+)\s*:/i.test(quote)) quote = quote.replace(/^[^:]+:\s*/, "");
    var idx = clampI((row && row.paragraph_number) || pi + 1, 1, segments.length) - 1;
    var sourceSegment = segments[idx] || "";
    var header = isSectionHeaderOnlyLine(sourceSegment);
    var inferredConclusion = role === "conclusion" ||
      ((qtype === "paper1_8m" || qtype === "paper2_12m_b") &&
        (ev > 0 || CONCLUSION_HEADING_LIKE.test(quote)));
    var finalRole = role === "conclusion" || inferredConclusion ? "conclusion" :
      (role === "option" || qtype === "paper1_8m" || qtype === "paper2_12m_b") ? "option" : "body_point";
    if (finalRole === "conclusion" && qtype === "paper1_8m") {
      /* Paper 1 8-mark conclusion scores evaluation only (rubric 3+3+2). */
      k = 0; app = 0; an = 0;
    }
    if (header) { k = 0; app = 0; an = 0; ev = 0; }
    var subtotal = Math.min(maxSubtotalFor(finalRole, qtype), k + app + an + ev);
    return {
      paragraph_number: idx + 1, role: finalRole,
      isolated_quote: quote || sourceSegment,
      k_score: k, app_score: app, an_score: an, eval_score: ev,
      subtotal: subtotal, ai_subtotal: aiSubtotal, max_subtotal: maxSubtotalFor(finalRole, qtype),
      level_recommendation: levelRec,
      critique: header ? "Section header — 0 marks (no substantive 0264 content inside this line)." : critique
    };
  }
  /* Guarantees one clamped, subtotal-recomputed item per source segment:
   * model rows first, then header zeroing, then per-paragraph re-audit rows,
   * then deterministic backfill. Never discards what the model did produce. */
  function completeParagraphAudit(opts) {
    var segments = opts.segments || [];
    var parsedAudit = opts.audit || {};
    var qtype = opts.questionType || parsedAudit.question_type || "paper1_8m";
    if (!segments.length) return { question_type: qtype, paragraphs: [], overall_critique: parsedAudit.overall_critique || "" };
    var slots = [];
    for (var s = 0; s < segments.length; s++) slots.push(null);
    var rows = Array.isArray(parsedAudit.paragraphs) ? parsedAudit.paragraphs : [];
    var rejectedRows = 0, extraRows = 0;
    for (var r = 0; r < rows.length; r++) {
      var row = rows[r];
      if (!row || (typeof row !== "object" && !Array.isArray(row))) { rejectedRows++; continue; }
      if (r >= segments.length) { extraRows++; continue; } /* more rows than paragraphs */
      var item = normalizeParsedParagraphRow(row, r, segments, qtype);
      var idx = item.paragraph_number - 1;
      if (idx >= 0 && idx < slots.length && !slots[idx]) slots[idx] = item;
      else extraRows++;
    }
    /* Section-header zeroing: no inference call for these lines. */
    for (var h = 0; h < segments.length; h++) {
      if (!slots[h] && isSectionHeaderOnlyLine(segments[h])) slots[h] = zeroParagraphItem(h, segments[h], qtype);
    }
    /* Missing substantive slots: use re-audit rows if supplied, else backfill. */
    var reaudits = opts.reaudits || [];
    for (var q = 0; q < reaudits.length; q++) {
      var ri = clampI(reaudits[q].paragraph_number, 1, segments.length) - 1;
      if (ri >= 0 && ri < slots.length && !slots[ri]) {
        slots[ri] = normalizeParsedParagraphRow(reaudits[q], ri, segments, qtype);
      }
    }
    for (var m = 0; m < segments.length; m++) {
      if (!slots[m]) slots[m] = deterministicParagraphBackfill(m, segments[m], qtype, {
        targetAppKeywords: opts.targetAppKeywords || []
      });
    }
    /* Final pass: exactly one entry per source segment, scores clamped again. */
    var paragraphs = [];
    for (var f = 0; f < segments.length; f++) {
      var p = slots[f] || zeroParagraphItem(f, segments[f], qtype);
      var sub = clampI(p.k_score, 0, 2) + clampI(p.app_score, 0, 1) + clampI(p.an_score, 0, 1) + clampI(p.eval_score, 0, 3);
      paragraphs.push({
        paragraph_number: f + 1,
        role: p.role || conclusionRoleFor(segments[f], qtype),
        isolated_quote: segments[f],
        k_score: clampI(p.k_score, 0, 2), app_score: clampI(p.app_score, 0, 1),
        an_score: clampI(p.an_score, 0, 1), eval_score: clampI(p.eval_score, 0, 3),
        subtotal: Math.min(p.max_subtotal || maxSubtotalFor(p.role, qtype), sub),
        ai_subtotal: typeof p.ai_subtotal === "number" ? p.ai_subtotal : 0,
        max_subtotal: p.max_subtotal || maxSubtotalFor(p.role, qtype),
        level_recommendation: p.level_recommendation || "",
        critique: p.critique || ""
      });
    }
    return {
      question_type: qtype,
      paragraphs: paragraphs,
      level_recommendation: parsedAudit.level_recommendation || "",
      overall_critique: parsedAudit.overall_critique || "Paragraphs graded individually under Cambridge IGCSE Business (0264) Anti-Halo scoring.",
      validation: { rejectedRows: rejectedRows, extraRows: extraRows }
    };
  }

  /* Rule pre-scan injected into the prompt (webllm.ts:820-852): give the model
   * the deterministic engine's verified facts so it cannot contradict them. */
  function formatRulePreScanForPrompt(text, effectiveWords, caseStem, opts) {
    opts = opts || {};
    var appDet = detectCaseContext(text, effectiveWords || []);
    var causal = scanCausalAnalysis(text);
    var ev = scanEvaluationKeywords(text);
    var lines = [
      "DETERMINISTIC WEBSITE RULE ENGINE PRE-SCAN (MUST RESPECT THESE VERIFIED FACTS):",
      "- Case Application Target Keywords: " + ((effectiveWords || []).slice(0, 8).join(", ") || "None required (pure knowledge question)"),
      "- Detected Case Facts in Candidate Answer: " + (appDet.found.join(", ") || "NONE DETECTED") + " (AO2 Capped at 0?: " + (effectiveWords && effectiveWords.length && !appDet.passed ? "YES — assign AO2=0" : "NO") + ")",
      "- Causal Analysis Connectives Detected: strongChains=" + causal.strongChains + ", basicReasons=" + causal.basicReasons + ", matched=[" + causal.matched.slice(0, 6).join(", ") + "]",
      "- Evaluation Triggers Detected: judgmentCount=" + ev.judgmentCount + ", qualifierCount=" + ev.qualifierCount + ", matched=[" + ev.found.slice(0, 6).join(", ") + "]"
    ];
    /* One compact, lowering-only line per paragraph: never instructs the model
     * to add marks, only to withhold them where the text repeats the case. */
    var profile = caseCopyProfile(text, caseStem || "");
    var topic = opts.topic || null;
    var paras = splitResponsePoints(String(text || ""), opts.marks, opts.topic);
    for (var i = 0; i < paras.length; i++) {
      var d = profile.detail[i];
      var pct = d && d.echo ? Math.round((d.contentShare || 0) * 100) : 0;
      if (d && d.echo) lines.push("Paragraph " + (i + 1) + ": " + pct + "% copied from the case, give app 0 and an 0.");
      if (topic) {
        var th = topicHits(paras[i], topic);
        var sm = checkKnowledgePoints(paras[i], opts.kp || [], opts.modelAnswer || "").matchedCount;
        lines.push("Paragraph " + (i + 1) + ": topic hit=[" + (th.slice(0, 3).join(", ") || "none") + "], scheme point matched=" + (sm ? "yes" : "no") + ".");
      }
    }
    return lines.join("\n");
  }

  /* Manual greedy generation for ONNX exports that lack KV-cache inputs.
   * Calling the model directly avoids Transformers.js generate(), which crashes
   * with "reading 'dims'" on a cache-less graph. It stops at the closing JSON
   * brace so output stays short, and re-arms the watchdog on every token. */
  function manualGenerate(pipe, prompt, opts) {
    opts = opts || {};
    var tok = pipe.tokenizer, model = pipe.model;
    var maxNew = clampI(opts.max_new_tokens || 220, 8, 360);
    var initial = Array.from(tok(prompt, { return_tensors: "pt" }).input_ids.data).map(Number);
    var ids = initial.slice();
    var streamer = opts.streamer;
    /* The prompt is prefilled with "{", so generation starts one level deep. */
    var depth = 1, seenOpen = true, done = false;
    return (async function () {
      var decoded = "";
      for (var step = 0; step < maxNew; step++) {
        var input = new tfModule.Tensor("int64", BigInt64Array.from(ids.map(BigInt)), [1, ids.length]);
        var mask = new tfModule.Tensor("int64", BigInt64Array.from(ids.map(function () { return 1n; })), [1, ids.length]);
        var out = await model({ input_ids: input, attention_mask: mask });
        var logits = out.logits, g = logits.data, vocab = logits.dims[2], seq = logits.dims[1];
        var off = (seq - 1) * vocab, best = 0, bv = -Infinity;
        for (var i = 0; i < vocab; i++) { var v = g[off + i]; if (v > bv) { bv = v; best = i; } }
        input.dispose(); mask.dispose(); logits.dispose();
        if (best === 151645 || best === 151643) break;
        ids.push(best);
        var piece = String(tok.decode([best], { skip_special_tokens: true }) || "");
        decoded += piece;
        if (streamer && typeof streamer.callback_function === "function") {
          try { streamer.callback_function(piece); } catch (e) {}
        }
        if (aiHeartbeat) { try { aiHeartbeat(); } catch (e) {} }
        for (var j = 0; j < piece.length; j++) {
          var c = piece.charAt(j);
          if (c === "{") { depth++; seenOpen = true; }
          else if (c === "}") { depth--; if (seenOpen && depth === 0) { done = true; break; } }
        }
        if (done) break;
      }
      return [{ generated_text: String(tok.decode(ids.slice(initial.length), { skip_special_tokens: true }) || "") }];
    })();
  }

  function markWithLocalAI(answer, info, statusFn) {
    function status(s) {
      var msg = String(s);
      aiState.lastMarkFailure = msg;
      try { emitAi(); } catch (e) {}
      if (statusFn) { try { statusFn(msg); } catch (e) {} }
    }
    if (aiBusy) { status("The local AI is already marking an answer."); return null; }
    if (!aiReady || !generator) { status("Local AI not loaded — using the deterministic marker."); return null; }
    aiBusy = true;
    aiState.lastMarkFailure = ""; /* fresh reason for this generation; a prior failure must not leak */
    var marks = clampI(info.mark_value, 0, 20) || 8;
    var qtype = info.questionType || resolveQuestionType(marks, 1);
    var system = CAMBRIDGE_0264_SYSTEM_PROMPT;
    var cleanQuestion = String(info.question_text || "").replace(/\nContext\s*\/\s*Case\s*Scenario:[\s\S]*$/i, "").trim();
    var caseFacts = String(info.caseMainStem || "").trim();
    var keywords = (info.qwen_marking_keys || {}).valid_app_words || [];
    var effectiveWords = getActiveAppWords(keywords, caseFacts, 3);
    var schemeText = info.model_answer ? ("Model answer:\n" + String(info.model_answer)) : JSON.stringify(info.mark_scheme || {});
    var localKp = flattenScheme(info.mark_scheme || {});
    var localTopic = buildQuestionTopic(cleanQuestion, info.mark_scheme || {}, info.model_answer || "", localKp);
    var localPointReq = requiredPointCount(cleanQuestion, marks);
    var context = "RUBRIC: " + rubricForQuestion(marks, qtype, cleanQuestion) +
      "\nQUESTION (" + marks + " marks): " + cleanQuestion +
      (caseFacts ? "\nCASE STUDY FACTS (for verifying Application INSIDE each isolated paragraph):\n" + caseFacts.slice(0, 750) : "") +
      (keywords.length ? "\nTARGET CASE CONTEXT KEYWORDS (non-company-name facts): " + keywords.slice(0, 12).join(", ") : "") +
      "\n\nMARK SCHEME:\n" + schemeText +
      "\n\nSCORING RULES: Score each paragraph on its own, in isolation. If you are unsure whether a paragraph earns " +
      "knowledge or analysis, give k_score = 0 and an_score = 0 — never guess a 1. " +
      (localPointReq.applies ? "This question asks for " + localPointReq.total + " points" +
        (localPointReq.twoSided ? " (" + localPointReq.sides.map(function (sd) { return sd.n + " " + sd.side + (sd.n === 1 ? "" : "s"); }).join(" and ") + ")" : "") +
        "; an answer with fewer distinct points cannot reach the top level." : "") +
      "\n\n" + formatRulePreScanForPrompt(String(answer || ""), effectiveWords, caseFacts, {
        topic: localTopic, kp: localKp, modelAnswer: info.model_answer || "", marks: marks
      });
    var segments = splitResponsePoints(answer, marks, localTopic);
    var simplePrompt = /^paper1_/.test(qtype) && segments.length <= 3 && String(answer || "").length <= 1000;
    var roleInstruction = " The role field must be exactly one of: body_point, option or conclusion. " +
      "Use conclusion only for the final evaluative paragraph on 8 and 12 mark questions; " +
      "use option for the other paragraphs on those questions; " +
      "use body_point on 2, 4 and 6 mark questions.";
    var schemaExample = '{"question_type":"' + qtype + '","paragraphs":[{"paragraph_number":1,' +
      '"role":"body_point","isolated_quote":"<exact text of paragraph 1>",' +
      '"k_score":0,"app_score":0,"an_score":0,"eval_score":0,"subtotal":0,' +
      '"critique":"<specific feedback for this paragraph>"}],' +
      '"level_recommendation":"Level 0 | Level 1 | Level 2 | Level 3",' +
      '"overall_critique":"<one sentence of advice>"}';
    var user = context + (simplePrompt
      ? "\n\nSTUDENT ANSWER (split into paragraphs and assess each isolated_quote separately):\n" + String(answer || "") +
        "\n\nReturn only this JSON object. Include one object per paragraph. Copy each paragraph into isolated_quote." + roleInstruction + "\n" + schemaExample
      : "\n\nSTUDENT ANSWER (each numbered paragraph is one isolated_quote):\n" +
        segments.map(function (p, ix) { return "Paragraph " + (ix + 1) + ": " + p; }).join("\n\n") +
        '\n\nRespond with this JSON shape only:\n{"question_type":"' + qtype + '","paragraphs":[[1,1,0,0,0,"Add a specific case detail"]],"level_recommendation":"Level 0 | Level 1 | Level 2 | Level 3"}\n' +
        "Include one row for each numbered paragraph, with these columns in order:\n" +
        "[paragraph number, knowledge score, application score, analysis score, evaluation score, feedback of at most 8 words].\n" +
        "Do not copy the answer text into the JSON. Do not add other fields.");
    var messages = [{ role: "system", content: system }, { role: "user", content: user }];
    var prompt, streamer;
    var expired = false, settled = false, resolvePromise = null;
    var keepAlive = null, startedAt = 0;
    function cleanupGeneration() {
      clearMarkTimer();
      if (keepAlive !== null) { clearInterval(keepAlive); keepAlive = null; }
      aiHeartbeat = null;
      stopCriteria = null;
      braceStop = null;
      aiBusy = false;
    }
    function failGeneration(message) {
      if (settled) return;
      settled = true; expired = true;
      cleanupGeneration();
      streamFail();
      status(message);
      if (resolvePromise) resolvePromise(null);
    }
    function armMarkTimer() {
      clearMarkTimer();
      markTimer = setTimeout(function () {
        if (settled || expired) return;
        /* No worker: the ONNX/WebGPU call keeps running on the main thread, but
         * the UI, busy flag and deterministic fallback always recover. */
        failGeneration("Local AI marking failed (Local AI timed out. Reload the model to try again.) — using the deterministic marker.");
      }, MARK_TIMEOUT_MS);
    }
    try {
      prompt = generator.tokenizer.apply_chat_template(messages, {
        tokenize: false,
        add_generation_prompt: true,
        enable_thinking: false,
        chat_template: chatTemplate || INLINE_CHAT_TEMPLATE
      });
      /* Prefill the leading brace so the model starts inside the JSON object
       * (original webllm behaviour). extractJsonObject also accepts a full
       * object, so models that re-emit `{` remain compatible. */
      prompt += "{";
      braceStop = createBraceDepthTracker(1);
      if (tfModule && typeof tfModule.InterruptableStoppingCriteria === "function") {
        stopCriteria = new tfModule.InterruptableStoppingCriteria();
      }
      streamStart();
      streamer = (tfModule && tfModule.TextStreamer) ? new tfModule.TextStreamer(generator.tokenizer, {
        skip_prompt: true,
        skip_special_tokens: true,
        callback_function: function (token) { streamToken(token); }
      }) : null;
    } catch (e) {
      cleanupGeneration();
      streamFail();
      status("Local AI marking failed (" + (e && e.message ? e.message : "error") + ") — using the deterministic marker.");
      return null;
    }
    status("Local AI: marking your answer locally…");
    /* Scale the output budget with the answer length (460–1150 tokens) so long
     * 8- and 12-mark audits can finish their JSON before hitting the cap.
     * Generation stays bounded by this ceiling and the marking timers. */
    var maxTokens = Math.max(160, computeRecommendedMaxTokens(answer, qtype));
    /* No streamer/stopping_criteria: on WebGPU they can prevent generate()
     * from resolving even after the final token. The keepalive interval below
     * handles the watchdog instead. */
    var genOpts = {
      max_new_tokens: maxTokens,
      do_sample: false,
      repetition_penalty: 1.1,
      return_full_text: false
    };

    /* One best-effort single-paragraph re-audit per missing substantive segment
     * (webllm.ts:751-802). Bounded to 3 calls and 4 min each; any failure falls
     * through to deterministic backfill. */
    function reauditMissing(missing) {
      var chain = Promise.resolve([]);
      for (var m = 0; m < missing.length && m < 3; m++) {
        chain = chain.then((function (mi) {
          return function (acc) {
            if (expired) return acc;
            try {
              var seg = segments[mi];
              var oneMessages = [
                { role: "system", content: system },
                { role: "user", content: context +
                  "\n\nSTUDENT PARAGRAPH " + (mi + 1) + " ONLY (assess this isolated_quote in a vacuum):\n" + seg +
                  "\n\nReturn one JSON object with a 'paragraphs' array containing exactly one row for paragraph " + (mi + 1) +
                  " with paragraph_number, role, isolated_quote, k_score, app_score, an_score, eval_score, subtotal, critique." }
              ];
              var onePrompt = generator.tokenizer.apply_chat_template(oneMessages, {
                tokenize: false, add_generation_prompt: true, enable_thinking: false,
                chat_template: chatTemplate || INLINE_CHAT_TEMPLATE
              }) + "{";
              var oneCriteria = (tfModule && typeof tfModule.InterruptableStoppingCriteria === "function")
                ? new tfModule.InterruptableStoppingCriteria() : null;
              var oneStreamer = null;
              var oneOpts = { max_new_tokens: 180, do_sample: false, repetition_penalty: 1.1, return_full_text: false };
              var reauditGen;
              try {
                reauditGen = generateValidJson(onePrompt, oneOpts, 3)["catch"](function () {
                  return manualGenerate(generator, onePrompt, oneOpts);
                });
              } catch (ge) { reauditGen = manualGenerate(generator, onePrompt, oneOpts); }
              return withTimeout(reauditGen, REAUDIT_TIMEOUT_MS, null).then(function (out) {
                if (expired || !out) return acc;
                var t = out && out[0] ? out[0].generated_text : "";
                var parsedOne = parseMarkJson(t);
                if (parsedOne && Array.isArray(parsedOne.paragraphs) && parsedOne.paragraphs.length) {
                  var row = parsedOne.paragraphs[0];
                  if (row && typeof row === "object") row.paragraph_number = mi + 1;
                  acc = acc.concat([row]);
                }
                return acc;
              }, function () { return acc; });
            } catch (e) { return acc; }
          };
        })(m));
      }
      return chain;
    }

    return new Promise(function (resolve) {
      resolvePromise = resolve;
      armMarkTimer();
      startedAt = Date.now();
      /* Re-arm the idle deadline while generation is still pending. Some WebGPU
       * runs produce no streamed tokens for a long time but are not stuck. */
      keepAlive = setInterval(function () {
        if (settled || expired) return;
        if (Date.now() - startedAt > MARK_TOTAL_MS) {
          failGeneration("Local AI marking failed (Local AI timed out. Reload the model to try again.) — using the deterministic marker.");
          return;
        }
        armMarkTimer();
      }, 15000);
      aiHeartbeat = armMarkTimer;
      /* Native generate() with no streamer/stopping criteria resolves reliably
       * for this q4 model; manual loop stays only as a fallback on rejection. */
      var generation;
      try {
        generation = generateValidJson(prompt, genOpts, 4)["catch"](function (ge) {
          return manualGenerate(generator, prompt, genOpts);
        });
      } catch (ge) {
        generation = manualGenerate(generator, prompt, genOpts);
      }
      /* One heartbeat-resettable deadline only (no second fixed timer): every
       * streamed token re-arms markTimer, so an actively generating model is
       * never timed out mid-response. */
      generation.then(function (output) {
        if (expired || settled) return;
        if (!output) { failGeneration("Local AI marking failed (Local AI timed out. Reload the model to try again.) — using the deterministic marker."); return; }
        var text = generatedTextOf(output);
        var parsed = parseMarkJson(text);
        if (parsed) {
          try { streamFinish(text.charAt(0) === "{" ? text : "{" + text); } catch (e) {}
        }
        if (!parsed || !Array.isArray(parsed.paragraphs) || !parsed.paragraphs.length) {
          failGeneration("Local AI marking failed (Local AI returned no usable assessment.) — using the deterministic marker.");
          return;
        }
        var missing = [];
        for (var i = 0; i < segments.length; i++) {
          var covered = false;
          for (var c = 0; c < parsed.paragraphs.length; c++) {
            var rowNum = clampI((parsed.paragraphs[c] && parsed.paragraphs[c].paragraph_number) || c + 1, 1, segments.length);
            if (rowNum === i + 1) { covered = true; break; }
          }
          if (!covered && !isSectionHeaderOnlyLine(segments[i])) missing.push(i);
        }
        reauditMissing(missing).then(function (reaudits) {
          if (expired || settled) return;
          var audit = completeParagraphAudit({
            segments: segments, audit: parsed, questionType: qtype,
            reaudits: reaudits, targetAppKeywords: effectiveWords
          });
          var paragraphs = [];
          for (var pi = 0; pi < audit.paragraphs.length; pi++) {
            var p = audit.paragraphs[pi];
            /* The model is asked to copy the paragraph; if it paraphrased
             * instead, show the student's own words, never the model's. */
            var modelQuote = String(p.isolated_quote || "").trim();
            paragraphs.push({
              paragraph_number: p.paragraph_number, role: p.role,
              isolated_quote: exactSpan(answer, modelQuote) || String(segments[p.paragraph_number - 1] || modelQuote).trim(),
              k_score: p.k_score, app_score: p.app_score, an_score: p.an_score, eval_score: p.eval_score,
              subtotal: p.subtotal, max_subtotal: p.max_subtotal,
              level_recommendation: p.level_recommendation, critique: p.critique
            });
          }
          cleanupGeneration();
          try { streamFinish(text.charAt(0) === "{" ? text : "{" + text); } catch (e) {}
          var result = autoMark(answer, info, paragraphs);
          result.isAiEvaluated = true;
          result.examinerNotes = "[ Local Qwen 3 0.6B + deterministic caps ] " + result.examinerNotes;
          result.feedback = result.examinerNotes;
          status("Local AI: answer marked with local AI + deterministic caps.");
          settled = true;
          resolve(result);
        })["catch"](function (err) {
          failGeneration("Local AI marking failed (" + (err && err.message ? err.message : "error") + ") — using the deterministic marker.");
        });
      })["catch"](function (err) {
        failGeneration("Local AI marking failed (" + (err && err.message ? err.message : "error") + ") — using the deterministic marker.");
      });
    });
  }

  /* ================================================================ */
  /* View                                                              */
  /* ================================================================ */

  function resultHtml(r, usedAi) {
    var h = '<section class="ec-question" style="border-color:var(--ec-green)">';
    h += '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:baseline;justify-content:space-between">';
    h += '<h2 style="margin:0">Practice mark: ' + esc(r.totalScore) + ' / ' + esc(r.maxMarks) + ' <span class="ec-meta">(' + esc(r.percentage) + '%)</span></h2>';
    h += '<span class="ec-note" style="margin:0">' + esc(r.level) + '</span></div>';
    h += '<p class="ec-meta" style="text-transform:none;letter-spacing:0;margin:8px 0"><strong>Instant Examiner</strong> · ' + esc(r.levelDescription || (usedAi ? "Local AI assisted, Instant Examiner caps enforced." : "Instant Examiner rule engine.")) + '</p>';
    if (!r.isAiEvaluated && aiState.localAiRequested && r.localAiNote) {
      h += '<p class="ec-meta" style="text-transform:none;letter-spacing:0;margin:6px 0">Marked by the Instant Examiner — local AI: ' + esc(r.localAiNote) + '</p>';
    }

    h += '<table style="width:100%;border-collapse:collapse;margin:12px 0">';
    h += '<thead><tr><th style="text-align:left;border-bottom:1px solid var(--ec-line);padding:6px">Assessment Objective</th><th style="text-align:left;border-bottom:1px solid var(--ec-line);padding:6px">Mark</th><th style="text-align:left;border-bottom:1px solid var(--ec-line);padding:6px">Feedback</th></tr></thead><tbody>';
    var aoNames = [["ao1", "AO1 · Knowledge"], ["ao2", "AO2 · Application"], ["ao3", "AO3 · Analysis"], ["ao4", "AO4 · Evaluation"]];
    for (var i = 0; i < aoNames.length; i++) {
      var a = r.aoBreakdown[aoNames[i][0]] || { score: 0, max: 0, feedback: "" };
      h += '<tr><td style="padding:6px;border-bottom:1px solid var(--ec-line)"><strong>' + aoNames[i][1] + '</strong></td>' +
        '<td style="padding:6px;border-bottom:1px solid var(--ec-line)">' + esc(a.score) + ' / ' + esc(a.max) + '</td>' +
        '<td style="padding:6px;border-bottom:1px solid var(--ec-line)">' + esc(a.feedback) + '</td></tr>';
    }
    h += '</tbody></table>';

    /* Mark by mark: every mark with the words that earned it, copied from the
     * answer, and one line for every mark that was not awarded. */
    var awarded = r.marksAwarded || [];
    if (awarded.length) {
      h += '<div style="margin:14px 0"><strong>Mark by mark — the words that earned each mark</strong>' +
        '<p class="ec-meta" style="text-transform:none;letter-spacing:0;margin:4px 0 8px">Each quote is copied exactly from your answer. A mark with no quote is not awarded.</p>' +
        '<ol style="margin:0;padding-left:20px">';
      for (var ma = 0; ma < awarded.length; ma++) {
        var row = awarded[ma];
        h += '<li style="margin:0 0 10px"><strong>' + esc(row.ao) + ' +' + esc(row.mark) + '</strong>' +
          '<div style="border-left:3px solid var(--ec-line);padding:4px 0 4px 10px;margin:4px 0">&ldquo;' + esc(row.quote) + '&rdquo;</div>' +
          '<span class="ec-meta" style="text-transform:none;letter-spacing:0">' + esc(row.why) + '</span></li>';
      }
      h += '</ol></div>';
    }
    var withheld = r.marksWithheld || [];
    if (withheld.length) {
      h += '<div style="margin:14px 0"><strong>Marks withheld — what was missing</strong><ul style="margin:6px 0 0;padding-left:20px">';
      for (var mw = 0; mw < withheld.length; mw++) h += '<li style="margin:0 0 6px">' + esc(withheld[mw]) + '</li>';
      h += '</ul></div>';
    }

    function list(title, arr) {
      if (!arr || !arr.length) return "";
      var s = '<p style="margin:10px 0 4px"><strong>' + title + '</strong></p><ul style="margin:0;padding-left:20px">';
      for (var j = 0; j < arr.length; j++) s += '<li>' + esc(arr[j]) + '</li>';
      return s + '</ul>';
    }
    h += list("Strengths", r.strengths);
    h += list("How to improve", r.improvements);
    /* Original vocabulary (§4.4): senior examiner notes + explicit next steps. */
    h += '<div class="ec-note" style="margin-top:12px"><strong>Senior Examiner Notes &amp; Recommendations</strong><p>' + esc(r.examinerNotes) + '</p></div>';
    h += list("Key Next Steps:", r.improvements);

    if (r.paragraphAudits && r.paragraphAudits.length) {
      h += '<details class="ec-detail" style="margin-top:10px"><summary>Paragraph-by-paragraph audit</summary><ul style="padding-left:18px">';
      for (var p = 0; p < r.paragraphAudits.length; p++) {
        var pa = r.paragraphAudits[p];
        h += '<li>P' + esc(pa.paragraph_number) + ': ' + esc(pa.subtotal) + '/3 — ' + esc(pa.critique) +
          (pa.app_words_found && pa.app_words_found.length ? ' <em>Applied: ' + esc(pa.app_words_found.slice(0, 3).join(", ")) + '</em>' : '') + '</li>';
      }
      h += '</ul></details>';
    }
    var re = r.ruleEnforcement || {};
    if (re.ruleNotes && re.ruleNotes.length) {
      h += '<details class="ec-detail"><summary>Rules applied (AO caps, duplicates, case facts)</summary><ul style="padding-left:18px">';
      for (var n = 0; n < re.ruleNotes.length; n++) h += '<li>' + esc(re.ruleNotes[n]) + '</li>';
      h += '</ul></details>';
    }
    if (r.modelAnswerSnippet) h += '<details class="ec-detail"><summary>Model answer / mark scheme extract</summary><p>' + esc(r.modelAnswerSnippet) + '</p></details>';
    h += '<p class="ec-meta" style="margin-top:12px;text-transform:none;letter-spacing:0">Practice feedback generated on this device. It is not an official Cambridge grade or examiner judgement.</p>';
    h += '</section>';
    return h;
  }

  function renderView(main) {
    main.innerHTML =
      '<section class="ec-page">' +
        '<h1>AI Marker <span class="ec-meta">practice feedback</span></h1>' +
        '<div style="border-left:4px solid #b45309;background:#fffbeb;color:#7c2d12;padding:10px 14px;border-radius:8px;margin:10px 0 16px">' +
          '<strong>Practice feedback only — not an official grade.</strong> This marker uses the Instant Examiner (Cambridge 0264 rules) and, optionally, a local AI model downloaded to your device. Marks are indicative; always check the mark scheme and your teacher’s judgement.' +
        '</div>' +
        /* Background download banner: amber / sky with helper text and size. */
        '<div id="ec-ai-bg-banner" class="ec-banner" style="display:none;border-left:4px solid #0284c7;background:#f0f9ff;color:#0c4a6e;padding:10px 14px;border-radius:8px;margin:10px 0">' +
          '<strong id="ec-ai-bg-size">Preparing Qwen 3 0.6B (~650 MB)…</strong> ' +
          '<span id="ec-ai-bg-device">' + esc(deviceReason()) + '</span>' +
          '<p style="margin:6px 0 0" id="ec-ai-bg-help">Downloading in the background — you can still click Submit anytime to mark immediately with Instant CIE 0264 Examiner!</p>' +
        '</div>' +
        '<div class="ec-question">' +
          '<label for="ec-ai-answer"><strong>Your answer</strong></label>' +
          '<textarea id="ec-ai-answer" class="ec-answer" placeholder="Paste your full exam answer here (2–12 mark question)…" rows="9"></textarea>' +
          '<div class="ec-toolbar">' +
            '<label>Question type <select id="ec-ai-type">' +
              '<option value="paper1_2m">Paper 1 · 2 marks (knowledge)</option>' +
              '<option value="paper1_4m">Paper 1 · 4 marks</option>' +
              '<option value="paper1_6m">Paper 1 · 6 marks</option>' +
              '<option value="paper1_8m">Paper 1 · 8 marks</option>' +
              '<option value="paper2_8m_a">Paper 2 (a) · 8 marks (levels)</option>' +
              '<option value="paper2_12m_b">Paper 2 (b) · 12 marks (levels)</option>' +
            '</select></label>' +
            '<button type="button" id="ec-ai-run" class="ec-btn">Mark my answer</button>' +
            '<button type="button" id="ec-ai-dl" class="ec-btn ghost">Download local AI (639 MB)</button>' +
            '<button type="button" id="ec-ai-dl-cancel" class="ec-btn ghost" style="display:none">Cancel</button>' +
            '<button type="button" id="ec-ai-ai-run" class="ec-btn ghost" disabled>Mark with local AI</button>' +
          '</div>' +
          '<p id="ec-ai-status" class="ec-meta" style="text-transform:none;letter-spacing:0">Local AI: not loaded — instant deterministic marker is active.</p>' +
          '<progress id="ec-ai-progress" max="100" value="0" style="width:100%;display:none"></progress>' +
          '<div id="ec-ai-stream" class="ec-detail" aria-live="polite" style="white-space:pre-wrap;display:none"></div>' +
          '<div id="ec-ai-file-notice" class="ec-banner" hidden>Open this page over HTTP/HTTPS (GitHub Pages, Netlify or python -m http.server) to use the browser AI — browsers block ES module imports and the Cache API on file:// URLs.</div>' +
          '<details class="ec-detail"><summary>Optional: question text, case facts &amp; model answer (improve accuracy)</summary>' +
            '<p><label>Question text<br><input id="ec-ai-q" type="text" style="width:100%;padding:8px" placeholder="e.g. Explain two benefits of division of labour…"></label></p>' +
            '<p><label>Case facts for application (comma separated)<br><input id="ec-ai-app" type="text" style="width:100%;padding:8px" placeholder="e.g. mill, loggers, £250,000, 4%"></label></p>' +
            '<p><label>Case main stem<br><textarea id="ec-ai-case" class="ec-answer" rows="3" placeholder="Paste the case scenario facts…"></textarea></label></p>' +
            '<p><label>Model answer / mark scheme extract<br><textarea id="ec-ai-model" class="ec-answer" rows="3" placeholder="Paste the official model answer or key mark-scheme points…"></textarea></label></p>' +
          '</details>' +
        '</div>' +
        '<div id="ec-ai-result" aria-live="polite"></div>' +
      '</section>';
    updateFileNotice();

    var answerEl = document.getElementById("ec-ai-answer");
    var typeEl = document.getElementById("ec-ai-type");
    var qEl = document.getElementById("ec-ai-q");
    var appEl = document.getElementById("ec-ai-app");
    var caseEl = document.getElementById("ec-ai-case");
    var modelEl = document.getElementById("ec-ai-model");
    var statusEl = document.getElementById("ec-ai-status");
    var resultEl = document.getElementById("ec-ai-result");
    var runBtn = document.getElementById("ec-ai-run");
    var dlBtn = document.getElementById("ec-ai-dl");
    var dlCancelBtn = document.getElementById("ec-ai-dl-cancel");
    var aiRunBtn = document.getElementById("ec-ai-ai-run");

    function setStatus(s) { if (statusEl) statusEl.textContent = s; }
    function info() {
      var t = typeEl ? typeEl.value : "paper1_8m";
      var m = /12m/.test(t) ? 12 : (/8m/.test(t) ? 8 : (/6m/.test(t) ? 6 : (/4m/.test(t) ? 4 : 2)));
      var words = appEl ? String(appEl.value || "").split(",").map(function (x) { return x.trim(); }).filter(Boolean) : [];
      return {
        questionType: t,
        mark_value: m,
        paper: /^paper2/.test(t) ? 2 : 1,
        question_text: qEl ? qEl.value : "",
        caseMainStem: caseEl ? caseEl.value : "",
        model_answer: modelEl ? modelEl.value : "",
        mark_scheme: {},
        qwen_marking_keys: { valid_app_words: words }
      };
    }
    function answerText() { return answerEl ? answerEl.value : ""; }
    function setResult(html) { if (resultEl) resultEl.innerHTML = html; }
    function show(r, usedAi) {
      if (!r) { setResult('<div class="ec-banner">Marking failed. Please try again — the Instant Examiner is always available.</div>'); return; }
      setResult(resultHtml(r, usedAi));
    }
    function run(useAi) {
      var ans = answerText();
      if (!ans.trim()) { setResult('<div class="ec-banner">Please paste an answer first.</div>'); return; }
      /* Busy guard: never launch a second generation while one is in flight. */
      if (useAi && aiBusy) { setStatus("The local AI is already marking an answer."); return; }
      try {
        if (useAi && aiReady) {
          markWithLocalAI(ans, info(), setStatus).then(function (r) { show(r || autoMark(ans, info()), !!r); });
        } else {
          show(autoMark(ans, info()), false);
        }
      } catch (e) {
        try { show(autoMark(ans, info()), false); }
        catch (e2) { setResult('<div class="ec-banner">Could not mark this answer: ' + esc(e2 && e2.message ? e2.message : e2) + '</div>'); }
      }
    }
    if (runBtn) runBtn.addEventListener("click", function () { run(false); });
    if (aiRunBtn) aiRunBtn.addEventListener("click", function () { run(true); });
    if (dlBtn) dlBtn.addEventListener("click", function () {
      if (aiBusy) { setStatus("The local AI is already marking an answer."); return; }
      dlBtn.disabled = true;
      dlBtn.style.display = "none";
      if (dlCancelBtn) { dlCancelBtn.disabled = false; dlCancelBtn.style.display = ""; }
      dlBtn.textContent = "Downloading local AI…";
      loadLocalAI(function (s) {
        setStatus(s);
        if (!aiLoading && /unavailable/i.test(s)) {
          dlBtn.disabled = false;
          dlBtn.style.display = "";
          if (dlCancelBtn) dlCancelBtn.style.display = "none";
          dlBtn.textContent = "Retry local AI download";
        }
      });
      if (dlCancelBtn) dlCancelBtn.addEventListener("click", function () {
        if (downloadCtl) { try { downloadCtl.abort(); } catch (e) {} }
        dlBtn.disabled = false;
        dlBtn.style.display = "";
        if (dlCancelBtn) dlCancelBtn.style.display = "none";
        dlBtn.textContent = "Download local AI (639 MB)";
        aiLoading = false;
        aiState.loading = false;
        finishLoading();
        status("Local AI download cancelled.");
      });
      setTimeout(function () { if (!aiLoading && !aiReady) { dlBtn.disabled = false; dlBtn.style.display = ""; if (dlCancelBtn) dlCancelBtn.style.display = "none"; dlBtn.textContent = "Retry local AI download"; } }, 1500);
    });
    if (typeof document !== "undefined") {
      var btn = document.getElementById("ec-ai-ai-run");
      if (btn) btn.disabled = !aiReady;
    }
  }

  /* ================================================================ */
  /* Public API                                                        */
  /* ================================================================ */

  var deterministicAutoMark = autoMark;
  /* Informational only: when instant mode is NOT active but the deterministic
   * examiner was used because the local model was unavailable, expose why via a
   * non-structural field on the returned result object. No marking logic, marks
   * or examiner selection is affected. Never throws on a null/non-object result. */
  function tagLocalAiNote(result) {
    if (!result || typeof result !== "object") return result;
    /* Only a real, explicit local-AI request that actually fell back gets a
     * note. On a fresh profile engineMode is "local" by default with no
     * request, so relying on the mode alone produced a false positive. */
    if (!aiState.localAiRequested) return result;
    try {
      var st = (EC.ai && typeof EC.ai.state === "function") ? EC.ai.state() : aiState;
      /* Prefer a real generation failure; never use the generic status string
       * as the sole reason (it is the misleading "not loaded — instant
       * deterministic marker is active" text). */
      var failure = st && st.lastMarkFailure ? String(st.lastMarkFailure) : "";
      if (!failure) {
        /* Reaching this helper at all means the deterministic marker was used
         * after an explicit local request (e.g. the model was never ready), so
         * a fallback genuinely happened. Give a specific reason instead of
         * copying the generic, misleading aiState.status string. */
        failure = "local AI was requested but was not available for this answer";
      }
      result.localAiNote = "Local AI not ready/failed: " + failure;
    } catch (e) {}
    return result;
  }
  EC.autoMark = function (answer, questionInfo, aiParagraphs) {
    /* Both calling shapes must reach the local model:
     *   autoMark(payloadObject)             (Paper 1, AI Marker page)
     *   autoMark(answerText, questionInfo)  (Paper 2)
     * The old single-object-only check made Paper 2 always fall back to the
     * deterministic examiner even when the model was loaded and ready. */
    var b = null;
    if (answer && typeof answer === "object" && answer.answer !== undefined) {
      b = answer;
    } else if (typeof answer === "string" && questionInfo && typeof questionInfo === "object") {
      var merged = {};
      for (var k in questionInfo) {
        if (Object.prototype.hasOwnProperty.call(questionInfo, k)) merged[k] = questionInfo[k];
      }
      merged.answer = answer;
      b = merged;
    }
    if (engineMode !== "instant") {
      /* A fallback can occur before any new generation (model not ready/busy).
       * Clear the prior reason so the note reflects this call, not a stale one. */
      aiState.lastMarkFailure = "";
    }
    /* A flagged scheme-less question must never reach the local AI either:
       the deterministic examiner returns the no-score unmarkable result. */
    if (b && b.requireScheme === true) return tagLocalAiNote(deterministicAutoMark(b));
    if (b && engineMode !== "instant" && aiReady && generator && !aiBusy) {
      var info = {
        mark_value: b.markValue != null ? b.markValue : b.mark_value,
        question_text: b.questionText || b.question_text,
        questionType: b.questionType || b.question_type || b.qtype,
        paper: b.paper,
        model_answer: b.modelAnswer || b.model_answer,
        mark_scheme: b.markScheme || b.mark_scheme,
        caseMainStem: b.caseStem || b.caseMainStem || b.scenario_stem || b.case_stem,
        qwen_marking_keys: b.qwen_marking_keys,
        validAppWords: b.validAppWords,
        questionId: b.questionId
      };
      var markStart = Date.now();
      var banner = document.getElementById("ec-ai-marking-banner");
      if (!banner && document.body) {
        banner = document.createElement("div");
        banner.id = "ec-ai-marking-banner";
        banner.setAttribute("role", "status");
        banner.style.cssText = "position:fixed;left:50%;bottom:72px;transform:translateX(-50%);z-index:9999;background:#203e32;color:#fffdf3;padding:10px 16px;border-radius:12px;font:600 13px system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:90vw;text-align:center";
        document.body.appendChild(banner);
      }
      if (banner) banner.textContent = "Local AI is marking your answer... this can take up to 5 minutes, then the Instant Examiner is used if it is not finished.";
      function hideBanner() {
        var el = document.getElementById("ec-ai-marking-banner");
        if (el && el.parentNode) el.parentNode.removeChild(el);
        try { console.log("[Local AI] marking finished in " + Math.round((Date.now() - markStart) / 1000) + "s, device = " + aiState.device); } catch (e) {}
      }
      var p = markWithLocalAI(b.answer, info, null);
      if (p && typeof p.then === "function") {
        return p.then(function (r) {
          hideBanner();
          if (r && typeof r === "object") {
          /* Reuse the caps the engine already applied: a two-sided 8-mark
           * question uses AO1 4 / AO2 4 / AO3 0 / AO4 0, not the default. */
          var usedCaps = r.aoBreakdown && ["ao1", "ao2", "ao3", "ao4"].map(function (k) {
            return r.aoBreakdown[k] && r.aoBreakdown[k].max;
          });
          var validCaps = usedCaps && usedCaps.length === 4 && usedCaps.every(function (n) { return isFinite(n); });
          validateMarkResult(r, { marks: r.maxMarks, qtype: r.questionType, caps: validCaps ? usedCaps : aoCaps(r.maxMarks, r.questionType) });
          reconcileAuditRows(r.totalScore, r.paragraphAudits, r.maxMarks);
        }
          return r ? r : tagLocalAiNote(deterministicAutoMark(b));
        }, function () { hideBanner(); return tagLocalAiNote(deterministicAutoMark(b)); });
      }
      hideBanner();
    }
    return tagLocalAiNote(deterministicAutoMark.apply(null, arguments));
  };
  /* ================================================================ */
  /* Photo-transcript scan-check — ES5                                */
  /* ================================================================ */

  var PHOTO_SYSTEM = "You check OCR transcripts of handwritten Business exam answers. Fix only likely OCR misreads - 0/O, 1/l/I confusions, joined or split words, broken symbols. Never change the student's meaning, numbers, facts, spelling or grammar. Real student mistakes stay untouched. Preserve all wording, facts and numbers. When unsure, change nothing. Return only JSON: {\"fixes\":[{\"line\":0,\"from\":\"pro fit\",\"to\":\"profit\"}]}. Use zero-based line numbers. Return {\"fixes\":[]} when nothing is clearly an OCR misread.";

  function numericHint(text) {
    var s = String(text == null ? "" : text);
    if (/\d/.test(s)) return true;
    if (/[+\-]\d/.test(s)) return true;
    if (/[%£€¥]/.test(s)) return true;
    if (/\bRM\b/.test(s) || /EUR/.test(s)) return true;
    if (/\d[.,]\d/.test(s)) return true;
    if (/\b(marks?|kg|units?|years?|yrs?)\b/.test(s)) return true;
    return false;
  }

  function applySafeFixesToLine(originalText, fixes) {
    var spots = [];
    for (var f = 0; f < fixes.length; f++) {
      var fix = fixes[f];
      var from = String(fix.from);
      var idx = 0;
      while (true) {
        var pos = originalText.indexOf(from, idx);
        if (pos === -1) break;
        spots.push({ start: pos, end: pos + from.length, to: fix.to });
        idx = pos + 1;
      }
    }
    spots.sort(function (a, b) { return a.start - b.start; });
    var out = "";
    var lastEnd = 0;
    for (var s = 0; s < spots.length; s++) {
      var spot = spots[s];
      if (spot.start < lastEnd) continue;
      out += originalText.slice(lastEnd, spot.start);
      out += spot.to;
      lastEnd = spot.end;
    }
    out += originalText.slice(lastEnd);
    return out;
  }

  function photoTranscriptCheck(generate, pages, report) {
    return new Promise(function (resolve) {
      if (aiBusy || !aiReady || !generator) {
        resolve({ lines: pages, fixes: [] });
        return;
      }
      var flat = [];
      var lineMap = [];
      for (var p = 0; p < pages.length; p++) {
        var page = pages[p] || [];
        for (var l = 0; l < page.length; l++) {
          var item = page[l] || {};
          var text = String(item.text == null ? "" : item.text);
          flat.push({ line: flat.length, text: text });
          lineMap.push({ p: p, l: l });
        }
      }
      var fragments = [];
      for (var i = 0; i < flat.length; i++) {
        var parts = flat[i].text.match(/[\s\S]{1,1100}/g) || [""];
        for (var k = 0; k < parts.length; k++) {
          fragments.push({ line: flat[i].line, text: parts[k] });
        }
      }
      var batches = [];
      var batch = [];
      var batchLen = 0;
      for (var f = 0; f < fragments.length; f++) {
        var frag = fragments[f];
        if (batch.length > 0 && batchLen + frag.text.length > 1250) {
          batches.push(batch);
          batch = [];
          batchLen = 0;
        }
        batch.push(frag);
        batchLen += frag.text.length;
      }
      if (batch.length > 0) batches.push(batch);

      var allFixes = [];
      var n = batches.length;

      function processBatch(i) {
        if (i >= n) return Promise.resolve();
        var b = batches[i];
        if (typeof report === "function") {
          report("Local AI is checking the transcript (" + (i + 1) + "/" + n + ")…");
        }
        var input = { lines: [] };
        for (var j = 0; j < b.length; j++) {
          input.lines.push({ line: b[j].line, text: b[j].text });
        }
        var prompt = qwenChatPrompt([
          { role: "system", content: PHOTO_SYSTEM },
          { role: "user", content: JSON.stringify(input) }
        ]);
        return deadline(generate(prompt, { max_new_tokens: 200 }), 90000, "checking the transcript").then(function (out) {
          var raw = (out && out[0] && out[0].generated_text) || "";
          var obj = extractJsonObject(raw);
          var fixes = obj && obj.fixes ? obj.fixes : [];
          for (var k = 0; k < fixes.length; k++) {
            var fx = fixes[k];
            if (!fx || typeof fx !== "object") continue;
            var line = fx.line;
            if (typeof line !== "number" || !flat[line]) continue;
            var from = fx.from;
            if (typeof from !== "string" || from.length === 0) continue;
            if (flat[line].text.indexOf(from) === -1) continue;
            var to = fx.to;
            if (typeof to !== "string" || to.length === 0 || to.length > 100) continue;
            var dup = false;
            for (var d = 0; d < allFixes.length; d++) {
              if (allFixes[d].line === line && allFixes[d].from === from && allFixes[d].to === to) { dup = true; break; }
            }
            if (dup) continue;
            var perLine = 0;
            for (var d = 0; d < allFixes.length; d++) { if (allFixes[d].line === line) perLine++; }
            if (perLine >= 4) continue;
            if (allFixes.length >= 12) continue;
            var kind = (numericHint(from) || numericHint(to)) ? "numeric" : "safe";
            allFixes.push({ line: line, from: from, to: to, kind: kind });
          }
          return processBatch(i + 1);
        }, function () {
          return processBatch(i + 1);
        });
      }

      processBatch(0).then(function () {
        var safeByLine = {};
        for (var a = 0; a < allFixes.length; a++) {
          var fx = allFixes[a];
          if (fx.kind !== "safe") continue;
          var key = fx.line;
          if (!safeByLine[key]) safeByLine[key] = [];
          safeByLine[key].push({ from: fx.from, to: fx.to });
        }
        var correctedLines = [];
        for (var p = 0; p < pages.length; p++) {
          var page = pages[p];
          var copy = [];
          for (var l = 0; l < page.length; l++) { copy.push(page[l]); }
          correctedLines.push(copy);
        }
        for (var g in safeByLine) {
          if (!hasOwn(safeByLine, g)) continue;
          var idx = Number(g);
          var map = lineMap[idx];
          if (!map) continue;
          var pageCopy = correctedLines[map.p];
          if (!pageCopy) continue;
          var item = pageCopy[map.l] || {};
          var originalText = String(item.text == null ? "" : item.text);
          var fixed = applySafeFixesToLine(originalText, safeByLine[g]);
          var newItem = {};
          for (var key in item) { if (hasOwn(item, key)) newItem[key] = item[key]; }
          newItem.text = fixed;
          pageCopy[map.l] = newItem;
        }
        resolve({ lines: correctedLines, fixes: allFixes });
      });
    });
  }

  EC.ai = {
    /* No-op while busy/loading — a second load or generation cannot be started. */
    /* load({ auto: true }) is a background start that the device check may decline. */
    load: function (opts) { if (aiBusy || aiLoading) return; loadLocalAI(null, opts && typeof opts === "object" ? opts : null); },
    cancel: function () { return cancelLocalAI(); },
    remove: function () { return removeLocalAI(); },
    /* Device check (Promise) and its last result (sync, null before the first check). */
    checkDevice: function () { return assessDevice().then(function (d) { emitAi(); return d; }); },
    device: function () { return lastDevice; },
    setMode: function (mode) { return setEngineMode(mode); },
    getMode: function () { return engineMode; },
    isReady: function () { return aiReady; },
    isLoading: function () { return aiLoading; },
    isBusy: function () { return aiBusy; },
    state: function () { return aiState; },
    checkPhotoTranscript: function (pages, report) { return photoTranscriptCheck(generator, pages, report); },
    /* Internal hooks for offline verification only; not used by marking. */
    _markerTest: {
      validateMarkResult: validateMarkResult, crossCheckAward: crossCheckAward,
      buildQuestionTopic: buildQuestionTopic, caseCopyProfile: caseCopyProfile,
      topicHits: topicHits, levelLabelFor: levelLabelFor,
      requiredPointCount: requiredPointCount, creditedPointStats: creditedPointStats,
      pointSideOfText: pointSideOfText, missingPointLine: missingPointLine,
      analysisIsRestatementOnly: analysisIsRestatementOnly,
      splitResponsePoints: splitResponsePoints,
      hasClearBusinessConsequenceChain: hasClearBusinessConsequenceChain,
      effectSharesTopic: effectSharesTopic,
      consequenceHits: consequenceHits,
      topicHits: topicHits,
      scanCausalChains: scanCausalChains,
      photoTranscriptCheck: photoTranscriptCheck,
      /* Test-only: set module-level AI state so photoTranscriptCheck can be
         driven with a stubbed generator without downloading the model. */
      setPhotoTestState: function (ready, busy, gen) {
        aiReady = ready; aiBusy = busy; generator = gen;
      }
    },
    _deviceTest: { decideDevice: decideDevice, classifyDevice: classifyDevice, friendlyLoadError: friendlyLoadError, ggufFetchPart: ggufFetchPart },
    onChange: function (fn) {
      if (typeof fn === "function") { aiListeners.push(fn); try { fn(aiState); } catch (e) {} }
    },
    /* Live reason: llama.cpp/WASM after a GGUF load, device probe otherwise. */
    reason: function () { return aiState.reason || deviceReason(); }
  };
  /* No auto-start: the local AI is only downloaded when the user taps the
   * explicit "Download local AI (639 MB)" button. Saved state never triggers
   * a download, and nothing starts on phone/mobile data without a click. */
  EC.register("ai-marker", { title: "AI Marker", render: renderView });
})();
