const ASSESSMENT_DATA = {
  mechanics: {
    name: "Mechanics",
    icon: "speed",
    questions: [
      {
        level: 1,
        text: "Can you play open chords (C, G, D, Em) clearly without buzzing?",
        followUp: "Can you switch between them without stopping the rhythm?"
      },
      {
        level: 2,
        text: "Can you play a clean F Major Barre chord?",
        followUp: "Can you perform Hammer-ons and Pull-offs cleanly?"
      },
      {
        level: 3,
        text: "Can you bend a string a whole step (2 frets) and hit pitch perfectly?",
        followUp: "Can you alternate pick 16th notes at 80 BPM?"
      },
      {
        level: 4,
        text: "Can you sweep pick arpeggios cleanly?",
        followUp: "Can you alternate pick 16th notes at 120+ BPM?"
      },
      {
        level: 5,
        text: "Is your execution effortless with full dynamic control through touch alone?"
      }
    ]
  },
  fretboard: {
    name: "Fretboard",
    icon: "grid_view",
    questions: [
      {
        level: 1,
        text: "Can you name every open string?",
        followUp: "Can you find any note on the Low E and A strings instantly?"
      },
      {
        level: 2,
        text: "Do you know all 5 Pentatonic 'Box' shapes?",
        followUp: "Can you name notes on D, G, and B strings?"
      },
      {
        level: 3,
        text: "Do you understand the CAGED System?",
        followUp: "Can you play a C Major chord in 5 different positions up the neck?"
      },
      {
        level: 4,
        text: "Can you play any scale (Major/Minor) starting from any finger on any string?",
        followUp: "Are you comfortable with 3-notes-per-string patterns?"
      },
      {
        level: 5,
        text: "Do you have total visualization where you see intervals (3rds, 5ths, 7ths) overlaying the fretboard instantly?"
      }
    ]
  },
  theory: {
    name: "Theory",
    icon: "library_music",
    questions: [
      {
        level: 1,
        text: "Do you know the difference between Major and Minor chords?",
        followUp: "Can you count a 4/4 bar?"
      },
      {
        level: 2,
        text: "Do you understand the Circle of Fifths?",
        followUp: "Do you know the Diatonic Chords of a key?"
      },
      {
        level: 3,
        text: "Do you understand the 7 Modes of the Major scale?",
        followUp: "Do you understand chord extensions (7ths, 9ths)?"
      },
      {
        level: 4,
        text: "Do you understand Secondary Dominants?",
        followUp: "Are you familiar with Modal Interchange and Diminished harmony?"
      },
      {
        level: 5,
        text: "Can you re-harmonize songs on the fly and apply advanced compositional techniques?"
      }
    ]
  },
  rhythm: {
    name: "Rhythm",
    icon: "timer",
    questions: [
      {
        level: 1,
        text: "Can you tap your foot steadily to a beat?",
        followUp: "Can you reliably play on the '1' of each measure?"
      },
      {
        level: 2,
        text: "Can you maintain constant 8th note strumming (Down-Up)?",
        followUp: "Can you palm mute consistently?"
      },
      {
        level: 3,
        text: "Can you play 16th note funk strumming patterns?",
        followUp: "Can you lock in with a drummer or backing track?"
      },
      {
        level: 4,
        text: "Can you play in odd time signatures (7/8, 5/4)?",
        followUp: "Can you execute polyrhythms (3 over 4)?"
      },
      {
        level: 5,
        text: "Can you play with intentional 'feel' - pushing or pulling against the beat (Dilla-style)?"
      }
    ]
  },
  ear: {
    name: "Ear",
    icon: "hearing",
    questions: [
      {
        level: 1,
        text: "Can you match a pitch with your voice?",
        followUp: "Can you tell if a chord sounds 'happy' (Major) or 'sad' (Minor)?"
      },
      {
        level: 2,
        text: "Can you figure out simple melodies like 'Happy Birthday' without tabs?",
        followUp: "Can you find the root note of a song by ear?"
      },
      {
        level: 3,
        text: "Can you identify intervals (4ths, 5ths) by ear?",
        followUp: "Can you transcribe pop songs by listening?"
      },
      {
        level: 4,
        text: "Can you identify chord qualities (Maj7, Dom7, Min7) by ear?",
        followUp: "Can you hear ii-V-I progressions?"
      },
      {
        level: 5,
        text: "Do you have full 'audiation' - zero latency between what you imagine and what you play?"
      }
    ]
  }
};

const PILLAR_ORDER = ['mechanics', 'fretboard', 'theory', 'rhythm', 'ear'];

const PROFILE_NAMES = {
  'high-mechanics-low-theory': 'The Instinctive Shredder',
  'high-theory-low-mechanics': 'The Armchair Composer',
  'high-ear-low-fretboard': 'The Natural Listener',
  'high-fretboard-low-ear': 'The Visual Mapper',
  'high-rhythm-low-ear': 'The Groove Machine',
  'balanced-low': 'The Fresh Starter',
  'balanced-mid': 'The Developing Player',
  'balanced-high': 'The Well-Rounded Musician',
  'default': 'The Unique Player'
};

function getProfileName(scores) {
  const values = Object.values(scores);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const avg = values.reduce((a, b) => a + b, 0) / values.length;
  
  if (max - min <= 1) {
    if (avg <= 2) return PROFILE_NAMES['balanced-low'];
    if (avg <= 3.5) return PROFILE_NAMES['balanced-mid'];
    return PROFILE_NAMES['balanced-high'];
  }
  
  const maxPillar = Object.keys(scores).find(k => scores[k] === max);
  const minPillar = Object.keys(scores).find(k => scores[k] === min);
  
  const key = `high-${maxPillar}-low-${minPillar}`;
  return PROFILE_NAMES[key] || PROFILE_NAMES['default'];
}

function getLowestPillar(scores) {
  const priority = ['rhythm', 'fretboard', 'ear', 'mechanics', 'theory'];
  let lowest = null;
  let lowestScore = Infinity;
  
  for (const pillar of priority) {
    if (scores[pillar] < lowestScore) {
      lowestScore = scores[pillar];
      lowest = pillar;
    }
  }
  
  return lowest;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ASSESSMENT_DATA, PILLAR_ORDER, getProfileName, getLowestPillar };
}
