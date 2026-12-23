# Verified facts for eight international troubleshooting guides and six maintenance-schedule guides

Research date: 23 December 2026. Scope was changed mid-task: the guides are now for an international audience. The voltage-compensation guide for one country was dropped and replaced by "Protecting appliances from power surges and voltage dips".

How to read these notes:
- Every linked source was opened and its text read, unless marked **[search summary only]**. Those items are leads, not publishable facts.
- Text in "quotation marks" is verbatim. Everything else is paraphrase. Publish in our own words.
- Manufacturer pages rarely rank causes by frequency. Where an order is given here, it says who gives it. Otherwise the order is an inference (easiest and most commonly listed first).
- Source grades: **A** = government or regulator; **B** = manufacturer manual or support page; **C** = manufacturer marketing blog, retailer, trade or insurer page.

## 0. Rules that apply to every guide: what a homeowner must not do, and what must match on a part

### Takeaway
Refrigerant work is restricted to certified people in the US, UK and EU. Capacitors can hold a charge after the power is off. Several manufacturer manuals and blogs do print do-it-yourself capacitor steps, so our policy is stricter than some sources and we should not copy those steps.

### Cited Findings
**Refrigerant (US, 120 V/60 Hz region)**
- Technicians who maintain, service, repair or dispose of equipment that could release refrigerant "must be certified" under Section 608 of the Clean Air Act (A) — [US EPA, technician certification](https://www.epa.gov/section608/section-608-technician-certification-requirements)
- Even attaching gauges counts as technician work: "Attaching and detaching hoses and gauges to and from an appliance to measure pressure within the appliance." (A) — [US EPA, technician certification](https://www.epa.gov/section608/section-608-technician-certification-requirements)
- "Refrigerant for stationary appliances is only sold to certified technicians or the companies that employ them." (A) — [US EPA homeowner FAQ](https://www.epa.gov/ods-phaseout/homeowners-and-consumers-frequently-asked-questions)
- Connecting or disconnecting pre-charged lines on a mini-split also needs Section 608 certification (A) — [US EPA homeowner FAQ](https://www.epa.gov/ods-phaseout/homeowners-and-consumers-frequently-asked-questions)
- Products sold as "R-22a" or "22a" are flammable hydrocarbon blends. EPA calls this "highly flammable and not an acceptable alternative for your residential AC system." (A) — [US EPA homeowner FAQ](https://www.epa.gov/ods-phaseout/homeowners-and-consumers-frequently-asked-questions)

**Refrigerant (UK, 230 V/50 Hz region)**
- "It is against the law to work with F gas if you do not have the correct qualifications." (A) — [GOV.UK, F gas qualifications](https://www.gov.uk/guidance/qualifications-required-to-work-on-equipment-containing-f-gas)
- A category 2 certificate covers installing, maintaining, servicing and recovering refrigerant from systems with less than 3 kg of F gas (less than 6 kg if hermetically sealed) (A) — [GOV.UK, F gas qualifications](https://www.gov.uk/guidance/qualifications-required-to-work-on-equipment-containing-f-gas)
- A company, including a sole trader, must also be certified to service stationary equipment operated by others (A) — [GOV.UK, F gas company certification](https://www.gov.uk/guidance/certification-for-companies-working-on-equipment-containing-f-gas)
- UK F gas certificates are not valid for work in the EU (A) — [GOV.UK, F gas qualifications](https://www.gov.uk/guidance/qualifications-required-to-work-on-equipment-containing-f-gas)

**Refrigerant (EU)**
- The current law is Regulation (EU) 2024/573, which started to apply on 11 March 2024 (A) — [European Commission](https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/f-gas-legislation_en)
- "A person handling F-gases is required under European and Irish law to be appropriately certified" (A; the page still cites the older 2014 regulation in places) — [EPA Ireland](https://www.epa.ie/our-services/compliance--enforcement/air/fluorinated-greenhouse-gases-f-gases/training--qualifications-for-ods-and-f-gases/)
- Non-hermetically sealed equipment charged with F-gas, which includes split air conditioners, may be sold to end users only if it can be proven that a certified installer will fit the refrigeration circuit. This also covers online sales (A) — [Finnish Environment Institute PDF](https://www.ymparisto.fi/sites/default/files/documents/Recommendation%20for%20the%20sale%20of%20equipment%20containing%20F-gases%20with%20installation.pdf)

**Capacitors and stored charge**
- A pool-pump manual says never to open the motor enclosure: "There is a capacitor bank that holds a 230 VAC charge even when there is no power to the unit." (B) — [Pentair SuperFlo manual](https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/pumps/superflo/user-manuals/superflo-pump-manual-english-pre-2021.pdf)
- A university safety office says capacitors "may store hazardous energy even after the equipment has been de-energized" (A/C, laboratory context) — [Virginia Tech EHS](https://ehs.vt.edu/programs/occupational-safety/electrical-safety-in-research-operations/capacitors.html)
- A regulator's report on a fatal microwave repair says contact with the capacitor terminals shortly after switch-off "could deliver a potentially lethal electric shock". The report did not conclude that stored charge caused this death: it says the stored energy would not have produced the burns (A) — [Technical Safety BC incident summary](https://files.technicalsafetybc.ca/v3/assets/bltdec2ded849740f4d/bltd2795286414b5929/63ffe6248acb15113e5fdc3e/II-1399412-2022-(_28552).pdf)

**Matching a run capacitor (information for buying the part, not for fitting it)**
- Capacitance: "equal to the original capacitor. Do not deviate from the original value" (C, parts supplier) — [Temco run capacitor guide](https://temcoindustrial.com/product-guides/capacitors/run-capacitors)
- Voltage rating: "at or above the original capacitor." Example given: a 370 V part can be replaced by 370 V or 440 V (C) — [Temco run capacitor guide](https://temcoindustrial.com/product-guides/capacitors/run-capacitors)
- Typical run capacitors are 2.5–100 µF at 370 or 440 VAC, with a usual tolerance of ±5% to 10% (C, mainly North American stock) — [Temco run capacitor guide](https://temcoindustrial.com/product-guides/capacitors/run-capacitors)
- A start capacitor "can never be used as a run capacitor" (C) — [Temco run capacitor guide](https://temcoindustrial.com/product-guides/capacitors/run-capacitors)
- A bulging case is a sign of failure (C) — [Temco run capacitor guide](https://temcoindustrial.com/product-guides/capacitors/run-capacitors)

**Supply voltage by region**
- Great Britain: 230 V, 50 Hz, with permitted variation of +10% / −6%, which works out at about 216–253 V (A) — [UK regulations 2002, reg. 27](https://www.legislation.gov.uk/uksi/2002/2665/regulation/27)
- US: normal service range for a 120 V supply is 114–126 V (±5%) (B, utility quoting ANSI C84.1) — [PG&E voltage tolerance PDF](https://www.pge.com/assets/pge/docs/contact-us/report-an-issue/Voltage_Tolerance.pdf)
- Motors and appliances should operate satisfactorily within ±10% of nameplate voltage, though not necessarily at their best (B, utility quoting NEMA) — [PG&E voltage tolerance PDF](https://www.pge.com/assets/pge/docs/contact-us/report-an-issue/Voltage_Tolerance.pdf)

### Inferences
- Publishable parts checklist for any motor or compressor part: exact model number, supply voltage and frequency (120 V/60 Hz or 230 V/50 Hz), same µF, same or higher capacitor voltage, same type (run or start).
- Fitting a capacitor should always be "ask a technician" on our site. Sources that print DIY steps include Crompton, Pentair/Sta-Rite and Temco. Do not follow them.

### Gaps
- EUR-Lex refused automated access, so the text of Regulation 2024/573 was not read directly. The Commission, Irish and Finnish pages above are the opened sources.
- Refrigerant rules outside the US, UK and EU were not researched. Say "check your country's rules".
- Regal Rexnord's capacitor guide (reported as "within ±6%" and matching frequency) refused access. **[search summary only]**

## 1. Washing machine not draining

### Takeaway
LG, Samsung and Whirlpool all point to the same simple causes: a kinked or blocked drain hose, a clogged drain pump filter, a wrong drain hose height, or too many suds. All are safe owner checks. A silent or failed pump is a service job.

### Cited Findings
**Causes**
- LG's OE code "can be caused by a kinked drain hose or a clogged drain pump filter." (B) — [LG US, OE error](https://www.lg.com/us/support/help-library/oe-error-code-front-load-washer-CT10000010-1337714738535)
- Too many suds can trigger the same error, because the pump draws air instead of water. LG says to run a tub clean cycle and reduce detergent (B) — [LG US, OE error](https://www.lg.com/us/support/help-library/oe-error-code-front-load-washer-CT10000010-1337714738535)
- Samsung normally shows 5C for a drain fault. If it drains too slowly "you may not see a code" (B) — [Samsung UK](https://www.samsung.com/uk/support/home-appliances/what-to-do-if-your-washing-machine-is-not-spinning/)
- Samsung also lists a hose pushed too far into the standpipe, a sink connector clogged with grease or food, and a knockout cap left in the sink connection (B) — [Samsung UK](https://www.samsung.com/uk/support/home-appliances/what-to-do-if-your-washing-machine-is-not-spinning/)

**Safe checks**
1. Look behind the machine for a kinked, crushed or blocked hose (B) — [LG US](https://www.lg.com/us/support/help-library/oe-error-code-front-load-washer-CT10000010-1337714738535)
2. Run a spin-only cycle and listen. A hum in roughly the first 15 seconds means the drain pump motor is running (B) — [LG US](https://www.lg.com/us/support/help-library/oe-error-code-front-load-washer-CT10000010-1337714738535)
3. Front-load machines with an accessible filter: switch off and unplug, drain the leftover water through the small hose into a shallow pan, unscrew the filter counter-clockwise, clean it with a soft brush and warm water, and refit it firmly (B) — [LG US](https://www.lg.com/us/support/help-library/oe-error-code-front-load-washer-CT10000010-1337714738535)
- Front-load versus top-load: Samsung's pump filter step is "front load only" (B) — [Samsung US](https://www.samsung.com/us/support/troubleshoot/TSG10003485/). Whirlpool says the filter is accessible on "some front load models" (B) — [Whirlpool](https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Washer_Not_Draining_or_Spinning%3F_Troubleshooting_Guide)

**Drain height (North American figures; the user's own manual decides)**
- Whirlpool: standpipe 30 in (76.2 cm) minimum, 96 in (244 cm) maximum (B) — [Whirlpool](https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Washer_Not_Draining_or_Spinning%3F_Troubleshooting_Guide)
- Whirlpool: hose no more than 4.5 in (113 mm) into the drainpipe, and never taped or sealed, because an air gap is needed to prevent siphoning (B) — [Whirlpool front load](https://producthelp.whirlpool.com/Laundry/Washers/Front_Load_Washers/Cycle_Concerns/Not_Draining/Not_Draining_-_Front_Load_Washer)
- **Conflict inside one LG manual:** the installation section says to place the hose end no higher than 66 in (168 cm), with draining "increasingly affected" beyond that. The troubleshooting table says lower than 96 in (2.4 m) (B) — [LG WM4080 manual](https://media.us.lg.com/m/12df7154cf356724/original/WM4080_2023_Owners-Manual_Washer_Eng.pdf)

**Call a technician when**
- There is no humming sound in the pump test: "the drain pump is not working properly" (B) — [LG US](https://www.lg.com/us/support/help-library/oe-error-code-front-load-washer-CT10000010-1337714738535)
- The code returns after the filter is cleaned (B) — [LG US](https://www.lg.com/us/support/help-library/oe-error-code-front-load-washer-CT10000010-1337714738535)

**Do not**
- "Do not disassemble or repair the appliance by yourself." (B) — [LG WM4080 manual](https://media.us.lg.com/m/12df7154cf356724/original/WM4080_2023_Owners-Manual_Washer_Eng.pdf)

### Inferences
- Order to publish: hose, filter, suds, drain height, pump. This follows the order LG and Samsung use, not measured failure rates.
- Parts that may be involved: drain hose, pump filter or cap, drain pump. Match the pump by appliance model number and by voltage and frequency.
- Water in the drum may be hot after a hot wash, so let it cool before opening the filter. This is a common-sense warning. No opened page stated it.

### Gaps
- No opened source gives drain pump wattage or other part ratings.
- Bosch UK's page returned 404. Haier and Panasonic were not checked.

## 2. Washing machine not spinning (including motor hums but drum does not turn)

### Takeaway
Samsung says an unbalanced load is the most likely cause when a machine fails to spin as expected, and a machine that cannot drain will not spin. If the drum never turns at all, Samsung says an engineer is likely to be needed.

### Cited Findings
**Causes**
- Failing to spin properly during rinse or spin "is most likely caused by an unbalanced load." This is the one ranked statement found (B) — [Samsung UK](https://www.samsung.com/uk/support/home-appliances/what-to-do-if-your-washing-machine-is-not-spinning/)
- "Before the washer spins, it tries to drain. If it's unable to drain, it never moves to the spin step." (B) — [Samsung US](https://www.samsung.com/us/support/troubleshoot/TSG10003485/)
- Door or lid not closed, overloading, a gentle cycle with a slow spin, and excess suds (B) — [Whirlpool](https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Washer_Not_Draining_or_Spinning%3F_Troubleshooting_Guide)
- "Overloading prevents effective spinning and can cause the belt to slip on older models." (B) — [Samsung UK](https://www.samsung.com/uk/support/home-appliances/what-to-do-if-your-washing-machine-is-not-spinning/)
- Codes: Samsung motor faults are 3C, 3E, 3E1, 3E2, 3E3 and 3E4 (B) — [Samsung UK](https://www.samsung.com/uk/support/home-appliances/what-to-do-if-your-washing-machine-is-not-spinning/). LG's unbalance error is UE (B) — [LG WM4080 manual](https://media.us.lg.com/m/12df7154cf356724/original/WM4080_2023_Owners-Manual_Washer_Eng.pdf). Samsung's Ur means the washer is rebalancing and is not a fault in itself (B) — [Samsung Latin America](https://www.samsung.com/latin_en/support/home-appliances/samsung-washing-machine-does-not-spin-at-all/)

**Safe checks**
1. Close the door or lid fully, choose a cycle with a normal spin, and spread the load. Add items to a very small load. Untangle sheets and blankets (B) — [Samsung US](https://www.samsung.com/us/support/troubleshoot/TSG10003485/); [LG WM4080 manual](https://media.us.lg.com/m/12df7154cf356724/original/WM4080_2023_Owners-Manual_Washer_Eng.pdf)
2. Do the drain checks in guide 1.
3. Check the machine is level, with all feet firmly on the floor (B) — [Samsung US](https://www.samsung.com/us/support/troubleshoot/TSG10003485/)
4. With the drum empty, turn it by hand to check it "has not seized" (B) — [Samsung UK](https://www.samsung.com/uk/support/home-appliances/what-to-do-if-your-washing-machine-is-not-spinning/)
5. Run a short empty cycle without detergent and watch the drum. If it never turns in wash or spin, "this issue will likely require an engineer" (B) — [Samsung UK](https://www.samsung.com/uk/support/home-appliances/what-to-do-if-your-washing-machine-is-not-spinning/)

**Call a technician when**
- The drum does not turn at all, or a motor code stays after a restart (B) — [Samsung UK](https://www.samsung.com/uk/support/home-appliances/what-to-do-if-your-washing-machine-is-not-spinning/)
- LG warns that some internal parts are not grounded and may give a shock during servicing (B) — [LG WM4080 manual](https://media.us.lg.com/m/12df7154cf356724/original/WM4080_2023_Owners-Manual_Washer_Eng.pdf)

### Inferences
- "Motor hums, drum still" is best published as: switch off at once, unplug, check for overload or a jammed item, try the drum by hand, then stop. Possible technician findings are a slipped or broken belt (older belt-drive machines), a failed motor capacitor (machines that use one), a seized bearing or a faulty motor.
- Unplug before putting a hand in the drum.
- Parts to match: belt by appliance model or the code printed on the old belt; capacitor by the rules in section 0.

### Gaps
- **No manufacturer page was found that covers "motor hums but drum does not turn".** Only repair blogs and forums came up, and they were not opened. Label the technician findings above as general possibilities.
- No reliable source was found for typical washer belt sizes or washer capacitor values. Do not publish numbers.

## 3. Fridge not cooling (including freezer works but fridge does not)

### Takeaway
Most owner-fixable causes are settings, blocked airflow, poor door seals, tight clearance and dusty coils. In most fridges the cold air is made in the freezer, so frost or blocked vents can leave the fridge warm while the freezer still works.

### Cited Findings
**Target temperatures**
- Fridge at or below 40 °F (4 °C), freezer 0 °F (−18 °C) (A) — [US FDA](https://www.fda.gov/consumers/consumer-updates/are-you-storing-food-safely)
- Samsung recommends 3 °C and −19 °C (B) — [Samsung Australia](https://www.samsung.com/au/support/home-appliances/samsung-fridge-not-cooling/)

**Causes**
- LG lists "dirty condenser coils, a failing door gasket, incorrect thermostat settings, or a blocked evaporator/fan", plus frost, a blocked drain line or a faulty compressor (B) — [LG India](https://www.lg.com/in/support/product-support/troubleshoot/help-library/cs-CT52006627-20155295251040/)
- Freezer works, fridge warm: LG says that in most fridges cold air "is generated in the freezer and flows into the refrigerator", so restricted freezer airflow can stop the fridge cooling (B) — [LG India](https://www.lg.com/in/support/product-support/troubleshoot/help-library/cs-CT52006627-20155295251040/)
- A freezer door left open lets heavy frost form, which blocks airflow to the fridge (B) — [LG India](https://www.lg.com/in/support/product-support/troubleshoot/help-library/cs-CT52006627-20155295251040/)
- Demo mode: if a Samsung display shows OF OF, O FF or scrolling bars, the fridge will not cool until this mode is turned off (B) — [Samsung US](https://www.samsung.com/us/support/troubleshoot/TSG10003479/)

**Safe checks**
1. Confirm power, settings and doors. Check that demo mode is off (B) — [Samsung US](https://www.samsung.com/us/support/troubleshoot/TSG10003479/)
2. Leave 2 in (about 5 cm) clear at the back, top and sides, and keep food 2 in clear of the inside vents (B) — [Samsung US](https://www.samsung.com/us/support/troubleshoot/TSG10003479/)
3. Door seal test: close the door on a slip of paper. Slight resistance when pulled means it seals. If it slides out, clean the seal and test again (B) — [Samsung US](https://www.samsung.com/us/support/troubleshoot/TSG10003479/)
4. Heavy frost: GE suggests removing food and defrosting by unplugging. If frost has not gone after 24 to 48 hours, book service (B, GE garage-ready models) — [GE Appliances](https://products.geappliances.com/appliance/gea-support-search-content?contentId=000060756)
5. Coils: unplug first, then vacuum with a soft brush, only if the manual says the owner can reach them. Some models need no coil cleaning and others "can only be cleaned by a certified technician" (B) — [Whirlpool](https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/Product_Info/Cleaning_and_Care/How_and_When_to_Safely_Clean_the_Condenser_Coils)
6. Allow time: up to 28 hours to reach a new setting with the doors kept shut (B) — [Samsung US](https://www.samsung.com/us/support/troubleshoot/TSG10003479/). After installation or service LG says it may take 2–3 days (B) — [LG India](https://www.lg.com/in/support/product-support/troubleshoot/help-library/cs-CT52006627-20155295251040/)

**Hot rooms**
- Samsung says to keep the fridge in a climate-controlled area away from sun and heat (B) — [Samsung US](https://www.samsung.com/us/support/troubleshoot/TSG10003479/)
- GE warns that above 110 °F (43 °C) the compressor or sealed system could be damaged (B, garage-ready models) — [GE Appliances](https://products.geappliances.com/appliance/gea-support-search-content?contentId=000060756)

**Food safety**
- Throw away perishable food that has been above 40 °F (4 °C) for four hours or more (A) — [US FDA](https://www.fda.gov/consumers/consumer-updates/are-you-storing-food-safely)

**Call a technician when**
- An error code shows, the display still blinks 28 hours after a change, the seal is warped or damaged, or food keeps spoiling early (B) — [Samsung US](https://www.samsung.com/us/support/troubleshoot/TSG10003479/)
- GE advises leaving the fridge plugged in until the technician arrives so the fault can be seen (B) — [GE Appliances](https://products.geappliances.com/appliance/gea-support-search-content?contentId=000060756)

### Inferences
- If frost returns soon after a full defrost, the automatic defrost system or evaporator fan may be faulty. That is a technician job.
- Parts that may be involved: door gasket, evaporator fan, defrost heater or sensor, thermostat, compressor start device. Match by model number, voltage and frequency.
- Never chip ice with a sharp tool or open the sealed system. The sealed-system part follows from section 0.

### Gaps
- No opened manufacturer page explains the defrost heater, sensor or fan faults behind "freezer works, fridge does not". Only owner forum posts came up.
- LG's text says "blocked evaporator/fan" without detail.

## 4. Split air conditioner leaking water indoors

### Takeaway
A clogged condensate drain is the most likely cause according to LG. A dirty filter, a badly sloped drain hose and low refrigerant (which makes ice that later melts) are the other main causes.

### Cited Findings
**Causes**
- "If your AC is leaking inside the home, it's most likely due to a clogged condensate drain line." (B) — [LG Canada](https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-CT52006110-1433991512898/)
- A dirty filter reduces airflow, the coil freezes, and the melting ice overflows the drain pan (B) — [LG Canada](https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-CT52006110-1433991512898/)
- Low refrigerant can also freeze the coil. A hissing or bubbling sound can point to a leak (B) — [LG Canada](https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-CT52006110-1433991512898/)
- Samsung lists a blocked drain hose, a poor drain slope, incorrect installation, low refrigerant causing ice, and worn drain parts (B) — [Samsung Gulf](https://www.samsung.com/ae/support/home-appliances/how-to-fix-water-leakage-in-your-samsung-ac-indoor-unit/)
- A worn or rusted drain pan (LG mentions units 10 to 20 years old) or a failed condensate pump (B) — [LG Canada](https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-CT52006110-1433991512898/)

**Safe checks**
1. Turn off the unit and its breaker before looking, because water conducts electricity. Catch the water in a bucket (B) — [Samsung Gulf](https://www.samsung.com/ae/support/home-appliances/how-to-fix-water-leakage-in-your-samsung-ac-indoor-unit/)
2. Clean the air filter and dry it fully in the shade (B) — [LG Canada](https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-CT52006110-1433991512898/)
3. From outside, check that water comes out of the drain hose while cooling. Daikin says that if none is seen, water may be leaking from the indoor unit: stop and call the service shop (B) — [Daikin ATXS-K manual](https://www.daikin.eu/content/dam/document-library/operation-manuals/ac/split/atxs-k/ATXS35-50K_3PEN363618-2C_OperationManual_English.pdf)
4. Look for a visible kink, crack or upward bend in the drain hose (B, slope and damage checks) — [Samsung Gulf](https://www.samsung.com/ae/support/home-appliances/how-to-fix-water-leakage-in-your-samsung-ac-indoor-unit/)

**Do not**
- Daikin: "Do not attempt to repair, dismantle, reinstall or modify the air conditioner yourself as this may result in water leakage, electric shocks or fire hazards." (B) — [Daikin manual](https://www.daikin.eu/content/dam/document-library/operation-manuals/ac/split/atxs-k/ATXS35-50K_3PEN363618-2C_OperationManual_English.pdf)
- Do not touch the metal fins with bare hands when removing the filter (B) — [Daikin manual](https://www.daikin.eu/content/dam/document-library/operation-manuals/ac/split/atxs-k/ATXS35-50K_3PEN363618-2C_OperationManual_English.pdf)

**Call a technician when**
- The leak continues after the filter and hose checks (B) — [Samsung Gulf](https://www.samsung.com/ae/support/home-appliances/how-to-fix-water-leakage-in-your-samsung-ac-indoor-unit/)
- The drain line is blocked inside. LG says professionals have vacuum equipment to clear it (B) — [LG Canada](https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-CT52006110-1433991512898/)

### Inferences
- Ice on the indoor coil or pipe, or a leak together with weak cooling, means stop cooling and call a technician.
- Humid climates produce more condensate, so drain problems show sooner. This is reasoning, not a sourced figure.

### Gaps
- No manufacturer interval was found for flushing a split AC drain line.
- LG US's page for window or room units (tilt toward the outside) was not opened. **[search summary only]**

## 5. Split air conditioner not cooling enough, and gas top-up versus fixing a leak

### Takeaway
Clean the filter, clear both units and check the settings first. Refrigerant is not used up in normal running, so repeated top-ups mean a leak that needs finding. The US EPA tells homeowners to ask for leak repair instead of "topping off".

### Cited Findings
**Owner checks before calling (Daikin's own list)**
- Are the filters clean? Is anything blocking the air inlet or outlet of either unit? Is the temperature setting right? Are windows and doors closed? Are airflow rate and direction set properly? (B) — [Daikin ATXS-K manual](https://www.daikin.eu/content/dam/document-library/operation-manuals/ac/split/atxs-k/ATXS35-50K_3PEN363618-2C_OperationManual_English.pdf)
- Daikin India gives a similar list and adds furniture blocking the unit (B) — [Daikin India](https://www.daikinindia.com/product-services/product-services/troubleshooting)
- After a restart or mode change, wait about 3 minutes. The delay protects the unit (B) — [Daikin manual](https://www.daikin.eu/content/dam/document-library/operation-manuals/ac/split/atxs-k/ATXS35-50K_3PEN363618-2C_OperationManual_English.pdf)
- "A clogged filter restricts airflow through the unit, decreasing its efficiency and reducing its ability to effectively cool the air." (A, older infographic) — [US DOE Energy Saver 101](https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf)

**Top-up versus leak repair**
- "Because refrigerant circulates in a sealed system and is not normally consumed, routine recharging should not be necessary." (B) — [Carrier](https://www.carrier.com/us/en/residential/hvac-resources/air-conditioners/home-ac-recharge/)
- "Refrigerant should not be added simply because cooling performance has declined." A low charge may mean a leak, or a mistake at installation or an earlier service (B) — [Carrier](https://www.carrier.com/us/en/residential/hvac-resources/air-conditioners/home-ac-recharge/)
- "If your air conditioner leaks, ask your service technicians to locate and repair the leak instead of "topping it off."" (A) — [US EPA homeowner FAQ](https://www.epa.gov/ods-phaseout/homeowners-and-consumers-frequently-asked-questions)
- "Call a trained technician to repair the leak and recharge the system." (A) — [US DOE Energy Saver 101](https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf)
- Too much refrigerant is also a fault: "Too much or too little refrigerant will make your system less efficient" (A) — [ENERGY STAR](https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist)
- What a proper job includes: diagnosis, leak check, recovery and evacuation where needed, refrigerant weighed in to the manufacturer's figure, then a final test (B) — [Carrier](https://www.carrier.com/us/en/residential/hvac-resources/air-conditioners/home-ac-recharge/)
- Signs a check is due: warm air, running constantly without cooling, ice on the refrigerant lines (B) — [Carrier](https://www.carrier.com/us/en/residential/hvac-resources/air-conditioners/home-ac-recharge/)

**Safety**
- If a leak is suspected, Daikin says not to use the unit until a qualified person confirms the repair. Leaked gas touching a flame, heater or cooker can produce harmful gas (B, R410A model) — [Daikin manual](https://www.daikin.eu/content/dam/document-library/operation-manuals/ac/split/atxs-k/ATXS35-50K_3PEN363618-2C_OperationManual_English.pdf)
- A burning smell means stop, turn off the breaker and call service (B) — [Daikin manual](https://www.daikin.eu/content/dam/document-library/operation-manuals/ac/split/atxs-k/ATXS35-50K_3PEN363618-2C_OperationManual_English.pdf)
- Certification rules for the US, UK and EU are in section 0.

**What must match**
- The refrigerant type is normally on the unit's nameplate, usually on the outdoor unit for central systems (A) — [US EPA homeowner FAQ](https://www.epa.gov/ods-phaseout/homeowners-and-consumers-frequently-asked-questions)

### Inferences
- Useful questions for the customer to ask: Where was the leak? Was it repaired and tested? Was the refrigerant weighed in, and how much? Are you certified for this work? Is the type the same as on the nameplate?
- If the outdoor unit hums but its fan or compressor does not start, a capacitor is one possible cause. Switch off and call a technician.

### Gaps
- energy.gov's Energy Saver pages on common AC problems and AC maintenance returned 404 on 23 December 2026. Do not link to them. The often-quoted line that adding refrigerant does not solve a leak was not verified.
- No reliable typical µF range was found for split AC compressors.

## 6. Water pump hums but does not start, or runs with no water

### Takeaway
A humming pump usually has a jammed impeller, low voltage, or a capacitor or motor fault, and should be switched off straight away. A pump that runs without delivering water has most often lost its prime or is sucking air. It must not be left running dry.

### Cited Findings
**Hums or will not start**
- A pump manual lists "The impeller is stuck or jammed with debris", a locked motor, a failed motor or no power for a motor that does not run or is humming (B, small transfer pump) — [Home Depot-hosted pump manual](https://images.thdstatic.com/catalog/pdfImages/eb/eb5b45bf-8bf3-48d6-9ce0-013952b78216.pdf)
- For a submersible that trips on starting, a manual lists the wrong fuse or wire size, a defective start capacitor, voltage too low or high, wrong connections, or a stuck pump. Voltage should be within ±10% of the nameplate (B) — [EFSUB submersible pump chart](https://images.homedepot-static.com/catalog/pdfImages/52/52c007f1-7e8c-448d-b6f5-4e6a9d3dfd94.pdf)
- The same manual says: "Do not attempt to disassemble the pump or motor." (B) — [EFSUB chart](https://images.homedepot-static.com/catalog/pdfImages/52/52c007f1-7e8c-448d-b6f5-4e6a9d3dfd94.pdf)

**Runs with no water**
- First check is prime: "Check prime before looking for other causes." (B) — [Sta-Rite DS3 manual](https://www.pentair.com/content/dam/extranet/web/nam/sta-rite/manuals/s536-ds3-series-iom.pdf)
- Causes listed: air leaks on the suction side, water level below the suction pipe, a leaking or stuck foot valve or check valve, a plugged impeller, a blocked strainer, frozen pipes (B) — [Sta-Rite DS3 manual](https://www.pentair.com/content/dam/extranet/web/nam/sta-rite/manuals/s536-ds3-series-iom.pdf)
- "NEVER run pump dry. Running pump without adequate water will damage seals and can melt impeller and diffuser." (B) — [Sta-Rite DS3 manual](https://www.pentair.com/content/dam/extranet/web/nam/sta-rite/manuals/s536-ds3-series-iom.pdf)
- Pentair gives the same warning: a dry run damages the mechanical seal, and the pump then leaks (B) — [Pentair SuperFlo manual](https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/pumps/superflo/user-manuals/superflo-pump-manual-english-pre-2021.pdf)
- Burn hazard: a pump that has run without water may hold vapour pressure and "scalding hot water". Let it cool before opening anything (B) — [Pentair SuperFlo manual](https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/pumps/superflo/user-manuals/superflo-pump-manual-english-pre-2021.pdf)

**Safe checks**
- Switch off at the breaker. Check that the tank or well has water, valves are open, and the visible suction pipe, strainer and joints are sound. Refill (prime) with clean water only as the manual describes, after the pump has cooled (B, from the causes above) — [Sta-Rite DS3 manual](https://www.pentair.com/content/dam/extranet/web/nam/sta-rite/manuals/s536-ds3-series-iom.pdf)

**Ratings**
- Example only, Pedrollo PKm 60 (small 230 V, 50 Hz domestic pump): 10 µF, 450 V capacitor. The 110 V version uses 25 µF, 250 V. This shows why a part from another voltage region must not be used (B, datasheet hosted by a distributor) — [Pedrollo PK 60 data sheet](https://www.anglianpumping.com/app/uploads/2023/03/pedrollo-pk60-data-sheet.pdf)
- The PKm motor has a thermal overload protector built into the winding, so it can stop by itself when hot (B) — [Pedrollo PK 60 data sheet](https://www.anglianpumping.com/app/uploads/2023/03/pedrollo-pk60-data-sheet.pdf)

**Call a technician when**
- The pump still hums after one try, trips the breaker, smells burnt, is submersible, or was flooded. For wells: "if you smell burned wiring, call a professional immediately" (A/C, trade association) — [Wellowner.org (NGWA)](https://wellowner.org/resources/water-well-maintenance/)
- After a flood, stay away from the well pump to avoid electric shock (A) — [US EPA private wells](https://www.epa.gov/privatewells/protect-your-homes-water)

### Inferences
- Do not publish the "turn the shaft with a screwdriver" trick or any capacitor discharge step. Two Sta-Rite manuals print a discharge method. Our policy excludes it.
- The "not after one try" and "trips the breaker" stop signs are our safety rules, not quotes.

### Gaps
- Grundfos's CR manual lists a defective capacitor and a bound pump, but ManualsLib refused access. **[search summary only]**
- No Pedrollo, DAB or Grundfos owner manual was opened for the humming symptom.

## 7. Ceiling fan running slowly

### Takeaway
Fan makers most often blame a weak capacitor. Dust, loose or bent blades, worn bearings, low voltage and a faulty regulator are the others. Owners can clean, check the speed setting and look for wobble. The capacitor, regulator and wiring are jobs for an electrician.

### Cited Findings
**Causes**
- Orient lists capacitor ageing, motor or bearing wear, an unsteady power supply, and dust inside the motor housing. It says replacing the capacitor "is often the quickest solution" (C, maker's blog) — [Orient Electric](https://orientelectric.com/blogs/fans/is-your-ceiling-fan-slowing-down-here-s-why-it-wobbles-or-loses-speed-over-time)
- Crompton adds damaged blades, loose screws, dry bearings, and a faulty or incompatible regulator (C, maker's blog) — [Crompton](https://www.crompton.co.in/blogs/fans-guide/ceiling-fan-speed-problems)
- Atomberg gives much the same list (C, maker's blog) — [Atomberg](https://atomberg.com/blogs/blog/why-your-fan-is-running-slow)
- Crompton and Atomberg both say about 90% of fan speed problems come from the capacitor. Neither gives data, so **do not publish the figure**. "Fan makers name the capacitor as the most common cause" is safe — [Crompton](https://www.crompton.co.in/blogs/fans-guide/ceiling-fan-speed-problems); [Atomberg](https://atomberg.com/blogs/blog/why-your-fan-is-running-slow)

**Capacitor values (C, one technical site; always read the old part or nameplate)**
- 230 V fans of 50–80 W: about 2.25 µF to 2.5 µF — [Electrical Technology](https://www.electricaltechnology.org/2026/06/install-larger-capacitor-fan.html)
- 120 V fans (US and Canada): typically 4 µF to 6 µF — [Electrical Technology](https://www.electricaltechnology.org/2026/06/install-larger-capacitor-fan.html)
- Do not fit a larger value to gain speed. It raises motor current and heat and can burn out the motor — [Electrical Technology](https://www.electricaltechnology.org/2026/06/install-larger-capacitor-fan.html)
- **Conflict:** the same article accepts 10–20% above the original value, while Temco says not to deviate at all. Publish the stricter rule: same µF — [Electrical Technology](https://www.electricaltechnology.org/2026/06/install-larger-capacitor-fan.html); [Temco](https://temcoindustrial.com/product-guides/capacitors/run-capacitors)

**Safe checks**
1. Confirm the highest speed is selected. If other lights are dim, suspect low voltage (inference).
2. Switch off, let the blades stop, then clean blades and the outside of the housing with a soft cloth or brush. Hunter advises soft brushes or cloths (B) — [Hunter manual](https://image.hunterfan.com/4072-01.pdf)
3. Do not bend the blade brackets while cleaning (B) — [Hunter manual](https://image.hunterfan.com/4072-01.pdf)
4. Look for wobble, bent blades or loose blade screws (C) — [Orient Electric](https://orientelectric.com/blogs/fans/is-your-ceiling-fan-slowing-down-here-s-why-it-wobbles-or-loses-speed-over-time)

### Inferences
- Call an electrician if the fan is still slow after cleaning, hums, smells hot, wobbles strongly, or the regulator is hot or buzzing.
- BLDC fans use electronic controllers, so the usual capacitor advice may not apply. Send these to the maker's service.

### Gaps
- Crompton's blog gives owner steps for replacing the capacitor and oiling bearings. This conflicts with our policy, so do not use them.
- No standards-body or government source on slow ceiling fans was found.

## 8. Protecting appliances from power surges and voltage dips (replacement guide)

### Takeaway
These are three different problems. A surge protector handles very short spikes. A voltage stabiliser (AVR) handles voltage that stays too high or too low. A delay timer stops a compressor restarting too soon. None replaces the others, and none is certain to survive a direct lightning strike.

### Cited Findings
**What the disturbances are**
- Sag: voltage briefly falls below normal. NIST says sags "are unlikely to damage most appliances" but can crash computers or reset clocks (A, 2001 booklet) — [NIST SP 960-6](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication960-6.pdf)
- Swell: a short rise in line voltage. It can damage sensitive appliances if very large or very long (A) — [NIST SP 960-6](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication960-6.pdf)
- Surges come from lightning and from switching on the power system (A) — [NIST SP 960-6](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication960-6.pdf)
- Appliances with electronic controls can be more easily damaged than those with mechanical controls (A) — [NIST SP 960-6](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication960-6.pdf)

**Surge protector: does and does not**
- It does not absorb the surge. It works by diverting it "to ground, where it can do no harm" (A) — [NIST SP 960-6](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication960-6.pdf). Good earthing is therefore important, as a Finnish network operator also says (B) — [Caruna](https://caruna.fi/en/power-cuts/overvoltage-protection)
- It is not protection against long high voltage. NIST says most of the rare catastrophic failures of surge protectors "are caused by excessively high line voltage that can occur when there is a fault on the power system" (A) — [NIST SP 960-6](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication960-6.pdf)
- It can wear out. After failure some models cut the power, while others keep supplying power with no protection. Check which type you are buying and what its indicator light means (A) — [NIST SP 960-6](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication960-6.pdf)
- Joule rating: higher means it can handle more energy. NIST quotes typical values of about 100 to 1,000 joules or more (A, 2001 figures) — [NIST SP 960-6](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication960-6.pdf)
- A whole-house device at the panel helps but is not enough alone for equipment that is also on a phone, aerial or data line. Installation generally needs an electrician (A) — [NIST SP 960-6](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication960-6.pdf). Caruna also describes switchboard arresters supplemented by plug-in protectors (B) — [Caruna](https://caruna.fi/en/power-cuts/overvoltage-protection)
- A direct lightning strike, or one very close by, may still cause damage (A) — [NIST SP 960-6](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication960-6.pdf)

**Voltage stabiliser (AVR)**
- It uses an auto-transformer and relays to step the voltage up or down into a safe range (B, sells stabilisers) — [V-Guard FAQ](https://vguard.in/home/faq)
- High and low cut-off disconnect the appliance when the input is outside the working range. Example working range: 135–280 VAC (B, 230 V-class product) — [V-Guard VGS 100](https://www.vguard.in/product-details/vgs-100-refrigerator-stabilizer)
- Sizing: add up voltage × current for the connected devices, add a 20–25% margin, and allow for starting current (B) — [V-Guard FAQ](https://vguard.in/home/faq)
- V-Guard says every fridge needs a stabiliser. It has a commercial interest, so do not repeat this as fact — [V-Guard FAQ](https://vguard.in/home/faq)

**Fridge or AC delay timer**
- It holds power off after a cut so the compressor can settle before restarting. Usual delay is 2 to 4 minutes (B) — [V-Guard FAQ](https://vguard.in/home/faq). One fridge model specifies 3 minutes ± 20 seconds (B) — [V-Guard VGS 100](https://www.vguard.in/product-details/vgs-100-refrigerator-stabilizer)
- Many ACs already do this. Daikin's manual describes a wait of about 3 minutes after a restart, and an automatic stop on a sudden large voltage change with restart in about 3 minutes (B) — [Daikin manual](https://www.daikin.eu/content/dam/document-library/operation-manuals/ac/split/atxs-k/ATXS35-50K_3PEN363618-2C_OperationManual_English.pdf)

**UPS**
- A UPS carries electronics through a sag or short outage (A) — [NIST SP 960-6](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication960-6.pdf)

**During and after a power cut**
- Unplug electrical appliances during the cut and turn them back on one at a time when power returns (A) — [California Public Utilities Commission](https://www.cpuc.ca.gov/consumer-support/preparing-for-a-power-outage)
- Leave one light on to show when power is back, wait a few minutes, then switch on other items one at a time (A/C, university extension) — [Illinois Extension](https://extension.illinois.edu/energy/power-outage-safety)
- Before a storm, unplug early. NIST warns against pulling the plug of a device still joined to a phone or cable line, because it loses its grounding (A) — [NIST SP 960-6](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication960-6.pdf)
- An Australian network operator advises unplugging during storms, surge protectors, advice from a licensed electrician, and checking insurance (B) — [Ausgrid](https://www.ausgrid.com.au/safety/safety-at-home/power-surges)

**Insurance and utility claims (general terms only)**
- Cover "depends on the cause of the surge, policy details, and exclusions." (C, US insurer) — [American Family Insurance](https://www.amfam.com/resources/articles/at-home/power-surge-damage)
- UK contents policies often pay for surge damage only if accidental damage cover was added (C, comparison site) — [Selectra UK](https://selectra.co.uk/energy/news/lightning-power-surge-home-insurance-appliances)
- Some utilities accept claims. Ausgrid says to check with your insurer first and that "not all claims submitted to Ausgrid are eligible for compensation." (B) — [Ausgrid](https://www.ausgrid.com.au/safety/safety-at-home/power-surges)
- Evidence one distributor asks for: a report from a qualified technician stating what caused the damage, plus invoices or a written repair quote. It allows up to 20 business days and does not pay consequential losses (B, Victoria, Australia) — [Jemena](https://www.jemena.com.au/help-support/Appliance-Damage)

### Inferences
- NIST and stabiliser makers do not truly conflict. NIST means brief sags. Makers and pump manuals mean voltage that stays low, which matters more for motors (the ±10% guidance in section 0).
- After a surge: switch off and unplug anything that smells burnt, is hot, buzzes or trips the breaker. Do not keep resetting the breaker. Note date and time, photograph the item, keep it and the receipts, then contact the insurer and the utility before paying for repairs.
- If lights are unusually bright or dim in several rooms, switch off at the main switch and call the utility or an electrician. This can be a supply neutral fault.

### Gaps
- The Bonneville Power page on very bright or dim lights could not be reached. **[search summary only]**
- Pages from ESFI, UK Power Networks, Progressive, Electrical Safety First and Southern California Edison refused access, timed out or could not be reached.
- Advice conflicts on fridges during a cut. CPUC says unplug all appliances. A Southern California Edison page reportedly says not to unplug large appliances such as fridges **[search summary only]**. A delay timer avoids the choice.
- No current source newer than NIST's 2001 booklet was opened for joule ratings.

## 9. Maintenance intervals for the schedule guides

### Takeaway
Most intervals below come from an opened manufacturer or official page. Sources disagree on filters and fridge coils, so publish a range and tell users that their own manual decides.

### Cited Findings

| Appliance | Task | Interval | Source |
|---|---|---|---|
| Split AC | Clean air filter | Every 2 weeks | [Daikin manual](https://www.daikin.eu/content/dam/document-library/operation-manuals/ac/split/atxs-k/ATXS35-50K_3PEN363618-2C_OperationManual_English.pdf); [LG Canada](https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-CT52006110-1433991512898/) (the same LG page also says 30 days and "every month or two") |
| Split AC | Deodorising filter, if fitted | Clean every 6 months, replace every 3 years | [Daikin manual](https://www.daikin.eu/content/dam/document-library/operation-manuals/ac/split/atxs-k/ATXS35-50K_3PEN363618-2C_OperationManual_English.pdf) |
| Split AC | Specialist service | "Periodical", no number given; LG says ideally at the start of every summer | [Daikin manual](https://www.daikin.eu/content/dam/document-library/operation-manuals/ac/split/atxs-k/ATXS35-50K_3PEN363618-2C_OperationManual_English.pdf); [LG Canada](https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-CT52006110-1433991512898/) |
| Central AC | Inspect, clean or change filter | Once a month | [ENERGY STAR](https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist) |
| Central AC | Professional check: coils, condensate drain, refrigerant level, electrical connections | Yearly, before the season (spring for cooling) | [ENERGY STAR](https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist); [US DOE guide](https://www.energy.gov/sites/default/files/2021-08/ES-HomeHeatingandCooling_081221.pdf) |
| Washing machine (front load) | Clean drain pump filter | LG US: at least monthly. Samsung US: about monthly or every 40 washes, whichever is more frequent. LG UK: at least every 3 months | [LG US](https://www.lg.com/us/support/help-library/lg-front-load-washer-maintenance-CT00000305-1400786418920); [Samsung US](https://www.samsung.com/us/support/troubleshoot/TSG10003485/); [LG UK](https://www.lg.com/uk/lg-experience/helpful-hints/how-to-clean-your-washing-machine-filter/) |
| Washing machine | Tub clean cycle | Monthly; weekly for 3 weeks if there is a musty smell | [LG WM4080 manual](https://media.us.lg.com/m/12df7154cf356724/original/WM4080_2023_Owners-Manual_Washer_Eng.pdf) |
| Washing machine | Clean detergent drawer | Once or twice a month | [LG WM4080 manual](https://media.us.lg.com/m/12df7154cf356724/original/WM4080_2023_Owners-Manual_Washer_Eng.pdf) |
| Washing machine | Clean door and gasket | Wipe dry each wash day, clean monthly | [LG US](https://www.lg.com/us/support/help-library/lg-front-load-washer-maintenance-CT00000305-1400786418920) |
| Washing machine | Inlet hoses | Check periodically, "replace the hoses every five years" | [LG WM4080 manual](https://media.us.lg.com/m/12df7154cf356724/original/WM4080_2023_Owners-Manual_Washer_Eng.pdf) |
| Fridge | Clean door seals | Monthly | [Samsung US](https://www.samsung.com/us/support/troubleshoot/TSG10003479/); [Whirlpool](https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/Product_Info/Cleaning_and_Care/Preventative_Maintenance_for_Refrigerators) |
| Fridge | Condenser coils | Whirlpool: not usually needed in a normal home; every 3 to 6 months with pets, heavy kitchen traffic or dust. Another Whirlpool page says every 6 months for greasy, dusty or pet homes. Samsung Australia: check in a yearly deep clean | [Whirlpool](https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/Product_Info/Cleaning_and_Care/How_and_When_to_Safely_Clean_the_Condenser_Coils); [Whirlpool top freezer](https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/Top_Freezer_Refrigerator/Cleaning/Exterior/Cleaning_the_Condenser_-_Top_Freezer_Refrigerator); [Samsung Australia](https://www.samsung.com/au/support/home-appliances/samsung-fridge-not-cooling/) |
| Fridge | Check temperature with a thermometer | At least weekly | [US FDA](https://www.fda.gov/consumers/consumer-updates/are-you-storing-food-safely) |
| Water heater (tank) | Service, including flush | Yearly; twice a year (every 6 months) with hard water | [A. O. Smith](https://www.hotwater.com/info-center/water-heater-maintenance-checklist.html); [Rheem](https://www.rheem.com/water-heating/articles/how-often-to-flush-your-water-heater-and-how-to-do-it/) |
| Water heater (tank) | Anode rod | Inspect yearly, professional check every 5 years | [A. O. Smith](https://www.hotwater.com/info-center/water-heater-maintenance-checklist.html) |
| Water heater (tank) | Temperature and pressure relief valve | Inspect yearly, professional check every 5 years | [A. O. Smith](https://www.hotwater.com/info-center/water-heater-maintenance.html) |
| Water heater (tankless) | Descale instead of flushing | "Periodic", no number given | [Rheem](https://www.rheem.com/water-heating/articles/how-often-to-flush-your-water-heater-and-how-to-do-it/) |
| Ceiling fan | Dust blades | Orient says "monthly" in one place and "every few months" in another | [Orient Electric](https://orientelectric.com/blogs/fans/is-your-ceiling-fan-slowing-down-here-s-why-it-wobbles-or-loses-speed-over-time) |
| Ceiling fan | Inspect blade screws and mounting bracket | Yearly | [Orient Electric](https://orientelectric.com/blogs/fans/is-your-ceiling-fan-slowing-down-here-s-why-it-wobbles-or-loses-speed-over-time) |
| Well and pump system | Professional inspection | Yearly | [Wellowner.org (NGWA)](https://wellowner.org/resources/water-well-maintenance/) |
| Private well | Check for mechanical problems | Every spring | [US CDC](https://www.cdc.gov/drinking-water/safety/guidelines-for-testing-well-water.html) |
| Private well | Water test (coliform bacteria, nitrates, dissolved solids, pH) | At least yearly | [US CDC](https://www.cdc.gov/drinking-water/safety/guidelines-for-testing-well-water.html); [US EPA](https://www.epa.gov/privatewells/protect-your-homes-water) |

**Water heater safety points**
- Before switching an electric heater back on, the tank must be full, or the element will burn out (B) — [A. O. Smith](https://www.hotwater.com/info-center/water-heater-maintenance.html)
- If the relief valve fails, the tank can over-pressurise and explode (B) — [A. O. Smith](https://www.hotwater.com/info-center/water-heater-maintenance.html)
- **Temperature advice conflicts.** A. O. Smith's steps set a gas heater to 120 °F (49 °C) (B) — [A. O. Smith](https://www.hotwater.com/info-center/water-heater-maintenance.html). To control Legionella, CDC says store above 140 °F (60 °C) with mixing valves against scalding (A, building water systems) — [US CDC](https://www.cdc.gov/control-legionella/php/toolkit/potable-water-systems-module.html). UK HSE says store at 60 °C or more (A, for those managing premises) — [UK HSE](https://www.hse.gov.uk/legionnaires/hot-and-cold.htm). HSE also notes a scald risk above 44 °C at taps — [UK HSE](https://www.hse.gov.uk/legionnaires/hot-and-cold.htm)

### Inferences
- Sensible defaults for the scheduler: split AC filter every 2 weeks in the cooling season; AC service yearly; washer filter and tub clean monthly; washer hoses every 5 years; fridge seals monthly and coils every 6 months if the manual allows; water heater service yearly; fan dusting monthly and screws yearly; pump inspection yearly.
- Water heater flushing, anode and valve work involves scalding water plus gas or mains electricity. Under our policy, list these as "book a professional", although A. O. Smith and Rheem describe owner steps.
- Do not publish one hot water temperature. Explain the scald and Legionella trade-off and point to local rules.

### Gaps
- **Surface or booster pumps with no well:** no manufacturer interval was found. The yearly figure is for well systems. Pentair says its pump "requires little or no service other than reasonable care" — [Pentair SuperFlo manual](https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/pumps/superflo/user-manuals/superflo-pump-manual-english-pre-2021.pdf)
- **Split AC professional service:** no manufacturer gives a firm number in the pages opened. "Yearly" rests on ENERGY STAR and DOE (central systems) and LG's advice.
- **Ceiling fan:** intervals come from one maker's blog. Hunter's manual gives cleaning advice but no interval.
- UK rules on yearly servicing of unvented cylinders were not checked.

## 10. Source access problems

### Takeaway
Some expected sources refused access or have moved. None of them is relied on above.

### Cited Findings
- 404 on 23 December 2026: energy.gov Energy Saver pages on common AC problems, AC maintenance, storage water heaters, water heating temperature, and refrigerators; Bosch UK drain page; CPSC tap water scalds page. Working DOE alternatives: [2021 heating and cooling guide](https://www.energy.gov/sites/default/files/2021-08/ES-HomeHeatingandCooling_081221.pdf) and [Energy Saver 101](https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf)
- Refused or unreachable: EUR-Lex, ManualsLib (Grundfos, Hunter), ESFI, UK Power Networks, Progressive, Regal Rexnord, Nidec, Daikin Australia, Electrical Safety First, Southern California Edison, Bonneville Power, foodsafety.gov

### Inferences
- Several pages are regional (Samsung Gulf, LG India, LG Canada, Samsung Australia). The advice is general, but error codes and models vary by market.

### Gaps
- Haier, Panasonic and Bosch were suggested or expected but no page from them was opened.
