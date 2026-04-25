ENTERTAINMENT  
PS-04 Project Quorum 
EXACT PROBLEM STATEMENT 
Construct a locally-simulated multi-participant session automaton featuring isolated per-user vote queues 
— state-partitioned to prevent cross-contamination — CSS transform-driven swipe-card kinetic 
interaction, a weighted consensus scoring function, and a choreographed results revelation pipeline with 
sequential animation state machine. 
REAL-LIFE SCENARIO 
Five flatmates instantiate a session on a shared device; the app generates isolated voting queues, each 
participant consuming a serialised 15-card deck in sequence — directional swipe encoding yes/no/love 
sentiment without exposing peer votes. On full-queue exhaustion across all participants, a 5-second 
pulsing countdown precedes the weighted consensus computation. The cinematic card-flip reveal surfaces 
'Dune: Part Two' as the consensus winner — its three-love, two-yes tally rendered above a per-film 
sentiment breakdown matrix and podium-ranked result strip. 
KEY FEATURES TO IMPLEMENT 
▸   Session creation flow with 2-to-5 participant name registration and sequential per-participant 
voting queue isolation. 
▸   Card stack with CSS transform-driven swipe physics: rotation on drag, velocity-aware throw 
animation, and directional sentiment encoding (right = yes, left = no, upward = love). 
▸   Weighted scoring computation: love (+3), yes (+1), no (0) — producing a ranked consensus 
output across the full film catalogue. 
▸   Reveal ceremony pipeline: countdown timer, CSS confetti particle burst, winner card zoom-in 
with spring physics animation. 
▸   Results breakdown: per-film consensus scores, per-participant sentiment grid matrix, 
podium-style top-3 ranking with score deltas; mock film library of 30+ entries with genre, 
runtime, and synopsis. 
CONSTRAINTS 
Achieving convincingly tactile swipe-card physics — realistic rotation proportional to lateral drag 
displacement, momentum-preserving throw velocity, and snap-back spring on incomplete gestures — via 
CSS transforms and native pointer events, without a gesture library, is the primary interaction fidelity 
challenge; session isolation without shared memory leakage requires a strict state partitioning model 
across queue boundaries. 
BONUS IDEA 
A per-participant explanation of why the winning film was selected — modelled on recommendation 
rationale. Genre pre-filtering before the voting round opens. A rematch flow that removes the consensus 
winner and re-runs the full vote.