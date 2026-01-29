const CURRICULUM_DATA = {
  mechanics: {
    1: {
      title: "Level 1 → 2: Building Foundation",
      drills: [
        {
          name: "The Perfect Press",
          description: "Press a fret, pick, and slowly release pressure until the note mutes. Find the minimum pressure required to ring the note. This eliminates tension.",
          tab: null
        },
        {
          name: "The Gliding Spider",
          description: "Hold the index finger down to stretch the tendons while doing chromatic exercises.",
          tab: `E |----------------------------------------|
A |---------2-3-4-----------3-4-5----------|
E |-1-(hold)-------2-(hold)-------3-(hold)-|
     i      m r p   m      r p i   r      p`
        }
      ]
    },
    2: {
      title: "Level 2 → 3: Barre Chord Mastery",
      drills: [
        {
          name: "Barre Chord Push-ups",
          description: "Form F Major. Strum. Release hand completely. Repeat 50x/day. This builds the specific muscle memory.",
          tab: null
        },
        {
          name: "Legato Isolation",
          description: "Scale runs using only the left hand (no picking). This forces clean hammer-ons and pull-offs.",
          tab: null
        },
        {
          name: "The Gravity Hang",
          description: "Use the weight of your arm to pull back on the guitar body, levering the neck into your fingers. The thumb should not squeeze; it merely stabilizes.",
          tab: null
        }
      ]
    },
    3: {
      title: "Level 3 → 4: Precision & Speed",
      drills: [
        {
          name: "Unison Bends",
          description: "Verify pitch accuracy by bending a note to match a static string. Listen for the 'wobble' (beat frequency) to disappear.",
          tab: `Unison Bend Exercise:
E |--5--5--5--|  ← Reference note (A)
B |----8b(A)--|  ← Bend G up a whole step to match the A
     
Play the 5th fret E string (A note), then bend
the 8th fret B string (G note) up until it matches.
When the 'wobble' disappears, you're in tune!`
        },
        {
          name: "Burst Picking",
          description: "Metronome at 60 BPM. Cycle between 8th notes and 16th notes to calibrate your internal clock.",
          tab: null
        }
      ]
    },
    4: {
      title: "Level 4 → 5: Virtuoso Techniques",
      drills: [
        {
          name: "Sweep Arpeggios",
          description: "Focus on 'rolling' the finger to mute the string you just left. Economy of motion is key.",
          tab: null
        },
        {
          name: "The Whisper Drill",
          description: "Play your fastest lick with high-gain distortion, but pick so lightly it is almost silent. This forces economy of motion.",
          tab: null
        }
      ]
    }
  },
  fretboard: {
    1: {
      title: "Level 1 → 2: Learning the Grid",
      drills: [
        {
          name: "The Alphabet Game",
          description: "Play the chromatic scale on Low E, saying note names aloud. E-F-F#-G-G#-A... all the way to the 12th fret.",
          tab: null
        },
        {
          name: "Dot Navigation",
          description: "Memorize fretboard landmarks: 3rd fret (G), 5th fret (A), 7th fret (B), 12th fret (E octave).",
          tab: null
        }
      ]
    },
    2: {
      title: "Level 2 → 3: Connecting Patterns",
      drills: [
        {
          name: "Octave Mapping",
          description: "Find a note on the A string. Use the 'same fret, 2 strings up' shape to find the octave.",
          tab: `Octave Shapes:
E string root → D string (same fret, 2 strings up)
A string root → G string (same fret, 2 strings up)
D string root → B string (3 frets up, 2 strings up - B string tuning offset)`
        },
        {
          name: "Pentatonic Connecting",
          description: "Practice sliding between Box 1 and Box 2 horizontally. Don't stay trapped in one position.",
          tab: null
        }
      ]
    },
    3: {
      title: "Level 3 → 4: CAGED Mastery",
      drills: [
        {
          name: "CAGED Arpeggios",
          description: "Don't just hold the chord shape; pick the individual notes of each chord in all 5 CAGED positions.",
          tab: null
        },
        {
          name: "The Chord-Scale Mesh",
          description: "Visualize the chord shape INSIDE the scale shape. They overlap!",
          tab: `C Major (A-Shape at 3rd fret):
Chord: X-3-5-5-5-3
Scale: 3-5 on A, 2-5 on D, 2-5 on G...`
        }
      ]
    },
    4: {
      title: "Level 4 → 5: Total Freedom",
      drills: [
        {
          name: "Single String Limitation",
          description: "Improvise a solo using only the G string. This breaks 'vertical box' habits and forces horizontal thinking.",
          tab: null
        },
        {
          name: "Interval Hunting",
          description: "Pick a root note (e.g., A). Find every Major 3rd (C#) on the entire neck instantly, without counting frets.",
          tab: null
        }
      ]
    }
  },
  theory: {
    1: {
      title: "Level 1 → 2: The Basics",
      drills: [
        {
          name: "The Major Scale Formula",
          description: "Memorize: W-W-H-W-W-W-H (Whole step, Half step). This is the foundation of all Western music.",
          tab: null
        },
        {
          name: "Chord Construction",
          description: "A Major chord = 1st, 3rd, and 5th note of that major scale. A Minor chord = 1, b3, 5.",
          tab: null
        }
      ]
    },
    2: {
      title: "Level 2 → 3: Diatonic Harmony",
      drills: [
        {
          name: "Harmonizing the Major Scale",
          description: "Build triads on every note of C Major:",
          tab: `I  (Major):  C
ii (minor):  Dm
iii(minor):  Em
IV (Major):  F
V  (Major):  G
vi (minor):  Am
vii(dim):    Bdim`
        },
        {
          name: "Nashville Number System",
          description: "Analyze songs as numbers (I - IV - V) rather than chord names. This makes transposing instant.",
          tab: null
        }
      ]
    },
    3: {
      title: "Level 3 → 4: Modes & Extensions",
      drills: [
        {
          name: "Modal Drone Practice",
          description: "Record a Low E drone. Play E Ionian, then E Lydian (#4), then E Mixolydian (b7). Hear the difference!",
          tab: null
        },
        {
          name: "Extension Math",
          description: "A 9th is just the 2nd note up an octave. An 11th is the 4th. A 13th is the 6th. Simple!",
          tab: null
        }
      ]
    },
    4: {
      title: "Level 4 → 5: Advanced Harmony",
      drills: [
        {
          name: "The 'V of V' (Secondary Dominant)",
          description: "Insert a Dominant 7th chord based on the 5th of your target chord.",
          tab: `Example: C → G progression
Target: G. The 5th of G is D.
Insert D7 before G.
Result: C → D7 → G`
        },
        {
          name: "Tritone Substitution",
          description: "Replace a V7 chord with the V7 chord six semitones away. G7 becomes Db7. They share the same tritone!",
          tab: null
        }
      ]
    }
  },
  rhythm: {
    1: {
      title: "Level 1 → 2: Finding the Pulse",
      drills: [
        {
          name: "Metronome 101",
          description: "Set click to 80 BPM. Clap BETWEEN the clicks (the '&'). This trains you to feel subdivisions.",
          tab: null
        }
      ]
    },
    2: {
      title: "Level 2 → 3: Strumming Control",
      drills: [
        {
          name: "The Muting Game",
          description: "Keep the right hand moving Down-Up continuously. Only squeeze the chord on beats 2 and 4 (backbeat).",
          tab: null
        },
        {
          name: "Accent Shifting",
          description: "Play straight 8ths, but accent every 3rd note. This creates polyrhythmic feel.",
          tab: `1  &  2  &  3  &  4  &
>     >     >     >     (accent pattern shifts)`
        }
      ]
    },
    3: {
      title: "Level 3 → 4: Advanced Grooves",
      drills: [
        {
          name: "Gap Clicking",
          description: "Set metronome to click only on Beat 1. You play the whole measure. If you drift, you'll miss the '1'.",
          tab: null
        },
        {
          name: "The Funk Scratch",
          description: "Internalize the 16th note grid. Accent the upstrokes for that classic funk feel.",
          tab: `Down Up Down Up
 1   e   &   a
 x   >   x   >  (accent 'e' and 'a')`
        }
      ]
    },
    4: {
      title: "Level 4 → 5: Odd Times & Poly",
      drills: [
        {
          name: "5/4 Grooves",
          description: "Count 'TA-KA-TA-KI-TA' (grouping: 2+3). Feel it as 1-2, 1-2-3.",
          tab: null
        },
        {
          name: "Polyrhythm Practice",
          description: "Play 3 notes evenly over 4 clicks (3:4 polyrhythm). Use the mnemonic: 'Pass The God-Damn But-ter'",
          tab: null
        }
      ]
    }
  },
  ear: {
    1: {
      title: "Level 1 → 2: Pitch Matching",
      drills: [
        {
          name: "The Hum Test",
          description: "Play a note → Listen → Hum the pitch → Play again to verify. Train the voice-ear connection.",
          tab: null
        },
        {
          name: "Major vs Minor Recognition",
          description: "Have someone play random chords. Identify 'Happy' (Major) vs 'Sad' (Minor). Get 10 in a row correct.",
          tab: null
        }
      ]
    },
    2: {
      title: "Level 2 → 3: Melody Finding",
      drills: [
        {
          name: "Interval Association",
          description: "Associate intervals with famous melodies:",
          tab: `Perfect 5th  = Star Wars Theme (first 2 notes)
Major 3rd    = Doorbell (Ding-Dong)
Minor 2nd    = Jaws Theme
Perfect 4th  = Here Comes the Bride`
        },
        {
          name: "Root Movement",
          description: "Listen to the bassline of songs to find the key. The bass usually hits the root on beat 1.",
          tab: null
        }
      ]
    },
    3: {
      title: "Level 3 → 4: Chord Quality",
      drills: [
        {
          name: "Chord Quality ID",
          description: "Learn to distinguish Maj7 (dreamy), Dom7 (bluesy tension), and Min7 (jazzy sad) by their sound alone.",
          tab: null
        },
        {
          name: "Sing-Play",
          description: "Sing a phrase FIRST, then play it on the guitar. This develops the imagination-to-fingers connection.",
          tab: null
        }
      ]
    },
    4: {
      title: "Level 4 → 5: Advanced Transcription",
      drills: [
        {
          name: "Active Transcription",
          description: "Transcribe a solo to paper BEFORE touching the guitar. Use your ear, not trial-and-error on the fretboard.",
          tab: null
        },
        {
          name: "Emotional Mapping",
          description: "Associate chord types with emotions:",
          tab: `Maj7    = Nostalgic, dreamy (1-3-5-7)
Min7b5  = Noir, mysterious (1-b3-b5-b7)
Dom7#9  = Funky, Hendrix-y
Dim7    = Suspense, tension`
        }
      ]
    }
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CURRICULUM_DATA };
}
