let btn=document.querySelector("#btn")
 let content=document.querySelector("#content")
 let voice =document.querySelector("#voice")

function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);

    function playVoice() {
        const voices = window.speechSynthesis.getVoices();
        const femaleHindi = voices.find(
            voice => voice.name === "Microsoft Swara Online (Natural) - Hindi (India)"
        );

        if(femaleHindi) {
            utterance.voice = femaleHindi; // Female voice set
        } else {
            console.log("Female Hindi voice nahi mili, default voice use hogi.");
        }

        window.speechSynthesis.speak(utterance);
    }

    if(window.speechSynthesis.getVoices().length === 0){
        window.speechSynthesis.onvoiceschanged = playVoice;
    } else {
        playVoice();
    }
}
function wishMe(){
    let day=new Date()
   let hours= day.getHours()
   if(hours>=0 && hours<12){
    speak("Good Morning Radhe Radhe ");
   }
   else if(hours>=12 && hours<17){
    speak("Good afternoon radhe radhe ");

   }else if(hours>=17 && hours<21){
    speak("Good Evening Sir radhe radhe");
   }else{
    speak("Good Nighr radhe radhe");
   }
}
//window.addEventListener('load',()=>{
   // wishMe()
//})





let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();

recognition.continuous = false;
recognition.interimResults = false;
recognition.lang = "en-US";

recognition.onstart = () => {
    console.log("🎤 Mic started");
};

recognition.onend = () => {
    console.log("🛑 Mic stopped");
};

recognition.onerror = (event) => {
    console.error("❌ Mic error:", event);

    if(event.error === "no-speech") {
        console.log("⚠️ Koi speech detect nahi hui. Dobara click karein aur bolo.");
        alert("Kuch bolne ki koshish karein aur mic allow karein!");
    }
};


recognition.onresult = (event) => {
    let transcript = event.results[0][0].transcript;

    console.log("You said:", transcript);

    // ✅ Button ke span me text update
    document.getElementById("content").textContent = transcript;
          
    
    // 🔊 Assistant ko reply dena
    takeCommand(transcript);

    // 🛑 bolne ke baad mic band
    recognition.stop();
};

btn.addEventListener("click", () => {
    window.speechSynthesis.cancel();
    recognition.start();
  btn.style.display = "none";
  voice.style.display = "block";

});


function takeCommand(message){
      btn.style.display = "flex";
      voice.style.display = "none";
    message = message.toLowerCase(); // small letters me convert kar lo

    if(message.includes("hello") || message.includes("hey")){
        speak("Hello sir, what can I help you");
    }
    else if(message.includes("who are you")){
        speak("I am a virtual assistant, created by Aayushi Patidar");
    }
    else if(message.includes("open youtube")){
        speak("opening youtube...")
        window.open("https://youtube.com/","_blank")
    }
        else if(message.includes("open facebook")){
        speak("opening facebook...")
        window.open("https://facebook.com/","_blank")
        }
            else if(message.includes("open instagram")){
        speak("opening instagram...")
        window.open("https://instagram.com/","_blank")
            }
             else if(message.includes("open google")){
        speak("opening google...")
        window.open("https://google.com/","_blank")
                }
                  else if(message.includes("open calculator")){
        speak("opening calculator...")
        window.open("calculator://")
                }
                    else if(message.includes("time")){
          let date=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
          speak(date)
                }
                 else if(message.includes("date")){
          let time=new Date().toLocaleString(undefined,{day:"numeric",month:"short",year:"numeric"})
          speak(time)
                }
    else {
      speak(`this is what i found on internet regarding ${message}`)
      window.open(`https://www.google.com/search?q=${message}`)
    }
}
