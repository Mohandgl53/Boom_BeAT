import * as Tone from "https://cdn.skypack.dev/tone";

const makeSynths = (count) => {
  const synths = [];
  
  for (let i = 0; i < count; i++) {
    let synth = new Tone.Sampler({
      urls: {
        "C4": "sounds/RKTD1_Noise_04.mp3",
        "D4": "sounds/Dm_ThrustStab_73_SP.mp3",
        "E4": "sounds/RKTD2_Perc_04.mp3",
        "F4": "sounds/f9clht07.mp3",
        "G4": "sounds/oh01.mp3",
        "A4": "sounds/RK_TD1_Clap_48.mp3",
        "B4": "sounds/RKTD2_Bass_08_A.mp3",
        "C3": "sounds/RKTD2_Kicks_99.mp3"
      },
      release: 1
    }).toDestination();
    
    synths.push(synth);
  }
  
  return synths;
};

const notes = ["C4","D4","E4","F4","G4","A4","B4","C3"];
const synths = makeSynths(8);

// Create master output with volume control
const masterVolume = new Tone.Volume(0).toDestination();

// Redirect all synths to master volume
synths.forEach(synth => {
  synth.disconnect();
  synth.connect(masterVolume);
});

const makeGrid = () => {
  const rows = [];
  
  notes.forEach(note => {
    const row = [];
    
    for(let i=0;i<8;i++){
      row.push({
        note,
        isActive:false
      });
    }
    
    rows.push(row);
  });
  
  return rows;
};

let grid = makeGrid();

let beat = 0;
let started = false;

let toneButtons;

const repeat = (time) => {
  grid.forEach((row, rowIndex) => {
    const note = row[beat];
    
    const previousBeat =
      beat === 0 ? 7 : beat - 1;
    
    const currentIndex =
      beat + rowIndex * 8;
    
    const previousIndex =
      previousBeat + rowIndex * 8;
    
    toneButtons[previousIndex]
      ?.classList.remove("playing");
    
    if(note.isActive){
      synths[rowIndex]
        .triggerAttackRelease(
          note.note,
          "8n",
          time
        );
      
      toneButtons[currentIndex]
        ?.classList.add("playing");
    }
  });
  
  beat = (beat + 1) % 8;
};

const makeSequencer = () => {
  const names = [
    "SFX",
    "STAB",
    "PERC",
    "CHH",
    "OHH",
    "CLAP",
    "BASS",
    "KICK"
  ];
  
  const sequencer =
    document.getElementById("sequencer");
  
  for(let row=0; row<8; row++){
    for(let col=0; col<8; col++){
      const button =
        document.createElement("button");
      
      button.className = "note";
      
      button.textContent =
        names[row];
      
      button.addEventListener(
        "click",
        ()=>{
          grid[row][col].isActive =
            !grid[row][col].isActive;
          
          button.classList.toggle(
            "note-is-active",
            grid[row][col].isActive
          );
        }
      );
      
      sequencer.appendChild(button);
    }
  }
  
  toneButtons =
    document.getElementsByClassName("note");
};

const configPlayButton = () => {
  const playBtn =
    document.getElementById("playBtn");
  
  playBtn.addEventListener(
    "click",
    async ()=>{
      if(!started){
        await Tone.start();
        
        Tone.Transport.cancel();
        
        Tone.Transport.scheduleRepeat(
          repeat,
          "8n"
        );
        
        Tone.Transport.start();
        
        started = true;
        
        playBtn.textContent =
          "⏸ STOP";
        
        playBtn.classList.add(
          "playing"
        );
      }else{
        Tone.Transport.stop();
        
        Tone.Transport.cancel();
        
        beat = 0;
        
        started = false;
        
        playBtn.textContent =
          "▶ PLAY";
        
        playBtn.classList.remove(
          "playing"
        );
        
        [...toneButtons].forEach(
          btn=>btn.classList.remove(
            "playing"
          )
        );
      }
    }
  );
};

const configClearButton = () => {
  const clearBtn =
    document.getElementById("clearBtn");
  
  clearBtn.addEventListener(
    "click",
    () => {
      // Clear all active notes
      grid.forEach((row) => {
        row.forEach((note) => {
          note.isActive = false;
        });
      });
      
      // Remove active class from all buttons
      [...toneButtons].forEach(btn => {
        btn.classList.remove("note-is-active");
      });
    }
  );
};

const configRandomButton = () => {
  const randomBtn =
    document.getElementById("randomBtn");
  
  randomBtn.addEventListener(
    "click",
    () => {
      // Randomize the pattern
      grid.forEach((row, rowIndex) => {
        row.forEach((note, colIndex) => {
          note.isActive = Math.random() > 0.5;
          
          const buttonIndex = rowIndex * 8 + colIndex;
          toneButtons[buttonIndex].classList.toggle(
            "note-is-active",
            note.isActive
          );
        });
      });
    }
  );
};

// Sync CSS --pct variable so the accent-fill gradient tracks the thumb
const syncSliderFill = (slider) => {
  const min = parseFloat(slider.min);
  const max = parseFloat(slider.max);
  const val = parseFloat(slider.value);
  const pct = ((val - min) / (max - min)) * 100;
  slider.style.setProperty("--pct", `${pct}%`);
};

const configBPMSlider = () => {
  const bpmSlider =
    document.getElementById("bpmSlider");
  const bpmValue =
    document.getElementById("bpmValue");

  syncSliderFill(bpmSlider);

  bpmSlider.addEventListener(
    "input",
    (e) => {
      const newBPM = parseInt(e.target.value);
      bpmValue.textContent = newBPM;
      syncSliderFill(e.target);

      // Update Tone.js Transport tempo
      Tone.Transport.bpm.value = newBPM;
    }
  );
};

const configVolSlider = () => {
  const volSlider =
    document.getElementById("volSlider");
  const volValue =
    document.getElementById("volValue");

  syncSliderFill(volSlider);

  volSlider.addEventListener(
    "input",
    (e) => {
      const newVol = parseInt(e.target.value);
      volValue.textContent = newVol;
      syncSliderFill(e.target);

      // Convert positive scale (0-30) to dB (-30 to 0)
      const dbValue = newVol - 30;
      masterVolume.volume.value = dbValue;
    }
  );
};

window.addEventListener(
  "DOMContentLoaded",
  () => {
    makeSequencer();
    
    configPlayButton();
    configClearButton();
    configRandomButton();
    configBPMSlider();
    configVolSlider();
  }
);
