/* Worksheets and answer keys for Year 3, for the teacher's page only. Written the same way as sheets.js. */

/* ---- drawings ---- */
/* A simple plan. Each part is [kind, ...]: r = box (x, y, w, h, words, fill), t = words (x, y, words, size, turn), s = a lettered spot (x, y, letter), l = line (x1, y1, x2, y2, dashes) */
function MAP(w,h,parts,label){
  const o=parts.map(([k,...a])=>{
    if(k==="r"){const[x,y,W,H,t,f]=a;return`<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="${f||"#fff"}" stroke="#111" stroke-width="2.500"/>`+(t?`<text x="${x+W/2}" y="${y+H/2}" font-size="16" text-anchor="middle" dominant-baseline="middle">${t}</text>`:"")}
    if(k==="t"){const[x,y,t,z,r]=a;return`<text x="${x}" y="${y}" font-size="${z||14}" text-anchor="middle" dominant-baseline="middle"${r?` transform="rotate(${r} ${x} ${y})"`:""}>${t}</text>`}
    if(k==="s"){const[x,y,t]=a;return`<circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="#111" stroke-width="2.500"/><text x="${x}" y="${y+1}" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="middle">${t}</text>`}
    const[x1,y1,x2,y2,d]=a;return`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111" stroke-width="${d?1.6:2.5}"${d?` stroke-dasharray="${d}"`:""}/>`});
  return`<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto" role="img" aria-label="${label}" font-family="Arial,sans-serif">${o.join("")}</svg>`}

/* Forward and reverse control: one stop button and one overload shared by both sides */
function REVERSE(){
  const o=[],p=d=>o.push(`<path d="${d}"/>`),tx=(t,x,y,z=15)=>o.push(`<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" fill="#111" stroke="none">${t}</text>`),dot=(x,y)=>o.push(`<circle cx="${x}" cy="${y}" r="4.500" fill="#fff"/>`),node=(x,y)=>o.push(`<circle cx="${x}" cy="${y}" r="4" fill="#111"/>`);
  const con=(x,y,t,nc)=>{p(`M${x-30} ${y}H${x-9}M${x+9} ${y}H${x+30}M${x-9} ${y-15}V${y+15}M${x+9} ${y-15}V${y+15}`);if(nc)p(`M${x-16} ${y+17}L${x+16} ${y-17}`);tx(t,x,y-24)};
  p("M30 20V290M670 20V290");
  p("M30 90H64M112 90H150");dot(68,90);dot(108,90);p("M60 97H116M88 97V68");tx("STOP",88,60);
  p("M150 90V230");node(150,90);
  [[90,"FWD","F","R"],[230,"REV","R","F"]].forEach(([y,b,a,c])=>{
    p(`M150 ${y}H206M254 ${y}H340`);dot(210,y);dot(250,y);p(`M202 ${y-14}H258M230 ${y-14}V${y-28}`);tx(b,230,y-36);
    p(`M180 ${y}V${y+56}H200M260 ${y+56}H280V${y}`);node(180,y);node(280,y);con(230,y+56,a);
    con(370,y,c,1);p(`M400 ${y}H446M494 ${y}H540`);o.push(`<circle cx="470" cy="${y}" r="24" fill="#fff"/>`);tx(a,470,y+6,17)});
  p("M540 90V230");node(540,90);p("M540 90H574");con(604,90,"OL",1);p("M634 90H670");
  return`<svg viewBox="0 0 700 300" style="width:100%;height:auto" role="img" aria-label="Forward and reverse control. A stop button feeds two rungs. Each has a button with a seal-in contact, a closed contact from the other side, and its coil" font-family="Arial,sans-serif"><g fill="none" stroke="#111" stroke-width="2.600">${o.join("")}</g></svg>`}

const GRID=n=>Array.from({length:n},()=>[]);

Object.assign(SHEETS,{
/* ---- 1. Lead on safety ---- */
"y3-talk":{t:"Toolbox talk form",use:"One for each pair",p:[
  {f:["Leaders","Date","Where"]},{l:1,s:"The one hazard:"},{l:2,s:"What really happened:"},{l:1,s:"What we'll show:"},{l:2,s:"Two questions we'll ask:"},{l:1,s:"The one thing everyone does today:"},
  {t:["Who was here","Signed","What they'll remember"],r:GRID(5)},{br:1},"Pick a card.",
  {cards:[["Bad cords","The ground pin is missing on one in this shop."],["Ladders","Someone stood on the top step yesterday."],["Lockout","Two crews are on the same panel today."],["Cuts","Three cut hands last month. All with a utility knife."],["Dust","You're drilling 40 holes in concrete."],["Heat","It's 95 degrees on the roof."]]}]},
"y3-live":{t:"Dead, live, or come back later?",use:"One set for each crew",p:[
  {cards:[["Job 1","Swap a breaker in a store's panel. The manager says they can't close.","Come back later. After closing, turn it off, lock it and test it. Hurry isn't a reason."],["Job 2","Read the voltage at a motor's disconnect.","Live. You can't test for voltage any other way. A qualified person in the right gear. No permit needed."],["Job 3","Tighten a lug feeding life support in a hospital.","First plan a shutdown with backup power. Live only if that puts a patient in more danger, with a full permit."],["Job 4","Change a 277 volt light over a lobby at noon.","Dead. Turn off the circuit. Nobody is hurt by a dark light."]]},
  {h:"Live work permit"},{f:["Job","Date and time"]},{l:2,s:"Why it can't be turned off:"},
  {t:["What we checked","Answer"],r:[["Voltage",""],["Limited line, restricted line",""],["Arc flash energy or gear from the label",""],["Gloves, face shield, clothing, tools",""],["How we'll keep people out",""]]},{f:["Qualified person","Boss","Owner"]},
  {q:[["Which reason goes on a permit: \"we'd lose a day\" or \"turning it off would stop the smoke fans\"?","The smoke fans. Losing a day is money, not danger."]],n:1}]},
"y3-trench":{t:"Trench checklist",use:"One for each crew",p:[
  {t:["How deep","What you need"],r:[["4 feet or more","=A ladder within 25 feet of everyone"],["5 feet or more","=Sloped sides, shoring or a trench box"],["Any depth","=Dirt pile at least 2 feet back, 811 marks, a competent person checking"]]},
  {t:["Photo","What's wrong","How to fix it"],r:["1","2","3","4","5"].map(n=>[n,"",""])},
  {q:[["You want to dig on a Thursday. No holidays. What's the last day to call 811?","The Friday before. Monday, Tuesday and Wednesday are the three full business days."],["A person passes out in a vault. What does the one outside do?","Calls for help and stays out."],["Which one stops silica dust: a paper mask, a broom, or water on the blade?","Water, or a vacuum made for the tool."]],n:1}]},
"y3-gloves":{t:"Glove and meter check",use:"One for each pair",p:[
  {t:["Glove","Class","Test date","Look, stretch, air test","Good or tag it?"],r:["1","2","3","4","5"].map(n=>[n,"","","",""])},
  {t:["Meter","CAT and volts","Leads match?","OK for a panel?"],r:["A","B","C","D","E"].map(n=>[n,"","",""])},
  {q:[["You're working on 480 volts. Which class is the least you'd wear?","Class 00 is good to 500 volts. Class 0 gives you more room, to 1,000."],["Gloves were last tested 8 months ago and have been in use. Can you wear them?","No. Every 6 months."],["Where do you need CAT IV?","At the service and outside, ahead of the main."],["Write the three steps for live, dead, live.","Test something live. Test your spot. Test the live one again."]],n:1}]},

/* ---- 2. Power distribution ---- */
"y3-pf":{t:"Power factor",use:"One for each student",desk:true,p:[
  "10 kW of work on 480 volts, three-phase. 480 × 1.732 is 831.",
  {t:["Power factor","VA = watts ÷ power factor","Amps = VA ÷ 831"],r:[["1.0","=10,000","=12"],["0.9","=11,111","=13.4"],["0.8","=12,500","=15"],["0.7","=14,286","=17.2"]]},
  {t:["Our motor","Watts","Volts","Amps","VA","Power factor"],r:[["Not loaded"],["Loaded"],["With the capacitor"]]},
  {q:[["Which one costs the most to wire, and why?","0.7. The same work takes the most amps, so it needs bigger wire."],["What does the capacitor do?","Hands the motor its borrowed power up close, so it doesn't travel the whole line."]],n:1}]},
"y3-wye":{t:"Wye and delta",use:"One for each student",desk:true,p:[
  {t:["Hook-up","Volts on one coil","Line to line","Line to neutral"],r:[["Wye","120","=208","=120"],["Wye","277","=480","=277"],["Delta","240","=240","=No neutral, unless one coil is tapped"],["Delta","480","=480","=No neutral"]]},
  {t:["On the trainer","L1 to L2","L2 to L3","L1 to L3","L1 to N","L2 to N","L3 to N"],r:[["Wye"],["Delta","","","","None","None","None"]]},
  {q:[["Each coil in a delta carries 10 amps. What's on the line?","10 × 1.732 = 17.3 amps."],["Before you close the last corner of a 240 volt delta, you read 480 across the gap. What's wrong?","One coil is backward. Good is close to zero."],["What voltage is the high leg to neutral, and what color marks it?","208 volts, orange."]],n:1},"Draw the 120/240 high leg delta. Mark every voltage.",{box:200}]},
"y3-aic":{t:"Fault current at five transformers",use:"One for each student",desk:true,p:[
  "Full load amps = VA ÷ (volts × 1.732). Fault current = full load amps ÷ impedance. Pick from 10, 22, 42 or 65 thousand.",
  {t:["Transformer","Full load amps","Fault current, about","Breaker rating"],r:[["45 kVA, 208 V, 4%","=125","=3,100","=10,000"],["112.5 kVA, 208 V, 3%","=312","=10,400","=22,000"],["300 kVA, 208 V, 4%","=833","=20,800","=22,000"],["750 kVA, 480 V, 3.5%","=902","=25,800","=42,000"],["1,000 kVA, 208 V, 5%","=2,776","=55,500","=65,000"]]},
  {t:["Breakers in the bin","AIC on the label"],r:GRID(4)},
  {q:[["What happens to the fault current 200 feet down the line, and why?","It drops. The wire holds some of it back."],["A 10,000 AIC breaker sits where 20,000 amps could flow. What's the danger?","It can burst when it tries to open."]],n:1}]},
"y3-sds":{t:"Ground a transformer",use:"One for each pair",p:[
  "All four are 480 to 208/120, three-phase. All the wire is copper.",
  {t:["Copper out","All three grounding wires"],r:[["2 or smaller","8"],["1 or 1/0","6"],["2/0 or 3/0","4"],["Bigger than 3/0, up to 350","2"],["Bigger than 350, up to 600","1/0"]]},
  {t:["Transformer","Amps in","Amps out","Copper out","Grounding wires"],r:[["30 kVA","=36","=83","2 gauge","=8"],["45 kVA","=54","=125","1/0","=6"],["75 kVA","=90","=208","4/0","=2"],["112.5 kVA","=135","=312","500","=1/0"]]},
  {c:["Bonding jumper from neutral to case, in one place","Bonding wire run with the output wires","Electrode wire from that same point to building steel or the ground system","Every lug torqued and marked","Air space matches the label"]},
  {q:[["A hot wire touches the panel's box. Draw or write the path back to the coil.","Box, bonding wire, transformer case, bonding jumper, neutral point, coil."],["Someone adds a second jumper at the panel. What goes wrong?","Neutral current runs on the metal and the ground wire."]],n:2}]},
"y3-fuse":{t:"Fuse test and match",use:"One for each pair",p:[
  {t:["Fuse","Amps","Volts","Class","Ohms","Good or blown?"],r:["1","2","3","4","5","6"].map(n=>[n,"","","","",""])},
  {t:["Load","Pick a fuse"],r:[["10 HP motor at 460 volts, 14 amps from the table","=25 amp time-delay, 600 volts"],["A heater that pulls 24 amps for hours at 240 volts","=30 amps, 250 volts or more"],["A 100 amp panel feed at 480 volts","=100 amps, 600 volts, the class the holder takes"]]},
  {t:["Read the curve your teacher gives you","Seconds to open"],r:[["At 2 times its rating"],["At 10 times its rating"]]},
  {q:[["One of three fuses is blown. What do you do before you put in a new one?","Test all three and find out why it blew."],["The main trips and the branch breaker didn't. What should have happened?","The closest breaker should open first, so the rest stays on."]],n:1}]},

/* ---- 3. Motor control ---- */
"y3-msize":{t:"Size five motors",use:"One for each student",desk:true,p:[
  "All are 460 volts, three-phase, service factor 1.15. Use copper at 60 degrees: 14 carries 15 amps, 12 carries 20, 10 carries 30, 8 carries 40, 6 carries 55.",
  {t:["Motor, table amps, plate amps","Wire: table × 1.25","Biggest breaker: table × 2.5","Time-delay fuse: table × 1.75","Overload: plate × 1.25"],r:[["5 HP, 7.6, 6.6","=9.5 A, 14 gauge","=19, so 20","=13.3, so 15","=8.25 A"],["10 HP, 14, 13.2","=17.5 A, 12 gauge","=35","=24.5, so 25","=16.5 A"],["15 HP, 21, 19","=26.3 A, 10 gauge","=52.5, so 60","=36.8, so 40","=23.75 A"],["20 HP, 27, 25","=33.8 A, 8 gauge","=67.5, so 70","=47.3, so 50","=31.25 A"],["25 HP, 34, 31","=42.5 A, 6 gauge","=85, so 90","=59.5, so 60","=38.75 A"]]},
  {q:[["Size one feeder for all five. 125 percent of the biggest, plus the rest.","42.5 + 27 + 21 + 14 + 7.6 = 112.1 amps."],["Why is a 35 amp breaker OK on 12 gauge here?","The overload guards the wire. The breaker is for shorts, and it has to let the motor start."],["Where does the disconnect go?","In sight of the motor, within 50 feet."]],n:1}]},
"y3-rev":{t:"Forward and reverse",use:"One for each crew",p:[
  {svg:()=>REVERSE()},
  {t:["Test it with the motor off the starter","What should happen","Pass?"],r:[["Press FWD, let go","=F pulls in and stays in",""],["Press REV while F is in","=Nothing. The closed F contact is open now",""],["Press STOP, then REV","=R pulls in and stays in",""],["Press both together","=Never both in",""],["Push the overload test","=Everything drops out",""]]},
  {q:[["Which two lines trade places in reverse?","L1 and L3."],["What happens if both contactors close?","A dead short from line to line."],["Name the two locks.","The bar between the contactors, and the closed contact of each one in the other's rung."]],n:1}]},
"y3-timers":{t:"Timers and sensors",use:"One for each pair",p:[
  {svg:()=>RUNGS([[["pbnc","STOP"],["pbno","START",["no","CR"]],["coil","CR"]],[["no","CR"],["coil","TR"]],[["ton","TR, 5 sec"],["lamp","G"]]],"Start and stop buttons hold relay CR. CR feeds timer TR. After 5 seconds TR's contact feeds a green light")},
  {t:["Do this","What the light does"],r:[["Press START and wait","=Comes on after 5 seconds"],["Press STOP","=Goes off right away"],["Press START, then STOP after 3 seconds","=Never comes on"]]},
  {t:["Three-wire sensor","Color"],r:[["Plus","=Brown"],["Minus","=Blue"],["Signal","=Black"]]},
  {q:[["You need a second motor to start 10 seconds after the first. What changes in the drawing?","Set the timer to 10 seconds, and put the second motor's coil where the light is."],["Which sensor finds a cardboard box: proximity or photo eye?","Photo eye. The usual proximity sensor only sees metal."],["The sensor's light comes on but the counter doesn't move. Where's the trouble?","After the sensor: the wire, or PNP and NPN mixed up."]],n:1}]},
"y3-vfd":{t:"Drive set-up record",use:"One for each crew",p:[
  {t:["From the motor's plate","Entered in the drive"],r:[["Volts"],["Amps"],["Hertz"],["RPM"]]},{t:["Setting","Ours"],r:[["Lowest hertz"],["Highest hertz"],["Seconds to speed up"],["Seconds to slow down"]]},
  {t:["Hertz","Volts it should put out, 460 volt motor","Field speed, 4-pole","RPM we read","Amps we read"],r:[["15","=115","=450","",""],["30","=230","=900","",""],["45","=345","=1,350","",""],["60","=460","=1,800","",""]]},
  {q:[["Where do the building's wires go? The motor's?","L1, L2, L3. The motor goes on T1, T2, T3."],["Why is the shaft a little slower than the field?","That's slip. It's how the motor makes its push."],["What must you never open between a drive and a running motor?","A switch."]],n:1}]},
"y3-plc":{t:"Inputs and outputs",use:"One for each pair",p:[
  {t:["Name","In or out?","Part","Light at rest?"],r:[["I1","=In","Stop button, wired closed","=On"],["I2","=In","Start button, wired open","=Off"],["Q1","=Out","Motor light","=Off"]]},
  {svg:()=>RUNGS([[["no","I1 stop"],["no","I2 start",["no","Q1"]],["coil","Q1"]]],"Program rung: I1, then I2 with Q1 around it, then output Q1")},
  {t:["Pull this wire","What the lights show","What the motor light does"],r:[["Stop button","=I1 goes off","=Goes off and won't start"],["Start button","=I2 never comes on","=Won't start"],["Motor light","=Q1 still comes on","=Stays dark"]]},
  {q:[["Why is the stop button wired closed?","A broken wire then stops the machine."],["Q1's light is on but nothing runs. Where do you look?","After the PLC: the wire, the relay or the motor."]],n:1}]},

/* ---- 4. Fire alarm and data ---- */
"y3-fa":{t:"Fire alarm test record",use:"One for each crew",p:[
  "Draw your loop: panel, three devices in line, resistor at the end.",{box:170},
  {t:["What we did","What the panel should say","What it said"],r:[["Nothing. All wired","=Normal",""],["Took a wire off a device","=Trouble",""],["Set off the smoke detector","=Alarm",""],["Pulled the pull station","=Alarm",""],["Put it back and reset","=Normal",""]]},
  {h:"Size the battery"},{t:["Step","Work","Answer"],r:[["Standing by: 0.25 amps for 24 hours","=0.25 × 24","=6 Ah"],["In alarm: 1.5 amps for 5 minutes","=1.5 × 5 ÷ 60","=0.125 Ah"],["Add them, then 20 percent more","=6.125 × 1.2","=7.35 Ah. Use an 8"]]},
  {q:[["Someone wires a detector on a branch. It works in the test. Why is it still wrong?","If that wire breaks, the panel can't tell."],["Who do you call before working on a real system?","The monitoring company and the fire official."]],n:1}]},
"y3-data":{t:"Cable test record",use:"One for each crew",p:[
  {t:["Pin","1","2","3","4","5","6","7","8"],r:[["Color, B order","=White-orange","=Orange","=White-green","=Blue","=White-blue","=Green","=White-brown","=Brown"]]},
  {t:["Cable label","From","To","Length","Pass?","If it failed, why"],r:GRID(4)},
  {c:["On J-hooks, not on pipes or ceiling wires","No tight bends","At least 2 inches from power","Twist kept to within 1/2 inch of the end","Both ends labeled the same"]},
  {q:[["The run in the wall is 96 meters. OK?","No. 90 is the most."],["The tester says pins 3 and 6 are crossed. What happened?","White-green and green are swapped at one end."]],n:1}]},
"y3-fiber":{t:"Light in, light out",use:"One for each pair",p:[
  {t:["Cord","Before cleaning: what you saw","After cleaning","Loss in dB"],r:[["1"],["2"],["3"],["All three joined"]]},
  {h:"Work out the loss"},{t:["The run","Work","Total"],r:[["2 joints at 0.5 dB, cable 1 dB","=2 × 0.5 + 1","=2 dB"],["4 joints at 0.5 dB, cable 1 dB","=4 × 0.5 + 1","=3 dB"],["6 joints at 0.3 dB, cable 0.7 dB","=6 × 0.3 + 0.7","=2.5 dB"]]},
  {q:[["The gear can lose up to 2.6 dB. Which of those runs work?","The first and the third."],["Which jacket is usually for long runs: yellow or aqua?","Yellow. That's single mode."],["How do you check that a fiber is dark?","With a power meter. Never your eye."]],n:1}]},
"y3-access":{t:"Volts at the lock",use:"One for each crew",p:[
  "18 gauge wire. Volts lost = 2 × feet × amps × 0.0078.",
  {t:["Run","Volts lost","Left from 12 volts","Left from 24 volts"],r:[["100 ft, 0.5 A","=0.8","=11.2","=23.2"],["150 ft, 1 A","=2.3","=9.7","=21.7"],["300 ft, 0.5 A","=2.3","=9.7","=21.7"],["200 ft, 0.3 A","=0.9","=11.1","=23.1"]]},
  {t:["On our board","Volts at the supply","Volts at the lock","When we cut the power"],r:[["Lock pulling"]]},
  {t:["Door","Fail safe or fail secure?"],r:[["Magnetic lock on an exit","=Fail safe. It lets go when power is lost"],["Office supply room, handle always works from inside","=Fail secure"]]},
  {q:[["Name the four things that have to let a magnetic lock go.","A sensor, a button, the fire alarm and a loss of power."]],n:1}]},

/* ---- 5. New energy ---- */
"y3-pv":{t:"Size a solar string",use:"One for each student",desk:true,p:[
  "A house, 600 volts DC at the most. The coldest day is 10°F, so multiply by 1.16. Round the panel count down.",
  {t:["Panel","Cold volts: × 1.16","Most in a string: 600 ÷ cold volts","Wire amps: × 1.25 × 1.25"],r:[["41 V open, 10 A short","=47.6","=12","=15.6"],["49 V open, 11 A short","=56.8","=10","=17.2"],["37.5 V open, 13 A short","=43.5","=13","=20.3"]]},
  {t:["House panel","Bus × 1.2, less the main","Biggest solar breaker"],r:[["200 A bus, 200 A main","=240 − 200","=40 A"],["225 A bus, 200 A main","=270 − 200","=70 A"],["100 A bus, 100 A main","=120 − 100","=20 A"]]},
  {q:[["Where does the solar breaker go in the panel?","At the far end from the main."],["Why does cold weather matter?","The colder it is, the higher the voltage."]],n:1}]},
"y3-batt":{t:"Where can the battery go?",use:"One for each student",desk:true,p:[
  {svg:()=>MAP(700,330,[["r",60,40,170,130,"Garage","#f4f4f0"],["r",230,40,150,130,"Kitchen"],["r",380,40,150,130,"Bedroom"],["r",60,170,170,120,"Utility room"],["r",230,170,150,120,"Living room"],["r",380,170,150,120,"Bedroom"],["r",490,170,40,50,""],["t",588,195,"Bedroom closet",14],["s",80,140,"A"],["s",510,195,"B"],["s",80,268,"C"],["l",400,290,450,290],["r",400,284,50,12,"","#9fc6d6"],["t",425,316,"window",13],["s",372,306,"D"],["s",200,306,"E"],["s",552,80,"F"],["t",632,80,"6 ft to a window",14]],"A house plan with six spots marked A to F")},
  "The utility room has finished walls and a solid door that closes by itself. D is 1 foot from the bedroom window. E is 8 feet from it.",
  {t:["Spot","Allowed?","Why"],r:[["A, garage wall","=Yes","=With a guard from cars and a heat alarm"],["B, closet in a bedroom","=No","=Never in a closet that opens into a bedroom"],["C, utility room","=Yes","=Finished walls and the right door"],["D, outside","=No","=Closer than 3 feet to a window"],["E, outside","=Yes","=More than 3 feet away"],["F, outside","=Yes","=6 feet away"]]},
  {t:["Battery and load","Hours"],r:[["13.5 kWh, 750 watts","=18"],["13.5 kWh, 1,500 watts","=9"],["10 kWh, 500 watts","=20"],["27 kWh, 3,000 watts","=9"]]},
  {q:[["It's hissing and smoking. What do you do?","Get everyone out and call 911."]],n:1}]},
"y3-ats":{t:"What happens when the power goes out",use:"One for each pair",desk:true,p:[
  "Put these in order: engine cools down, power fails, load moves to the generator, generator gets steady, load moves back, generator starts, power returns and it waits.",
  {t:["1","2","3","4","5","6","7"],r:[["=Power fails","=Generator starts","=It gets steady","=Load moves over","=Power returns, it waits","=Load moves back","=Engine cools"]]},
  {t:["System","How fast?"],r:[["Emergency: exit lights, fire alarm","=10 seconds"],["Legally required","=60 seconds"],["Optional: an office that wants to stay open","=Whatever they choose"]]},
  {t:["The switch","Bond the neutral at the generator?","Why"],r:[["Moves the neutral too","=Yes","=The generator is its own system"],["Leaves the neutral connected","=No","=It's already bonded at the service"]]},
  {q:[["28 kW of emergency load on a 30 kW generator. Room to start a motor?","Not much. A motor pulls about six times its amps to start. Go bigger."]],n:1}]},
"y3-fleet":{t:"Chargers in a parking lot",use:"One for each pair",desk:true,p:[
  {svg:()=>MAP(700,300,[["r",40,30,620,60,"Building","#f4f4f0"],["r",60,44,60,34,"Service"],...Array.from({length:8},(_,i)=>["r",70+i*70,130,70,120,String(i+1)]),["t",350,275,"Driveway",15],["t",350,110,"Sidewalk",13]],"A parking lot with eight spaces beside a building")},
  "Draw the chargers, the posts and the pipe. Circle one space a wheelchair user can reach.",
  "The 40 and 48 amp chargers are on a 240 volt single-phase service.",{t:["Chargers","Work","Size for"],r:[["4 at 48 amps","=4 × 48 × 1.25","=240 A"],["8 at 48 amps","=8 × 48 × 1.25","=480 A"],["12 at 40 amps","=12 × 40 × 1.25","=600 A"],["8 that share, set to 160 amps","=160 × 1.25","=200 A"],["One 150 kW fast charger, 480 V three-phase","=150,000 ÷ 831 × 1.25","=226 A"]]},
  {q:[["The building has 250 amps to spare. Which plans for eight chargers fit?","Only the ones that share."],["Which chargers need a disconnect you can lock?","Over 60 amps, or over 150 volts to ground."]],n:1}]},

/* ---- 6. Special places ---- */
"y3-pool":{t:"Power around a pool",use:"One for each crew",p:[
  {svg:()=>MAP(700,280,[["r",200,80,220,120,"Pool","#dff0f6"],["l",140,20,140,260,"6 5"],["t",140,12,"5 ft",13],["s",168,140,"A"],["s",450,60,"B"],["s",560,140,"C"],["r",60,110,56,50,"Pump"],["s",88,190,"D"],["t",470,84,"4 ft",13],["t",560,166,"10 ft",13],["t",88,216,"7 ft, in sight",13],["s",650,240,"E"],["t",650,264,"25 ft",13],["t",185,166,"3 ft",13]],"A pool with five spots marked A to E and how far each is from the water")},
  {t:["Spot","What they want there","OK?","Why"],r:[["A","Pump shutoff, 3 ft from the water","=No","=At least 5 feet"],["B","Receptacle, 4 ft","=No","=None closer than 6 feet"],["C","Receptacle, 10 ft","=Yes","=6 to 20 feet, with a GFCI"],["D","Pump shutoff, 7 ft, in sight","=Yes","=5 feet or more, and you can see it"],["E","The only receptacle, 25 ft","=No","=One has to be between 6 and 20 feet"]]},
  {t:["Tie it together with 8 gauge solid copper","Ohms to the next part"],r:[["Rebar in the shell"],["Metal rails and ladders"],["Pump"],["Light"],["The 3 feet of deck around it"],["The water"]]},
  {q:[["The deck is concrete. Is one wire in a ring under it enough?","No. The whole 3 foot strip needs tied rebar, steel mesh or a copper grid."],["Why bond it if there's a GFCI?","A GFCI can't see stray voltage from outside."]],n:1}]},
"y3-haz":{t:"Read the label, mark the zone",use:"One for each pair",desk:true,p:[
  "Match each label to a place: the pit under a gas pump, a flour mill, a mill full of cotton fibers, the ground 10 feet from a gas pump, a kitchen that gets hosed down.",
  {cards:[["Label 1","Class I, Division 1, Group D, T3","The pit under a gas pump."],["Label 2","Class II, Division 1, Group G","The flour mill."],["Label 3","Class III, Division 1","The cotton mill."],["Label 4","Class I, Division 2, Group D","The ground 10 feet from the pump."],["Label 5","Type 4X","The kitchen. It's for water and rust, not for gas or dust."]]},
  {svg:()=>MAP(700,200,[["r",320,40,60,110,"Pump"],["l",20,150,680,150],["l",60,110,640,110,"6 5"],["l",60,110,60,150,"6 5"],["l",640,110,640,150,"6 5"],["t",190,176,"How far out?",14],["t",520,176,"How far up?",14]],"A gas pump from the side with the danger zone around it")},{key:"20 feet out from the pump, 18 inches up."},
  {t:["T number","Hottest it gets"],r:[["T1","450°C"],["T2","300°C"],["T3","200°C"],["T4","135°C"],["T6","85°C"]]},
  {q:[["Gasoline vapor can light at about 280°C. Is T2 OK? T3?","T2 isn't, because 300 is hotter. T3 is."],["How many threads go in, and how close is the seal?","Five full threads. Within 18 inches."],["How deep is the compound in a 1 inch seal?","At least 1 inch. It's the pipe's size, and never less than 5/8 inch."]],n:1}]},
"y3-health":{t:"Two ground paths",use:"One for each pair",p:[
  {t:["Wiring to a patient room","OK?","Why"],r:[["Metal pipe with an insulated green wire","=Yes","=The pipe is one path, the wire is the other"],["Metal pipe with no ground wire","=No","=Only one path"],["Regular MC","=No","=Only one path that counts"],["MC listed for healthcare","=Yes","=The armor is a path too"],["Plastic pipe with a green wire","=No","=Plastic isn't a path"]]},
  {t:["Our receptacle","Ohms, ground slot to pipe or armor","Ohms, ground slot to green wire"],r:[["In metal pipe"],["In healthcare cable"]]},
  {h:"Shutdown request"},{f:["Date","Start","End"]},{t:["What goes off","Who it affects","Backup plan"],r:GRID(3)},{f:["Staff person who agreed","Electrician"]},
  {q:[["What does a red receptacle mean?","It's on emergency power."],["What does the green dot mean?","Hospital grade."]],n:1}]},
"y3-wet":{t:"Pick the right box",use:"One for each pair",desk:true,p:[
  {t:["Type","Good for"],r:[["1","=Indoors, dry"],["3R","=Rain"],["4","=A hose"],["4X","=A hose and rust"],["12","=Dust and drips indoors"]]},
  {t:["Job","Box type","Wire and fittings","Why"],r:[["Car wash","=4X","=Wet-rated wire, plastic pipe","=Spray and soap"],["Rooftop unit","=3R or better","=Wet-rated wire, raintight fittings","=Rain"],["Wood shop","=12","=Metal pipe","=Dust indoors"],["Boat dock","=4X","=Wet-rated wire, no mixed metals","=Salt water eats metal"],["Food plant","=4X","=Wet-rated wire, stainless parts","=Hosed down every day"],["Office","=1","=Regular wire","=Dry"]]},
  {q:[["Which letter tells you a wire can get wet?","W, like THWN or XHHW."],["Why come into the bottom of an outdoor box?","Water runs down pipe. It can't run up into the box."],["How much space goes behind a box on a wet wall?","1/4 inch."]],n:1}]},

/* ---- 7. Master the code book ---- */
"y3-index":{t:"Find it in 60 seconds",use:"One for each pair",p:[
  "One reads, one finds. Write the whole address. Switch after ten. 2023 book.",
  {t:["","Find the rule for this","Address","Seconds"],r:[["1","How far you can be from a receptacle along a living room wall","=210.52(A)(1)"],["2","GFCI in a house bathroom","=210.8(A)(1)"],["3","AFCI in a house","=210.12(B)"],["4","The biggest breaker on 12 copper","=240.4(D)"],["5","Standard breaker sizes","=Table 240.6(A)"],["6","How deep the space in front of a panel is","=110.26(A)(1)"],["7","How deep to bury plastic pipe","=Table 300.5(A)"],["8","Box fill","=314.16(B)"],["9","Strapping EMT","=358.30(A)"],["10","Stapling NM cable","=334.30"],["11","The most bends in EMT","=358.26"],["12","The smallest service for a house","=230.79(C)"],["13","How far apart two rods go","=250.53(A)(3)"],["14","The size of the wire to the electrodes","=Table 250.66"],["15","Amps for a three-phase motor","=Table 430.250"],["16","Where a motor's disconnect goes","=430.102(B)"],["17","The color of a neutral","=200.6(A)"],["18","How many amps a wire can carry","=Table 310.16"],["19","How full a pipe can be","=Chapter 9, Table 1"],["20","Bonding a pool","=680.26(B)"]]},
  {l:3,s:"Three cards of our own:"}]},
"y3-wire":{t:"Size a wire, every step",use:"One for each student",desk:true,p:[
  "Copper THHN. Steps 1 to 3 use the 75 degree column. Step 4 starts from the 90 degree column. Keep the voltage lost to 3 percent or less.",
  {t:["Gauge","75 degrees","90 degrees","Ohms for 1,000 ft"],r:[["12","25, but 20 on a breaker","30","1.98"],["10","35, but 30 on a breaker","40","1.24"],["8","50","55","0.78"],["6","65","75","0.49"]]},
  "Volts lost = 2 × feet × amps × ohms ÷ 1,000. Four to six wires in a pipe: × 0.8. Seven to nine: × 0.7. Ten to twenty: × 0.5.",
  {t:["Load","1 and 2. Amps, breaker","3. Wire","4 and 5. Crowding","6. Volts lost","Final, and what decided"],r:[["A. 16 A for hours, 120 V, 60 ft, two wires","=20 A, 20 A","=12","=None","=12: 3.8 V, 3.2%. 10: 2.4 V, 2%","=10. The length"],["B. 24 A for hours, 240 V, 40 ft, two wires","=30 A, 30 A","=10","=None","=2.4 V, 1%","=10. The breaker"],["C. 48 A for hours, 240 V, 100 ft, two wires","=60 A, 60 A","=6","=None","=4.7 V, 2%","=6. The time on"],["D. 20 A for an hour, 208 V, 50 ft, six wires","=20 A, 20 A","=12","=30 × 0.8 = 24. Fine","=4 V, 1.9%","=12. The breaker"],["E. 32 A for hours, 208 V, 70 ft, twelve wires","=40 A, 40 A","=8","=8: 55 × 0.5 = 27.5. Too small. 6: 75 × 0.5 = 37.5","=2.2 V, 1.1%","=6. The crowding"]]},
  {key:"In E, 37.5 is more than the 32 amp load, and 40 is the next breaker size up, so the 40 is allowed."}]},
"y3-cload":{t:"Size a store's service",use:"One for each student",desk:true,p:[
  "2,500 square feet, 208 volts, three-phase. 208 × 1.732 is 360.",
  {t:["Load","Work","VA","Code"],r:[["Store lighting, 1.9 a foot","=2,500 × 1.9","=4,750","=220.42"],["60 receptacles at 180","=10,800. 10,000 + half of 800","=10,400","=220.14, 220.47"],["Show window, 15 ft at 200","=3,000 × 1.25","=3,750","=220.46"],["Sign, 1,200","=1,200 × 1.25","=1,500","=600.5"],["Roof unit, extra 25 percent already in","","12,000","=220.50, 440.33"],["Water heater","","4,500","Its plate"],["Total","","=36,900",""],["Amps","=36,900 ÷ 360","=102.5 A",""]]},
  {q:[["What's the smallest standard service that carries it?","110 amps. 125 leaves some room."],["The owner adds a 12,000 VA oven, three-phase. New total and amps?","48,900 VA. 48,900 ÷ 360 = 136 amps."],["Does a 125 amp service still work?","No. Go to 150 or more."],["Why isn't the lighting multiplied by 1.25 again?","The 1.9 already has it in there."],["The first store at 480 volts. How many amps?","36,900 ÷ 831 = 44 amps."]],n:1}]},
"y3-exam":{t:"Practice code exam",use:"One for each student",desk:true,p:[
  {f:["Name","Start","Finish"]},"60 minutes, open book. First pass: what you know. Second: what you can find fast. Third: the rest. Write the address if you looked it up.",
  {q:[["What's the smallest copper wire on a 20 amp circuit?","12. 240.4(D)"],["How high must the work space in front of a panel be, at the MINIMUM?","6 feet 6 inches. 110.26(A)(3)"],["What's the farthest any spot on a kitchen counter wall can be from a receptacle?","24 inches. 210.52(C)(1)"],["What's the MINIMUM number of small-appliance circuits in a house?","Two. 210.11(C)(1)"],["How many cubic inches does each 12 gauge wire count for in a box?","2.25. Table 314.16(B)(1)"],["How often is EMT strapped, and how close to the box?","Every 10 feet, and within 3 feet. 358.30(A)"],["How often is NM cable stapled?","Every 4-1/2 feet. 334.30"],["How full can a pipe be with three or more wires?","40 percent. Chapter 9, Table 1"],["What's the smallest service for a one-family house?","100 amps. 230.79(C)"],["A load pulls 36 amps for hours. What's the smallest breaker?","45 amps. 210.20(A)"],["What does 3/0 copper carry at 75 degrees?","200 amps. Table 310.16"],["The service wire is 3/0 copper. What size copper goes to a water pipe electrode?","4. Table 250.66"],["What size copper ground goes with a 100 amp circuit?","8. Table 250.122"],["What are the table amps for a 15 HP, 460 volt, three-phase motor?","21. Table 430.250"],["What's the highest the grip of a switch or breaker can be?","6 feet 7 inches. 404.8(A)"],["How deep is plastic pipe under a yard?","18 inches. Table 300.5(A)"],["How deep is UF cable under a yard, if nothing covers it?","24 inches. Table 300.5(A)"],["Which one is NOT allowed as an electrode: rebar, a gas pipe, a ground rod?","A gas pipe. 250.52(B)"],["Eight current-carrying wires are in one pipe. What do you multiply by?","70 percent. Table 310.15(C)(1)"],["What bonds the metal parts of a pool?","8 gauge solid copper. 680.26(B)"],["How deep is the work space in front of a house panel?","3 feet. Table 110.26(A)(1)"],["How many degrees of bends can EMT have between pull points?","360. 358.26"],["How much free wire has to be left at a box?","At least 6 inches. 300.14"],["What's the farthest apart two receptacles can be along a living room wall?","12 feet. 210.52(A)(1)"],["How close to a box with a clamp is NM cable stapled?","Within 12 inches. 334.30"]],n:1}]},

/* ---- 8. Troubleshooting, third year ---- */
"y3-phase":{t:"Which phase is lost?",use:"One for each crew",p:[
  "Good is all three close to 480.",
  {t:["Card","Where","1 to 2","2 to 3","1 to 3"],r:[["A","Before the fuses","481","479","480"],["A","After the fuses","480","210","265"],["B","After the switch","482","480","481"],["B","After the starter","190","479","285"],["C","Before the switch","240","242","480"]]},
  {t:["Card","Lost phase","Between where","What you'd check"],r:[["A","=3","=The top and bottom of fuse 3","=Fuse 3, then why it blew"],["B","=1","=The switch and the starter's output","=The starter's contact on line 1"],["C","=2","=Ahead of the switch","=The panel feeding it, then the power company"]]},
  {t:["Fuse, out of its holder","Ohms","Good or blown?"],r:[["1"],["2"],["3"]]},
  {q:[["You read 480 from one end of a fuse to the other. What does it mean?","It's blown."],["A motor reads 480, 474 and 468. The average is 474. How far off is the worst one, in percent?","6 volts. 6 ÷ 474 is about 1.3 percent. Over 1 runs hot, so find out why."],["Why read it with the motor off too?","A running motor can fake the missing phase."]],n:1}]},
"y3-ctrl":{t:"Walk the rung",use:"One for each pair",p:[
  {svg:()=>RUNGS([[["pbnc","STOP"],["pbno","START",["no","M"]],["ol","OL"],["coil","M"]]],"Stop button, start button with an M contact around it, overload contact, coil M",{a:"24 V",b:"0 V"})},
  "One lead stays on the 0 volt side. START is held down.",
  {t:["Card","Before STOP","After STOP","After START","After OL","The fault"],r:[["1","24","0","0","0","=The stop button is open, or its wire is off"],["2","24","24","24","0","=The overload tripped"],["3","24","24","24","24","=The coil is bad, or the starter is jammed"],["4","0","0","0","0","=No control power. Check the transformer and its fuse"],["5","24","24","0","0","=The start button"]]},
  {t:["Our fault","Reading 1","Reading 2","Reading 3","Reading 4","Reading 5","It was"],r:[["1"],["2"],["3"]]},
  {q:[["It starts, but drops out when you let go. What part do you check?","The M contact around the start button."]],n:1}]},
"y3-thermal":{t:"Thermal picture record",use:"One for each group",p:[
  {t:["Picture","Line 1","Line 2","Line 3","What is it, and how soon?"],r:[["A. Breaker lugs, same amps","38°C","62°C","39°C","=Line 2 is 23 or more hotter than its twins. Loose lug. Fix it now"],["B. Wires, hot from end to end","58°C","57°C","59°C","=All the same. Too much load, so check the amps"],["C. Fuse clips, same amps","41°C","40°C","50°C","=Line 3 is about 10 hotter. Plan the repair soon"],["D. A shiny bus bar","25°C","25°C","71°C","=Maybe a reflection. Move and look again. Read a taped spot"]]},
  {t:["Our board","Part","Hottest","Its twin","Amps","How soon?"],r:[["1"],["2"]]},
  {c:["Working at 40 percent of full load or more","A normal picture and a thermal one of the same spot","Amps written down","Lens in focus"]},
  {q:[["Hot at the lug and cooler down the wire. What does that tell you?","A loose connection."],["You scan a panel at midnight with everything off. What did you learn?","Nothing. No load, no heat."]],n:1}]},
"y3-report":{t:"Service report",use:"One for each student",p:[
  {f:["Customer","Address","Date"]},{l:1,s:"Why we came, in their words:"},{l:2,s:"What we found, with numbers:"},{l:2,s:"What we did, and the parts:"},{l:1,s:"How we know it works:"},{l:2,s:"What still needs doing, how soon and why:"},{f:["Photos before and after","Signed"]},
  {h:"Fix this one"},"\"Pump no good. Bad wire. Fixed it. All set.\"",{l:4},{key:"For example: \"The pump wouldn't start. I read 118 volts at the panel and 97 at the pump. A connection in the box by the pump was burned. I cut it back and made a new one. The pump now reads 117 volts and pulls 9 amps. The box is rusty and should be replaced before winter.\""}]},

/* ---- 9. Run the job ---- */
"y3-permit":{t:"From permit to certificate",use:"One for each pair",p:[
  "The job: finish a basement. 8 receptacles, 3 switches, 6 lights, 1 smoke and carbon monoxide alarm, a 60 amp subpanel. This is practice, not the state's form.",
  {t:["On the electrical form","Count"],r:[["Lighting fixtures","=6"],["Receptacles","=8"],["Switches","=3"],["Detectors","=1"],["Subpanels, and the amps","=1, 60 amps"]]},{f:["Licensed contractor signs and seals","Owner","Block and lot"]},
  {t:["What happens","Your date"],r:[["Forms go in"],["Last day for an answer: 20 business days"],["Ask for the rough inspection"],["Rough inspection"],["Walls close"],["Final inspection"],["Certificate"]]},
  {q:[["You file on a Monday. No holidays. What's the last day for an answer?","The Monday four weeks later. That's 20 business days."],["They said no, and you fixed it and sent it back. How long now?","7 business days."],["You need the rough done by Thursday. Which day do you ask for, and when do you send it?","Ask for Monday, and send it in writing by Friday, during business hours. They have 3 business days from the day you asked for."],["Drywall shows up before the rough passes. What do you say?","Nothing gets covered until it passes."]],n:1}]},
"y3-bid":{t:"Price this job",use:"One for each pair",desk:true,p:[
  {t:["Item","Count","Parts each","Parts total","Hours each","Hours total"],r:[["Receptacles","40","$6","=$240","0.5","=20"],["Lights","12","$70","=$840","1","=12"],["Switches","10","$5","=$50","0.4","=4"],["Panel","1","$450","=$450","8","=8"],["Wire and pipe","1 lot","$900","=$900","In the hours above",""],["Totals","","","=$2,480","","=44"]]},
  {t:["Build the price","Work","Dollars"],r:[["Parts","","=$2,480"],["Labor at $60 an hour","=44 × 60","=$2,640"],["Parts and labor","","=$5,120"],["Overhead, 20 percent","=5,120 × 0.2","=$1,024"],["That makes","","=$6,144"],["Profit, 10 percent","=6,144 × 0.1","=$614.40"],["Price","","=$6,758.40"]]},
  {t:["Included","Not included"],r:GRID(3)},
  {q:[["You missed four lights. What did it cost you, before overhead and profit?","4 × 70 = $280 in parts, and 4 hours at $60 = $240. $520 in all."]],n:1}]},
"y3-week":{t:"Week plan",use:"One for each crew",p:[
  {f:["Lead","Job","Deadline"]},{t:["","Mon","Tue","Wed","Thu","Fri"],r:["Inspections and deliveries","Work","Who","Material we need","Backup job"].map(x=>["\n"+x+"\n"])},
  {t:["Slow to arrive","Order by"],r:GRID(3)},{br:1},"Bad news. The teacher picks one.",
  {cards:[["The panel is late","It comes Thursday, not Tuesday."],["Someone's out sick","Your best pipe bender is home until Friday."],["Rain","All day Wednesday. The trench is full of water."],["The inspector moved it","Rough is now Tuesday, not Thursday."]]},{l:3,s:"What we changed:"}]},
"y3-close":{t:"Punch list",use:"One for each pair",p:[
  {f:["Room","Walked by","Date"]},{t:["Where","What's wrong","Who","By when","Done"],r:GRID(7)},
  {t:["Vague","Written so anyone could fix it"],r:[["\"Outlet bad\"","=For example: \"Office 2, left of the door. Receptacle loose in its box. Tighten or shim it.\""],["\"Fix light\"","=For example: \"Hall, second floor, third light from the stairs. Flickers. Check its connections.\""],["Panel says \"Lights\"","=\"Hall lights, 2nd floor\""]]},
  {c:["Marked-up drawings","Manuals and warranties","Test results","Typed panel schedule","Certificate","Who to call"]}]},

/* ---- 10. Into the trade ---- */
"y3-port":{t:"Portfolio plan",use:"One for each student",p:[
  {t:["Page","The photo","What I did","What I learned"],r:["1. Who I am","2","3","4","5","6","7","8","9","10. Certificates and references"].map(x=>[x,"","",""])},
  {c:["Ten pages or fewer","No faces, no addresses","\"I\" for my part, \"we\" for the crew's","Someone checked the spelling","Two references said yes"]},{f:["Reference 1","Reference 2"]}]},
"y3-apply":{t:"Application tracker and test practice",use:"One for each student",desk:true,p:[
  {t:["Program","When they take applications","What they ask for","Sent","Next date"],r:[["Union"],["Non-union"],["One more"]]},
  {c:["Diploma or transcript","Birth certificate or ID","Driver's license","Resume and portfolio","Two references"]},
  {h:"Practice"},{q:[["3x + 5 = 26. What's x?","7"],["What comes next: 3, 7, 15, 31?","63. Double it and add 1."],["V = I × R. Solve it for R.","R = V ÷ I"],["2(x − 4) = 10. What's x?","9"],["5/8 + 3/4 = ?","1-3/8"],["x is 1, 2, 3 and y is 5, 8, 11. What's y when x is 6?","20. It goes up 3 each time."],["A 240 foot coil is cut into 18 foot pieces. How many full pieces, and what's left?","13, with 6 feet left."]],n:1}]},
"y3-road":{t:"My timeline and hours log",use:"One for each student",p:[
  {t:["Step","What it takes","My year"],r:[["Start","=Class A apprentice license, in a four-year program",""],["Journeyman","=8,000 hours of work and 576 hours of class",""],["Contractor's exam","=An approved four-year apprenticeship, then a year as a journeyman",""]]},
  {t:["Date","Who I worked for","Kind of work","Hours","Signed"],r:GRID(8)},
  {q:[["You start the summer you turn 18 and never miss a year. About how old are you as a journeyman? When can you try the contractor's exam?","About 22. About 23."],["A neighbor offers a journeyman $300 to wire a shed. OK?","No. Selling a job takes the contractor's license."],["How many hours is 40 a week for 50 weeks?","2,000."]],n:1}]},
"y3-money":{t:"Pay stub and monthly plan",use:"One for each student",desk:true,p:[
  {h:"Practice pay stub, one week"},{t:["Line","Amount"],r:[["Regular: 40 hours at $20","$800.00"],["Overtime","0 hours"],["Social Security, 6.2 percent","$49.60"],["Medicare, 1.45 percent","$11.60"],["Federal income tax","$62.00"],["New Jersey income tax","$14.00"],["New Jersey unemployment, disability and family leave","$6.00"],["Net pay","=$656.80"]]},
  "The income tax and New Jersey lines are made up for practice. Yours depend on your forms and the year.",
  {q:[["What's the gross? How much came out?","$800. $143.20 came out."],["You work 46 hours. What's the gross?","40 × 20 = 800. 6 × 30 = 180. $980."],["Why is cash with no stub a problem?","No record of your hours, no insurance if you're hurt, and often no overtime."]],n:1},
  {t:["My month","Plan"],r:[["Net pay × 4"],["Car, gas and insurance"],["Phone"],["Food"],["Rent or help at home"],["Boots and tools"],["Savings"],["Fun"],["What's left, above zero"]]}]},
"y3-teach":{t:"Teaching plan",use:"One for each student",p:[
  {f:["Teacher","Student","Skill"]},{l:1,s:"What we're doing and why it matters, in one sentence:"},{l:4,s:"The steps, in order:"},{l:1,s:"The mistake most people make:"},
  {c:["Showed it once at full speed","Showed it slowly, saying each step","Student did it while telling me the steps","I kept my hands off","Student did it alone"]},
  {l:1,s:"One thing they did right:"},{l:1,s:"One thing to fix:"},{l:2,s:"What they said helped, and what didn't:"},{l:1,s:"What I'd do differently:"}]},
"p3-capstone":{t:"Small shop: checks and daily log",use:"One for each crew",p:[
  {h:"Before you build"},{c:["Price, with what's included and what isn't","Permit form filled in","Load sheet and wire sizes, checked by another crew","Week plan with both inspections on it"]},
  {h:"Rough inspection"},{c:["Boxes and pipe match the drawing","Pipe strapped, and 360 degrees or less between pull points","Fire alarm cable in line, no branches","Data cable away from power","Work space clear at the panel and transformer"]},{l:2,s:"Fix before it's covered:"},
  {h:"Final inspection"},{c:["Transformer bonded in one place","Motor runs both ways, and never both at once","Overload set to the plate","Sensor set and written down","Alarm loop: normal, trouble, alarm, normal","All four data cables pass","Panel schedule typed"]},{l:2,s:"Punch list:"},{br:1},
  {h:"Change order"},{f:["What the owner wants","Price","Signed"]},{h:"Daily log"},{t:["Date","Lead","What got done","What's next","Problems"],r:GRID(10)}]},
"p3-final":{t:"Third-year score sheet",use:"One for each student",p:[
  {f:["Name","Date"]},"Two points for each box. A pass is 8 out of 10 at a station, and nothing unsafe.",
  {t:["Station","What gets checked","Points","Pass?"],r:[["1. Toolbox talk","One hazard □ a real story □ showed it □ asked two questions □ one thing to do today","",""],["2. Gloves and meter","Class and date □ air test □ leather on top □ right CAT for the job □ live, dead, live","",""],["3. Size a motor","Table amps □ wire □ breaker □ overload from the plate □ disconnect","",""],["4. Forward and reverse","Starts and holds both ways □ closed contact from each side □ bar between them □ stop works □ overload drops it","",""],["5. Transformer","Dead and tested □ jumper in one place □ bonding wire □ electrode wire □ torqued","",""],["6. Fire alarm loop","In line □ resistor at the end □ trouble shows □ alarm shows □ back to normal","",""],["7. Size a wire","Time on □ breaker □ 75 degree column □ crowding □ length","",""],["8. Control fault","Read the drawing first □ control power checked □ five readings or fewer □ found it □ said why","",""]]},
  {l:2,s:"What I'd fix with five more minutes:"},{f:["Retry date","Signed"]}]}
});

/* ---- more lessons, third batch ---- */
/* Two made-up trip curves on one chart. Both scales jump by tens: 10 to 10,000 amps, 0.01 to 1,000 seconds. */
function TRIP(){
  const X=a=>90+(Math.log10(a)-1)*180,Y=t=>30+(3-Math.log10(t))*76,o=[],P=a=>a.map(([x,y])=>X(x).toFixed(1)+","+Y(y).toFixed(1)).join(" "),
    tx=(t,x,y,z=14,a="middle",r="")=>o.push(`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" dominant-baseline="middle"${r}>${t}</text>`);
  for(let d=1;d<5;d++)for(let i=1;i<(d<4?10:2);i++)o.push(`<path d="M${X(i*10**d).toFixed(1)} 30V410" stroke="${i===1?"#666":"#ccc"}" stroke-width="1"/>`);
  for(let d=-2;d<4;d++)for(let i=1;i<(d<3?10:2);i++)o.push(`<path d="M90 ${Y(i*10**d).toFixed(1)}H630" stroke="${i===1?"#666":"#ccc"}" stroke-width="1"/>`);
  [["20 A",1,"#bbb"],["100 A",5,"#eee"]].forEach(([n,k,f])=>{
    const lo=[[24,1000],[30,100],[40,20],[60,7],[100,2],[160,.8],[160,.01]],hi=[[1e4/k,.01],[1e4/k,.02],[200,.02],[200,2.2],[100,9],[60,30],[40,100],[32,1000]];
    o.push(`<polygon points="${P([...lo,...hi].map(([a,t])=>[a*k,t]))}" fill="${f}" fill-opacity=".75" stroke="#111" stroke-width="2"/>`)});
  o.push(`<rect x="90" y="30" width="540" height="380" fill="none" stroke="#111" stroke-width="2.500"/>`);
  [[10,"10"],[100,"100"],[1e3,"1,000"],[1e4,"10,000"]].forEach(([a,t])=>tx(t,X(a),428));[[1e3,"1,000"],[100,"100"],[10,"10"],[1,"1"],[.1,"0.1"],[.01,"0.01"]].forEach(([s,t])=>tx(t,82,Y(s),14,"end"));
  for(const[t,x,y]of[["20 A",X(45),Y(.1)],["100 A",X(3200),Y(30)]]){o.push(`<rect x="${x-34}" y="${y-14}" width="68" height="28" rx="4" fill="#fff" stroke="#111" stroke-width="2"/>`);tx(t,x,y+1,17)}
  o.push(`<path d="M${X(45)+34} ${Y(.1)}H${X(160)}M${X(3200)-34} ${Y(30)}L${X(530)} ${Y(8.5)}" stroke="#111" stroke-width="1.600" fill="none"/>`);
  tx("Amps",360,452,17);tx("Seconds",22,220,17,"middle",' transform="rotate(-90 22 220)"');
  return`<svg viewBox="0 0 664 466" style="width:100%;height:auto" role="img" aria-label="Trip curves for a 20 amp and a 100 amp breaker. Amps go across and seconds go up. The two bands run side by side and join at the bottom above 800 amps" font-family="Arial,sans-serif">${o.join("")}</svg>`}

Object.assign(SHEETS,{
"y3-curve":{t:"Read two trip curves",use:"One for each pair",desk:true,p:[
  "These curves are made up for practice. Real ones come from the breaker's maker.",{svg:()=>TRIP()},
  {t:["Breaker","Amps on it","Trips in about"],r:[["20 amp","40","=20 to 100 seconds"],["20 amp","60","=7 to 30 seconds"],["20 amp","300","=0.02 seconds or less"],["100 amp","300","=7 to 30 seconds"],["100 amp","2,000","=0.02 seconds or less"]]},
  {q:[["A 500 amp short happens on a 20 amp circuit in this panel. Which breaker opens?","Only the 20. It's done in 0.02 seconds, and the 100 needs at least 2."],["What about a 2,000 amp short on the same circuit?","It could be both. Above about 800 amps, the 100 can trip with no wait too."],["Why is each answer a range?","Real breakers vary a little, so the curve is a band."],["Which kinds of systems aren't allowed to have this problem?","Emergency and legally required standby systems. Only the closest breaker can open."]],n:2}]},
"y3-harm":{t:"What's on the neutral?",use:"One for each pair",p:[
  {h:"Your readings"},{t:["Load","Watts","Amps with true RMS","Amps with an ordinary meter"],r:[["Heater","","",""],["Electronics","","",""]]},
  {h:"What do these panels tell you?"},{t:["Hots","Neutral","What's going on"],r:[["60, 61 and 59","2","=Balanced, plain loads. They cancel out."],["60, 20 and 15","43","=Out of balance. Move some circuits."],["60, 62 and 58","85","=Harmonics. They add up on the neutral."]]},
  {q:[["Three phases carry 20 amps each. The load is all heaters. What's on the neutral?","Zero."],["Now it's the worst case, all electronics: 1.73 times the hot. What's on the neutral?","20 × 1.73 is about 35 amps."],["Nine hots and three neutrals share a pipe, and the neutrals count. That's 12 wires, so each is good for half. What's 12 gauge good for, starting at 30?","15 amps, so a 20 amp breaker is too big. 10 gauge starts at 40, so it's good for 20."],["Why doesn't anything trip?","There's no breaker on the neutral."],["Name two ways to fix it.","Give circuits their own neutrals, use a bigger neutral, or put in a K-rated transformer."]],n:2}]},
"y3-prog":{t:"PLC program planner",use:"One for each pair",p:[
  {h:"Name everything"},{t:["Address","Name","Wired open or closed?","On or off when nobody touches it?"],r:[["I:0","Stop","=Closed","=On"],["I:1","Start","=Open","=Off"],["O:0","Motor","",""],["O:1","Light","",""]]},
  "Draw your rungs. Write a name on every contact and coil.",{box:250},
  {h:"Test it"},{c:["Press start: the motor runs","Let go: it keeps running","5 seconds later, the light comes on","Press stop: both go off","Pull the stop wire: the motor stops","Saved with the date"]},{br:1},
  {h:"Find the bug"},{cards:[["1","The motor only runs while you hold start.","The motor contact beside start is missing."],["2","The motor won't start. The stop input is on.","The stop contact is the wrong kind. It has to be true when its input is on."],["3","The light comes on right away.","The light's rung uses the motor, not the timer."],["4","The same light is the output on two rungs. It never turns on from the first one.","The last rung wins. Use each output once."]]},
  {q:[["Why does the emergency stop need its own wire, outside the program?","A program or an output can freeze. The wire still cuts the power."]],n:2}]},
"y3-loop":{t:"Milliamps to real numbers",use:"One for each pair",p:[
  "Less 4, divide by 16, times 100 is the percent. The tank is 10 feet deep.",
  {t:["Milliamps","Percent","Feet of water","What your meter read"],r:[["4","=0","=0",""],["8","=25","=2.5",""],["12","=50","=5",""],["16","=75","=7.5",""],["20","=100","=10",""],["0","=A broken wire or no power","=You can't tell",""]]},
  {q:[["A 0 to 200 pound sensor reads 16 milliamps. What's the pressure?","75 percent of 200 is 150 pounds."],["The same sensor is at 60 pounds. How many milliamps should you read?","60 is 30 percent. 16 × 0.3 is 4.8, and 4 more is 8.8 milliamps."],["The loop goes through a 250 ohm resistor. How many volts are across it at 12 milliamps?","0.012 × 250 is 3 volts."],["Where does the meter go, and why?","In line. All the current has to go through it."],["Where do you ground the shield?","At one end only."]],n:2}]},
"y3-manage":{t:"Is there room for a charger?",use:"One for each pair",desk:true,p:[
  "Take the load away from the service to get the room. Then divide by 1.25, because charging goes on for hours.",
  {t:["House","Service","Load","Room","Most the charger can be set to"],r:[["1","100 amps","62 amps","=38","=30 amps"],["2","100 amps","84 amps","=16","=12 amps"],["3","200 amps","118 amps","=82","=65 amps, so a 48 amp charger fits"],["4","100 amps","97 amps","=3","=2 amps. That's too little for any charger."]]},
  {q:[["What would you tell the owner of house 1?","A 30 amp charger fits with no other changes. It's set to 30 and labeled at the panel."],["What would you tell the owner of house 2?","12 amps fits. For faster charging, use load management that watches the whole house."],["What would you tell the owner of house 4?","Load management that watches the whole house, or a bigger service."],["Work out the miles in 10 hours at 12 amps and 240 volts. Figure 3 miles for each kilowatt-hour.","12 × 240 is 2,880 watts. Over 10 hours that's 28.8 kilowatt-hours, or about 86 miles."],["Now do it at 30 amps.","30 × 240 is 7,200 watts. That's 72 kilowatt-hours, or 216 miles."]],n:2},
  {l:2,s:"Explain load management to an owner in two sentences:"}]},
"y3-flood":{t:"Throw out, test, or ask?",use:"One for each crew",desk:true,p:[
  "All of these were below the high water line. The water was salty.",
  {t:["Part","Throw out, test, or ask the maker"],r:[["Breakers","=Throw out"],["GFCI and AFCI receptacles","=Throw out"],["Light switches and dimmers","=Throw out"],["Smoke alarms","=Throw out"],["NM cable","=Throw out"],["Wire made for wet places, in pipe, with dry ends","=Test it. It may be saved."],["A dry-type transformer","=Throw out"],["A 100 horsepower motor","=Ask the maker if it can be rebuilt"],["A big switchboard","=Ask the maker"]]},
  {q:[["You get to the house and there's water in the basement. What's the first thing you do?","Stay out. Get the power cut from outside, by the power company if needed."],["The next-door neighbor is running a generator. Why do you care?","It could feed back into the lines. Test before you touch anything."],["The owner says, \"The receptacles work, so leave them.\" What do you say?","Salt keeps eating the metal inside. They can fail or start a fire months from now."],["Where does the new panel go?","Above the flood height. In a flood zone, the town gives you the number."]],n:2},
  {h:"What's in your photos?"},{t:["Part","Above or below the line?","What you'd do"],r:GRID(5)}]},
"y3-dock":{t:"Make a dock safe",use:"One for each crew",desk:true,p:[
  {svg:()=>MAP(700,330,[["r",0,0,150,330,"","#f1f1f1"],["t",75,300,"Shore",18],["r",150,140,520,50,"","#fff"],["t",420,165,"Dock",18],["r",30,30,90,84,""],["t",75,47,"Panel",15],["l",75,114,75,165,"7 5"],["l",75,165,150,165,"7 5"],["r",240,196,130,44,"Boat"],["r",430,90,130,44,"Boat"],["s",190,165,"A"],["s",305,165,"B"],["s",495,165,"C"],["s",75,84,"D"],["t",590,270,"Water",20],["t",250,60,"Water",20]],"A dock from above. A panel on shore feeds a dock with two boats. A is where people walk on. B and C are the power posts. D is the panel")},
  {t:["Spot","What goes here"],r:[["A, where you walk on","=The sign: electrical shock hazard, no swimming"],["B and C, the power posts","=Ground-fault protection set at 30 milliamps or less, and a shutoff in plain sight"],["D, the feeder's breaker","=Ground-fault protection set at 100 milliamps or less"]]},
  {h:"Rescue drill"},"Someone in the water by post B yells that they feel a tingle. Write who does each job.",{t:["Job","Who"],r:[["Shuts off the power",""],["Calls 911",""],["Tells them to swim away from the dock",""],["Throws something that floats",""]]},
  {q:[["Why does nobody jump in?","The rescuer would be in the same current. Then two people need help."],["Why is fresh water worse than salt?","A body carries current better than fresh water does, so more of it goes through the swimmer."],["One boat keeps tripping its post. The owner wants a bigger breaker. What do you say?","No. The boat is leaking current. It has to be fixed before it plugs in again."]],n:2}]},
"y3-start":{t:"Startup sheet",use:"One for each crew",p:[
  {f:["Panel","Date","Crew"]},{h:"While it's dead"},{c:["Tools, scraps and dust are out","Breakers match the schedule","Labels are on","Electronics and surge protectors are off for the test"]},
  {t:["Lug","Torque on the label","Done and marked?"],r:[["A","",""],["B","",""],["C","",""],["Neutral","",""],["Ground","",""]]},
  {t:["Insulation test","A to B","B to C","C to A","A to ground","B to ground","C to ground"],r:[["Megohms"]]},{br:1},
  {h:"Before the power"},{c:["Everyone was told","Nobody is working on anything it feeds","Every breaker is off","The cover is on"]},
  {h:"With the feed on"},{t:["Volts","A to B","B to C","C to A","A to neutral","B to neutral","C to neutral"],r:[["Reading"]]},{f:["Phase rotation","Signed"]},
  {h:"One breaker at a time"},{t:["Breaker","What it feeds","Works?","Amps with the load on"],r:GRID(6)},
  {q:[["A to ground reads 0.2 megohms, and the others read over 500. Do you turn it on?","No. Something on A is damaged or wet. Find it first."],["On a 208/120 panel, A to B reads 208, but B to C and C to A read 120. What do you do?","Turn it off. The C wire may be landed where the neutral goes. All three should read about 208."]],n:2}]}
});
