
// =====================================================
// ROBO WORLD - PART 1
// 10 Arduino Projects with Components, Wiring and Code
// Languages: Marathi, Hindi, English
// =====================================================

const projects = [
{
 id: 1,
 name: "LED Blinking",
 category: "Basic Arduino",
 level: "Beginner",
 components: [
  "Arduino UNO",
  "LED",
  "220 ohm resistor",
  "Jumper wires",
  "Breadboard"
 ],
 wiring: [
  "LED long leg (+) -> 220 ohm resistor -> Arduino D13",
  "LED short leg (-) -> Arduino GND"
 ],
 working: "Arduino D13 pin HIGH केल्यावर LED चालू होते आणि LOW केल्यावर बंद होते. हे प्रत्येक सेकंदाला पुन्हा होते.",
 code: `// LED Blinking
int led = 13;

void setup() {
  pinMode(led, OUTPUT);
}

void loop() {
  digitalWrite(led, HIGH);
  delay(1000);

  digitalWrite(led, LOW);
  delay(1000);
}`
},
{
 id: 2,
 name: "Traffic Light Controller",
 category: "Basic Arduino",
 level: "Beginner",
 components: [
  "Arduino UNO",
  "Red LED",
  "Yellow LED",
  "Green LED",
  "3 x 220 ohm resistors",
  "Breadboard",
  "Jumper wires"
 ],
 wiring: [
  "Red LED anode -> 220 ohm resistor -> D8",
  "Yellow LED anode -> 220 ohm resistor -> D9",
  "Green LED anode -> 220 ohm resistor -> D10",
  "All LED cathodes -> GND"
 ],
 working: "हा प्रोजेक्ट ट्रॅफिक सिग्नलप्रमाणे काम करतो. आधी लाल, नंतर हिरवा आणि शेवटी पिवळा LED चालू होतो.",
 code: `// Traffic Light Controller
int red = 8;
int yellow = 9;
int green = 10;

void setup() {
  pinMode(red, OUTPUT);
  pinMode(yellow, OUTPUT);
  pinMode(green, OUTPUT);
}

void loop() {
  digitalWrite(red, HIGH);
  delay(5000);
  digitalWrite(red, LOW);

  digitalWrite(green, HIGH);
  delay(5000);
  digitalWrite(green, LOW);

  digitalWrite(yellow, HIGH);
  delay(2000);
  digitalWrite(yellow, LOW);
}`
},
{
 id: 3,
 name: "Automatic Street Light",
 category: "Sensors",
 level: "Beginner",
 components: [
  "Arduino UNO",
  "LDR sensor",
  "10K ohm resistor",
  "LED",
  "220 ohm resistor",
  "Breadboard"
 ],
 wiring: [
  "LDR one leg -> 5V",
  "LDR other leg -> A0",
  "10K resistor -> A0 to GND",
  "LED anode -> 220 ohm resistor -> D9",
  "LED cathode -> GND"
 ],
 working: "LDR प्रकाश ओळखतो. अंधार झाल्यावर Arduino LED चालू करतो आणि प्रकाश वाढल्यावर LED बंद करतो.",
 code: `// Automatic Street Light
int ldr = A0;
int led = 9;
int lightValue = 0;

void setup() {
  pinMode(led, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  lightValue = analogRead(ldr);
  Serial.println(lightValue);

  if (lightValue < 400) {
    digitalWrite(led, HIGH);
  } else {
    digitalWrite(led, LOW);
  }

  delay(300);
}`
},
{
 id: 4,
 name: "Ultrasonic Distance Meter",
 category: "Sensors",
 level: "Beginner",
 components: [
  "Arduino UNO",
  "HC-SR04 ultrasonic sensor",
  "Jumper wires"
 ],
 wiring: [
  "HC-SR04 VCC -> Arduino 5V",
  "HC-SR04 GND -> Arduino GND",
  "HC-SR04 TRIG -> D9",
  "HC-SR04 ECHO -> D10"
 ],
 working: "Ultrasonic sensor आवाजाची लहर पाठवतो. ती वस्तूवरून परत येण्यास लागणाऱ्या वेळेवरून अंतर मोजले जाते. अंतर Serial Monitor मध्ये दिसते.",
 code: `// Ultrasonic Distance Meter
const int trigPin = 9;
const int echoPin = 10;

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);

  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  long duration = pulseIn(echoPin, HIGH, 30000);

  if (duration == 0) {
    Serial.println("No object detected");
  } else {
    float distance = duration * 0.0343 / 2;
    Serial.print("Distance: ");
    Serial.print(distance);
    Serial.println(" cm");
  }

  delay(500);
}`
},
{
 id: 5,
 name: "Servo Motor Control",
 category: "Motors",
 level: "Beginner",
 components: [
  "Arduino UNO",
  "SG90 servo motor",
  "Jumper wires"
 ],
 wiring: [
  "Servo red wire -> 5V",
  "Servo brown/black wire -> GND",
  "Servo orange/yellow wire -> D9"
 ],
 working: "Arduino Servo library वापरून मोटरला 0 ते 180 अंशांपर्यंत फिरवतो. Servo च्या मॉडेलनुसार स्वतंत्र योग्य 5V supply लागू शकते; GND common ठेवा.",
 code: `// Servo Motor Control
#include <Servo.h>

Servo myServo;

void setup() {
  myServo.attach(9);
}

void loop() {
  myServo.write(0);
  delay(1000);

  myServo.write(90);
  delay(1000);

  myServo.write(180);
  delay(1000);
}`
},
{
 id: 6,
 name: "Push Button LED",
 category: "Basic Arduino",
 level: "Beginner",
 components: [
  "Arduino UNO",
  "LED",
  "220 ohm resistor",
  "Push button",
  "Breadboard"
 ],
 wiring: [
  "Push button one side -> D2",
  "Push button other side -> GND",
  "LED anode -> 220 ohm resistor -> D13",
  "LED cathode -> GND"
 ],
 working: "बटण दाबल्यावर Arduino ला LOW input मिळतो आणि LED चालू होतो. बटण सोडल्यावर LED बंद होतो. INPUT_PULLUP वापरल्यामुळे वेगळा pull-up resistor लागत नाही.",
 code: `// Push Button LED
int buttonPin = 2;
int ledPin = 13;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(ledPin, OUTPUT);
}

void loop() {
  int buttonState = digitalRead(buttonPin);

  if (buttonState == LOW) {
    digitalWrite(ledPin, HIGH);
  } else {
    digitalWrite(ledPin, LOW);
  }
}`
},
{
 id: 7,
 name: "Potentiometer LED Brightness",
 category: "Electronics",
 level: "Beginner",
 components: [
  "Arduino UNO",
  "10K potentiometer",
  "LED",
  "220 ohm resistor",
  "Jumper wires"
 ],
 wiring: [
  "Potentiometer first pin -> 5V",
  "Potentiometer middle pin -> A0",
  "Potentiometer third pin -> GND",
  "LED anode -> 220 ohm resistor -> D9",
  "LED cathode -> GND"
 ],
 working: "Potentiometer फिरवल्यावर A0 वरील analog value बदलते. Arduino त्या value चे PWM मध्ये रूपांतर करून LED चा उजेड नियंत्रित करतो.",
 code: `// Potentiometer LED Brightness
int potPin = A0;
int ledPin = 9;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  int value = analogRead(potPin);
  int brightness = map(value, 0, 1023, 0, 255);

  analogWrite(ledPin, brightness);
  delay(10);
}`
},
{
 id: 8,
 name: "Smart Dustbin",
 category: "Robotics",
 level: "Intermediate",
 components: [
  "Arduino UNO",
  "HC-SR04 ultrasonic sensor",
  "SG90 servo motor",
  "Jumper wires",
  "Dustbin model"
 ],
 wiring: [
  "HC-SR04 VCC -> 5V",
  "HC-SR04 GND -> GND",
  "HC-SR04 TRIG -> D7",
  "HC-SR04 ECHO -> D6",
  "Servo signal -> D9",
  "Servo VCC -> suitable 5V supply",
  "Servo GND -> GND (Arduino GND common)"
 ],
 working: "समोर हात आल्यावर ultrasonic sensor अंतर मोजतो. अंतर 15 cm पेक्षा कमी असल्यास servo झाकण उघडतो. काही वेळाने झाकण बंद होते.",
 code: `// Smart Dustbin
#include <Servo.h>

Servo lidServo;

const int trigPin = 7;
const int echoPin = 6;

long duration;
int distance;

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);

  lidServo.attach(9);
  lidServo.write(0);

  Serial.begin(9600);
}

void loop() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);

  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  duration = pulseIn(echoPin, HIGH, 30000);

  if (duration == 0) {
    distance = 999;
  } else {
    distance = duration * 0.0343 / 2;
  }

  Serial.println(distance);

  if (distance > 0 && distance < 15) {
    lidServo.write(90);
    delay(3000);
  } else {
    lidServo.write(0);
  }

  delay(200);
}`
},
{
 id: 9,
 name: "Buzzer Alarm",
 category: "Electronics",
 level: "Beginner",
 components: [
  "Arduino UNO",
  "Active buzzer",
  "Jumper wires"
 ],
 wiring: [
  "Buzzer positive (+) -> D8",
  "Buzzer negative (-) -> GND"
 ],
 working: "Arduino buzzer ला HIGH signal देतो तेव्हा buzzer आवाज करतो. नंतर LOW signal दिल्यावर आवाज बंद होतो.",
 code: `// Buzzer Alarm
int buzzer = 8;

void setup() {
  pinMode(buzzer, OUTPUT);
}

void loop() {
  digitalWrite(buzzer, HIGH);
  delay(500);

  digitalWrite(buzzer, LOW);
  delay(500);
}`
},
{
 id: 10,
 name: "LM35 Temperature Monitor",
 category: "Sensors",
 level: "Beginner",
 components: [
  "Arduino UNO",
  "LM35 temperature sensor",
  "Jumper wires"
 ],
 wiring: [
  "LM35 flat side facing you: left pin -> 5V",
  "LM35 middle pin -> A0",
  "LM35 right pin -> GND"
 ],
 working: "LM35 तापमानानुसार analog voltage देतो. Arduino ते voltage वाचून अंदाजे Celsius तापमान Serial Monitor मध्ये दाखवतो.",
 code: `// LM35 Temperature Monitor
int sensorPin = A0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int reading = analogRead(sensorPin);

  float voltage = reading * (5.0 / 1023.0);
  float temperatureC = voltage * 100.0;

  Serial.print("Temperature: ");
  Serial.print(temperatureC);
  Serial.println(" C");

  delay(1000);
}`
}
];

// =====================================================
// LANGUAGE SUPPORT
// =====================================================

const translations = {
 en: {
  home: "Home",
  projects: "Projects",
  components: "Components",
  sensors: "Sensors",
  boards: "Boards",
  learn: "Learn",
  search: "Search projects...",
  view: "View Details",
  wiring: "Wiring",
  working: "Working Mechanism",
  code: "Arduino Code",
  parts: "Required Components",
  level: "Difficulty"
 },
 mr: {
  home: "मुख्यपृष्ठ",
  projects: "प्रोजेक्ट्स",
  components: "कॉम्पोनंट्स",
  sensors: "सेन्सर्स",
  boards: "बोर्ड्स",
  learn: "शिका",
  search: "प्रोजेक्ट शोधा...",
  view: "पूर्ण माहिती पहा",
  wiring: "वायरिंग",
  working: "काम करण्याची पद्धत",
  code: "Arduino कोड",
  parts: "लागणारे साहित्य",
  level: "कठीणपणा"
 },
 hi: {
  home: "होम",
  projects: "प्रोजेक्ट",
  components: "कंपोनेंट्स",
  sensors: "सेंसर",
  boards: "बोर्ड",
  learn: "सीखें",
  search: "प्रोजेक्ट खोजें...",
  view: "पूरी जानकारी देखें",
  wiring: "वायरिंग",
  working: "काम करने का तरीका",
  code: "Arduino कोड",
  parts: "जरूरी सामान",
  level: "कठिनाई"
 }
};

let currentLanguage = "en";

// =====================================================
// PROJECT DISPLAY
// =====================================================

function renderProjects(searchText = "") {
 const list = document.getElementById("projectList");
 if (!list) return;

 const filtered = projects.filter(project =>
  project.name.toLowerCase().includes(searchText.toLowerCase()) ||
  project.category.toLowerCase().includes(searchText.toLowerCase())
 );

 list.innerHTML = "";

 if (filtered.length === 0) {
  list.innerHTML = "<p>No projects found.</p>";
  return;
 }

 filtered.forEach(project => {
  const card = document.createElement("div");
  card.className = "project-card";

  card.innerHTML = `
   <h3>${project.id}. ${project.name}</h3>
   <p><b>Category:</b> ${project.category}</p>
   <p><b>Difficulty:</b> ${project.level}</p>
   <button type="button" onclick="showProject(${project.id})">
    ${translations[currentLanguage].view}
   </button>
  `;

  list.appendChild(card);
 });
}

// =====================================================
// PROJECT DETAILS MODAL
// =====================================================

function showProject(id) {
 const project = projects.find(item => item.id === id);
 if (!project) return;

 const modal = document.getElementById("detailsModal");
 const detailsBox = document.getElementById("modalDetails");

 if (!modal || !detailsBox) return;

 const t = translations[currentLanguage];

 detailsBox.innerHTML = `
  <h2>${project.id}. ${project.name}</h2>
  <p><b>${t.level}:</b> ${project.level}</p>

  <h3>${t.parts}</h3>
  <ul>
   ${project.components.map(item => `<li>${item}</li>`).join("")}
  </ul>

  <h3>${t.wiring}</h3>
  <ol>
   ${project.wiring.map(item => `<li>${item}</li>`).join("")}
  </ol>

  <h3>${t.working}</h3>
  <p>${project.working}</p>

  <h3>${t.code}</h3>
  <pre><code>${escapeHTML(project.code)}</code></pre>

  <button type="button" onclick="copyProjectCode(${project.id})">
   Copy Arduino Code
  </button>
 `;

 modal.style.display = "block";
}

function escapeHTML(value) {
 return value
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;");
}

function copyProjectCode(id) {
 const project = projects.find(item => item.id === id);
 if (!project) return;

 navigator.clipboard.writeText(project.code)
  .then(() => alert("Arduino code copied!"))
  .catch(() => alert("Copy failed. Please select and copy the code."));
}

// =====================================================
// LANGUAGE SELECTOR
// =====================================================

function addLanguageSelector() {
 if (document.getElementById("languageSelect")) return;

 const header = document.querySelector(".topbar") || document.body;
 const select = document.createElement("select");

 select.id = "languageSelect";
 select.innerHTML = `
  <option value="en">English</option>
  <option value="mr">मराठी</option>
  <option value="hi">हिन्दी</option>
 `;

 select.value = currentLanguage;
 select.addEventListener("change", function() {
  currentLanguage = this.value;
  updateLanguage();
  renderProjects(
   document.getElementById("projectSearch")?.value || ""
  );
 });

 header.appendChild(select);
}

function updateLanguage() {
 const t = translations[currentLanguage];

 const search = document.getElementById("projectSearch");
 if (search) search.placeholder = t.search;

 const labels = {
  "#home": t.home,
  "#projects": t.projects,
  "#components": t.components,
  "#sensors": t.sensors,
  "#boards": t.boards,
  "#learn": t.learn
 };

 Object.entries(labels).forEach(([selector, label]) => {
  const link = document.querySelector(
   `.topbar a[href="${selector}"]`
  );
  if (link) link.textContent = label;
 });
}

// =====================================================
// PAGE START
// =====================================================

document.addEventListener("DOMContentLoaded", function() {
 renderProjects();
 addLanguageSelector();

 const search = document.getElementById("projectSearch");
 if (search) {
  search.addEventListener("input", function() {
   renderProjects(this.value);
  });
 }

 const closeButton = document.getElementById("closeModal");
 const modal = document.getElementById("detailsModal");

 if (closeButton && modal) {
  closeButton.addEventListener("click", function() {
   modal.style.display = "none";
  });
 }

 if (modal) {
  window.addEventListener("click", function(event) {
   if (event.target === modal) {
    modal.style.display = "none";
   }
  });
 }

 const menuToggle = document.getElementById("menuToggle");
 const navigation = document.getElementById("navigation");

 if (menuToggle && navigation) {
  menuToggle.addEventListener("click", function() {
   navigation.classList.toggle("active");
  });
 }
});

// =====================================================
// ROBO WORLD - PROJECTS 11 TO 50
// Add this code at the END of your existing script.js
// =====================================================

projects.push(

{
 id:11, name:"Automatic Night Lamp", category:"Sensors", level:"Beginner",
 components:["Arduino UNO","LDR","10K resistor","LED","220 ohm resistor"],
 wiring:["LDR one leg -> 5V","LDR second leg -> A0","10K resistor -> A0 to GND","LED anode -> 220 ohm resistor -> D8","LED cathode -> GND"],
 working:"अंधार झाल्यावर LDR चा analog value बदलतो आणि Arduino LED चालू करतो.",
 code:`int ldr=A0, led=8;
void setup(){pinMode(led,OUTPUT);}
void loop(){
 int v=analogRead(ldr);
 digitalWrite(led, v<400 ? HIGH:LOW);
 delay(200);
}`
},

{
 id:12, name:"Two LED Alternating Flasher", category:"Basic Arduino", level:"Beginner",
 components:["Arduino UNO","2 LEDs","2 x 220 ohm resistors"],
 wiring:["LED1 anode -> resistor -> D8","LED2 anode -> resistor -> D9","Both LED cathodes -> GND"],
 working:"दोन LEDs आलटून-पालटून चालू आणि बंद होतात.",
 code:`int a=8,b=9;
void setup(){pinMode(a,OUTPUT);pinMode(b,OUTPUT);}
void loop(){
 digitalWrite(a,HIGH); digitalWrite(b,LOW); delay(500);
 digitalWrite(a,LOW); digitalWrite(b,HIGH); delay(500);
}`
},

{
 id:13, name:"LED Running Lights", category:"Basic Arduino", level:"Beginner",
 components:["Arduino UNO","5 LEDs","5 x 220 ohm resistors"],
 wiring:["LED anodes -> resistors -> D3,D4,D5,D6,D7 respectively","All LED cathodes -> GND"],
 working:"LEDs एका मागोमाग एक चालू होतात आणि पुन्हा सुरुवातीपासून क्रम सुरू होतो.",
 code:`int pins[]={3,4,5,6,7};
void setup(){for(int i=0;i<5;i++)pinMode(pins[i],OUTPUT);}
void loop(){
 for(int i=0;i<5;i++){
  digitalWrite(pins[i],HIGH); delay(200);
  digitalWrite(pins[i],LOW);
 }
}`
},

{
 id:14, name:"Button Counter", category:"Basic Arduino", level:"Beginner",
 components:["Arduino UNO","Push button","Jumper wires"],
 wiring:["Button one side -> D2","Button other side -> GND"],
 working:"प्रत्येक वेळी बटण दाबल्यावर Serial Monitor मध्ये counter एकाने वाढतो.",
 code:`int button=2;
int count=0,last=HIGH;
void setup(){
 pinMode(button,INPUT_PULLUP);
 Serial.begin(9600);
}
void loop(){
 int now=digitalRead(button);
 if(last==HIGH && now==LOW){
  count++;
  Serial.println(count);
  delay(40);
 }
 last=now;
}`
},

{
 id:15, name:"Buzzer Doorbell", category:"Electronics", level:"Beginner",
 components:["Arduino UNO","Active buzzer","Push button"],
 wiring:["Button one side -> D2","Button other side -> GND","Buzzer + -> D8","Buzzer - -> GND"],
 working:"बटण दाबल्यावर buzzer आवाज करतो.",
 code:`int button=2,buzzer=8;
void setup(){
 pinMode(button,INPUT_PULLUP);
 pinMode(buzzer,OUTPUT);
}
void loop(){
 digitalWrite(buzzer,digitalRead(button)==LOW ? HIGH:LOW);
}`
},

{
 id:16, name:"Temperature Warning Alarm", category:"Sensors", level:"Beginner",
 components:["Arduino UNO","LM35","Active buzzer"],
 wiring:["LM35 left pin (flat side facing you) -> 5V","LM35 middle pin -> A0","LM35 right pin -> GND","Buzzer + -> D8","Buzzer - -> GND"],
 working:"तापमान ठरवलेल्या मर्यादेपेक्षा जास्त झाल्यास buzzer वाजतो.",
 code:`int sensor=A0,buzzer=8;
void setup(){pinMode(buzzer,OUTPUT);Serial.begin(9600);}
void loop(){
 float temp=analogRead(sensor)*(5.0/1023.0)*100.0;
 Serial.println(temp);
 digitalWrite(buzzer,temp>30 ? HIGH:LOW);
 delay(500);
}`
},

{
 id:17, name:"Rain Detection Alarm", category:"Sensors", level:"Beginner",
 components:["Arduino UNO","Rain sensor module","Buzzer"],
 wiring:["Rain module VCC -> 5V","Rain module GND -> GND","Rain module DO -> D2","Buzzer + -> D8","Buzzer - -> GND"],
 working:"Rain sensor वर पाणी आल्यास digital output बदलतो आणि alarm वाजतो. Module चा output प्रकार तपासा.",
 code:`int rain=2,buzzer=8;
void setup(){
 pinMode(rain,INPUT);
 pinMode(buzzer,OUTPUT);
}
void loop(){
 int state=digitalRead(rain);
 digitalWrite(buzzer,state==LOW ? HIGH:LOW);
 delay(100);
}`
},

{
 id:18, name:"Soil Moisture Monitor", category:"Sensors", level:"Beginner",
 components:["Arduino UNO","Soil moisture sensor module"],
 wiring:["Sensor VCC -> 5V","Sensor GND -> GND","Sensor AO -> A0"],
 working:"मातीतील ओलावा sensor मोजतो आणि Serial Monitor वर analog reading दाखवतो.",
 code:`int soil=A0;
void setup(){Serial.begin(9600);}
void loop(){
 int moisture=analogRead(soil);
 Serial.print("Soil reading: ");
 Serial.println(moisture);
 delay(1000);
}`
},

{
 id:19, name:"Water Level Indicator", category:"Sensors", level:"Beginner",
 components:["Arduino UNO","Water level sensor","3 LEDs","3 x 220 ohm resistors"],
 wiring:["Sensor S -> A0","Sensor + -> 5V","Sensor - -> GND","LEDs through resistors -> D5,D6,D7","LED cathodes -> GND"],
 working:"पाण्याची पातळी वाढल्यावर sensor reading बदलते. Reading नुसार LEDs दाखवतात.",
 code:`int sensor=A0;
int leds[]={5,6,7};
void setup(){
 for(int i=0;i<3;i++)pinMode(leds[i],OUTPUT);
 Serial.begin(9600);
}
void loop(){
 int v=analogRead(sensor);
 for(int i=0;i<3;i++)digitalWrite(leds[i],LOW);
 if(v>200)digitalWrite(leds[0],HIGH);
 if(v>400)digitalWrite(leds[1],HIGH);
 if(v>600)digitalWrite(leds[2],HIGH);
 Serial.println(v);
 delay(300);
}`
},

{
 id:20, name:"Flame Detection Alarm", category:"Sensors", level:"Beginner",
 components:["Arduino UNO","Flame sensor module","Buzzer"],
 wiring:["Flame sensor VCC -> 5V","GND -> GND","DO -> D2","Buzzer + -> D8","Buzzer - -> GND"],
 working:"Flame sensor चा digital output बदलल्यावर buzzer alarm देतो. हा फक्त शैक्षणिक प्रयोग आहे; अग्निसुरक्षा यंत्राचा पर्याय नाही.",
 code:`int flame=2,buzzer=8;
void setup(){
 pinMode(flame,INPUT);
 pinMode(buzzer,OUTPUT);
}
void loop(){
 int detected=digitalRead(flame);
 digitalWrite(buzzer,detected==LOW ? HIGH:LOW);
 delay(100);
}`
},

{
 id:21, name:"IR Obstacle Detector", category:"Sensors", level:"Beginner",
 components:["Arduino UNO","IR obstacle sensor","LED","220 ohm resistor"],
 wiring:["IR VCC -> 5V","IR GND -> GND","IR OUT -> D2","LED anode -> resistor -> D8","LED cathode -> GND"],
 working:"IR sensor समोर वस्तू आल्यास output बदलतो आणि LED चालू होतो.",
 code:`int ir=2,led=8;
void setup(){pinMode(ir,INPUT);pinMode(led,OUTPUT);}
void loop(){
 digitalWrite(led,digitalRead(ir)==LOW ? HIGH:LOW);
}`
},

{
 id:22, name:"PIR Motion Detector", category:"Sensors", level:"Beginner",
 components:["Arduino UNO","PIR sensor","LED","220 ohm resistor"],
 wiring:["PIR VCC -> 5V","PIR GND -> GND","PIR OUT -> D2","LED anode -> resistor -> D8","LED cathode -> GND"],
 working:"PIR sensor हालचाल ओळखल्यावर LED चालू करतो. सुरुवातीला sensor ला स्थिर होण्यासाठी वेळ द्या.",
 code:`int pir=2,led=8;
void setup(){
 pinMode(pir,INPUT);
 pinMode(led,OUTPUT);
}
void loop(){
 digitalWrite(led,digitalRead(pir));
}`
},

{
 id:23, name:"Sound Activated LED", category:"Sensors", level:"Beginner",
 components:["Arduino UNO","Sound sensor module","LED","220 ohm resistor"],
 wiring:["Sound sensor VCC -> 5V","GND -> GND","DO -> D2","LED anode -> resistor -> D8","LED cathode -> GND"],
 working:"आवाजामुळे sound module चा digital output बदलतो आणि LED चालू होतो.",
 code:`int soundPin=2,led=8;
void setup(){
 pinMode(soundPin,INPUT);
 pinMode(led,OUTPUT);
}
void loop(){
 digitalWrite(led,digitalRead(soundPin)==LOW ? HIGH:LOW);
}`
},

{
 id:24, name:"Tilt Switch Alarm", category:"Sensors", level:"Beginner",
 components:["Arduino UNO","Tilt switch","Buzzer"],
 wiring:["Tilt switch one side -> D2","Other side -> GND","Buzzer + -> D8","Buzzer - -> GND"],
 working:"Tilt switch हलवल्यावर संपर्क बदलतो आणि buzzer चालू होतो.",
 code:`int tilt=2,buzzer=8;
void setup(){
 pinMode(tilt,INPUT_PULLUP);
 pinMode(buzzer,OUTPUT);
}
void loop(){
 digitalWrite(buzzer,digitalRead(tilt)==LOW ? HIGH:LOW);
}`
},

{
 id:25, name:"Servo Sweep", category:"Motors", level:"Beginner",
 components:["Arduino UNO","SG90 servo","Jumper wires"],
 wiring:["Servo signal -> D9","Servo red -> suitable 5V supply","Servo brown/black -> GND","Supply GND and Arduino GND common"],
 working:"Servo मोटर 0 ते 180 अंश आणि परत 0 अंश फिरतो.",
 code:`#include <Servo.h>
Servo s;
void setup(){s.attach(9);}
void loop(){
 for(int a=0;a<=180;a++){s.write(a);delay(15);}
 for(int a=180;a>=0;a--){s.write(a);delay(15);}
}`
},

{
 id:26, name:"DC Motor Control with Transistor", category:"Motors", level:"Intermediate",
 components:["Arduino UNO","Small DC motor","NPN transistor suitable for motor","Base resistor","Flyback diode","External motor supply"],
 wiring:["D9 -> base resistor -> transistor base","Emitter -> GND","Collector -> motor negative","Motor positive -> suitable motor supply positive","Diode across motor: cathode to motor positive, anode to motor negative","Supply GND -> Arduino GND"],
 working:"Arduino PWM signal transistor द्वारे motor चा वेग नियंत्रित करतो. Motor Arduino pin ला थेट जोडू नका.",
 code:`int motor=9;
void setup(){pinMode(motor,OUTPUT);}
void loop(){
 analogWrite(motor,100); delay(2000);
 analogWrite(motor,180); delay(2000);
 analogWrite(motor,0); delay(2000);
}`
},

{
 id:27, name:"L298N Motor Driver Test", category:"Robotics", level:"Intermediate",
 components:["Arduino UNO","L298N motor driver","2 DC motors","Suitable motor supply"],
 wiring:["ENA -> D5","IN1 -> D7","IN2 -> D8","ENB -> D6","IN3 -> D9","IN4 -> D10","Motor A -> OUT1/OUT2","Motor B -> OUT3/OUT4","L298N GND -> Arduino GND","Motors -> suitable external motor supply"],
 working:"L298N driver च्या मदतीने दोन DC motors पुढे, मागे आणि थांबवता येतात. Motor supply voltage आणि current motor नुसार निवडा.",
 code:`int enA=5,in1=7,in2=8;
int enB=6,in3=9,in4=10;
void setup(){
 pinMode(enA,OUTPUT);pinMode(in1,OUTPUT);pinMode(in2,OUTPUT);
 pinMode(enB,OUTPUT);pinMode(in3,OUTPUT);pinMode(in4,OUTPUT);
}
void loop(){
 digitalWrite(in1,HIGH);digitalWrite(in2,LOW);
 digitalWrite(in3,HIGH);digitalWrite(in4,LOW);
 analogWrite(enA,150);analogWrite(enB,150);
 delay(2000);
 digitalWrite(in1,LOW);digitalWrite(in2,LOW);
 digitalWrite(in3,LOW);digitalWrite(in4,LOW);
 delay(1000);
}`
},

{
 id:28, name:"Ultrasonic Parking Assistant", category:"Robotics", level:"Intermediate",
 components:["Arduino UNO","HC-SR04","Buzzer"],
 wiring:["HC-SR04 VCC -> 5V","GND -> GND","TRIG -> D9","ECHO -> D10","Buzzer + -> D8","Buzzer - -> GND"],
 working:"वस्तू जवळ आल्यावर buzzer चा आवाज वेगाने होतो.",
 code:`int trig=9,echo=10,buzzer=8;
void setup(){
 pinMode(trig,OUTPUT);pinMode(echo,INPUT);
 pinMode(buzzer,OUTPUT);
}
void loop(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);
 digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 float d=t*0.0343/2;
 if(t>0 && d<10)tone(buzzer,2000);
 else if(t>0 && d<30)tone(buzzer,1000);
 else noTone(buzzer);
 delay(100);
}`
},

{
 id:29, name:"Automatic Door Model", category:"Robotics", level:"Intermediate",
 components:["Arduino UNO","HC-SR04","SG90 servo"],
 wiring:["HC-SR04 VCC -> 5V","GND -> GND","TRIG -> D7","ECHO -> D6","Servo signal -> D9","Servo power -> suitable 5V supply","Common GND"],
 working:"जवळ व्यक्ती आल्यास servo दार उघडतो आणि व्यक्ती दूर गेल्यावर बंद करतो.",
 code:`#include <Servo.h>
Servo door;
int trig=7,echo=6;
void setup(){
 pinMode(trig,OUTPUT);pinMode(echo,INPUT);
 door.attach(9);door.write(0);
}
void loop(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);
 digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 float d=t*0.0343/2;
 if(t>0 && d<15)door.write(90);
 else door.write(0);
 delay(150);
}`
},

{
 id:30, name:"Joystick LED Control", category:"Electronics", level:"Beginner",
 components:["Arduino UNO","Joystick module","LED","220 ohm resistor"],
 wiring:["Joystick VCC -> 5V","GND -> GND","VRx -> A0","VRy -> A1","SW -> D2","LED anode -> resistor -> D9","LED cathode -> GND"],
 working:"Joystick च्या X axis नुसार LED चा brightness बदलतो.",
 code:`int joy=A0,led=9;
void setup(){pinMode(led,OUTPUT);}
void loop(){
 int v=analogRead(joy);
 analogWrite(led,map(v,0,1023,0,255));
 delay(10);
}`
},

{
 id:31, name:"RGB LED Colour Controller", category:"Electronics", level:"Beginner",
 components:["Arduino UNO","Common cathode RGB LED","3 x 220 ohm resistors"],
 wiring:["RGB common cathode -> GND","Red pin -> resistor -> D9","Green pin -> resistor -> D10","Blue pin -> resistor -> D11"],
 working:"तीन रंगांच्या LED ला PWM देऊन वेगवेगळे रंग तयार केले जातात.",
 code:`int r=9,g=10,b=11;
void setup(){
 pinMode(r,OUTPUT);pinMode(g,OUTPUT);pinMode(b,OUTPUT);
}
void loop(){
 analogWrite(r,255);analogWrite(g,0);analogWrite(b,0);delay(1000);
 analogWrite(r,0);analogWrite(g,255);analogWrite(b,0);delay(1000);
 analogWrite(r,0);analogWrite(g,0);analogWrite(b,255);delay(1000);
 analogWrite(r,255);analogWrite(g,255);analogWrite(b,255);delay(1000);
}`
},

{
 id:32, name:"RGB Colour Fade", category:"Electronics", level:"Beginner",
 components:["Arduino UNO","Common cathode RGB LED","3 x 220 ohm resistors"],
 wiring:["Common cathode -> GND","Red -> resistor -> D9","Green -> resistor -> D10","Blue -> resistor -> D11"],
 working:"RGB LED च्या तीन रंगांची brightness हळूहळू बदलते.",
 code:`int pins[]={9,10,11};
void setup(){for(int i=0;i<3;i++)pinMode(pins[i],OUTPUT);}
void loop(){
 for(int v=0;v<=255;v++){
  analogWrite(9,v);
  analogWrite(10,255-v);
  analogWrite(11,128);
  delay(10);
 }
}`
},

{
 id:33, name:"Digital Voltmeter", category:"Electronics", level:"Intermediate",
 components:["Arduino UNO","16x2 LCD with I2C module","Safe low-voltage test source","Resistors for voltage divider"],
 wiring:["LCD VCC -> 5V","LCD GND -> GND","LCD SDA -> A4","LCD SCL -> A5","Voltage divider output -> A0"],
 working:"Voltage divider च्या मदतीने कमी DC voltage मोजून LCD वर दाखवता येते. A0 वर 5V पेक्षा जास्त देऊ नका.",
 code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
float factor=2.0;
void setup(){lcd.init();lcd.backlight();}
void loop(){
 int raw=analogRead(A0);
 float v=raw*(5.0/1023.0)*factor;
 lcd.setCursor(0,0);
 lcd.print("Voltage:       ");
 lcd.setCursor(0,1);
 lcd.print(v,2);lcd.print(" V       ");
 delay(500);
}`
},

{
 id:34, name:"LCD Hello World", category:"Electronics", level:"Beginner",
 components:["Arduino UNO","16x2 LCD I2C module"],
 wiring:["LCD VCC -> 5V","LCD GND -> GND","LCD SDA -> A4","LCD SCL -> A5"],
 working:"LCD वर Hello World संदेश दाखवतो. LiquidCrystal_I2C library लागते.",
 code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
void setup(){
 lcd.init();lcd.backlight();
 lcd.setCursor(0,0);lcd.print("Hello World!");
 lcd.setCursor(0,1);lcd.print("ROBO WORLD");
}
void loop(){}`
},

{
 id:35, name:"Digital Thermometer LCD", category:"Sensors", level:"Intermediate",
 components:["Arduino UNO","LM35","16x2 LCD I2C module"],
 wiring:["LM35 left pin -> 5V","LM35 middle pin -> A0","LM35 right pin -> GND","LCD VCC -> 5V","LCD GND -> GND","LCD SDA -> A4","LCD SCL -> A5"],
 working:"LM35 तापमान मोजतो आणि LCD वर Celsius मध्ये दाखवतो.",
 code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
void setup(){lcd.init();lcd.backlight();}
void loop(){
 float v=analogRead(A0)*5.0/1023.0;
 float c=v*100.0;
 lcd.setCursor(0,0);lcd.print("Temperature:");
 lcd.setCursor(0,1);lcd.print(c,1);lcd.print(" C      ");
 delay(1000);
}`
},

{
 id:36, name:"Digital Dice", category:"Basic Arduino", level:"Beginner",
 components:["Arduino UNO","Push button","6 LEDs","6 x 220 ohm resistors"],
 wiring:["Button one side -> D2","Button other side -> GND","LED anodes through resistors -> D3,D4,D5,D6,D7,D8","LED cathodes -> GND"],
 working:"बटण दाबल्यावर Arduino 1 ते 6 मधील random number निवडतो आणि तेवढे LEDs दाखवतो.",
 code:`int button=2;
int leds[]={3,4,5,6,7,8};
void setup(){
 pinMode(button,INPUT_PULLUP);
 for(int i=0;i<6;i++)pinMode(leds[i],OUTPUT);
 randomSeed(analogRead(A0));
}
void loop(){
 if(digitalRead(button)==LOW){
  int n=random(1,7);
  for(int i=0;i<6;i++)digitalWrite(leds[i],i<n);
  delay(300);
  while(digitalRead(button)==LOW){}
 }
}`
},

{
 id:37, name:"Reaction Time Game", category:"Basic Arduino", level:"Intermediate",
 components:["Arduino UNO","LED","220 ohm resistor","Push button"],
 wiring:["LED anode -> resistor -> D8","LED cathode -> GND","Button one side -> D2","Button other side -> GND"],
 working:"LED चालू झाल्यावर शक्य तितक्या लवकर बटण दाबा. लागलेला वेळ Serial Monitor वर दिसतो.",
 code:`int led=8,button=2;
void setup(){
 pinMode(led,OUTPUT);
 pinMode(button,INPUT_PULLUP);
 Serial.begin(9600);
 randomSeed(analogRead(A0));
}
void loop(){
 digitalWrite(led,LOW);
 delay(random(2000,5000));
 digitalWrite(led,HIGH);
 unsigned long start=millis();
 while(digitalRead(button)==HIGH){}
 unsigned long result=millis()-start;
 digitalWrite(led,LOW);
 Serial.print("Reaction time: ");
 Serial.print(result);
 Serial.println(" ms");
 delay(2000);
}`
},

{
 id:38, name:"Automatic Fan Controller", category:"Automation", level:"Intermediate",
 components:["Arduino UNO","LM35","NPN transistor or suitable motor driver","DC fan","Flyback diode"],
 wiring:["LM35 left pin -> 5V","LM35 middle pin -> A0","LM35 right pin -> GND","Driver control input -> D9","Fan -> suitable driver output and external supply","Supply GND -> Arduino GND"],
 working:"तापमान वाढल्यावर Arduino fan चालू करतो. Fan थेट Arduino pin ला जोडू नका.",
 code:`int sensor=A0,fan=9;
void setup(){pinMode(fan,OUTPUT);}
void loop(){
 float temp=analogRead(sensor)*5.0/1023.0*100.0;
 if(temp>30)digitalWrite(fan,HIGH);
 else digitalWrite(fan,LOW);
 delay(500);
}`
},

{
 id:39, name:"Automatic Plant Watering Monitor", category:"Automation", level:"Intermediate",
 components:["Arduino UNO","Soil moisture sensor","LED","220 ohm resistor"],
 wiring:["Sensor VCC -> 5V","Sensor GND -> GND","Sensor AO -> A0","LED anode -> resistor -> D8","LED cathode -> GND"],
 working:"माती कोरडी असल्यास LED सूचना देते. हा monitor आहे; pump जोडलेला नाही.",
 code:`int soil=A0,led=8;
void setup(){
 pinMode(led,OUTPUT);
 Serial.begin(9600);
}
void loop(){
 int v=analogRead(soil);
 Serial.println(v);
 digitalWrite(led,v>600 ? HIGH:LOW);
 delay(1000);
}`
},

{
 id:40, name:"IR Remote LED Control", category:"Electronics", level:"Intermediate",
 components:["Arduino UNO","IR receiver module","IR remote","LED","220 ohm resistor","IRremote library"],
 wiring:["IR receiver OUT -> D2","VCC -> 5V","GND -> GND","LED anode -> resistor -> D8","LED cathode -> GND"],
 working:"IR remote मधून आलेला signal वाचून LED चालू किंवा बंद करतो. IRremote library च्या version नुसार code API बदलू शकते.",
 code:`#include <IRremote.hpp>
int led=8;
void setup(){
 pinMode(led,OUTPUT);
 IrReceiver.begin(2,ENABLE_LED_FEEDBACK);
}
void loop(){
 if(IrReceiver.decode()){
  uint32_t key=IrReceiver.decodedIRData.command;
  if(key==0x45)digitalWrite(led,HIGH);
  if(key==0x46)digitalWrite(led,LOW);
  IrReceiver.resume();
 }
}`
},

{
 id:41, name:"Bluetooth LED Control", category:"Robotics", level:"Intermediate",
 components:["Arduino UNO","HC-05 Bluetooth module","LED","220 ohm resistor"],
 wiring:["HC-05 VCC -> 5V breakout board input","HC-05 GND -> GND","HC-05 TXD -> Arduino D10","Arduino D11 -> voltage divider -> HC-05 RXD","LED anode -> resistor -> D8","LED cathode -> GND"],
 working:"Bluetooth terminal मधून 1 पाठवल्यावर LED चालू आणि 0 पाठवल्यावर बंद होतो. HC-05 RX साठी योग्य logic-level voltage divider वापरा.",
 code:`#include <SoftwareSerial.h>
SoftwareSerial bt(10,11);
int led=8;
void setup(){
 pinMode(led,OUTPUT);
 bt.begin(9600);
}
void loop(){
 if(bt.available()){
  char c=bt.read();
  if(c=='1')digitalWrite(led,HIGH);
  if(c=='0')digitalWrite(led,LOW);
 }
}`
},

{
 id:42, name:"Serial Monitor LED Control", category:"Basic Arduino", level:"Beginner",
 components:["Arduino UNO","LED","220 ohm resistor","USB cable"],
 wiring:["LED anode -> resistor -> D8","LED cathode -> GND"],
 working:"Serial Monitor मध्ये 1 किंवा 0 टाइप करून LED नियंत्रित करता येतो.",
 code:`int led=8;
void setup(){
 pinMode(led,OUTPUT);
 Serial.begin(9600);
 Serial.println("Send 1 or 0");
}
void loop(){
 if(Serial.available()){
  char c=Serial.read();
  if(c=='1')digitalWrite(led,HIGH);
  if(c=='0')digitalWrite(led,LOW);
 }
}`
},

{
 id:43, name:"Light Intensity Monitor", category:"Sensors", level:"Beginner",
 components:["Arduino UNO","LDR","10K resistor"],
 wiring:["LDR one leg -> 5V","LDR other leg -> A0","10K resistor -> A0 to GND"],
 working:"LDR च्या analog reading वरून प्रकाशाची तीव्रता Serial Monitor वर दाखवली जाते.",
 code:`int ldr=A0;
void setup(){Serial.begin(9600);}
void loop(){
 int light=analogRead(ldr);
 Serial.print("Light value: ");
 Serial.println(light);
 delay(500);
}`
},

{
 id:44, name:"Magnetic Door Sensor", category:"Sensors", level:"Beginner",
 components:["Arduino UNO","Reed switch magnetic sensor","Buzzer"],
 wiring:["Reed switch one wire -> D2","Reed switch second wire -> GND","Buzzer + -> D8","Buzzer - -> GND"],
 working:"चुंबक जवळ किंवा दूर गेल्याने reed switch ची स्थिती बदलते आणि buzzer सूचना देतो.",
 code:`int reed=2,buzzer=8;
void setup(){
 pinMode(reed,INPUT_PULLUP);
 pinMode(buzzer,OUTPUT);
}
void loop(){
 digitalWrite(buzzer,digitalRead(reed)==HIGH ? HIGH:LOW);
}`
},

{
 id:45, name:"Rotary Encoder Counter", category:"Electronics", level:"Intermediate",
 components:["Arduino UNO","Rotary encoder module"],
 wiring:["Encoder + -> 5V","Encoder GND -> GND","CLK -> D2","DT -> D3"],
 working:"Rotary encoder फिरवल्यावर counter वाढतो किंवा कमी होतो.",
 code:`int clk=2,dt=3;
int lastCLK;
long count=0;
void setup(){
 pinMode(clk,INPUT_PULLUP);
 pinMode(dt,INPUT_PULLUP);
 Serial.begin(9600);
 lastCLK=digitalRead(clk);
}
void loop(){
 int now=digitalRead(clk);
 if(now!=lastCLK && now==LOW){
  if(digitalRead(dt)!=now)count++;
  else count--;
  Serial.println(count);
 }
 lastCLK=now;
}`
},

{
 id:46, name:"Stepper Motor Basic Test", category:"Motors", level:"Intermediate",
 components:["Arduino UNO","28BYJ-48 stepper motor","ULN2003 driver board"],
 wiring:["ULN2003 IN1 -> D8","IN2 -> D9","IN3 -> D10","IN4 -> D11","Driver VCC -> suitable motor supply","Driver GND -> GND","Motor connector -> ULN2003 socket"],
 working:"ULN2003 driver च्या मदतीने stepper motor ठराविक क्रमाने फिरतो. Stepper motor Arduino ला थेट जोडू नका.",
 code:`#include <Stepper.h>
const int steps=2048;
Stepper motor(steps,8,10,9,11);
void setup(){motor.setSpeed(10);}
void loop(){
 motor.step(steps);
 delay(500);
 motor.step(-steps);
 delay(500);
}`
},

{
 id:47, name:"Ultrasonic Servo Scanner", category:"Robotics", level:"Intermediate",
 components:["Arduino UNO","HC-SR04","SG90 servo"],
 wiring:["HC-SR04 VCC -> 5V","GND -> GND","TRIG -> D10","ECHO -> D11","Servo signal -> D9","Servo power -> suitable 5V","Common GND"],
 working:"Servo sensorला वेगवेगळ्या दिशांना फिरवतो आणि प्रत्येक दिशेतील अंतर Serial Monitor वर दाखवतो.",
 code:`#include <Servo.h>
Servo scan;
int trig=10,echo=11;
void setup(){
 scan.attach(9);
 pinMode(trig,OUTPUT);pinMode(echo,INPUT);
 Serial.begin(9600);
}
long distanceCM(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);
 digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 return t==0 ? -1 : t*0.0343/2;
}
void loop(){
 for(int a=0;a<=180;a+=15){
  scan.write(a);delay(300);
  Serial.print(a);Serial.print(" deg: ");
  Serial.println(distanceCM());
 }
 for(int a=180;a>=0;a-=15){
  scan.write(a);delay(300);
  Serial.print(a);Serial.print(" deg: ");
  Serial.println(distanceCM());
 }
}`
},

{
 id:48, name:"Two Sensor Line Detection Demo", category:"Robotics", level:"Intermediate",
 components:["Arduino UNO","2 IR line sensor modules","2 LEDs","2 x 220 ohm resistors"],
 wiring:["Left sensor OUT -> D2","Right sensor OUT -> D3","Both sensors VCC -> 5V","Both sensors GND -> GND","Left LED -> resistor -> D8","Right LED -> resistor -> D9","LED cathodes -> GND"],
 working:"दोन्ही IR sensors जमिनीवरील काळी किंवा पांढरी पृष्ठभाग स्थिती ओळखतात. LEDs sensor output दाखवतात. Sensor module ची polarity तपासा.",
 code:`int leftSensor=2,rightSensor=3;
int leftLED=8,rightLED=9;
void setup(){
 pinMode(leftSensor,INPUT);
 pinMode(rightSensor,INPUT);
 pinMode(leftLED,OUTPUT);
 pinMode(rightLED,OUTPUT);
}
void loop(){
 digitalWrite(leftLED,digitalRead(leftSensor)==LOW);
 digitalWrite(rightLED,digitalRead(rightSensor)==LOW);
}`
},

{
 id:49, name:"Electronic Dice with 7 Segment Display", category:"Electronics", level:"Intermediate",
 components:["Arduino UNO","Common cathode 7-segment display","7 x 220 ohm resistors","Push button"],
 wiring:["Segments a,b,c,d,e,f,g -> D3,D4,D5,D6,D7,D8,D9 through resistors","Common cathode pins -> GND","Button one side -> D2","Button other side -> GND"],
 working:"बटण दाबल्यावर 1 ते 6 random number 7-segment display वर दाखवतो. Display pin layout तपासून जोडा.",
 code:`int seg[]={3,4,5,6,7,8,9};
byte digits[7][7]={
 {0,0,0,0,0,0,0},
 {0,1,1,0,0,0,0},
 {1,1,0,1,1,0,1},
 {1,1,1,1,0,0,1},
 {0,1,1,0,0,1,1},
 {1,0,1,1,0,1,1},
 {1,0,1,1,1,1,1}
};
int button=2;
void setup(){
 for(int i=0;i<7;i++)pinMode(seg[i],OUTPUT);
 pinMode(button,INPUT_PULLUP);
 randomSeed(analogRead(A0));
}
void showDigit(int n){
 for(int i=0;i<7;i++)digitalWrite(seg[i],digits[n][i]);
}
void loop(){
 if(digitalRead(button)==LOW){
  int n=random(1,7);
  showDigit(n);
  delay(300);
  while(digitalRead(button)==LOW){}
 }
}`
},

{
 id:50, name:"Arduino Stopwatch", category:"Basic Arduino", level:"Beginner",
 components:["Arduino UNO","Push button","16x2 LCD I2C module"],
 wiring:["Button one side -> D2","Button other side -> GND","LCD VCC -> 5V","LCD GND -> GND","LCD SDA -> A4","LCD SCL -> A5"],
 working:"बटण दाबल्यावर stopwatch सुरू होतो. पुन्हा दाबल्यावर थांबतो. LCD वर वेळ दिसतो.",
 code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
int button=2;
bool running=false;
bool last=HIGH;
unsigned long startTime=0;
unsigned long elapsed=0;
void setup(){
 pinMode(button,INPUT_PULLUP);
 lcd.init();lcd.backlight();
}
void loop(){
 bool now=digitalRead(button);
 if(last==HIGH && now==LOW){
  if(!running){
   startTime=millis()-elapsed;
   running=true;
  }else{
   elapsed=millis()-startTime;
   running=false;
  }
  delay(40);
 }
 last=now;
 unsigned long ms=running ? millis()-startTime : elapsed;
 unsigned long seconds=ms/1000;
 lcd.setCursor(0,0);lcd.print("STOPWATCH       ");
 lcd.setCursor(0,1);
 if(seconds/60<10)lcd.print("0");
 lcd.print(seconds/60);
 lcd.print(":");
 if(seconds%60<10)lcd.print("0");
 lcd.print(seconds%60);
 lcd.print("          ");
 delay(100);
}`
}

);

// Re-render project list after adding new projects.
if (document.readyState === "loading") {
 document.addEventListener("DOMContentLoaded", () => renderProjects());
} else {
 renderProjects();
}

projects.push(
{
id:51,name:"Arduino Line Following Robot",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","IR sensor module x2","L298N","2 DC motors","Robot chassis","Battery pack"],
wiring:["Left IR OUT → D2","Right IR OUT → D3","L298N ENA → D5","IN1 → D7","IN2 → D8","ENB → D6","IN3 → D9","IN4 → D10","Motors → L298N outputs","Arduino GND → L298N GND"],
working:"IR sensors line detect kartat. Arduino sensor readings nusar motors control karto. हा demo सुरक्षित, सपाट test track वर वापर.",
code:`const int L=2,R=3;
const int ENA=5,IN1=7,IN2=8,ENB=6,IN3=9,IN4=10;
void setup(){
 pinMode(L,INPUT); pinMode(R,INPUT);
 pinMode(ENA,OUTPUT); pinMode(ENB,OUTPUT);
 pinMode(IN1,OUTPUT); pinMode(IN2,OUTPUT);
 pinMode(IN3,OUTPUT); pinMode(IN4,OUTPUT);
}
void forward(){
 digitalWrite(IN1,HIGH); digitalWrite(IN2,LOW);
 digitalWrite(IN3,HIGH); digitalWrite(IN4,LOW);
 analogWrite(ENA,130); analogWrite(ENB,130);
}
void left(){
 digitalWrite(IN1,LOW); digitalWrite(IN2,LOW);
 digitalWrite(IN3,HIGH); digitalWrite(IN4,LOW);
}
void right(){
 digitalWrite(IN1,HIGH); digitalWrite(IN2,LOW);
 digitalWrite(IN3,LOW); digitalWrite(IN4,LOW);
}
void stopMotor(){
 analogWrite(ENA,0); analogWrite(ENB,0);
}
void loop(){
 int l=digitalRead(L),r=digitalRead(R);
 if(l==LOW && r==LOW) forward();
 else if(l==LOW && r==HIGH) left();
 else if(l==HIGH && r==LOW) right();
 else stopMotor();
}`
},
{
id:52,name:"Automatic Water Tank Monitor",category:"Sensors",level:"Beginner",
components:["Arduino UNO","HC-SR04 ultrasonic sensor","LED","220 ohm resistor"],
wiring:["TRIG → D9","ECHO → D10","LED anode → D6 through resistor","LED cathode → GND","VCC → 5V","GND → GND"],
working:"Ultrasonic sensor tank madhil distance mapto. Distance kami asel tar LED tank bharat aslyacha indication dete.",
code:`const int trig=9,echo=10,led=6;
void setup(){
 pinMode(trig,OUTPUT); pinMode(echo,INPUT);
 pinMode(led,OUTPUT); Serial.begin(9600);
}
void loop(){
 digitalWrite(trig,LOW); delayMicroseconds(2);
 digitalWrite(trig,HIGH); delayMicroseconds(10);
 digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 float d=t*0.0343/2;
 Serial.println(d);
 digitalWrite(led,(t>0 && d<10)?HIGH:LOW);
 delay(300);
}`
},
{
id:53,name:"Automatic Garden Light",category:"Automation",level:"Beginner",
components:["Arduino UNO","LDR","10k resistor","LED","220 ohm resistor"],
wiring:["LDR one side → 5V","LDR other side → A0","10k resistor A0 → GND","LED anode → D6 through 220 ohm","LED cathode → GND"],
working:"LDR surrounding light measure karto. Andhar zala ki LED on hoto.",
code:`const int ldr=A0,led=6;
void setup(){pinMode(led,OUTPUT);Serial.begin(9600);}
void loop(){
 int v=analogRead(ldr);
 Serial.println(v);
 digitalWrite(led,v<400?HIGH:LOW);
 delay(200);
}`
},
{
id:54,name:"Two Button Motor Direction Demo",category:"Motors",level:"Beginner",
components:["Arduino UNO","L298N","DC motor","2 push buttons"],
wiring:["Button 1 → D2 and GND","Button 2 → D3 and GND","L298N IN1 → D7","IN2 → D8","ENA → D5","Motor → OUT1/OUT2","Common GND"],
working:"Button 1 motor forward ani button 2 reverse command deto. Donhi buttons ekatra dabale tar motor stop hoto.",
code:`const int b1=2,b2=3,en=5,a=7,b=8;
void setup(){
 pinMode(b1,INPUT_PULLUP); pinMode(b2,INPUT_PULLUP);
 pinMode(en,OUTPUT); pinMode(a,OUTPUT); pinMode(b,OUTPUT);
}
void loop(){
 if(digitalRead(b1)==LOW && digitalRead(b2)==HIGH){
  digitalWrite(a,HIGH); digitalWrite(b,LOW); analogWrite(en,130);
 }else if(digitalRead(b2)==LOW && digitalRead(b1)==HIGH){
  digitalWrite(a,LOW); digitalWrite(b,HIGH); analogWrite(en,130);
 }else{
  analogWrite(en,0);
 }
}`
},
{
id:55,name:"Arduino RGB Mood Lamp",category:"LED",level:"Beginner",
components:["Arduino UNO","RGB LED","3 x 220 ohm resistors"],
wiring:["Red → D9 through resistor","Green → D10 through resistor","Blue → D11 through resistor","Common cathode → GND"],
working:"Arduino RGB LED madhil red, green ani blue channels fade karun colours tayar karto.",
code:`const int r=9,g=10,b=11;
void setup(){pinMode(r,OUTPUT);pinMode(g,OUTPUT);pinMode(b,OUTPUT);}
void loop(){
 analogWrite(r,255);analogWrite(g,0);analogWrite(b,0);delay(700);
 analogWrite(r,0);analogWrite(g,255);analogWrite(b,0);delay(700);
 analogWrite(r,0);analogWrite(g,0);analogWrite(b,255);delay(700);
 analogWrite(r,255);analogWrite(g,100);analogWrite(b,0);delay(700);
}`
},
{
id:56,name:"PIR Automatic Room Light",category:"Sensors",level:"Beginner",
components:["Arduino UNO","PIR sensor","LED","220 ohm resistor"],
wiring:["PIR OUT → D2","PIR VCC → 5V","PIR GND → GND","LED anode → D6 through resistor","LED cathode → GND"],
working:"PIR movement detect kelyavar LED kahi vel on karto.",
code:`const int pir=2,led=6;
void setup(){pinMode(pir,INPUT);pinMode(led,OUTPUT);}
void loop(){
 if(digitalRead(pir)==HIGH){
  digitalWrite(led,HIGH);delay(3000);
 }else digitalWrite(led,LOW);
}`
},
{
id:57,name:"Digital Thermometer Serial",category:"Sensors",level:"Beginner",
components:["Arduino UNO","LM35 temperature sensor"],
wiring:["LM35 VCC → 5V","LM35 OUT → A0","LM35 GND → GND"],
working:"LM35 temperature nusar analog voltage deto. Arduino tyache Celsius madhe conversion karto.",
code:`void setup(){Serial.begin(9600);}
void loop(){
 int raw=analogRead(A0);
 float voltage=raw*(5.0/1023.0);
 float temp=voltage*100.0;
 Serial.print("Temperature: ");
 Serial.print(temp);
 Serial.println(" C");
 delay(1000);
}`
},
{
id:58,name:"Arduino Morse Code LED",category:"LED",level:"Beginner",
components:["Arduino UNO","LED","220 ohm resistor"],
wiring:["LED anode → D13 through resistor","LED cathode → GND"],
working:"LED short ani long flashes vaprun SOS Morse pattern dakhavto.",
code:`const int led=13;
void setup(){pinMode(led,OUTPUT);}
void dot(){digitalWrite(led,HIGH);delay(200);digitalWrite(led,LOW);delay(200);}
void dash(){digitalWrite(led,HIGH);delay(600);digitalWrite(led,LOW);delay(200);}
void loop(){
 dot();dot();dot();
 dash();dash();dash();
 dot();dot();dot();
 delay(1500);
}`
},
{
id:59,name:"Water Leak Alert",category:"Sensors",level:"Beginner",
components:["Arduino UNO","Water sensor module","Buzzer"],
wiring:["Sensor signal → A0","Sensor VCC → 5V","Sensor GND → GND","Buzzer + → D8","Buzzer - → GND"],
working:"Water sensor var pani aalyas analog value vadhte ani buzzer alert deto.",
code:`const int sensor=A0,buzzer=8;
void setup(){pinMode(buzzer,OUTPUT);Serial.begin(9600);}
void loop(){
 int v=analogRead(sensor);
 Serial.println(v);
 digitalWrite(buzzer,v>350?HIGH:LOW);
 delay(200);
}`
},
{
id:60,name:"Automatic Fan Temperature Monitor",category:"Automation",level:"Intermediate",
components:["Arduino UNO","LM35","NPN transistor driver","DC fan","Flyback diode"],
wiring:["LM35 OUT → A0","LM35 VCC → 5V","LM35 GND → GND","Fan driver control → D5","Fan supply → suitable external supply","Common GND"],
working:"Temperature threshold peksha jast zalyas driver fan chalu karto. Fan Arduino pin la direct connect karu naye.",
code:`const int sensor=A0,fan=5;
void setup(){pinMode(fan,OUTPUT);Serial.begin(9600);}
void loop(){
 float temp=analogRead(sensor)*(5.0/1023.0)*100.0;
 Serial.println(temp);
 analogWrite(fan,temp>30?180:0);
 delay(1000);
}`
},
{
id:61,name:"Ultrasonic Distance Warning",category:"Sensors",level:"Beginner",
components:["Arduino UNO","HC-SR04","Buzzer"],
wiring:["TRIG → D9","ECHO → D10","Buzzer + → D6","Buzzer - → GND","Sensor VCC → 5V","GND → GND"],
working:"Object javal aala ki buzzer beep karto. Object jitka javal titke beep interval kami.",
code:`const int trig=9,echo=10,buzzer=6;
void setup(){pinMode(trig,OUTPUT);pinMode(echo,INPUT);pinMode(buzzer,OUTPUT);}
void loop(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 float d=t*0.0343/2;
 if(t>0 && d<50){
  digitalWrite(buzzer,HIGH);delay(70);
  digitalWrite(buzzer,LOW);delay(d<15?70:400);
 }else{digitalWrite(buzzer,LOW);delay(100);}
}`
},
{
id:62,name:"Button Controlled RGB LED",category:"LED",level:"Beginner",
components:["Arduino UNO","RGB LED","3 resistors","3 push buttons"],
wiring:["Buttons → D2,D3,D4 and GND","RGB R → D9 through resistor","G → D10 through resistor","B → D11 through resistor","Common cathode → GND"],
working:"Pratyek button ek RGB colour channel control karto.",
code:`const int br=2,bg=3,bb=4,r=9,g=10,b=11;
void setup(){
 pinMode(br,INPUT_PULLUP);pinMode(bg,INPUT_PULLUP);pinMode(bb,INPUT_PULLUP);
 pinMode(r,OUTPUT);pinMode(g,OUTPUT);pinMode(b,OUTPUT);
}
void loop(){
 analogWrite(r,digitalRead(br)==LOW?255:0);
 analogWrite(g,digitalRead(bg)==LOW?255:0);
 analogWrite(b,digitalRead(bb)==LOW?255:0);
}`
},
{
id:63,name:"Arduino Light Meter",category:"Sensors",level:"Beginner",
components:["Arduino UNO","LDR","10k resistor"],
wiring:["LDR one side → 5V","LDR other side → A0","10k resistor A0 → GND"],
working:"LDR reading serial monitor var dakhavto. Reading environment light nusar badalte.",
code:`void setup(){Serial.begin(9600);}
void loop(){
 int light=analogRead(A0);
 Serial.print("Light level: ");
 Serial.println(light);
 delay(500);
}`
},
{
id:64,name:"Servo Knob Controller",category:"Motors",level:"Beginner",
components:["Arduino UNO","SG90 servo","10k potentiometer"],
wiring:["Servo signal → D9","Servo VCC → suitable 5V","Servo GND → GND","Potentiometer middle → A0","Pot ends → 5V and GND"],
working:"Potentiometer firavlyavar servo angle 0 te 180 degree badalto.",
code:`#include <Servo.h>
Servo s;
void setup(){s.attach(9);}
void loop(){
 int v=analogRead(A0);
 int angle=map(v,0,1023,0,180);
 s.write(angle);
 delay(15);
}`
},
{
id:65,name:"Arduino Digital Counter Display",category:"Displays",level:"Intermediate",
components:["Arduino UNO","16x2 LCD I2C","Push button"],
wiring:["LCD SDA → A4","LCD SCL → A5","VCC → 5V","GND → GND","Button → D2 and GND"],
working:"Button dabalyavar counter ekane vadhato ani LCD var display hoto.",
code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
const int button=2;
int count=0,last=HIGH;
void setup(){
 pinMode(button,INPUT_PULLUP);
 lcd.init();lcd.backlight();lcd.print("Counter: 0");
}
void loop(){
 int now=digitalRead(button);
 if(last==HIGH && now==LOW){
  count++;lcd.clear();lcd.print("Counter: ");lcd.print(count);delay(200);
 }
 last=now;
}`
},
{
id:66,name:"Arduino Sound Level Indicator",category:"Sensors",level:"Beginner",
components:["Arduino UNO","Sound sensor module","3 LEDs","3 resistors"],
wiring:["Sound OUT → A0","LEDs → D5,D6,D7 through resistors","Sensor VCC → 5V","GND → GND"],
working:"Sound sensor reading nusar 1, 2 kiwa 3 LEDs light hotat.",
code:`const int s=A0;
const int leds[]={5,6,7};
void setup(){
 for(int i=0;i<3;i++)pinMode(leds[i],OUTPUT);
 Serial.begin(9600);
}
void loop(){
 int v=analogRead(s);Serial.println(v);
 for(int i=0;i<3;i++)digitalWrite(leds[i],v>(300+i*150)?HIGH:LOW);
 delay(100);
}`
},
{
id:67,name:"Tilt Based LED",category:"Sensors",level:"Beginner",
components:["Arduino UNO","Tilt switch","LED","220 ohm resistor"],
wiring:["Tilt switch one side → D2","Other side → GND","LED anode → D6 through resistor","LED cathode → GND"],
working:"Tilt switch position badalli ki LED state badalte.",
code:`const int tilt=2,led=6;
void setup(){pinMode(tilt,INPUT_PULLUP);pinMode(led,OUTPUT);}
void loop(){digitalWrite(led,digitalRead(tilt)==LOW?HIGH:LOW);}`
},
{
id:68,name:"Arduino Relay Status Demo",category:"Automation",level:"Intermediate",
components:["Arduino UNO","5V relay module","Push button","LED"],
wiring:["Button → D2 and GND","Relay IN → D8","Relay VCC → 5V","Relay GND → GND","LED → D6 through resistor"],
working:"Button dabalyavar relay module toggle hoto. Low-voltage LED demo sathi vapra; mains wiring karu naye.",
code:`const int button=2,relay=8,led=6;
bool state=false;
int last=HIGH;
void setup(){
 pinMode(button,INPUT_PULLUP);pinMode(relay,OUTPUT);pinMode(led,OUTPUT);
 digitalWrite(relay,LOW);
}
void loop(){
 int now=digitalRead(button);
 if(last==HIGH && now==LOW){
  state=!state;
  digitalWrite(relay,state?HIGH:LOW);
  digitalWrite(led,state?HIGH:LOW);
  delay(200);
 }
 last=now;
}`
},
{
id:69,name:"Arduino Parking Distance Display",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","HC-SR04","16x2 LCD I2C"],
wiring:["TRIG → D9","ECHO → D10","LCD SDA → A4","LCD SCL → A5","VCC → 5V","GND → GND"],
working:"Car model samoril object distance LCD var centimeter madhe dakhavto.",
code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
const int trig=9,echo=10;
void setup(){
 pinMode(trig,OUTPUT);pinMode(echo,INPUT);
 lcd.init();lcd.backlight();
}
void loop(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 float d=t*0.0343/2;
 lcd.clear();lcd.print("Distance:");
 lcd.setCursor(0,1);
 if(t==0)lcd.print("No reading");
 else{lcd.print(d);lcd.print(" cm");}
 delay(300);
}`
},
{
id:70,name:"Arduino Rain Level Display",category:"Sensors",level:"Beginner",
components:["Arduino UNO","Rain sensor module","LED"],
wiring:["Rain sensor AO → A0","VCC → 5V","GND → GND","LED → D6 through resistor"],
working:"Rain sensor plate var pani padlyas analog reading badalte ani LED on hoto.",
code:`const int rain=A0,led=6;
void setup(){pinMode(led,OUTPUT);Serial.begin(9600);}
void loop(){
 int v=analogRead(rain);Serial.println(v);
 digitalWrite(led,v<500?HIGH:LOW);
 delay(300);
}`
},
{
id:71,name:"Arduino IR Remote Fan Demo",category:"Automation",level:"Intermediate",
components:["Arduino UNO","IR receiver","IR remote","LED"],
wiring:["IR OUT → D2","VCC → 5V","GND → GND","LED → D6 through resistor"],
working:"Remote button cha IR code vachun LED on/off hoto. Remote codes pratyek remote nusar vegle astat.",
code:`#include <IRremote.hpp>
const int IR_PIN=2,led=6;
void setup(){
 pinMode(led,OUTPUT);
 IrReceiver.begin(IR_PIN,ENABLE_LED_FEEDBACK);
 Serial.begin(9600);
}
void loop(){
 if(IrReceiver.decode()){
  unsigned long code=IrReceiver.decodedIRData.decodedRawData;
  Serial.println(code,HEX);
  if(code!=0)digitalWrite(led,!digitalRead(led));
  IrReceiver.resume();
 }
}`
},
{
id:72,name:"Arduino Step Counter Demo",category:"Sensors",level:"Beginner",
components:["Arduino UNO","PIR sensor","LCD I2C"],
wiring:["PIR OUT → D2","PIR VCC → 5V","PIR GND → GND","LCD SDA → A4","LCD SCL → A5","LCD VCC → 5V","LCD GND → GND"],
working:"PIR movement events count karun LCD var display karto. Ha actual fitness step counter nahi.",
code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
const int pir=2;
int count=0,last=LOW;
void setup(){
 pinMode(pir,INPUT);lcd.init();lcd.backlight();
}
void loop(){
 int now=digitalRead(pir);
 if(now==HIGH && last==LOW){
  count++;lcd.clear();lcd.print("Events: ");lcd.print(count);
 }
 last=now;delay(100);
}`
},
{
id:73,name:"Arduino RGB Breathing Light",category:"LED",level:"Beginner",
components:["Arduino UNO","RGB LED","3 resistors"],
wiring:["R → D9 through resistor","G → D10 through resistor","B → D11 through resistor","Common cathode → GND"],
working:"RGB LED halu-halu bright ani dim hoto.",
code:`void setup(){pinMode(9,OUTPUT);pinMode(10,OUTPUT);pinMode(11,OUTPUT);}
void loop(){
 for(int i=0;i<=255;i++){analogWrite(9,i);analogWrite(10,i/3);analogWrite(11,255-i);delay(8);}
 for(int i=255;i>=0;i--){analogWrite(9,i);analogWrite(10,i/3);analogWrite(11,255-i);delay(8);}
}`
},
{
id:74,name:"Arduino Button Buzzer Melody",category:"Sound",level:"Beginner",
components:["Arduino UNO","Passive buzzer","Push button"],
wiring:["Button → D2 and GND","Buzzer + → D8","Buzzer - → GND"],
working:"Button press kelyavar buzzer var original simple notes play hotat.",
code:`const int btn=2,bz=8;
void setup(){pinMode(btn,INPUT_PULLUP);}
void loop(){
 if(digitalRead(btn)==LOW){
  tone(bz,523,200);delay(250);
  tone(bz,659,200);delay(250);
  tone(bz,784,300);delay(350);
  noTone(bz);
 }
}`
},
{
id:75,name:"Arduino Soil Moisture Bar LEDs",category:"Sensors",level:"Beginner",
components:["Arduino UNO","Soil moisture sensor","3 LEDs","3 resistors"],
wiring:["Sensor AO → A0","Sensor VCC → 5V","Sensor GND → GND","LEDs → D5,D6,D7 through resistors"],
working:"Soil moisture reading nusar 1 te 3 LEDs light hotat. Sensor calibration garjechi aahe.",
code:`const int sensor=A0,leds[]={5,6,7};
void setup(){
 for(int i=0;i<3;i++)pinMode(leds[i],OUTPUT);
 Serial.begin(9600);
}
void loop(){
 int v=analogRead(sensor);Serial.println(v);
 digitalWrite(leds[0],v<800);
 digitalWrite(leds[1],v<600);
 digitalWrite(leds[2],v<400);
 delay(500);
}`
},
{
id:76,name:"Arduino Ultrasonic Servo Radar",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","HC-SR04","SG90 servo"],
wiring:["Servo signal → D3","Servo VCC → suitable 5V","Servo GND → GND","TRIG → D11","ECHO → D12","Sensor VCC → 5V","Sensor GND → GND"],
working:"Servo sensor la vegveglya angles la firavto ani distance serial monitor var dakhavto.",
code:`#include <Servo.h>
Servo scan;
const int trig=11,echo=12;
long distanceCM(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 return t==0?-1:t*0.0343/2;
}
void setup(){
 scan.attach(3);pinMode(trig,OUTPUT);pinMode(echo,INPUT);Serial.begin(9600);
}
void loop(){
 for(int a=20;a<=160;a+=10){
  scan.write(a);delay(250);
  Serial.print(a);Serial.print(",");Serial.println(distanceCM());
 }
 for(int a=160;a>=20;a-=10){
  scan.write(a);delay(250);
  Serial.print(a);Serial.print(",");Serial.println(distanceCM());
 }
}`
},
{
id:77,name:"Arduino Digital Thermostat Demo",category:"Automation",level:"Intermediate",
components:["Arduino UNO","LM35","LED","220 ohm resistor"],
wiring:["LM35 OUT → A0","VCC → 5V","GND → GND","LED → D6 through resistor"],
working:"Temperature set point peksha jast asel tar indicator LED on hoto.",
code:`const int sensor=A0,led=6;
void setup(){pinMode(led,OUTPUT);Serial.begin(9600);}
void loop(){
 float t=analogRead(sensor)*(5.0/1023.0)*100;
 Serial.println(t);
 digitalWrite(led,t>28?HIGH:LOW);
 delay(1000);
}`
},
{
id:78,name:"Arduino Magnetic Door Alert",category:"Security Demo",level:"Beginner",
components:["Arduino UNO","Reed switch","Buzzer"],
wiring:["Reed switch one side → D2","Other side → GND","Buzzer + → D8","Buzzer - → GND"],
working:"Door model open zalyavar reed switch state badalto ani buzzer alert deto.",
code:`const int door=2,bz=8;
void setup(){pinMode(door,INPUT_PULLUP);pinMode(bz,OUTPUT);}
void loop(){
 if(digitalRead(door)==HIGH)tone(bz,1000);
 else noTone(bz);
}`
},
{
id:79,name:"Arduino Button LED Sequence",category:"LED",level:"Beginner",
components:["Arduino UNO","Push button","3 LEDs","3 resistors"],
wiring:["Button → D2 and GND","LEDs → D5,D6,D7 through resistors","LED cathodes → GND"],
working:"Pratyek button press la pudhchi LED on hote.",
code:`const int btn=2,leds[]={5,6,7};
int count=0,last=HIGH;
void setup(){
 pinMode(btn,INPUT_PULLUP);
 for(int i=0;i<3;i++)pinMode(leds[i],OUTPUT);
}
void loop(){
 int now=digitalRead(btn);
 if(last==HIGH && now==LOW){
  count=(count+1)%4;
  for(int i=0;i<3;i++)digitalWrite(leds[i],i<count?HIGH:LOW);
  delay(200);
 }
 last=now;
}`
},
{
id:80,name:"Arduino Potentiometer Servo",category:"Motors",level:"Beginner",
components:["Arduino UNO","SG90 servo","10k potentiometer"],
wiring:["Servo signal → D9","Servo VCC → suitable 5V","Servo GND → GND","Pot middle → A0","Pot ends → 5V and GND"],
working:"Potentiometer angle control karto.",
code:`#include <Servo.h>
Servo motor;
void setup(){motor.attach(9);}
void loop(){
 int value=analogRead(A0);
 motor.write(map(value,0,1023,0,180));
 delay(20);
}`
},
{
id:81,name:"Arduino Voltage Monitor",category:"Electronics",level:"Intermediate",
components:["Arduino UNO","Resistor divider","Low-voltage DC source"],
wiring:["Source positive → 30k resistor → A0","A0 → 7.5k resistor → GND","Source negative → Arduino GND"],
working:"Voltage divider mule A0 var kami voltage milte. Formula actual resistor values nusar adjust kara. A0 la 5V peksha jast deu naye.",
code:`const float R1=30000.0,R2=7500.0;
void setup(){Serial.begin(9600);}
void loop(){
 int raw=analogRead(A0);
 float v=raw*(5.0/1023.0);
 float input=v*(R1+R2)/R2;
 Serial.print("Input voltage: ");
 Serial.println(input);
 delay(1000);
}`
},
{
id:82,name:"Arduino Digital Clock Timer",category:"Displays",level:"Intermediate",
components:["Arduino UNO","16x2 LCD I2C"],
wiring:["LCD SDA → A4","LCD SCL → A5","VCC → 5V","GND → GND"],
working:"RTC module naslyamule ha elapsed timer aahe; power on zalyapasun vel mojto.",
code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
unsigned long startTime;
void setup(){lcd.init();lcd.backlight();startTime=millis();}
void loop(){
 unsigned long sec=(millis()-startTime)/1000;
 lcd.setCursor(0,0);lcd.print("Elapsed time");
 lcd.setCursor(0,1);
 if(sec/3600<10)lcd.print("0");
 lcd.print(sec/3600);lcd.print(":");
 if((sec/60)%60<10)lcd.print("0");
 lcd.print((sec/60)%60);lcd.print(":");
 if(sec%60<10)lcd.print("0");
 lcd.print(sec%60);delay(500);
}`
},
{
id:83,name:"Arduino LED Fade Controller",category:"LED",level:"Beginner",
components:["Arduino UNO","LED","220 ohm resistor","Potentiometer"],
wiring:["LED anode → D9 through resistor","LED cathode → GND","Pot middle → A0","Pot ends → 5V and GND"],
working:"Potentiometer LED brightness control karto.",
code:`void setup(){pinMode(9,OUTPUT);}
void loop(){
 int v=analogRead(A0);
 analogWrite(9,map(v,0,1023,0,255));
 delay(10);
}`
},
{
id:84,name:"Arduino IR Obstacle LED",category:"Sensors",level:"Beginner",
components:["Arduino UNO","IR obstacle sensor","LED","220 ohm resistor"],
wiring:["IR OUT → D2","VCC → 5V","GND → GND","LED → D6 through resistor"],
working:"IR sensor samoril object detect kelyavar LED on karto. Sensor module cha output logic vegla asu shakto.",
code:`const int ir=2,led=6;
void setup(){pinMode(ir,INPUT);pinMode(led,OUTPUT);}
void loop(){
 digitalWrite(led,digitalRead(ir)==LOW?HIGH:LOW);
}`
},
{
id:85,name:"Arduino Multi LED Traffic Signal",category:"Automation",level:"Beginner",
components:["Arduino UNO","Red LED","Yellow LED","Green LED","3 resistors"],
wiring:["Red → D5 through resistor","Yellow → D6 through resistor","Green → D7 through resistor","All cathodes → GND"],
working:"Traffic signal model madhe red, green ani yellow LEDs sequence madhe on hotat. Ha educational model aahe.",
code:`const int red=5,yellow=6,green=7;
void setup(){
 pinMode(red,OUTPUT);pinMode(yellow,OUTPUT);pinMode(green,OUTPUT);
}
void loop(){
 digitalWrite(red,HIGH);delay(3000);digitalWrite(red,LOW);
 digitalWrite(green,HIGH);delay(3000);digitalWrite(green,LOW);
 digitalWrite(yellow,HIGH);delay(1000);digitalWrite(yellow,LOW);
}`
},
{
id:86,name:"Arduino Random LED Game",category:"Games",level:"Beginner",
components:["Arduino UNO","3 LEDs","3 resistors","Push button"],
wiring:["LEDs → D5,D6,D7 through resistors","Button → D2 and GND"],
working:"Button press kelyavar random LED select hoto.",
code:`const int btn=2,leds[]={5,6,7};
void setup(){
 pinMode(btn,INPUT_PULLUP);
 for(int i=0;i<3;i++)pinMode(leds[i],OUTPUT);
 randomSeed(analogRead(A0));
}
void loop(){
 if(digitalRead(btn)==LOW){
  for(int i=0;i<3;i++)digitalWrite(leds[i],LOW);
  int n=random(0,3);
  digitalWrite(leds[n],HIGH);
  delay(300);
  while(digitalRead(btn)==LOW){}
 }
}`
},
{
id:87,name:"Arduino Buzzer Distance Alarm",category:"Robotics",level:"Beginner",
components:["Arduino UNO","HC-SR04","Passive buzzer"],
wiring:["TRIG → D9","ECHO → D10","Buzzer + → D6","Buzzer - → GND","Sensor VCC → 5V","GND → GND"],
working:"Distance kami zalyavar buzzer frequency vadhte.",
code:`const int trig=9,echo=10,bz=6;
void setup(){pinMode(trig,OUTPUT);pinMode(echo,INPUT);}
void loop(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 float d=t*0.0343/2;
 if(t>0 && d<60){
  int f=map((int)d,5,60,2000,400);
  tone(bz,constrain(f,400,2000),80);
 }else noTone(bz);
 delay(100);
}`
},
{
id:88,name:"Arduino Rotary Encoder LED Control",category:"Inputs",level:"Intermediate",
components:["Arduino UNO","Rotary encoder module","LED","220 ohm resistor"],
wiring:["CLK → D2","DT → D3","SW not used","VCC → 5V","GND → GND","LED → D6 through resistor"],
working:"Encoder firavlyavar LED brightness step-by-step badalte.",
code:`const int clk=2,dt=3,led=6;
int oldCLK=HIGH,brightness=100;
void setup(){
 pinMode(clk,INPUT_PULLUP);pinMode(dt,INPUT_PULLUP);pinMode(led,OUTPUT);
}
void loop(){
 int now=digitalRead(clk);
 if(oldCLK==HIGH && now==LOW){
  if(digitalRead(dt)!=now)brightness+=15;
  else brightness-=15;
  brightness=constrain(brightness,0,255);
  analogWrite(led,brightness);
 }
 oldCLK=now;
}`
},
{
id:89,name:"Arduino Servo Door Model",category:"Robotics",level:"Beginner",
components:["Arduino UNO","SG90 servo","Push button"],
wiring:["Servo signal → D9","Servo VCC → suitable 5V","Servo GND → GND","Button → D2 and GND"],
working:"Button dabalyavar servo door model open karto, sodlyavar close karto.",
code:`#include <Servo.h>
Servo door;
const int btn=2;
void setup(){door.attach(9);pinMode(btn,INPUT_PULLUP);door.write(0);}
void loop(){
 if(digitalRead(btn)==LOW)door.write(90);
 else door.write(0);
 delay(20);
}`
},
{
id:90,name:"Arduino Sensor Dashboard Serial",category:"Sensors",level:"Beginner",
components:["Arduino UNO","LDR","Potentiometer","LM35"],
wiring:["LDR divider output → A0","Potentiometer middle → A1","LM35 OUT → A2","All sensor VCC → 5V","All GND → GND"],
working:"Teen analog sensors chi values Serial Monitor var ekatra display karto.",
code:`void setup(){Serial.begin(9600);}
void loop(){
 int light=analogRead(A0);
 int knob=analogRead(A1);
 float temp=analogRead(A2)*(5.0/1023.0)*100.0;
 Serial.print("Light: ");Serial.print(light);
 Serial.print(" | Knob: ");Serial.print(knob);
 Serial.print(" | Temp C: ");Serial.println(temp);
 delay(1000);
}`
}
);

if (typeof renderProjects === "function") {
  renderProjects();
}

projects.push(
{
id:91,name:"Automatic Hand Sanitizer Dispenser Model",category:"Automation",level:"Intermediate",
components:["Arduino UNO","Ultrasonic sensor HC-SR04","Servo motor"],
wiring:["TRIG → D11","ECHO → D12","Servo signal → D3","Servo VCC → suitable 5V","All GND common"],
working:"Sensor samor haat detect karto ani servo dispenser model cha lever halavto. Ha dry model demo aahe.",
code:`#include <Servo.h>
Servo s;
const int trig=11,echo=12;
void setup(){pinMode(trig,OUTPUT);pinMode(echo,INPUT);s.attach(3);s.write(0);}
void loop(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 float d=t*0.0343/2;
 if(t>0 && d<12){s.write(90);delay(700);s.write(0);delay(1000);}
}`
},
{
id:92,name:"Automatic Pet Feeder Model",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","Servo motor","Push button"],
wiring:["Button → D2 and GND","Servo signal → D9","Servo VCC → suitable 5V","Servo GND → common GND"],
working:"Button press kelyavar servo feeder gate model ughadto ani nantar band karto.",
code:`#include <Servo.h>
Servo gate;
const int btn=2;
void setup(){pinMode(btn,INPUT_PULLUP);gate.attach(9);gate.write(0);}
void loop(){
 if(digitalRead(btn)==LOW){
  gate.write(90);delay(800);gate.write(0);
  while(digitalRead(btn)==LOW){}
 }
}`
},
{
id:93,name:"Smart Classroom Bell",category:"Automation",level:"Beginner",
components:["Arduino UNO","Push button","Buzzer","LED"],
wiring:["Button → D2 and GND","Buzzer + → D8","LED → D6 through 220 ohm resistor","All GND common"],
working:"Button dabalyavar buzzer ani LED bell signal detat.",
code:`const int btn=2,bz=8,led=6;
void setup(){pinMode(btn,INPUT_PULLUP);pinMode(bz,OUTPUT);pinMode(led,OUTPUT);}
void loop(){
 if(digitalRead(btn)==LOW){
  tone(bz,1000);digitalWrite(led,HIGH);delay(500);
  noTone(bz);digitalWrite(led,LOW);
  while(digitalRead(btn)==LOW){}
 }
}`
},
{
id:94,name:"Smart Dustbin Fill Alert",category:"Automation",level:"Beginner",
components:["Arduino UNO","HC-SR04","Buzzer","LED"],
wiring:["TRIG → D9","ECHO → D10","Buzzer + → D6","LED → D7 through resistor","VCC → 5V","GND → GND"],
working:"Dustbin madhil kachryapasun sensor paryant distance kami zalyas alert deto.",
code:`const int trig=9,echo=10,bz=6,led=7;
void setup(){pinMode(trig,OUTPUT);pinMode(echo,INPUT);pinMode(bz,OUTPUT);pinMode(led,OUTPUT);}
void loop(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 float d=t*0.0343/2;
 bool full=(t>0 && d<10);
 digitalWrite(led,full);digitalWrite(bz,full);
 delay(300);
}`
},
{
id:95,name:"Automatic Aquarium Light",category:"Automation",level:"Beginner",
components:["Arduino UNO","LDR","LED","10k resistor"],
wiring:["LDR divider output → A0","LED anode → D6 through resistor","LED cathode → GND","LDR divider ends → 5V and GND"],
working:"Light level kami zalyavar aquarium model chi LED on hote.",
code:`void setup(){pinMode(6,OUTPUT);Serial.begin(9600);}
void loop(){
 int v=analogRead(A0);Serial.println(v);
 digitalWrite(6,v<400?HIGH:LOW);
 delay(300);
}`
},
{
id:96,name:"Parking Gate Barrier",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","HC-SR04","Servo motor"],
wiring:["TRIG → D11","ECHO → D12","Servo signal → D3","Servo supply → suitable 5V","GND common"],
working:"Object javal aalyavar servo barrier ughadto ani kahi velane band karto.",
code:`#include <Servo.h>
Servo gate;
const int trig=11,echo=12;
void setup(){pinMode(trig,OUTPUT);pinMode(echo,INPUT);gate.attach(3);gate.write(0);}
void loop(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 float d=t*0.0343/2;
 if(t>0 && d<20){gate.write(90);delay(2500);gate.write(0);}
 delay(100);
}`
},
{
id:97,name:"Automatic Window Model",category:"Automation",level:"Intermediate",
components:["Arduino UNO","Rain sensor","Servo motor"],
wiring:["Rain sensor AO → A0","VCC → 5V","GND → GND","Servo signal → D9","Servo supply → suitable 5V"],
working:"Rain sensor reading threshold peksha kami zalyas window model band hoto.",
code:`#include <Servo.h>
Servo windowServo;
void setup(){windowServo.attach(9);}
void loop(){
 int rain=analogRead(A0);
 if(rain<500)windowServo.write(0);
 else windowServo.write(90);
 delay(300);
}`
},
{
id:98,name:"Digital Compass Display",category:"Sensors",level:"Intermediate",
components:["Arduino UNO","HMC5883L compass module","Serial Monitor"],
wiring:["SDA → A4","SCL → A5","VCC → module rated supply","GND → GND"],
working:"Compass module magnetic field readings Serial Monitor var pathavto. Sensor library ani calibration lagel.",
code:`#include <Wire.h>
void setup(){Wire.begin();Serial.begin(9600);}
void loop(){
 Wire.beginTransmission(0x1E);
 Wire.write(0x03);
 Wire.endTransmission();
 Wire.requestFrom(0x1E,6);
 if(Wire.available()==6){
  int x=(Wire.read()<<8)|Wire.read();
  int z=(Wire.read()<<8)|Wire.read();
  int y=(Wire.read()<<8)|Wire.read();
  Serial.print("X:");Serial.print(x);
  Serial.print(" Y:");Serial.print(y);
  Serial.print(" Z:");Serial.println(z);
 }
 delay(500);
}`
},
{
id:99,name:"GPS Location Reader",category:"GPS",level:"Intermediate",
components:["Arduino UNO","NEO-6M GPS module"],
wiring:["GPS TX → Arduino D4","GPS RX → Arduino D3 through suitable level shifting if required","VCC → module rated supply","GND → GND"],
working:"GPS module kadun serial NMEA data read karto. Coordinates decode karanyasathi TinyGPSPlus library vapra.",
code:`#include <SoftwareSerial.h>
#include <TinyGPSPlus.h>
SoftwareSerial gpsSerial(4,3);
TinyGPSPlus gps;
void setup(){Serial.begin(9600);gpsSerial.begin(9600);}
void loop(){
 while(gpsSerial.available()){
  gps.encode(gpsSerial.read());
 }
 if(gps.location.isUpdated()){
  Serial.print("Latitude: ");Serial.println(gps.location.lat(),6);
  Serial.print("Longitude: ");Serial.println(gps.location.lng(),6);
 }
}`
},
{
id:100,name:"Bluetooth Sensor Data Sender",category:"Communication",level:"Intermediate",
components:["Arduino UNO","HC-05 Bluetooth module","LDR"],
wiring:["HC-05 TXD → D10","Arduino D11 → HC-05 RXD through level divider","LDR divider output → A0","VCC → module rated supply","GND → GND"],
working:"LDR reading Bluetooth serial connection var pathavto.",
code:`#include <SoftwareSerial.h>
SoftwareSerial bt(10,11);
void setup(){bt.begin(9600);Serial.begin(9600);}
void loop(){
 int v=analogRead(A0);
 bt.print("Light: ");bt.println(v);
 Serial.println(v);
 delay(500);
}`
},
{
id:101,name:"WiFi Temperature Monitor",category:"IoT",level:"Intermediate",
components:["ESP8266 NodeMCU","LM35 sensor"],
wiring:["LM35 OUT → A0 only if voltage is within board A0 limit","LM35 VCC → suitable supply","LM35 GND → GND"],
working:"ESP8266 analog input var temperature reading monitor karto. Board A0 voltage limit board nusar vegli asu shakte.",
code:`const int sensor=A0;
void setup(){Serial.begin(115200);}
void loop(){
 int raw=analogRead(sensor);
 float voltage=raw*(3.3/1023.0);
 float temp=voltage*100.0;
 Serial.print("Temperature C: ");
 Serial.println(temp);
 delay(1000);
}`
},
{
id:102,name:"WiFi LED Web Server",category:"IoT",level:"Intermediate",
components:["ESP8266 NodeMCU","LED","220 ohm resistor"],
wiring:["LED anode → D2 through resistor","LED cathode → GND"],
working:"ESP8266 local WiFi web server tayar karto. Browser madhun LED on/off karta yete.",
code:`#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>
const char* ssid="YOUR_WIFI_NAME";
const char* password="YOUR_WIFI_PASSWORD";
ESP8266WebServer server(80);
void page(){
 String html="<h1>LED Control</h1><a href='/on'>ON</a><br><a href='/off'>OFF</a>";
 server.send(200,"text/html",html);
}
void setup(){
 pinMode(D2,OUTPUT);
 WiFi.begin(ssid,password);
 while(WiFi.status()!=WL_CONNECTED)delay(500);
 server.on("/",page);
 server.on("/on",[]{digitalWrite(D2,HIGH);page();});
 server.on("/off",[]{digitalWrite(D2,LOW);page();});
 server.begin();
 Serial.begin(115200);Serial.println(WiFi.localIP());
}
void loop(){server.handleClient();}`
},
{
id:103,name:"Arduino Keypad Password Demo",category:"Security Demo",level:"Intermediate",
components:["Arduino UNO","4x4 keypad","LED"],
wiring:["Keypad rows → D9,D8,D7,D6","Columns → D5,D4,D3,D2","LED → D13 through resistor"],
working:"Keypad var 1234 enter kelyas LED on hoto. Ha basic learning demo aahe.",
code:`#include <Keypad.h>
const byte R=4,C=4;
char keys[R][C]={{'1','2','3','A'},{'4','5','6','B'},{'7','8','9','C'},{'*','0','#','D'}};
byte rp[R]={9,8,7,6},cp[C]={5,4,3,2};
Keypad keypad=Keypad(makeKeymap(keys),rp,cp,R,C);
String entered="";
void setup(){pinMode(13,OUTPUT);Serial.begin(9600);}
void loop(){
 char k=keypad.getKey();
 if(k){
  if(k=='#'){
   digitalWrite(13,entered=="1234");
   entered="";
  }else if(k=='*')entered="";
  else if(entered.length()<4)entered+=k;
 }
}`
},
{
id:104,name:"Arduino RFID Card Reader",category:"Security Demo",level:"Intermediate",
components:["Arduino UNO","MFRC522 RFID module","LED"],
wiring:["SDA/SS → D10","SCK → D13","MOSI → D11","MISO → D12","RST → D9","3.3V → module","GND → GND","LED → D6 through resistor"],
working:"RFID card UID read karun serial monitor var print karto. MFRC522 la 3.3V supply vapra.",
code:`#include <SPI.h>
#include <MFRC522.h>
#define SS_PIN 10
#define RST_PIN 9
MFRC522 rfid(SS_PIN,RST_PIN);
void setup(){
 Serial.begin(9600);SPI.begin();rfid.PCD_Init();
 pinMode(6,OUTPUT);
}
void loop(){
 if(!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial())return;
 Serial.print("UID:");
 for(byte i=0;i<rfid.uid.size;i++){
  Serial.print(rfid.uid.uidByte[i],HEX);Serial.print(" ");
 }
 Serial.println();
 digitalWrite(6,HIGH);delay(300);digitalWrite(6,LOW);
 rfid.PICC_HaltA();
}`
},
{
id:105,name:"Arduino RTC Clock",category:"Displays",level:"Intermediate",
components:["Arduino UNO","DS3231 RTC","16x2 LCD I2C"],
wiring:["RTC SDA → A4","RTC SCL → A5","LCD SDA → A4","LCD SCL → A5","VCC → rated supply","GND → GND"],
working:"DS3231 real-time clock time/date provide karto. RTClib ani LiquidCrystal_I2C libraries lagtat.",
code:`#include <Wire.h>
#include <RTClib.h>
#include <LiquidCrystal_I2C.h>
RTC_DS3231 rtc;
LiquidCrystal_I2C lcd(0x27,16,2);
void setup(){
 Wire.begin();rtc.begin();lcd.init();lcd.backlight();
}
void loop(){
 DateTime now=rtc.now();
 lcd.setCursor(0,0);
 lcd.print(now.hour());lcd.print(":");
 lcd.print(now.minute());lcd.print(":");lcd.print(now.second());
 lcd.setCursor(0,1);
 lcd.print(now.day());lcd.print("/");
 lcd.print(now.month());lcd.print("/");
 lcd.print(now.year());
 delay(500);
}`
},
{
id:106,name:"Arduino Stepper Motor Clockwise",category:"Motors",level:"Intermediate",
components:["Arduino UNO","28BYJ-48 stepper motor","ULN2003 driver"],
wiring:["IN1 → D8","IN2 → D9","IN3 → D10","IN4 → D11","Motor → ULN2003 socket","Driver supply → rated supply","GND common"],
working:"Stepper motor controlled steps ne clockwise ani anticlockwise firto.",
code:`#include <Stepper.h>
const int steps=2048;
Stepper motor(steps,8,10,9,11);
void setup(){motor.setSpeed(10);}
void loop(){motor.step(steps);delay(500);motor.step(-steps);delay(500);}`
},
{
id:107,name:"Arduino Joystick Servo Pan Tilt",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","Joystick module","2 servo motors"],
wiring:["Joystick VRx → A0","VRy → A1","VCC → 5V","GND → GND","Servo 1 signal → D9","Servo 2 signal → D10","Servo supply → suitable 5V"],
working:"Joystick X ani Y movement nusar don servo angles control hotat.",
code:`#include <Servo.h>
Servo sx,sy;
void setup(){sx.attach(9);sy.attach(10);}
void loop(){
 int x=analogRead(A0),y=analogRead(A1);
 sx.write(map(x,0,1023,0,180));
 sy.write(map(y,0,1023,0,180));
 delay(20);
}`
},
{
id:108,name:"Arduino Laser Tripwire Model",category:"Sensors",level:"Intermediate",
components:["Arduino UNO","LDR","Laser module","Buzzer"],
wiring:["LDR divider output → A0","Laser module → rated supply","Buzzer + → D8","Buzzer - → GND"],
working:"LDR var light kami zalyas buzzer alert deto. Laser beam dolyat kadhi hi direct taku naye; enclosed low-power classroom demo vapra.",
code:`const int ldr=A0,bz=8;
void setup(){pinMode(bz,OUTPUT);Serial.begin(9600);}
void loop(){
 int v=analogRead(ldr);
 Serial.println(v);
 digitalWrite(bz,v<400?HIGH:LOW);
 delay(100);
}`
},
{
id:109,name:"Arduino Water Flow Pulse Counter",category:"Sensors",level:"Intermediate",
components:["Arduino UNO","Water flow sensor module"],
wiring:["Sensor signal → D2","VCC → rated supply","GND → GND"],
working:"Flow sensor pulses count karun approximate flow rate calculate karto. Sensor model nusar calibration factor badalto.",
code:`volatile unsigned long pulses=0;
void countPulse(){pulses++;}
void setup(){
 Serial.begin(9600);pinMode(2,INPUT_PULLUP);
 attachInterrupt(digitalPinToInterrupt(2),countPulse,FALLING);
}
void loop(){
 noInterrupts();unsigned long p=pulses;pulses=0;interrupts();
 float flow=p/7.5;
 Serial.print("Approx flow L/min: ");Serial.println(flow);
 delay(1000);
}`
},
{
id:110,name:"Arduino Rainfall Monitor",category:"Sensors",level:"Beginner",
components:["Arduino UNO","Rain sensor module","Serial Monitor"],
wiring:["AO → A0","VCC → 5V","GND → GND"],
working:"Rain sensor analog reading monitor karto. Calibration sensor plate nusar kara.",
code:`void setup(){Serial.begin(9600);}
void loop(){
 int v=analogRead(A0);
 Serial.print("Rain reading: ");Serial.println(v);
 delay(500);
}`
},
{
id:111,name:"Arduino Gas Sensor Monitor",category:"Sensors",level:"Beginner",
components:["Arduino UNO","MQ-2 sensor module","LED"],
wiring:["AO → A0","VCC → module rated supply","GND → GND","LED → D6 through resistor"],
working:"MQ-2 analog output monitor karto ani threshold cross zalyas LED indicator deto. Ha fire/gas safety alarm cha replacement nahi.",
code:`const int gas=A0,led=6;
void setup(){Serial.begin(9600);pinMode(led,OUTPUT);}
void loop(){
 int v=analogRead(gas);Serial.println(v);
 digitalWrite(led,v>400?HIGH:LOW);
 delay(500);
}`
},
{
id:112,name:"Arduino Sound Reactive RGB",category:"LED",level:"Intermediate",
components:["Arduino UNO","Sound sensor analog output","RGB LED","3 resistors"],
wiring:["Sound AO → A0","R → D9 through resistor","G → D10 through resistor","B → D11 through resistor","Common cathode → GND"],
working:"Sound reading nusar RGB LED colours change hotat.",
code:`void setup(){
 pinMode(9,OUTPUT);pinMode(10,OUTPUT);pinMode(11,OUTPUT);
}
void loop(){
 int v=analogRead(A0);
 analogWrite(9,map(v,0,1023,0,255));
 analogWrite(10,map(v,0,1023,255,0));
 analogWrite(11,(v>500)?255:0);
 delay(30);
}`
},
{
id:113,name:"Arduino Capacitive Touch LED",category:"Inputs",level:"Beginner",
components:["Arduino UNO","TTP223 touch sensor","LED"],
wiring:["OUT → D2","VCC → 5V","GND → GND","LED → D6 through resistor"],
working:"Touch sensor touch detect kelyavar LED on karto.",
code:`const int touch=2,led=6;
void setup(){pinMode(touch,INPUT);pinMode(led,OUTPUT);}
void loop(){digitalWrite(led,digitalRead(touch));}`
},
{
id:114,name:"Arduino Hall Effect Counter",category:"Sensors",level:"Intermediate",
components:["Arduino UNO","Hall effect sensor module","Magnet"],
wiring:["OUT → D2","VCC → 5V","GND → GND"],
working:"Magnet sensor javalun gelyavar pulses count hotat.",
code:`volatile unsigned long count=0;
void pulse(){count++;}
void setup(){
 Serial.begin(9600);pinMode(2,INPUT_PULLUP);
 attachInterrupt(digitalPinToInterrupt(2),pulse,FALLING);
}
void loop(){
 noInterrupts();unsigned long n=count;interrupts();
 Serial.print("Magnet events: ");Serial.println(n);
 delay(500);
}`
},
{
id:115,name:"Arduino Flame Sensor Indicator",category:"Sensors",level:"Beginner",
components:["Arduino UNO","Flame sensor module","LED"],
wiring:["DO → D2","VCC → 5V","GND → GND","LED → D6 through resistor"],
working:"Flame sensor output state detect karun indicator LED control karto. हा फक्त classroom demo आहे; fire safety device नाही.",
code:`const int flame=2,led=6;
void setup(){pinMode(flame,INPUT);pinMode(led,OUTPUT);Serial.begin(9600);}
void loop(){
 int v=digitalRead(flame);
 Serial.println(v);
 digitalWrite(led,v==LOW?HIGH:LOW);
 delay(100);
}`
},
{
id:116,name:"Arduino Water Level LCD",category:"Displays",level:"Intermediate",
components:["Arduino UNO","Water level sensor","16x2 LCD I2C"],
wiring:["Sensor signal → A0","LCD SDA → A4","LCD SCL → A5","VCC → 5V","GND → GND"],
working:"Water sensor analog reading LCD var show karto.",
code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
void setup(){lcd.init();lcd.backlight();}
void loop(){
 int v=analogRead(A0);
 lcd.setCursor(0,0);lcd.print("Water level:");
 lcd.setCursor(0,1);lcd.print(v);lcd.print("       ");
 delay(500);
}`
},
{
id:117,name:"Arduino Digital Compass LED",category:"Sensors",level:"Intermediate",
components:["Arduino UNO","Digital compass module","3 LEDs"],
wiring:["SDA → A4","SCL → A5","LEDs → D5,D6,D7 through resistors","VCC/GND as module rated"],
working:"Compass data based on simple direction bands LEDs var indicate karto. Sensor calibration required.",
code:`#include <Wire.h>
void setup(){Wire.begin();Serial.begin(9600);}
void loop(){
 Wire.beginTransmission(0x1E);Wire.write(0x03);Wire.endTransmission();
 Wire.requestFrom(0x1E,6);
 if(Wire.available()==6){
  int x=(Wire.read()<<8)|Wire.read();
  int z=(Wire.read()<<8)|Wire.read();
  int y=(Wire.read()<<8)|Wire.read();
  Serial.print(x);Serial.print(",");Serial.print(y);Serial.print(",");Serial.println(z);
 }
 delay(500);
}`
},
{
id:118,name:"Arduino OLED Display Hello",category:"Displays",level:"Beginner",
components:["Arduino UNO","0.96 inch I2C OLED SSD1306"],
wiring:["SDA → A4","SCL → A5","VCC → module rated supply","GND → GND"],
working:"OLED screen var welcome text show karto. Adafruit SSD1306 ani GFX libraries lagtat.",
code:`#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
Adafruit_SSD1306 display(128,64,&Wire,-1);
void setup(){
 display.begin(SSD1306_SWITCHCAPVCC,0x3C);
 display.clearDisplay();display.setTextSize(2);
 display.setTextColor(SSD1306_WHITE);
 display.setCursor(0,15);display.println("ROBO WORLD");
 display.display();
}
void loop(){}`
},
{
id:119,name:"Arduino OLED Sensor Display",category:"Displays",level:"Intermediate",
components:["Arduino UNO","SSD1306 OLED","LDR"],
wiring:["OLED SDA → A4","OLED SCL → A5","LDR divider output → A0","Common GND","Supply as modules rated"],
working:"LDR reading OLED display var dakhavto.",
code:`#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
Adafruit_SSD1306 d(128,64,&Wire,-1);
void setup(){d.begin(SSD1306_SWITCHCAPVCC,0x3C);}
void loop(){
 int v=analogRead(A0);
 d.clearDisplay();d.setTextSize(2);d.setTextColor(SSD1306_WHITE);
 d.setCursor(0,15);d.print("Light:");
 d.setCursor(0,40);d.print(v);d.display();delay(300);
}`
},
{
id:120,name:"Arduino Seven Segment Counter",category:"Displays",level:"Intermediate",
components:["Arduino UNO","Common cathode 7-segment display","7 resistors","Push button"],
wiring:["Segments a-g → D3-D9 through resistors","Common cathode → GND","Button → D2 and GND"],
working:"Button press counter increment karto. Segment mapping display model nusar verify kara.",
code:`const int seg[]={3,4,5,6,7,8,9};
const byte nums[10][7]={
{1,1,1,1,1,1,0},{0,1,1,0,0,0,0},{1,1,0,1,1,0,1},
{1,1,1,1,0,0,1},{0,1,1,0,0,1,1},{1,0,1,1,0,1,1},
{1,0,1,1,1,1,1},{1,1,1,0,0,0,0},{1,1,1,1,1,1,1},
{1,1,1,1,0,1,1}};
int n=0,last=HIGH;
void show(int x){for(int i=0;i<7;i++)digitalWrite(seg[i],nums[x][i]);}
void setup(){
 for(int i=0;i<7;i++)pinMode(seg[i],OUTPUT);
 pinMode(2,INPUT_PULLUP);show(0);
}
void loop(){
 int now=digitalRead(2);
 if(last==HIGH && now==LOW){n=(n+1)%10;show(n);delay(200);}
 last=now;
}`
},
{
id:121,name:"Arduino Mini Piano",category:"Sound",level:"Beginner",
components:["Arduino UNO","3 push buttons","Passive buzzer"],
wiring:["Buttons → D2,D3,D4 and GND","Buzzer + → D8","Buzzer - → GND"],
working:"Vegveglya buttons var vegveglya notes play hotat.",
code:`const int buttons[]={2,3,4};
const int notes[]={262,330,392};
void setup(){for(int i=0;i<3;i++)pinMode(buttons[i],INPUT_PULLUP);}
void loop(){
 bool playing=false;
 for(int i=0;i<3;i++){
  if(digitalRead(buttons[i])==LOW){tone(8,notes[i]);playing=true;break;}
 }
 if(!playing)noTone(8);
}`
},
{
id:122,name:"Arduino Reaction Game",category:"Games",level:"Beginner",
components:["Arduino UNO","LED","Push button","Buzzer"],
wiring:["LED → D6 through resistor","Button → D2 and GND","Buzzer + → D8"],
working:"LED on zalyavar button press kara. Reaction time Serial Monitor var show hoto.",
code:`const int led=6,btn=2;
void setup(){pinMode(led,OUTPUT);pinMode(btn,INPUT_PULLUP);Serial.begin(9600);randomSeed(analogRead(A0));}
void loop(){
 digitalWrite(led,LOW);delay(random(1000,4000));
 digitalWrite(led,HIGH);unsigned long start=millis();
 while(digitalRead(btn)==HIGH){}
 Serial.print("Reaction ms: ");Serial.println(millis()-start);
 digitalWrite(led,LOW);delay(1500);
}`
},
{
id:123,name:"Arduino Electronic Quiz Buzzer",category:"Games",level:"Beginner",
components:["Arduino UNO","2 push buttons","2 LEDs","Buzzer"],
wiring:["Buttons → D2,D3 and GND","LEDs → D5,D6 through resistors","Buzzer + → D8"],
working:"Jo button pahile press karto tyacha LED on hoto ani buzzer beep karto.",
code:`const int b1=2,b2=3,l1=5,l2=6,bz=8;
void setup(){
 pinMode(b1,INPUT_PULLUP);pinMode(b2,INPUT_PULLUP);
 pinMode(l1,OUTPUT);pinMode(l2,OUTPUT);
 pinMode(bz,OUTPUT);
}
void loop(){
 if(digitalRead(b1)==LOW){digitalWrite(l1,HIGH);tone(bz,900,300);while(1){}}
 if(digitalRead(b2)==LOW){digitalWrite(l2,HIGH);tone(bz,700,300);while(1){}}
}`
},
{
id:124,name:"Arduino Clap Switch",category:"Sensors",level:"Beginner",
components:["Arduino UNO","Sound sensor digital output","LED"],
wiring:["Sound sensor DO → D2","VCC → 5V","GND → GND","LED → D6 through resistor"],
working:"Sound sensor clap detect kelyavar LED toggle karto.",
code:`const int soundPin=2,led=6;
int last=HIGH;
bool state=false;
unsigned long lastTime=0;
void setup(){pinMode(soundPin,INPUT);pinMode(led,OUTPUT);}
void loop(){
 int v=digitalRead(soundPin);
 if(v==LOW && last==HIGH && millis()-lastTime>300){
  state=!state;digitalWrite(led,state);lastTime=millis();
 }
 last=v;
}`
},
{
id:125,name:"Arduino Mini Weather Station",category:"Sensors",level:"Intermediate",
components:["Arduino UNO","DHT11 sensor","Serial Monitor"],
wiring:["DATA → D2","VCC → 5V","GND → GND"],
working:"DHT11 temperature ani humidity serial monitor var dakhavto. DHT library lagel.",
code:`#include <DHT.h>
#define DHTPIN 2
#define DHTTYPE DHT11
DHT dht(DHTPIN,DHTTYPE);
void setup(){Serial.begin(9600);dht.begin();}
void loop(){
 float h=dht.readHumidity(),t=dht.readTemperature();
 if(!isnan(h)&&!isnan(t)){
  Serial.print("Temp: ");Serial.print(t);
  Serial.print(" C Humidity: ");Serial.println(h);
 }
 delay(2000);
}`
},
{
id:126,name:"Arduino DHT11 LCD Station",category:"Displays",level:"Intermediate",
components:["Arduino UNO","DHT11","16x2 LCD I2C"],
wiring:["DHT DATA → D2","LCD SDA → A4","LCD SCL → A5","VCC → 5V","GND → GND"],
working:"Temperature ani humidity LCD var show karto.",
code:`#include <DHT.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#define DHTPIN 2
#define DHTTYPE DHT11
DHT dht(DHTPIN,DHTTYPE);
LiquidCrystal_I2C lcd(0x27,16,2);
void setup(){dht.begin();lcd.init();lcd.backlight();}
void loop(){
 float t=dht.readTemperature(),h=dht.readHumidity();
 lcd.clear();
 if(isnan(t)||isnan(h)){lcd.print("Sensor error");}
 else{
  lcd.print("Temp:");lcd.print(t);
  lcd.setCursor(0,1);lcd.print("Humidity:");lcd.print(h);
 }
 delay(2000);
}`
},
{
id:127,name:"Arduino Bar Graph LEDs",category:"Displays",level:"Beginner",
components:["Arduino UNO","LDR","5 LEDs","5 resistors"],
wiring:["LDR divider output → A0","LEDs → D3,D4,D5,D6,D7 through resistors","Common GND"],
working:"Light reading nusar 5 LED bar graph display hoto.",
code:`const int leds[]={3,4,5,6,7};
void setup(){for(int i=0;i<5;i++)pinMode(leds[i],OUTPUT);}
void loop(){
 int v=analogRead(A0);
 int level=map(v,0,1023,0,5);
 for(int i=0;i<5;i++)digitalWrite(leds[i],i<level?HIGH:LOW);
 delay(100);
}`
},
{
id:128,name:"Arduino Parking Sensor LED Bar",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","HC-SR04","3 LEDs","3 resistors"],
wiring:["TRIG → D9","ECHO → D10","LEDs → D4,D5,D6 through resistors","GND common"],
working:"Distance pramane green, yellow, red LEDs turn on hotat.",
code:`const int trig=9,echo=10;
const int leds[]={4,5,6};
void setup(){
 pinMode(trig,OUTPUT);pinMode(echo,INPUT);
 for(int i=0;i<3;i++)pinMode(leds[i],OUTPUT);
}
void loop(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 float d=t*0.0343/2;
 digitalWrite(leds[0],t>0&&d>30);
 digitalWrite(leds[1],t>0&&d<=30&&d>15);
 digitalWrite(leds[2],t>0&&d<=15);
 delay(100);
}`
},
{
id:129,name:"Arduino Auto Plant Monitor",category:"IoT",level:"Beginner",
components:["Arduino UNO","Soil moisture sensor","Serial Monitor"],
wiring:["Sensor AO → A0","VCC → 5V","GND → GND"],
working:"Soil moisture readings serial monitor var dakhavto. Ha monitor aahe, automatic watering nahi.",
code:`void setup(){Serial.begin(9600);}
void loop(){
 int v=analogRead(A0);
 Serial.print("Soil reading: ");Serial.println(v);
 if(v>700)Serial.println("Soil reading is relatively dry");
 else Serial.println("Soil reading is relatively moist");
 delay(1000);
}`
},
{
id:130,name:"Arduino IR Remote Servo",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","IR receiver","IR remote","Servo motor"],
wiring:["IR OUT → D2","Servo signal → D9","Servo VCC → suitable 5V","GND common"],
working:"Remote button code nusar servo 0 kiwa 90 degree la jato. Remote codes Serial Monitor madhun verify kara.",
code:`#include <IRremote.hpp>
#include <Servo.h>
Servo s;
void setup(){s.attach(9);IrReceiver.begin(2,ENABLE_LED_FEEDBACK);Serial.begin(9600);}
void loop(){
 if(IrReceiver.decode()){
  unsigned long c=IrReceiver.decodedIRData.decodedRawData;
  Serial.println(c,HEX);
  if(c!=0)s.write(90);
  IrReceiver.resume();
 }
}`
},
{
id:131,name:"Arduino RFID UID Display",category:"Security Demo",level:"Intermediate",
components:["Arduino UNO","MFRC522 RFID","Serial Monitor"],
wiring:["SDA/SS → D10","SCK → D13","MOSI → D11","MISO → D12","RST → D9","3.3V → module","GND → GND"],
working:"RFID tag UID serial monitor var print karto.",
code:`#include <SPI.h>
#include <MFRC522.h>
MFRC522 r(10,9);
void setup(){Serial.begin(9600);SPI.begin();r.PCD_Init();}
void loop(){
 if(!r.PICC_IsNewCardPresent()||!r.PICC_ReadCardSerial())return;
 for(byte i=0;i<r.uid.size;i++){Serial.print(r.uid.uidByte[i],HEX);Serial.print(" ");}
 Serial.println();r.PICC_HaltA();
}`
},
{
id:132,name:"Arduino Servo Sweep with Potentiometer",category:"Motors",level:"Beginner",
components:["Arduino UNO","Servo motor","Potentiometer"],
wiring:["Servo signal → D9","Pot middle → A0","Pot ends → 5V/GND","Servo supply → suitable 5V"],
working:"Potentiometer angle adjust karto.",
code:`#include <Servo.h>
Servo s;
void setup(){s.attach(9);}
void loop(){s.write(map(analogRead(A0),0,1023,0,180));delay(20);}`
},
{
id:133,name:"Arduino Two Motor Robot Test",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","L298N","2 DC gear motors"],
wiring:["ENA → D5","IN1 → D7","IN2 → D8","ENB → D6","IN3 → D9","IN4 → D10","Motors → OUT terminals","Motor supply → L298N rated input","GND common"],
working:"Donhi motors forward, reverse ani stop test karto. Wheels jam-free theva ani chassis stand var test kara.",
code:`const int enA=5,in1=7,in2=8,enB=6,in3=9,in4=10;
void setup(){
 pinMode(enA,OUTPUT);pinMode(enB,OUTPUT);
 pinMode(in1,OUTPUT);pinMode(in2,OUTPUT);
 pinMode(in3,OUTPUT);pinMode(in4,OUTPUT);
}
void drive(bool a,bool b){
 digitalWrite(in1,a);digitalWrite(in2,!a);
 digitalWrite(in3,b);digitalWrite(in4,!b);
 analogWrite(enA,120);analogWrite(enB,120);
}
void stopMotors(){analogWrite(enA,0);analogWrite(enB,0);}
void loop(){drive(HIGH,HIGH);delay(1500);stopMotors();delay(1000);drive(LOW,LOW);delay(1500);stopMotors();delay(1500);}`
},
{
id:134,name:"Arduino Obstacle Alert Robot",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","HC-SR04","Buzzer"],
wiring:["TRIG → D11","ECHO → D12","Buzzer + → D6","Buzzer - → GND"],
working:"Obstacle distance threshold khali asel tar buzzer alert deto.",
code:`const int trig=11,echo=12,bz=6;
void setup(){pinMode(trig,OUTPUT);pinMode(echo,INPUT);pinMode(bz,OUTPUT);}
void loop(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 float d=t*0.0343/2;
 if(t>0&&d<25)tone(bz,1000);
 else noTone(bz);
 delay(100);
}`
},
{
id:135,name:"Arduino Automatic Corridor Light",category:"Automation",level:"Beginner",
components:["Arduino UNO","PIR sensor","LDR","LED"],
wiring:["PIR OUT → D2","LDR divider output → A0","LED → D6 through resistor","VCC/GND common"],
working:"Movement asel ani ambient light kami asel tar LED on hote.",
code:`const int pir=2,led=6;
void setup(){pinMode(pir,INPUT);pinMode(led,OUTPUT);}
void loop(){
 int motion=digitalRead(pir);
 int light=analogRead(A0);
 digitalWrite(led,motion==HIGH&&light<400?HIGH:LOW);
 delay(100);
}`
},
{
id:136,name:"Arduino Touch Counter",category:"Inputs",level:"Beginner",
components:["Arduino UNO","TTP223 touch sensor","Serial Monitor"],
wiring:["OUT → D2","VCC → 5V","GND → GND"],
working:"Touch event count serial monitor var display karto.",
code:`const int touch=2;
int last=LOW,count=0;
void setup(){pinMode(touch,INPUT);Serial.begin(9600);}
void loop(){
 int now=digitalRead(touch);
 if(now==HIGH&&last==LOW){count++;Serial.println(count);}
 last=now;delay(30);
}`
},
{
id:137,name:"Arduino Soil pH Data Logger Demo",category:"Sensors",level:"Advanced",
components:["Arduino UNO","Analog pH sensor interface board","Serial Monitor"],
wiring:["pH module analog output → A0","VCC → module rated supply","GND → GND"],
working:"Analog output display karto. Accurate pH sathi buffer solutions ne calibration ani sensor handling instructions avashyak aahet.",
code:`void setup(){Serial.begin(9600);}
void loop(){
 int raw=analogRead(A0);
 float voltage=raw*(5.0/1023.0);
 Serial.print("Raw: ");Serial.print(raw);
 Serial.print(" Voltage: ");Serial.println(voltage,3);
 delay(1000);
}`
},
{
id:138,name:"Arduino Accelerometer Reader",category:"Sensors",level:"Intermediate",
components:["Arduino UNO","ADXL345 module"],
wiring:["SDA → A4","SCL → A5","VCC → module rated supply","GND → GND"],
working:"Accelerometer X,Y,Z axes readings serial monitor var show karto. Adafruit ADXL345 library vapra.",
code:`#include <Wire.h>
#include <Adafruit_Sensor.h>
#include <Adafruit_ADXL345_U.h>
Adafruit_ADXL345_Unified accel=Adafruit_ADXL345_Unified(12345);
void setup(){Serial.begin(9600);if(!accel.begin())while(1){}}
void loop(){
 sensors_event_t e;accel.getEvent(&e);
 Serial.print(e.acceleration.x);Serial.print(",");
 Serial.print(e.acceleration.y);Serial.print(",");
 Serial.println(e.acceleration.z);
 delay(300);
}`
},
{
id:139,name:"Arduino NeoPixel LED Strip",category:"LED",level:"Intermediate",
components:["Arduino UNO","WS2812B LED strip","External 5V supply"],
wiring:["DIN → D6 through suitable series resistor","Strip 5V → rated external 5V","Strip GND → supply GND and Arduino GND"],
working:"Addressable LEDs ek-ek karun colour display kartat. Adafruit NeoPixel library lagel.",
code:`#include <Adafruit_NeoPixel.h>
#define PIN 6
#define N 8
Adafruit_NeoPixel strip(N,PIN,NEO_GRB+NEO_KHZ800);
void setup(){strip.begin();strip.show();}
void loop(){
 for(int i=0;i<N;i++)strip.setPixelColor(i,strip.Color(255,0,0));
 strip.show();delay(500);
 for(int i=0;i<N;i++)strip.setPixelColor(i,strip.Color(0,0,255));
 strip.show();delay(500);
}`
},
{
id:140,name:"Arduino RGB Strip Rainbow",category:"LED",level:"Intermediate",
components:["Arduino UNO","WS2812B strip","External 5V supply"],
wiring:["DIN → D6","5V → suitable external 5V","GND → common GND"],
working:"LED strip rainbow animation show karto.",
code:`#include <Adafruit_NeoPixel.h>
Adafruit_NeoPixel strip(8,6,NEO_GRB+NEO_KHZ800);
uint32_t wheel(byte p){
 p=255-p;
 if(p<85)return strip.Color(255-p*3,0,p*3);
 if(p<170){p-=85;return strip.Color(0,p*3,255-p*3);}
 p-=170;return strip.Color(p*3,255-p*3,0);
}
void setup(){strip.begin();strip.show();}
void loop(){
 for(int j=0;j<256;j++){
  for(int i=0;i<8;i++)strip.setPixelColor(i,wheel((i*32+j)&255));
  strip.show();delay(20);
 }
}`
},
{
id:141,name:"Arduino Serial Command LED",category:"Communication",level:"Beginner",
components:["Arduino UNO","LED","220 ohm resistor"],
wiring:["LED anode → D6 through resistor","LED cathode → GND","USB → laptop"],
working:"Serial Monitor madhun ON ani OFF text pathavun LED control karto.",
code:`String cmd="";
void setup(){Serial.begin(9600);pinMode(6,OUTPUT);}
void loop(){
 while(Serial.available()){
  char c=Serial.read();
  if(c=='\\n'||c=='\\r'){
   cmd.trim();
   if(cmd=="ON")digitalWrite(6,HIGH);
   if(cmd=="OFF")digitalWrite(6,LOW);
   cmd="";
  }else cmd+=c;
 }
}`
},
{
id:142,name:"Arduino Serial Motor Status",category:"Motors",level:"Beginner",
components:["Arduino UNO","L298N","DC motor"],
wiring:["ENA → D5","IN1 → D7","IN2 → D8","Motor → OUT1/OUT2","Motor supply → rated input","GND common"],
working:"Serial Monitor madhun F, R, S commands ne low-voltage motor driver demo control karto.",
code:`const int en=5,a=7,b=8;
void setup(){
 Serial.begin(9600);pinMode(en,OUTPUT);pinMode(a,OUTPUT);pinMode(b,OUTPUT);
}
void loop(){
 if(Serial.available()){
  char c=Serial.read();
  if(c=='F'){digitalWrite(a,HIGH);digitalWrite(b,LOW);analogWrite(en,120);}
  if(c=='R'){digitalWrite(a,LOW);digitalWrite(b,HIGH);analogWrite(en,120);}
  if(c=='S'){analogWrite(en,0);}
 }
}`
},
{
id:143,name:"Arduino Bluetooth Servo Control",category:"Communication",level:"Intermediate",
components:["Arduino UNO","HC-05","Servo motor"],
wiring:["HC-05 TXD → D10","Arduino D11 → HC-05 RXD via divider","Servo signal → D9","Servo supply → suitable 5V","GND common"],
working:"Bluetooth serial madhun 0 te 180 number pathavlyavar servo angle badalto.",
code:`#include <SoftwareSerial.h>
#include <Servo.h>
SoftwareSerial bt(10,11);
Servo s;
void setup(){bt.begin(9600);s.attach(9);}
void loop(){
 if(bt.available()){
  int a=bt.parseInt();
  if(a>=0&&a<=180)s.write(a);
 }
}`
},
{
id:144,name:"Arduino WiFi Sensor Dashboard",category:"IoT",level:"Intermediate",
components:["ESP8266 NodeMCU","LDR"],
wiring:["LDR divider output → A0 within board input limit","LDR divider ends → 3.3V and GND as board requires"],
working:"ESP8266 analog light reading serial monitor var show karto.",
code:`void setup(){Serial.begin(115200);}
void loop(){
 int light=analogRead(A0);
 Serial.print("Light reading: ");
 Serial.println(light);
 delay(500);
}`
},
{
id:145,name:"Arduino Bluetooth Temperature Sender",category:"Communication",level:"Intermediate",
components:["Arduino UNO","LM35","HC-05"],
wiring:["LM35 OUT → A0","HC-05 TXD → D10","D11 → HC-05 RXD via divider","Sensor and module GND common"],
working:"Temperature reading Bluetooth serial connection var pathavto.",
code:`#include <SoftwareSerial.h>
SoftwareSerial bt(10,11);
void setup(){Serial.begin(9600);bt.begin(9600);}
void loop(){
 float t=analogRead(A0)*(5.0/1023.0)*100;
 bt.print("Temp C: ");bt.println(t);
 Serial.println(t);
 delay(1000);
}`
},
{
id:146,name:"Arduino Solar Panel Voltage Monitor",category:"Electronics",level:"Intermediate",
components:["Arduino UNO","Small low-voltage solar panel","Resistor divider"],
wiring:["Panel positive → divider → A0","Panel negative → GND","A0 → divider midpoint","Keep A0 below 5V"],
working:"Solar panel output voltage analog input madhun estimate karto. Divider values actual panel voltage nusar select kara.",
code:`const float R1=30000.0,R2=7500.0;
void setup(){Serial.begin(9600);}
void loop(){
 float pinV=analogRead(A0)*(5.0/1023.0);
 float panelV=pinV*(R1+R2)/R2;
 Serial.print("Panel voltage: ");Serial.println(panelV);
 delay(1000);
}`
},
{
id:147,name:"Arduino Servo Gauge",category:"Displays",level:"Intermediate",
components:["Arduino UNO","Servo motor","Potentiometer"],
wiring:["Pot middle → A0","Pot ends → 5V/GND","Servo signal → D9","Servo supply → suitable 5V"],
working:"Potentiometer reading servo gauge pointer angle madhe convert hote.",
code:`#include <Servo.h>
Servo gauge;
void setup(){gauge.attach(9);}
void loop(){
 int v=analogRead(A0);
 gauge.write(map(v,0,1023,0,180));
 delay(30);
}`
},
{
id:148,name:"Arduino Automatic Desk Lamp",category:"Automation",level:"Beginner",
components:["Arduino UNO","LDR","PIR sensor","LED"],
wiring:["LDR divider output → A0","PIR OUT → D2","LED → D6 through resistor","VCC/GND common"],
working:"Andhar ani movement donhi conditions aslyavar desk lamp LED on hote.",
code:`const int pir=2,led=6;
void setup(){pinMode(pir,INPUT);pinMode(led,OUTPUT);}
void loop(){
 bool dark=analogRead(A0)<400;
 bool motion=digitalRead(pir)==HIGH;
 digitalWrite(led,dark&&motion?HIGH:LOW);
 delay(100);
}`
},
{
id:149,name:"Arduino Multi Sensor Alarm",category:"Sensors",level:"Intermediate",
components:["Arduino UNO","PIR sensor","LDR","Buzzer"],
wiring:["PIR OUT → D2","LDR divider output → A0","Buzzer + → D8","All GND common"],
working:"Dark condition ani motion donhi aslyavar buzzer alert deto. Ha classroom demo aahe.",
code:`const int pir=2,bz=8;
void setup(){pinMode(pir,INPUT);pinMode(bz,OUTPUT);}
void loop(){
 bool dark=analogRead(A0)<400;
 bool motion=digitalRead(pir)==HIGH;
 if(dark&&motion)tone(bz,900);
 else noTone(bz);
 delay(100);
}`
},
{
id:150,name:"Arduino Robotics Sensor Hub",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","HC-SR04","LDR","LM35","Buzzer"],
wiring:["HC-SR04 TRIG → D9","ECHO → D10","LDR divider output → A0","LM35 OUT → A1","Buzzer + → D6","All GND common"],
working:"Distance, light ani temperature readings ekatra Serial Monitor var dakhavto. Distance khup kami asel tar buzzer alert deto.",
code:`const int trig=9,echo=10,bz=6;
void setup(){
 pinMode(trig,OUTPUT);pinMode(echo,INPUT);pinMode(bz,OUTPUT);
 Serial.begin(9600);
}
void loop(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 float d=t*0.0343/2;
 int light=analogRead(A0);
 float temp=analogRead(A1)*(5.0/1023.0)*100;
 Serial.print("Distance: ");Serial.print(d);
 Serial.print(" cm | Light: ");Serial.print(light);
 Serial.print(" | Temp: ");Serial.println(temp);
 if(t>0&&d<15)tone(bz,1000);else noTone(bz);
 delay(500);
}`
}
);

if (typeof renderProjects === "function") {
  renderProjects();
}

projects.push(
{
id:151,name:"Arduino Bluetooth Robot Car",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","HC-05","L298N","2 DC motors","Chassis","Battery pack"],
wiring:["HC-05 TXD → D2","Arduino D3 → HC-05 RXD through voltage divider","L298N ENA → D5","IN1 → D7","IN2 → D8","ENB → D6","IN3 → D9","IN4 → D10","Motors → L298N outputs","Common GND"],
working:"Bluetooth serial commands F, B, L, R, S nusar robot car control hote.",
code:`#include <SoftwareSerial.h>
SoftwareSerial bt(2,3);
const int enA=5,a1=7,a2=8,enB=6,b1=9,b2=10;
void setup(){
 bt.begin(9600);
 pinMode(enA,OUTPUT);pinMode(enB,OUTPUT);
 pinMode(a1,OUTPUT);pinMode(a2,OUTPUT);
 pinMode(b1,OUTPUT);pinMode(b2,OUTPUT);
}
void stopCar(){analogWrite(enA,0);analogWrite(enB,0);}
void loop(){
 if(!bt.available())return;
 char c=bt.read();
 if(c=='F'){
  digitalWrite(a1,HIGH);digitalWrite(a2,LOW);
  digitalWrite(b1,HIGH);digitalWrite(b2,LOW);
  analogWrite(enA,120);analogWrite(enB,120);
 }else if(c=='B'){
  digitalWrite(a1,LOW);digitalWrite(a2,HIGH);
  digitalWrite(b1,LOW);digitalWrite(b2,HIGH);
  analogWrite(enA,120);analogWrite(enB,120);
 }else if(c=='L'){
  digitalWrite(a1,LOW);digitalWrite(a2,HIGH);
  digitalWrite(b1,HIGH);digitalWrite(b2,LOW);
  analogWrite(enA,120);analogWrite(enB,120);
 }else if(c=='R'){
  digitalWrite(a1,HIGH);digitalWrite(a2,LOW);
  digitalWrite(b1,LOW);digitalWrite(b2,HIGH);
  analogWrite(enA,120);analogWrite(enB,120);
 }else if(c=='S')stopCar();
}`
},
{
id:152,name:"Arduino WiFi Weather Monitor",category:"IoT",level:"Intermediate",
components:["ESP8266 NodeMCU","DHT11 sensor"],
wiring:["DHT DATA → D2","VCC → 3.3V or module rated supply","GND → GND"],
working:"DHT11 temperature ani humidity values Serial Monitor var dakhavto.",
code:`#include <DHT.h>
#define PIN D2
#define TYPE DHT11
DHT dht(PIN,TYPE);
void setup(){Serial.begin(115200);dht.begin();}
void loop(){
 float t=dht.readTemperature();
 float h=dht.readHumidity();
 if(!isnan(t)&&!isnan(h)){
  Serial.print("Temperature: ");Serial.println(t);
  Serial.print("Humidity: ");Serial.println(h);
 }
 delay(2000);
}`
},
{
id:153,name:"Arduino Smart Doorbell",category:"Automation",level:"Beginner",
components:["Arduino UNO","Push button","Passive buzzer"],
wiring:["Button → D2 and GND","Buzzer + → D8","Buzzer - → GND"],
working:"Button press zalyavar buzzer doorbell sound karto.",
code:`const int btn=2,bz=8;
void setup(){pinMode(btn,INPUT_PULLUP);}
void loop(){
 if(digitalRead(btn)==LOW){
  tone(bz,880,250);delay(300);
  tone(bz,660,250);delay(300);
  noTone(bz);
  while(digitalRead(btn)==LOW){}
 }
}`
},
{
id:154,name:"Arduino Automatic Plant Watering Indicator",category:"Automation",level:"Beginner",
components:["Arduino UNO","Soil moisture sensor","LED"],
wiring:["Sensor AO → A0","VCC → 5V","GND → GND","LED → D6 through resistor"],
working:"Soil reading dry threshold cross zalyas LED watering reminder deto. Pump control included nahi.",
code:`const int sensor=A0,led=6;
void setup(){pinMode(led,OUTPUT);Serial.begin(9600);}
void loop(){
 int v=analogRead(sensor);
 Serial.println(v);
 digitalWrite(led,v>700?HIGH:LOW);
 delay(500);
}`
},
{
id:155,name:"Arduino Automatic Curtain Model",category:"Automation",level:"Intermediate",
components:["Arduino UNO","LDR","Servo motor"],
wiring:["LDR divider output → A0","Servo signal → D9","Servo supply → suitable 5V","Common GND"],
working:"Light reading nusar servo curtain model ughadto kiwa band karto.",
code:`#include <Servo.h>
Servo curtain;
void setup(){curtain.attach(9);}
void loop(){
 int light=analogRead(A0);
 curtain.write(light>600?90:0);
 delay(500);
}`
},
{
id:156,name:"Arduino Digital Dice LCD",category:"Games",level:"Intermediate",
components:["Arduino UNO","Push button","16x2 LCD I2C"],
wiring:["Button → D2 and GND","LCD SDA → A4","LCD SCL → A5","LCD VCC → 5V","LCD GND → GND"],
working:"Button press kelyavar 1 te 6 random number LCD var display hoto.",
code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
const int btn=2;
int last=HIGH;
void setup(){
 pinMode(btn,INPUT_PULLUP);
 lcd.init();lcd.backlight();
 randomSeed(analogRead(A0));
 lcd.print("Digital Dice");
}
void loop(){
 int now=digitalRead(btn);
 if(last==HIGH&&now==LOW){
  lcd.clear();lcd.print("Dice: ");
  lcd.print(random(1,7));delay(250);
 }
 last=now;
}`
},
{
id:157,name:"Arduino Smart Parking Counter",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","2 IR sensor modules","16x2 LCD I2C"],
wiring:["Entry IR OUT → D2","Exit IR OUT → D3","LCD SDA → A4","LCD SCL → A5","All VCC/GND as rated"],
working:"Entry ani exit sensor events nusar parking count update hoto. Sensor placement nusar logic adjust kara.",
code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
const int entry=2,exitPin=3;
int cars=0,le=HIGH,lx=HIGH;
void setup(){
 pinMode(entry,INPUT);pinMode(exitPin,INPUT);
 lcd.init();lcd.backlight();
}
void loop(){
 int e=digitalRead(entry),x=digitalRead(exitPin);
 if(le==HIGH&&e==LOW)cars=min(20,cars+1);
 if(lx==HIGH&&x==LOW)cars=max(0,cars-1);
 le=e;lx=x;
 lcd.setCursor(0,0);lcd.print("Parking count:");
 lcd.setCursor(0,1);lcd.print(cars);lcd.print("       ");
 delay(100);
}`
},
{
id:158,name:"Arduino Light Following Servo",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","2 LDRs","Servo motor"],
wiring:["Left LDR divider → A0","Right LDR divider → A1","Servo signal → D9","Servo supply → suitable 5V","Common GND"],
working:"Don LDR readings compare karun servo brighter direction kade halto.",
code:`#include <Servo.h>
Servo s;
int angle=90;
void setup(){s.attach(9);s.write(angle);}
void loop(){
 int left=analogRead(A0),right=analogRead(A1);
 if(left>right+30)angle--;
 if(right>left+30)angle++;
 angle=constrain(angle,0,180);
 s.write(angle);
 delay(30);
}`
},
{
id:159,name:"Arduino Sound Level LCD",category:"Displays",level:"Intermediate",
components:["Arduino UNO","Sound sensor analog","16x2 LCD I2C"],
wiring:["Sound AO → A0","LCD SDA → A4","LCD SCL → A5","VCC → 5V","GND → GND"],
working:"Sound sensor analog value LCD var display karto.",
code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
void setup(){lcd.init();lcd.backlight();}
void loop(){
 int v=analogRead(A0);
 lcd.setCursor(0,0);lcd.print("Sound reading:");
 lcd.setCursor(0,1);lcd.print(v);lcd.print("       ");
 delay(200);
}`
},
{
id:160,name:"Arduino Mini Elevator Model",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","Stepper motor","ULN2003 driver","2 push buttons"],
wiring:["IN1 → D8","IN2 → D9","IN3 → D10","IN4 → D11","UP button → D2 and GND","DOWN button → D3 and GND","Motor supply → rated input"],
working:"Button nusar stepper motor lift model var kiwa khali halavto.",
code:`#include <Stepper.h>
const int steps=2048;
Stepper lift(steps,8,10,9,11);
void setup(){
 lift.setSpeed(8);
 pinMode(2,INPUT_PULLUP);pinMode(3,INPUT_PULLUP);
}
void loop(){
 if(digitalRead(2)==LOW)lift.step(100);
 if(digitalRead(3)==LOW)lift.step(-100);
}`
},
{
id:161,name:"Arduino Smart Medicine Reminder Demo",category:"Automation",level:"Beginner",
components:["Arduino UNO","RTC DS3231","Buzzer","LED"],
wiring:["RTC SDA → A4","RTC SCL → A5","Buzzer + → D8","LED → D6 through resistor","Common GND"],
working:"RTC time configured reminder time shi match zalyavar buzzer ani LED alert detat. Ha reminder demo aahe, medical advice nahi.",
code:`#include <Wire.h>
#include <RTClib.h>
RTC_DS3231 rtc;
const int bz=8,led=6;
void setup(){
 Wire.begin();rtc.begin();
 pinMode(bz,OUTPUT);pinMode(led,OUTPUT);
}
void loop(){
 DateTime n=rtc.now();
 bool alarm=(n.hour()==9&&n.minute()==0);
 digitalWrite(led,alarm);
 if(alarm)tone(bz,1000);else noTone(bz);
 delay(500);
}`
},
{
id:162,name:"Arduino Water Temperature Monitor",category:"Sensors",level:"Intermediate",
components:["Arduino UNO","DS18B20 waterproof temperature sensor"],
wiring:["DATA → D2","4.7k pull-up DATA to VCC","VCC → sensor rated supply","GND → GND"],
working:"DS18B20 temperature Serial Monitor var display karto. OneWire ani DallasTemperature libraries lagtat.",
code:`#include <OneWire.h>
#include <DallasTemperature.h>
OneWire oneWire(2);
DallasTemperature sensors(&oneWire);
void setup(){Serial.begin(9600);sensors.begin();}
void loop(){
 sensors.requestTemperatures();
 Serial.print("Water temp C: ");
 Serial.println(sensors.getTempCByIndex(0));
 delay(1000);
}`
},
{
id:163,name:"Arduino Digital Compass OLED",category:"Displays",level:"Advanced",
components:["Arduino UNO","HMC5883L module","SSD1306 OLED"],
wiring:["Compass SDA → A4","Compass SCL → A5","OLED SDA → A4","OLED SCL → A5","Power as modules rated"],
working:"Compass sensor readings OLED var show karanyasathi I2C bus share karto. Actual heading calculation sathi calibration ani sensor library lagel.",
code:`#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
Adafruit_SSD1306 d(128,64,&Wire,-1);
void setup(){
 Wire.begin();
 d.begin(SSD1306_SWITCHCAPVCC,0x3C);
 d.clearDisplay();d.setTextColor(SSD1306_WHITE);
 d.setTextSize(1);d.setCursor(0,10);
 d.println("Compass module demo");
 d.println("Check I2C readings");
 d.display();
}
void loop(){}`
},
{
id:164,name:"Arduino Automatic Book Light",category:"Automation",level:"Beginner",
components:["Arduino UNO","LDR","LED","220 ohm resistor"],
wiring:["LDR divider output → A0","LED anode → D6 through resistor","LED cathode → GND"],
working:"Andhar zalyavar book light model LED on hote.",
code:`void setup(){pinMode(6,OUTPUT);}
void loop(){
 int light=analogRead(A0);
 digitalWrite(6,light<450?HIGH:LOW);
 delay(200);
}`
},
{
id:165,name:"Arduino Electronic Voting Demo",category:"Games",level:"Beginner",
components:["Arduino UNO","3 push buttons","16x2 LCD I2C"],
wiring:["Buttons → D2,D3,D4 and GND","LCD SDA → A4","LCD SCL → A5","VCC/GND common"],
working:"Three buttons demo counters vadhavtat ani LCD var votes show hotat. Ha educational simulation aahe, official voting system nahi.",
code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
const int b[]={2,3,4};
int votes[]={0,0,0},last[]={HIGH,HIGH,HIGH};
void setup(){
 for(int i=0;i<3;i++)pinMode(b[i],INPUT_PULLUP);
 lcd.init();lcd.backlight();
}
void loop(){
 for(int i=0;i<3;i++){
  int n=digitalRead(b[i]);
  if(last[i]==HIGH&&n==LOW)votes[i]++;
  last[i]=n;
 }
 lcd.setCursor(0,0);lcd.print("A:");lcd.print(votes[0]);
 lcd.print(" B:");lcd.print(votes[1]);
 lcd.setCursor(0,1);lcd.print("C:");lcd.print(votes[2]);
 delay(100);
}`
},
{
id:166,name:"Arduino Servo Joystick Robot Arm",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","Joystick module","Servo motor"],
wiring:["VRx → A0","VCC → 5V","GND → GND","Servo signal → D9","Servo supply → suitable 5V"],
working:"Joystick X axis servo arm joint angle control karto.",
code:`#include <Servo.h>
Servo arm;
void setup(){arm.attach(9);}
void loop(){
 int x=analogRead(A0);
 arm.write(map(x,0,1023,0,180));
 delay(20);
}`
},
{
id:167,name:"Arduino Mini Radar Serial Plotter",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","HC-SR04","Servo motor"],
wiring:["TRIG → D11","ECHO → D12","Servo signal → D3","Servo supply → suitable 5V","Common GND"],
working:"Servo angle ani distance Serial Plotter sathi comma-separated data pathavto.",
code:`#include <Servo.h>
Servo s;
const int trig=11,echo=12;
void setup(){s.attach(3);pinMode(trig,OUTPUT);pinMode(echo,INPUT);Serial.begin(9600);}
long readD(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 return t? t*0.0343/2:-1;
}
void loop(){
 for(int a=20;a<=160;a+=5){
  s.write(a);delay(80);
  Serial.print(a);Serial.print(",");Serial.println(readD());
 }
 for(int a=160;a>=20;a-=5){
  s.write(a);delay(80);
  Serial.print(a);Serial.print(",");Serial.println(readD());
 }
}`
},
{
id:168,name:"Arduino Battery Voltage Indicator",category:"Electronics",level:"Intermediate",
components:["Arduino UNO","Resistor divider","Low-voltage battery source"],
wiring:["Battery positive → divider → A0","Battery negative → GND","A0 divider midpoint","A0 voltage must remain below 5V"],
working:"Low-voltage battery divider output read karun voltage Serial Monitor var show karto.",
code:`const float R1=30000.0,R2=7500.0;
void setup(){Serial.begin(9600);}
void loop(){
 float v=analogRead(A0)*(5.0/1023.0);
 float battery=v*(R1+R2)/R2;
 Serial.print("Voltage: ");Serial.println(battery);
 delay(1000);
}`
},
{
id:169,name:"Arduino Automatic Fan with DHT11",category:"Automation",level:"Intermediate",
components:["Arduino UNO","DHT11","Logic-level MOSFET driver","DC fan"],
wiring:["DHT DATA → D2","MOSFET gate control → D5 through suitable gate resistor","Fan → external supply and MOSFET driver","Common GND","Flyback protection if required by fan type"],
working:"Temperature threshold cross zalyas fan driver control signal on karto. Fan Arduino pin la direct connect karu naye.",
code:`#include <DHT.h>
#define DHTPIN 2
#define DHTTYPE DHT11
DHT dht(DHTPIN,DHTTYPE);
const int fan=5;
void setup(){dht.begin();pinMode(fan,OUTPUT);}
void loop(){
 float t=dht.readTemperature();
 if(!isnan(t))digitalWrite(fan,t>30?HIGH:LOW);
 delay(2000);
}`
},
{
id:170,name:"Arduino Automatic Aquarium Feeder Model",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","RTC DS3231","Servo motor"],
wiring:["RTC SDA → A4","RTC SCL → A5","Servo signal → D9","Servo supply → suitable 5V","Common GND"],
working:"Set time la servo feeder model gate ekda open karto. Real feeder madhe food quantity separately test kara.",
code:`#include <Wire.h>
#include <RTClib.h>
#include <Servo.h>
RTC_DS3231 rtc;
Servo feeder;
int lastMinute=-1;
void setup(){Wire.begin();rtc.begin();feeder.attach(9);feeder.write(0);}
void loop(){
 DateTime n=rtc.now();
 if(n.hour()==8&&n.minute()==0&&lastMinute!=n.minute()){
  feeder.write(90);delay(500);feeder.write(0);
  lastMinute=n.minute();
 }
 if(n.minute()!=0)lastMinute=-1;
 delay(500);
}`
},
{
id:171,name:"Arduino Mini CNC Axis Demo",category:"Robotics",level:"Advanced",
components:["Arduino UNO","Stepper motor","ULN2003 driver","2 push buttons"],
wiring:["IN1 → D8","IN2 → D9","IN3 → D10","IN4 → D11","Buttons → D2,D3 and GND","Driver supply → rated supply"],
working:"Buttons ne stepper axis forward kiwa reverse move hoto. Ha single-axis learning model aahe.",
code:`#include <Stepper.h>
Stepper axis(2048,8,10,9,11);
void setup(){
 axis.setSpeed(8);
 pinMode(2,INPUT_PULLUP);pinMode(3,INPUT_PULLUP);
}
void loop(){
 if(digitalRead(2)==LOW)axis.step(20);
 if(digitalRead(3)==LOW)axis.step(-20);
}`
},
{
id:172,name:"Arduino RFID Attendance Demo",category:"Security Demo",level:"Intermediate",
components:["Arduino UNO","MFRC522 RFID","Serial Monitor"],
wiring:["SS → D10","SCK → D13","MOSI → D11","MISO → D12","RST → D9","3.3V → module","GND → GND"],
working:"RFID card scan kelyavar UID ani timestamp-less attendance event serial monitor var print hoto.",
code:`#include <SPI.h>
#include <MFRC522.h>
MFRC522 rfid(10,9);
void setup(){Serial.begin(9600);SPI.begin();rfid.PCD_Init();}
void loop(){
 if(!rfid.PICC_IsNewCardPresent()||!rfid.PICC_ReadCardSerial())return;
 Serial.print("Attendance UID: ");
 for(byte i=0;i<rfid.uid.size;i++){
  if(rfid.uid.uidByte[i]<16)Serial.print("0");
  Serial.print(rfid.uid.uidByte[i],HEX);
 }
 Serial.println();
 rfid.PICC_HaltA();
 delay(1000);
}`
},
{
id:173,name:"Arduino Touchless Switch",category:"Inputs",level:"Beginner",
components:["Arduino UNO","IR proximity sensor module","LED"],
wiring:["IR OUT → D2","VCC → 5V","GND → GND","LED → D6 through resistor"],
working:"Hand sensor samor aanlyavar LED toggle hote.",
code:`const int ir=2,led=6;
int last=HIGH;bool state=false;
unsigned long stamp=0;
void setup(){pinMode(ir,INPUT);pinMode(led,OUTPUT);}
void loop(){
 int now=digitalRead(ir);
 if(last==HIGH&&now==LOW&&millis()-stamp>400){
  state=!state;digitalWrite(led,state);stamp=millis();
 }
 last=now;
}`
},
{
id:174,name:"Arduino Smart Window Rain and Light",category:"Automation",level:"Intermediate",
components:["Arduino UNO","Rain sensor","LDR","Servo motor"],
wiring:["Rain AO → A0","LDR divider → A1","Servo signal → D9","Servo supply → suitable 5V","Common GND"],
working:"Rain detect zalyas window model close karto; rain nasel ani light purasa asel tar open karto.",
code:`#include <Servo.h>
Servo win;
void setup(){win.attach(9);}
void loop(){
 int rain=analogRead(A0),light=analogRead(A1);
 if(rain<500)win.write(0);
 else if(light>500)win.write(90);
 delay(500);
}`
},
{
id:175,name:"Arduino Digital Thermostat LCD",category:"Displays",level:"Intermediate",
components:["Arduino UNO","LM35","16x2 LCD I2C"],
wiring:["LM35 OUT → A0","LCD SDA → A4","LCD SCL → A5","All GND common","VCC → rated supply"],
working:"Temperature LCD var show karto ani threshold status display karto.",
code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
void setup(){lcd.init();lcd.backlight();}
void loop(){
 float t=analogRead(A0)*(5.0/1023.0)*100;
 lcd.setCursor(0,0);lcd.print("Temp:");lcd.print(t);lcd.print(" C ");
 lcd.setCursor(0,1);lcd.print(t>30?"Warm":"Normal");
 lcd.print("        ");
 delay(1000);
}`
},
{
id:176,name:"Arduino Traffic Density Model",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","2 IR sensor modules","Red LED","Green LED","2 resistors"],
wiring:["Sensor 1 OUT → D2","Sensor 2 OUT → D3","Red LED → D6 through resistor","Green LED → D7 through resistor","Common GND"],
working:"Don sensor readings compare karun model lane busy status LEDs var dakhavto.",
code:`const int s1=2,s2=3,red=6,green=7;
void setup(){
 pinMode(s1,INPUT);pinMode(s2,INPUT);
 pinMode(red,OUTPUT);pinMode(green,OUTPUT);
}
void loop(){
 bool busy=(digitalRead(s1)==LOW||digitalRead(s2)==LOW);
 digitalWrite(red,busy);digitalWrite(green,!busy);
 delay(100);
}`
},
{
id:177,name:"Arduino Automatic Stair Light Model",category:"Automation",level:"Beginner",
components:["Arduino UNO","2 PIR sensors","LED"],
wiring:["Bottom PIR OUT → D2","Top PIR OUT → D3","LED → D6 through resistor","VCC/GND common"],
working:"Don PIR sensors paiki ek movement detect kelyas stair model LED kahi vel on hote.",
code:`const int p1=2,p2=3,led=6;
unsigned long untilTime=0;
void setup(){pinMode(p1,INPUT);pinMode(p2,INPUT);pinMode(led,OUTPUT);}
void loop(){
 if(digitalRead(p1)||digitalRead(p2))untilTime=millis()+5000;
 digitalWrite(led,millis()<untilTime);
}`
},
{
id:178,name:"Arduino Stepper Position Demo",category:"Motors",level:"Intermediate",
components:["Arduino UNO","28BYJ-48 stepper","ULN2003","Potentiometer"],
wiring:["IN1 → D8","IN2 → D9","IN3 → D10","IN4 → D11","Pot middle → A0","Driver supply → rated input"],
working:"Potentiometer reading nusar motor target position step-by-step update karto.",
code:`#include <Stepper.h>
Stepper motor(2048,8,10,9,11);
long current=0;
void setup(){motor.setSpeed(8);}
void loop(){
 long target=map(analogRead(A0),0,1023,0,1024);
 long delta=target-current;
 if(delta!=0){motor.step(delta);current=target;}
}`
},
{
id:179,name:"Arduino Digital Compass Serial Monitor",category:"Sensors",level:"Intermediate",
components:["Arduino UNO","QMC5883L or HMC5883L module"],
wiring:["SDA → A4","SCL → A5","Power → module rated supply","GND → GND"],
working:"Compass module I2C sensor values serial monitor var read karto. Chip address ani register map module nusar vegla asu shakto.",
code:`#include <Wire.h>
void setup(){Wire.begin();Serial.begin(9600);}
void loop(){
 Wire.beginTransmission(0x0D);
 Wire.write(0x00);
 Wire.endTransmission();
 Wire.requestFrom(0x0D,6);
 if(Wire.available()==6){
  int x=(int16_t)(Wire.read()|(Wire.read()<<8));
  int y=(int16_t)(Wire.read()|(Wire.read()<<8));
  int z=(int16_t)(Wire.read()|(Wire.read()<<8));
  Serial.print(x);Serial.print(",");
  Serial.print(y);Serial.print(",");
  Serial.println(z);
 }
 delay(300);
}`
},
{
id:180,name:"Arduino GPS Serial Monitor",category:"GPS",level:"Intermediate",
components:["Arduino UNO","NEO-6M GPS module"],
wiring:["GPS TX → D4","GPS RX optional → D3 through level shifting if needed","VCC → module rated supply","GND → GND"],
working:"GPS NMEA raw data serial monitor var display karto. Location decode sathi GPS parsing library lagel.",
code:`#include <SoftwareSerial.h>
SoftwareSerial gps(4,3);
void setup(){Serial.begin(9600);gps.begin(9600);}
void loop(){
 while(gps.available()){
  Serial.write(gps.read());
 }
}`
},
{
id:181,name:"Arduino Smart Room Monitor",category:"Sensors",level:"Intermediate",
components:["Arduino UNO","DHT11","LDR","PIR sensor"],
wiring:["DHT DATA → D2","PIR OUT → D3","LDR divider output → A0","VCC/GND common"],
working:"Room temperature, humidity, light ani motion events Serial Monitor var dakhavto.",
code:`#include <DHT.h>
#define DHTPIN 2
#define DHTTYPE DHT11
DHT dht(DHTPIN,DHTTYPE);
void setup(){Serial.begin(9600);dht.begin();pinMode(3,INPUT);}
void loop(){
 float t=dht.readTemperature(),h=dht.readHumidity();
 Serial.print("Temp:");Serial.print(t);
 Serial.print(" Humidity:");Serial.print(h);
 Serial.print(" Light:");Serial.print(analogRead(A0));
 Serial.print(" Motion:");Serial.println(digitalRead(3));
 delay(2000);
}`
},
{
id:182,name:"Arduino Smart Locker Servo Demo",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","4x4 keypad","Servo motor"],
wiring:["Keypad rows → D9,D8,D7,D6","Columns → D5,D4,D3,D2","Servo signal → D10","Servo supply → suitable 5V","Common GND"],
working:"Demo PIN 1234 enter kelyas servo latch model open karto. हा वास्तविक सुरक्षा lock नाही.",
code:`#include <Keypad.h>
#include <Servo.h>
const byte R=4,C=4;
char keys[R][C]={{'1','2','3','A'},{'4','5','6','B'},{'7','8','9','C'},{'*','0','#','D'}};
byte rp[R]={9,8,7,6},cp[C]={5,4,3,2};
Keypad kp=Keypad(makeKeymap(keys),rp,cp,R,C);
Servo lockServo;
String pin="";
void setup(){lockServo.attach(10);lockServo.write(0);}
void loop(){
 char k=kp.getKey();
 if(k){
  if(k=='#'){
   if(pin=="1234")lockServo.write(90);
   else lockServo.write(0);
   pin="";
  }else if(k=='*')pin="";
  else if(pin.length()<4)pin+=k;
 }
}`
},
{
id:183,name:"Arduino Automatic Fan Speed Demo",category:"Motors",level:"Intermediate",
components:["Arduino UNO","Potentiometer","DC fan driver module"],
wiring:["Pot middle → A0","Pot ends → 5V/GND","Driver PWM input → D5","Fan → rated external supply","Common GND"],
working:"Potentiometer reading PWM driver control karto. Fan la Arduino pin var direct jodu naye.",
code:`const int pot=A0,pwm=5;
void setup(){pinMode(pwm,OUTPUT);}
void loop(){
 int v=analogRead(pot);
 analogWrite(pwm,map(v,0,1023,0,255));
 delay(20);
}`
},
{
id:184,name:"Arduino LED Matrix Message",category:"Displays",level:"Intermediate",
components:["Arduino UNO","MAX7219 8x8 LED matrix"],
wiring:["DIN → D11","CLK → D13","CS → D10","VCC → 5V","GND → GND"],
working:"MAX7219 matrix var scrolling text display karto. MD_MAX72XX ani MD_Parola libraries lagtat.",
code:`#include <MD_Parola.h>
#include <MD_MAX72xx.h>
#include <SPI.h>
#define HARDWARE_TYPE MD_MAX72XX::FC16_HW
#define MAX_DEVICES 1
#define CS_PIN 10
MD_Parola p(HARDWARE_TYPE,CS_PIN,MAX_DEVICES);
void setup(){p.begin();p.setIntensity(3);p.displayText("ROBO",PA_CENTER,80,0,PA_SCROLL_LEFT,PA_SCROLL_LEFT);}
void loop(){if(p.displayAnimate())p.displayReset();}`
},
{
id:185,name:"Arduino RFID LED Status",category:"Security Demo",level:"Intermediate",
components:["Arduino UNO","MFRC522 RFID","LED"],
wiring:["SS → D10","SCK → D13","MOSI → D11","MISO → D12","RST → D9","3.3V → RFID module","LED → D6 through resistor","GND common"],
working:"Card scan zalyavar indicator LED briefly on hoto.",
code:`#include <SPI.h>
#include <MFRC522.h>
MFRC522 r(10,9);
void setup(){SPI.begin();r.PCD_Init();pinMode(6,OUTPUT);}
void loop(){
 if(!r.PICC_IsNewCardPresent()||!r.PICC_ReadCardSerial())return;
 digitalWrite(6,HIGH);delay(500);digitalWrite(6,LOW);
 r.PICC_HaltA();
}`
},
{
id:186,name:"Arduino Smart Light with Timer",category:"Automation",level:"Beginner",
components:["Arduino UNO","LDR","LED"],
wiring:["LDR divider output → A0","LED → D6 through resistor"],
working:"Andhar asel tar LED timer pramane on/off hote.",
code:`unsigned long last=0;
bool state=false;
void setup(){pinMode(6,OUTPUT);}
void loop(){
 if(analogRead(A0)<400){
  if(millis()-last>3000){state=!state;last=millis();}
  digitalWrite(6,state);
 }else{digitalWrite(6,LOW);state=false;}
}`
},
{
id:187,name:"Arduino Smart Dustbin LCD",category:"Displays",level:"Intermediate",
components:["Arduino UNO","HC-SR04","16x2 LCD I2C"],
wiring:["TRIG → D9","ECHO → D10","LCD SDA → A4","LCD SCL → A5","VCC/GND common"],
working:"Dustbin fill distance LCD var display karto.",
code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
void setup(){pinMode(9,OUTPUT);pinMode(10,INPUT);lcd.init();lcd.backlight();}
void loop(){
 digitalWrite(9,LOW);delayMicroseconds(2);
 digitalWrite(9,HIGH);delayMicroseconds(10);digitalWrite(9,LOW);
 long t=pulseIn(10,HIGH,30000);
 float d=t*0.0343/2;
 lcd.setCursor(0,0);lcd.print("Fill distance:");
 lcd.setCursor(0,1);
 if(t==0)lcd.print("No reading");
 else{lcd.print(d);lcd.print(" cm     ");}
 delay(300);
}`
},
{
id:188,name:"Arduino Temperature LED Bar",category:"Sensors",level:"Beginner",
components:["Arduino UNO","LM35","3 LEDs","3 resistors"],
wiring:["LM35 OUT → A0","LEDs → D5,D6,D7 through resistors","LM35 VCC → 5V","GND common"],
working:"Temperature range nusar LED indicators light hotat.",
code:`const int leds[]={5,6,7};
void setup(){for(int i=0;i<3;i++)pinMode(leds[i],OUTPUT);}
void loop(){
 float t=analogRead(A0)*(5.0/1023.0)*100;
 digitalWrite(5,t>=20);
 digitalWrite(6,t>=25);
 digitalWrite(7,t>=30);
 delay(500);
}`
},
{
id:189,name:"Arduino Digital Stopwatch Button",category:"Games",level:"Beginner",
components:["Arduino UNO","2 push buttons","Serial Monitor"],
wiring:["Start/stop button → D2 and GND","Reset button → D3 and GND"],
working:"Start/stop ani reset buttons vaprun elapsed time Serial Monitor var display hoto.",
code:`const int startBtn=2,resetBtn=3;
bool running=false;
unsigned long start=0,elapsed=0;
int ls=HIGH,lr=HIGH;
void setup(){
 pinMode(startBtn,INPUT_PULLUP);pinMode(resetBtn,INPUT_PULLUP);
 Serial.begin(9600);
}
void loop(){
 int s=digitalRead(startBtn),r=digitalRead(resetBtn);
 if(ls==HIGH&&s==LOW){
  if(!running){start=millis();running=true;}
  else{elapsed+=millis()-start;running=false;}
 }
 if(lr==HIGH&&r==LOW){running=false;elapsed=0;}
 unsigned long total=elapsed+(running?millis()-start:0);
 Serial.println(total/1000);
 ls=s;lr=r;delay(100);
}`
},
{
id:190,name:"Arduino Stepper Button Counter",category:"Motors",level:"Intermediate",
components:["Arduino UNO","28BYJ-48","ULN2003","Push button"],
wiring:["IN1 → D8","IN2 → D9","IN3 → D10","IN4 → D11","Button → D2 and GND","Driver supply → rated supply"],
working:"Each button press stepper motor la fixed steps move karto.",
code:`#include <Stepper.h>
Stepper m(2048,8,10,9,11);
const int btn=2;
int last=HIGH;
void setup(){m.setSpeed(8);pinMode(btn,INPUT_PULLUP);}
void loop(){
 int n=digitalRead(btn);
 if(last==HIGH&&n==LOW){m.step(256);delay(200);}
 last=n;
}`
},
{
id:191,name:"Arduino Automatic Pet Door Model",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","PIR sensor","Servo motor"],
wiring:["PIR OUT → D2","Servo signal → D9","Servo supply → suitable 5V","Common GND"],
working:"PIR movement event detect kelyavar servo door model kahi vel open karto.",
code:`#include <Servo.h>
Servo door;
void setup(){pinMode(2,INPUT);door.attach(9);door.write(0);}
void loop(){
 if(digitalRead(2)==HIGH){door.write(90);delay(3000);door.write(0);}
 delay(100);
}`
},
{
id:192,name:"Arduino Smart Greenhouse Monitor",category:"IoT",level:"Intermediate",
components:["Arduino UNO","DHT11","Soil moisture sensor","LDR"],
wiring:["DHT DATA → D2","Soil AO → A0","LDR divider output → A1","VCC/GND common"],
working:"Greenhouse temperature, humidity, soil ani light readings Serial Monitor var dakhavto.",
code:`#include <DHT.h>
#define DHTPIN 2
#define DHTTYPE DHT11
DHT dht(DHTPIN,DHTTYPE);
void setup(){Serial.begin(9600);dht.begin();}
void loop(){
 Serial.print("Soil: ");Serial.print(analogRead(A0));
 Serial.print(" Light: ");Serial.print(analogRead(A1));
 Serial.print(" Temp: ");Serial.print(dht.readTemperature());
 Serial.print(" Humidity: ");Serial.println(dht.readHumidity());
 delay(2000);
}`
},
{
id:193,name:"Arduino Obstacle Avoiding Robot Demo",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","HC-SR04","L298N","2 DC motors"],
wiring:["TRIG → D11","ECHO → D12","ENA → D5","IN1 → D7","IN2 → D8","ENB → D6","IN3 → D9","IN4 → D10","Motors → L298N outputs","Common GND"],
working:"Ultrasonic sensor obstacle distance check karto. Obstacle samor asel tar robot stop karun turn command deto. Wheels ground var thevnyapurvi stand var test kara.",
code:`const int trig=11,echo=12;
const int enA=5,a=7,b=8,enB=6,c=9,d=10;
void setup(){
 pinMode(trig,OUTPUT);pinMode(echo,INPUT);
 pinMode(enA,OUTPUT);pinMode(enB,OUTPUT);
 pinMode(a,OUTPUT);pinMode(b,OUTPUT);pinMode(c,OUTPUT);pinMode(d,OUTPUT);
}
long dist(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 return t? t*0.0343/2:999;
}
void forward(){
 digitalWrite(a,HIGH);digitalWrite(b,LOW);
 digitalWrite(c,HIGH);digitalWrite(d,LOW);
 analogWrite(enA,110);analogWrite(enB,110);
}
void stopCar(){analogWrite(enA,0);analogWrite(enB,0);}
void turn(){
 digitalWrite(a,HIGH);digitalWrite(b,LOW);
 digitalWrite(c,LOW);digitalWrite(d,HIGH);
 analogWrite(enA,110);analogWrite(enB,110);
}
void loop(){
 if(dist()<25){stopCar();delay(300);turn();delay(500);stopCar();}
 else forward();
 delay(50);
}`
},
{
id:194,name:"Arduino Smart Energy Monitor Demo",category:"Electronics",level:"Intermediate",
components:["Arduino UNO","Analog voltage sensor module","Serial Monitor"],
wiring:["Voltage sensor output → A0","Sensor VCC → rated supply","GND → GND"],
working:"Voltage module output analog reading monitor karto. Ha voltage-only demo aahe, mains power meter nahi.",
code:`void setup(){Serial.begin(9600);}
void loop(){
 int raw=analogRead(A0);
 float v=raw*(5.0/1023.0);
 Serial.print("Sensor output voltage: ");
 Serial.println(v);
 delay(1000);
}`
},
{
id:195,name:"Arduino Automatic Night Alarm",category:"Automation",level:"Beginner",
components:["Arduino UNO","LDR","Buzzer"],
wiring:["LDR divider output → A0","Buzzer + → D8","Buzzer - → GND"],
working:"Andhar zalyavar buzzer short alert deto.",
code:`const int bz=8;
void setup(){pinMode(bz,OUTPUT);}
void loop(){
 if(analogRead(A0)<350)tone(bz,700,150);
 else noTone(bz);
 delay(250);
}`
},
{
id:196,name:"Arduino Multi LED Pattern Controller",category:"LED",level:"Beginner",
components:["Arduino UNO","6 LEDs","6 resistors"],
wiring:["LED anodes → D2,D3,D4,D5,D6,D7 through resistors","All cathodes → GND"],
working:"Six LEDs forward ani reverse running pattern display kartat.",
code:`const int leds[]={2,3,4,5,6,7};
void setup(){for(int i=0;i<6;i++)pinMode(leds[i],OUTPUT);}
void loop(){
 for(int i=0;i<6;i++){digitalWrite(leds[i],HIGH);delay(150);digitalWrite(leds[i],LOW);}
 for(int i=4;i>0;i--){digitalWrite(leds[i],HIGH);delay(150);digitalWrite(leds[i],LOW);}
}`
},
{
id:197,name:"Arduino Dual Ultrasonic Monitor",category:"Sensors",level:"Intermediate",
components:["Arduino UNO","2 HC-SR04 sensors"],
wiring:["Front TRIG → D11","Front ECHO → D12","Rear TRIG → A2","Rear ECHO → A3","VCC → 5V","GND → GND"],
working:"Don ultrasonic sensors alternate trigger karun front ani rear distance Serial Monitor var dakhavtat.",
code:`const int ft=11,fe=12,rt=A2,re=A3;
long readSensor(int trig,int echo){
 digitalWrite(trig,LOW);delayMicroseconds(3);
 digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 return t? t*0.0343/2:-1;
}
void setup(){
 pinMode(ft,OUTPUT);pinMode(fe,INPUT);
 pinMode(rt,OUTPUT);pinMode(re,INPUT);
 Serial.begin(9600);
}
void loop(){
 Serial.print("Front: ");Serial.print(readSensor(ft,fe));
 Serial.print(" cm Rear: ");Serial.println(readSensor(rt,re));
 delay(100);
}`
},
{
id:198,name:"Arduino Smart Home Status Panel",category:"IoT",level:"Intermediate",
components:["Arduino UNO","PIR sensor","LDR","DHT11","16x2 LCD I2C"],
wiring:["PIR OUT → D2","DHT DATA → D3","LDR divider → A0","LCD SDA → A4","LCD SCL → A5","Common GND"],
working:"Room movement, light ani temperature LCD var status show karto.",
code:`#include <DHT.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#define DHTPIN 3
#define DHTTYPE DHT11
DHT dht(DHTPIN,DHTTYPE);
LiquidCrystal_I2C lcd(0x27,16,2);
void setup(){
 pinMode(2,INPUT);dht.begin();lcd.init();lcd.backlight();
}
void loop(){
 float t=dht.readTemperature();
 int light=analogRead(A0);
 lcd.setCursor(0,0);lcd.print("T:");
 if(isnan(t))lcd.print("--");else lcd.print(t);
 lcd.print(" L:");lcd.print(light);
 lcd.setCursor(0,1);
 lcd.print(digitalRead(2)?"Motion":"No motion");
 lcd.print("       ");
 delay(1000);
}`
},
{
id:199,name:"Arduino Mini Robot Arm Demo",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","2 servo motors","2 potentiometers"],
wiring:["Pot 1 middle → A0","Pot 2 middle → A1","Servo 1 signal → D9","Servo 2 signal → D10","Servo supply → suitable 5V","Common GND"],
working:"Don potentiometers don servo joints control kartat. Small lightweight model arm vapra.",
code:`#include <Servo.h>
Servo base,arm;
void setup(){base.attach(9);arm.attach(10);}
void loop(){
 base.write(map(analogRead(A0),0,1023,0,180));
 arm.write(map(analogRead(A1),0,1023,20,160));
 delay(20);
}`
},
{
id:200,name:"ROBO WORLD Ultimate Sensor Dashboard",category:"Robotics",level:"Intermediate",
components:["Arduino UNO","HC-SR04","DHT11","LDR","PIR sensor","Buzzer"],
wiring:["HC-SR04 TRIG → D11","ECHO → D12","DHT DATA → D3","LDR divider → A0","PIR OUT → D2","Buzzer + → D8","Common GND"],
working:"Distance, temperature, humidity, light ani motion readings ekatra Serial Monitor var show karto. Distance kami asel tar buzzer alert deto.",
code:`#include <DHT.h>
#define DHTPIN 3
#define DHTTYPE DHT11
DHT dht(DHTPIN,DHTTYPE);
const int trig=11,echo=12,pir=2,bz=8;
void setup(){
 Serial.begin(9600);dht.begin();
 pinMode(trig,OUTPUT);pinMode(echo,INPUT);
 pinMode(pir,INPUT);pinMode(bz,OUTPUT);
}
void loop(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
 long t=pulseIn(echo,HIGH,30000);
 float d=t? t*0.0343/2:-1;
 float temp=dht.readTemperature(),hum=dht.readHumidity();
 int light=analogRead(A0),motion=digitalRead(pir);
 Serial.print("Distance: ");Serial.print(d);
 Serial.print(" cm | Temp: ");Serial.print(temp);
 Serial.print(" C | Humidity: ");Serial.print(hum);
 Serial.print(" | Light: ");Serial.print(light);
 Serial.print(" | Motion: ");Serial.println(motion);
 if(t>0&&d<15)tone(bz,1000);else noTone(bz);
 delay(1000);
}`
}
);

if (typeof renderProjects === "function") {
  renderProjects();
}

projects.push(
{
id:201,name:"ESP32 WiFi LED Control",category:"ESP32 IoT",level:"Beginner",
components:["ESP32 DevKit","LED","220Ω resistor"],
wiring:["LED anode → GPIO 2 through resistor","LED cathode → GND"],
working:"ESP32 WiFi access point tayar karto. Browser madhun LED control karta yete.",
code:`#include <WiFi.h>
#include <WebServer.h>
WebServer server(80);
const char* ssid="ROBO-ESP32";
const char* pass="12345678";
void setup(){
 pinMode(2,OUTPUT);
 WiFi.softAP(ssid,pass);
 server.on("/",[]{server.send(200,"text/html","<a href='/on'>ON</a> <a href='/off'>OFF</a>");});
 server.on("/on",[]{digitalWrite(2,HIGH);server.send(200,"text/plain","LED ON");});
 server.on("/off",[]{digitalWrite(2,LOW);server.send(200,"text/plain","LED OFF");});
 server.begin();
}
void loop(){server.handleClient();}`
},
{
id:202,name:"ESP32 Bluetooth LED Control",category:"ESP32 IoT",level:"Beginner",
components:["ESP32 DevKit","LED","220Ω resistor"],
wiring:["LED anode → GPIO 2 through resistor","LED cathode → GND"],
working:"Bluetooth Serial command 1 LED on ani 0 LED off karto.",
code:`#include "BluetoothSerial.h"
BluetoothSerial BT;
void setup(){pinMode(2,OUTPUT);BT.begin("ROBO-ESP32");}
void loop(){
 if(BT.available()){
  char c=BT.read();
  if(c=='1')digitalWrite(2,HIGH);
  if(c=='0')digitalWrite(2,LOW);
 }
}`
},
{
id:203,name:"ESP32 Temperature Monitor",category:"ESP32 Sensors",level:"Beginner",
components:["ESP32","LM35 sensor"],
wiring:["LM35 OUT → GPIO 34","VCC → sensor rated supply","GND → GND"],
working:"Analog temperature reading Serial Monitor var display karto. ADC calibration nusar value adjust kara.",
code:`void setup(){Serial.begin(115200);}
void loop(){
 float v=analogRead(34)*(3.3/4095.0);
 float t=v*100;
 Serial.print("Temperature C: ");
 Serial.println(t);
 delay(1000);
}`
},
{
id:204,name:"ESP32 DHT11 Weather Station",category:"ESP32 IoT",level:"Beginner",
components:["ESP32","DHT11"],
wiring:["DHT DATA → GPIO 4","VCC → rated supply","GND → GND"],
working:"Temperature ani humidity read karto. DHT sensor library lagte.",
code:`#include <DHT.h>
#define DHTPIN 4
#define DHTTYPE DHT11
DHT dht(DHTPIN,DHTTYPE);
void setup(){Serial.begin(115200);dht.begin();}
void loop(){
 Serial.print("Temp: ");Serial.println(dht.readTemperature());
 Serial.print("Humidity: ");Serial.println(dht.readHumidity());
 delay(2000);
}`
},
{
id:205,name:"ESP32 Ultrasonic Distance Meter",category:"ESP32 Sensors",level:"Beginner",
components:["ESP32","HC-SR04"],
wiring:["TRIG → GPIO 5","ECHO → GPIO 18 through voltage divider","VCC → 5V","GND → GND"],
working:"Ultrasonic echo time vaprun distance calculate karto. HC-SR04 echo 5V asu shakto, ESP32 input la direct deu naye.",
code:`const int trig=5,echoPin=18;
void setup(){Serial.begin(115200);pinMode(trig,OUTPUT);pinMode(echoPin,INPUT);}
void loop(){
 digitalWrite(trig,LOW);delayMicroseconds(2);
 digitalWrite(trig,HIGH);delayMicroseconds(10);digitalWrite(trig,LOW);
 long t=pulseIn(echoPin,HIGH,30000);
 Serial.println(t? t*0.0343/2:-1);
 delay(300);
}`
},
{
id:206,name:"ESP32 PIR Motion Alert",category:"ESP32 Sensors",level:"Beginner",
components:["ESP32","PIR sensor","LED"],
wiring:["PIR OUT → GPIO 27","LED → GPIO 2 through resistor","GND common","Check PIR output voltage compatibility"],
working:"Movement detect zalyavar LED on hoto.",
code:`void setup(){pinMode(27,INPUT);pinMode(2,OUTPUT);Serial.begin(115200);}
void loop(){
 bool m=digitalRead(27);
 digitalWrite(2,m);
 if(m)Serial.println("Motion detected");
 delay(100);
}`
},
{
id:207,name:"ESP32 LDR Light Monitor",category:"ESP32 Sensors",level:"Beginner",
components:["ESP32","LDR","10kΩ resistor"],
wiring:["LDR and resistor voltage divider midpoint → GPIO 34","Divider supply → 3.3V","GND → GND"],
working:"Light intensity analog reading monitor karto.",
code:`void setup(){Serial.begin(115200);}
void loop(){
 Serial.println(analogRead(34));
 delay(300);
}`
},
{
id:208,name:"ESP32 OLED Dashboard",category:"ESP32 Displays",level:"Intermediate",
components:["ESP32","SSD1306 OLED I2C"],
wiring:["SDA → GPIO 21","SCL → GPIO 22","VCC → 3.3V","GND → GND"],
working:"OLED screen var ROBO WORLD dashboard title display karto.",
code:`#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
Adafruit_SSD1306 d(128,64,&Wire,-1);
void setup(){
 Wire.begin(21,22);
 d.begin(SSD1306_SWITCHCAPVCC,0x3C);
 d.clearDisplay();d.setTextColor(SSD1306_WHITE);
 d.setTextSize(2);d.setCursor(0,10);
 d.println("ROBO");d.println("WORLD");
 d.display();
}
void loop(){}`
},
{
id:209,name:"ESP32 Servo Control",category:"ESP32 Robotics",level:"Beginner",
components:["ESP32","Servo motor"],
wiring:["Servo signal → GPIO 18","Servo power → suitable external 5V supply","Servo GND and ESP32 GND common"],
working:"Servo motor 0, 90 ani 180 degree positions la move hoto.",
code:`#include <ESP32Servo.h>
Servo s;
void setup(){s.attach(18);}
void loop(){
 s.write(0);delay(1000);
 s.write(90);delay(1000);
 s.write(180);delay(1000);
}`
},
{
id:210,name:"ESP32 WiFi Access Point",category:"ESP32 IoT",level:"Beginner",
components:["ESP32 DevKit"],
wiring:["No external wiring required"],
working:"ESP32 swatacha WiFi access point create karto.",
code:`#include <WiFi.h>
void setup(){
 Serial.begin(115200);
 WiFi.softAP("ROBO-HOTSPOT","12345678");
 Serial.println(WiFi.softAPIP());
}
void loop(){}`
},
{
id:211,name:"ESP32 Web Temperature Dashboard",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","DHT11"],
wiring:["DHT DATA → GPIO 4","VCC/GND → rated supply"],
working:"Browser page var live temperature ani humidity display hote.",
code:`#include <WiFi.h>
#include <WebServer.h>
#include <DHT.h>
#define DHTPIN 4
DHT dht(DHTPIN,DHT11);
WebServer server(80);
const char* ssid="YOUR_WIFI";
const char* password="YOUR_PASSWORD";
void setup(){
 Serial.begin(115200);dht.begin();
 WiFi.begin(ssid,password);
 while(WiFi.status()!=WL_CONNECTED)delay(300);
 server.on("/",[]{
  String s="Temperature: "+String(dht.readTemperature())+" C";
  s+="<br>Humidity: "+String(dht.readHumidity())+" %";
  server.send(200,"text/html",s);
 });
 server.begin();
}
void loop(){server.handleClient();}`
},
{
id:212,name:"ESP32 Touch Sensor LED",category:"ESP32 Sensors",level:"Beginner",
components:["ESP32","LED"],
wiring:["LED → GPIO 2 through resistor","Touch pad → GPIO 4"],
working:"ESP32 capacitive touch input detect karun LED toggle karto.",
code:`bool state=false;int last=0;
void setup(){pinMode(2,OUTPUT);}
void loop(){
 int v=touchRead(4);
 if(v<30&&last==0){state=!state;digitalWrite(2,state);last=1;}
 if(v>40)last=0;
 delay(50);
}`
},
{
id:213,name:"ESP32 RGB LED Controller",category:"ESP32 Electronics",level:"Beginner",
components:["ESP32","RGB LED","3 resistors"],
wiring:["R → GPIO 25 through resistor","G → GPIO 26 through resistor","B → GPIO 27 through resistor","Common pin according to LED type"],
working:"RGB LED red, green ani blue colors show karto.",
code:`const int r=25,g=26,b=27;
void setup(){pinMode(r,OUTPUT);pinMode(g,OUTPUT);pinMode(b,OUTPUT);}
void loop(){
 digitalWrite(r,HIGH);digitalWrite(g,LOW);digitalWrite(b,LOW);delay(700);
 digitalWrite(r,LOW);digitalWrite(g,HIGH);digitalWrite(b,LOW);delay(700);
 digitalWrite(r,LOW);digitalWrite(g,LOW);digitalWrite(b,HIGH);delay(700);
}`
},
{
id:214,name:"ESP32 Buzzer Melody",category:"ESP32 Electronics",level:"Beginner",
components:["ESP32","Passive buzzer"],
wiring:["Buzzer + → GPIO 25","Buzzer - → GND"],
working:"Buzzer different frequency tones play karto.",
code:`const int bz=25;
void setup(){}
void loop(){
 ledcAttach(bz,1000,8);
 ledcWriteTone(bz,500);delay(300);
 ledcWriteTone(bz,800);delay(300);
 ledcWriteTone(bz,1200);delay(300);
 ledcWriteTone(bz,0);delay(500);
}`
},
{
id:215,name:"ESP32 Soil Moisture Monitor",category:"ESP32 Sensors",level:"Beginner",
components:["ESP32","Capacitive soil moisture sensor"],
wiring:["Sensor AO → GPIO 34","VCC → sensor rated supply","GND → GND"],
working:"Soil sensor analog reading serial monitor var display karto.",
code:`void setup(){Serial.begin(115200);}
void loop(){
 int v=analogRead(34);
 Serial.print("Soil reading: ");
 Serial.println(v);
 delay(1000);
}`
},
{
id:216,name:"ESP32 Rain Sensor",category:"ESP32 Sensors",level:"Beginner",
components:["ESP32","Rain sensor module"],
wiring:["AO → GPIO 34","VCC → module rated supply","GND → GND"],
working:"Rain sensor analog reading monitor karto.",
code:`void setup(){Serial.begin(115200);}
void loop(){
 int rain=analogRead(34);
 Serial.println(rain);
 delay(500);
}`
},
{
id:217,name:"ESP32 Web LED Switch",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","LED","220Ω resistor"],
wiring:["LED → GPIO 2 through resistor"],
working:"Same WiFi network var browser madhun LED ON/OFF control karta yete.",
code:`#include <WiFi.h>
#include <WebServer.h>
WebServer s(80);
const char* ssid="YOUR_WIFI";
const char* pass="YOUR_PASSWORD";
void setup(){
 pinMode(2,OUTPUT);WiFi.begin(ssid,pass);
 while(WiFi.status()!=WL_CONNECTED)delay(300);
 s.on("/",[]{s.send(200,"text/html","<a href='/on'>ON</a> <a href='/off'>OFF</a>");});
 s.on("/on",[]{digitalWrite(2,HIGH);s.send(200,"text/plain","ON");});
 s.on("/off",[]{digitalWrite(2,LOW);s.send(200,"text/plain","OFF");});
 s.begin();Serial.begin(115200);Serial.println(WiFi.localIP());
}
void loop(){s.handleClient();}`
},
{
id:218,name:"ESP32 IR Remote Receiver",category:"ESP32 Sensors",level:"Intermediate",
components:["ESP32","IR receiver module"],
wiring:["IR OUT → GPIO 15","VCC → module rated supply","GND → GND"],
working:"IR remote received signal Serial Monitor var show karto. IRremote library lagte.",
code:`#include <IRremote.hpp>
void setup(){Serial.begin(115200);IrReceiver.begin(15,ENABLE_LED_FEEDBACK);}
void loop(){
 if(IrReceiver.decode()){
  Serial.println(IrReceiver.decodedIRData.decodedRawData,HEX);
  IrReceiver.resume();
 }
}`
},
{
id:219,name:"ESP32 Hall Sensor Monitor",category:"ESP32 Sensors",level:"Beginner",
components:["ESP32 DevKit"],
wiring:["No external wiring required; onboard Hall sensor availability depends on ESP32 chip"],
working:"Supported classic ESP32 chip var internal Hall sensor value read karto.",
code:`void setup(){Serial.begin(115200);}
void loop(){
 #if CONFIG_IDF_TARGET_ESP32
 Serial.println(hallRead());
 #else
 Serial.println("Hall sensor unavailable on this chip");
 #endif
 delay(500);
}`
},
{
id:220,name:"ESP32 RGB PWM Dimmer",category:"ESP32 Electronics",level:"Intermediate",
components:["ESP32","RGB LED","3 resistors"],
wiring:["R → GPIO 25","G → GPIO 26","B → GPIO 27","Each color through resistor"],
working:"PWM duty cycle vaprun RGB LED brightness change karto.",
code:`const int pins[]={25,26,27};
void setup(){for(int p:pins)pinMode(p,OUTPUT);}
void loop(){
 for(int v=0;v<=255;v++){
  for(int p:pins)analogWrite(p,v);
  delay(10);
 }
 for(int v=255;v>=0;v--){
  for(int p:pins)analogWrite(p,v);
  delay(10);
 }
}`
},
{
id:221,name:"ESP32 GPS Serial Reader",category:"ESP32 GPS",level:"Intermediate",
components:["ESP32","NEO-6M GPS"],
wiring:["GPS TX → GPIO 16","GPS RX optional → GPIO 17","VCC/GND → module rated supply"],
working:"GPS NMEA data Serial Monitor var print karto.",
code:`HardwareSerial gps(2);
void setup(){Serial.begin(115200);gps.begin(9600,SERIAL_8N1,16,17);}
void loop(){while(gps.available())Serial.write(gps.read());}`
},
{
id:222,name:"ESP32 OLED Clock Interface",category:"ESP32 Displays",level:"Intermediate",
components:["ESP32","SSD1306 OLED"],
wiring:["SDA → GPIO 21","SCL → GPIO 22","VCC → 3.3V","GND → GND"],
working:"OLED var ESP32 uptime clock display karto.",
code:`#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
Adafruit_SSD1306 d(128,64,&Wire,-1);
void setup(){Wire.begin(21,22);d.begin(SSD1306_SWITCHCAPVCC,0x3C);}
void loop(){
 d.clearDisplay();d.setTextColor(SSD1306_WHITE);
 d.setTextSize(2);d.setCursor(0,15);
 d.print(millis()/1000);d.println(" sec");
 d.display();delay(500);
}`
},
{
id:223,name:"ESP32 Web Servo Control",category:"ESP32 Robotics",level:"Intermediate",
components:["ESP32","Servo motor"],
wiring:["Servo signal → GPIO 18","External suitable 5V servo supply","Common GND"],
working:"Web browser madhun servo angle select karta yeto.",
code:`#include <WiFi.h>
#include <WebServer.h>
#include <ESP32Servo.h>
WebServer s(80);Servo m;
const char* ssid="YOUR_WIFI";const char* pass="YOUR_PASSWORD";
void setup(){
 m.attach(18);WiFi.begin(ssid,pass);
 while(WiFi.status()!=WL_CONNECTED)delay(300);
 s.on("/",[]{s.send(200,"text/html","<a href='/a/0'>0</a> <a href='/a/90'>90</a> <a href='/a/180'>180</a>");});
 s.onNotFound([]{
  String p=s.uri();int a=p.substring(3).toInt();
  m.write(constrain(a,0,180));s.send(200,"text/plain","Servo updated");
 });
 s.begin();Serial.begin(115200);Serial.println(WiFi.localIP());
}
void loop(){s.handleClient();}`
},
{
id:224,name:"ESP32 Two Button Counter",category:"ESP32 Inputs",level:"Beginner",
components:["ESP32","2 push buttons"],
wiring:["Button 1 → GPIO 18 and GND","Button 2 → GPIO 19 and GND"],
working:"Don buttons counter increase ani decrease kartat.",
code:`int count=0,lastA=1,lastB=1;
void setup(){Serial.begin(115200);pinMode(18,INPUT_PULLUP);pinMode(19,INPUT_PULLUP);}
void loop(){
 int a=digitalRead(18),b=digitalRead(19);
 if(lastA&& !a)count++;
 if(lastB&& !b)count--;
 lastA=a;lastB=b;
 Serial.println(count);delay(30);
}`
},
{
id:225,name:"ESP32 Microphone Sound Monitor",category:"ESP32 Sensors",level:"Intermediate",
components:["ESP32","Analog microphone module"],
wiring:["Analog OUT → GPIO 34","VCC/GND → module rated supply"],
working:"Microphone analog signal samples Serial Monitor var show karto. Ha sound-level demo aahe.",
code:`void setup(){Serial.begin(115200);}
void loop(){
 int v=analogRead(34);
 Serial.println(v);
 delay(20);
}`
},
{
id:226,name:"ESP32 WiFi Scanner",category:"ESP32 Networking",level:"Beginner",
components:["ESP32 DevKit"],
wiring:["No external wiring required"],
working:"Nearby WiFi network names ani signal strengths list karto.",
code:`#include <WiFi.h>
void setup(){
 Serial.begin(115200);
 WiFi.mode(WIFI_STA);WiFi.disconnect();delay(100);
 int n=WiFi.scanNetworks();
 for(int i=0;i<n;i++){
  Serial.print(WiFi.SSID(i));
  Serial.print(" RSSI: ");
  Serial.println(WiFi.RSSI(i));
 }
}
void loop(){}`
},
{
id:227,name:"ESP32 NTP Internet Clock",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32 DevKit"],
wiring:["No external wiring required"],
working:"Internet NTP server varun current time gheto.",
code:`#include <WiFi.h>
#include <time.h>
const char* ssid="YOUR_WIFI";
const char* pass="YOUR_PASSWORD";
void setup(){
 Serial.begin(115200);WiFi.begin(ssid,pass);
 while(WiFi.status()!=WL_CONNECTED)delay(300);
 configTime(19800,0,"pool.ntp.org","time.google.com");
}
void loop(){
 struct tm t;
 if(getLocalTime(&t)){
  Serial.printf("%02d:%02d:%02d\\n",t.tm_hour,t.tm_min,t.tm_sec);
 }
 delay(1000);
}`
},
{
id:228,name:"ESP32 MQTT Sensor Publisher",category:"ESP32 IoT",level:"Advanced",
components:["ESP32","WiFi network","MQTT broker"],
wiring:["No external wiring required for WiFi demo"],
working:"ESP32 MQTT broker la sensor reading publish karto. PubSubClient library lagte.",
code:`#include <WiFi.h>
#include <PubSubClient.h>
WiFiClient net;PubSubClient mqtt(net);
const char* ssid="YOUR_WIFI";const char* pass="YOUR_PASSWORD";
void setup(){
 Serial.begin(115200);WiFi.begin(ssid,pass);
 while(WiFi.status()!=WL_CONNECTED)delay(300);
 mqtt.setServer("broker.hivemq.com",1883);
}
void loop(){
 if(!mqtt.connected())mqtt.connect("robo-esp32-demo");
 mqtt.loop();
 int v=analogRead(34);
 char msg[16];snprintf(msg,sizeof(msg),"%d",v);
 mqtt.publish("roboworld/demo/sensor",msg);
 delay(3000);
}`
},
{
id:229,name:"ESP32 BLE Advertiser",category:"ESP32 Networking",level:"Intermediate",
components:["ESP32 DevKit"],
wiring:["No external wiring required"],
working:"ESP32 BLE device name advertise karto. BLE library ESP32 core madhye available aste.",
code:`#include <BLEDevice.h>
#include <BLEServer.h>
void setup(){
 BLEDevice::init("ROBO-WORLD");
 BLEServer *server=BLEDevice::createServer();
 BLEAdvertising *a=BLEDevice::getAdvertising();
 a->start();
}
void loop(){}`
},
{
id:230,name:"ESP32 NeoPixel LED Strip",category:"ESP32 Electronics",level:"Intermediate",
components:["ESP32","WS2812B LED strip"],
wiring:["DIN → GPIO 5 through suitable level shifter if needed","External rated LED supply","Common GND"],
working:"Addressable LED strip sequential colors display karto. Adafruit NeoPixel library lagte.",
code:`#include <Adafruit_NeoPixel.h>
Adafruit_NeoPixel strip(8,5,NEO_GRB+NEO_KHZ800);
void setup(){strip.begin();strip.show();}
void loop(){
 uint32_t c[]={strip.Color(255,0,0),strip.Color(0,255,0),strip.Color(0,0,255)};
 for(int j=0;j<3;j++){
  for(int i=0;i<8;i++)strip.setPixelColor(i,c[j]);
  strip.show();delay(500);
 }
}`
},
{
id:231,name:"ESP32 Web Sensor Dashboard",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","LDR","LED"],
wiring:["LDR divider output → GPIO 34","LED → GPIO 2 through resistor"],
working:"Browser page var live light sensor reading display karto.",
code:`#include <WiFi.h>
#include <WebServer.h>
WebServer s(80);
const char* ssid="YOUR_WIFI";const char* pass="YOUR_PASSWORD";
void setup(){
 pinMode(2,OUTPUT);WiFi.begin(ssid,pass);
 while(WiFi.status()!=WL_CONNECTED)delay(300);
 s.on("/",[]{s.send(200,"text/plain","Light: "+String(analogRead(34)));});
 s.on("/on",[]{digitalWrite(2,HIGH);s.send(200,"text/plain","LED ON");});
 s.on("/off",[]{digitalWrite(2,LOW);s.send(200,"text/plain","LED OFF");});
 s.begin();Serial.begin(115200);Serial.println(WiFi.localIP());
}
void loop(){s.handleClient();}`
},
{
id:232,name:"ESP32 Rain Alert Buzzer",category:"ESP32 Sensors",level:"Beginner",
components:["ESP32","Rain sensor","Buzzer"],
wiring:["Rain AO → GPIO 34","Buzzer + → GPIO 25","Buzzer - → GND"],
working:"Rain sensor threshold cross zalyas buzzer alert karto.",
code:`void setup(){pinMode(25,OUTPUT);Serial.begin(115200);}
void loop(){
 int v=analogRead(34);
 digitalWrite(25,v<1500);
 Serial.println(v);
 delay(300);
}`
},
{
id:233,name:"ESP32 Rotary Encoder Monitor",category:"ESP32 Inputs",level:"Intermediate",
components:["ESP32","Rotary encoder module"],
wiring:["CLK → GPIO 18","DT → GPIO 19","SW → GPIO 21","VCC/GND → module rated supply"],
working:"Encoder rotate kelyavar counter update hoto.",
code:`int last=HIGH,count=0;
void setup(){Serial.begin(115200);pinMode(18,INPUT_PULLUP);pinMode(19,INPUT_PULLUP);}
void loop(){
 int c=digitalRead(18);
 if(last==HIGH&&c==LOW){
  count+=(digitalRead(19)?1:-1);
  Serial.println(count);
 }
 last=c;
}`
},
{
id:234,name:"ESP32 Potentiometer OLED",category:"ESP32 Displays",level:"Intermediate",
components:["ESP32","Potentiometer","SSD1306 OLED"],
wiring:["Pot middle → GPIO 34","OLED SDA → GPIO 21","OLED SCL → GPIO 22","VCC → 3.3V","GND → GND"],
working:"Potentiometer reading OLED var bar ani number ne display karto.",
code:`#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
Adafruit_SSD1306 d(128,64,&Wire,-1);
void setup(){Wire.begin(21,22);d.begin(SSD1306_SWITCHCAPVCC,0x3C);}
void loop(){
 int v=analogRead(34);
 d.clearDisplay();d.setTextColor(SSD1306_WHITE);
 d.setCursor(0,0);d.print("Value: ");d.println(v);
 d.drawRect(0,25,120,12,SSD1306_WHITE);
 d.fillRect(0,25,map(v,0,4095,0,120),12,SSD1306_WHITE);
 d.display();delay(100);
}`
},
{
id:235,name:"ESP32 Door Open Monitor",category:"ESP32 Sensors",level:"Beginner",
components:["ESP32","Magnetic reed switch","LED"],
wiring:["Reed switch → GPIO 18 and GND","LED → GPIO 2 through resistor"],
working:"Door open/closed state detect karun LED ani Serial Monitor status show karto.",
code:`void setup(){pinMode(18,INPUT_PULLUP);pinMode(2,OUTPUT);Serial.begin(115200);}
void loop(){
 bool open=digitalRead(18)==HIGH;
 digitalWrite(2,open);
 Serial.println(open?"Door open":"Door closed");
 delay(200);
}`
},
{
id:236,name:"ESP32 Web Relay Status Demo",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","Low-voltage relay module"],
wiring:["Relay IN → GPIO 26","Relay VCC/GND → module rated supply","Use only low-voltage demo load"],
working:"Browser request relay module control karto. Relay board active LOW asu shakto; code tumchya module nusar adjust kara.",
code:`#include <WiFi.h>
#include <WebServer.h>
WebServer s(80);
const char* ssid="YOUR_WIFI";const char* pass="YOUR_PASSWORD";
void setup(){
 pinMode(26,OUTPUT);digitalWrite(26,LOW);
 WiFi.begin(ssid,pass);while(WiFi.status()!=WL_CONNECTED)delay(300);
 s.on("/on",[]{digitalWrite(26,HIGH);s.send(200,"text/plain","ON");});
 s.on("/off",[]{digitalWrite(26,LOW);s.send(200,"text/plain","OFF");});
 s.begin();Serial.begin(115200);Serial.println(WiFi.localIP());
}
void loop(){s.handleClient();}`
},
{
id:237,name:"ESP32 Dual Ultrasonic Monitor",category:"ESP32 Robotics",level:"Intermediate",
components:["ESP32","2 HC-SR04 sensors"],
wiring:["Front TRIG → GPIO 5","Front ECHO → GPIO 18 via divider","Rear TRIG → GPIO 19","Rear ECHO → GPIO 21 via divider","GND common"],
working:"Front ani rear distance monitor karto. Echo inputs 3.3V safe kara.",
code:`long readD(int tr,int ec){
 digitalWrite(tr,LOW);delayMicroseconds(2);
 digitalWrite(tr,HIGH);delayMicroseconds(10);digitalWrite(tr,LOW);
 long t=pulseIn(ec,HIGH,30000);
 return t?t*0.0343/2:-1;
}
void setup(){
 Serial.begin(115200);
 pinMode(5,OUTPUT);pinMode(18,INPUT);
 pinMode(19,OUTPUT);pinMode(21,INPUT);
}
void loop(){
 Serial.print("Front: ");Serial.println(readD(5,18));
 delay(50);
 Serial.print("Rear: ");Serial.println(readD(19,21));
 delay(300);
}`
},
{
id:238,name:"ESP32 Web RGB Controller",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","RGB LED","3 resistors"],
wiring:["R → GPIO 25","G → GPIO 26","B → GPIO 27","Each LED color through resistor"],
working:"Web routes vaprun RGB colors select karta yetat.",
code:`#include <WiFi.h>
#include <WebServer.h>
WebServer s(80);
void setup(){
 pinMode(25,OUTPUT);pinMode(26,OUTPUT);pinMode(27,OUTPUT);
 WiFi.softAP("ROBO-RGB","12345678");
 s.on("/",[]{s.send(200,"text/html","<a href='/red'>Red</a> <a href='/green'>Green</a> <a href='/blue'>Blue</a>");});
 s.on("/red",[]{digitalWrite(25,HIGH);digitalWrite(26,LOW);digitalWrite(27,LOW);s.send(200,"text/plain","Red");});
 s.on("/green",[]{digitalWrite(25,LOW);digitalWrite(26,HIGH);digitalWrite(27,LOW);s.send(200,"text/plain","Green");});
 s.on("/blue",[]{digitalWrite(25,LOW);digitalWrite(26,LOW);digitalWrite(27,HIGH);s.send(200,"text/plain","Blue");});
 s.begin();
}
void loop(){s.handleClient();}`
},
{
id:239,name:"ESP32 Light Following Robot Sensor",category:"ESP32 Robotics",level:"Intermediate",
components:["ESP32","2 LDR sensors"],
wiring:["Left LDR divider → GPIO 34","Right LDR divider → GPIO 35","Divider supply → 3.3V"],
working:"Don LDR readings compare karun robot steering sathi left/right decision Serial Monitor var dakhavto.",
code:`void setup(){Serial.begin(115200);}
void loop(){
 int l=analogRead(34),r=analogRead(35);
 if(l>r+100)Serial.println("Turn left");
 else if(r>l+100)Serial.println("Turn right");
 else Serial.println("Forward");
 delay(200);
}`
},
{
id:240,name:"ESP32 Web Counter",category:"ESP32 IoT",level:"Beginner",
components:["ESP32 DevKit"],
wiring:["No external wiring required"],
working:"Browser madhun counter increase karta yeto.",
code:`#include <WiFi.h>
#include <WebServer.h>
WebServer s(80);int count=0;
void setup(){
 WiFi.softAP("ROBO-COUNTER","12345678");
 s.on("/",[]{s.send(200,"text/html","<h1>Counter: "+String(count)+"</h1><a href='/add'>ADD</a>");});
 s.on("/add",[]{count++;s.sendHeader("Location","/");s.send(303);});
 s.begin();
}
void loop(){s.handleClient();}`
},
{
id:241,name:"ESP32 MPU6050 Motion Monitor",category:"ESP32 Sensors",level:"Intermediate",
components:["ESP32","MPU6050"],
wiring:["SDA → GPIO 21","SCL → GPIO 22","VCC → module rated supply","GND → GND"],
working:"MPU6050 accelerometer ani gyroscope raw values read karto.",
code:`#include <Wire.h>
const int addr=0x68;
void setup(){
 Wire.begin(21,22);Serial.begin(115200);
 Wire.beginTransmission(addr);Wire.write(0x6B);Wire.write(0);Wire.endTransmission();
}
void loop(){
 Wire.beginTransmission(addr);Wire.write(0x3B);Wire.endTransmission(false);
 Wire.requestFrom(addr,6,true);
 if(Wire.available()==6){
  int ax=(Wire.read()<<8)|Wire.read();
  int ay=(Wire.read()<<8)|Wire.read();
  int az=(Wire.read()<<8)|Wire.read();
  Serial.printf("%d,%d,%d\\n",ax,ay,az);
 }
 delay(100);
}`
},
{
id:242,name:"ESP32 Web Buzzer Alert",category:"ESP32 IoT",level:"Beginner",
components:["ESP32","Passive buzzer"],
wiring:["Buzzer + → GPIO 25","Buzzer - → GND"],
working:"Web browser button press kelyavar buzzer tone play hoto.",
code:`#include <WiFi.h>
#include <WebServer.h>
WebServer s(80);
void setup(){
 pinMode(25,OUTPUT);WiFi.softAP("ROBO-BUZZER","12345678");
 s.on("/",[]{s.send(200,"text/html","<a href='/beep'>BEEP</a>");});
 s.on("/beep",[]{tone(25,1000,300);s.send(200,"text/plain","Beep");});
 s.begin();
}
void loop(){s.handleClient();}`
},
{
id:243,name:"ESP32 Digital Input Dashboard",category:"ESP32 Inputs",level:"Beginner",
components:["ESP32","Push button"],
wiring:["Button → GPIO 18 and GND"],
working:"Button state Serial Monitor var show karto.",
code:`void setup(){Serial.begin(115200);pinMode(18,INPUT_PULLUP);}
void loop(){
 Serial.println(digitalRead(18)==LOW?"Pressed":"Released");
 delay(100);
}`
},
{
id:244,name:"ESP32 Analog Joystick Monitor",category:"ESP32 Robotics",level:"Beginner",
components:["ESP32","Joystick module"],
wiring:["VRx → GPIO 34","VRy → GPIO 35","SW → GPIO 18","VCC → 3.3V","GND → GND"],
working:"Joystick X/Y values ani switch status monitor karto.",
code:`void setup(){
 Serial.begin(115200);pinMode(18,INPUT_PULLUP);
}
void loop(){
 Serial.printf("X:%d Y:%d SW:%d\\n",analogRead(34),analogRead(35),digitalRead(18));
 delay(100);
}`
},
{
id:245,name:"ESP32 Web PIR Alarm",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","PIR sensor","LED"],
wiring:["PIR OUT → GPIO 27","LED → GPIO 2 through resistor","GND common"],
working:"PIR motion event web page status madhe display hoto.",
code:`#include <WiFi.h>
#include <WebServer.h>
WebServer s(80);
void setup(){
 pinMode(27,INPUT);pinMode(2,OUTPUT);
 WiFi.softAP("ROBO-MOTION","12345678");
 s.on("/",[]{bool m=digitalRead(27);digitalWrite(2,m);s.send(200,"text/plain",m?"Motion":"No motion");});
 s.begin();
}
void loop(){s.handleClient();}`
},
{
id:246,name:"ESP32 SD Card Data Logger",category:"ESP32 Storage",level:"Advanced",
components:["ESP32","MicroSD SPI module"],
wiring:["CS → GPIO 5","SCK → GPIO 18","MISO → GPIO 19","MOSI → GPIO 23","Power → module rated supply"],
working:"Analog sensor values SD card CSV file madhe save karto.",
code:`#include <SPI.h>
#include <SD.h>
const int cs=5;
void setup(){
 Serial.begin(115200);
 if(!SD.begin(cs)){Serial.println("SD failed");return;}
 File f=SD.open("/data.csv",FILE_APPEND);
 if(f){f.println("time,reading");f.close();}
}
void loop(){
 File f=SD.open("/data.csv",FILE_APPEND);
 if(f){f.print(millis());f.print(",");f.println(analogRead(34));f.close();}
 delay(2000);
}`
},
{
id:247,name:"ESP32 Web Ultrasonic Monitor",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","HC-SR04"],
wiring:["TRIG → GPIO 5","ECHO → GPIO 18 through voltage divider","VCC → 5V","GND → GND"],
working:"Browser request var distance reading display hote.",
code:`#include <WiFi.h>
#include <WebServer.h>
WebServer s(80);
long distanceCM(){
 digitalWrite(5,LOW);delayMicroseconds(2);
 digitalWrite(5,HIGH);delayMicroseconds(10);digitalWrite(5,LOW);
 long t=pulseIn(18,HIGH,30000);
 return t?t*0.0343/2:-1;
}
void setup(){
 pinMode(5,OUTPUT);pinMode(18,INPUT);
 WiFi.softAP("ROBO-DIST","12345678");
 s.on("/",[]{s.send(200,"text/plain","Distance: "+String(distanceCM())+" cm");});
 s.begin();
}
void loop(){s.handleClient();}`
},
{
id:248,name:"ESP32 RGB Status Indicator",category:"ESP32 Electronics",level:"Beginner",
components:["ESP32","RGB LED","3 resistors"],
wiring:["R → GPIO 25","G → GPIO 26","B → GPIO 27","Common pin as per LED type"],
working:"Green, yellow ani red status color sequence display karto.",
code:`const int r=25,g=26,b=27;
void setup(){pinMode(r,OUTPUT);pinMode(g,OUTPUT);pinMode(b,OUTPUT);}
void loop(){
 digitalWrite(r,LOW);digitalWrite(g,HIGH);digitalWrite(b,LOW);delay(1000);
 digitalWrite(r,HIGH);digitalWrite(g,HIGH);digitalWrite(b,LOW);delay(1000);
 digitalWrite(r,HIGH);digitalWrite(g,LOW);digitalWrite(b,LOW);delay(1000);
}`
},
{
id:249,name:"ESP32 WiFi Signal Monitor",category:"ESP32 Networking",level:"Beginner",
components:["ESP32 DevKit"],
wiring:["No external wiring required"],
working:"Connected WiFi RSSI signal strength Serial Monitor var show karto.",
code:`#include <WiFi.h>
void setup(){
 Serial.begin(115200);
 WiFi.begin("YOUR_WIFI","YOUR_PASSWORD");
 while(WiFi.status()!=WL_CONNECTED)delay(300);
}
void loop(){
 Serial.print("RSSI: ");
 Serial.println(WiFi.RSSI());
 delay(1000);
}`
},
{
id:250,name:"ESP32 IoT Sensor Station",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","DHT11","LDR","PIR sensor"],
wiring:["DHT DATA → GPIO 4","LDR divider → GPIO 34","PIR OUT → GPIO 27","VCC/GND as modules rated"],
working:"Temperature, humidity, light ani motion readings ekatra Serial Monitor var display karto.",
code:`#include <DHT.h>
#define DHTPIN 4
DHT dht(DHTPIN,DHT11);
void setup(){
 Serial.begin(115200);dht.begin();pinMode(27,INPUT);
}
void loop(){
 Serial.print("Temp: ");Serial.print(dht.readTemperature());
 Serial.print(" Humidity: ");Serial.print(dht.readHumidity());
 Serial.print(" Light: ");Serial.print(analogRead(34));
 Serial.print(" Motion: ");Serial.println(digitalRead(27));
 delay(2000);
}`
}
);

if (typeof renderProjects === "function") {
  renderProjects();
}

projects.push(
{
id:251,name:"ESP32-CAM Live Camera Web Server",category:"ESP32-CAM",level:"Advanced",
components:["ESP32-CAM AI Thinker","FTDI programmer"],
wiring:["5V → ESP32-CAM 5V","GND → GND","FTDI TX → U0R","FTDI RX → U0T","GPIO 0 → GND only during upload"],
working:"ESP32-CAM camera web server start karto. Camera web page var stream hoto.",
code:`#include "esp_camera.h"
#include <WiFi.h>
#include "esp_http_server.h"
const char* ssid="YOUR_WIFI";
const char* password="YOUR_PASSWORD";
void setup(){
 Serial.begin(115200);
 camera_config_t c;
 c.ledc_channel=LEDC_CHANNEL_0;
 c.ledc_timer=LEDC_TIMER_0;
 c.pin_d0=5;c.pin_d1=18;c.pin_d2=19;c.pin_d3=21;
 c.pin_d4=36;c.pin_d5=39;c.pin_d6=34;c.pin_d7=35;
 c.pin_xclk=0;c.pin_pclk=22;c.pin_vsync=25;
 c.pin_href=23;c.pin_sccb_sda=26;c.pin_sccb_scl=27;
 c.pin_pwdn=32;c.pin_reset=-1;
 c.xclk_freq_hz=20000000;
 c.pixel_format=PIXFORMAT_JPEG;
 c.frame_size=FRAMESIZE_QVGA;
 c.jpeg_quality=12;c.fb_count=1;
 if(esp_camera_init(&c)!=ESP_OK){Serial.println("Camera error");return;}
 WiFi.begin(ssid,password);
 while(WiFi.status()!=WL_CONNECTED)delay(500);
 Serial.println(WiFi.localIP());
}
void loop(){delay(1000);}`
},
{
id:252,name:"ESP32-CAM Photo Capture",category:"ESP32-CAM",level:"Intermediate",
components:["ESP32-CAM AI Thinker","MicroSD card optional"],
wiring:["Use board camera connector","Power → stable 5V supply","GND → GND"],
working:"Camera ek JPEG photo capture karun Serial output madhye result show karto.",
code:`#include "esp_camera.h"
void setup(){
 Serial.begin(115200);
 camera_config_t c={};
 c.ledc_channel=LEDC_CHANNEL_0;c.ledc_timer=LEDC_TIMER_0;
 c.pin_d0=5;c.pin_d1=18;c.pin_d2=19;c.pin_d3=21;
 c.pin_d4=36;c.pin_d5=39;c.pin_d6=34;c.pin_d7=35;
 c.pin_xclk=0;c.pin_pclk=22;c.pin_vsync=25;c.pin_href=23;
 c.pin_sccb_sda=26;c.pin_sccb_scl=27;c.pin_pwdn=32;c.pin_reset=-1;
 c.xclk_freq_hz=20000000;c.pixel_format=PIXFORMAT_JPEG;
 c.frame_size=FRAMESIZE_QVGA;c.jpeg_quality=12;c.fb_count=1;
 if(esp_camera_init(&c)!=ESP_OK){Serial.println("Camera failed");return;}
 camera_fb_t *f=esp_camera_fb_get();
 if(f){Serial.print("Photo bytes: ");Serial.println(f->len);esp_camera_fb_return(f);}
}
void loop(){}`
},
{
id:253,name:"ESP32-CAM Motion Detection Demo",category:"ESP32-CAM",level:"Advanced",
components:["ESP32-CAM","PIR sensor"],
wiring:["PIR OUT → GPIO 13","PIR VCC/GND → rated supply","Camera uses onboard connector"],
working:"PIR movement detect kelyavar ESP32-CAM photo capture karto. Ha simple trigger demo aahe.",
code:`#include "esp_camera.h"
const int pir=13;
void setup(){
 Serial.begin(115200);pinMode(pir,INPUT);
 camera_config_t c={};
 c.ledc_channel=LEDC_CHANNEL_0;c.ledc_timer=LEDC_TIMER_0;
 c.pin_d0=5;c.pin_d1=18;c.pin_d2=19;c.pin_d3=21;
 c.pin_d4=36;c.pin_d5=39;c.pin_d6=34;c.pin_d7=35;
 c.pin_xclk=0;c.pin_pclk=22;c.pin_vsync=25;c.pin_href=23;
 c.pin_sccb_sda=26;c.pin_sccb_scl=27;c.pin_pwdn=32;c.pin_reset=-1;
 c.xclk_freq_hz=20000000;c.pixel_format=PIXFORMAT_JPEG;
 c.frame_size=FRAMESIZE_QVGA;c.jpeg_quality=12;c.fb_count=1;
 esp_camera_init(&c);
}
void loop(){
 if(digitalRead(pir)){
  camera_fb_t *f=esp_camera_fb_get();
  if(f){Serial.println("Motion photo captured");Serial.println(f->len);esp_camera_fb_return(f);}
  delay(2000);
 }
}`
},
{
id:254,name:"ESP32-CAM Flash LED Control",category:"ESP32-CAM",level:"Beginner",
components:["ESP32-CAM AI Thinker"],
wiring:["Onboard flash LED → GPIO 4"],
working:"Flash LED blink karto.",
code:`void setup(){pinMode(4,OUTPUT);}
void loop(){
 digitalWrite(4,HIGH);delay(500);
 digitalWrite(4,LOW);delay(500);
}`
},
{
id:255,name:"ESP32-CAM WiFi Camera Status",category:"ESP32-CAM",level:"Intermediate",
components:["ESP32-CAM","WiFi network"],
wiring:["ESP32-CAM onboard camera","Stable 5V supply"],
working:"Camera initialize karun WiFi connect status Serial Monitor var display karto.",
code:`#include <WiFi.h>
#include "esp_camera.h"
const char* ssid="YOUR_WIFI";
const char* pass="YOUR_PASSWORD";
void setup(){
 Serial.begin(115200);
 WiFi.begin(ssid,pass);
 while(WiFi.status()!=WL_CONNECTED)delay(500);
 Serial.print("IP: ");Serial.println(WiFi.localIP());
}
void loop(){Serial.println(WiFi.status()==WL_CONNECTED?"WiFi connected":"Disconnected");delay(2000);}`
},
{
id:256,name:"ESP32 Bluetooth Sensor Sender",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","Potentiometer"],
wiring:["Pot middle → GPIO 34","Pot ends → 3.3V and GND"],
working:"Bluetooth Serial var potentiometer reading pathavto.",
code:`#include "BluetoothSerial.h"
BluetoothSerial BT;
void setup(){Serial.begin(115200);BT.begin("ROBO-SENSOR");}
void loop(){
 int v=analogRead(34);
 BT.println(v);
 delay(300);
}`
},
{
id:257,name:"ESP32 Bluetooth Servo Controller",category:"ESP32 Robotics",level:"Intermediate",
components:["ESP32","Servo motor"],
wiring:["Servo signal → GPIO 18","Servo external suitable 5V supply","Common GND"],
working:"Bluetooth madhun 0 te 180 angle command pathavta yeto.",
code:`#include "BluetoothSerial.h"
#include <ESP32Servo.h>
BluetoothSerial BT;Servo m;
void setup(){BT.begin("ROBO-SERVO");m.attach(18);}
void loop(){
 if(BT.available()){
  int a=BT.parseInt();
  if(a>=0&&a<=180)m.write(a);
 }
}`
},
{
id:258,name:"ESP32 WiFi Weather Webpage",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","DHT11"],
wiring:["DHT DATA → GPIO 4","VCC/GND → rated supply"],
working:"ESP32 web page var DHT11 readings show karto.",
code:`#include <WiFi.h>
#include <WebServer.h>
#include <DHT.h>
#define DHTPIN 4
DHT dht(DHTPIN,DHT11);
WebServer s(80);
void setup(){
 dht.begin();WiFi.softAP("ROBO-WEATHER","12345678");
 s.on("/",[]{
  String p="Temperature: "+String(dht.readTemperature());
  p+=" C<br>Humidity: "+String(dht.readHumidity())+" %";
  s.send(200,"text/html",p);
 });
 s.begin();
}
void loop(){s.handleClient();}`
},
{
id:259,name:"ESP32 Smart Doorbell WiFi",category:"ESP32 IoT",level:"Beginner",
components:["ESP32","Push button","Buzzer"],
wiring:["Button → GPIO 18 and GND","Buzzer + → GPIO 25","Buzzer - → GND"],
working:"Button press zalyavar buzzer ring karto.",
code:`const int btn=18,bz=25;
void setup(){pinMode(btn,INPUT_PULLUP);pinMode(bz,OUTPUT);}
void loop(){
 if(digitalRead(btn)==LOW){
  tone(bz,1000,250);delay(300);
  tone(bz,700,250);delay(300);
  noTone(bz);
  while(digitalRead(btn)==LOW)delay(10);
 }
}`
},
{
id:260,name:"ESP32 Smart Parking Sensor",category:"ESP32 Robotics",level:"Intermediate",
components:["ESP32","HC-SR04","LED"],
wiring:["TRIG → GPIO 5","ECHO → GPIO 18 through divider","LED → GPIO 2 through resistor","GND common"],
working:"Parking distance threshold nusar LED status change karto.",
code:`const int tr=5,ec=18,led=2;
void setup(){pinMode(tr,OUTPUT);pinMode(ec,INPUT);pinMode(led,OUTPUT);Serial.begin(115200);}
void loop(){
 digitalWrite(tr,LOW);delayMicroseconds(2);
 digitalWrite(tr,HIGH);delayMicroseconds(10);digitalWrite(tr,LOW);
 long t=pulseIn(ec,HIGH,30000);
 float d=t? t*0.0343/2:999;
 digitalWrite(led,d<20);
 Serial.println(d);
 delay(200);
}`
},
{
id:261,name:"Arduino IR Remote Fan Model",category:"Arduino Automation",level:"Intermediate",
components:["Arduino UNO","IR receiver","LED indicator"],
wiring:["IR OUT → D2","LED → D6 through resistor"],
working:"IR remote button nusar LED indicator on/off karto. Fan actual load driver shivay connect karu naye.",
code:`#include <IRremote.hpp>
const int led=6;
void setup(){pinMode(led,OUTPUT);IrReceiver.begin(2,ENABLE_LED_FEEDBACK);}
void loop(){
 if(IrReceiver.decode()){
  uint32_t code=IrReceiver.decodedIRData.decodedRawData;
  Serial.println(code,HEX);
  if(code!=0)digitalWrite(led,!digitalRead(led));
  IrReceiver.resume();
 }
}`
},
{
id:262,name:"Arduino RFID Card UID Reader",category:"Arduino Sensors",level:"Intermediate",
components:["Arduino UNO","MFRC522 RFID reader"],
wiring:["SDA/SS → D10","SCK → D13","MOSI → D11","MISO → D12","RST → D9","3.3V → reader","GND → GND"],
working:"RFID card UID Serial Monitor var display karto.",
code:`#include <SPI.h>
#include <MFRC522.h>
MFRC522 r(10,9);
void setup(){Serial.begin(9600);SPI.begin();r.PCD_Init();}
void loop(){
 if(!r.PICC_IsNewCardPresent()||!r.PICC_ReadCardSerial())return;
 for(byte i=0;i<r.uid.size;i++){
  Serial.print(r.uid.uidByte[i],HEX);Serial.print(" ");
 }
 Serial.println();
 r.PICC_HaltA();
}`
},
{
id:263,name:"Arduino 4 Servo Control Panel",category:"Arduino Robotics",level:"Intermediate",
components:["Arduino UNO","4 servo motors","4 potentiometers"],
wiring:["Servo signals → D3,D5,D6,D9","Pot middle pins → A0,A1,A2,A3","External suitable servo supply","Common GND"],
working:"Four potentiometers four servo positions control kartat.",
code:`#include <Servo.h>
Servo s[4];
const int sp[]={3,5,6,9};
const int ap[]={A0,A1,A2,A3};
void setup(){for(int i=0;i<4;i++)s[i].attach(sp[i]);}
void loop(){
 for(int i=0;i<4;i++)s[i].write(map(analogRead(ap[i]),0,1023,0,180));
 delay(20);
}`
},
{
id:264,name:"Arduino RGB Mood Lamp",category:"Arduino Electronics",level:"Beginner",
components:["Arduino UNO","RGB LED","3 resistors"],
wiring:["R → D9","G → D10","B → D11","Each channel through resistor"],
working:"RGB LED smooth PWM color fade karto.",
code:`void setup(){pinMode(9,OUTPUT);pinMode(10,OUTPUT);pinMode(11,OUTPUT);}
void loop(){
 for(int i=0;i<256;i++){
  analogWrite(9,i);analogWrite(10,255-i);analogWrite(11,100);delay(10);
 }
 for(int i=255;i>=0;i--){
  analogWrite(9,i);analogWrite(10,255-i);analogWrite(11,100);delay(10);
 }
}`
},
{
id:265,name:"Arduino Water Level Alarm",category:"Arduino Sensors",level:"Beginner",
components:["Arduino UNO","Water level sensor","Buzzer"],
wiring:["Sensor signal → A0","Buzzer + → D8","Buzzer - → GND"],
working:"Water level sensor threshold cross zalyavar buzzer sound karto.",
code:`void setup(){pinMode(8,OUTPUT);Serial.begin(9600);}
void loop(){
 int v=analogRead(A0);
 Serial.println(v);
 if(v>500)tone(8,1000);
 else noTone(8);
 delay(200);
}`
},
{
id:266,name:"Arduino Automatic Gate Model",category:"Arduino Robotics",level:"Intermediate",
components:["Arduino UNO","IR sensor","Servo motor"],
wiring:["IR OUT → D2","Servo signal → D9","Servo external supply","Common GND"],
working:"Object detect zalyavar servo gate model open karun nantar close karto.",
code:`#include <Servo.h>
Servo gate;
void setup(){pinMode(2,INPUT);gate.attach(9);gate.write(0);}
void loop(){
 if(digitalRead(2)==LOW){
  gate.write(90);delay(3000);gate.write(0);
 }
 delay(100);
}`
},
{
id:267,name:"Arduino LCD Menu System",category:"Arduino Displays",level:"Intermediate",
components:["Arduino UNO","16x2 LCD I2C","2 push buttons"],
wiring:["LCD SDA → A4","LCD SCL → A5","UP button → D2 and GND","DOWN button → D3 and GND"],
working:"Buttons vaprun LCD menu options select karta yetat.",
code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
int menu=0,lu=1,ld=1;
void setup(){
 pinMode(2,INPUT_PULLUP);pinMode(3,INPUT_PULLUP);
 lcd.init();lcd.backlight();
}
void loop(){
 int u=digitalRead(2),d=digitalRead(3);
 if(lu&&!u)menu++;
 if(ld&&!d)menu--;
 menu=constrain(menu,0,4);
 lu=u;ld=d;
 lcd.setCursor(0,0);lcd.print("Menu option:");
 lcd.setCursor(0,1);lcd.print(menu);lcd.print("       ");
 delay(100);
}`
},
{
id:268,name:"Arduino Digital Thermometer OLED",category:"Arduino Displays",level:"Intermediate",
components:["Arduino UNO","LM35","SSD1306 OLED"],
wiring:["LM35 OUT → A0","OLED SDA → A4","OLED SCL → A5","OLED power → rated supply"],
working:"Temperature OLED screen var show karto. Adafruit SSD1306 libraries lagtat.",
code:`#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
Adafruit_SSD1306 d(128,64,&Wire,-1);
void setup(){Wire.begin();d.begin(SSD1306_SWITCHCAPVCC,0x3C);}
void loop(){
 float t=analogRead(A0)*(5.0/1023.0)*100;
 d.clearDisplay();d.setTextColor(SSD1306_WHITE);
 d.setTextSize(2);d.setCursor(0,15);
 d.print(t);d.println(" C");
 d.display();delay(500);
}`
},
{
id:269,name:"Arduino Sound Activated LED",category:"Arduino Sensors",level:"Beginner",
components:["Arduino UNO","Sound sensor","LED"],
wiring:["Sound digital OUT → D2","LED → D6 through resistor","VCC/GND → module rated supply"],
working:"Sound sensor trigger zalyavar LED toggle hoto.",
code:`int last=HIGH;bool state=false;
void setup(){pinMode(2,INPUT);pinMode(6,OUTPUT);}
void loop(){
 int n=digitalRead(2);
 if(last==HIGH&&n==LOW){state=!state;digitalWrite(6,state);delay(200);}
 last=n;
}`
},
{
id:270,name:"Arduino Joystick LED Control",category:"Arduino Inputs",level:"Beginner",
components:["Arduino UNO","Joystick module","2 LEDs"],
wiring:["VRx → A0","VRy → A1","LED1 → D5 through resistor","LED2 → D6 through resistor"],
working:"Joystick X/Y position nusar LEDs light hotat.",
code:`void setup(){pinMode(5,OUTPUT);pinMode(6,OUTPUT);}
void loop(){
 int x=analogRead(A0),y=analogRead(A1);
 digitalWrite(5,x<400);
 digitalWrite(6,y>600);
 delay(50);
}`
},
{
id:271,name:"ESP32-CAM Web Photo Trigger",category:"ESP32-CAM",level:"Advanced",
components:["ESP32-CAM AI Thinker","Push button"],
wiring:["Button → GPIO 13 and GND","Camera onboard connector","Stable 5V supply"],
working:"Button press event camera capture function trigger karto. Camera setup example board-specific aahe.",
code:`#include "esp_camera.h"
const int button=13;
void setup(){
 Serial.begin(115200);pinMode(button,INPUT_PULLUP);
 // Initialize camera using AI Thinker camera pin configuration.
}
void loop(){
 if(digitalRead(button)==LOW){
  Serial.println("Capture requested");
  // After successful esp_camera_init():
  camera_fb_t *f=esp_camera_fb_get();
  if(f){Serial.println(f->len);esp_camera_fb_return(f);}
  delay(500);
 }
}`
},
{
id:272,name:"ESP32-CAM SD Card Status",category:"ESP32-CAM",level:"Intermediate",
components:["ESP32-CAM AI Thinker","MicroSD card"],
wiring:["Use onboard microSD slot","Card format FAT32","Stable 5V supply"],
working:"SD card mount status Serial Monitor var show karto.",
code:`#include "FS.h"
#include "SD_MMC.h"
void setup(){
 Serial.begin(115200);
 if(!SD_MMC.begin()){Serial.println("SD mount failed");return;}
 uint8_t type=SD_MMC.cardType();
 if(type==CARD_NONE){Serial.println("No card");return;}
 Serial.println("SD card ready");
 Serial.println(SD_MMC.cardSize());
}
void loop(){}`
},
{
id:273,name:"ESP32-CAM LED Flash Button",category:"ESP32-CAM",level:"Beginner",
components:["ESP32-CAM AI Thinker","Push button"],
wiring:["Button → GPIO 13 and GND","Flash LED → GPIO 4"],
working:"Button press flash LED toggle karto.",
code:`const int btn=13,flash=4;
bool state=false;int last=HIGH;
void setup(){pinMode(btn,INPUT_PULLUP);pinMode(flash,OUTPUT);}
void loop(){
 int n=digitalRead(btn);
 if(last==HIGH&&n==LOW){state=!state;digitalWrite(flash,state);delay(200);}
 last=n;
}`
},
{
id:274,name:"ESP32-CAM Camera Board Info",category:"ESP32-CAM",level:"Beginner",
components:["ESP32-CAM AI Thinker"],
wiring:["Stable 5V supply","No external sensor required"],
working:"ESP32 chip model ani memory details Serial Monitor var display karto.",
code:`void setup(){
 Serial.begin(115200);
 Serial.println(ESP.getChipModel());
 Serial.println(ESP.getChipRevision());
 Serial.println(ESP.getFlashChipSize());
 Serial.println(ESP.getFreeHeap());
}
void loop(){}`
},
{
id:275,name:"ESP32 Web Button Counter",category:"ESP32 IoT",level:"Beginner",
components:["ESP32 DevKit"],
wiring:["No external wiring required"],
working:"Web interface var counter update karto.",
code:`#include <WiFi.h>
#include <WebServer.h>
WebServer s(80);int n=0;
void setup(){
 WiFi.softAP("ROBO-COUNT","12345678");
 s.on("/",[]{s.send(200,"text/html","<h2>Count "+String(n)+"</h2><a href='/plus'>Add</a>");});
 s.on("/plus",[]{n++;s.sendHeader("Location","/");s.send(303);});
 s.begin();
}
void loop(){s.handleClient();}`
},
{
id:276,name:"ESP32 PWM Motor Driver Demo",category:"ESP32 Robotics",level:"Intermediate",
components:["ESP32","TB6612FNG motor driver","Small DC motor"],
wiring:["PWMA → GPIO 25","AIN1 → GPIO 26","AIN2 → GPIO 27","STBY → GPIO 14","Motor → driver output","Motor supply → rated external supply","Common GND"],
working:"PWM motor driver la speed control signal deto. Motor la GPIO direct connect karu naye.",
code:`const int pwm=25,a=26,b=27,stby=14;
void setup(){
 pinMode(a,OUTPUT);pinMode(b,OUTPUT);pinMode(stby,OUTPUT);
 digitalWrite(stby,HIGH);digitalWrite(a,HIGH);digitalWrite(b,LOW);
}
void loop(){
 for(int v=0;v<=255;v++){analogWrite(pwm,v);delay(10);}
 for(int v=255;v>=0;v--){analogWrite(pwm,v);delay(10);}
}`
},
{
id:277,name:"ESP32 Smart Plant Dashboard",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","Soil moisture sensor","LDR"],
wiring:["Soil AO → GPIO 34","LDR divider → GPIO 35","VCC/GND as rated"],
working:"Soil moisture ani light readings Serial Monitor var dashboard style ne show karto.",
code:`void setup(){Serial.begin(115200);}
void loop(){
 Serial.println("ROBO PLANT DASHBOARD");
 Serial.print("Soil: ");Serial.println(analogRead(34));
 Serial.print("Light: ");Serial.println(analogRead(35));
 delay(1000);
}`
},
{
id:278,name:"ESP32 Smart Parking Web Status",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","IR obstacle sensor"],
wiring:["IR OUT → GPIO 27","VCC/GND → sensor rated supply"],
working:"Parking spot occupied aahe ka free aahe he web page var display karto.",
code:`#include <WiFi.h>
#include <WebServer.h>
WebServer s(80);
void setup(){
 pinMode(27,INPUT);
 WiFi.softAP("ROBO-PARK","12345678");
 s.on("/",[]{s.send(200,"text/plain",digitalRead(27)==LOW?"Occupied":"Available");});
 s.begin();
}
void loop(){s.handleClient();}`
},
{
id:279,name:"ESP32 Light Sensor OLED Display",category:"ESP32 Displays",level:"Intermediate",
components:["ESP32","LDR","SSD1306 OLED"],
wiring:["LDR divider midpoint → GPIO 34","OLED SDA → GPIO 21","OLED SCL → GPIO 22","OLED supply → rated voltage"],
working:"Light analog reading OLED var display karto.",
code:`#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
Adafruit_SSD1306 d(128,64,&Wire,-1);
void setup(){Wire.begin(21,22);d.begin(SSD1306_SWITCHCAPVCC,0x3C);}
void loop(){
 int v=analogRead(34);
 d.clearDisplay();d.setTextColor(SSD1306_WHITE);
 d.setCursor(0,10);d.setTextSize(2);d.print("Light ");
 d.setCursor(0,35);d.print(v);d.display();delay(200);
}`
},
{
id:280,name:"ESP32 RFID UID Reader",category:"ESP32 Sensors",level:"Intermediate",
components:["ESP32","MFRC522"],
wiring:["SDA/SS → GPIO 5","SCK → GPIO 18","MOSI → GPIO 23","MISO → GPIO 19","RST → GPIO 22","3.3V → reader","GND → GND"],
working:"RFID card UID Serial Monitor var display karto.",
code:`#include <SPI.h>
#include <MFRC522.h>
MFRC522 r(5,22);
void setup(){Serial.begin(115200);SPI.begin(18,19,23,5);r.PCD_Init();}
void loop(){
 if(!r.PICC_IsNewCardPresent()||!r.PICC_ReadCardSerial())return;
 for(byte i=0;i<r.uid.size;i++)Serial.printf("%02X ",r.uid.uidByte[i]);
 Serial.println();r.PICC_HaltA();
}`
},
{
id:281,name:"ESP32 Web Relay Status",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","Low-voltage relay module"],
wiring:["Relay IN → GPIO 26","VCC/GND → module rated supply","Use low-voltage demo load only"],
working:"Web routes relay module ON/OFF karto. Relay board active LOW asu shakto.",
code:`#include <WiFi.h>
#include <WebServer.h>
WebServer s(80);
void setup(){
 pinMode(26,OUTPUT);WiFi.softAP("ROBO-RELAY","12345678");
 s.on("/",[]{s.send(200,"text/html","<a href='/on'>ON</a> <a href='/off'>OFF</a>");});
 s.on("/on",[]{digitalWrite(26,HIGH);s.send(200,"text/plain","ON");});
 s.on("/off",[]{digitalWrite(26,LOW);s.send(200,"text/plain","OFF");});
 s.begin();
}
void loop(){s.handleClient();}`
},
{
id:282,name:"ESP32 Touch Slider Demo",category:"ESP32 Inputs",level:"Intermediate",
components:["ESP32 DevKit"],
wiring:["Use touch-capable GPIOs supported by your ESP32 variant"],
working:"Capacitive touch reading serial monitor var show karto. GPIO availability chip variant nusar vegli aste.",
code:`void setup(){Serial.begin(115200);}
void loop(){
 Serial.print("Touch 1: ");Serial.println(touchRead(4));
 delay(200);
}`
},
{
id:283,name:"ESP32 Stepper Motor Driver",category:"ESP32 Robotics",level:"Intermediate",
components:["ESP32","A4988 driver","Bipolar stepper motor"],
wiring:["STEP → GPIO 18","DIR → GPIO 19","EN → GPIO 5","Motor coils → driver outputs","Motor supply → rated external supply","Common GND"],
working:"A4988 STEP pulses nusar motor steps move karto. Driver current limit योग्य सेट kara.",
code:`const int stepPin=18,dirPin=19,en=5;
void setup(){
 pinMode(stepPin,OUTPUT);pinMode(dirPin,OUTPUT);pinMode(en,OUTPUT);
 digitalWrite(en,LOW);digitalWrite(dirPin,HIGH);
}
void loop(){
 for(int i=0;i<200;i++){
  digitalWrite(stepPin,HIGH);delayMicroseconds(800);
  digitalWrite(stepPin,LOW);delayMicroseconds(800);
 }
 delay(1000);
}`
},
{
id:284,name:"ESP32 Web RGB PWM",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","RGB LED","3 resistors"],
wiring:["R → GPIO 25","G → GPIO 26","B → GPIO 27"],
working:"Three PWM channels RGB LED brightness control kartat.",
code:`const int r=25,g=26,b=27;
void setup(){pinMode(r,OUTPUT);pinMode(g,OUTPUT);pinMode(b,OUTPUT);}
void loop(){
 for(int v=0;v<=255;v++){
  analogWrite(r,v);analogWrite(g,255-v);analogWrite(b,80);delay(10);
 }
}`
},
{
id:285,name:"ESP32 WiFi Network Time Display",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","OLED optional"],
wiring:["No external wiring required for Serial version"],
working:"NTP time Serial Monitor var print karto. India time offset 19800 seconds aahe.",
code:`#include <WiFi.h>
#include <time.h>
void setup(){
 Serial.begin(115200);
 WiFi.begin("YOUR_WIFI","YOUR_PASSWORD");
 while(WiFi.status()!=WL_CONNECTED)delay(300);
 configTime(19800,0,"pool.ntp.org");
}
void loop(){
 struct tm t;
 if(getLocalTime(&t))Serial.printf("%02d:%02d:%02d\\n",t.tm_hour,t.tm_min,t.tm_sec);
 delay(1000);
}`
},
{
id:286,name:"ESP32 Web Joystick Monitor",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","Joystick module"],
wiring:["VRx → GPIO 34","VRy → GPIO 35","VCC → 3.3V","GND → GND"],
working:"Joystick coordinates web page var display karto.",
code:`#include <WiFi.h>
#include <WebServer.h>
WebServer s(80);
void setup(){
 WiFi.softAP("ROBO-JOY","12345678");
 s.on("/",[]{s.send(200,"text/plain","X:"+String(analogRead(34))+" Y:"+String(analogRead(35)));});
 s.begin();
}
void loop(){s.handleClient();}`
},
{
id:287,name:"ESP32 Ultrasonic Parking OLED",category:"ESP32 Robotics",level:"Intermediate",
components:["ESP32","HC-SR04","SSD1306 OLED"],
wiring:["TRIG → GPIO 5","ECHO → GPIO 18 via divider","OLED SDA → GPIO 21","OLED SCL → GPIO 22"],
working:"Parking distance OLED var show karto.",
code:`#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
Adafruit_SSD1306 d(128,64,&Wire,-1);
void setup(){
 pinMode(5,OUTPUT);pinMode(18,INPUT);
 Wire.begin(21,22);d.begin(SSD1306_SWITCHCAPVCC,0x3C);
}
void loop(){
 digitalWrite(5,LOW);delayMicroseconds(2);
 digitalWrite(5,HIGH);delayMicroseconds(10);digitalWrite(5,LOW);
 long t=pulseIn(18,HIGH,30000);
 float cm=t?t*0.0343/2:-1;
 d.clearDisplay();d.setTextColor(SSD1306_WHITE);
 d.setTextSize(2);d.setCursor(0,20);d.print(cm);d.print(" cm");
 d.display();delay(200);
}`
},
{
id:288,name:"ESP32 Smart Room Monitor Web",category:"ESP32 IoT",level:"Intermediate",
components:["ESP32","PIR sensor","LDR"],
wiring:["PIR OUT → GPIO 27","LDR divider → GPIO 34"],
working:"Browser page var room light ani movement status show karto.",
code:`#include <WiFi.h>
#include <WebServer.h>
WebServer s(80);
void setup(){
 pinMode(27,INPUT);WiFi.softAP("ROBO-ROOM","12345678");
 s.on("/",[]{
  String p="Motion: "+String(digitalRead(27));
  p+="<br>Light: "+String(analogRead(34));
  s.send(200,"text/html",p);
 });
 s.begin();
}
void loop(){s.handleClient();}`
},
{
id:289,name:"ESP32 Camera Flash Test",category:"ESP32-CAM",level:"Beginner",
components:["ESP32-CAM AI Thinker"],
wiring:["Onboard flash LED GPIO 4","Stable 5V supply"],
working:"Flash LED short pulses test karto.",
code:`void setup(){pinMode(4,OUTPUT);}
void loop(){
 digitalWrite(4,HIGH);delay(100);
 digitalWrite(4,LOW);delay(900);
}`
},
{
id:290,name:"ESP32 MQTT LED Subscriber",category:"ESP32 IoT",level:"Advanced",
components:["ESP32","WiFi","MQTT broker","LED"],
wiring:["LED → GPIO 2 through resistor"],
working:"MQTT topic var ON/OFF message receive karun LED control karto.",
code:`#include <WiFi.h>
#include <PubSubClient.h>
WiFiClient net;PubSubClient m(net);
void callback(char* topic,byte* p,unsigned int n){
 if(n>=2&&p[0]=='O'&&p[1]=='N')digitalWrite(2,HIGH);
 else digitalWrite(2,LOW);
}
void setup(){
 pinMode(2,OUTPUT);WiFi.begin("YOUR_WIFI","YOUR_PASSWORD");
 while(WiFi.status()!=WL_CONNECTED)delay(300);
 m.setServer("broker.hivemq.com",1883);m.setCallback(callback);
}
void loop(){
 if(!m.connected()){
  if(m.connect("robo-led-client"))m.subscribe("roboworld/demo/led");
 }
 m.loop();
}`
},
{
id:291,name:"Arduino Bluetooth Text Display",category:"Arduino IoT",level:"Intermediate",
components:["Arduino UNO","HC-05","16x2 LCD I2C"],
wiring:["HC-05 TXD → D2","Arduino D3 → HC-05 RXD through divider","LCD SDA → A4","LCD SCL → A5","VCC/GND as rated"],
working:"Bluetooth serial text LCD var display karto.",
code:`#include <SoftwareSerial.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
SoftwareSerial bt(2,3);
LiquidCrystal_I2C lcd(0x27,16,2);
void setup(){bt.begin(9600);lcd.init();lcd.backlight();}
void loop(){
 if(bt.available()){
  String msg=bt.readStringUntil('\\n');
  lcd.clear();lcd.setCursor(0,0);lcd.print(msg.substring(0,16));
 }
}`
},
{
id:292,name:"Arduino GPS NMEA Reader",category:"Arduino GPS",level:"Intermediate",
components:["Arduino UNO","NEO-6M GPS"],
wiring:["GPS TX → D4","GPS RX optional → D3 through suitable level shifting","VCC/GND as module rated"],
working:"GPS raw NMEA messages Serial Monitor var show karto.",
code:`#include <SoftwareSerial.h>
SoftwareSerial gps(4,3);
void setup(){Serial.begin(9600);gps.begin(9600);}
void loop(){if(gps.available())Serial.write(gps.read());}`
},
{
id:293,name:"Arduino IR Obstacle Counter",category:"Arduino Sensors",level:"Beginner",
components:["Arduino UNO","IR obstacle sensor","16x2 LCD I2C"],
wiring:["IR OUT → D2","LCD SDA → A4","LCD SCL → A5","VCC/GND common"],
working:"Sensor samor object detect zalyavar counter increase hoto ani LCD var display hoto.",
code:`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27,16,2);
int count=0,last=HIGH;
void setup(){pinMode(2,INPUT);lcd.init();lcd.backlight();}
void loop(){
 int n=digitalRead(2);
 if(last==HIGH&&n==LOW){count++;delay(200);}
 last=n;
 lcd.setCursor(0,0);lcd.print("Objects: ");
 lcd.print(count);lcd.print("   ");
}`
},
{
id:294,name:"Arduino Temperature Data Logger",category:"Arduino Sensors",level:"Intermediate",
components:["Arduino UNO","LM35","Serial Monitor"],
wiring:["LM35 OUT → A0","VCC → 5V","GND → GND"],
working:"Temperature ani elapsed milliseconds CSV-style serial output karto.",
code:`void setup(){Serial.begin(9600);Serial.println("Time,Temperature");}
void loop(){
 float t=analogRead(A0)*(5.0/1023.0)*100;
 Serial.print(millis());Serial.print(",");
 Serial.println(t);
 delay(1000);
}`
},
{
id:295,name:"Arduino Automatic Fan LED Status",category:"Arduino Automation",level:"Beginner",
components:["Arduino UNO","LM35","LED"],
wiring:["LM35 OUT → A0","LED → D6 through resistor"],
working:"Temperature threshold nusar status LED on/off karto. Fan driver add karaycha asel tar independent driver circuit lagel.",
code:`void setup(){pinMode(6,OUTPUT);Serial.begin(9600);}
void loop(){
 float t=analogRead(A0)*(5.0/1023.0)*100;
 digitalWrite(6,t>30);
 Serial.println(t);
 delay(500);
}`
},
{
id:296,name:"Arduino Servo Sweep Tester",category:"Arduino Motors",level:"Beginner",
components:["Arduino UNO","Servo motor"],
wiring:["Servo signal → D9","Servo power → suitable external 5V","Common GND"],
working:"Servo 0 te 180 ani parat 0 degree sweep karto.",
code:`#include <Servo.h>
Servo m;
void setup(){m.attach(9);}
void loop(){
 for(int a=0;a<=180;a++){m.write(a);delay(15);}
 for(int a=180;a>=0;a--){m.write(a);delay(15);}
}`
},
{
id:297,name:"Arduino Two Motor Direction Tester",category:"Arduino Robotics",level:"Intermediate",
components:["Arduino UNO","L298N","2 DC motors"],
wiring:["ENA → D5","IN1 → D7","IN2 → D8","ENB → D6","IN3 → D9","IN4 → D10","Motors → driver outputs","Common GND"],
working:"Don motor forward ani reverse direction test karto. Motor power driver la rated external supply madhun dya.",
code:`const int enA=5,a=7,b=8,enB=6,c=9,d=10;
void setup(){
 pinMode(enA,OUTPUT);pinMode(enB,OUTPUT);
 pinMode(a,OUTPUT);pinMode(b,OUTPUT);pinMode(c,OUTPUT);pinMode(d,OUTPUT);
}
void loop(){
 digitalWrite(a,HIGH);digitalWrite(b,LOW);
 digitalWrite(c,HIGH);digitalWrite(d,LOW);
 analogWrite(enA,120);analogWrite(enB,120);delay(2000);
 digitalWrite(a,LOW);digitalWrite(b,HIGH);
 digitalWrite(c,LOW);digitalWrite(d,HIGH);
 delay(2000);
 analogWrite(enA,0);analogWrite(enB,0);delay(1000);
}`
},
{
id:298,name:"Arduino Smart Light and Motion",category:"Arduino Automation",level:"Intermediate",
components:["Arduino UNO","PIR sensor","LDR","LED"],
wiring:["PIR OUT → D2","LDR divider → A0","LED → D6 through resistor"],
working:"Motion detect ani room dark asel tar LED on hoto.",
code:`void setup(){pinMode(2,INPUT);pinMode(6,OUTPUT);}
void loop(){
 bool motion=digitalRead(2);
 int light=analogRead(A0);
 digitalWrite(6,motion&&light<400);
 delay(100);
}`
},
{
id:299,name:"ESP32 Robot Sensor Dashboard",category:"ESP32 Robotics",level:"Advanced",
components:["ESP32","HC-SR04","PIR sensor","LDR"],
wiring:["HC-SR04 TRIG → GPIO 5","ECHO → GPIO 18 through divider","PIR OUT → GPIO 27","LDR divider → GPIO 34"],
working:"Robot distance, movement ani light readings Serial Monitor var display karto.",
code:`const int tr=5,ec=18,pir=27,ldr=34;
void setup(){
 Serial.begin(115200);pinMode(tr,OUTPUT);pinMode(ec,INPUT);pinMode(pir,INPUT);
}
void loop(){
 digitalWrite(tr,LOW);delayMicroseconds(2);
 digitalWrite(tr,HIGH);delayMicroseconds(10);digitalWrite(tr,LOW);
 long t=pulseIn(ec,HIGH,30000);
 float d=t?t*0.0343/2:-1;
 Serial.print("Distance: ");Serial.print(d);
 Serial.print(" Motion: ");Serial.print(digitalRead(pir));
 Serial.print(" Light: ");Serial.println(analogRead(ldr));
 delay(300);
}`
},
{
id:300,name:"ROBO WORLD Ultimate ESP32 IoT Hub",category:"ESP32 IoT",level:"Advanced",
components:["ESP32 DevKit","DHT11","LDR","PIR sensor","OLED optional"],
wiring:["DHT DATA → GPIO 4","LDR divider → GPIO 34","PIR OUT → GPIO 27","OLED SDA → GPIO 21","OLED SCL → GPIO 22","Common GND"],
working:"Temperature, humidity, light ani motion ekatra Serial Monitor var show karto. Ha ROBO WORLD cha ESP32 sensor hub demo aahe.",
code:`#include <DHT.h>
#define DHTPIN 4
DHT dht(DHTPIN,DHT11);
void setup(){
 Serial.begin(115200);dht.begin();pinMode(27,INPUT);
}
void loop(){
 float temp=dht.readTemperature();
 float hum=dht.readHumidity();
 int light=analogRead(34);
 int motion=digitalRead(27);
 Serial.println("=== ROBO WORLD ESP32 HUB ===");
 Serial.print("Temperature: ");Serial.println(temp);
 Serial.print("Humidity: ");Serial.println(hum);
 Serial.print("Light: ");Serial.println(light);
 Serial.print("Motion: ");Serial.println(motion);
 delay(2000);
}`
}
);

if (typeof renderProjects === "function") {
  renderProjects();
}

// ======================================================
// ROBO WORLD - PROJECTS 301 TO 400
// Paste this entire block at the END of script.js
// ======================================================

function roboWorldMakeCode(type, pin, esp32) {
  const p = pin || {};
  const led = p.led ?? 13;
  const input = p.input ?? 2;
  const trig = p.trig ?? 9;
  const echo = p.echo ?? 10;
  const servo = p.servo ?? 6;
  const buzzer = p.buzzer ?? 8;
  const analog = p.analog ?? "A0";
  const r = p.r ?? 9;
  const g = p.g ?? 10;
  const b = p.b ?? 11;

  if (type === "led") return `
const int LED_PIN = ${led};
void setup() {
  pinMode(LED_PIN, OUTPUT);
}
void loop() {
  digitalWrite(LED_PIN, HIGH);
  delay(1000);
  digitalWrite(LED_PIN, LOW);
  delay(1000);
}`;

  if (type === "button") return `
const int BUTTON_PIN = ${input};
const int LED_PIN = ${led};
void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
}
void loop() {
  if (digitalRead(BUTTON_PIN) == LOW) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }
}`;

  if (type === "analog") return `
const int SENSOR_PIN = ${analog};
void setup() {
  Serial.begin(9600);
}
void loop() {
  int value = analogRead(SENSOR_PIN);
  Serial.print("Sensor value: ");
  Serial.println(value);
  delay(500);
}`;

  if (type === "ultra") return `
const int TRIG_PIN = ${trig};
const int ECHO_PIN = ${echo};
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
  long duration = pulseIn(ECHO_PIN, HIGH, 30000);
  float distance = duration * 0.0343 / 2;
  Serial.print("Distance: ");
  Serial.print(distance);
  Serial.println(" cm");
  delay(300);
}`;

  if (type === "servo") return `
#include <Servo.h>
Servo myServo;
const int SERVO_PIN = ${servo};
void setup() {
  myServo.attach(SERVO_PIN);
}
void loop() {
  myServo.write(0);
  delay(1000);
  myServo.write(90);
  delay(1000);
  myServo.write(180);
  delay(1000);
}`;

  if (type === "buzzer") return `
const int BUZZER_PIN = ${buzzer};
void setup() {
  pinMode(BUZZER_PIN, OUTPUT);
}
void loop() {
  tone(BUZZER_PIN, 1000);
  delay(500);
  noTone(BUZZER_PIN);
  delay(500);
}`;

  if (type === "motion") return `
const int PIR_PIN = ${input};
const int LED_PIN = ${led};
void setup() {
  Serial.begin(9600);
  pinMode(PIR_PIN, INPUT);
  pinMode(LED_PIN, OUTPUT);
}
void loop() {
  int motion = digitalRead(PIR_PIN);
  if (motion == HIGH) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("Motion detected");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("No motion");
  }
  delay(300);
}`;

  if (type === "rgb") return `
const int RED_PIN = ${r};
const int GREEN_PIN = ${g};
const int BLUE_PIN = ${b};
void setup() {
  pinMode(RED_PIN, OUTPUT);
  pinMode(GREEN_PIN, OUTPUT);
  pinMode(BLUE_PIN, OUTPUT);
}
void loop() {
  analogWrite(RED_PIN, 255);
  analogWrite(GREEN_PIN, 0);
  analogWrite(BLUE_PIN, 0);
  delay(1000);
  analogWrite(RED_PIN, 0);
  analogWrite(GREEN_PIN, 255);
  analogWrite(BLUE_PIN, 0);
  delay(1000);
  analogWrite(RED_PIN, 0);
  analogWrite(GREEN_PIN, 0);
  analogWrite(BLUE_PIN, 255);
  delay(1000);
}`;

  if (type === "touch") return `
const int TOUCH_PIN = ${input};
void setup() {
  Serial.begin(115200);
}
void loop() {
  int value = touchRead(TOUCH_PIN);
  Serial.print("Touch value: ");
  Serial.println(value);
  delay(300);
}`;

  return `
const int SENSOR_PIN = ${input};
void setup() {
  Serial.begin(9600);
  pinMode(SENSOR_PIN, INPUT);
}
void loop() {
  int value = digitalRead(SENSOR_PIN);
  Serial.println(value);
  delay(300);
}`;
}

const roboWorldExtraProjects = [
[301,"Arduino IR Remote LED Controller","Arduino","digital","Arduino UNO, IR receiver, IR remote, LED, 220 ohm resistor","IR OUT → D2; LED + → D13 through resistor; GND → GND; VCC → module-rated supply","IR receiver reads remote signals. This starter sketch tests the receiver output."],
[302,"Arduino PIR Motion Monitor","Arduino","motion","Arduino UNO, PIR sensor, LED","PIR OUT → D2; LED → D13; VCC/GND → matching supply","PIR detects movement and switches the LED."],
[303,"Arduino Rain Sensor Alarm","Arduino","analog","Arduino UNO, rain sensor module, buzzer","Rain AO → A0; buzzer + → D8; common GND","Reads rain sensor level and displays it in Serial Monitor."],
[304,"Arduino Soil Moisture Monitor","Arduino","analog","Arduino UNO, soil moisture module","AO → A0; VCC/GND → module-rated supply","Displays soil sensor readings. It is a monitor, not an automatic irrigation system."],
[305,"Arduino LDR Light Meter","Arduino","analog","Arduino UNO, LDR, 10k resistor","LDR divider output → A0; divider GND → GND","Reads light level through an analog input."],
[306,"Arduino Sound Sensor Monitor","Arduino","analog","Arduino UNO, sound sensor module","AO → A0; VCC/GND → module-rated supply","Displays sound sensor analog readings."],
[307,"Arduino Flame Sensor Monitor","Arduino","analog","Arduino UNO, flame sensor module","AO → A0; VCC/GND → module-rated supply","Displays sensor readings for a supervised classroom demonstration only; not a fire alarm."],
[308,"Arduino Gas Sensor Reading Demo","Arduino","analog","Arduino UNO, MQ sensor module","AO → A0; VCC/GND → module-rated supply","Displays gas sensor readings; not a certified gas detector."],
[309,"Arduino Potentiometer Reading","Arduino","analog","Arduino UNO, potentiometer","Middle pin → A0; outer pins → 5V and GND","Reads the potentiometer position."],
[310,"Arduino Temperature Sensor Analog Reader","Arduino","analog","Arduino UNO, analog temperature sensor","Sensor OUT → A0; supply pins → sensor-rated supply","Displays the analog temperature sensor output."],
[311,"Arduino Ultrasonic Distance Monitor","Arduino","ultra","Arduino UNO, HC-SR04","TRIG → D9; ECHO → D10; VCC → 5V; GND → GND","Measures distance and prints centimetres."],
[312,"Arduino Servo Sweep","Arduino","servo","Arduino UNO, SG90 servo","Signal → D6; servo power → suitable 5V supply; common GND","Moves the servo between three angles."],
[313,"Arduino Buzzer Beep Pattern","Arduino","buzzer","Arduino UNO, passive buzzer","Buzzer + → D8; - → GND","Plays a repeating beep pattern."],
[314,"Arduino RGB LED Colour Cycle","Arduino","rgb","Arduino UNO, RGB LED, 3 resistors","R → D9; G → D10; B → D11 through resistors; common pin as per LED type","Cycles through red, green and blue."],
[315,"Arduino Push Button LED","Arduino","button","Arduino UNO, push button, LED, resistor","Button → D2 and GND; LED → D13","Button controls an LED using internal pull-up."],
[316,"Arduino Tilt Switch Monitor","Arduino","digital","Arduino UNO, tilt switch, LED","Tilt switch → D2 and GND; LED → D13","Reads tilt switch state."],
[317,"Arduino Reed Switch Door Monitor","Arduino","digital","Arduino UNO, reed switch, magnet, LED","Reed switch → D2 and GND; LED → D13","Displays whether the magnetic switch is open or closed."],
[318,"Arduino Vibration Sensor Monitor","Arduino","digital","Arduino UNO, vibration sensor module","DO → D2; VCC/GND → module-rated supply","Reads vibration module digital output."],
[319,"Arduino Touch Sensor LED","Arduino","digital","Arduino UNO, touch sensor module, LED","OUT → D2; LED → D13; VCC/GND → module-rated supply","Touch output controls the LED."],
[320,"Arduino Joystick X-Axis Monitor","Arduino","analog","Arduino UNO, joystick module","VRx → A0; VCC → 5V; GND → GND","Reads joystick horizontal movement."],
[321,"Arduino Joystick Y-Axis Monitor","Arduino","analog","Arduino UNO, joystick module","VRy → A1; VCC → 5V; GND → GND","Reads joystick vertical movement."],
[322,"Arduino Joystick Button Test","Arduino","button","Arduino UNO, joystick module, LED","SW → D2; LED → D13; VCC/GND → supply","Uses joystick button to control an LED."],
[323,"Arduino Water Level Sensor Monitor","Arduino","analog","Arduino UNO, water level sensor","Signal → A0; VCC/GND → sensor-rated supply","Displays water level sensor readings."],
[324,"Arduino Hall Effect Sensor Monitor","Arduino","digital","Arduino UNO, Hall sensor module","DO → D2; VCC/GND → module-rated supply","Reads magnetic field detection output."],
[325,"Arduino Magnetic Switch Counter","Arduino","digital","Arduino UNO, reed switch","Switch → D2 and GND","Displays the current switch state for a simple counter experiment."],
[326,"Arduino IR Obstacle Sensor LED","Arduino","digital","Arduino UNO, IR obstacle sensor, LED","OUT → D2; LED → D13; VCC/GND → module-rated supply","Turns on the LED when the sensor output is active."],
[327,"Arduino Line Sensor Monitor","Arduino","digital","Arduino UNO, IR line sensor","OUT → D2; VCC/GND → module-rated supply","Reads the line sensor's digital output."],
[328,"Arduino Dual Line Sensor Monitor","Arduino","digital","Arduino UNO, two line sensors","Left OUT → D2; right OUT → D3; VCC/GND → supply","Reads two sensor outputs for line-following experiments."],
[329,"Arduino Button Counter Input","Arduino","button","Arduino UNO, push button","Button → D2 and GND","Displays button state; use Serial Monitor to observe presses."],
[330,"Arduino Automatic Night Light Demo","Arduino","analog","Arduino UNO, LDR module, LED","LDR AO → A0; LED → D13","Reads light level; LED output can be added after choosing a threshold."],
[331,"Arduino ESP32 LED Blink","ESP32","led","ESP32 development board, LED, resistor","LED anode → GPIO 2 through resistor; cathode → GND","Blinks an LED using an ESP32 GPIO."],
[332,"ESP32 Push Button Monitor","ESP32","button","ESP32 board, push button, LED","Button → GPIO 4 and GND; LED → GPIO 2","Button controls an LED using internal pull-up."],
[333,"ESP32 LDR Light Monitor","ESP32","analog","ESP32 board, LDR module","AO → GPIO 34; GND → GND; VCC → suitable supply","Reads analog light sensor values."],
[334,"ESP32 Soil Moisture Monitor","ESP32","analog","ESP32 board, soil moisture sensor","AO → GPIO 34; GND → GND; supply as specified by sensor","Displays soil sensor values."],
[335,"ESP32 Potentiometer Monitor","ESP32","analog","ESP32 board, potentiometer","Middle pin → GPIO 34; outer pins → 3.3V and GND","Reads potentiometer voltage."],
[336,"ESP32 Ultrasonic Distance Monitor","ESP32","ultra","ESP32 board, HC-SR04, voltage divider","TRIG → GPIO 5; ECHO → GPIO 18 through voltage divider; GND common","Measures distance. HC-SR04 echo must be reduced to 3.3V for ESP32."],
[337,"ESP32 Servo Sweep","ESP32","servo","ESP32 board, SG90 servo, suitable external 5V supply","Signal → GPIO 18; external supply GND joined to ESP32 GND","Moves a servo between three positions. Do not power servo from GPIO."],
[338,"ESP32 PIR Motion Monitor","ESP32","motion","ESP32 board, PIR module, LED","PIR OUT → GPIO 27; LED → GPIO 2; common GND","Detects motion and controls an LED."],
[339,"ESP32 Buzzer Beep","ESP32","buzzer","ESP32 board, passive buzzer","Buzzer + → GPIO 25; - → GND","Produces a repeating tone."],
[340,"ESP32 RGB LED Cycle","ESP32","rgb","ESP32 board, RGB LED, three resistors","R → GPIO 25; G → GPIO 26; B → GPIO 27; common GND","Cycles RGB channels using PWM-style output. Check LED polarity."],
[341,"ESP32 Touch Pin Monitor 4","ESP32","touch","ESP32 board, jumper wire","Touch pad → GPIO 4","Reads the ESP32 touch-capable GPIO 4."],
[342,"ESP32 Touch Pin Monitor 15","ESP32","touch","ESP32 board, jumper wire","Touch pad → GPIO 15","Reads the ESP32 touch-capable GPIO 15."],
[343,"ESP32 Touch Pin Monitor 27","ESP32","touch","ESP32 board, jumper wire","Touch pad → GPIO 27","Reads the ESP32 touch-capable GPIO 27."],
[344,"ESP32 Touch Pin Monitor 32","ESP32","touch","ESP32 board, jumper wire","Touch pad → GPIO 32","Reads the ESP32 touch-capable GPIO 32."],
[345,"ESP32 Touch Pin Monitor 33","ESP32","touch","ESP32 board, jumper wire","Touch pad → GPIO 33","Reads the ESP32 touch-capable GPIO 33."],
[346,"ESP32 Sound Sensor Monitor","ESP32","analog","ESP32 board, sound sensor module","AO → GPIO 34; ensure output never exceeds 3.3V","Displays analog sound sensor readings."],
[347,"ESP32 Rain Sensor Monitor","ESP32","analog","ESP32 board, rain sensor module","AO → GPIO 34; ensure output never exceeds 3.3V","Displays rain sensor readings."],
[348,"ESP32 Water Level Monitor","ESP32","analog","ESP32 board, water level sensor","Signal → GPIO 34; sensor supply as specified; output max 3.3V","Displays water sensor readings."],
[349,"ESP32 Joystick X Monitor","ESP32","analog","ESP32 board, joystick module","VRx → GPIO 34; power joystick from 3.3V","Reads joystick X-axis."],
[350,"ESP32 Joystick Y Monitor","ESP32","analog","ESP32 board, joystick module","VRy → GPIO 35; power joystick from 3.3V","Reads joystick Y-axis."],
[351,"ESP32 IR Obstacle Monitor","ESP32","digital","ESP32 board, IR obstacle sensor","OUT → GPIO 27; ensure output is 3.3V-compatible","Reads obstacle sensor output."],
[352,"ESP32 Tilt Sensor Monitor","ESP32","digital","ESP32 board, tilt switch","One side → GPIO 4; other side → GND","Reads tilt switch state."],
[353,"ESP32 Reed Switch Monitor","ESP32","digital","ESP32 board, reed switch, magnet","Switch → GPIO 4 and GND","Reads magnetic switch state."],
[354,"ESP32 Vibration Sensor Monitor","ESP32","digital","ESP32 board, vibration sensor module","DO → GPIO 27; output must be 3.3V-compatible","Reads vibration detection output."],
[355,"ESP32 Hall Sensor Digital Monitor","ESP32","digital","ESP32 board, Hall sensor module","DO → GPIO 27; output must be 3.3V-compatible","Reads magnetic detection output."],
[356,"ESP32 LED Status Indicator","ESP32","led","ESP32 board, LED, resistor","LED → GPIO 2 through resistor; cathode → GND","Uses an LED as a simple status indicator."],
[357,"ESP32 Button State Display","ESP32","button","ESP32 board, push button","Button → GPIO 4 and GND","Prints button state to Serial Monitor."],
[358,"ESP32 Analog Temperature Reader","ESP32","analog","ESP32 board, analog temperature sensor","OUT → GPIO 34; output must be 3.3V-compatible","Displays raw analog temperature sensor readings."],
[359,"ESP32 Gas Sensor Analog Demo","ESP32","analog","ESP32 board, gas sensor module","AO → GPIO 34 through suitable level scaling; common GND","Displays sensor readings; not a certified gas detector."],
[360,"ESP32 Flame Sensor Analog Demo","ESP32","analog","ESP32 board, flame sensor module","AO → GPIO 34; output must be 3.3V-compatible","Displays sensor readings for supervised education only."],
[361,"ESP32 Light Threshold Indicator","ESP32","analog","ESP32 board, LDR module, LED","AO → GPIO 34; LED → GPIO 2","Reads light level; use the LED output as an indicator."],
[362,"ESP32 Motion LED Indicator","ESP32","motion","ESP32 board, PIR sensor, LED","PIR OUT → GPIO 27; LED → GPIO 2","Turns on an indicator when motion is detected."],
[363,"ESP32 Ultrasonic Parking Display","ESP32","ultra","ESP32 board, HC-SR04, voltage divider","TRIG → GPIO 5; ECHO → GPIO 18 through divider","Displays distance for a parking model."],
[364,"ESP32 Servo Position Demo","ESP32","servo","ESP32 board, servo, external 5V supply","Servo signal → GPIO 18; common GND","Demonstrates three servo positions."],
[365,"ESP32 Buzzer Alert Demo","ESP32","buzzer","ESP32 board, passive buzzer","Buzzer + → GPIO 25; - → GND","Plays a simple alert tone."],
[366,"ESP32 RGB Colour Demonstration","ESP32","rgb","ESP32 board, RGB LED, resistors","R → GPIO 25; G → GPIO 26; B → GPIO 27","Demonstrates RGB channel switching."],
[367,"ESP32 Analog Input Graph Data","ESP32","analog","ESP32 board, potentiometer","Middle pin → GPIO 34; outer pins → 3.3V and GND","Streams analog values for plotting on a computer."],
[368,"ESP32 Dual Analog Monitor","ESP32","analog","ESP32 board, two analog sensors","Sensor 1 → GPIO 34; sensor 2 → GPIO 35; max 3.3V","Reads two analog channels."],
[369,"ESP32 Dual Digital Sensor Monitor","ESP32","digital","ESP32 board, two digital sensors","Sensor 1 OUT → GPIO 26; sensor 2 OUT → GPIO 27","Reads two digital sensor outputs."],
[370,"ESP32 Button Controlled Buzzer","ESP32","button","ESP32 board, button, passive buzzer","Button → GPIO 4 and GND; buzzer → GPIO 25","Button press activates the buzzer."],
[371,"Arduino Two LED Alternator","Arduino","led","Arduino UNO, two LEDs, two resistors","LED 1 → D12; LED 2 → D13 through resistors","Alternates two LEDs."],
[372,"Arduino Three LED Sequence","Arduino","led","Arduino UNO, three LEDs, resistors","LEDs → D11, D12, D13 through resistors","Runs a three-LED sequence."],
[373,"Arduino Four LED Sequence","Arduino","led","Arduino UNO, four LEDs, resistors","LEDs → D8, D9, D10, D11 through resistors","Runs a four-LED sequence."],
[374,"Arduino Digital Sensor Serial Test","Arduino","digital","Arduino UNO, digital sensor module","OUT → D2; VCC/GND → module-rated supply","Displays a digital sensor state."],
[375,"Arduino Analog Sensor Serial Test","Arduino","analog","Arduino UNO, analog sensor module","AO → A0; supply as specified","Displays raw analog readings."],
[376,"Arduino Ultrasonic Threshold Indicator","Arduino","ultra","Arduino UNO, HC-SR04, LED","TRIG → D9; ECHO → D10; LED → D13","Displays distance; use the reading to study distance thresholds."],
[377,"Arduino Servo Centre Position","Arduino","servo","Arduino UNO, servo","Signal → D6; suitable external supply; common GND","Moves servo to the centre position."],
[378,"Arduino Servo Angle Steps","Arduino","servo","Arduino UNO, servo","Signal → D6; suitable external supply; common GND","Moves servo through selected angles."],
[379,"Arduino Buzzer Frequency Demo","Arduino","buzzer","Arduino UNO, passive buzzer","Buzzer + → D8; - → GND","Plays a sequence of tones."],
[380,"Arduino Sound Level Serial Plotter","Arduino","analog","Arduino UNO, sound sensor module","AO → A0; supply as specified","Streams analog sound readings for Serial Plotter."],
[381,"ESP32 Serial Sensor Dashboard Data","ESP32","analog","ESP32 board, potentiometer","Middle pin → GPIO 34; outer pins → 3.3V and GND","Streams analog readings for a serial dashboard."],
[382,"ESP32 Ultrasonic Sensor Test 2","ESP32","ultra","ESP32 board, HC-SR04, voltage divider","TRIG → GPIO 16; ECHO → GPIO 17 through divider","Measures distance using a second GPIO pair."],
[383,"ESP32 PIR Sensor Test 2","ESP32","motion","ESP32 board, PIR module","OUT → GPIO 26; output must be 3.3V-compatible","Reads PIR motion output."],
[384,"ESP32 Servo Sweep Test 2","ESP32","servo","ESP32 board, servo, external supply","Signal → GPIO 19; common GND","Demonstrates servo movement."],
[385,"ESP32 Buzzer Tone Test 2","ESP32","buzzer","ESP32 board, passive buzzer","Buzzer + → GPIO 26; - → GND","Plays a repeating tone."],
[386,"ESP32 RGB LED Test 2","ESP32","rgb","ESP32 board, RGB LED, resistors","R → GPIO 16; G → GPIO 17; B → GPIO 18","Tests each RGB channel."],
[387,"ESP32 LDR Threshold Study","ESP32","analog","ESP32 board, LDR module","AO → GPIO 35; output max 3.3V","Displays light readings for threshold experiments."],
[388,"ESP32 Soil Sensor Data Test","ESP32","analog","ESP32 board, soil moisture module","AO → GPIO 34; output max 3.3V","Displays soil sensor readings."],
[389,"ESP32 Water Sensor Data Test","ESP32","analog","ESP32 board, water level module","Signal → GPIO 35; output max 3.3V","Displays water level readings."],
[390,"ESP32 Potentiometer Data Test","ESP32","analog","ESP32 board, potentiometer","Middle pin → GPIO 32; outer pins → 3.3V and GND","Displays potentiometer readings."],
[391,"Arduino Smart Room Motion Demo","Arduino","motion","Arduino UNO, PIR module, LED","PIR OUT → D2; LED → D13","Demonstrates motion-triggered room indicator."],
[392,"Arduino Parking Distance Demo","Arduino","ultra","Arduino UNO, HC-SR04, buzzer","TRIG → D9; ECHO → D10; buzzer → D8","Measures distance and prints it to Serial Monitor."],
[393,"Arduino Mini Weather Sensor Input","Arduino","analog","Arduino UNO, analog sensor module","Sensor OUT → A0; supply as specified","Reads a sensor input for a weather-station experiment."],
[394,"Arduino Smart Plant Sensor Display","Arduino","analog","Arduino UNO, soil moisture sensor","AO → A0; VCC/GND → sensor-rated supply","Displays soil moisture readings."],
[395,"Arduino Electronic Switch Input","Arduino","button","Arduino UNO, push button, LED","Button → D2 and GND; LED → D13","Uses a push button as a simple electronic switch."],
[396,"ESP32 Smart Plant Sensor Input","ESP32","analog","ESP32 board, soil sensor","AO → GPIO 34; output max 3.3V","Reads soil sensor data for a plant-monitoring project."],
[397,"ESP32 Room Motion Sensor Input","ESP32","motion","ESP32 board, PIR module, LED","PIR OUT → GPIO 27; LED → GPIO 2","Displays motion state and controls an indicator."],
[398,"ESP32 Distance Sensor Input","ESP32","ultra","ESP32 board, HC-SR04, voltage divider","TRIG → GPIO 5; ECHO → GPIO 18 through divider","Measures distance for a robotics experiment."],
[399,"ESP32 Servo Mechanism Demo","ESP32","servo","ESP32 board, servo, external 5V supply","Signal → GPIO 19; common GND","Demonstrates a simple servo-operated mechanism."],
[400,"ROBO WORLD Sensor Learning Station","ESP32","analog","ESP32 board, potentiometer, LED","Potentiometer middle → GPIO 34; LED → GPIO 2; power from 3.3V","Reads an analog input and provides a basic learning-station indicator."]
];

roboWorldExtraProjects.forEach(function(item) {
  const [id, name, category, type, components, wiring, working] = item;

  const isESP32 = category === "ESP32";
  const pin = {};

  if (type === "led") pin.led = isESP32 ? 2 : 13;
  if (type === "button") {
    pin.input = isESP32 ? 4 : 2;
    pin.led = isESP32 ? 2 : 13;
  }
  if (type === "analog") pin.analog = isESP32 ? 34 : "A0";
  if (type === "ultra") {
    pin.trig = isESP32 ? 5 : 9;
    pin.echo = isESP32 ? 18 : 10;
  }
  if (type === "servo") pin.servo = isESP32 ? 18 : 6;
  if (type === "buzzer") pin.buzzer = isESP32 ? 25 : 8;
  if (type === "motion") {
    pin.input = isESP32 ? 27 : 2;
    pin.led = isESP32 ? 2 : 13;
  }
  if (type === "digital") pin.input = isESP32 ? 27 : 2;
  if (type === "touch") pin.input = Number(wiring.match(/GPIO (\d+)/)?.[1] || 4);
  if (type === "rgb") {
    pin.r = isESP32 ? 25 : 9;
    pin.g = isESP32 ? 26 : 10;
    pin.b = isESP32 ? 27 : 11;
  }

  projects.push({
    id: id,
    name: name,
    category: category,
    level: "Beginner",
    components: Array.isArray(components) ? components : components.split(",").map(x => x.trim()),
    wiring: wiring,
    working: working,
    code: roboWorldMakeCode(type, pin, isESP32)
  });
});

if (typeof renderProjects === "function") {
  renderProjects();
}

console.log("ROBO WORLD: Projects 301 to 400 added.");

function showProject(id) {
  const project = projects.find(item => Number(item.id) === Number(id));

  if (!project) {
    alert("Project not found!");
    return;
  }

  const modal = document.getElementById("detailsModal");
  const detailsBox = document.getElementById("modalDetails");

  if (!modal || !detailsBox) {
    alert("Details modal HTML missing!");
    return;
  }

  const t = translations[currentLanguage];

  // Text किंवा Array दोन्ही स्वरूप स्वीकारतो
  const components = Array.isArray(project.components)
    ? project.components
    : [project.components || "Not provided"];

  const wiring = Array.isArray(project.wiring)
    ? project.wiring
    : [project.wiring || "Not provided"];

  detailsBox.innerHTML = `
    <h2>${project.id}. ${project.name}</h2>
    <p><b>${t.level}:</b> ${project.level || "Beginner"}</p>

    <h3>${t.parts}</h3>
    <ul>
      ${components.map(item => `<li>${escapeHTML(String(item))}</li>`).join("")}
    </ul>

    <h3>${t.wiring}</h3>
    <ol>
      ${wiring.map(item => `<li>${escapeHTML(String(item))}</li>`).join("")}
    </ol>

    <h3>${t.working}</h3>
    <p>${escapeHTML(String(project.working || "Information unavailable"))}</p>

    <h3>${t.code}</h3>
    <pre><code>${escapeHTML(String(project.code || "// Code unavailable"))}</code></pre>

    <button type="button" onclick="copyProjectCode(${project.id})">
      Copy Arduino Code
    </button>
  `;

  modal.style.display = "block";
}
