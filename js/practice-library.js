const PRACTICE_LIBRARY = {
  mechanics: {
    0: {
      title: "Mechanics Fundamentals",
      description: "Build your foundation - proper hand position and basic coordination",
      exercises: [
        {
          id: "m0-1",
          name: "Guitar Holding Position",
          duration: "5 min",
          description: "Sit with guitar on right leg (classical: left leg). Back straight, neck angled up 30°. Relax shoulders completely.",
          instructions: [
            "Sit on a chair without arms",
            "Rest guitar body on your leg",
            "Angle the neck upward slightly",
            "Let your fretting arm hang naturally",
            "Check: Are your shoulders relaxed?"
          ],
          tip: "If your shoulder is raised, you're too tense. Shake it out and try again."
        },
        {
          id: "m0-2",
          name: "Thumb Position Training",
          duration: "5 min",
          description: "Place thumb behind neck, roughly behind your middle finger. Thumb should be relaxed, not squeezing.",
          instructions: [
            "Place thumb on back of neck",
            "Position it behind the 2nd fret",
            "Keep thumb pad flat against wood",
            "Don't let thumb creep over the top",
            "Practice removing and replacing"
          ],
          tip: "Your thumb is an anchor, not a clamp. Zero squeeze pressure."
        },
        {
          id: "m0-3",
          name: "Single Note Pressing",
          duration: "10 min",
          description: "Press one note at a time. Focus on using minimum pressure to get a clean sound.",
          instructions: [
            "Place index finger on 5th fret, any string",
            "Press down and pick the string",
            "Slowly release pressure until it buzzes",
            "Find the minimum pressure needed",
            "Repeat on each finger"
          ],
          tab: `Practice on each string:
E|--5--5--5--5--|
B|--5--5--5--5--|
G|--5--5--5--5--|`,
          tip: "Most beginners press 3x harder than needed. Find your minimum."
        },
        {
          id: "m0-4",
          name: "Open String Picking",
          duration: "10 min",
          description: "Practice clean downstrokes and upstrokes on open strings with a metronome.",
          instructions: [
            "Set metronome to 60 BPM",
            "Pick each open string once per click",
            "Use downstrokes only first",
            "Then upstrokes only",
            "Keep pick attack consistent"
          ],
          tip: "Hold the pick firmly but not death-grip. About the pressure of holding a pencil."
        }
      ]
    },
    1: {
      title: "Level 1 → 2: Open Chord Mastery",
      description: "Clean chord changes and eliminating buzz",
      exercises: [
        {
          id: "m1-1",
          name: "The Perfect Press",
          duration: "10 min",
          description: "Find minimum pressure for each chord. Press, strum, slowly release until buzz, find the sweet spot.",
          instructions: [
            "Form a C chord",
            "Strum all strings",
            "Very slowly reduce finger pressure",
            "Stop at the first hint of buzz",
            "Increase pressure just slightly - that's your minimum",
            "Repeat for G, D, Em, Am"
          ],
          tip: "This exercise eliminates tension at the source."
        },
        {
          id: "m1-2",
          name: "Chord Push-ups",
          duration: "10 min",
          description: "Form chord, strum, release completely, reform. Builds muscle memory for chord shapes.",
          instructions: [
            "Form C chord",
            "Strum once",
            "Lift ALL fingers off (hover 1 inch above)",
            "Replace fingers simultaneously",
            "Strum to check",
            "Repeat 20x per chord"
          ],
          tip: "Speed comes from accuracy. Go slow until placement is automatic."
        },
        {
          id: "m1-3",
          name: "Two-Chord Switching",
          duration: "15 min",
          description: "Switch between two chords on beat. Start painfully slow.",
          instructions: [
            "Metronome at 40 BPM",
            "C chord for 4 beats, G chord for 4 beats",
            "Change must happen ON the beat",
            "If you miss the beat, slow down",
            "Increase by 5 BPM when perfect"
          ],
          tab: `| C       | G       | C       | G       |
| 1 2 3 4 | 1 2 3 4 | 1 2 3 4 | 1 2 3 4 |`,
          tip: "Your fingers should start moving BEFORE beat 1."
        },
        {
          id: "m1-4",
          name: "Spider Walk (Basic)",
          duration: "10 min",
          description: "Chromatic exercise for finger independence. One finger per fret.",
          instructions: [
            "Start on 5th fret (easier stretch)",
            "Index on 5, middle on 6, ring on 7, pinky on 8",
            "Play each fret ascending on low E",
            "Move to A string, repeat",
            "Continue through all strings"
          ],
          tab: `E|--5-6-7-8--|
A|--5-6-7-8--|
D|--5-6-7-8--|
G|--5-6-7-8--|
B|--5-6-7-8--|
e|--5-6-7-8--|`,
          tip: "Keep fingers you're not using hovering close to the fretboard."
        },
        {
          id: "m1-5",
          name: "String Skipping Basics",
          duration: "10 min",
          description: "Train your picking hand to skip strings accurately.",
          instructions: [
            "Pick low E, then G string (skip A)",
            "Pick A, then B string (skip D, G)",
            "Go slow - accuracy over speed",
            "Use a metronome at 50 BPM"
          ],
          tab: `String skip pattern:
E|-0-------0---|
A|---0-------0-|
D|-------------|
G|-----0-----0-|`,
          tip: "Watch your picking hand. Minimize movement."
        }
      ]
    },
    2: {
      title: "Level 2 → 3: Barre Chords & Legato",
      description: "Conquer the F chord and develop hammer-ons/pull-offs",
      exercises: [
        {
          id: "m2-1",
          name: "Barre Chord Push-ups",
          duration: "15 min",
          description: "The definitive barre chord builder. Form, strum, release completely, repeat 50x.",
          instructions: [
            "Form F Major barre chord",
            "Strum all 6 strings",
            "Release hand completely",
            "Shake out tension",
            "Reform and strum",
            "50 reps daily for 2 weeks"
          ],
          tab: `F Major Barre:
E|-1-|
B|-1-|
G|-2-|
D|-3-|
A|-3-|
E|-1-|`,
          tip: "The barre uses the SIDE of your index finger, not the flat pad."
        },
        {
          id: "m2-2",
          name: "The Gravity Hang",
          duration: "10 min",
          description: "Use arm weight instead of hand squeeze. Revolutionary technique.",
          instructions: [
            "Form F barre chord",
            "Let your elbow drop and hang",
            "Feel arm weight pulling neck into fingers",
            "Thumb provides zero squeeze - only stability",
            "This is how pros play for hours without fatigue"
          ],
          tip: "If your thumb is white from pressing, you're doing it wrong."
        },
        {
          id: "m2-3",
          name: "Hammer-On Isolation",
          duration: "15 min",
          description: "Build left-hand striking power for clean hammer-ons.",
          instructions: [
            "Pick open string once",
            "Hammer index finger onto 5th fret",
            "Note should ring clearly without picking again",
            "If weak, hammer harder and closer to fret",
            "Practice with each finger"
          ],
          tab: `Hammer-on exercise:
E|-0h5-0h5-0h5-0h5-|
B|-0h5-0h5-0h5-0h5-|
G|-0h5-0h5-0h5-0h5-|`,
          tip: "Hammer directly behind the fret wire for best tone."
        },
        {
          id: "m2-4",
          name: "Pull-Off Power",
          duration: "15 min",
          description: "Pull-offs require a slight sideways 'pluck' motion.",
          instructions: [
            "Fret 7th fret with ring finger, 5th with index",
            "Pick the string once",
            "Pull ring finger OFF and slightly downward",
            "The pulling motion plucks the string",
            "Index finger note should ring clearly"
          ],
          tab: `Pull-off exercise:
E|-7p5-7p5-7p5-7p5-|
B|-7p5-7p5-7p5-7p5-|
G|-7p5-7p5-7p5-7p5-|`,
          tip: "Don't just lift - pull through the string slightly."
        },
        {
          id: "m2-5",
          name: "Legato Scale Runs",
          duration: "15 min",
          description: "Play scales using only hammer-ons and pull-offs. No picking.",
          instructions: [
            "Pick ONLY the first note of each string",
            "Hammer-on for ascending notes",
            "Pull-off for descending notes",
            "Start at 60 BPM, one note per beat"
          ],
          tab: `A Minor Pentatonic (legato):
E|----------------5h8-|
B|------------5h8-----|
G|--------5h7---------|
D|----5h7-------------|
A|-5h8----------------|
E|--------------------|`,
          tip: "Left hand does 80% of the work in legato playing."
        },
        {
          id: "m2-6",
          name: "Barre Chord Transitions",
          duration: "15 min",
          description: "Move barre chord shapes up and down the neck smoothly.",
          instructions: [
            "Play F barre (1st fret)",
            "Slide to G barre (3rd fret)",
            "Keep pressure during slide",
            "Then try F to A (5th fret)",
            "Minimize hand tension throughout"
          ],
          tip: "The shape stays identical - only position changes."
        }
      ]
    },
    3: {
      title: "Level 3 → 4: Bending & Speed",
      description: "Accurate bends and 16th note alternate picking",
      exercises: [
        {
          id: "m3-1",
          name: "Unison Bend Training",
          duration: "15 min",
          description: "The definitive pitch accuracy exercise. Bend to match a reference note.",
          instructions: [
            "Play 5th fret on E string (A note)",
            "Now bend 8th fret on B string UP to match that A",
            "Listen for 'beating' - wobbling sound",
            "When beating stops, you're in tune",
            "Hold the bend steady"
          ],
          tab: `Unison bend:
E|--5----5----|
B|----8b(5)---|
     bend until pitches match`,
          tip: "Use multiple fingers to bend - ring backed by middle and index."
        },
        {
          id: "m3-2",
          name: "Half-Step Bend Control",
          duration: "10 min",
          description: "Master the subtle half-step (1 fret) bend.",
          instructions: [
            "Fret 7th fret on G string",
            "Bend up to match 8th fret pitch",
            "Use tuner to verify",
            "Practice holding bend steady for 4 beats"
          ],
          tip: "Half-step bends are used constantly in blues and rock."
        },
        {
          id: "m3-3",
          name: "Whole-Step Bend Control",
          duration: "10 min",
          description: "The standard rock bend - 2 frets worth of pitch change.",
          instructions: [
            "Fret 7th fret on G string (D note)",
            "Bend up to match 9th fret pitch (E note)",
            "Use tuner initially",
            "Graduate to using your ear"
          ],
          tip: "Push toward the ceiling on G/B/E strings, pull toward floor on E/A/D."
        },
        {
          id: "m3-4",
          name: "Burst Picking",
          duration: "20 min",
          description: "Alternate between 8th notes and 16th notes to build speed control.",
          instructions: [
            "Metronome at 60 BPM",
            "Play 8th notes for 1 bar (2 per beat)",
            "Play 16th notes for 1 bar (4 per beat)",
            "Keep alternating",
            "When comfortable, increase to 70 BPM"
          ],
          tab: `8th notes:     16th notes:
|1 + 2 + 3 + 4 +|1e+a2e+a3e+a4e+a|
 D U D U D U D U  D U D U D U D U...`,
          tip: "Your picking motion should be identical for both - just faster."
        },
        {
          id: "m3-5",
          name: "Single String Speed Builder",
          duration: "15 min",
          description: "Isolate alternate picking on one string to maximize speed.",
          instructions: [
            "Choose any fret on the G string",
            "Alternate pick: Down-Up-Down-Up",
            "Start at 80 BPM, 16th notes",
            "Add 4 BPM when you can do 1 minute clean",
            "Target: 120 BPM"
          ],
          tip: "Tiny pick movements. The pick should barely leave the string."
        },
        {
          id: "m3-6",
          name: "Vibrato Development",
          duration: "10 min",
          description: "Add life to sustained notes with controlled vibrato.",
          instructions: [
            "Fret any note with ring finger",
            "Rock your hand from the wrist",
            "The finger stays locked - wrist does the work",
            "Practice slow, wide vibrato first",
            "Then fast, narrow vibrato"
          ],
          tip: "Classical vibrato goes side-to-side. Rock vibrato bends up and down."
        }
      ]
    },
    4: {
      title: "Level 4 → 5: Advanced Techniques",
      description: "Sweep picking, economy picking, and virtuoso control",
      exercises: [
        {
          id: "m4-1",
          name: "Sweep Picking: 3-String Arpeggios",
          duration: "20 min",
          description: "The foundation of sweep technique. One continuous pick motion across strings.",
          instructions: [
            "Form Am shape on strings E-B-G",
            "Pick with ONE downstroke across all 3 strings",
            "Roll your fretting finger to mute each string after playing",
            "The 'roll' is the secret - it prevents notes bleeding together"
          ],
          tab: `Am arpeggio sweep:
E|-----5------|
B|---5---5----|
G|-5-------5--|
   ↓ ↓ ↓ ↑ ↑ ↑  (one fluid motion each direction)`,
          tip: "It's not a strum - each note should be distinct."
        },
        {
          id: "m4-2",
          name: "Sweep Picking: 5-String Arpeggios",
          duration: "20 min",
          description: "Extend sweeps across more strings for dramatic effect.",
          instructions: [
            "Learn the Am shape across 5 strings",
            "One downward sweep, one upward sweep",
            "Practice SLOWLY - 50 BPM to start",
            "Sync perfectly with metronome"
          ],
          tab: `Am 5-string sweep:
E|-------12------|
B|-----13---13---|
G|---14-------14-|
D|-14-----------14|
A|----------------|`,
          tip: "Speed comes after weeks of slow practice. No shortcuts."
        },
        {
          id: "m4-3",
          name: "The Whisper Drill",
          duration: "15 min",
          description: "Play fast licks almost silently to develop economy of motion.",
          instructions: [
            "Use high-gain distortion",
            "Play your fastest lick",
            "Pick so lightly it's barely audible",
            "This forces minimal pick movement",
            "When you add normal pressure back, you'll be faster"
          ],
          tip: "This exposes any inefficiency in your picking motion."
        },
        {
          id: "m4-4",
          name: "Economy Picking",
          duration: "20 min",
          description: "Combine alternate picking with sweep motions for maximum efficiency.",
          instructions: [
            "When moving to a higher string: continue in same pick direction",
            "When moving to a lower string: continue in same pick direction",
            "Only alternate on the same string",
            "Practice scales with this approach"
          ],
          tab: `Economy picking 3NPS:
E|----------------5-7-8-|
B|------------5-7-------|
G|--------5-7-----------|
D|----5-7---------------|
A|-5-7------------------|
   D D U D D U D D U...`,
          tip: "Economy picking is the secret weapon of shred guitarists."
        },
        {
          id: "m4-5",
          name: "Hybrid Picking",
          duration: "15 min",
          description: "Use pick + fingers simultaneously for complex passages.",
          instructions: [
            "Hold pick normally",
            "Use middle finger (m) to pluck higher strings",
            "Use ring finger (a) for even higher",
            "Practice banjo-roll patterns"
          ],
          tab: `Hybrid picking pattern:
E|-----0-----0---| (a finger)
B|---0-----0-----| (m finger)
G|-0-----0-------| (pick)
   p m a p m a`,
          tip: "Country and prog players use this constantly."
        },
        {
          id: "m4-6",
          name: "Dynamic Control Mastery",
          duration: "10 min",
          description: "Play the same phrase at pp, mp, mf, f, ff dynamics.",
          instructions: [
            "Choose a simple lick",
            "Play it barely audible (pianissimo)",
            "Play it soft (piano)",
            "Medium (mezzo-forte)",
            "Loud (forte)",
            "As loud as possible (fortissimo)"
          ],
          tip: "Dynamics are what separate pros from amateurs."
        }
      ]
    }
  },

  fretboard: {
    0: {
      title: "Fretboard Basics",
      description: "Learn string names and basic navigation",
      exercises: [
        {
          id: "f0-1",
          name: "String Name Memorization",
          duration: "5 min",
          description: "Learn the open string names: E-A-D-G-B-E",
          instructions: [
            "Low to high: E-A-D-G-B-E",
            "Mnemonic: 'Eddie Ate Dynamite Good Bye Eddie'",
            "Say each string name as you pluck it",
            "Practice until instant recall"
          ],
          tip: "The two E strings are 2 octaves apart."
        },
        {
          id: "f0-2",
          name: "Fret Marker Recognition",
          duration: "5 min",
          description: "Know what fret you're on by the dot markers.",
          instructions: [
            "Single dots: frets 3, 5, 7, 9, 15, 17, 19, 21",
            "Double dots: fret 12 (octave)",
            "Practice jumping to each marker by name",
            "Call out: '5th fret!' and jump there instantly"
          ],
          tip: "The 12th fret is exactly halfway - notes repeat from there."
        },
        {
          id: "f0-3",
          name: "Chromatic Note Names",
          duration: "10 min",
          description: "Learn the 12 notes of music in order.",
          instructions: [
            "A - A# - B - C - C# - D - D# - E - F - F# - G - G#",
            "Or with flats: A - Bb - B - C - Db - D - Eb - E - F - Gb - G - Ab",
            "No sharp/flat between B-C and E-F",
            "Recite forwards and backwards"
          ],
          tip: "This is the musical alphabet. There are only 12 notes!"
        }
      ]
    },
    1: {
      title: "Level 1 → 2: E & A String Mastery",
      description: "Know every note on the two lowest strings instantly",
      exercises: [
        {
          id: "f1-1",
          name: "Low E String Note Names",
          duration: "15 min",
          description: "Memorize all notes on the low E string.",
          instructions: [
            "Open = E",
            "1st fret = F",
            "3rd fret = G",
            "5th fret = A",
            "7th fret = B",
            "8th fret = C",
            "10th fret = D",
            "12th fret = E (octave)"
          ],
          tab: `Low E string notes:
E|--0--1--3--5--7--8--10--12--|
    E  F  G  A  B  C  D   E`,
          tip: "Start with natural notes (no sharps/flats) first."
        },
        {
          id: "f1-2",
          name: "A String Note Names",
          duration: "15 min",
          description: "Memorize all notes on the A string.",
          instructions: [
            "Open = A",
            "2nd fret = B",
            "3rd fret = C",
            "5th fret = D",
            "7th fret = E",
            "8th fret = F",
            "10th fret = G",
            "12th fret = A (octave)"
          ],
          tab: `A string notes:
A|--0--2--3--5--7--8--10--12--|
    A  B  C  D  E  F  G   A`,
          tip: "The A string is 5 frets 'behind' the E string pattern."
        },
        {
          id: "f1-3",
          name: "Random Note Quiz",
          duration: "10 min",
          description: "Test yourself by finding random notes on E and A strings.",
          instructions: [
            "Use a note randomizer app or flashcards",
            "See 'G' - find it on E string (3rd fret)",
            "See 'D' - find it on A string (5th fret)",
            "Target: find any note in under 2 seconds"
          ],
          tip: "Speed comes from repetition. Do this daily."
        },
        {
          id: "f1-4",
          name: "Landmark Navigation",
          duration: "10 min",
          description: "Use fret markers as landmarks to find notes quickly.",
          instructions: [
            "5th fret E string = A (fret marker)",
            "5th fret A string = D",
            "7th fret E string = B",
            "Know these anchor points cold"
          ],
          tip: "If you know the landmarks, you can count up or down quickly."
        }
      ]
    },
    2: {
      title: "Level 2 → 3: Pentatonic & Middle Strings",
      description: "Master the 5 pentatonic boxes and D/G/B string notes",
      exercises: [
        {
          id: "f2-1",
          name: "Pentatonic Box 1",
          duration: "15 min",
          description: "The most common scale shape in rock and blues.",
          instructions: [
            "Learn the 'box' shape",
            "Root note is on E and D strings",
            "Practice ascending and descending",
            "Start in A minor (5th fret)"
          ],
          tab: `A Minor Pentatonic Box 1:
E|---------5-8-|
B|-------5-8---|
G|-----5-7-----|
D|---5-7-------|
A|-5-7---------|
E|-5-----------|`,
          tip: "This shape is moveable - slide it to change keys."
        },
        {
          id: "f2-2",
          name: "Pentatonic Box 2",
          duration: "15 min",
          description: "The second position - extends from Box 1.",
          instructions: [
            "This shape starts 3 frets up from Box 1",
            "Practice connecting Box 1 to Box 2",
            "Notice shared notes between boxes"
          ],
          tab: `A Minor Pentatonic Box 2:
E|----------8-10-|
B|--------8-10---|
G|------7-9------|
D|----7-9--------|
A|-7-8-----------|
E|---------------|`,
          tip: "Boxes overlap - use slides to connect them."
        },
        {
          id: "f2-3",
          name: "Octave Shapes",
          duration: "15 min",
          description: "Find octaves instantly using geometric patterns.",
          instructions: [
            "E string to D string: same fret, 2 strings over",
            "A string to G string: same pattern",
            "D string to B string: 3 frets up, 2 strings over (B string offset)"
          ],
          tab: `Octave shapes:
E|--5-----------|  A|--5-----------|
D|--5-----------|  G|--5-----------|
(same fret, 2 strings)

D|--5-----------|
B|------8-------|
(3 frets up due to B string tuning)`,
          tip: "Use octaves to double-check note names."
        },
        {
          id: "f2-4",
          name: "D, G, B String Note Names",
          duration: "20 min",
          description: "Extend your fretboard knowledge to the middle strings.",
          instructions: [
            "D string: D(0)-E(2)-F(3)-G(5)-A(7)-B(9)-C(10)",
            "G string: G(0)-A(2)-B(4)-C(5)-D(7)-E(9)-F(10)",
            "B string: B(0)-C(1)-D(3)-E(5)-F(6)-G(8)-A(10)"
          ],
          tip: "Use octaves from strings you know to verify."
        },
        {
          id: "f2-5",
          name: "Pentatonic Connection Exercise",
          duration: "15 min",
          description: "Play through all 5 boxes without stopping.",
          instructions: [
            "Start in Box 1 at 5th fret (Am)",
            "Slide up to Box 2",
            "Continue through Box 3, 4, 5",
            "Come back down",
            "Goal: seamless navigation"
          ],
          tip: "The fretboard is one continuous landscape, not separate boxes."
        },
        {
          id: "f2-6",
          name: "Pentatonic to Natural Minor Expansion",
          duration: "15 min",
          description: "Add the 2nd and b6th degrees to your pentatonic boxes.",
          instructions: [
            "Play Am Pentatonic Box 1 (5th fret)",
            "Now add the B note (2nd) - fret 7 on low E",
            "Add the F note (b6th) - fret 6 on high e string",
            "Practice ascending: A-B-C-D-E-F-G-A",
            "These two notes transform pentatonic into natural minor"
          ],
          tab: `Am Pentatonic + added notes (marked with *):
e|---------------5-*6*-8-|
B|-----------5-6---------|
G|-------5-7-------------|
D|---5-7-----------------|
A|-5-*7*-----------------|
E|-5-*7*-8---------------|
     ^               ^
    2nd             b6th`,
          tip: "This is the bridge from rock/blues to full melodic playing."
        },
        {
          id: "f2-7",
          name: "Relative Major/Minor Shift",
          duration: "15 min",
          description: "Play the same scale pattern, but shift your 'home base' note.",
          instructions: [
            "Play Am Pentatonic Box 1 (root on 5th fret)",
            "Now, WITHOUT moving your hand, think of C as the root",
            "You're now playing C Major Pentatonic",
            "Practice resolving phrases to A (minor sound)",
            "Then practice resolving phrases to C (major sound)",
            "Same shapes, different emotional center!"
          ],
          tab: `Same pattern, different roots:
   
Am Pentatonic (root = A):     C Major Pentatonic (root = C):
e|-------5-8-|                e|-------5-8-|
B|-----5-8---|                B|-----5-8---|
G|---5-7-----|                G|---5-7-----|
D|-5-7-------|                D|-5-7-------|
A|-5---------|                A|-5---------|
E|-----------|                E|-----------|
    ^ ROOT (A)                      ^ ROOT (C) is on the G string, fret 5`,
          tip: "This one concept doubles your scale vocabulary instantly."
        }
      ]
    },
    3: {
      title: "Level 3 → 4: CAGED System",
      description: "See chords and scales as one unified system",
      exercises: [
        {
          id: "f3-1",
          name: "CAGED Chord Forms",
          duration: "20 min",
          description: "Learn the 5 chord shapes that form the CAGED system.",
          instructions: [
            "C shape (open C chord form)",
            "A shape (open A chord form)",
            "G shape (open G chord form)",
            "E shape (open E chord form)",
            "D shape (open D chord form)",
            "Each can be moved up the neck as barre chords"
          ],
          tip: "These 5 shapes tessellate to cover the entire fretboard."
        },
        {
          id: "f3-2",
          name: "C Major in 5 Positions",
          duration: "20 min",
          description: "Play C Major chord using all 5 CAGED shapes.",
          instructions: [
            "C shape: Open position",
            "A shape: 3rd fret barre",
            "G shape: 5th fret area",
            "E shape: 8th fret barre",
            "D shape: 10th fret area"
          ],
          tip: "Same chord, 5 different voicings, 5 different tones."
        },
        {
          id: "f3-3",
          name: "CAGED Arpeggios",
          duration: "20 min",
          description: "Pick through each CAGED chord shape note by note.",
          instructions: [
            "Form each CAGED shape",
            "Pick each note individually (not strummed)",
            "This reveals the chord tones within scale patterns"
          ],
          tip: "Arpeggios are the skeleton inside scale shapes."
        },
        {
          id: "f3-4",
          name: "Chord-Scale Integration",
          duration: "20 min",
          description: "See how chord shapes fit INSIDE scale shapes.",
          instructions: [
            "Play Am pentatonic Box 1",
            "Now play Am chord in that position",
            "Notice: chord tones are WITHIN the scale",
            "Visualize the chord while playing the scale"
          ],
          tip: "This is the key to melodic soloing over chord changes."
        },
        {
          id: "f3-5",
          name: "Chord Tone Targeting",
          duration: "20 min",
          description: "Land on chord tones when the harmony changes.",
          instructions: [
            "Put on a backing track: Am - Dm - G - C",
            "When Am plays, target A, C, E, G (Am7 tones)",
            "When Dm plays, target D, F, A, C (Dm7 tones)",
            "Use scale positions but LAND on these notes",
            "Strong beats (1 and 3) should hit chord tones"
          ],
          tab: `Chord tones to target:
Am7: A - C - E - G  (root - b3 - 5 - b7)
Dm7: D - F - A - C  (root - b3 - 5 - b7)
G7:  G - B - D - F  (root - 3 - 5 - b7)
C:   C - E - G      (root - 3 - 5)

Practice landing on ROOT on beat 1,
then 3rd or 5th on beat 3.`,
          tip: "This is how jazz players 'play the changes'."
        }
      ]
    },
    4: {
      title: "Level 4 → 5: Total Visualization",
      description: "See intervals, not just notes. Complete fretboard freedom.",
      exercises: [
        {
          id: "f4-1",
          name: "3-Notes-Per-String Scales",
          duration: "20 min",
          description: "Break out of boxes with linear scale patterns.",
          instructions: [
            "Play 3 notes on each string",
            "Covers more fretboard territory",
            "Better for fast runs and position shifts"
          ],
          tab: `C Major 3NPS:
E|-------------------7-8-10-|
B|--------------8-10--------|
G|---------7-9-10-----------|
D|-----7-9-10---------------|
A|-7-8-10-------------------|
E|-8-10---------------------|`,
          tip: "Shred players prefer 3NPS for speed and consistency."
        },
        {
          id: "f4-2",
          name: "Interval Visualization: 3rds",
          duration: "15 min",
          description: "See all major and minor 3rds from any root instantly.",
          instructions: [
            "Major 3rd: 4 frets up on same string",
            "Major 3rd: 1 fret down on next higher string (for most strings)",
            "Practice finding 3rds from random roots"
          ],
          tip: "3rds define major vs minor quality."
        },
        {
          id: "f4-3",
          name: "Interval Visualization: 5ths",
          duration: "15 min",
          description: "Power chord shape = root + 5th. See 5ths everywhere.",
          instructions: [
            "5th: 2 frets up, 1 string higher",
            "This is your power chord shape",
            "Find all 5ths from random starting points"
          ],
          tip: "5ths are the foundation of rock guitar."
        },
        {
          id: "f4-4",
          name: "Single String Soloing",
          duration: "15 min",
          description: "Solo using only ONE string. Forces horizontal thinking.",
          instructions: [
            "Put on a backing track",
            "Solo using only the G string",
            "You must navigate the whole neck horizontally",
            "This breaks box patterns completely"
          ],
          tip: "Combine with vertical movement after mastering horizontal."
        },
        {
          id: "f4-5",
          name: "Instant Interval Quiz",
          duration: "15 min",
          description: "Find specific intervals from random roots in under 3 seconds.",
          instructions: [
            "Root: D. Find the Major 3rd (F#)",
            "Root: G. Find the Minor 7th (F)",
            "Root: A. Find the Perfect 5th (E)",
            "Speed goal: instant recognition"
          ],
          tip: "This is how jazz players navigate changes."
        }
      ]
    }
  },

  theory: {
    0: {
      title: "Theory Foundations",
      description: "Basic musical concepts every guitarist should know",
      exercises: [
        {
          id: "t0-1",
          name: "Half Steps and Whole Steps",
          duration: "10 min",
          description: "Understand the building blocks of all scales and chords.",
          instructions: [
            "Half step = 1 fret (E to F)",
            "Whole step = 2 frets (E to F#)",
            "Adjacent frets are always half steps",
            "Practice identifying both on guitar"
          ],
          tip: "Half steps create tension. Whole steps are more stable."
        },
        {
          id: "t0-2",
          name: "Major vs Minor Sound",
          duration: "10 min",
          description: "Train your ear to distinguish happy from sad.",
          instructions: [
            "Play C Major chord - notice 'happy' sound",
            "Play C Minor chord - notice 'sad' sound",
            "The difference is ONE note (E vs Eb)",
            "Practice identifying by ear"
          ],
          tip: "Major = 4 half steps from root to 3rd. Minor = 3."
        },
        {
          id: "t0-3",
          name: "Counting Beats",
          duration: "10 min",
          description: "Understand basic time signatures.",
          instructions: [
            "4/4 time: 4 beats per measure",
            "Count: 1-2-3-4, 1-2-3-4",
            "The '1' is the strongest beat",
            "Practice counting along with songs"
          ],
          tip: "95% of rock/pop music is in 4/4 time."
        }
      ]
    },
    1: {
      title: "Level 1 → 2: The Major Scale",
      description: "The foundation of Western music theory",
      exercises: [
        {
          id: "t1-1",
          name: "Major Scale Formula",
          duration: "15 min",
          description: "Memorize the pattern: W-W-H-W-W-W-H",
          instructions: [
            "W = Whole step (2 frets)",
            "H = Half step (1 fret)",
            "C Major: C-D-E-F-G-A-B-C",
            "Notice: no sharps or flats in C Major",
            "Apply formula starting from any note"
          ],
          tip: "This formula works for ALL major scales."
        },
        {
          id: "t1-2",
          name: "Build Major Scales",
          duration: "20 min",
          description: "Construct major scales from any starting note.",
          instructions: [
            "Start on G",
            "Apply W-W-H-W-W-W-H",
            "G-A-B-C-D-E-F#-G",
            "The F# is required to maintain the formula",
            "Practice with D, A, E, F"
          ],
          tip: "Every major scale has a unique set of sharps or flats."
        },
        {
          id: "t1-3",
          name: "Chord Construction Basics",
          duration: "15 min",
          description: "Understand how chords are built from scales.",
          instructions: [
            "Major chord = 1st, 3rd, 5th notes of major scale",
            "C Major scale: C-D-E-F-G-A-B",
            "C Major chord: C-E-G (1-3-5)",
            "Minor chord = 1, b3, 5"
          ],
          tip: "All chords are built by stacking specific intervals."
        },
        {
          id: "t1-4",
          name: "Scale Degree Numbers",
          duration: "10 min",
          description: "Learn to think in numbers, not just note names.",
          instructions: [
            "In C: C=1, D=2, E=3, F=4, G=5, A=6, B=7",
            "In G: G=1, A=2, B=3, C=4, D=5, E=6, F#=7",
            "Numbers stay the same regardless of key",
            "Practice naming degrees in different keys"
          ],
          tip: "This prepares you for the Nashville Number System."
        }
      ]
    },
    2: {
      title: "Level 2 → 3: Diatonic Harmony",
      description: "Chords that naturally occur in a key",
      exercises: [
        {
          id: "t2-1",
          name: "Harmonizing the Major Scale",
          duration: "20 min",
          description: "Build a chord on each degree of the major scale.",
          instructions: [
            "Stack 3rds from each scale degree",
            "I = Major, ii = minor, iii = minor",
            "IV = Major, V = Major, vi = minor",
            "vii° = diminished"
          ],
          tab: `Key of C:
I    ii   iii  IV   V    vi   vii°
C    Dm   Em   F    G    Am   Bdim
Maj  min  min  Maj  Maj  min  dim`,
          tip: "Uppercase = Major, lowercase = minor."
        },
        {
          id: "t2-2",
          name: "The Nashville Number System",
          duration: "20 min",
          description: "Analyze chord progressions as numbers.",
          instructions: [
            "C-Am-F-G becomes 1-6m-4-5 (in key of C)",
            "Same progression in G: G-Em-C-D",
            "Numbers make transposing instant",
            "Practice converting song charts to numbers"
          ],
          tip: "Session musicians use this to transpose on the fly."
        },
        {
          id: "t2-3",
          name: "Common Progressions",
          duration: "15 min",
          description: "Recognize the most used chord progressions.",
          instructions: [
            "I-IV-V (1-4-5): Blues, rock",
            "I-V-vi-IV (1-5-6m-4): Pop ballads",
            "ii-V-I (2m-5-1): Jazz",
            "I-vi-IV-V (1-6m-4-5): 50s rock"
          ],
          tip: "90% of popular music uses these progressions."
        },
        {
          id: "t2-4",
          name: "Circle of Fifths Navigation",
          duration: "20 min",
          description: "Understand key relationships.",
          instructions: [
            "Moving clockwise: add sharps (C→G→D→A...)",
            "Moving counter-clockwise: add flats (C→F→Bb→Eb...)",
            "Adjacent keys share 6 of 7 notes",
            "Memorize the circle for instant key knowledge"
          ],
          tip: "The Circle is your roadmap for all of music theory."
        }
      ]
    },
    3: {
      title: "Level 3 → 4: Modes & Extensions",
      description: "Beyond basic major and minor",
      exercises: [
        {
          id: "t3-1",
          name: "The 7 Modes Introduction",
          duration: "20 min",
          description: "Each mode starts on a different degree of the major scale.",
          instructions: [
            "Ionian (1): The major scale itself",
            "Dorian (2): Minor with raised 6th",
            "Phrygian (3): Minor with b2",
            "Lydian (4): Major with #4",
            "Mixolydian (5): Major with b7",
            "Aeolian (6): Natural minor",
            "Locrian (7): Diminished - rarely used"
          ],
          tip: "Modes are different 'colors' of the same notes."
        },
        {
          id: "t3-2",
          name: "Modal Drone Practice",
          duration: "20 min",
          description: "Hear how each mode sounds against a root.",
          instructions: [
            "Record or loop an E bass note",
            "Play E Ionian (E major scale)",
            "Then E Dorian, E Phrygian, etc.",
            "Keep the same root, change the mode",
            "Notice the different emotional colors"
          ],
          tip: "Same notes, different starting point = completely different sound."
        },
        {
          id: "t3-3",
          name: "7th Chord Construction",
          duration: "20 min",
          description: "Add the 7th for richer chord sounds.",
          instructions: [
            "Major 7th: 1-3-5-7 (dreamy)",
            "Dominant 7th: 1-3-5-b7 (bluesy tension)",
            "Minor 7th: 1-b3-5-b7 (smooth)",
            "Practice building each from C"
          ],
          tip: "7ths add sophistication to your chord vocabulary."
        },
        {
          id: "t3-4",
          name: "Extension Math",
          duration: "15 min",
          description: "Understand 9ths, 11ths, and 13ths.",
          instructions: [
            "9th = 2nd, up an octave",
            "11th = 4th, up an octave",
            "13th = 6th, up an octave",
            "Extensions stack on top of 7th chords"
          ],
          tip: "A 'C9' chord has 1-3-5-b7-9 (C-E-G-Bb-D)."
        }
      ]
    },
    4: {
      title: "Level 4 → 5: Advanced Harmony",
      description: "Secondary dominants, substitutions, and reharmonization",
      exercises: [
        {
          id: "t4-1",
          name: "Secondary Dominants",
          duration: "25 min",
          description: "Insert V7 chords that resolve to non-tonic chords.",
          instructions: [
            "Want to emphasize the ii chord? Insert V7/ii before it",
            "In C: C → A7 → Dm (A7 is V7 of Dm)",
            "This creates temporary key changes",
            "Practice inserting secondary dominants in progressions"
          ],
          tab: `Original: C - Dm - G - C
With sec. dom: C - A7 - Dm - D7 - G - C`,
          tip: "Secondary dominants add tension and sophistication."
        },
        {
          id: "t4-2",
          name: "Tritone Substitution",
          duration: "20 min",
          description: "Replace V7 chords with V7 a tritone away.",
          instructions: [
            "G7 (V7 in C) can become Db7",
            "They share the same tritone (B and F)",
            "Creates chromatic bass movement: Db7 → C",
            "Very jazzy sound"
          ],
          tip: "Tritone = 6 half steps (3 whole tones)."
        },
        {
          id: "t4-3",
          name: "Modal Interchange",
          duration: "20 min",
          description: "Borrow chords from parallel minor/major.",
          instructions: [
            "In C major, you can borrow from C minor",
            "bVII: Bb major (from C minor)",
            "iv: Fm (from C minor)",
            "bVI: Ab major (from C minor)",
            "Creates unexpected but pleasing colors"
          ],
          tip: "The 'Creep' progression uses bVII and iv from modal interchange."
        },
        {
          id: "t4-4",
          name: "Reharmonization Practice",
          duration: "25 min",
          description: "Take a simple progression and make it complex.",
          instructions: [
            "Start: C - F - G - C",
            "Add 7ths: Cmaj7 - Fmaj7 - G7 - Cmaj7",
            "Add ii-Vs: Cmaj7 - Gm7-C7-Fmaj7 - Dm7-G7 - Cmaj7",
            "Add subs: Cmaj7 - Gm7-Gb7-Fmaj7 - Dm7-Db7 - Cmaj7"
          ],
          tip: "Reharmonization is how jazz players personalize standards."
        }
      ]
    }
  },

  rhythm: {
    0: {
      title: "Rhythm Fundamentals",
      description: "Finding and keeping a steady beat",
      exercises: [
        {
          id: "r0-1",
          name: "Foot Tap Basics",
          duration: "10 min",
          description: "Your foot is your internal metronome.",
          instructions: [
            "Play a song you know well",
            "Tap your foot on every beat",
            "Your foot should never stop",
            "Foot down = strong beat, foot up = weak beat"
          ],
          tip: "If your foot stops, you've lost the beat."
        },
        {
          id: "r0-2",
          name: "Clapping on 1 and 3",
          duration: "10 min",
          description: "Find the strong beats in 4/4 time.",
          instructions: [
            "Put on a simple song",
            "Clap ONLY on beats 1 and 3",
            "1 (clap) 2 3 (clap) 4",
            "These are the 'downbeats'"
          ],
          tip: "Most people naturally tap their foot on 1 and 3."
        },
        {
          id: "r0-3",
          name: "Clapping the Backbeat",
          duration: "10 min",
          description: "The backbeat (2 and 4) is the heartbeat of rock and pop.",
          instructions: [
            "Clap ONLY on beats 2 and 4",
            "1 (wait) 2 (clap) 3 (wait) 4 (clap)",
            "This is where the snare drum usually hits",
            "Practice until it feels natural"
          ],
          tip: "The backbeat is what makes music 'groove'."
        }
      ]
    },
    1: {
      title: "Level 1 → 2: Steady 8ths",
      description: "Constant motion and basic subdivisions",
      exercises: [
        {
          id: "r1-1",
          name: "Metronome Training: The Click",
          duration: "15 min",
          description: "Lock in with the metronome until it 'disappears'.",
          instructions: [
            "Set metronome to 60 BPM",
            "Strum on each click",
            "Goal: your strum and click should be ONE sound",
            "If you hear them separately, you're off"
          ],
          tip: "When perfectly locked, the click seems to disappear."
        },
        {
          id: "r1-2",
          name: "8th Note Strumming",
          duration: "15 min",
          description: "Down-Up-Down-Up continuously.",
          instructions: [
            "Count: 1-&-2-&-3-&-4-&",
            "Down on numbers, Up on '&'",
            "Arm should move like a pendulum",
            "Never stop the arm motion"
          ],
          tab: `8th note strumming:
  1  &  2  &  3  &  4  &
  D  U  D  U  D  U  D  U
  ↓  ↑  ↓  ↑  ↓  ↑  ↓  ↑`,
          tip: "Your arm swings constantly even when you're not hitting strings."
        },
        {
          id: "r1-3",
          name: "Missing Strums (Ghost Strums)",
          duration: "15 min",
          description: "Keep arm moving but miss the strings intentionally.",
          instructions: [
            "Strum pattern: D - D U - U D U",
            "Arm still moves on the rests",
            "Just miss the strings on silent beats",
            "This is how all strumming patterns work"
          ],
          tip: "The arm NEVER stops. You just 'miss' the strings."
        },
        {
          id: "r1-4",
          name: "Accent Control",
          duration: "10 min",
          description: "Make some strums louder than others.",
          instructions: [
            "Play straight 8ths",
            "Accent beat 1 strongly",
            "All other beats softer",
            "Then try accenting only 2 and 4"
          ],
          tip: "Dynamics create groove and interest."
        }
      ]
    },
    2: {
      title: "Level 2 → 3: Syncopation & 16ths",
      description: "Off-beat accents and faster subdivisions",
      exercises: [
        {
          id: "r2-1",
          name: "Palm Mute Control",
          duration: "15 min",
          description: "Control sustain with your picking hand.",
          instructions: [
            "Rest palm edge lightly on strings near bridge",
            "Strings should be slightly muted, not dead",
            "Practice switching between muted and open",
            "Essential for rock and punk rhythms"
          ],
          tip: "Too much pressure = dead notes. Too little = no muting."
        },
        {
          id: "r2-2",
          name: "16th Note Grid",
          duration: "20 min",
          description: "Feel the 1-e-&-a subdivision.",
          instructions: [
            "Count: 1-e-&-a-2-e-&-a-3-e-&-a-4-e-&-a",
            "16 subdivisions per measure",
            "Practice counting at 60 BPM",
            "Tap each subdivision with your hand"
          ],
          tab: `16th notes in one beat:
|1  e  &  a |
|D  U  D  U |`,
          tip: "This is the 'funk grid' - all funk rhythms live here."
        },
        {
          id: "r2-3",
          name: "Syncopation: Hitting the '&'",
          duration: "15 min",
          description: "Accent the off-beats for rhythmic tension.",
          instructions: [
            "In 8ths: accent only the '&' beats",
            "1 & 2 & 3 & 4 & (bold = accented)",
            "This is the reggae/ska feel",
            "Practice until natural"
          ],
          tip: "Syncopation = accenting the unexpected beats."
        },
        {
          id: "r2-4",
          name: "The Muting Game",
          duration: "15 min",
          description: "Keep strumming, only let chord through on specific beats.",
          instructions: [
            "Strum 8ths continuously",
            "Left hand mutes (lifts slightly) on all beats",
            "Press down only on 2 and 4 (backbeat)",
            "Creates percussive funk pattern"
          ],
          tip: "Your right hand never stops. Left hand controls rhythm."
        },
        {
          id: "r2-5",
          name: "Classic Funk Pattern",
          duration: "20 min",
          description: "The signature 16th-note funk strum.",
          instructions: [
            "Pattern: 1-e-&-a-2-e-&-a",
            "Scratch (mute) on most, chord on some",
            "Practice the 'Bo Diddley' beat first",
            "Graduate to James Brown patterns"
          ],
          tab: `Funk pattern:
|1  e  &  a  2  e  &  a |
|x  x  >  x  x  >  x  > |
x = muted scratch, > = open chord`,
          tip: "Funk is about what you DON'T play."
        }
      ]
    },
    3: {
      title: "Level 3 → 4: Groove & Pocket",
      description: "Lock in with drums and find 'the pocket'",
      exercises: [
        {
          id: "r3-1",
          name: "Gap Clicking",
          duration: "20 min",
          description: "Metronome only on beat 1. You fill the rest.",
          instructions: [
            "Set metronome to click only on beat 1 of each bar",
            "You play all four beats",
            "If you drift, you'll miss the '1'",
            "This builds internal timekeeping"
          ],
          tip: "If you always hear the click, increase difficulty."
        },
        {
          id: "r3-2",
          name: "Drum Loop Locking",
          duration: "20 min",
          description: "Lock your strumming to a real drum groove.",
          instructions: [
            "Find a drum loop (YouTube, app)",
            "Listen for the kick and snare pattern",
            "Match your accents to the kick/snare",
            "Strum should become 'invisible' with drums"
          ],
          tip: "The best rhythm guitarists are inaudible - they merge with drums."
        },
        {
          id: "r3-3",
          name: "Playing Behind the Beat",
          duration: "15 min",
          description: "Intentionally lag for a laid-back feel.",
          instructions: [
            "Play just a hair AFTER the click",
            "Like you're 'dragging'",
            "Common in blues and ballads",
            "Practice with metronome to control the lag"
          ],
          tip: "Behind = relaxed/sexy. Ahead = urgent/exciting."
        },
        {
          id: "r3-4",
          name: "Playing On Top of the Beat",
          duration: "15 min",
          description: "Intentionally push for an urgent feel.",
          instructions: [
            "Play just a hair BEFORE the click",
            "Creates excitement and drive",
            "Common in punk and metal",
            "Don't rush - controlled push"
          ],
          tip: "There's a difference between 'on top' and 'rushing'."
        },
        {
          id: "r3-5",
          name: "Accent Shifting Exercise",
          duration: "15 min",
          description: "Move the accent around the 16th note grid.",
          instructions: [
            "Play 16th notes, accent the '1' only",
            "Then accent only the 'e'",
            "Then only the '&'",
            "Then only the 'a'",
            "Feel how each creates different groove"
          ],
          tip: "Moving accents by one 16th completely changes the feel."
        }
      ]
    },
    4: {
      title: "Level 4 → 5: Odd Times & Polyrhythm",
      description: "Break free from 4/4 and layer rhythms",
      exercises: [
        {
          id: "r4-1",
          name: "5/4 Time Signature",
          duration: "20 min",
          description: "Five beats per measure. Used in prog and jazz.",
          instructions: [
            "Count: 1-2-3-4-5, 1-2-3-4-5",
            "Group as 3+2 or 2+3",
            "Listen to: Take Five (Dave Brubeck)",
            "Practice strumming in 5"
          ],
          tip: "Mnemonic: 'TA-KA-TA-KI-TA' (3+2 grouping)."
        },
        {
          id: "r4-2",
          name: "7/8 Time Signature",
          duration: "20 min",
          description: "Seven 8th notes per measure.",
          instructions: [
            "Group as 4+3 or 3+4 or 2+2+3",
            "Listen to: Money (Pink Floyd)",
            "Count: 1-2-3-4-5-6-7",
            "Practice until it feels natural"
          ],
          tip: "It helps to think of it as '4/4 missing one 8th note'."
        },
        {
          id: "r4-3",
          name: "3 Over 4 Polyrhythm",
          duration: "25 min",
          description: "Play 3 evenly-spaced notes over 4 beats.",
          instructions: [
            "Set metronome to 60 BPM",
            "Play 3 notes spread evenly across 4 clicks",
            "Mnemonic: 'Pass-The-God-Damn-But-Ter' (6 syllables over 4 beats)",
            "Each note lands on a different subdivision"
          ],
          tab: `3 over 4:
Metronome: |1   2   3   4   |
Your notes:|1     2     3   |`,
          tip: "Polyrhythms create tension that resolves on the '1'."
        },
        {
          id: "r4-4",
          name: "4 Over 3 Polyrhythm",
          duration: "20 min",
          description: "The reverse: 4 notes over 3 beats.",
          instructions: [
            "Set metronome to click in 3",
            "Play 4 evenly-spaced notes",
            "Mnemonic: 'Pass-The-But-Ter'",
            "Common in African and Latin music"
          ],
          tip: "Combine with 3 over 4 for complex textures."
        },
        {
          id: "r4-5",
          name: "Metric Modulation",
          duration: "25 min",
          description: "Shift tempo by reinterpreting subdivisions.",
          instructions: [
            "Play 8th notes at 120 BPM",
            "Now treat those 8ths as triplets",
            "Effective new tempo: 80 BPM",
            "This is a controlled tempo change"
          ],
          tip: "Metric modulation is how prog bands shift tempos seamlessly."
        }
      ]
    }
  },

  ear: {
    0: {
      title: "Ear Training Foundations",
      description: "Connecting your ears to your fingers",
      exercises: [
        {
          id: "e0-1",
          name: "Pitch Matching",
          duration: "10 min",
          description: "Sing the note you hear.",
          instructions: [
            "Play a single note on guitar",
            "Close your eyes",
            "Hum or sing that pitch",
            "Play again to verify",
            "Repeat until instant accuracy"
          ],
          tip: "Don't move on until you can match any note within 2 seconds."
        },
        {
          id: "e0-2",
          name: "High vs Low",
          duration: "10 min",
          description: "Identify which of two notes is higher.",
          instructions: [
            "Have someone play two notes (or use an app)",
            "Say 'first' or 'second' for which is higher",
            "Start with notes far apart",
            "Gradually move them closer together"
          ],
          tip: "This is the most fundamental ear skill."
        },
        {
          id: "e0-3",
          name: "Major vs Minor Chords",
          duration: "10 min",
          description: "Distinguish 'happy' from 'sad' sounds.",
          instructions: [
            "Play C Major, then C Minor",
            "Notice the emotional difference",
            "Have someone play random M/m chords",
            "Identify each as Major or Minor"
          ],
          tip: "Major = bright, Minor = dark. Start here before intervals."
        }
      ]
    },
    1: {
      title: "Level 1 → 2: Basic Melody",
      description: "Figure out simple tunes by ear",
      exercises: [
        {
          id: "e1-1",
          name: "The Hum Test",
          duration: "15 min",
          description: "Sing before you play.",
          instructions: [
            "Think of a simple melody (Happy Birthday)",
            "Hum the first few notes",
            "Find those notes on ONE string",
            "Compare to your humming",
            "Correct as needed"
          ],
          tip: "Your voice is the bridge between your ear and your hands."
        },
        {
          id: "e1-2",
          name: "Nursery Rhyme Transcription",
          duration: "20 min",
          description: "Figure out melodies you already know.",
          instructions: [
            "Pick: Mary Had a Little Lamb",
            "Start on the 5th fret, G string (C note)",
            "Go DOWN for 'Ma-ry', same-same for 'had a'",
            "Use trial and error - no tabs!",
            "Try: Twinkle Twinkle, Hot Cross Buns"
          ],
          tip: "Use songs you know by heart - no learning new melodies."
        },
        {
          id: "e1-3",
          name: "Finding the Root Note",
          duration: "15 min",
          description: "Identify the tonal center of a song.",
          instructions: [
            "Play any song you like",
            "Find the note that feels like 'home'",
            "Usually the bass note of the first or last chord",
            "Sing that note, then find it on guitar"
          ],
          tip: "The root is where the song 'wants to rest'."
        },
        {
          id: "e1-4",
          name: "Call and Response",
          duration: "15 min",
          description: "Repeat short phrases you hear.",
          instructions: [
            "Use an app or have someone play 3-4 notes",
            "Immediately play them back",
            "Start simple, add more notes",
            "This builds melodic memory"
          ],
          tip: "This is how jazz musicians learn - 'repeat after me'."
        }
      ]
    },
    2: {
      title: "Level 2 → 3: Intervals",
      description: "Recognize the distance between notes",
      exercises: [
        {
          id: "e2-1",
          name: "Interval Reference Songs",
          duration: "20 min",
          description: "Associate intervals with famous melodies.",
          instructions: [
            "Minor 2nd: Jaws theme (duh-nuh)",
            "Major 2nd: Happy Birthday (Hap-py)",
            "Minor 3rd: Greensleeves (first 2 notes)",
            "Major 3rd: Kumbaya / Oh When the Saints",
            "Perfect 4th: Here Comes the Bride",
            "Perfect 5th: Star Wars (first 2 notes)",
            "Octave: Somewhere Over the Rainbow"
          ],
          tip: "Build a personal library of reference songs."
        },
        {
          id: "e2-2",
          name: "Interval Singing",
          duration: "15 min",
          description: "Sing intervals before playing them.",
          instructions: [
            "Play a reference pitch",
            "Sing a 5th above it",
            "Check by playing the 5th",
            "Repeat for all intervals"
          ],
          tip: "If you can sing it, you can hear it."
        },
        {
          id: "e2-3",
          name: "Interval Identification Game",
          duration: "20 min",
          description: "Name intervals as they're played.",
          instructions: [
            "Use an ear training app (Teoria, EarMaster)",
            "Start with just 2-3 intervals",
            "Add more as you master each",
            "Goal: identify all 12 intervals"
          ],
          tip: "Spend more time on the intervals you miss most."
        },
        {
          id: "e2-4",
          name: "Bass Line Transcription",
          duration: "25 min",
          description: "Transcribe the root movement of songs.",
          instructions: [
            "Play a simple song (Beatles, etc.)",
            "Ignore melody - listen only to bass",
            "Find each bass note on your low E/A strings",
            "Write down the progression: C-G-Am-F"
          ],
          tip: "The bass often plays the root - your chord map."
        }
      ]
    },
    3: {
      title: "Level 3 → 4: Chord Quality",
      description: "Identify chord types by sound alone",
      exercises: [
        {
          id: "e3-1",
          name: "Triad Quality Identification",
          duration: "20 min",
          description: "Major, Minor, Diminished, Augmented by ear.",
          instructions: [
            "Major: happy, stable",
            "Minor: sad, dark",
            "Diminished: tense, unstable, horror movie",
            "Augmented: weird, dreamy, floaty",
            "Practice identifying each"
          ],
          tip: "Augmented and Diminished are rare but distinctive."
        },
        {
          id: "e3-2",
          name: "7th Chord Quality ID",
          duration: "25 min",
          description: "Distinguish Maj7, Dom7, Min7, Min7b5.",
          instructions: [
            "Maj7: dreamy, jazzy, sophisticated",
            "Dom7: bluesy, wants to resolve",
            "Min7: smooth, mellow, sad but pretty",
            "Min7b5: very dark, noir, mysterious",
            "Practice with backing tracks or apps"
          ],
          tip: "The 7th adds 'flavor' - learn to taste each one."
        },
        {
          id: "e3-3",
          name: "Sing-Then-Play",
          duration: "20 min",
          description: "Improvise by singing first.",
          instructions: [
            "Put on a backing track",
            "Sing an improvised phrase",
            "THEN play what you just sang",
            "Your ear leads, fingers follow"
          ],
          tip: "This is how you develop your own 'voice' on guitar."
        },
        {
          id: "e3-4",
          name: "ii-V-I Recognition",
          duration: "20 min",
          description: "Hear the most common jazz progression.",
          instructions: [
            "ii-V-I in C: Dm7-G7-Cmaj7",
            "Learn to hear the 'journey' home",
            "ii = preparation, V = tension, I = resolution",
            "Listen for this in jazz and pop songs"
          ],
          tip: "Once you hear ii-V-I, you'll find it everywhere."
        }
      ]
    },
    4: {
      title: "Level 4 → 5: Active Transcription",
      description: "Transcribe complex music by ear",
      exercises: [
        {
          id: "e4-1",
          name: "Mental Transcription",
          duration: "30 min",
          description: "Write music down BEFORE touching your guitar.",
          instructions: [
            "Listen to a solo or melody",
            "Write/notate what you hear on paper",
            "Then verify with guitar",
            "This builds true audiation"
          ],
          tip: "No guitar in hand until you've written it. This is hard!"
        },
        {
          id: "e4-2",
          name: "Chord Extension Recognition",
          duration: "25 min",
          description: "Identify 9ths, 11ths, 13ths by ear.",
          instructions: [
            "9th: adds brightness/openness",
            "11th: adds tension (often #11)",
            "13th: adds soulfulness",
            "Practice with jazz recordings"
          ],
          tip: "Extensions add color without changing the basic quality."
        },
        {
          id: "e4-3",
          name: "Emotional Chord Mapping",
          duration: "20 min",
          description: "Associate complex chords with emotions.",
          instructions: [
            "Maj7: nostalgic, dreamy",
            "Min7b5: film noir, suspense",
            "Dom7#9: funky, Hendrix-y",
            "Maj7#11: ethereal, Lydian",
            "Build your emotional vocabulary"
          ],
          tip: "Great players don't think intervals - they feel emotions."
        },
        {
          id: "e4-4",
          name: "Instant Playback",
          duration: "25 min",
          description: "Hear a phrase, play it back immediately.",
          instructions: [
            "Listen to a 4-bar phrase of a solo",
            "Pause playback",
            "Play it back immediately (one take)",
            "Compare to original",
            "This is 'audiation' in action"
          ],
          tip: "Delay between hearing and playing should be minimal."
        },
        {
          id: "e4-5",
          name: "Full Solo Transcription",
          duration: "60 min",
          description: "Transcribe an entire solo by ear.",
          instructions: [
            "Pick a short solo (1-2 minutes)",
            "Slow it down (apps can help)",
            "Transcribe phrase by phrase",
            "Write it in tab or notation",
            "Learn to play it exactly"
          ],
          tip: "This is the ultimate ear training. Do it regularly."
        }
      ]
    }
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PRACTICE_LIBRARY };
}
