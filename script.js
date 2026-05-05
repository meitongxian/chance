// click to initiate sound

document.body.addEventListener("click", () => {
    Tone.start();
});

let notes = Tone.Frequency("C3").harmonize([0, 4, 7, 12, 16, 19, 24]);
let polySynth = new Tone.PolySynth(Tone.Synth).toDestination();


function updateClock() {

    let now = new Date();

    let hour = now.getHours().toString().padStart(2, '0');
    let minute = now.getMinutes().toString().padStart(2, '0');
    let second = now.getSeconds().toString().padStart(2, '0');

    // console.log(hour[0]);
    // console.log(hour[1]);

    // set clock

    let hour0 = document.querySelector("#hour0");
    hour0.style.transform = "translateY(calc(-" + hour[0] + "*var(--slot-size)))";

    let hour1 = document.querySelector("#hour1");
    hour1.style.transform = "translateY(calc(-" + hour[1] + "*var(--slot-size)))";

    let minute0 = document.querySelector("#minute0");
    minute0.style.transform = "translateY(calc(-" + minute[0] + "*var(--slot-size)))";

    let minute1 = document.querySelector("#minute1");
    minute1.style.transform = "translateY(calc(-" + minute[1] + "*var(--slot-size)))";

    let second0 = document.querySelector("#second0");
    second0.style.transform = "translateY(calc(-" + second[0] + "*var(--slot-size)))";

    let second1 = document.querySelector("#second1");
    second1.style.transform = "translateY(calc(-" + second[1] + "*var(--slot-size)))";

    if (Tone.context.state === "running") {
        let randomNote = notes[Math.floor(Math.random() * notes.length)];
        polySynth.triggerAttackRelease(randomNote, "1m");
    }

    setTimeout(updateClock, 1000);
}

updateClock();
