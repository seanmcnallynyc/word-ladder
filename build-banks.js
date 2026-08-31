/*
 * build-banks.js — one-time generator for word-banks.js
 *
 * Run:  node build-banks.js
 *
 * Takes the raw newline-separated lists below, lowercases / trims / dedupes /
 * sorts them, and writes `word-banks.js` (a plain <script> that sets
 * window.WORD_BANKS). Edit the raw lists here, re-run, commit both files.
 */

const fs = require('fs');
const path = require('path');

// ── Raw lists ───────────────────────────────────────────────────────────────
// One entry per line. Comments (# ...) and blank lines are ignored.
// Duplicates are fine — they're removed automatically.

const ROLES = `
# ── Medicine & health ──
physician
surgeon
cardiac surgeon
neurosurgeon
trauma surgeon
transplant surgeon
anesthesiologist
radiologist
pathologist
oncologist
cardiologist
neurologist
dermatologist
endocrinologist
gastroenterologist
pulmonologist
hematologist
immunologist
pediatrician
geriatrician
psychiatrist
general practitioner
emergency physician
family doctor
obstetrician
gynecologist
urologist
ophthalmologist
optometrist
orthopedist
podiatrist
allergist
nurse
registered nurse
nurse practitioner
nurse anesthetist
nurse midwife
midwife
doula
paramedic
emergency medical technician
first responder
phlebotomist
sonographer
ultrasound technician
radiographer
respiratory therapist
dialysis technician
surgical technologist
medical assistant
home health aide
orderly
hospital porter
pharmacist
pharmacy technician
dentist
orthodontist
endodontist
periodontist
oral surgeon
dental hygienist
dental technician
denturist
physical therapist
occupational therapist
speech therapist
speech-language pathologist
audiologist
hearing aid specialist
chiropractor
osteopath
acupuncturist
massage therapist
dietitian
nutritionist
diabetes educator
lactation consultant
genetic counselor
epidemiologist
medical examiner
coroner
forensic pathologist
mortician
undertaker
embalmer
funeral director
hospice nurse
palliative care physician
prosthetist
orthotist
optician
medical illustrator
veterinarian
veterinary technician
veterinary surgeon

# ── Science & research ──
biologist
marine biologist
molecular biologist
microbiologist
cell biologist
geneticist
botanist
zoologist
entomologist
ornithologist
herpetologist
ichthyologist
mammalogist
primatologist
mycologist
ecologist
marine ecologist
conservation biologist
wildlife biologist
evolutionary biologist
neuroscientist
biochemist
biophysicist
physiologist
virologist
bacteriologist
parasitologist
toxicologist
pharmacologist
chemist
organic chemist
analytical chemist
physical chemist
materials scientist
polymer scientist
physicist
astrophysicist
particle physicist
quantum physicist
plasma physicist
nuclear physicist
cosmologist
astronomer
planetary scientist
geologist
geophysicist
seismologist
volcanologist
mineralogist
paleontologist
paleobotanist
glaciologist
hydrologist
oceanographer
meteorologist
climatologist
atmospheric scientist
soil scientist
geochemist
geographer
cartographer
surveyor
archaeologist
anthropologist
forensic anthropologist
linguist
sociologist
psychologist
cognitive scientist
behavioral scientist
statistician
data scientist
mathematician
logician
science historian
lab technician
research assistant
field researcher

# ── Engineering & tech ──
civil engineer
structural engineer
mechanical engineer
electrical engineer
electronics engineer
chemical engineer
aerospace engineer
aeronautical engineer
nuclear engineer
petroleum engineer
mining engineer
marine engineer
naval architect
environmental engineer
geotechnical engineer
materials engineer
biomedical engineer
agricultural engineer
industrial engineer
systems engineer
control engineer
robotics engineer
automotive engineer
acoustic engineer
optical engineer
software engineer
firmware engineer
hardware engineer
network engineer
security engineer
site reliability engineer
data engineer
machine learning engineer
game developer
web developer
mobile developer
database administrator
systems administrator
devops engineer
cloud architect
solutions architect
penetration tester
quality assurance engineer
embedded systems developer
computer scientist
cryptographer
bioinformatician
roboticist
drone operator
cnc machinist
technical writer
product manager
ux researcher
prototyper
patent examiner

# ── Trades & construction ──
carpenter
framer
finish carpenter
cabinetmaker
joiner
woodworker
furniture maker
timber framer
electrician
lineman
plumber
pipefitter
steamfitter
gasfitter
welder
boilermaker
ironworker
sheet metal worker
millwright
machinist
tool and die maker
fabricator
mason
bricklayer
stonemason
concrete finisher
cement mason
plasterer
drywaller
tiler
roofer
thatcher
slater
glazier
painter
decorator
paperhanger
flooring installer
carpet layer
insulation installer
hvac technician
refrigeration mechanic
elevator mechanic
crane operator
heavy equipment operator
excavator operator
scaffolder
rigger
demolition worker
blaster
building inspector
estimator
general contractor
construction foreman
site manager
hod carrier
laborer
landscaper
groundskeeper
arborist
tree surgeon
fence builder
deck builder
pool installer
well driller
road paver
asphalt worker
sign installer
locksmith

# ── Transportation & logistics ──
truck driver
long-haul trucker
delivery driver
courier
bike messenger
taxi driver
chauffeur
bus driver
coach driver
tram operator
subway operator
train conductor
locomotive engineer
railway signaler
station master
freight handler
dockworker
stevedore
longshoreman
forklift operator
warehouse worker
order picker
dispatcher
logistics coordinator
fleet manager
air traffic controller
baggage handler
ramp agent
ferry operator
tugboat captain
harbor pilot
canal keeper
lock keeper
toll collector
parking attendant
valet
furniture mover
tow truck operator
roadside mechanic

# ── Agriculture, animals, forestry, fishing ──
farmer
dairy farmer
cattle rancher
sheep farmer
pig farmer
poultry farmer
crop farmer
grain farmer
fruit grower
orchardist
vineyard manager
vintner
winemaker
hop grower
market gardener
homesteader
agronomist
farmhand
ranch hand
cowhand
drover
shepherd
goatherd
swineherd
milkmaid
beekeeper
apiarist
silkworm farmer
fish farmer
oyster farmer
shellfish grower
kelp farmer
cranberry grower
tobacco farmer
cotton farmer
rice farmer
coffee grower
tea picker
tractor operator
combine operator
crop duster
irrigation specialist
soil conservationist
seed breeder
plant breeder
nurseryman
horticulturist
florist
forester
logger
lumberjack
log driver
sawyer
tree planter
forest ranger
gamekeeper
wildlife ranger
park ranger
hunting guide
trapper
falconer
fur trader
fisherman
deep-sea fisherman
lobsterman
crabber
shrimper
pearl diver
whaler
harpooner
net mender
fishmonger
angler
fly-fishing guide
dog trainer
animal trainer
horse trainer
jockey
stable hand
groom
zookeeper
aquarist
wildlife rehabilitator
animal control officer
dog walker
pet groomer
kennel attendant
taxidermist

# ── Food & drink ──
chef
executive chef
sous chef
pastry chef
line cook
short-order cook
prep cook
baker
bread baker
cake decorator
chocolatier
confectioner
cheesemonger
cheesemaker
butcher
charcutier
sausage maker
greengrocer
grocer
barista
coffee roaster
bartender
mixologist
sommelier
brewer
brewmaster
maltster
distiller
cooper
mead maker
cider maker
pickler
canner
food scientist
food stylist
recipe developer
restaurant critic
caterer
personal chef
camp cook
chuckwagon cook
dishwasher
busser
server
maitre d'
food truck operator
ice cream maker
tortilla maker
noodle puller
sushi chef
tea master

# ── Arts, crafts, making ──
potter
ceramicist
sculptor
stone carver
wood carver
whittler
bronze caster
foundry worker
glassblower
glass artist
stained glass artist
lampworker
neon bender
jeweler
goldsmith
silversmith
gemcutter
lapidary
engraver
enameler
watchmaker
clockmaker
instrument maker
luthier
violin maker
piano tuner
organ builder
bellfounder
blacksmith
bladesmith
swordsmith
armorer
gunsmith
coppersmith
tinsmith
pewterer
weaver
tapestry weaver
spinner
dyer
felter
knitter
crocheter
lacemaker
embroiderer
quilter
seamstress
tailor
dressmaker
milliner
hatter
corsetier
cordwainer
cobbler
saddler
harness maker
leatherworker
bookbinder
papermaker
calligrapher
printmaker
letterpress printer
screen printer
etcher
lithographer
sign painter
muralist
fresco painter
gilder
art conservator
picture framer
basket weaver
chair caner
broom maker
candlemaker
chandler
soapmaker
perfumer
wigmaker
doll maker
puppet maker
model maker
wreath maker
mosaic artist

# ── Performing arts & music ──
actor
stage actor
voice actor
character actor
understudy
mime
clown
juggler
acrobat
aerialist
trapeze artist
tightrope walker
contortionist
fire eater
sword swallower
magician
illusionist
escape artist
ventriloquist
puppeteer
marionettist
stilt walker
street performer
busker
ringmaster
circus performer
dancer
ballet dancer
tap dancer
flamenco dancer
breakdancer
choreographer
opera singer
soprano
tenor
baritone
chorister
cantor
vocalist
crooner
session musician
orchestra conductor
concertmaster
violinist
cellist
double bassist
harpist
pianist
organist
accordionist
flutist
oboist
clarinetist
bassoonist
trumpeter
trombonist
french horn player
tubist
percussionist
timpanist
drummer
guitarist
bassist
banjo player
fiddler
bagpiper
composer
songwriter
lyricist
arranger
orchestrator
music copyist
sound designer
foley artist
recording engineer
mixing engineer
mastering engineer
disc jockey
music director
roadie
stagehand
lighting designer
set designer
costume designer
prop master
stage manager

# ── Writing, media, publishing ──
novelist
poet
playwright
screenwriter
essayist
journalist
reporter
war correspondent
foreign correspondent
columnist
editor
copy editor
proofreader
fact-checker
ghostwriter
biographer
memoirist
translator
interpreter
lexicographer
speechwriter
copywriter
comic book writer
librettist
literary agent
publisher
typesetter
book designer
indexer
literary critic
book reviewer
blogger
podcaster
newscaster
news anchor
broadcast journalist
radio host
photojournalist
documentary filmmaker
film director
cinematographer
film editor
script supervisor
casting director
location scout
gaffer
boom operator
colorist
animator
storyboard artist
subtitler

# ── Design & visual ──
graphic designer
type designer
brand strategist
art director
illustrator
technical illustrator
courtroom sketch artist
concept artist
matte painter
character designer
industrial designer
product designer
furniture designer
automotive designer
fashion designer
textile designer
pattern maker
jewelry designer
footwear designer
set decorator
interior designer
interior decorator
exhibition designer
museum curator
gallery director
art appraiser
art restorer
architect
landscape architect
urban planner
city planner
infographic designer
motion designer
game artist

# ── Education & academia ──
teacher
elementary teacher
kindergarten teacher
preschool teacher
special education teacher
substitute teacher
tutor
private tutor
professor
lecturer
dean
provost
headmaster
principal
school counselor
guidance counselor
librarian
archivist
museum educator
docent
teaching assistant
research fellow
postdoctoral researcher
graduate student
philosophy professor
historian
art historian
music theorist
classicist
medievalist
egyptologist
theologian
ethnographer
literacy coach
instructional designer
curriculum developer
exam invigilator
admissions officer
registrar
academic advisor
driving instructor
ski instructor
swim instructor
flight instructor
language teacher
music teacher
dance teacher
art teacher

# ── Law, government, public service ──
lawyer
attorney
barrister
solicitor
trial lawyer
defense attorney
prosecutor
district attorney
public defender
corporate lawyer
patent attorney
immigration lawyer
judge
magistrate
justice of the peace
court clerk
court reporter
stenographer
bailiff
paralegal
legal secretary
law clerk
mediator
arbitrator
notary
process server
bail bondsman
parole officer
probation officer
diplomat
ambassador
consul
foreign service officer
legislator
senator
mayor
city councilor
town clerk
county commissioner
civil servant
policy analyst
legislative aide
lobbyist
campaign manager
pollster
census taker
tax collector
tax auditor
customs officer
border agent
immigration officer
postal worker
mail carrier
letter sorter
election official
ombudsman
social worker
caseworker
child protective worker
housing inspector
health inspector
food safety inspector
meat inspector
fire marshal

# ── Military, emergency, security ──
soldier
infantryman
marine
paratrooper
sniper
combat medic
drill sergeant
artillery officer
tank commander
cavalry scout
sapper
combat engineer
bomb disposal technician
military police
quartermaster
logistics officer
intelligence analyst
reconnaissance scout
fighter pilot
bomber pilot
helicopter pilot
navigator
radar operator
submariner
naval officer
boatswain
coast guard
rescue swimmer
firefighter
smokejumper
wildland firefighter
fire captain
fire investigator
hazmat technician
search and rescue worker
mountain rescue
lifeguard
ski patroller
avalanche forecaster
police officer
detective
homicide detective
beat cop
state trooper
sheriff
deputy
marshal
game warden
transit police
security guard
bodyguard
close protection officer
night watchman
bouncer
prison guard
correctional officer
warden
private investigator
bounty hunter
crime scene investigator
polygraph examiner
alarm technician

# ── Business, finance, admin ──
accountant
bookkeeper
auditor
tax preparer
actuary
financial analyst
investment banker
stockbroker
trader
commodities trader
hedge fund manager
portfolio manager
wealth manager
financial planner
loan officer
mortgage broker
bank teller
bank manager
credit analyst
underwriter
insurance agent
insurance adjuster
claims investigator
appraiser
real estate agent
property manager
leasing agent
escrow officer
title examiner
economist
management consultant
business analyst
operations manager
project manager
human resources manager
recruiter
headhunter
payroll clerk
benefits administrator
office manager
executive assistant
administrative assistant
receptionist
secretary
data entry clerk
file clerk
mailroom clerk
procurement officer
buyer
purchasing agent
supply chain manager
inventory manager
compliance officer
risk manager
fraud investigator
market researcher
entrepreneur
venture capitalist
startup founder

# ── Retail, sales, hospitality ──
shopkeeper
retail clerk
cashier
sales associate
store manager
visual merchandiser
stock clerk
personal shopper
sales representative
account executive
car salesman
telemarketer
auctioneer
antique dealer
pawnbroker
market trader
street vendor
newsagent
tobacconist
bookseller
record store clerk
hotel manager
concierge
front desk clerk
bellhop
doorman
porter
housekeeper
chambermaid
room service attendant
innkeeper
bed and breakfast host
hostel manager
travel agent
tour operator
tour guide
cruise director
event planner
wedding planner
party planner
host
waiter
waitress
barback
coat check attendant
casino dealer
croupier
pit boss
bingo caller

# ── Religion, ritual, spirituality ──
priest
pastor
minister
preacher
chaplain
deacon
bishop
cardinal
monk
friar
nun
abbot
abbess
hermit
missionary
evangelist
rabbi
imam
muezzin
mullah
buddhist monk
lama
guru
yogi
shaman
druid
oracle
soothsayer
diviner
astrologer
tarot reader
palm reader
medium
faith healer
exorcist
sexton
bell ringer
gravedigger
pilgrim

# ── Maritime & aviation ──
sailor
deckhand
able seaman
ship's captain
first mate
ship's cook
ship's engineer
harbor master
canal pilot
lighthouse keeper
dockmaster
shipwright
boatbuilder
sailmaker
ferryman
gondolier
oarsman
coxswain
yacht captain
cruise ship purser
marine surveyor
salvage diver
commercial diver
saturation diver
oceanographic technician
airline pilot
bush pilot
cargo pilot
glider pilot
hot air balloon pilot
flight attendant
purser
flight engineer
aircraft mechanic
avionics technician
aircraft marshaller
airport firefighter
aviation meteorologist

# ── Outdoor, adventure, sport ──
mountaineer
alpinist
rock climber
ice climber
sherpa
expedition leader
wilderness guide
river guide
whitewater rafting guide
kayak instructor
sailing instructor
scuba instructor
dive master
surf instructor
snowboard instructor
mountain guide
cave guide
spelunker
canyoneer
base jumper
skydiver
paraglider pilot
hang glider pilot
zip line guide
safari guide
big game guide
dog musher
sled dog racer
road racer
track cyclist
mountain biker
triathlete
marathon runner
ultramarathoner
sprinter
hurdler
pole vaulter
long jumper
shot putter
discus thrower
javelin thrower
decathlete
gymnast
springboard diver
open water swimmer
sculler
canoeist
yacht racer
equestrian
show jumper
dressage rider
polo player
rodeo rider
bull rider
boxer
wrestler
judoka
fencer
archer
marksman
biathlete
cross-country skier
ski jumper
figure skater
speed skater
curler
bobsledder
luger
alpine ski racer
freeskier

# ── Beauty, care, personal services ──
hairdresser
barber
hairstylist
colorist
makeup artist
special effects makeup artist
beautician
esthetician
cosmetologist
nail technician
manicurist
pedicurist
waxing specialist
lash technician
tattoo artist
body piercer
electrologist
spa therapist
masseur
reflexologist
aromatherapist
personal trainer
fitness instructor
yoga instructor
pilates instructor
spin instructor
life coach
nanny
au pair
babysitter
governess
caregiver
elder companion
personal assistant
butler
majordomo
maid
cleaner
window cleaner
chimney sweep

# ── Historical & archaic trades ──
town crier
lamplighter
knocker-up
rat catcher
mudlark
tosher
night soil collector
gong farmer
resurrectionist
leech collector
plague doctor
barber-surgeon
apothecary
alchemist
scribe
illuminator
scrivener
herald
pursuivant
fletcher
bowyer
arrowsmith
wheelwright
wainwright
cartwright
hooper
tallow chandler
fuller
tanner
currier
skinner
tawer
parchment maker
limner
stationer
quill cutter
ink maker
bell founder
whitesmith
lorimer
spurrier
nailer
chainmaker
ropemaker
netmaker
flax dresser
retter
hackler
wool comber
carder
walker
webster
draper
mercer
haberdasher
glover
buttonmaker
pinner
needler
thimble maker
combmaker
brushmaker
besom maker
hurdle maker
hedger
ditcher
reeve
hayward
warrener
mole catcher
sin-eater
keener
minstrel
jester
troubadour
jongleur

# ── Fantastical & speculative ──
wizard
sorcerer
witch
warlock
enchanter
necromancer
conjurer
spellwright
runecaster
hedge witch
court magician
potion brewer
herbalist
seer
augur
prophet
dream interpreter
star reader
cartomancer
geomancer
wandmaker
golem maker
familiar keeper
dragon keeper
dragon rider
griffin trainer
phoenix tender
unicorn healer
beastmaster
monster hunter
demon hunter
vampire hunter
ghost hunter
spirit binder
gatekeeper
lorekeeper
loremaster
keeper of forbidden texts
timekeeper
star cartographer
void navigator
dimension walker
portal warden
rift mender
starship captain
terraformer
cryosleep technician
android wrangler
memory diver
cloud shepherd
rain caller
storm binder
sea witch
forest warden
moon priestess
sun keeper

# ── Nature-facing & environmental ──
naturalist
park naturalist
environmental educator
wildlife photographer
nature guide
bird bander
whale watcher
tide pool guide
conservationist
land steward
watershed manager
wetland restorer
prairie restorer
reef monitor
coral gardener
seed collector
tree climber
canopy researcher
mushroom forager
wild food forager
ethnobotanist
master gardener
permaculture designer
composter
worm farmer
rewilding specialist
wildlife tracker
snow surveyor
glacier monitor
river keeper
deer stalker
wildfowler

# ── Games & leisure ──
game designer
board game designer
puzzle designer
crossword constructor
escape room designer
dungeon master
professional gamer
esports coach
chess master
bridge teacher
poker player
pool player
darts player
arcade technician
pinball repairer
carnival barker
carousel operator
ride operator
roller coaster inspector
theme park designer
mascot performer
cruise entertainer
quizmaster
trivia host

# ── Miscellaneous & whimsical ──
clockwinder
organ grinder
hurdy-gurdy player
one-man band
human statue
portrait sketcher
caricaturist
silhouette cutter
balloon artist
face painter
sand sculptor
ice sculptor
snow sculptor
pumpkin carver
topiary artist
maze designer
fountain designer
firework designer
pyrotechnician
kite maker
model railway builder
ship-in-a-bottle maker
matchstick modeler
origami master
paper cutter
quilling artist
seal engraver
stamp designer
banknote engraver
globe maker
orrery maker
sundial maker
hourglass maker
compass maker
telescope maker
lens grinder
spectacle maker
prosthetic eye maker
mannequin maker
wax figure sculptor
diorama builder
snow globe maker
music box maker
automaton builder
whirligig maker
weathervane maker
scarecrow maker
birdhouse builder
dry stone waller
hedgelayer
coppicer
charcoal burner
coracle builder
willow weaver
corn dolly maker
cob builder
lime burner
brick maker
tile maker
bell hanger
piano mover
key cutter
umbrella repairer
knife grinder
scissor sharpener
tinker
peddler
hawker
costermonger
flower seller
chestnut roaster
ice cutter
water carrier
well digger
dowser
`;

const VERBS = `
# motion
amble
bolt
bound
canter
careen
cartwheel
charge
clamber
climb
coast
crawl
creep
dart
dash
dawdle
dodge
drift
edge
flit
float
flounce
gallop
glide
hobble
hop
hurtle
jog
leap
limp
lope
lunge
lurch
march
meander
mosey
plod
plunge
prance
prowl
race
ramble
roam
rove
rush
sail
sashay
saunter
scamper
scoot
scramble
scurry
scuttle
shamble
shuffle
sidle
skip
skitter
slink
slither
sneak
soar
sprint
stagger
stalk
stampede
stomp
stride
stroll
strut
stumble
surge
sway
sweep
swerve
swoop
tiptoe
totter
traipse
tramp
trek
trot
trudge
vault
waddle
wade
wander
weave
whirl
zigzag
zoom
# manipulation & force
bend
break
buckle
burst
clamp
clasp
clench
clutch
compress
crack
cram
crank
crimp
crush
dent
fasten
flatten
flex
fling
fold
force
grip
heave
hoist
hurl
jam
jerk
knead
knot
launch
lever
lift
lob
loosen
mangle
mash
mold
nudge
pack
pinch
pluck
press
prod
pry
pull
pump
punch
push
ram
ratchet
rip
rivet
rotate
screw
shove
shred
slam
snap
splinter
split
squash
squeeze
stack
strain
stretch
tear
throw
thrust
tighten
toss
tug
twist
uncoil
unfurl
warp
wedge
wrench
wring
yank
# cutting & shaping
bore
carve
chip
chisel
chop
cleave
clip
core
dice
drill
engrave
etch
file
gash
gouge
grate
grind
hack
hew
hollow
incise
lance
lop
mince
mow
notch
pare
peel
perforate
plane
prune
rasp
ream
sand
saw
score
scrape
sever
shave
shear
shuck
skin
slash
slice
sliver
snip
tap
trim
whittle
# building & joining
assemble
attach
bind
bolt
bond
braid
brace
buttress
cement
connect
construct
couple
dovetail
erect
fit
forge
frame
fuse
glue
graft
hammer
hinge
join
lace
lash
latch
link
mortar
nail
peg
pin
plait
plaster
pleat
seal
sew
solder
splice
staple
stitch
strap
tack
tether
thread
tie
weld
wire
wrap
yoke
# creation & craft
bake
blow
brew
cast
coil
craft
cure
distill
draw
dye
fashion
felt
fire
form
knit
paint
pattern
print
sculpt
shape
spin
stamp
temper
turn
# water & liquid
bail
baste
bathe
bottle
churn
dabble
dilute
dip
douse
drain
drench
dribble
drip
drizzle
filter
flood
flush
foam
froth
gargle
gush
immerse
irrigate
lap
leak
mop
ooze
paddle
pour
quench
rinse
ripple
saturate
scoop
seep
siphon
slosh
soak
spatter
spill
splash
splatter
spout
spray
sprinkle
spurt
squirt
steep
stew
stir
submerge
swab
swill
swirl
trickle
wash
wet
# fire, heat & light
bask
blaze
blister
broil
char
dim
extinguish
flare
flash
flicker
gild
glare
gleam
glimmer
glint
glow
ignite
illuminate
kindle
roast
scald
scorch
sear
shimmer
shine
singe
smolder
snuff
spark
sputter
stoke
toast
torch
# sound
babble
bang
bark
bawl
bellow
blare
blast
bleat
boom
buzz
chatter
chime
chirp
clack
clang
clank
clash
clatter
click
clink
cluck
coo
crackle
crash
creak
croak
croon
crunch
drone
echo
fizz
growl
grumble
gurgle
hiss
holler
hoot
howl
hum
jangle
jingle
moan
mumble
murmur
mutter
patter
peal
ping
pipe
pop
purr
rattle
resound
ring
roar
rumble
rustle
screech
shriek
sigh
sizzle
snarl
snort
splutter
squeak
squeal
strum
thrum
thud
thump
tinkle
toll
trill
twang
wail
warble
wheeze
whine
whir
whisper
whistle
yelp
yowl
# care & tend
bandage
brush
caress
comb
comfort
coddle
cradle
cuddle
dote
dress
feed
groom
hug
lull
massage
mend
mind
nestle
nurse
nurture
pamper
pat
rock
salve
shelter
shield
soothe
stroke
suckle
swaddle
tend
wean
# growth & nature
blossom
bloom
branch
bud
burrow
cluster
crowd
curl
dangle
droop
entwine
flourish
flower
germinate
hatch
layer
molt
nest
perch
pollinate
propagate
ripen
root
seed
spawn
sprout
swell
thrive
tower
trail
twine
unfold
wilt
wither
wreathe
# perception & thought
appraise
assess
calculate
chart
classify
compare
contemplate
decipher
deduce
detect
diagnose
discern
dissect
distinguish
envision
estimate
examine
gauge
glean
imagine
infer
inspect
interpret
invent
judge
measure
memorize
notice
observe
ponder
predict
probe
reckon
recall
recognize
reflect
scan
scrutinize
sense
sift
sketch
solve
speculate
survey
tally
trace
weigh
# gather, hunt & forage
amass
bag
bait
capture
catch
collect
corral
ensnare
forage
gather
harpoon
harvest
herd
hoard
hook
hunt
lasso
lure
net
poach
reap
scavenge
snare
stockpile
trap
# communication
announce
argue
articulate
banter
bargain
beckon
chant
coax
confess
confide
converse
declaim
declare
dictate
gesture
gossip
greet
hail
haggle
jest
lecture
narrate
negotiate
orate
persuade
pitch
plead
preach
proclaim
quip
recite
relay
report
signal
summon
testify
translate
urge
# destruction & disorder
batter
bulldoze
crumble
demolish
detonate
dismantle
flatten
gut
level
obliterate
pulverize
raze
ruin
sabotage
scuttle
shatter
smash
topple
trample
upend
wreck
# cleaning & order
arrange
blot
buff
declutter
dust
launder
organize
polish
purge
scour
scrub
sort
sponge
sterilize
straighten
tidy
vacuum
varnish
wax
wipe
winnow
# other vivid
balance
brandish
festoon
flaunt
hover
juggle
loom
pivot
poise
ravel
scatter
spool
sprawl
straddle
teeter
tumble
unravel
wobble
`;

const ADJECTIVES = `
# texture
abrasive
bristly
bumpy
clammy
coarse
craggy
creamy
crisp
crumbly
downy
feathery
fibrous
flaky
fleecy
fluffy
furry
glassy
gnarled
grainy
gritty
gummy
jagged
knobbly
knotted
leathery
lumpy
matted
mossy
oily
papery
pebbled
plush
powdery
prickly
pulpy
rough
rubbery
sandy
satiny
scaly
scratchy
silky
sleek
slick
slimy
smooth
spiky
spongy
sticky
stringy
supple
tacky
thorny
velvety
waxy
woolly
# temperature & moisture
arid
balmy
blistering
chilly
dank
dewy
frigid
frosty
humid
icy
lukewarm
moist
muggy
parched
scalding
searing
soggy
steamy
sultry
sweltering
tepid
torrid
# light & color
ashen
blazing
bleached
brilliant
dappled
dim
dingy
drab
dull
dusky
faded
flickering
gaudy
glaring
gleaming
glossy
glowing
hazy
iridescent
lustrous
matte
mottled
murky
muted
opalescent
pale
pallid
radiant
shadowy
shimmering
somber
sooty
sparkling
translucent
vivid
wan
# size & shape
bulbous
colossal
compact
cavernous
dainty
diminutive
elongated
gangly
gargantuan
hulking
immense
lanky
lopsided
minuscule
petite
portly
scrawny
slender
spindly
squat
stocky
stout
stubby
tapered
towering
wiry
# sound
blaring
booming
clamorous
deafening
faint
hushed
muffled
piercing
raucous
resonant
shrill
silent
strident
thunderous
tinny
# age & condition
antique
battered
brittle
careworn
crumbling
decrepit
derelict
dilapidated
dog-eared
frayed
moth-eaten
musty
pristine
ramshackle
rickety
ragged
rusty
shabby
tarnished
tattered
threadbare
timeworn
warped
weathered
worn
# taste & smell
acrid
bitter
briny
fragrant
musky
peppery
piquant
pungent
rancid
savory
sour
tangy
tart
zesty
# temperament
aloof
ardent
austere
brooding
buoyant
dour
dreamy
edgy
forlorn
frantic
genial
giddy
gloomy
jaunty
jittery
languid
listless
lively
melancholy
mellow
mournful
placid
plaintive
restless
serene
skittish
solemn
sprightly
sullen
tender
tranquil
wistful
wry
# energy & motion
brisk
dormant
feverish
frenetic
halting
hectic
idle
inert
nimble
sluggish
spry
static
tremulous
unsteady
# space & feel
airy
barren
cluttered
cozy
cramped
drafty
gilded
grand
hollow
ornate
plain
roomy
rustic
snug
spartan
stark
sumptuous
`;

// ── Build ───────────────────────────────────────────────────────────────────

function clean(raw) {
  const seen = new Set();
  const out = [];
  for (let line of raw.split('\n')) {
    line = line.trim().toLowerCase();
    if (!line || line.startsWith('#')) continue;
    if (seen.has(line)) continue;
    seen.add(line);
    out.push(line);
  }
  out.sort((a, b) => a.localeCompare(b));
  return out;
}

const roles = clean(ROLES);
const verbs = clean(VERBS);
const adjectives = clean(ADJECTIVES);

function fmt(arr) {
  // 6 entries per line, quoted, indented — keeps the file diff-friendly
  const lines = [];
  for (let i = 0; i < arr.length; i += 6) {
    lines.push('    ' + arr.slice(i, i + 6).map(w => JSON.stringify(w)).join(', ') + ',');
  }
  return lines.join('\n');
}

const banner = `/*
 * word-banks.js — GENERATED by build-banks.js. Do not edit by hand.
 * Edit the raw lists in build-banks.js and re-run \`node build-banks.js\`.
 *
 * roles: ${roles.length}   verbs: ${verbs.length}   adjectives: ${adjectives.length}
 */`;

const output = `${banner}
window.WORD_BANKS = {
  roles: [
${fmt(roles)}
  ],
  verbs: [
${fmt(verbs)}
  ],
  adjectives: [
${fmt(adjectives)}
  ],
};
`;

const outPath = path.join(__dirname, 'word-banks.js');
fs.writeFileSync(outPath, output);

const kb = (Buffer.byteLength(output) / 1024).toFixed(1);
console.log(`Wrote ${outPath}`);
console.log(`  roles:      ${roles.length}`);
console.log(`  verbs:      ${verbs.length}`);
console.log(`  adjectives: ${adjectives.length}`);
console.log(`  file size:  ${kb} KB`);
