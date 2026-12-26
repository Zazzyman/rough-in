/* Quick checks: a few questions for every lesson. The app shuffles the choices.
   Each one is [question, right answer, wrong answer, wrong answer, why]. */
const CHECKS={
"l-walk":[
["What shuts off power to the whole shop at once?","The shop disconnect","The light switches","The nearest breaker","Know where it is before you need it."],
["You hear the stop signal. What do you do?","Freeze right where you are","Finish the cut you're on","Run for the door","Everyone stops so the teacher can see the problem and fix it."],
["Your partner is being shocked. What comes first?","Cut the power","Pull them away with your hands","Go find the first aid kit","If you touch them, you can become part of the path."],
["Which of these is PPE?","Safety glasses","A fire extinguisher","A first aid kit","PPE is the gear you wear."]],
"n-ppe":[
["What does Z87 on safety glasses mean?","They passed an impact test","They block the sun","They're scratch proof","Look for it on the frame or the lens."],
["Which hard hat gives no protection from shock?","Class C","Class E","Class G","Class E is tested at 20,000 volts and Class G at 2,200."],
["What do leather work gloves protect you from?","Cuts and splinters","A shock at 120 volts","A shock at any voltage","Only rubber gloves rated for the voltage protect you from a shock."],
["Why do rings and watches come off?","Metal carries current and can catch on things","The static in them can ruin a meter","They make your hands sweat on the tools","A ring across two live parts can burn a finger in an instant."]],
"n-shock":[
["When does electricity flow through you?","When you connect two places with different voltage","Any time you stand near an open panel","Only when your hands or boots are wet","Current needs a path in and a path out."],
["About how much current can lock your muscles so you can't let go?","10 milliamps","10 amps","100 amps","That's one hundredth of an amp, far less than any breaker lets through."],
["What does a 15 amp breaker protect?","The wire","The person","The lamp","A few hundredths of an amp can kill you, and the breaker would never notice."],
["Which path is the most dangerous?","One hand to the other","Thumb to finger on one hand","Elbow to wrist on one arm","Hand to hand goes right across the heart."]],
"l-dead":[
["What does live, dead, live mean?","Test the meter, test the circuit, test the meter again","Turn it off, turn it on, then turn it off again","Test three different circuits in the same panel","It proves the meter worked before and after it read zero."],
["Who keeps the key to your lock?","You do","Your partner","Whoever is in charge","One person, one lock, one key."],
["The label says KITCHEN and that breaker is off. Is the kitchen dead?","You don't know until you test","Yes, the label says so","Yes, if the lights are out","Labels are wrong all the time."],
["Which tests do you make at the circuit?","Hot to neutral, hot to ground, neutral to ground","Hot to neutral, three times to be sure","Hot to ground on both sides of the box","Missing one of the three can hide a live wire."]],
"n-ladder":[
["A ladder touches the wall 16 feet up. How far out do the feet go?","4 feet","2 feet","8 feet","One foot out for every four feet up."],
["You're working near electricity. Which ladder do you use?","Fiberglass","Aluminum","Either one","Aluminum carries current."],
["How far past the roof edge should a ladder stick up?","3 feet","1 foot","Level with the edge","It gives you something to hold as you step off."],
["You can't quite reach. What do you do?","Climb down and move the ladder","Lean out a little more","Stand on the top step","Keep your belt buckle between the rails."]],
"n-lift":[
["What do you do before you lift a box?","Tip a corner to feel the weight","Lift it fast to get it over with","Hold your breath","If the corner feels heavy, get help or a cart."],
["How do you turn while you're holding something heavy?","Move your feet","Twist at the waist","Lean back","Twisting under a load is how backs get hurt."],
["Where does the load belong while you carry it?","Close to your body","At arm's length","Up on one shoulder","The farther out it is, the harder it pulls on your back."],
["What's the most the federal guide says one person should lift, in perfect conditions?","51 pounds","100 pounds","150 pounds","Most real lifts aren't perfect, so the safe number is usually lower."]],
"n-emerg":[
["What do you never use on an electrical fire?","Water","A Class C extinguisher","The disconnect","Water carries current and can shock you."],
["Where do you aim an extinguisher?","At the base of the fire","At the top of the flames","At the smoke","Pull, aim, squeeze, sweep. The base is what's burning."],
["Someone got a shock but says they feel fine. What now?","Get them checked anyway","Let them go back to work","Have them sit for five minutes","A shock can do harm inside that nobody can see."],
["Someone has a deep cut. What's first?","Press hard with a clean cloth","Look for a bandage that fits","Walk them to the office","Pressure slows the bleeding. Don't let up to look."]],
"n-tools":[
["Which tool twists wires together and cuts cable?","Lineman's pliers","A nut driver","Pump pliers","Many electricians call them Kleins."],
["You strip a 12 gauge wire in the 14 gauge hole. What happens?","It nicks the copper","The insulation stays on","Nothing, either hole works","The 14 hole is smaller, so it bites into the wire."],
["When do a tool's grips protect you from shock?","Only when the tool is marked 1000 V","Always, if they're rubber","When they're clean and dry","Ordinary grips are for comfort."],
["Which way do you cut with a knife?","Away from your body and your other hand","Toward you, slowly","Whichever way is easier","Knives slip."]],
"n-tape":[
["Which is the same as 1/2 inch?","8/16","6/16","10/16","Half of 16 is 8."],
["What mark is 1/16 past 3/4?","13/16","11/16","7/8","3/4 is 12/16. One more is 13/16."],
["How far apart are most wall studs, center to center?","16 inches","12 inches","20 inches","Most tapes mark every 16 inches for you."],
["The hook on your tape slides a little. Why?","It's made that way","It's worn out","It needs to be bent back","It moves by its own thickness, so inside and outside measurements both come out right."]],
"n-level":[
["What does plumb mean?","Straight up and down","Flat from side to side","Square at the corner","Level is side to side. Plumb is up and down."],
["How do you check a level?","Turn it end for end on the same spot","Shake it and look again","Hold it up to the ceiling","It should read the same both ways."],
["Why carry one level line across a wall for a row of boxes?","The floor may slope","It uses less chalk","The code requires a laser","Measuring up from a sloped floor gives you a sloped row."],
["How do you snap a clean chalk line?","Pull it tight, lift it straight out, let go once","Pull it tight, lift it sideways, let go once","Leave it loose and snap it two or three times","More than one snap leaves a fat, blurry line."]],
"n-math":[
["What is 3/8 + 1/4?","5/8","4/12","4/8","1/4 is 2/8, and 3/8 + 2/8 is 5/8."],
["What is half of 7/8?","7/16","3/4","14/16","To halve a fraction, double the bottom."],
["How many inches is 6 feet 5 inches?","77","65","72","6 × 12 is 72, plus 5."],
["A drawing says 4.5 feet. How long is that?","4 feet 6 inches","4 feet 5 inches","4 feet 50 inches","Half a foot is 6 inches."]],
"n-parts":[
["What joins two pieces of pipe?","A coupling","A connector","A strap","A connector goes to a box."],
["Which cable is made to be buried in a yard?","UF","NM","Data cable","NM is for dry places inside."],
["What does a mud ring do?","Brings a metal box flush with the wall","Keeps mud out of the box","Holds pipe to the wall","It fills the space the drywall takes up."],
["You're running EMT outside. Which fitting?","Raintight compression","Indoor set-screw","Any fitting, with tape","The label has to say it's for wet places."]],
"n-label":[
["What does a UL or ETL mark tell you?","A lab tested that kind of part","The part was made this year","The part works on any voltage","It's the first thing an inspector looks for."],
["The instructions and your habit don't match. Which wins?","The instructions","Your habit","Whichever is faster","The code says to follow them for a listed part."],
["A light is marked for dry places only. Where can it go?","A hallway ceiling","A shower ceiling","An open porch","Water gets into it anywhere else."],
["You find a breaker with no label at all. What do you do?","Leave it out of the job","Use it on a small circuit","Test it once, then use it","You can't tell what it's rated for."]],
"n-power":[
["What do you do before you change a bit?","Take the battery out","Put gloves on","Hold the trigger lightly","A drill can't start with no battery in it."],
["Why no gloves near a spinning bit?","The bit can grab the glove and your hand","Gloves make the drill too hot","Gloves slip off","It happens faster than you can let go."],
["Which tool is made for driving screws?","An impact driver","A hammer drill","A reciprocating saw","It hammers as it turns, so the bit stays in the screw."],
["How do you drill steel?","Slowly, with a drop of oil","As fast as it goes","Fast, with no pressure","Speed burns up the bit."]],
"n-cords":[
["Which cord has the thickest wire?","12 gauge","14 gauge","16 gauge","A smaller gauge number means a thicker wire."],
["A cord's jacket is cut, but the saw still runs. What do you do?","Unplug it, tag it and take it out of use","Wrap it in tape","Use it for light work only","Tape doesn't make a cord safe."],
["What do you plug in to first on a job site?","A GFCI","Another extension cord","The closest light fixture","It shuts off if current starts leaking through a person."],
["Which one is allowed for an extension cord?","Laid flat and protected in a doorway","Stapled along a stud","Run through a hole in the wall","A cord is temporary. It can't take the place of permanent wiring."]],
"n-anchor":[
["What's the best thing to screw into?","A stud","Drywall","A ceiling tile","Hit the framing whenever you can."],
["What does a toggle bolt do?","Opens behind the drywall and spreads the load","Cuts its own threads in concrete","Holds two studs together","It's for hollow walls."],
["What size hole does a concrete screw need?","The size printed on the package","As wide as the threads","Whatever bit is in the drill","Too big and it won't grab."],
["Can you strap pipe to the ceiling grid?","No. Fasten it to the building","Yes, if the pipe is light","Yes, with extra tie wire","The grid holds tiles, not wiring."]],
"n-volts":[
["Which one is the push?","Volts","Amps","Ohms","Volts push, amps flow, ohms slow it down."],
["12 volts across 4 ohms. How many amps?","3","48","8","Amps = volts ÷ ohms."],
["Resistance goes up and voltage stays the same. What does the current do?","It goes down","It goes up","It stays the same","More resistance, less flow."],
["2 amps flow through 10 ohms. How many volts?","20","5","12","Volts = amps × ohms."]],
"n-circuit":[
["What does an open circuit mean?","There's a gap, so nothing flows","The loop is complete","Current is skipping the load","Open means off."],
["Which one trips a breaker right away?","A short","An open switch","A burned-out bulb","A short has almost nothing to limit the current."],
["What does a lamp need to light?","A complete loop from the source and back","One wire from the battery","An open switch","No way back, no current."],
["A wire in your battery circuit gets hot. What do you do?","Disconnect it","Wait for it to cool down","Add another battery","A hot wire means you made a short."]],
"n-series":[
["One bulb dies and the whole string goes out. How is it wired?","In series","In parallel","With no ground","There was one path, and it broke."],
["How are the receptacles in a house wired?","In parallel","In series","One wire each","Each one gets the full 120 volts."],
["Two matching lamps in series on 12 volts. How many volts does each one get?","6","12","24","In series they share it."],
["How is a switch wired with the light it controls?","In series","In parallel","It isn't connected","All the current for the light goes through the switch."]],
"l-meter":[
["Where does the black lead go?","COM","V Ω","A","Red goes in V Ω."],
["When can you measure ohms?","Only with the power off","Any time","Only with the power on","Power on the circuit gives a wrong reading and can ruin the meter."],
["On ohms, your meter reads OL. What does that mean?","There's no path","There's zero resistance","The circuit is safe to touch","OL means open. It doesn't prove anything is dead."],
["You need to read a wall outlet. Which setting?","AC volts","DC volts","Ohms","Batteries are DC. Buildings are AC."]],
"l-ohm":[
["How do you find amps?","Watts ÷ volts","Volts ÷ watts","Watts × volts","1,200 watts ÷ 120 volts is 10 amps."],
["A 600 watt load at 120 volts. How many amps?","5","20","720","600 ÷ 120."],
["A load runs for 3 hours or more on a 20 amp circuit. What's the most it can pull?","16 amps","20 amps","24 amps","80 percent of 20 is 16."],
["Same watts, but at 240 volts instead of 120. What happens to the amps?","They're cut in half","They double","They stay the same","That's why big loads use 240."]],
"n-split":[
["In a house, hot to neutral is how many volts?","120","240","0","Either hot to neutral reads 120."],
["One hot leg to the other is how many volts?","240","120","480","Dryers, ranges and water heaters use both legs."],
["You test between two hots and read zero. Are they dead?","Not for sure. Test each one to neutral and ground","Yes. Zero between them means both are off","Yes, as long as the breaker is marked off","They could both be on the same leg."],
["What kind of power does a battery give?","DC","AC","Both","DC goes one way. AC goes back and forth."]],
"n-magnet":[
["What happens when current flows through a coil of wire?","It becomes a magnet","It makes its own power","It turns into a battery","Stop the current and the magnetism stops too."],
["How do you make a nail magnet stronger?","Add more turns of wire","Use fewer turns","Use a longer nail with no wire","More turns or more current makes a stronger magnet."],
["The output side of a transformer has half as many turns as the input. What happens to the voltage?","It's cut in half","It doubles","It stays the same","Volts follow the turns."],
["Which kind of power does a transformer need?","AC","DC from a battery","Either one","The magnetism has to keep changing for the second coil to pick it up."]],
"n-wire":[
["What's the biggest breaker for 14 gauge copper in a house?","15 amps","20 amps","30 amps","14 goes with 15, 12 with 20, 10 with 30."],
["Which wire is the thickest?","10 gauge","12 gauge","14 gauge","The smaller the number, the bigger the wire."],
["What is a white wire usually?","The neutral","The ground","The switched hot","Usually. In a switch loop it can be hot."],
["What proves a wire is dead?","A meter you just checked","Its color","The label on the panel","Color is a clue. The meter is the proof."]],
"n-drop":[
["What causes voltage drop?","The resistance of the wire","A breaker that's too small","Too many wire nuts","Every foot of wire uses up a little voltage."],
["Why is there a 2 in the voltage drop formula?","Current goes out and back","There are two breakers","The voltage is doubled","A 100 foot run has 200 feet of wire in the path."],
["How do you fix a run that loses too much voltage?","Use bigger wire","Use a bigger breaker","Use a longer cord","A bigger breaker would leave the wire without protection."],
["What does the code book suggest for a branch circuit?","About 3 percent or less","About 10 percent or less","No drop at all","It's a suggestion in a note, but it's a good target."]],
"n-spacing":[
["Along a bedroom wall, how far can any spot be from a receptacle?","6 feet","10 feet","12 feet","That makes them 12 feet apart at the most."],
["What's the smallest wall space that needs a receptacle?","2 feet wide","4 feet wide","6 feet wide","Anything 2 feet or wider counts."],
["How far apart can receptacles be along a kitchen counter?","4 feet","6 feet","12 feet","No spot along the counter can be more than 2 feet away."],
["How close to the bathroom sink does a receptacle have to be?","Within 3 feet","Within 6 feet","Within 10 feet","It also needs GFCI protection."]],
"l-boxes":[
["How far can any spot along a wall be from a receptacle?","6 feet","12 feet","3 feet","So two receptacles can be up to 12 feet apart."],
["The wall gets 1/2 inch drywall. How far does the box stick out past the stud?","1/2 inch","It's even with the stud","1 inch","Then the front sits flush with the finished wall."],
["Which side of the door does the switch go on?","The handle side","The hinge side","Either side","Nobody should reach behind an open door."],
["How do you get two boxes to the same height?","Measure from the floor to the same point on each","Measure to the top of one and the bottom of the other","Line them up by eye","Pick top or bottom and stay with it."]],
"l-nm":[
["A yellow jacket usually means what size?","12 gauge","14 gauge","10 gauge","White 14, yellow 12, orange 10. Read the print to be sure."],
["Your hole is 1 inch from the edge of the stud. What does it need?","A nail plate","Nothing","An extra staple","Closer than 1-1/4 inch, a screw can reach the cable."],
["How close to a single-gang plastic box does the first staple go?","Within 8 inches","Within 2 feet","Within 4-1/2 feet","After that, at least every 4-1/2 feet."],
["How tight should a staple be?","Snug","Tight enough to dent the jacket","Loose enough to slide","A crushed cable can short or arc later."]],
"l-makeup":[
["Which wires do you splice first?","The grounds","The hots","The neutrals","Grounds, neutrals, hots."],
["How do you check a splice?","Tug every wire","Look at it closely","Wrap it in tape","If one pulls out, do it again."],
["You see bare copper below the wire nut. What do you do?","Take it apart and trim the strip","Cover it with tape","Leave it if it's tight","Bare copper can touch the box or another wire."],
["Why use a pigtail for a receptacle?","If it fails, everything after it still works","It makes the box look full","It lets you use smaller wire","The circuit doesn't depend on that one device."]],
"l-fill":[
["In box fill, how many wires does one receptacle count for?","Two","One","None","Every device counts as two."],
["Three ground wires in a box count as how many?","One","Three","None","Up to four grounds count as one."],
["Two 14-2 cables and one switch in a plastic box with no clamps. How much room do you need?","14 cubic inches","7 cubic inches","20 cubic inches","4 wires + 1 for grounds + 2 for the switch is 7, times 2.00."],
["Do pigtails that stay in the box count toward box fill?","No","Yes, one each","Only the hot one","Only wires that come in from outside count."]],
"n-mc":[
["What goes between the wires and the cut end of the armor?","A plastic bushing","Electrical tape","A locknut","The cut edge is sharp enough to slice insulation."],
["Why do you ground a metal box?","So the breaker trips if a hot wire touches it","So the box can't pull loose from the wall","So the lights on it stay the same brightness","Without a ground, the box could sit there live."],
["How close to the box is the first support for MC cable?","Within 12 inches","Within 3 feet","Within 6 feet","After that, at least every 6 feet."],
["You find a nick in the insulation after the cut. What do you do?","Cut it off and start again","Wrap it in tape","Push it to the back of the box","A nick at the armor edge is where faults start."]],
"n-inspect":[
["When does the rough inspection happen?","Before the walls are closed","After the paint","After the customer moves in","Once the drywall is up, nobody can see the work."],
["In New Jersey, how early do you ask for an inspection?","At least 24 hours ahead","The same morning","A month ahead","Ask in writing. The inspector has three business days to come."],
["How much cable jacket should show inside a plastic box?","At least 1/4 inch","None","About 3 inches","It protects the wires where they pass through the box."],
["Your work fails inspection. What do you do first?","Ask which rule it is and write it down","Cover the work so it can't be seen","Call a different inspector to come look","Then fix it and ask for another inspection."]],
"n-oldwork":[
["What do you trace on the drywall?","The box, not its ears","The cover plate","The stud","If you trace the ears, the hole is too big and the box falls in."],
["What do you do before you cut a big hole?","Cut a small one and look inside","Turn the power back on to test","Knock on the wall and go by the sound","There could be wires or pipes behind the wall."],
["Why must an old-work box clamp the cable?","You can't staple inside a closed wall","It keeps out dust","It holds the cover on","The clamp is the only thing holding the cable."],
["When does the cable go into an old-work box?","Before the box goes in the wall","After the box is tight","After the cover is on","You can't reach the clamp once the box is mounted."]],
"l-recep":[
["Which wire goes on the brass screw?","The hot","The neutral","The ground","Black to brass, white to silver, bare to green."],
["Which way does the wire wrap around the screw?","Clockwise","Counterclockwise","Either way","Then tightening the screw pulls the wire in."],
["On a good receptacle, what does hot to ground read?","120","0","240","Neutral to ground reads 0."],
["How tight should the screws on a receptacle be?","The number the maker gives, with a torque screwdriver","As tight as you can turn it with a big screwdriver","Snug by hand, then backed off a quarter turn","Loose screws get hot. Overtightened ones can break."]],
"l-switch":[
["Which wire does the switch break?","The hot","The neutral","The ground","Then the light is dead when the switch is off."],
["What do you do before you wire a switch?","Draw it","Turn it on","Cut all the wire","No drawing, no wire."],
["Power comes into the switch box first. The switch is off and the light is out, but a wire at the light is still hot. What's the likely mistake?","The neutral was switched","The bulb burned out","The breaker is too big","The light stops, but the hot still reaches it. If power comes into the light box first, a hot wire there is normal."],
["In a switch loop, a white wire is used as a hot. What do you do to it?","Mark it with black or red tape","Leave it white","Connect it to ground","The next person needs to know it isn't a neutral."]],
"l-threeway":[
["What do you need to control one light from two places?","Two three-way switches","One three-way switch","Three single-pole switches","They always come in pairs."],
["How do you find the common screw?","It's a different color","It's always at the top","It's green","Its position changes from brand to brand."],
["What do you call the wires that run between the two switches?","Travelers","Commons","Home runs","One traveler is hot at a time."],
["The light only works in some positions. What's the likely mistake?","A traveler is on a common screw","The bulb is loose in its socket","The breaker is one size too small","Go back to the drawing. Don't swap wires at random."]],
"n-fourway":[
["Where does a four-way switch go?","Between the two three-ways","At each end","Next to the panel","It goes in the travelers."],
["One light, four switches. What do you need?","Two three-ways and two four-ways","Four three-ways and no four-ways","One three-way and three four-ways","Three-ways at the ends, four-ways for everything between."],
["Besides the ground, what lands on a four-way?","Only travelers","The feed and the light","The neutral and the feed","Two travelers in, two travelers out."],
["What does a four-way do when you flip it?","Passes the travelers straight through or crosses them","Connects the common to one traveler or the other","Opens the hot and the neutral at the same time","Either way, both travelers stay connected."]],
"n-half":[
["Which tab do you break to switch half a receptacle?","The one on the brass side","The one on the silver side","Both of them","The brass side is hot. The halves still share a neutral."],
["You forgot to break the tab. What happens?","Both halves stay on all the time","Neither half works","The breaker trips right away","The tab joins the switched half to the half that's always hot."],
["In a 14-3 cable from the switch, which wire is usually the switched one?","Red","White","Bare","Black stays hot, white is neutral and red goes through the switch."],
["Which room still needs a real switched light?","The bathroom","The bedroom","The living room","A switched receptacle can't take the place of a light in a kitchen, bathroom or laundry."]],
"n-dimmer":[
["LED lamps flicker on a new dimmer. What's the likely cause?","The lamps and the dimmer don't match","The breaker is too small","The wire is too thick","Both have to be made for LED dimming."],
["What do most smart switches need that an old switch didn't?","A neutral","A second ground","A bigger breaker","The switch needs a little power for itself, all the time."],
["Can a regular dimmer control a receptacle?","No","Yes, if it's 20 amps","Yes, for a lamp","Someone could plug in a tool or a heater."],
["Six 12 watt LED lights are on one dimmer. How many watts is that?","72","18","120","6 × 12 = 72. Check it against the LED rating."]],
"l-gfci":[
["How much leaking current trips a GFCI?","About 5 thousandths of an amp","About 5 tenths of an amp","About 15 or 20 amps","It trips long before a breaker would."],
["Which side do the wires from the panel go on?","LINE","LOAD","Either side","LINE is the feed."],
["What do the LOAD screws protect?","The receptacles after it","The receptacles before it","The panel","Press TEST and check that they all go dead."],
["What does a GFCI protect against?","Shock","Overloaded wire","Loose screws","It compares what goes out with what comes back."]],
"n-light":[
["What holds up a light?","The box or the framing","The wires and wire nuts","The drywall around it","Wires never carry weight."],
["On a lampholder, which wire goes to the metal screw shell?","The neutral","The hot","The ground","Then nobody touches a hot shell when they change a bulb."],
["What does a ceiling fan need?","A box rated for a fan","Any ceiling box","Two toggle bolts","A fan is heavy, and it moves."],
["You're hanging a light. Which wire do you connect first?","The ground","The hot","The neutral","Ground, neutral, hot."]],
"n-fan":[
["What must the box for a ceiling fan say?","That it's made for fans","That it's waterproof","That it's fire rated for two hours","A light box can shake loose under a fan."],
["Why is a fan harder on a box than a light of the same weight?","It moves and shakes","It uses more voltage","It gets hotter","It pulls and twists for years."],
["You're hanging a ceiling fan. Which wire do you connect first?","The ground","The hot","The blue one","Ground, then neutral, then the hots."],
["The fan wobbles. What do you check first?","The blade screws","The breaker","The paint","Loose or uneven blades cause most wobbles."]],
"n-240":[
["On a dryer receptacle, what does hot to hot read?","240 volts","120 volts","0 volts","Each hot to neutral reads 120."],
["What breaker does a 30 amp dryer need?","A 30 amp two-pole","A 30 amp single-pole","A 20 amp two-pole","It opens both hots at once. New dryer circuits need GFCI protection too."],
["What goes on the terminal marked W?","The neutral","A hot","The ground","X and Y are hot. G is ground."],
["What does the R in 14-30R stand for?","Receptacle","Range","Red","The plug that fits it is a 14-30P."]],
"n-low":[
["Where do smoke alarms go?","In every bedroom, outside the bedrooms and on every level","In the kitchen, in the garage and by the front door","In the hall on each level, but not in the bedrooms","And when one sounds, they all sound."],
["Can data cable share an open box with 120 volt wiring?","No","Yes","Yes, if you tape it","Keep power and low voltage apart."],
["How far do you untwist data pairs?","As little as you can","About 6 inches","All the way to the jacket","The twist is what keeps the signal clean."],
["One hardwired smoke alarm goes off. What should the others do?","Sound too","Stay quiet","Turn off","The extra wire ties them together."]],
"n-bath":[
["How close to a bathroom sink does a receptacle have to be?","Within 3 feet","Within 6 feet","Within 12 feet","Measured from the edge of the sink."],
["What size circuit feeds bathroom receptacles?","20 amps","15 amps","30 amps","A hair dryer alone can pull 15."],
["Can you hang a paddle fan right over a bathtub?","No, it needs 8 feet of height or 3 feet to the side","Yes, if it has a switch by the door","Yes, once it's on a GFCI circuit","Someone standing in the tub could reach it."],
["The bathroom circuit also feeds a second bathroom. What can be on it?","Receptacles only","The lights and fan in both","A heater in one of them","Only a circuit for one bathroom can do more."]],
"n-kitchen":[
["How many 20 amp circuits does a kitchen need for its counters?","At least two","One","At least five","Toasters and coffee makers pull a lot."],
["What can't go on a kitchen counter circuit?","The ceiling lights","The dining room receptacles","The pantry receptacle","Keep the lights on a different one."],
["You're wiring an island and the owner wants a receptacle. Where can it go?","On or above the counter","On the side, a foot below the top","Inside a drawer by the sink","A cord hanging off the side can pull a hot pot onto a child."],
["Which kitchen receptacles need GFCI protection?","All of them","Only the ones by the sink","None if there's AFCI","That's new in the 2023 code."]],
"n-outside":[
["What does WR on a receptacle mean?","It's made for sun, cold and rain","It's made for a workroom","It's wired in reverse","Outside receptacles have to be marked WR."],
["Which cover does an outside receptacle need where rain can hit it?","One that keeps rain out with a cord plugged in","A flat metal plate with a gasket","A flap that shuts once the cord is out","Cords stay plugged in outside for days."],
["Where do you leave a gap in the sealant around an outside box?","At the bottom","At the top","Nowhere","Water needs a way out."],
["How many outside receptacles does a house need at ground level?","One in front and one in back","One anywhere","One on each corner","Decks and porches need their own too."]],
"n-bell":[
["What does a doorbell transformer do?","Turns 120 volts into about 16","Turns 16 volts into 120","Stores power for the chime","The button and chime run on the low side."],
["On a thermostat, what is R?","The 24 volt power","The return air fan","The ground wire","W is heat, Y is cooling, G is the fan."],
["Where can doorbell wire never go?","In a box with power wires","Through a stud","Near the front door","If they touch, the button could be live at 120."],
["A smart thermostat keeps losing power. What's often missing?","The C wire","A bigger breaker","A ground rod","C gives it power all the time."]],
"n-finish":[
["When is a plate on right?","Flush, straight and snug","As tight as it will go","Once the paint is dry","Too tight and it cracks."],
["How do you check a GFCI when the room is finished?","Press TEST and see what goes dead","Look for the green light","Plug in a lamp and leave it","Everything after it should go dead too."],
["What can a plug tester miss?","A neutral and ground joined in the box","An open hot wire","A hot and neutral swapped","Use a meter and look in the box."],
["The hole in the drywall is 1/2 inch bigger than the box. What now?","Fill the gap","Use a bigger plate and leave it","Nothing, the plate hides it","1/8 inch is the most the code allows."]],
"p-room":[
["What has to happen before devices go in?","The rough-in inspection","The power gets turned on","The final test","Once it's covered, nobody can see the mistakes."],
["What comes right after layout?","Setting boxes","Putting in devices","Testing","Layout, boxes, cable, make-up, inspection, devices, test."],
["Who hands out the jobs on a crew?","The foreman","Whoever works fastest","The inspector","The foreman makes sure everyone has something to do."]],
"n-service":[
["The main breaker is off. What's still live?","The wires coming in from the meter","The branch circuit breakers","Nothing in the whole panel","The main can't shut off what feeds it."],
["Who shuts off the wires from the street to the meter?","The power company","The homeowner","The newest helper","Call them before any work on the service."],
["Coming from the street, what does power reach first?","The transformer","The meter","The main breaker","Transformer, meter, main breaker, branch breakers, loads."],
["What does the electric meter on a house do?","Measures how much energy is used","Trips when there's a short","Lowers the voltage","The transformer lowers the voltage. The breaker trips."]],
"n-panel":[
["Where does the black wire of a new circuit land?","On the breaker","On the neutral bar","On the ground bar","White to the neutral bar, bare to the ground bar."],
["How many neutrals go under one screw?","One","Two","As many as fit","Two under one screw can work loose."],
["How deep is the clear space in front of a panel?","At least 3 feet","At least 1 foot","At least 6 feet","Nobody stores boxes there."],
["Which panel label is best?","Kitchen counter, left of sink","Plugs on the first floor","Kitchen and other things","Write it for someone who has never seen the building."]],
"n-breaker":[
["A breaker trips after about ten minutes. What kind of fault is that?","An overload","A short","An open","A short trips it right away."],
["Which device catches sparking in a damaged wire?","An AFCI","A GFCI","A plain breaker","A is for arc. It helps prevent fires."],
["A breaker keeps tripping. Can you put in a bigger one?","No. Find out why it trips","Yes, one size up","Yes, for a day or two","A bigger breaker lets the wire overheat."],
["How do you reset a tripped breaker?","All the way off, then on","Push it toward on","Flip it back and forth fast","Reset it once. If it trips again, find the reason."]],
"n-ground":[
["What is the ground wire for?","It gives fault current a way back so the breaker trips","It carries the same current as the hot every day","It sends extra electricity down into the dirt","On a normal day it carries nothing."],
["Can a ground rod by itself trip a breaker?","No. Dirt has too much resistance","Yes, every time","Only for a 20 amp breaker","120 volts through 25 ohms is under 5 amps."],
["Where do neutral and ground connect to each other?","At the main service only","In every panel","At every receptacle","Anywhere else puts everyday current on the grounds."],
["What does bonding mean?","Joining metal parts so they stay at the same voltage","Driving a rod so power can drain into the earth","Twisting two hots together under one wire nut","Then you can't get a shock between two pieces of metal."]],
"n-shared":[
["Leg A carries 10 amps and leg B carries 6. What does the shared neutral carry?","4 amps","16 amps","10 amps","Opposite legs: the neutral carries the difference."],
["Both hots are on the same leg by mistake, at 10 and 6 amps. What does the neutral carry?","16 amps","4 amps","0 amps","Same leg: it carries the total and can overheat."],
["Two circuits share one neutral. How should their breakers open?","Together","One at a time","It doesn't matter","Otherwise one hot is still live in the box."],
["How do you connect a shared neutral at a receptacle?","With a pigtail","Through the two silver screws","On the green screw","Taking out the receptacle must not open the neutral."]],
"n-surge":[
["What does a surge protector do when the voltage jumps?","Sends the extra to ground","Turns off the main breaker","Stores it for later","That's why it needs good grounding."],
["Where does a whole-house surge protector go?","In the service equipment or next to it","At the last receptacle on a circuit","Behind the TV and computer","It protects everything after it."],
["How should its wires look?","Short and straight","Long, with a neat coil","Wrapped around the neutral bar","Extra length makes it work worse."],
["The light on a surge protector is off and its breaker is on. What do you do?","Replace it","Press the light to reset it","Wait for the next storm","They wear out."]],
"n-load":[
["1,800 square feet at 3 volt-amps each. How much general lighting load?","5,400 volt-amps","600 volt-amps","1,803 volt-amps","Square feet × 3."],
["The math says 3.1 circuits. How many do you run?","4","3","2","Always round up."],
["Where does a 240 volt load count?","On both legs","On leg A only","On neither leg","It uses both hots."],
["Why balance the two legs?","So neither one is overloaded","So the lights match","So the meter runs slower","Keep the two totals close."]],
"n-ev":[
["A charger pulls 40 amps. What breaker does it need?","50 amps","40 amps","30 amps","It runs for hours, so multiply by 1.25."],
["What else can be on the charger's circuit?","Nothing","The garage lights","The door opener","It gets a circuit of its own."],
["What does a plug-in charger's receptacle need?","GFCI protection","A dimmer","A pull chain","The code requires it for car charging receptacles."],
["What makes a load continuous?","It stays on for three hours or more","It's wired to its own breaker","It uses 240 volts instead of 120","The breaker and wire heat up over time, so they need extra room."]],
"n-backup":[
["What is backfeed?","Power going from a house out to the lines","Power coming back on after a storm","Fuel going back into a generator","It can kill someone working on the lines."],
["What does an interlock do?","Lets only one source be on at a time","Makes the generator quieter","Adds more circuits","The main and the generator breaker can never both be on."],
["What's the first step when you switch to the generator?","Turn the main breaker off","Turn every load on","Plug in the dryer","Then turn on the generator breaker, and add one load at a time."],
["Where does a portable generator run?","Outside, at least 20 feet from the house","In the garage, with the big door open","On the porch, right under a window","Carbon monoxide has no smell, and it kills."]],
"n-solar":[
["When does a solar panel make voltage?","Whenever light hits it","Only when the inverter is on","Only at noon","You can't switch the sun off."],
["What does the inverter do?","Turns DC into AC","Stores power for the night","Raises the roof voltage","Panels make DC. Houses use AC."],
["Two panels are wired in series. What happens to the volts?","They add up","They stay the same","They cancel out","It works just like batteries in a flashlight."],
["What is rapid shutdown for?","Lowering the roof voltage quickly for firefighters","Stopping the panels when the battery is full","Keeping the panels from getting hot at noon","It brings the wires down to a safer voltage within 30 seconds."]],
"l-stub":[
["You need a 12 inch stub and your bender takes up 5. Where's the mark?","7 inches from the end","17 inches from the end","12 inches from the end","Height minus take-up."],
["What does most of the bending?","Your foot","Your arms","The weight of the pipe","No weight on the foot makes a kink."],
["Why do you ream the cut end?","So the edge won't cut the wire","To make the pipe longer","To make it easier to bend","A sharp edge strips insulation during the pull."],
["What is EMT?","Thin-wall steel pipe","Gray plastic pipe","Flexible armored cable","You'll bend a lot of it."]],
"l-offset":[
["A 5 inch offset with 30° bends. How far apart are the marks?","10 inches","5 inches","15 inches","At 30° you multiply by 2."],
["At 30°, how much does the pipe shrink for each inch of offset?","1/4 inch","1/2 inch","1 inch","A 4 inch offset shrinks 1 inch."],
["What's a dogleg?","Two bends that don't line up","Two bends with the same angle","One bend made past 90°","Draw a line down the pipe and keep it in line."],
["What's the most bend you can have between pull points?","360°","180°","720°","More than that and the wire won't pull."]],
"n-saddle":[
["In a three-point saddle, how big is the center bend?","45°","90°","22-1/2°","The two outside bends are half of it."],
["A three-point saddle has a 45° bend in the center. How big is each outside bend?","22-1/2°","45°","30°","Two of them add up to the center bend."],
["The obstacle is 2 inches high. How far are the outside marks from the center?","5 inches","2 inches","10 inches","2-1/2 times the height."],
["How many of your 360 degrees does a 45° three-point saddle use?","90","45","180","45 + 22-1/2 + 22-1/2."]],
"n-strut":[
["How close to a box must EMT be supported?","Within 3 feet","Within 6 feet","Within 10 feet","After that, at least every 10 feet."],
["What goes on each rod of a trapeze?","A nut and washer above and below the strut","One nut on the bottom, turned hand tight","A wire nut to cover the sharp end","The top nut keeps the strut from lifting."],
["What can you hang a trapeze from?","The building, with the right anchor or clamp","A sprinkler pipe, if it feels solid","The wires that hold the ceiling grid","Other systems aren't made to hold your pipe."],
["Why thread a nut on before cutting the rod?","Backing it off cleans up the threads","It keeps the rod cool","It makes the cut square","Otherwise the nut may not start on the cut end."]],
"n-cfill":[
["You're pulling three or more wires. How full can the pipe be?","40 percent","75 percent","100 percent","The rest is room for heat and for pulling."],
["How many 12 gauge THHN wires fit in 1/2 inch EMT?","9","16","4","Ten means going up to 3/4 inch."],
["Does the ground wire count toward pipe fill?","Yes","No","Only if it's green","It takes up room like any other wire."],
["Why not pack the pipe full?","Heat gets trapped and the pull damages the wire","The pipe gets too heavy","The wires aren't allowed to touch","It might fit, but it won't last."]],
"n-pull":[
["The pull gets stuck. What do you do first?","Stop and have your partner back it up a little","Keep pulling and add a second person","Cut the wire and start from the other end","Then try again with more lubricant."],
["What does a good pulling head look like?","Thin, smooth and taped","A big tight knot","Loose wires hooked over","A lump catches in the bends."],
["Where do you never push a steel fish tape?","Toward a live panel","Around a 90","Into an empty box","Steel carries current right back to your hands."],
["How do you know which wire is which at the far end?","Check each one with continuity and label it","Go by the order they came out of the pipe","Match them up by how long each one is","Label both ends before you walk away."]],
"p-pipe":[
["A run has two 90s and one offset made with 30° bends. How many degrees?","240","210","360","90 + 90 + 30 + 30."],
["How close to a box is the first strap on EMT?","Within 3 feet","Within 6 feet","Within 10 feet","After that, at least every 10 feet."],
["What comes before the first bend?","A sketch","Pulling the wire","Strapping the pipe","Add up the degrees on paper first."]],
"n-pvc":[
["Who do you call before you dig?","811","911","The hardware store","It's free, and they mark the buried lines. In New Jersey, call at least 3 business days ahead."],
["How deep does UF cable usually go?","24 inches","6 inches","3 inches","PVC is 18 and rigid steel is 6."],
["Besides the circuit wires, what always goes in plastic pipe?","A ground wire","A second neutral","A pull string","Plastic can't carry fault current."],
["How do you join PVC pipe?","Cement both pieces, push and twist","Thread both ends and screw them in","Warm both ends until they melt together","Hold it a few seconds so it doesn't push back out."]],
"n-flex":[
["Which flexible pipe goes outside to an air conditioner?","Liquidtight","Bare flexible metal","Either one","Its plastic jacket keeps the water out."],
["Why use flex at a motor?","It soaks up the shaking","It's stronger than pipe","It makes the motor faster","Hard pipe would work loose."],
["How close to the box do you strap flex?","Within 12 inches","Within 3 feet","Within 6 feet","Then every 4-1/2 feet."],
["What do you always pull through flex?","A ground wire","A spare neutral","A string of lights","Don't count on the metal spiral alone."]],
"n-three":[
["How many hot legs does three-phase power have?","Three","Two","One","A house has two."],
["Brown, orange and yellow wires. What should you expect to neutral?","277 volts","120 volts","208 volts","And 480 between hots."],
["Which colors usually go with 120/208?","Black, red, blue","Brown, orange, yellow","White, gray, green","Read the label and test anyway."],
["You open a box and see brown, orange and yellow. What do you do?","Stop and get your lead","Test it yourself","Start splicing","277 and 480 give no second chances."]],
"n-grid":[
["What holds a lay-in light to the ceiling?","Clips or screws fastened to the grid","Its own weight","The tiles next to it","If the grid moves, a loose light can fall."],
["Can cable lie on the ceiling tiles?","No, it needs its own support","Yes, if it's short","Yes, if it's low voltage","The ceiling only holds itself up."],
["How long can a whip to a ceiling light be without straps?","6 feet","10 feet","25 feet","Longer than that and it needs support."],
["How long must an exit sign run on its battery?","90 minutes","10 minutes","24 hours","It gets a short test every month and a full test every year."]],
"n-motor":[
["What is a stop button when nobody is touching it?","Closed","Open","Either one","Pressing it opens the circuit and drops the motor out."],
["Where does the holding contact go?","Around the start button","Around the stop button","Across the motor","It keeps the coil on after you let go."],
["A motor has start and stop buttons and a holding contact. The power goes out, then comes back. What does the motor do?","Waits for someone to press start","Starts again as soon as power is back","Starts by itself after a short wait","The contactor dropped out, so the holding contact is open. Other motors can restart by themselves, so lock them out."],
["What is a contactor?","A switch that a coil pulls closed","A fuse made for starting motors","A meter that reads motor amps","A small current controls a big one."]],
"n-print":[
["What does S3 mean on a plan?","A three-way switch","Switch number 3","Three switches in one box","Look for its partner."],
["At 1/4 inch to a foot, how long is 2 inches on paper?","8 feet","4 feet","2 feet","There are eight quarters in 2 inches."],
["A curved line ends in an arrow with a number. What is it?","A home run to the panel","The way out of the building","The side that faces north","The number is the circuit."],
["You see a symbol you don't know. What do you do?","Check the legend","Guess from its shape","Skip it","Symbols change from one company to the next."]],
"n-count":[
["What keeps you from counting a symbol twice?","Highlighting each one as you count it","Counting the whole sheet twice, fast","Starting from a new corner each time","Do one kind of symbol at a time."],
["How much extra cable do you add?","10 to 15 percent","None","About double","It covers waste and the tails in each box."],
["You measured 200 feet. What is that with 15 percent extra?","230 feet","215 feet","300 feet","15 percent of 200 is 30."],
["What gets forgotten most?","The ups and downs to each box","The panel and its breakers","The lights in the main room","A plan is flat. The wall isn't."]],
"n-code":[
["Where do you start when you look something up?","The index","Page one","The last chapter","Think of the word the book would use."],
["What does \"shall\" mean in the code?","You have to","You might want to","It's up to you","It's a rule, not a tip."],
["Which article covers grounding?","250","314","210","314 is boxes. 210 is branch circuits."],
["Who has the final say on a job?","The inspector","The supply house","Whoever has worked longest","In New Jersey, that's the electrical subcode official."]],
"n-sched":[
["In most panels, where are the even-numbered circuits?","Down the right side","Down the left side","Across the top","Odds left, evens right."],
["How do you kill a whole subpanel?","Lock out the breaker that feeds it","Turn off its biggest breaker","Unplug everything","Then test it."],
["What does a one-line diagram show?","What feeds what","Where the studs are","How to bend the pipe","Start at the load and work back."],
["The schedule says circuit 9 is the office. Is that proof?","No. Test it","Yes","Yes, if it's typed","Someone may have moved a wire and never written it down."]],
"l-fault":[
["What's the first step in finding a fault?","Ask what it's doing and what changed","Replace the part that fails most often","Open the panel and look for a tripped one","Half the answer is often in the question."],
["Why test the middle of a circuit first?","One test rules out half of it","It's the easiest to reach","Faults are always in the middle","Then split what's left in half again."],
["You fixed it. What's left?","Prove that it works","Nothing","Replace the breaker too","Test it the same way you found it."],
["Why write down every reading?","So you don't guess or test the same thing twice","So you can charge for each test you made","Because the meter loses them when it's off","It also lets someone else pick up where you stopped."]],
"n-trip":[
["A breaker trips the instant you reset it. What's likely?","A short or a ground fault","Too many lamps turned on","A cover plate left loose","An overload usually takes a while."],
["A breaker tripped. What do you do before you reset it?","Unplug everything on the circuit","Put in the next bigger breaker","Hold it on for a few seconds","Then you can tell the wiring from what's plugged in."],
["Hot to neutral reads near zero ohms with everything unplugged. What is it?","A short in the wiring","A good circuit","A dead meter","With nothing connected, it should read open."],
["What's wrong with putting in a bigger breaker?","The wire could overheat and burn","The lights would get too bright","The breaker would trip more often","The breaker is there to protect the wire."]],
"n-open":[
["Hot to ground reads 120. Hot to neutral reads almost nothing. What's open?","The neutral","The hot","The ground","The hot is fine. The way back is broken."],
["What do brown marks and melted plastic tell you?","A loose connection got hot","The device is new","The voltage was too low","Loose means resistance, and resistance makes heat."],
["All over a house, some lights are too bright and others dim. What do you do?","Turn off the main and call the power company","Change the bulbs that are too bright","Reset every GFCI and wait an hour","It can be the main neutral, and it can burn things up."],
["You only tested hot to neutral and read zero. Why isn't that enough?","The neutral could be open and the hot still live","The meter needs time to warm up","Zero is always wrong","Test to ground as well."]],
"n-dead":[
["What do you do first on a dead outlet call?","Ask the customer questions","Open the nearest box","Turn off the main breaker","When did it stop? What else is out?"],
["Three receptacles are dead and the breaker is on. What do you check first?","A tripped GFCI that feeds them","The meter outside","The wire in the walls","It could be around the corner or in another room."],
["Which two boxes are the likely spots for the fault?","The last one that works and the first dead one","The two closest to the panel","The two farthest apart","The break is somewhere between them."],
["What do you do before you leave a service call?","Test it, clean up and explain what you did","Turn the breaker off so nothing else happens","Ask for payment and leave the trash in a bag","And check the rest of the circuit."]],
"n-oldhouse":[
["What's missing from knob and tube wiring?","A ground wire","A neutral wire","Any insulation","It's just a hot and a neutral."],
["Why can't you bury knob and tube in insulation?","It needs air to stay cool","Insulation carries current","Mice would eat it","It was made to hang in open air."],
["There's no ground in the box. Which one can you put in?","A GFCI marked \"No Equipment Ground\"","A regular three-prong receptacle","A three-prong with neutral tied to ground","The GFCI still trips and protects people."],
["Why is small aluminum wire a problem?","It loosens and overheats at the screws","It carries too much current","It rusts through in a year","It takes connectors made for aluminum."]],
"n-trace":[
["Which breaker label is best?","Kitchen, counter left of the sink","Baby's room and the old office","Some plugs on the first floor","Say where it is and what it feeds."],
["What do you write next to a breaker that feeds nothing?","Spare","Nothing","Unknown","Then nobody wonders about it later."],
["What do you do before you turn a breaker off?","Ask what's on it","Take the panel cover off","Turn on the lights","It could be a freezer, a computer or medical equipment."],
["The list says a circuit is off. Is it safe to touch?","Not until you test it","Yes","Yes, if the light is out","A label is a clue. A meter is proof."]],
"l-customer":[
["What's the best way to explain a repair?","In plain words","In trade terms","As fast as you can","If they can say it back, you did it right."],
["What does a quote need?","Labor, parts and a total","Only the parts","Just a rough guess","Your time is part of the price."],
["A customer thinks the price is high. What helps most?","Calmly explain what it covers","Tell them others charge more","Take half off so they're happy","Drive time, testing, parts and insurance all cost something."],
["How do you know a customer understood you?","Ask if they have questions","Talk louder","Hand them the code book","Then wait. Give them time to think of one."]],
"n-comm":[
["Your lead gives you an order. What do you do first?","Repeat it back","Run and get it","Nod","It takes seconds and saves a trip."],
["Which message to your boss is best?","Breaker 12 won't reset. I'm in the east hall. Can you come look?","Something's wrong with a breaker over here and I don't know why","There's a problem with the job. Call me back when you get a chance","Say what, where and what you need."],
["You didn't understand. What do you say?","Can you show me once more?","Got it, I'll figure it out","Never mind, I'll ask a friend","Guessing costs more than asking."],
["When do you report a mistake?","Right away","At the end of the week","Only if someone asks","It's cheap to fix while the wall is open."]],
"n-osha":[
["What is the OSHA 10 card?","Proof of safety training","An electrical license","A job offer","It doesn't let you work alone."],
["Which is one of the four biggest killers in construction?","Falls","Sunburn","Loud noise","Falls, struck-by, electrocution and caught-in."],
["Who can teach the OSHA 10 course?","An OSHA-authorized trainer","Anyone with an OSHA 10 card","Any licensed electrician","Check before anyone pays."],
["A trench wall caves in on a worker. Which of the four is it?","Caught in or between","Struck by","Electrocution","That's why deep trenches need protection."]],
"n-resume":[
["How long should your first résumé be?","One page","Three pages","As long as you can make it","A boss reads it in under a minute."],
["Which line is best on a résumé?","Wires three-way switches","Good with my hands","Knows everything about electrical","Say something you could prove today."],
["What do you do before you list a reference?","Ask them","Tell them afterward","Nothing","You want them ready for the call."],
["Which email address belongs on a résumé?","Your first and last name","Your gamer tag and birthday","A nickname your friends use","Make a new one if you have to."]],
"n-talk":[
["When should you get to an interview?","Early","Right as it starts","A few minutes late is fine","It shows how you'll turn up for work."],
["At an interview, they ask about something you've never done. What do you say?","I haven't done that, but I'd like to learn","I've done it lots of times, no problem","Nobody ever taught me that in school","They'll find out on day one if you made it up."],
["Which is a good question to ask at an interview?","What would my first month look like?","How soon can I take time off?","Do you check up on people?","It shows you're thinking about doing the job."],
["What do you do after the interview?","Send a short thank-you the same day","Wait a month, then call them once","Call every hour until they answer","Two sentences is plenty."]],
"n-paths":[
["What is an apprentice?","Someone who's paid while they learn the trade","Someone who works for free","The person who runs the crew","It's work and classes together."],
["About how long does it take to become a journeyman?","Four or five years","Six months","Fifteen years","New Jersey asks for 8,000 hours of work and 576 hours of class."],
["What do you need before you do electrical work for pay in New Jersey?","A state license","A truck","Five years of experience","Beginners get an apprentice license or a wireman license."],
["Why keep a record of your hours?","They count toward your license","They set how much tax you pay","Your school uses them for grades","Keep your pay stubs too."]],
"n-test":[
["Solve for x: 3x + 4 = 19","5","7","15","Take away 4, then divide by 3."],
["What comes next: 3, 6, 12, 24?","48","36","30","Each one is double the last."],
["If y = 2x + 1 and x = 4, what is y?","9","7","25","2 × 4 is 8, plus 1."],
["You're stuck on a timed question. What do you do?","Skip it and come back","Stay until you get it","Stop the test","Easy points first."]],
"n-pay":[
["You work 40 hours at $20 an hour. What's your gross pay?","$800","$600","$820","Hours × rate."],
["What is gross pay?","What you earned before anything comes out","What lands in your bank","Only the overtime","Net is what you take home."],
["What do most jobs pay for hours past 40 in a week?","Time and a half","The same rate","Half pay","$18 an hour becomes $27."],
["Why keep your pay stubs?","They prove your pay and your hours","They're worth money","You have to give them back","You may need them for a license, a loan or a problem at work."]],
"n-first":[
["You're told to do something you've never been shown. What do you say?","I haven't been trained on that. Can you show me?","Sure, no problem. I'll watch a video about it first.","That's not my job. Ask somebody else to do it.","Nobody expects you to know everything."],
["Work starts at 7:00. What time do you get there?","15 minutes early","Right on time","As soon as you can","Work starts at seven. That means ready at seven."],
["You've finished and nobody's around. What do you do?","Clean, stock, or find someone and ask what's next","Sit where people can see you until you're told","Start on the panel by yourself to save time","People remember the helper who never stands around."],
["Your lead wants you to work on a live wire. What do you do?","Say you're not trained for that and ask to shut it off","Do it quickly, with one hand behind your back","Put on work gloves and stand on dry wood","Then don't do it. A good boss will back you."]],
"n-mock":[
["What do you do before you pick up a tool?","Read the work order and plan","Start with the easiest part","Clean up","Crews that skip the plan run out of material."],
["What goes in a daily log?","What got done, what's left and what you need","What went wrong and whose fault it was","How many breaks each person took that day","Tomorrow's crew should be able to start from it."],
["Who turns on the power?","Only the teacher, after checking the work","The foreman, once the crew says it's ready","Whoever finishes first, if the covers are on","That's true on every day in this shop."]],
"l-final":[
["What matters most on a job, in order?","Safe, correct, neat","Fast, neat, correct","Neat, fast, safe","Slow is fine. Skipping steps isn't."],
["What do you do before you call for power?","Test it dead","Put the cover on","Clean your area","Find a short before the breaker does."],
["What is good workmanship?","Doing it neatly and right, even where nobody will look","Finishing before the other crews, so there's time left","Making the part the customer sees look good","Someone will open that box one day."]]
};
