const LANG = {
  mr: {
    components:"घटक", sensors:"सेन्सर्स", projects:"प्रोजेक्ट्स", learn:"शिका",
    heroTitle:"तयार करा. कोड लिहा. नवीन शोध लावा.",
    heroText:"इलेक्ट्रॉनिक्स शिका, यंत्रणा समजून घ्या आणि टप्प्याटप्प्याने प्रोजेक्ट तयार करा.",
    explore:"लायब्ररी पाहा", statComponents:"घटकांचे लक्ष्य", statSensors:"सेन्सर्सचे लक्ष्य", statProjects:"प्रोजेक्ट्सचे लक्ष्य",
    library:"लायब्ररी", detect:"ओळखा आणि मोजा", handsOn:"स्वतः करून पाहा",
    learnTitle:"सुरक्षितपणे शिका, आत्मविश्वासाने तयार करा.",
    safety:"कमी व्होल्टेज DC प्रोजेक्ट वापरा. बॅटरीची +/− दिशा आणि वायरिंग जाणकार मोठ्या व्यक्तीकडून तपासून घ्या. घरच्या मेन वीजेला विद्यार्थी प्रोजेक्ट थेट जोडू नका.",
    footer:"मेकर्ससाठी शिक्षण प्लॅटफॉर्म", search:"शोधा...", details:"सविस्तर माहिती", working:"कार्यपद्धती", wiring:"वायरिंग", code:"कोड", explanation:"कोडचे स्पष्टीकरण", uses:"उपयोग", voltage:"व्होल्टेज", pins:"पिन जोडणी", copy:"कोड कॉपी करा", copied:"कॉपी झाला!"
  },
  hi: {
    components:"कंपोनेंट्स", sensors:"सेंसर", projects:"प्रोजेक्ट", learn:"सीखें",
    heroTitle:"बनाएँ. कोड करें. नया आविष्कार करें.",
    heroText:"इलेक्ट्रॉनिक्स सीखें, काम करने का तरीका समझें और चरण-दर-चरण प्रोजेक्ट बनाएँ।",
    explore:"लाइब्रेरी देखें", statComponents:"कंपोनेंट लक्ष्य", statSensors:"सेंसर लक्ष्य", statProjects:"प्रोजेक्ट लक्ष्य",
    library:"लाइब्रेरी", detect:"पहचानें और मापें", handsOn:"खुद करके सीखें",
    learnTitle:"सुरक्षित रूप से सीखें, आत्मविश्वास से बनाएँ।",
    safety:"कम वोल्टेज DC प्रोजेक्ट इस्तेमाल करें। बैटरी की +/− दिशा और वायरिंग किसी जानकार बड़े व्यक्ति से जाँच करवाएँ। विद्यार्थी प्रोजेक्ट को घर की मेन बिजली से सीधे न जोड़ें।",
    footer:"मेकर्स के लिए सीखने का प्लेटफॉर्म", search:"खोजें...", details:"विस्तृत जानकारी", working:"कार्यप्रणाली", wiring:"वायरिंग", code:"कोड", explanation:"कोड की व्याख्या", uses:"उपयोग", voltage:"वोल्टेज", pins:"पिन कनेक्शन", copy:"कोड कॉपी करें", copied:"कॉपी हो गया!"
  },
  en: {
    components:"Components", sensors:"Sensors", projects:"Projects", learn:"Learn",
    heroTitle:"BUILD. CODE. INNOVATE.",
    heroText:"Learn electronics, understand mechanisms and build real projects step by step.",
    explore:"Explore Library", statComponents:"Components target", statSensors:"Sensors target", statProjects:"Projects target",
    library:"LIBRARY", detect:"DETECT & MEASURE", handsOn:"HANDS-ON",
    learnTitle:"Learn safely, build confidently.",
    safety:"Use low-voltage DC projects. Check battery polarity and wiring with a knowledgeable adult. Never connect student projects directly to household mains.",
    footer:"Learning platform for makers", search:"Search...", details:"Full details", working:"How it works", wiring:"Wiring", code:"Code", explanation:"Code explanation", uses:"Uses", voltage:"Voltage", pins:"Pin connections", copy:"Copy code", copied:"Copied!"
  }
};

const components = [
 {id:"uno",category:"component",name:{mr:"Arduino UNO",hi:"Arduino UNO",en:"Arduino UNO"},desc:{mr:"मायक्रोकंट्रोलर बोर्ड; सेन्सर व मोटर नियंत्रित करण्यासाठी वापरतात.",hi:"माइक्रोकंट्रोलर बोर्ड; सेंसर और मोटर नियंत्रित करने के लिए उपयोग होता है।",en:"A microcontroller board used to control sensors, motors and other electronics."},work:{mr:"कोड USB द्वारे बोर्डमध्ये अपलोड होतो. मायक्रोकंट्रोलर इनपुट वाचतो आणि आउटपुट पिन नियंत्रित करतो.",hi:"कोड USB से बोर्ड में अपलोड होता है। माइक्रोकंट्रोलर इनपुट पढ़कर आउटपुट पिन नियंत्रित करता है।",en:"Upload a sketch over USB. The microcontroller reads inputs and controls output pins according to the program."},voltage:"5V logic",uses:{mr:"रोबोट, ऑटोमेशन, LED आणि सेन्सर प्रोजेक्ट.",hi:"रोबोट, ऑटोमेशन, LED और सेंसर प्रोजेक्ट।",en:"Robots, automation, LEDs and sensor projects."},wires:[["USB","Computer / regulated supply"],["5V","5V-compatible module VCC"],["GND","Module GND"],["Digital pin","Module signal pin"]]},
 {id:"l298n",category:"component",name:{mr:"L298N मोटर ड्रायव्हर",hi:"L298N मोटर ड्राइवर",en:"L298N Motor Driver"},desc:{mr:"Arduino च्या कमी करंट सिग्नलने DC मोटर चालवण्यासाठी ड्रायव्हर.",hi:"Arduino के छोटे सिग्नल से DC मोटर चलाने वाला ड्राइवर।",en:"A motor driver that lets a controller command DC motors using a separate motor supply."},work:{mr:"H-bridge सर्किट मोटरमधील करंटची दिशा बदलते. EN पिनने वेगासाठी PWM देता येतो.",hi:"H-bridge सर्किट मोटर में करंट की दिशा बदलता है। EN पिन पर PWM से गति नियंत्रित हो सकती है।",en:"Its H-bridge switches motor-current direction. Enable pins can accept PWM for speed control."},voltage:"Module version dependent; check board markings",uses:{mr:"दोन DC मोटर असलेली रोबोट कार.",hi:"दो DC मोटर वाली रोबोट कार।",en:"Small robot cars with two DC motor channels."},wires:[["IN1, IN2","Arduino digital pins"],["IN3, IN4","Arduino digital pins"],["ENA, ENB","PWM pins; remove jumpers only if using PWM"],["OUT1–OUT4","Motor terminals"],["GND","Arduino GND and driver GND common"],["Motor supply","Correct rated motor battery input"]]},
 {id:"servo",category:"component",name:{mr:"SG90 Servo Motor",hi:"SG90 सर्वो मोटर",en:"SG90 Servo Motor"},desc:{mr:"ठराविक कोनात फिरणारी छोटी servo मोटर.",hi:"एक तय कोण पर घूमने वाली छोटी सर्वो मोटर।",en:"A small positional servo that moves to a commanded angle."},work:{mr:"कंट्रोल वायरवर PWM-सदृश servo pulses देऊन कोन ठरवला जातो.",hi:"कंट्रोल वायर पर servo pulse देकर उसका कोण तय किया जाता है।",en:"Control pulses tell the internal controller which angle to move to."},voltage:"Typically 4.8–6V; check the servo datasheet",uses:{mr:"रोबोटचे steering, sensor scanning, छोटे mechanical arms.",hi:"रोबोट स्टीयरिंग, सेंसर स्कैनिंग और छोटे मैकेनिकल आर्म।",en:"Robot steering, sensor scanning and small mechanisms."},wires:[["Brown / Black","GND"],["Red","Suitable regulated 5V supply"],["Orange / Yellow","Arduino PWM-capable signal pin"]]}
];

const sensors = [
 {id:"hcsr04",category:"sensor",name:{mr:"HC-SR04 अल्ट्रासोनिक सेन्सर",hi:"HC-SR04 अल्ट्रासोनिक सेंसर",en:"HC-SR04 Ultrasonic Sensor"},desc:{mr:"ध्वनीच्या परावर्तनाने समोरील वस्तूचे अंतर मोजतो.",hi:"ध्वनि के परावर्तन से सामने की वस्तु की दूरी मापता है।",en:"Measures distance by timing an ultrasonic echo."},work:{mr:"TRIG ला pulse दिल्यावर सेन्सर ultrasonic लहरी पाठवतो. परत आलेल्या ECHO वेळेवरून अंतर मोजतात.",hi:"TRIG pulse मिलने पर सेंसर ultrasonic तरंग भेजता है। ECHO लौटने के समय से दूरी निकाली जाती है।",en:"A trigger pulse sends an ultrasonic burst. The echo travel time is converted into distance."},voltage:"5V module supply",uses:{mr:"अडथळा ओळखणारी कार, पार्किंग सेन्सर, अंतर मोजमाप.",hi:"बाधा पहचानने वाली कार, पार्किंग सेंसर और दूरी मापन।",en:"Obstacle detection, parking alerts and distance measurement."},wires:[["VCC","5V"],["GND","GND"],["TRIG","Arduino digital output"],["ECHO","Arduino digital input"]]},
 {id:"ldr",category:"sensor",name:{mr:"LDR प्रकाश सेन्सर",hi:"LDR प्रकाश सेंसर",en:"LDR Light Sensor"},desc:{mr:"प्रकाशानुसार प्रतिकार बदलणारा घटक.",hi:"रोशनी के अनुसार resistance बदलने वाला घटक।",en:"A light-dependent resistor whose resistance changes with light."},work:{mr:"प्रकाश वाढला की साधारणपणे LDR चा प्रतिकार कमी होतो. Voltage divider मधून analog value वाचता येते.",hi:"रोशनी बढ़ने पर सामान्यतः LDR का resistance घटता है। Voltage divider से analog value पढ़ते हैं।",en:"Its resistance generally falls as light increases. A voltage divider turns this into a readable analog voltage."},voltage:"Use in a low-voltage divider",uses:{mr:"Automatic night lamp, प्रकाश मोजणे.",hi:"ऑटोमैटिक नाइट लैंप और रोशनी मापन।",en:"Automatic night lamps and light-level measurement."},wires:[["One LDR leg","5V"],["Other LDR leg","A0 and one resistor to GND"],["GND","Common circuit ground"]]},
 {id:"pir",category:"sensor",name:{mr:"PIR Motion Sensor",hi:"PIR मोशन सेंसर",en:"PIR Motion Sensor"},desc:{mr:"मानव किंवा प्राणी यांच्या हालचालीमुळे infrared बदल ओळखतो.",hi:"इंसान या जानवर की हलचल से infrared बदलाव पहचानता है।",en:"Detects changes in infrared energy caused by movement."},work:{mr:"Pyroelectric element च्या output मधील बदल module amplify करून HIGH/LOW signal देतो.",hi:"Pyroelectric element के output में बदलाव को module बढ़ाकर HIGH/LOW signal देता है।",en:"The module amplifies changes from a pyroelectric element and outputs a digital HIGH/LOW signal."},voltage:"Check module version; many accept 5V",uses:{mr:"Motion light, room occupancy demo, alert system.",hi:"मोशन लाइट, कमरे में उपस्थिति डेमो और अलर्ट सिस्टम।",en:"Motion lights, occupancy demos and alert systems."},wires:[["VCC","Module-rated supply"],["GND","GND"],["OUT","Arduino digital input"]]}
];

const projects = [
 {id:"blink",category:"project",name:{mr:"LED Blink प्रोजेक्ट",hi:"LED ब्लिंक प्रोजेक्ट",en:"LED Blink Project"},desc:{mr:"Arduino वापरून LED ठराविक वेळाने ON/OFF करणे.",hi:"Arduino से LED को तय समय पर ON/OFF करना।",en:"Turn an LED on and off at a regular interval using Arduino."},work:{mr:"pinMode output करतो. digitalWrite HIGH/LOW ने LED चालू-बंद होते. delay वेळ थांबवतो.",hi:"pinMode pin को output बनाता है। digitalWrite HIGH/LOW से LED जलती-बुझती है। delay रुकने का समय देता है।",en:"pinMode sets the pin as output. digitalWrite HIGH/LOW switches the LED. delay sets the interval."},voltage:"5V Arduino logic; use a current-limiting resistor",uses:{mr:"Arduino IDE, digital output आणि बेसिक कोड शिकणे.",hi:"Arduino IDE, digital output और बेसिक कोड सीखना।",en:"Learn Arduino IDE, digital outputs and basic code."},wires:[["Arduino D8","220–330Ω resistor, then LED anode (+)"],["LED cathode (−)","GND"]],code:`const int LED_PIN = 8;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);
  delay(1000);
  digitalWrite(LED_PIN, LOW);
  delay(1000);
}`},
 {id:"distance",category:"project",name:{mr:"Ultrasonic Distance Meter",hi:"अल्ट्रासोनिक दूरी मीटर",en:"Ultrasonic Distance Meter"},desc:{mr:"HC-SR04 वापरून वस्तूचे अंतर Serial Monitor मध्ये दाखवणे.",hi:"HC-SR04 से वस्तु की दूरी Serial Monitor पर दिखाना।",en:"Display the measured distance from an HC-SR04 in the Serial Monitor."},work:{mr:"TRIG pulse पाठवतो; pulseIn ECHO चा कालावधी वाचतो; वेळेवरून cm मधील अंतर काढतो.",hi:"TRIG pulse भेजता है; pulseIn ECHO की अवधि पढ़ता है; समय से cm में दूरी निकालता है।",en:"TRIG sends a pulse; pulseIn reads echo duration; the duration is converted to centimetres."},voltage:"5V HC-SR04 module",uses:{mr:"अंतर मोजणे आणि obstacle sensing समजणे.",hi:"दूरी मापन और obstacle sensing समझना।",en:"Learn distance measurement and obstacle sensing."},wires:[["HC-SR04 VCC","Arduino 5V"],["HC-SR04 GND","Arduino GND"],["TRIG","D11"],["ECHO","D12"]],code:`const int TRIG_PIN = 11;
const int ECHO_PIN = 12;

void setup() {
  Serial.begin(9600);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
}

void loop() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  unsigned long duration = pulseIn(ECHO_PIN, HIGH, 30000);
  if (duration == 0) {
    Serial.println("No echo");
  } else {
    float distanceCm = duration * 0.0343 / 2.0;
    Serial.print("Distance: ");
    Serial.print(distanceCm);
    Serial.println(" cm");
  }
  delay(300);
}`},
 {id:"ldrnight",category:"project",name:{mr:"Automatic Night Lamp",hi:"ऑटोमैटिक नाइट लैंप",en:"Automatic Night Lamp"},desc:{mr:"LDR ने अंधार ओळखून LED चालू करणे.",hi:"LDR से अंधेरा पहचानकर LED चालू करना।",en:"Use an LDR voltage divider to switch an LED on in low light."},work:{mr:"AnalogRead ने प्रकाशाची value वाचतो. threshold पेक्षा कमी value असेल तर LED ON करतो.",hi:"AnalogRead से रोशनी की value पढ़ते हैं। threshold से कम होने पर LED ON होती है।",en:"analogRead samples the divider voltage. Below the chosen threshold, the LED turns on."},voltage:"5V low-voltage circuit",uses:{mr:"LDR आणि analog input शिकणे.",hi:"LDR और analog input सीखना।",en:"Learn LDRs and analog inputs."},wires:[["LDR leg 1","5V"],["LDR leg 2","A0 and 10kΩ resistor to GND"],["LED D8","220–330Ω resistor then LED anode"],["LED cathode","GND"]],code:`const int LDR_PIN = A0;
const int LED_PIN = 8;
const int DARK_THRESHOLD = 450;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int lightValue = analogRead(LDR_PIN);
  Serial.println(lightValue);
  digitalWrite(LED_PIN, lightValue < DARK_THRESHOLD ? HIGH : LOW);
  delay(200);
}`}
];

let currentLang = "mr";
const $ = id => document.getElementById(id);
function tr(value){ return value?.[currentLang] ?? value?.en ?? ""; }
function applyLanguage(){
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(LANG[currentLang][key]) el.textContent=LANG[currentLang][key];
  });
  ["componentSearch","sensorSearch","projectSearch"].forEach(id=>$(id).placeholder=LANG[currentLang].search);
  renderAll();
}
function card(item){
  return `<article class="item"><span class="tag">${item.category}</span><h3>${tr(item.name)}</h3><p>${tr(item.desc)}</p><button class="more" data-open="${item.id}">${LANG[currentLang].details} →</button></article>`;
}
function renderList(items,target,query=""){
  const q=query.toLowerCase();
  const filtered=items.filter(x=>[tr(x.name),tr(x.desc),x.id].join(" ").toLowerCase().includes(q));
  $(target).innerHTML=filtered.length?filtered.map(card).join(""):`<p>${LANG[currentLang].search}</p>`;
}
function renderAll(){
  renderList(components,"componentGrid",$("componentSearch").value);
  renderList(sensors,"sensorGrid",$("sensorSearch").value);
  renderList(projects,"projectGrid",$("projectSearch").value);
}
function detail(item){
  const t=LANG[currentLang];
  const wiring=item.wires.map(row=>`<tr><td>${row[0]}</td><td>${row[1]}</td></tr>`).join("");
  const code=item.code?`<h3>${t.code}</h3><pre id="codeText">${escapeHtml(item.code)}</pre><button class="copy" id="copyCode">${t.copy}</button><h3>${t.explanation}</h3><p>${tr(item.work)}</p>`:"";
  $("detailContent").innerHTML=`<span class="tag">${item.category}</span><h2>${tr(item.name)}</h2><p>${tr(item.desc)}</p><h3>${t.working}</h3><p>${tr(item.work)}</p><h3>${t.voltage}</h3><p>${item.voltage}</p><h3>${t.uses}</h3><p>${tr(item.uses)}</p><h3>${t.wiring}</h3><table class="wiring"><thead><tr><th>${t.pins}</th><th>${t.wiring}</th></tr></thead><tbody>${wiring}</tbody></table>${code}`;
  $("detailModal").classList.add("open");
  $("detailModal").setAttribute("aria-hidden","false");
  const copyBtn=$("copyCode");
  if(copyBtn) copyBtn.onclick=async()=>{await navigator.clipboard.writeText(item.code);copyBtn.textContent=t.copied;};
}
function escapeHtml(s){return s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");}
document.addEventListener("click",e=>{
  const btn=e.target.closest("[data-open]");
  if(btn){const item=[...components,...sensors,...projects].find(x=>x.id===btn.dataset.open);if(item)detail(item);}
});
$("closeModal").onclick=()=>{$("detailModal").classList.remove("open");$("detailModal").setAttribute("aria-hidden","true");};
$("detailModal").addEventListener("click",e=>{if(e.target===$("detailModal"))$("closeModal").click();});
$("languageSelect").addEventListener("change",e=>{currentLang=e.target.value;applyLanguage();});
$("componentSearch").addEventListener("input",e=>renderList(components,"componentGrid",e.target.value));
$("sensorSearch").addEventListener("input",e=>renderList(sensors,"sensorGrid",e.target.value));
$("projectSearch").addEventListener("input",e=>renderList(projects,"projectGrid",e.target.value));
applyLanguage();
