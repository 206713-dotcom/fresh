# EcBiz concept-video fragment specification (read-only for workers)

You are building ONE concept video for the Cambridge IGCSE Business Studies 0264 (2027-2029) site player.
You write exactly ONE new file:

  subjects/business/data/videos/fragments/<VIDEO_ID>.json

containing ONE video object. You do NOT create or edit any other file. In particular you must never
touch `videos_manifest.json`, `videos.js`, `video_audio_index.json`, any other worker's fragment,
or any existing site file. If you think a shared file needs changing, put a note in your chat report.

## Step 0 - learn the schema from the real site

In the repo root, run:

  node -e "const fs=require('fs');const m=JSON.parse(fs.readFileSync('subjects/business/data/videos_manifest.json','utf8'));console.log(JSON.stringify(m.videos[0],null,2))"

Copy that style exactly. The site player renders the `animation_directives` with generic layouts:
labelled steps, split columns (max 4), evaluation split, recap panel, animated backdrops, animated
counters, captions from `voiceover_script`, and term highlighting. There are no bespoke SVGs unless
the integrator approves a draw_spec from your chat report.

## Video object fields (exact names)

    video_id            assigned id, e.g. "VID_U4_0403"
    unit_number         1..6
    unit_title          "Unit N: <title>" from the list below
    chapter_code        syllabus point, e.g. "4.4.3"
    chapter_title       exact syllabus point name from the assignment list
    video_title         short vivid title, e.g. "Visualising Break-even in Motion"
    target_duration_sec 180..300
    status              "APPROVED" only if all four passes genuinely passed
    learning_objectives 2-4 strings, verb-first, from the syllabus wording
    scenes              8..12 scene objects, in order
    end_of_video_recap_quiz {question, options[4], correct_index, visual_explanation}
    audits              {syllabus:"APPROVED_BY_SYL_AUD", visual_math_render:"APPROVED_BY_VIS_AUD", gatekeeper:"PASS"} only when passes pass

Unit titles: 1 Understanding business activity; 2 People in business; 3 Marketing;
4 Operations management; 5 Financial information and decisions; 6 External influences on business activity.

## Scene object fields (exact names)

    scene_number        1,2,3...
    start_sec           previous scene's end_sec; first scene 0
    end_sec             start_sec + 20..30
    visual_type         one of: animated_scenario_hook, flow_diagram, split_screen_comparison,
                        formula_substitution, interactive_graph_build, evaluation_split,
                        timeline_animation, funnel_animation, org_chart_morph, curve_reveal,
                        causal_chain_flow, recap_quiz
    on_screen_title     short
    on_screen_labels    3..5 short labels, each under about 10 words
    animation_directives {layout:<snake_case>, elements:[{type,id,label,color}], camera_motion:<string>, visual_beats:[{at_sec,directive}]}
    voiceover_script    40..70 spoken words, natural, conversational, British English, no em dashes
    word_count          the REAL word count of voiceover_script (count it)
    syllabus_concepts_tagged 2..5 syllabus terms taught in the scene

Timings must chain perfectly: every start_sec equals the previous end_sec, last end_sec equals
target_duration_sec. Use a real variety of visual_types. At least 3 scenes where the visual carries
the teaching (flow, funnel, graph, comparison, formula build). Last content scene uses
"recap_quiz" and its labels set up the end quiz. The final quiz must have exactly one defensible
answer and plausible wrong options.

## Content rules

Work only from the 0264 syllabus. Never invent theories, frameworks or statistics. Fictional
businesses are fine; famous real examples (Apple, Toyota) only if accurate. Definitions must match
a 0264 mark scheme. British spelling everywhere. Use £ or $ consistently within one video; IGCSE
numbers must be arithmetically exact in labels, voiceover, calculations and quiz.

Exact 0264 formulas where relevant:
  market share = business sales revenue / total market sales revenue x 100
  labour productivity = output per period (units) / number of employees
  total variable cost = variable cost per unit x number of units
  variable cost per unit = total variable cost / number of units
  total cost = total fixed costs + total variable costs
  average cost = total cost / number of units
  contribution per unit = selling price per unit - variable cost per unit
  break-even output = fixed costs / contribution per unit
  margin of safety = actual number of sales - break-even number of sales (units)
  revenue = selling price per unit x number of units sold
  gross profit = revenue - cost of sales
  profit = total revenue - total costs OR gross profit - expenses
  working capital = current assets - current liabilities
  gross profit margin = gross profit / revenue x 100
  profit margin = profit / revenue x 100
  ROCE = profit / capital employed x 100
  current ratio = current assets : current liabilities (or current assets / current liabilities)
  acid test = (current assets - inventory) : current liabilities
Ratios may be given as X:1 or as a number.

Important mark-scheme conventions:
  - Added value = selling price minus the cost of BOUGHT-IN materials/components. Wages and rent are
    paid out of added value, not deducted as bought-in inputs.
  - 6.2.4 exchange rates: no exchange-rate calculations are assessed; teach directional effects
    on importers, exporters, prices, costs and competitiveness only.
  - 5.2.1 cash flow: candidates are not assessed on constructing a forecast; completing, amending
    and interpreting one is fine.
  - 5.3.2 and 5.4.1: candidates are not assessed on constructing statements, only calculations
    and decisions from simple statements.

## Voiceover style

Write for the ear: short sentences, "you" and "your business", contractions fine. No "in this video
we will", no "as mentioned earlier", no filler, no "delve", no "furthermore", no em dashes. Numbers
written so they read naturally, e.g. "twenty thousand pounds", "two point five to one". Captions
come from this text word for word, so no separate caption file.

## Your own four passes before reporting DONE

Re-read your file from the top each time as if paid to find faults:
  PASS 1 SYLLABUS FIT - every term, definition, formula and example belongs to your assigned point;
    nothing from another point; nothing required is missing. If unsure, say UNSURE in your report.
  PASS 2 MATHS AND FACTS - recompute every number, formula result, timing chain and word_count;
    quiz answer and feedback correct; no invented statistics or fake real companies.
  PASS 3 FORMAT AND SCHEMA - valid JSON (parse it); every required field with exact name;
    visual_type from the allowed list; 8-12 scenes; 3-5 labels per scene; id, unit and chapter
    consistent with the assignment.
  PASS 4 COVERAGE - teaches your point only; filename and video_id match the assignment exactly;
    no shared file touched (verify, do not assume).

Each pass ends PASS or FAIL with a numbered issue list. On any FAIL, fix the fragment and rerun ALL
four passes, up to three rounds. Only set the audits fields to approved when the matching passes
passed in the same final round. If still failing after three rounds: report BLOCKED with the exact
problem and stop. Never report DONE on a file you know has a problem; do not invent problems either.

## Final chat report (one line only)

  <VIDEO_ID> <syllabus point>: DONE (rounds: N)
or
  BLOCKED: <reason>

If your point genuinely needs a bespoke drawing the generic layouts cannot do, include a short
`draw_spec` note in that same chat report describing the drawing, its parameters and the scene
number. The integrator alone turns approved draw_specs into TEACH entries in videos.js.

## Official content of each point (use only your assigned point)

1.1.1 factors of production: land, labour, capital and enterprise; concept of adding value and how added value can be increased; concept of opportunity cost.
1.2.1 primary, secondary and tertiary sectors; private and public sectors.
1.3.1 characteristics of successful entrepreneurs; purpose and key elements of a business plan (overview/summary, objectives, resources, market research, marketing, finance, people, operations); importance of a business plan; why governments support business start-ups; how governments support them e.g. grants, advice, low-cost loans, training schemes.
1.3.2 methods of measuring business size e.g. number employed, value of output/sales, volume of output/sales, capital employed (profit is not a method); problems when measuring size.
1.3.3 why owners may want growth; internal growth e.g. new products, new markets; external growth incl mergers and takeovers, horizontal and vertical integration; advantages/disadvantages; problems of growth; why some businesses remain small.
1.3.4 reasons businesses succeed or fail e.g. management skills, availability of finance, suitability of product, demand for products, changes in the economy, level of competition.
1.4.1 sole traders, partnerships, private limited companies, public limited companies; advantages/disadvantages; recommend and justify a suitable type; franchises, joint ventures, social enterprises; advantages/disadvantages of franchises for franchisor and franchisee; advantages/disadvantages of joint ventures.
1.5.1 businesses can have several objectives e.g. survival, growth, profit, market share; importance of business objectives.
1.5.2 internal stakeholders: owners (sole traders, partnerships, shareholders), managers, employees; external: customers, suppliers, lenders/banks, government, local community; objectives of each; how objectives may conflict.
2.1.1 stages: job descriptions, person specifications, job advertisements incl employment agencies and online recruitment; selection methods e.g. CV/resume, application forms, references, testing/assessment centres, interviews; advantages/disadvantages of internal and external recruitment; recommend and justify who to employ.
2.1.2 main contents of employment contract: duties and responsibilities, working hours, holiday entitlement, sick pay; benefits for employers and employees; legal controls: unfair dismissal, discrimination, health and safety, legal minimum wage; effects on employers and employees.
2.1.3 importance of training to business and employees; induction, on-the-job and off-the-job training; advantages and disadvantages of each.
2.2.1 main functional areas e.g. operations, marketing, finance, HRM; tall and flat structures, long and short chains of command, wide and narrow spans of control; interpret simple organisational charts; flexible working e.g. home working and flexible hours; advantages/disadvantages of part-time and full-time employees.
2.2.2 planning, organising, coordinating, commanding, controlling; advantages and disadvantages of delegation.
2.2.3 leadership styles (autocratic, democratic, laissez-faire) and when each may suit; keep to plain syllabus-level treatment.
2.2.4 concept of downsizing; reasons e.g. automation, reduced demand for products, need to lower costs; concept of redundancy; recommend and justify which employee(s) to make redundant in a given situation.
2.2.5 what a trade union is; benefits to employees of being a trade union member.
2.3.1 why communication is important; methods of communication; advantages/disadvantages of different methods; internal and external communication; recommend and justify a method.
2.3.2 examples of communication barriers; reasons for barriers; problems caused; how barriers can be reduced or removed.
2.4.1 importance of a well-motivated workforce, e.g. productivity, quality, staff turnover, absence, customer service.
2.4.2 financial methods: time-based, piece-rate, salary, bonus, commission, profit sharing, fringe benefits; non-financial: job enrichment, job rotation, training, promotion opportunities, praise, employee of the month; recommend and justify a method.
3.1.1 identifying customer needs; satisfying customer needs; maintaining customer loyalty; building customer relationships; anticipating changes in customer needs.
3.1.2 why consumer spending patterns may change; why some markets are becoming more competitive; how businesses can respond; calculate market share.
3.1.3 concepts of mass markets and niche markets; advantages and disadvantages of each.
3.1.4 segmentation by age, income, location, gender, lifestyle; advantages and disadvantages of market segmentation.
3.2.1 why businesses use market research; primary methods e.g. questionnaires/surveys, interviews, focus groups, observation; sampling and why useful; advantages/disadvantages of primary methods; secondary methods e.g. competitor websites, government sources, market reports, trade magazines; advantages/disadvantages of secondary; factors affecting accuracy; analyse simple market research data.
3.3.1 importance of brand image; role of packaging; advantages/disadvantages of developing new products; product life cycle stages introduction, growth, maturity, decline; interpret a product life cycle diagram; extension strategies e.g. new markets, new uses, adapting product or packaging, increased advertising/sales promotion; advantages/disadvantages; recommend and justify.
3.3.2 pricing methods: cost-plus, competitive, penetration, skimming, dynamic; advantages/disadvantages; recommend and justify.
3.3.3 distribution channels: direct to customers, through retailers, wholesalers, agents; advantages/disadvantages; recommend and justify.
3.3.4 reasons for promotion; sales promotion e.g. vouchers, reward schemes, competitions, special offers/discounts; advertising e.g. social media, direct/targeted emails, leaflets, billboards; recommend and justify.
3.3.5 examples of ecommerce e.g. mobile/internet banking, online shopping, online ticketing; advantages/disadvantages for businesses and for customers.
3.3.6 importance of the different elements in the marketing mix; recommend and justify an appropriate mix.
3.3.7 entering new markets in other countries as a method of growth: advantages e.g. increase sales, spread risk; disadvantages e.g. cultural differences, lack of knowledge, legal requirements.
3.4.1 purpose of legal controls to protect customers: misleading promotion, faulty goods; effects of legal controls on marketing.
4.1.1 calculate labour productivity; why efficiency is important; how to increase efficiency e.g. automation and technology, improving labour skills; lean production, just-in-time (JIT) inventory control, Kaizen; advantages/disadvantages of lean; why businesses hold inventory; factors affecting how much inventory is held.
4.1.2 job, batch and flow production; advantages/disadvantages; recommend and justify.
4.2.1 how technology changes production through automation and mechanisation e.g. Computer-Aided Manufacture (CAM) and 3D printing; how technology improves productivity in the service sector e.g. contactless payments; advantages/disadvantages for businesses and employees.
4.3.1 methods of sustainable production: renewable energy, fewer resources/less waste, reusing, recycling, environmentally friendly products, environmentally friendly packaging; advantages/disadvantages of becoming more sustainable.
4.4.1 classify and calculate fixed, variable, average and total costs; use cost data for simple decisions e.g. which product, continue or stop production, price to set, choosing suppliers.
4.4.2 economies of scale: purchasing, marketing, financial, managerial, technical; diseconomies of scale: poor communication, lack of commitment or loyalty, weak coordination, lack of control.
4.4.3 concept of break-even; complete or amend a simple break-even chart; interpret it; calculate break-even output; define, calculate and interpret margin of safety; use break-even for decisions about price, fixed costs and variable cost per unit; limitations of break-even analysis.
4.5.1 what quality means and why important; quality control; quality assurance; advantages/disadvantages of each; recommend and justify which to use.
4.6.1 factors influencing the location of manufacturing; of services; factors for choosing a country; recommend and justify a location.
5.1.1 reasons for finance: start-up capital, expansion/growth, replacing existing non-current assets, investing in new technology, working capital; short-term and long-term needs; concept and importance of working capital.
5.1.2 internal sources: owners' investment, retained profit, sale of unwanted assets, working capital; external: share capital or issuing shares, venture capital, bank overdrafts, leasing, hire purchase, bank loans, trade credit, government grants, crowdfunding; advantages/disadvantages; factors to consider when selecting; recommend and justify.
5.2.1 why cash is important; what a cash flow forecast is and why important; cash inflow, cash outflow, net cash flow, opening balance, closing balance; amend/complete and interpret a simple forecast; how a short-term cash problem may be overcome: overdraft, delaying supplier payments, asking customers to pay more quickly, delaying purchase of non-current assets.
5.3.1 what profit is; importance to private sector businesses: reward for risk-taking, source of finance, measure of success, attract investors.
5.3.2 main features of a statement of profit or loss: revenue, cost of sales, gross profit, expenses, profit; simple calculations; decisions from simple statements.
5.4.1 non-current assets e.g. property, machinery; current assets e.g. inventory, trade receivables, cash; non-current liabilities e.g. bank loans; current liabilities e.g. trade payables, overdraft; concept of capital employed; simple calculations of total assets, total liabilities, working capital; decisions.
5.5.1 concept of profitability; calculate and interpret gross profit margin, profit margin, ROCE.
5.5.2 concept of liquidity; calculate and interpret current ratio and acid test ratio.
5.5.3 users of accounts: internal owners, managers, employees; external suppliers, government, lenders/banks; how they use financial information to decide whether to lend or invest; limitations of accounts and ratio analysis.
6.1.1 main stages of the business cycle: growth, boom, recession, slump; how each may affect a business; effects of changes in employment, inflation and economic growth on a business.
6.1.2 effects of changes in taxes on business profit and on people's income; effects of changes in government spending; effects of changes in interest rates; how businesses may respond to changes in taxes and interest rates.
6.2.1 reasons for globalisation: improved transport links, technological change including communication, free trade agreements, newly industrialised countries; opportunities and threats for businesses; import tariffs and import quotas; effects of tariffs and quotas on businesses.
6.2.2 advantages to a business of becoming an MNC; advantages for the host country e.g. jobs, exports, increased choice, investment; disadvantages for the host country e.g. increased competition, environmental damage, exploitation of natural resources, repatriation of profits.
6.2.3 external costs and external benefits of business decisions.
6.2.4 appreciation and depreciation of an exchange rate; how changes affect businesses which import and export products and services e.g. price, costs, competitiveness. No exchange-rate calculations.
6.3.1 how business activity can negatively affect the environment e.g. pollution, depletion of resources; why businesses may respond e.g. improved reputation, increased sales; how businesses may respond; effects of legal controls on how, what and where to produce or sell and on costs.
6.4.1 ethical issues e.g. child labour, paying fair wages to employees, paying fair prices to suppliers, using suppliers who do not damage the environment; how businesses may respond; advantages and disadvantages of a business being ethical.
6.5.1 how pressure groups can influence business decisions.
