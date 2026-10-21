// Liste des notes en notation française et américaine
const notes = {
    natural: {
      fr: ["Do", "Ré", "Mi", "Fa", "Sol", "La", "Si"],
      us: ["C", "D", "E", "F", "G", "A", "B"],
    },
    sharp: {
      fr: ["Do#", "Ré#", "Fa#", "Sol#", "La#"],
      us: ["C#", "D#", "F#", "G#", "A#"],
    },
    flat: {
      fr: ["Ré♭", "Mi♭", "Sol♭", "La♭", "Si♭"],
      us: ["Db", "Eb", "Gb", "Ab", "Bb"],
    },
  };
  
  // Liste des accords majeurs et mineurs
  const chords = {
    major: ["Majeur", "Mineur"],
  };
  
  // Éléments DOM
  const noteElement = document.getElementById("note");
  const modeTitle = document.getElementById("modeTitle");
  const startButton = document.getElementById("startButton");
  const modeButton = document.getElementById("modeButton");
  const themeButton = document.getElementById("themeButton");
  const speedInput = document.getElementById("speed");
  const shortNotationCheckbox = document.getElementById("shortNotation");
  const americanNotationCheckbox = document.getElementById("americanNotation");
  const noteTypeRadios = document.querySelectorAll('input[name="noteType"]');
  const pianoElement = document.getElementById("piano");
  
  let intervalId;
  let currentNotes = [...notes.natural.fr]; // Par défaut, les notes naturelles en français
  let isChordMode = false;
  let isRunning = false;
  let isDarkMode = false;
  let speed = 3000; // Vitesse par défaut (3 secondes)
  let useShortNotation = false; // Notation courte des accords
  let useAmericanNotation = false; // Notation américaine
  
  // Correspondance entre les notes et les touches du piano (2 octaves)
const pianoKeys = {
    fr: [
      "Do0", "Do#0", "Ré0", "Ré#0", "Mi0", "Fa0", "Fa#0", "Sol0", "Sol#0", "La0", "La#0", "Si0",
      "Do1", "Do#1", "Ré1", "Ré#1", "Mi1", "Fa1", "Fa#1", "Sol1", "Sol#1", "La1", "La#1", "Si1"
    ],
    us: [
      "C0", "C#0", "D0", "D#0", "E0", "F0", "F#0", "G0", "G#0", "A0", "A#0", "B0",
      "C1", "C#1", "D1", "D#1", "E1", "F1", "F#1", "G1", "G#1", "A1", "A#1", "B1"
    ],
  };
  
  // Créer le piano visuel (2 octaves)
  function createPiano() {
    const notation = useAmericanNotation ? "us" : "fr";
    pianoKeys[notation].forEach((note, index) => {
      const key = document.createElement("div");
      key.classList.add("piano-key");
      if (note.includes("#") || note.includes("♭")) {
        key.classList.add("black");
      }
      key.dataset.note = note;
      pianoElement.appendChild(key);
    });
  }

  // Correspondance des accords en notes avec niveaux (octaves)
const chordToNotesWithLevels = {
    // Accords majeurs
    "Do Majeur": ["Do0", "Mi0", "Sol0"],
    "Do# Majeur": ["Do#0", "Mi#0", "Sol#0"],
    "Ré♭ Majeur": ["Ré♭0", "Fa0", "La♭0"],
    "Ré Majeur": ["Ré0", "Fa#0", "La0"],
    "Ré# Majeur": ["Ré#0", "Fa##0", "La#0"], // Correction ici
    "Mi♭ Majeur": ["Mi♭0", "Sol0", "Si♭0"],
    "Mi Majeur": ["Mi0", "Sol#0", "Si0"],
    "Fa Majeur": ["Fa0", "La0", "Do1"],
    "Fa# Majeur": ["Fa#0", "La#0", "Do#1"],
    "Sol♭ Majeur": ["Sol♭0", "Si♭0", "Ré♭1"],
    "Sol Majeur": ["Sol0", "Si0", "Ré1"],
    "Sol# Majeur": ["Sol#0", "Si#0", "Ré#1"],
    "La♭ Majeur": ["La♭0", "Do1", "Mi♭1"],
    "La Majeur": ["La0", "Do#1", "Mi1"],
    "La# Majeur": ["La#0", "Do##1", "Mi#1"], // Correction ici
    "Si♭ Majeur": ["Si♭0", "Ré1", "Fa1"],
    "Si Majeur": ["Si0", "Ré#1", "Fa#1"],
  
    // Accords mineurs
    "Do Mineur": ["Do0", "Mi♭0", "Sol0"],
    "Do# Mineur": ["Do#0", "Mi0", "Sol#0"],
    "Ré♭ Mineur": ["Ré♭0", "Fa♭0", "La♭0"],
    "Ré Mineur": ["Ré0", "Fa0", "La0"],
    "Ré# Mineur": ["Ré#0", "Fa#0", "La#0"],
    "Mi♭ Mineur": ["Mi♭0", "Sol♭0", "Si♭0"],
    "Mi Mineur": ["Mi0", "Sol0", "Si0"],
    "Fa Mineur": ["Fa0", "La♭0", "Do1"],
    "Fa# Mineur": ["Fa#0", "La0", "Do#1"],
    "Sol♭ Mineur": ["Sol♭0", "Si♭♭0", "Ré♭1"], // Correction ici
    "Sol Mineur": ["Sol0", "Si♭0", "Ré1"],
    "Sol# Mineur": ["Sol#0", "Si0", "Ré#1"],
    "La♭ Mineur": ["La♭0", "Do♭1", "Mi♭1"],
    "La Mineur": ["La0", "Do1", "Mi1"],
    "La# Mineur": ["La#0", "Do#1", "Mi#1"], // Correction ici
    "Si♭ Mineur": ["Si♭0", "Ré♭1", "Fa1"],
    "Si Mineur": ["Si0", "Ré1", "Fa#1"],
  };
  
  // Fonction pour convertir les bémols en dièses
function convertFlatToSharp(note) {
    const flatToSharpMap = {
      "Ré♭": "Do#",
      "Mi♭": "Ré#",
      "Sol♭": "Fa#",
      "La♭": "Sol#",
      "Si♭": "La#",
      "Db": "C#",
      "Eb": "D#",
      "Gb": "F#",
      "Ab": "G#",
      "Bb": "A#",
      "Fa♭": "Mi", // Fa♭ est équivalent à Mi
      "Do♭": "Si", // Do♭ est équivalent à Si
      "Si♭♭": "La", // Si♭♭ est équivalent à La
    };
  
    // Extraire la note et le niveau (octave)
    const [noteName, level] = note.split(/(\d+)/);
    const convertedNote = flatToSharpMap[noteName] || noteName; // Convertir les bémols en dièses
  
    // Retourner la note convertie avec le niveau
    return `${convertedNote}${level || ""}`;
  }
  
  // Allumer les touches du piano correspondant à la note ou à l'accord
function highlightPianoKeys(noteOrChord) {
    const notation = useAmericanNotation ? "us" : "fr";
    const keys = document.querySelectorAll(".piano-key");
  
    // Réinitialiser toutes les touches
    keys.forEach((key) => key.classList.remove("active"));
  
    // Extraire la note ou les notes de l'accord
    let notesToHighlight = [];
    if (isChordMode) {
      // Si c'est un accord, décomposer en notes avec niveaux
      if (useShortChordDisplay) {
        // Si l'affichage court est activé, convertir "Do" ou "Lam" en notes
        if (noteOrChord.endsWith("m")) {
          // Accord mineur (exemple : "Lam" -> "La Mineur")
          const baseNote = noteOrChord.slice(0, -1);
          notesToHighlight = chordToNotesWithLevels[`${baseNote} Mineur`] || [baseNote + "0"];
        } else {
          // Accord majeur (exemple : "Do" -> "Do Majeur")
          notesToHighlight = chordToNotesWithLevels[`${noteOrChord} Majeur`] || [noteOrChord + "0"];
        }
      } else {
        // Si l'affichage long est activé, utiliser directement l'accord
        notesToHighlight = chordToNotesWithLevels[noteOrChord] || [noteOrChord.split(" ")[0] + "0"];
      }
    } else {
      // Si c'est une note simple
      notesToHighlight = [noteOrChord.split(" ")[0] + "0"];
    }
  
    // Allumer les touches correspondantes
    notesToHighlight.forEach((noteWithLevel) => {
      const convertedNote = convertFlatToSharp(noteWithLevel); // Convertir les bémols en dièses
      const key = Array.from(keys).find(
        (key) => key.dataset.note === convertedNote
      );
      if (key) {
        key.classList.add("active");
      }
    });
  }

  // Fonction pour obtenir les notes en fonction de la notation choisie
  function getNotes(type) {
    const notation = useAmericanNotation ? "us" : "fr";
    return notes[type][notation];
  }
  
  // Fonction pour générer une note ou un accord aléatoire
  let useShortChordDisplay = false; // Par défaut, affichage long des accords

// Fonction pour générer une note ou un accord aléatoire
function getRandomNoteOrChord() {
  const randomNote = currentNotes[Math.floor(Math.random() * currentNotes.length)];
  if (isChordMode) {
    const randomChord = chords.major[Math.floor(Math.random() * chords.major.length)];
    if (useShortChordDisplay) {
      // Affichage court des accords
      if (randomChord === "Majeur") {
        return randomNote; // Exemple : "Do"
      } else {
        return `${randomNote}m`; // Exemple : "Lam"
      }
    } else {
      // Affichage long des accords
      return `${randomNote} ${randomChord}`; // Exemple : "Do Majeur"
    }
  } else {
    return randomNote; // Mode note simple
  }
}
  
  // Fonction pour afficher la note ou l'accord avec animation
  function showNote(note) {
    noteElement.classList.remove("visible");
    setTimeout(() => {
      noteElement.innerHTML = note
        .replace(/#/g, '<span class="sharp">#</span>')
        .replace(/♭/g, '<span class="flat">♭</span>');
      noteElement.classList.add("visible");
      highlightPianoKeys(note); // Allumer les touches du piano
    }, 100);
  }
  
  // Fonction pour prononcer une note ou un accord
function speakNote(note) {
    if ('speechSynthesis' in window) {
      let utteranceText = note;
      if (isChordMode) {
        // Convertir l'affichage court en version longue pour la prononciation
        if (useShortChordDisplay) {
          if (note.endsWith("m")) {
            utteranceText = `${note.slice(0, -1)} Mineur`; // Exemple : "Lam" -> "La Mineur"
          } else {
            utteranceText = `${note} Majeur`; // Exemple : "Do" -> "Do Majeur"
          }
        }
      }
      utteranceText = utteranceText.replace(/♭/g, "bé mol"); // Convertir les bémols
      const utterance = new SpeechSynthesisUtterance(utteranceText);
      utterance.lang = 'fr-FR';
      utterance.rate = 1.2;
      speechSynthesis.speak(utterance);
    } else {
      console.warn("La synthèse vocale n'est pas supportée dans ce navigateur.");
    }
  }
  
  // Fonction pour démarrer ou mettre en pause l'entraînement
  function toggleTraining() {
    if (isRunning) {
      clearInterval(intervalId);
      startButton.textContent = "Commencer";
      isRunning = false;
    } else {
      startTraining();
      startButton.textContent = "Pause";
      isRunning = true;
    }
  }
  
  // Fonction pour démarrer l'entraînement
  function startTraining() {
    if (intervalId) {
      clearInterval(intervalId);
    }
  
    const initialNote = getRandomNoteOrChord();
    showNote(initialNote);
    speakNote(initialNote);
  
    intervalId = setInterval(() => {
      const randomNote = getRandomNoteOrChord();
      showNote(randomNote);
      speakNote(randomNote);
    }, speed);
  }
  
  // Fonction pour mettre à jour les notes en fonction du filtre sélectionné
  function updateNotes() {
    const selectedType = document.querySelector('input[name="noteType"]:checked').value;
  
    switch (selectedType) {
      case "natural":
        currentNotes = [...getNotes("natural")];
        break;
      case "sharp":
        currentNotes = [...getNotes("natural"), ...getNotes("sharp")];
        break;
      case "flat":
        currentNotes = [...getNotes("natural"), ...getNotes("flat")];
        break;
      case "all":
        currentNotes = [...getNotes("natural"), ...getNotes("sharp"), ...getNotes("flat")];
        break;
    }
  
    if (isRunning) {
      startTraining();
    }
  }
  
  const chordDisplayControl = document.getElementById("chordDisplayControl");

// Fonction pour basculer entre les modes "Note" et "Accord"
function toggleMode() {
  isChordMode = !isChordMode;
  modeButton.textContent = `Basculer en Mode ${isChordMode ? "Note" : "Accord"}`;
  modeTitle.textContent = `Mode: ${isChordMode ? "Accord" : "Note"}`;

  // Afficher/masquer l'option "Affichage court des accords"
  chordDisplayControl.style.display = isChordMode ? "block" : "none";

  if (isRunning) {
    startTraining();
  }
}
  
  // Fonction pour basculer entre les modes sombre et clair
  function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.setAttribute("data-theme", isDarkMode ? "dark" : "light");
    themeButton.textContent = isDarkMode ? "Mode Clair" : "Mode Sombre";
  }
  
  // Fonction pour mettre à jour la vitesse
  function updateSpeed() {
    speed = speedInput.value * 1000; // Convertir en millisecondes
    if (isRunning) {
      startTraining();
    }
  }
  
  // Fonction pour activer/désactiver la notation courte des accords
  function toggleShortNotation() {
    useShortNotation = shortNotationCheckbox.checked;
    if (isRunning) {
      startTraining();
    }
  }
  
  // Fonction pour activer/désactiver la notation américaine
  function toggleAmericanNotation() {
    useAmericanNotation = americanNotationCheckbox.checked;
    updateNotes(); // Mettre à jour les notes en fonction de la nouvelle notation
    if (isRunning) {
      startTraining();
    }
  }

  const shortChordDisplayCheckbox = document.getElementById("shortChordDisplay");

// Fonction pour activer/désactiver l'affichage court des accords
function toggleShortChordDisplay() {
  useShortChordDisplay = shortChordDisplayCheckbox.checked;
  if (isRunning) {
    startTraining();
  }
}

// Écouteur d'événement pour l'affichage court/long des accords
shortChordDisplayCheckbox.addEventListener("change", toggleShortChordDisplay);
  
  // Initialiser le piano
  createPiano();
  
  // Écouteurs d'événements
  noteTypeRadios.forEach((radio) => radio.addEventListener("change", updateNotes));
  startButton.addEventListener("click", toggleTraining);
  modeButton.addEventListener("click", toggleMode);
  themeButton.addEventListener("click", toggleTheme);
  speedInput.addEventListener("input", updateSpeed);
  shortNotationCheckbox.addEventListener("change", toggleShortNotation);
  americanNotationCheckbox.addEventListener("change", toggleAmericanNotation);