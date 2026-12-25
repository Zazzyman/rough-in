/* Papers for running the shop: the emergency card, the weekly check, the tool count, how shop work is graded, and what to
   write down when someone gets hurt. Uses the helpers in app.js and paper.js. The student page doesn't load this file.
   The teacher's own words are kept in prefs: {spot: the emergency card, tools: the tool list}. */

document.head.append(Object.assign(document.createElement("style"),{textContent:`
.paper .call{border:3pt solid #111;border-radius:6pt;padding:13pt 16pt;margin:0 0 14pt}.paper .call b{display:block;font:760 34pt/1.05 "Mona Sans","Segoe UI",Arial,sans-serif;letter-spacing:-.02em;margin-bottom:9pt}.paper .call p{font-size:15pt;margin:0 0 6pt}
.paper .where{display:grid;grid-template-columns:auto minmax(0,1fr);gap:0 16pt;font-size:14pt;margin:0 0 14pt}.paper .where dt{font-weight:700;padding:6pt 0}.paper .where dd{margin:0;padding:6pt 0;border-bottom:1pt solid #888;min-height:30pt}
.paper .do{font-size:13.5pt}.paper .do h2{font-size:15pt;margin:0 0 4pt}.paper .do p{margin:0 0 11pt}
.paper .tw:has(.look){margin-bottom:8pt}.paper .look td{height:auto;padding:2.6pt 6pt;font-size:10.5pt;line-height:1.32}.paper .look th{padding:3pt 6pt}.paper .look td:nth-child(1){width:55%}.paper .look td:nth-child(2),.paper .look th:nth-child(2){width:26pt;text-align:center}
.paper .count td{height:auto;padding:3.5pt 6pt;font-size:10.5pt}.paper .count th:nth-child(n+3){width:9.5%}
.paper .grade td{font-size:10.5pt;height:auto;padding:6pt}.paper .grade td:first-child{width:19%}
.paper .tally td{height:21pt;padding:3pt 6pt}.paper .tally th:nth-child(n+2){width:10%}
@media (max-width:560px){.paper .call b{font-size:27pt}.paper .tw table.look.look{min-width:0}}`}));

const SPOT=[["addr","The school's address",""],["room","Room","Building and room number"],["door","Door to come in","The one closest to the shop"],["cut","Main shutoff","Where the shop's power turns off"],["fire","Fire extinguisher",""],["kit","First aid kit and eyewash",""],["nurse","Nurse","Phone or extension"],["office","Main office","Phone or extension"]];
// tools worth counting every day: name, how many, and whether that's for each pair (c), each group of four (g) or the shop (1)
const COUNT={0:["Tape measure|1|c","Lineman's pliers|1|c","Diagonal cutters|1|c","Needle-nose pliers|1|c","Wire strippers|1|c","Screwdrivers, flat|1|c","Screwdrivers, Phillips|1|c","Hammer|1|c","Torpedo level|1|c","Cable ripper|1|c","Meter, with both leads|1|c","Receptacle tester|1|c","Flashlight|1|c","Drill or impact driver|2|1","Extension cord|2|1","Portable GFCI|2|1"],
  1:["Hand bender, 1/2 inch|1|c","Hacksaw|1|c","Reamer|1|c","Fish tape|2|1","Jab saw|2|1","Torque screwdriver|2|1"],
  2:["Hand bender, 1/2 inch|1|c","Hand bender, 3/4 inch|1|g","Hacksaw|1|c","Reamer|1|c","Torque screwdriver|2|1","Torque wrench|1|1","Pipe wrench|2|1","Clamp meter|1|g","Insulation tester|1|1"],
  3:["Clamp meter|1|g","Insulation tester|1|1","Torque screwdriver|2|1","Torque wrench|1|1","Fuse puller|1|1","Punch tool|1|g","Network cable tester|1|1","Thermal camera|1|1"]};
const roster=()=>{const c=S.ready?cls():null,own=c&&!isEx(),ss=own?studs(c.id):[];return{c,own,ss,n:ss.length||18,y:c?lvl(c):1}};
const countList=()=>{const{n,y}=roster(),size={c:Math.ceil(n/2),g:Math.ceil(n/4),1:1};return[...COUNT[0],...COUNT[y]].map(x=>{const[t,q,w]=x.split("|");return t+": "+q*size[w]})};
const countRows=()=>lines(prefs().tools||countList().join("\n")).map(x=>{const m=/^(.*?)[:,]?\s*(\d+)$/.exec(x);return m&&m[1]?[m[1],m[2]]:[x,""]});

const LOOK=[["Getting out and getting help",["The exits are clear and the doors open.","Nothing blocks the fire extinguisher. The gauge is in the green and the pin is in.","The eyewash runs clear, and nothing is in front of it.","The first aid kit is full.","The emergency card is up, and the main shutoff is easy to reach."]],
  ["Power",["There are 3 feet clear in front of every panel.","Every GFCI trips when you press test, and then resets.","No cord has a cut, a taped spot or a missing ground pin.","Every cover is on, with no open holes.","Practice boards are off, and only you can turn them on."]],
  ["Tools",["Guards are on and they work.","On a bench grinder, the tool rest is within 1/8 inch of the wheel. The tongue at the top is within 1/4 inch.","Ladders are fiberglass, with no cracks and good feet.","Meters and leads have no cracks or bare spots.","There are clean safety glasses for everyone, and extras for visitors."]],
  ["Floor",["The floor is clear and dry, and no cord crosses a walkway.","Pipe and lumber can't roll or fall.","Oily rags are in a metal can with a lid."]]];
const MARKS=[["Safe","Safe the whole time, with no reminders","Safe after one reminder","Needed more than one reminder","Had to be stopped"],
  ["Right","Works the first time and matches the drawing","Works after you found and fixed one mistake","Works after I helped you find the problem","Doesn't work yet"],
  ["Neat","Straight, tight and clean","Neat, with a rough spot or two","Loose or crooked in places","Has to come apart"],
  ["Tools","The right tool every time, and very little waste","The right tool, with some waste","Needed help choosing, or wasted a lot","Tools were misused or left out"],
  ["Crew","Helps others, and cleans up without being asked","Does a full share and cleans up","Had to be asked to help or clean up","Left the work to others"]];

Object.assign(PAPER,{
  spot(){const p=prefs(),s=p.spot||{},v=k=>s[k]?esc(s[k]):"";
    return{t:"Emergency card",use:"Fill it in, then post it by the phone and by the door. What you type stays on this device.",edit:"shopspot",editt:"Fill it in",
      h:head("Electrical shop emergency",esc(p.school||""))+`<div class="call"><b>Call 911</b><p>“There's an emergency in the electrical shop.”</p><p>Give the address and room below. Stay on the line.</p></div>`
        +`<dl class="where">${SPOT.map(([k,t])=>`<dt>${esc(t)}</dt><dd>${v(k)}</dd>`).join("")}<dt>Poison Control</dt><dd>1-800-222-1222</dd></dl>`
        +`<div class="cols do"><div class="keep"><h2>Shock</h2><p>Turn off the power before you touch the person. Then check for breathing.</p><h2>Bad cut</h2><p>Press hard with a clean cloth and don't let up.</p></div><div class="keep"><h2>Fire</h2><p>Get everyone out first. Never put water on an electrical fire.</p><h2>Burn</h2><p>Cool running water. No ice.</p></div></div><p class="do"><b>Send one person to meet the ambulance at the door.</b></p>`}},
  look(){const P=prefs();return{t:"Weekly shop check",use:"About ten minutes, once a week. New Jersey also requires a written safety plan for your program, so ask your supervisor for it.",
    h:head("Weekly shop check",esc(P.school||""))+fill(["Checked by","Date"])+LOOK.map(([t,a])=>`<div class="keep">`+table([t,"OK","What's wrong, and who I told"],a.map(x=>[`<td>${esc(x)}</td>`,"<td></td>","<td></td>"]),"look")+`</div>`).join("")
      +`<p><b>Found something broken?</b> Tag it, take it out of the shop and write it down.</p><p><b>Once a month:</b> look over every fire extinguisher and sign its tag, unless your building staff does it. Count the lockout locks and keys.</p><p><b>Once a year:</b> a service company checks the extinguishers. Read your program's safety plan again.</p><p class="sm">29 CFR 1910.157 and 1910.215. NEC 110.26. N.J.A.C. 6A:19-6.4 and 6A:26-12.5.</p>`}},
  count(){const{own,c}=roster();return{t:"Tool count",use:"Hang it on the tool cage. One student counts at the end of class, before anyone leaves. Change the list to match your tools.",edit:"shopcount",editt:"Change the list",
    h:head("Tool count",(own?esc(c.name)+"<br>":"")+"Week of ______________")+table(["Tool","Should be","Mon","Tue","Wed","Thu","Fri"],[...countRows().map(([t,q])=>[`<td>${esc(t)}</td>`,`<td>${esc(q)}</td>`,...Array(5).fill("<td></td>")]),["<td><b>Counted by</b></td>",...Array(6).fill("<td></td>")]],"count")
      +`<div class="keep"><p><b>Missing or broken</b></p>${rule(2)}</div>`}},
  marks(){const{own,c,ss}=roster(),rows=ss.length?ss.map(s=>`<td>${esc(s.name)}</td>`):Array.from({length:18},()=>"<td></td>");
    return{t:"How shop work is graded",use:"Hand out page 1 so students know what you look for. Page 2 is your score sheet for one job. Your school may set its own scale, so ask.",
      h:head("How your shop work is graded")+`<p>Every job gets five scores, from 1 to 4. I look at the same five things on a real job.</p>`+table(["","4, ready for a job","3, good","2, getting there","1, not yet"],MARKS.map(r=>r.map((x,i)=>`<td>${i?esc(x):`<b>${x}</b>`}</td>`)),"grade")
        +`<div class="keep"><h2>Your grade</h2><p>Add up the five scores. The most you can get is 20. Start at 100, and take off 3 for every point under 20.</p>`+table(["Points","20","18","15","12","10"],[["<td><b>Grade</b></td>",...[20,18,15,12,10].map(n=>`<td>${100-(20-n)*3}</td>`)]],"tight")+`</div>`
        +`<div class="keep"><h2>Safety comes first</h2><p>If I stop you for something unsafe, fix it and show me again. The job doesn't get a grade until you do.</p><h2>You can try again</h2><p>Fix what was wrong and show me. I'll score it again.</p></div>`
        +`<div class="pb"></div>`+head("Shop work scores",own?esc(c.name):"")+fill(["Job","Date"])+table(["Student",...MARKS.map(r=>r[0]),"Out of 20","Grade"],rows.map(r=>[r,...Array(7).fill("<td></td>")]),"tally")}},
  hurt(){const P=prefs();return{t:"Injury notes",use:"Look after the person first. Then write this down the same day, while it's fresh. Give it to your office and keep a copy. Your school may have its own form.",
    h:head("Injury notes",esc(P.school||""))+fill(["Name","Grade or job","Age","Date","Time","Where in the shop"])
      +`<div class="cols"><div class="keep"><h2>Who helped</h2>${boxes(["School nurse","Doctor's office","Hospital","Nobody was needed"])}</div><div class="keep"><h2>Gear they had on</h2>${boxes(["Safety glasses","Gloves","Hard hat","Other: ____________________"])}</div></div>`
      +fill(["Part of the body","Kind of injury"],true)
      +`<h2>What happened</h2><p class="sm">Only what you saw or were told. Say what they were doing, and with which tool.</p>${rule(5)}<div class="keep"><h2>What we changed so it won't happen again</h2>${rule(3)}</div>`
      +fill(["Who saw it","Family called, and when","Office told, and when","Written by, and date"],true)
      +`<div class="keep"><h2>In New Jersey</h2><p>If a doctor, physician assistant or advanced practice nurse treats it, your district has to report it to the state online within 5 working days. It asks for most of this, and always for what you changed. Tell your office the same day.</p><p class="sm">N.J.A.C. 6A:19-6.5</p></div>`}}});

const SHOPDLG={
  shopspot(){const s=prefs().spot||{};return{title:"Emergency card",go:"Save",body:SPOT.map(([k,t,h])=>inp(k,t,s[k]||"",{ph:h})).join("")+`<p class="small soft">Leave a line blank to write it in by hand.</p>`,
    save(f){put("prefs",{...prefs(),spot:Object.fromEntries(SPOT.map(([k])=>[k,f[k].trim()]))});toast("Saved")}}},
  shopcount(){return{title:"Change the tool list",go:"Save",body:inp("tools","One tool on each line, then how many",prefs().tools||countList().join("\n"),{area:1,rows:14,hint:"Clear it and save to go back to the list the app makes for your class size."}),
    save(f){put("prefs",{...prefs(),tools:lines(f.tools).join("\n")});toast("Saved")}}}};
const SHOPA={shopspot(){openDlg("shopspot");return 0},shopcount(){openDlg("shopcount");return 0}};
