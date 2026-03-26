/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Cpu, 
  Lightbulb, 
  Zap, 
  Settings, 
  Layers, 
  Code, 
  ArrowRight, 
  Github, 
  ExternalLink,
  Terminal,
  Activity,
  Thermometer,
  Ruler,
  Monitor,
  ArrowLeft,
  Copy,
  Check,
  Info,
  Link as LinkIcon,
  ShoppingCart,
  ShieldCheck,
  CloudSun,
  Sprout
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Task {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  icon: React.ReactNode;
  tags: string[];
  fullDetails?: {
    whatItDoes: string[];
    realLifeUse: string[];
    components: string[];
    pins: { component: string; pin: string }[];
    howItWorks: { mode: string; description: string }[];
    code: string;
    image?: string;
    wokwiUrl?: string;
  };
}

const tasks: Task[] = [
  {
    id: 'smart-agriculture',
    title: 'Smart Agriculture Monitoring System',
    difficulty: 'Advanced',
    description: 'A comprehensive environmental monitoring system for agriculture, tracking soil moisture, light, water levels, and air quality.',
    icon: <Sprout className="w-6 h-6" />,
    tags: ['Agriculture', 'Monitoring', 'Sensors', 'Safety'],
    fullDetails: {
      image: "https://raw.githubusercontent.com/wokwi/wokwi-features/master/images/wokwi-arduino-uno.png", // Placeholder
      whatItDoes: [
        "Monitor Temperature & Humidity (DHT22)",
        "Track Soil Moisture levels",
        "Measure Light Intensity (LDR)",
        "Monitor Water Tank Level (Ultrasonic)",
        "Detect Gas/Air Quality (MQ-2)",
        "Display status on LCD",
        "Alert using LEDs and Buzzer"
      ],
      realLifeUse: [
        "Smart agriculture",
        "Greenhouse monitoring",
        "Automatic irrigation systems",
        "Farm environmental monitoring",
        "Food production monitoring"
      ],
      components: [
        "Arduino Uno",
        "DHT22 (Temp + Hum)",
        "Soil Moisture Sensor (or Potentiometer)",
        "LDR (Photoresistor)",
        "HC-SR04 Ultrasonic Sensor",
        "MQ-2 Gas Sensor",
        "LCD 16x2 I2C",
        "Buzzer",
        "LEDs (Green, Yellow, Red)",
        "Resistors",
        "Breadboard"
      ],
      pins: [
        { component: "DHT22 DATA", pin: "D2" },
        { component: "Soil Sensor AO", pin: "A2" },
        { component: "LDR AO", pin: "A0" },
        { component: "MQ-2 AO", pin: "A1" },
        { component: "Ultrasonic TRIG", pin: "D4" },
        { component: "Ultrasonic ECHO", pin: "D5" },
        { component: "Green LED", pin: "D6" },
        { component: "Yellow LED", pin: "D7" },
        { component: "Red LED", pin: "D8" },
        { component: "Buzzer", pin: "D9" },
        { component: "LCD SDA", pin: "A4" },
        { component: "LCD SCL", pin: "A5" }
      ],
      howItWorks: [
        { mode: "Soil Monitoring", description: "Detects if soil is dry and needs water." },
        { mode: "Environmental Tracking", description: "Monitors temperature and light levels for optimal crop growth." },
        { mode: "Resource Management", description: "Tracks water tank levels to ensure supply." },
        { mode: "Safety Alerts", description: "Detects dangerous gas levels and triggers alarms." }
      ],
      wokwiUrl: "https://wokwi.com/projects/459537607924272129",
      code: `#include <DHT.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

#define DHTPIN 2
#define DHTTYPE DHT22

#define SOIL_PIN A2
#define LDR_PIN A0
#define MQ2_PIN A1

#define TRIG_PIN 4
#define ECHO_PIN 5

#define GREEN_LED 6
#define YELLOW_LED 7
#define RED_LED 8
#define BUZZER 9

DHT dht(DHTPIN, DHTTYPE);
LiquidCrystal_I2C lcd(0x27, 16, 2);

long readDistance() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  long duration = pulseIn(ECHO_PIN, HIGH);
  return duration * 0.034 / 2;
}

void setup() {
  Serial.begin(9600);
  dht.begin();
  lcd.init();
  lcd.backlight();

  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);

  pinMode(GREEN_LED, OUTPUT);
  pinMode(YELLOW_LED, OUTPUT);
  pinMode(RED_LED, OUTPUT);
  pinMode(BUZZER, OUTPUT);
}

void loop() {
  float temp = dht.readTemperature();
  float hum = dht.readHumidity();

  int soil = analogRead(SOIL_PIN);
  int lightValue = analogRead(LDR_PIN);
  int gas = analogRead(MQ2_PIN);
  long waterLevel = readDistance();

  bool soilDry = soil < 400;
  bool hot = temp > 30;
  bool lowLight = lightValue < 400;
  bool waterLow = waterLevel > 150;
  bool gasAlert = gas > 700;

  digitalWrite(GREEN_LED, LOW);
  digitalWrite(YELLOW_LED, LOW);
  digitalWrite(RED_LED, LOW);
  digitalWrite(BUZZER, LOW);

  lcd.setCursor(0, 0);
  lcd.print("T:");
  lcd.print(temp);
  lcd.print(" H:");
  lcd.print(hum);

  lcd.setCursor(0, 1);

  if (gasAlert) {
    lcd.print("Gas Danger!   ");
    digitalWrite(RED_LED, HIGH);
    digitalWrite(BUZZER, HIGH);
  }
  else if (soilDry || hot || lowLight || waterLow) {
    lcd.print("Warning!      ");
    digitalWrite(YELLOW_LED, HIGH);
  }
  else {
    lcd.print("All Good      ");
    digitalWrite(GREEN_LED, HIGH);
  }

  Serial.print("Temp: ");
  Serial.print(temp);
  Serial.print(" Soil: ");
  Serial.print(soil);
  Serial.print(" Light: ");
  Serial.print(lightValue);
  Serial.print(" Water: ");
  Serial.print(waterLevel);
  Serial.print(" Gas: ");
  Serial.println(gas);

  delay(2000);
}`
    }
  },
  {
    id: 'smart-city-env',
    title: 'Smart City Environmental Sensing and Energy Saving System',
    difficulty: 'Advanced',
    description: 'A smart streetlight and environmental monitoring system that automates public area lighting and safety based on real-time sensor data.',
    icon: <CloudSun className="w-6 h-6" />,
    tags: ['Smart City', 'Energy Saving', 'Automation', 'Environment'],
    fullDetails: {
      image: "https://raw.githubusercontent.com/wokwi/wokwi-features/master/images/wokwi-arduino-uno.png", // Placeholder
      whatItDoes: [
        "Detect day/night using light sensing",
        "Detect people or vehicles using motion/object sensing",
        "Monitor temperature and humidity",
        "Warn about gas or smoke detection",
        "Display live environmental data on LCD",
        "Automatically control lights, buzzer, and ventilation"
      ],
      realLifeUse: [
        "Smart city street lighting",
        "Public area automation",
        "Energy-efficient urban systems",
        "Environmental and air quality monitoring"
      ],
      components: [
        "Arduino Uno",
        "Breadboard",
        "DHT22 (Temp + Hum)",
        "LDR (Light Sensor)",
        "10k Resistor (Voltage Divider)",
        "HC-SR04 Ultrasonic Sensor",
        "PIR Motion Sensor",
        "MQ-2 Gas Sensor",
        "16x2 LCD with I2C",
        "3 LEDs (Green, Yellow, Red)",
        "3 Resistors (220Ω)",
        "Buzzer",
        "Servo Motor (Fan Simulation)"
      ],
      pins: [
        { component: "DHT22 Data", pin: "D2" },
        { component: "PIR Sensor", pin: "D3" },
        { component: "Ultrasonic TRIG", pin: "D4" },
        { component: "Ultrasonic ECHO", pin: "D5" },
        { component: "MQ-2 Gas (AO)", pin: "A1" },
        { component: "LDR (Analog)", pin: "A0" },
        { component: "Green LED", pin: "D6" },
        { component: "Yellow LED", pin: "D7" },
        { component: "Red LED", pin: "D8" },
        { component: "Buzzer", pin: "D9" },
        { component: "Servo Motor", pin: "D10" },
        { component: "LCD SDA", pin: "A4" },
        { component: "LCD SCL", pin: "A5" }
      ],
      howItWorks: [
        { mode: "Night Mode", description: "Streetlights activate in dark environments based on LDR readings." },
        { mode: "Smart Lighting", description: "Lights brighten when objects or motion are detected nearby." },
        { mode: "Safety Alerts", description: "Triggers buzzer and red LED if gas/smoke is detected." },
        { mode: "Ventilation", description: "Starts fan (Servo) if temperature exceeds threshold." }
      ],
      wokwiUrl: "https://wokwi.com/projects/459474189416268801",
      code: `#include <DHT.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <Servo.h>

#define DHTPIN 2
#define DHTTYPE DHT22

#define PIR_PIN 3
#define TRIG_PIN 4
#define ECHO_PIN 5

#define GREEN_LED 6
#define YELLOW_LED 7
#define RED_LED 8
#define BUZZER 9
#define SERVO_PIN 10

#define LDR_PIN A0
#define MQ2_PIN A1

DHT dht(DHTPIN, DHTTYPE);
LiquidCrystal_I2C lcd(0x27, 16, 2);
Servo myServo;

long readDistance() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  long duration = pulseIn(ECHO_PIN, HIGH);
  long distance = duration * 0.034 / 2;
  return distance;
}

void setup() {
  pinMode(PIR_PIN, INPUT);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);

  pinMode(GREEN_LED, OUTPUT);
  pinMode(YELLOW_LED, OUTPUT);
  pinMode(RED_LED, OUTPUT);
  pinMode(BUZZER, OUTPUT);

  Serial.begin(9600);
  dht.begin();
  lcd.init();
  lcd.backlight();

  myServo.attach(SERVO_PIN);
  myServo.write(0);

  lcd.setCursor(0, 0);
  lcd.print("Smart Env Sys");
  delay(1500);
  lcd.clear();
}

void loop() {
  float temp = dht.readTemperature();
  float hum = dht.readHumidity();

  int ldrValue = analogRead(LDR_PIN);
  int gasValue = analogRead(MQ2_PIN);
  int motion = digitalRead(PIR_PIN);
  long distance = readDistance();

  bool isDark = ldrValue < 500;
  bool objectNear = distance > 0 && distance < 100;
  bool gasAlert = gasValue > 400;
  bool highTemp = temp > 30;

  digitalWrite(GREEN_LED, LOW);
  digitalWrite(YELLOW_LED, LOW);
  digitalWrite(RED_LED, LOW);
  digitalWrite(BUZZER, LOW);
  myServo.write(0);

  if (isDark) {
    digitalWrite(GREEN_LED, HIGH);
    if (objectNear || motion == HIGH) {
      digitalWrite(YELLOW_LED, HIGH);
    }
  }

  if (gasAlert) {
    digitalWrite(RED_LED, HIGH);
    digitalWrite(BUZZER, HIGH);
  }

  if (highTemp) {
    myServo.write(90);
  }

  lcd.setCursor(0, 0);
  lcd.print("T:");
  lcd.print(temp, 1);
  lcd.print(" H:");
  lcd.print(hum, 0);

  lcd.setCursor(0, 1);
  if (gasAlert) {
    lcd.print("Gas Alert!      ");
  } else if (isDark && (objectNear || motion == HIGH)) {
    lcd.print("Night Active    ");
  } else if (isDark) {
    lcd.print("Night Standby   ");
  } else {
    lcd.print("Day Mode        ");
  }

  delay(1000);
}`
    }
  },
  {
    id: 'room-access',
    title: 'Smart Room Access + Safety Control',
    difficulty: 'Advanced',
    description: 'A comprehensive security and safety system featuring PIN access, motion detection, and environmental monitoring.',
    icon: <ShieldCheck className="w-6 h-6" />,
    tags: ['Security', 'Access Control', 'Safety', 'Sensors'],
    fullDetails: {
      image: "https://raw.githubusercontent.com/wokwi/wokwi-features/master/images/wokwi-arduino-uno.png", // Placeholder
      whatItDoes: [
        "Ultrasonic sensor detects approaching persons",
        "Keypad for secure PIN entry",
        "Servo motor controls door lock",
        "PIR sensor for motion detection inside",
        "DHT22 for high temperature/fire alarm",
        "Pushbutton doorbell with visual/audio feedback",
        "Manual override switch for emergency access"
      ],
      realLifeUse: [
        "Smart office security",
        "Home automation systems",
        "Restricted area access control",
        "Safety monitoring in server rooms"
      ],
      components: [
        "Arduino Uno",
        "4x4 Keypad",
        "Pushbutton",
        "Slide Switch",
        "Servo Motor",
        "LCD 16x2 (I2C)",
        "Buzzer",
        "Red LED",
        "Green LED",
        "Blue LED",
        "PIR Motion Sensor",
        "Ultrasonic Sensor (HC-SR04)",
        "DHT22 Temperature Sensor"
      ],
      pins: [
        { component: "Red LED", pin: "D12" },
        { component: "Green LED", pin: "D13" },
        { component: "Blue LED", pin: "A0" },
        { component: "Buzzer", pin: "D11" },
        { component: "Servo", pin: "D10" },
        { component: "Pushbutton (Doorbell)", pin: "D2" },
        { component: "Slide Switch (Override)", pin: "D3" },
        { component: "PIR Sensor", pin: "A1" },
        { component: "Ultrasonic TRIG", pin: "A2" },
        { component: "Ultrasonic ECHO", pin: "A3" },
        { component: "DHT22 Data", pin: "A4" },
        { component: "LCD SDA", pin: "A4" },
        { component: "LCD SCL", pin: "A5" },
        { component: "Keypad R1-R4", pin: "D4-D7" },
        { component: "Keypad C1-C4", pin: "D8-D9, A5, A6" }
      ],
      howItWorks: [
        { mode: "Proximity Detection", description: "Ultrasonic sensor triggers 'Enter PIN' prompt when someone is near." },
        { mode: "Access Control", description: "Correct PIN opens door (Servo) and lights Green LED; wrong PIN triggers Red LED and Buzzer." },
        { mode: "Safety Monitoring", description: "PIR detects motion; DHT22 triggers alarm if temperature > 35°C." }
      ],
      wokwiUrl: "https://wokwi.com/projects/459558249372827649",
      code: `#include <Servo.h>
#include <DHT.h>
#include <LiquidCrystal_I2C.h>

#define DHTPIN A4
#define DHTTYPE DHT22

Servo doorServo;
DHT dht(DHTPIN, DHTTYPE);
LiquidCrystal_I2C lcd(0x27, 16, 2);

int redLED = 12;
int greenLED = 13;
int blueLED = A0;
int buzzer = 11;
int button = 2;
int manualSwitch = 3;
int pir = A1;
int trig = A2;
int echo = A3;

void setup() {
  pinMode(redLED, OUTPUT);
  pinMode(greenLED, OUTPUT);
  pinMode(blueLED, OUTPUT);
  pinMode(buzzer, OUTPUT);
  pinMode(button, INPUT_PULLUP);
  pinMode(manualSwitch, INPUT_PULLUP);
  pinMode(pir, INPUT);

  doorServo.attach(10);
  doorServo.write(0);

  lcd.init();
  lcd.backlight();
  lcd.print("System Ready");

  dht.begin();
}

void loop() {
  // Manual override
  if (digitalRead(manualSwitch) == LOW) {
    lcd.clear();
    lcd.print("Manual Mode");
    digitalWrite(greenLED, HIGH);
    doorServo.write(90);
    delay(1000);
    return;
  }

  // Doorbell button
  if (digitalRead(button) == LOW) {
    lcd.clear();
    lcd.print("Visitor!");
    digitalWrite(blueLED, HIGH);
    tone(buzzer, 1000, 300);
    delay(1000);
    digitalWrite(blueLED, LOW);
  }

  // Motion detection
  if (digitalRead(pir) == HIGH) {
    lcd.clear();
    lcd.print("Motion Detected");
    delay(1000);
  }

  // Temperature check
  float temp = dht.readTemperature();
  if (temp > 35) {
    lcd.clear();
    lcd.print("High Temp!");
    digitalWrite(redLED, HIGH);
    tone(buzzer, 2000);
    delay(1000);
    noTone(buzzer);
    digitalWrite(redLED, LOW);
  }

  delay(500);
}`
    }
  },
  {
    id: 'vending-machine',
    title: 'Smart Vending Machine System',
    difficulty: 'Advanced',
    description: 'A user interaction project using keypad, LCD, and servo to simulate a real-world vending machine.',
    icon: <ShoppingCart className="w-6 h-6" />,
    tags: ['User Interaction', 'Keypad', 'Servo', 'Automation'],
    fullDetails: {
      image: "https://raw.githubusercontent.com/wokwi/wokwi-features/master/images/wokwi-arduino-uno.png", // Placeholder
      whatItDoes: [
        "User chooses an item using a 4x4 keypad",
        "User confirms selection with a button",
        "System displays messages on a 16x2 LCD",
        "Servo motor rotates to simulate item dispensing",
        "LED indicators and buzzer provide status feedback"
      ],
      realLifeUse: [
        "Vending machines",
        "Ticket machines",
        "ATM-style selection systems",
        "Self-service kiosks"
      ],
      components: [
        "Arduino Uno",
        "Keypad 4x4",
        "Pushbutton (Confirm)",
        "Pushbutton (Cancel)",
        "Servo Motor",
        "LCD 16x2 I2C",
        "Buzzer",
        "LEDs (Green, Yellow, Red)",
        "Resistors (220Ω)",
        "Breadboard"
      ],
      pins: [
        { component: "Green LED", pin: "D2" },
        { component: "Yellow LED", pin: "D3" },
        { component: "Red LED", pin: "D4" },
        { component: "Confirm Button", pin: "D5" },
        { component: "Cancel Button", pin: "D6" },
        { component: "Buzzer", pin: "D8" },
        { component: "Servo", pin: "D9" },
        { component: "Keypad R1-R4", pin: "D10-D13" },
        { component: "Keypad C1-C4", pin: "A0-A3" },
        { component: "LCD SDA/SCL", pin: "A4/A5" }
      ],
      howItWorks: [
        { mode: "Item Selection", description: "User presses 1 (Water), 2 (Juice), or 3 (Snack) on the keypad." },
        { mode: "Confirmation", description: "Pressing the confirm button triggers the servo and buzzer." },
        { mode: "Cancellation", description: "Pressing the cancel button resets the selection." }
      ],
      wokwiUrl: "https://wokwi.com/projects/459578718958070785",
      code: `#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <Servo.h>
#include <Keypad.h>

#define GREEN_LED 2
#define YELLOW_LED 3
#define RED_LED 4

#define CONFIRM_BUTTON 5
#define CANCEL_BUTTON 6

#define BUZZER 8
#define SERVO_PIN 9

LiquidCrystal_I2C lcd(0x27, 16, 2);
Servo dispenserServo;

const byte ROWS = 4;
const byte COLS = 4;

char keys[ROWS][COLS] = {
  {'1','2','3','A'},
  {'4','5','6','B'},
  {'7','8','9','C'},
  {'*','0','#','D'}
};

byte rowPins[ROWS] = {10, 11, 12, 13};
byte colPins[COLS] = {A0, A1, A2, A3};

Keypad keypad = Keypad(makeKeymap(keys), rowPins, colPins, ROWS, COLS);

String selectedItem = "";

void resetOutputs() {
  digitalWrite(GREEN_LED, LOW);
  digitalWrite(YELLOW_LED, LOW);
  digitalWrite(RED_LED, LOW);
  digitalWrite(BUZZER, LOW);
}

void beep(int times, int onTime, int offTime) {
  for (int i = 0; i < times; i++) {
    digitalWrite(BUZZER, HIGH);
    delay(onTime);
    digitalWrite(BUZZER, LOW);
    delay(offTime);
  }
}

void setup() {
  pinMode(GREEN_LED, OUTPUT);
  pinMode(YELLOW_LED, OUTPUT);
  pinMode(RED_LED, OUTPUT);

  pinMode(CONFIRM_BUTTON, INPUT_PULLUP);
  pinMode(CANCEL_BUTTON, INPUT_PULLUP);

  pinMode(BUZZER, OUTPUT);

  lcd.init();
  lcd.backlight();

  dispenserServo.attach(SERVO_PIN);
  dispenserServo.write(0);

  lcd.setCursor(0, 0);
  lcd.print("Vending System");
  lcd.setCursor(0, 1);
  lcd.print("Select 1/2/3");
  delay(2000);
  lcd.clear();
}

void loop() {
  char key = keypad.getKey();

  if (key) {
    if (key == '1') {
      selectedItem = "Water";
      lcd.clear();
      lcd.print("Item: Water");
      lcd.setCursor(0, 1);
      lcd.print("Press Confirm");
      digitalWrite(YELLOW_LED, HIGH);
      beep(1, 100, 100);
    }
    else if (key == '2') {
      selectedItem = "Juice";
      lcd.clear();
      lcd.print("Item: Juice");
      lcd.setCursor(0, 1);
      lcd.print("Press Confirm");
      digitalWrite(YELLOW_LED, HIGH);
      beep(1, 100, 100);
    }
    else if (key == '3') {
      selectedItem = "Snack";
      lcd.clear();
      lcd.print("Item: Snack");
      lcd.setCursor(0, 1);
      lcd.print("Press Confirm");
      digitalWrite(YELLOW_LED, HIGH);
      beep(1, 100, 100);
    }
  }

  // Cancel button pressed
  if (digitalRead(CANCEL_BUTTON) == LOW) {
    selectedItem = "";
    resetOutputs();
    digitalWrite(RED_LED, HIGH);
    lcd.clear();
    lcd.print("Selection");
    lcd.setCursor(0, 1);
    lcd.print("Cancelled");
    beep(2, 100, 100);
    delay(1000);
    lcd.clear();
    lcd.print("Select 1/2/3");
    delay(200);
  }

  // Confirm button pressed
  if (digitalRead(CONFIRM_BUTTON) == LOW && selectedItem != "") {
    resetOutputs();
    digitalWrite(GREEN_LED, HIGH);

    lcd.clear();
    lcd.print("Dispensing...");
    lcd.setCursor(0, 1);
    lcd.print(selectedItem);

    beep(3, 150, 100);

    dispenserServo.write(90);
    delay(1000);
    dispenserServo.write(0);

    delay(1000);

    resetOutputs();
    lcd.clear();
    lcd.print("Take Item");
    lcd.setCursor(0, 1);
    lcd.print("Thank You");
    delay(1500);

    selectedItem = "";
    lcd.clear();
    lcd.print("Select 1/2/3");
  }
}`
    }
  },
  {
    id: 'smart-lighting',
    title: 'Smart Room Lighting with Fan Speed Control',
    difficulty: 'Intermediate',
    description: 'A variable control system where light brightness and fan speed change gradually based on sensor inputs.',
    icon: <Thermometer className="w-6 h-6" />,
    tags: ['Variable Control', 'PWM', 'Sensors', 'Automation'],
    fullDetails: {
      image: "https://raw.githubusercontent.com/wokwi/wokwi-features/master/images/wokwi-arduino-uno.png", // Placeholder
      whatItDoes: [
        "Light brightness changes gradually via potentiometer",
        "Fan speed changes gradually based on temperature (DHT22)",
        "LCD displays real-time brightness and temperature",
        "Buzzer sounds a warning if temperature exceeds 35°C"
      ],
      realLifeUse: [
        "Smart homes",
        "Automatic room lighting",
        "Temperature-based fan control",
        "Energy saving systems"
      ],
      components: [
        "Arduino Uno",
        "Potentiometer",
        "LED",
        "Resistor (220Ω)",
        "Servo Motor (fan simulation)",
        "DHT22 (temperature sensor)",
        "LCD 16x2 I2C",
        "Buzzer",
        "Breadboard"
      ],
      pins: [
        { component: "Potentiometer Middle", pin: "A0" },
        { component: "LED (PWM)", pin: "D3" },
        { component: "Servo (PWM)", pin: "D9" },
        { component: "DHT22 Data", pin: "D2" },
        { component: "Buzzer", pin: "D8" },
        { component: "LCD SDA", pin: "A4" },
        { component: "LCD SCL", pin: "A5" }
      ],
      howItWorks: [
        { mode: "Variable Lighting", description: "Potentiometer input maps to LED brightness (0-255 PWM)." },
        { mode: "Variable Fan Control", description: "Temperature (20-40°C) maps to Servo angle (0-180°) for fan speed simulation." }
      ],
      wokwiUrl: "https://wokwi.com/projects/459549517813764097",
      code: `#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <Servo.h>
#include <DHT.h>

#define POT_PIN A0
#define LED_PIN 3
#define SERVO_PIN 9
#define BUZZER 8
#define DHTPIN 2
#define DHTTYPE DHT22

LiquidCrystal_I2C lcd(0x27, 16, 2);
Servo fanServo;
DHT dht(DHTPIN, DHTTYPE);

void setup() {
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUZZER, OUTPUT);

  fanServo.attach(SERVO_PIN);
  dht.begin();

  lcd.init();
  lcd.backlight();
  Serial.begin(9600);
}

void loop() {
  int potValue = analogRead(POT_PIN);
  int brightness = map(potValue, 0, 1023, 0, 255);
  analogWrite(LED_PIN, brightness);

  float temp = dht.readTemperature();

  int fanSpeed = map(temp, 20, 40, 0, 180);
  fanSpeed = constrain(fanSpeed, 0, 180);
  fanServo.write(fanSpeed);

  if (temp > 35) {
    digitalWrite(BUZZER, HIGH);
  } else {
    digitalWrite(BUZZER, LOW);
  }

  lcd.setCursor(0, 0);
  lcd.print("Bright:");
  lcd.print(brightness);
  lcd.print("   ");

  lcd.setCursor(0, 1);
  lcd.print("Temp:");
  lcd.print(temp);
  lcd.print("C ");

  Serial.print("Brightness: ");
  Serial.print(brightness);
  Serial.print(" Temp: ");
  Serial.println(temp);

  delay(500);
}`
    }
  },
  {
    id: 'traffic-light',
    title: 'Smart Traffic Light System',
    difficulty: 'Beginner',
    description: 'A complete pedestrian warning system with LEDs, buzzer, and LCD display. Perfect for learning output control.',
    icon: <Activity className="w-6 h-6" />,
    tags: ['Basic Output', 'LCD', 'Buzzer', 'Sensors'],
    fullDetails: {
      image: "https://raw.githubusercontent.com/wokwi/wokwi-features/master/images/wokwi-arduino-uno.png", // Placeholder for the circuit diagram
      wokwiUrl: "https://wokwi.com/projects/459546428866456577",
      whatItDoes: [
        "Red LED, Yellow LED, Green LED control",
        "Pedestrian LED control",
        "Buzzer for crossing warnings",
        "LCD for status display",
        "Push button for crossing request"
      ],
      realLifeUse: [
        "Road intersections",
        "Pedestrian crossings",
        "School zones",
        "Hospital crossings",
        "Smart city traffic control"
      ],
      components: [
        "Arduino Uno",
        "LED × 4 (1 red, 1 yellow, 1 green, 1 pedestrian)",
        "Pushbutton",
        "Buzzer",
        "LCD 16x2 I2C",
        "Resistor × 4 for LEDs (220Ω)",
        "Resistor × 1 for button (10kΩ) if needed",
        "Breadboard"
      ],
      pins: [
        { component: "Green LED", pin: "D2" },
        { component: "Yellow LED", pin: "D3" },
        { component: "Red LED", pin: "D4" },
        { component: "Pedestrian LED", pin: "D5" },
        { component: "Button", pin: "D6" },
        { component: "Buzzer", pin: "D7" },
        { component: "LCD SDA", pin: "A4" },
        { component: "LCD SCL", pin: "A5" }
      ],
      howItWorks: [
        { mode: "Normal Mode", description: "Green ON for vehicles, Yellow ON for short time, Red ON for stop. Repeat." },
        { mode: "Pedestrian Request", description: "When button is pressed: traffic light changes to red, pedestrian LED turns ON, buzzer beeps, and LCD shows 'Pedestrian Cross'. After a few seconds, system goes back to normal traffic cycle." }
      ],
      code: `#include <Wire.h>
#include <LiquidCrystal_I2C.h>

#define GREEN_LED 2
#define YELLOW_LED 3
#define RED_LED 4
#define PED_LED 5
#define BUTTON_PIN 6
#define BUZZER 7

LiquidCrystal_I2C lcd(0x27, 16, 2);

bool pedestrianRequest = false;

void setLights(bool greenState, bool yellowState, bool redState, bool pedState) {
  digitalWrite(GREEN_LED, greenState);
  digitalWrite(YELLOW_LED, yellowState);
  digitalWrite(RED_LED, redState);
  digitalWrite(PED_LED, pedState);
}

void beepBuzzer(int times, int onTime, int offTime) {
  for (int i = 0; i < times; i++) {
    digitalWrite(BUZZER, HIGH);
    delay(onTime);
    digitalWrite(BUZZER, LOW);
    delay(offTime);
  }
}

void setup() {
  pinMode(GREEN_LED, OUTPUT);
  pinMode(YELLOW_LED, OUTPUT);
  pinMode(RED_LED, OUTPUT);
  pinMode(PED_LED, OUTPUT);
  pinMode(BUZZER, OUTPUT);

  pinMode(BUTTON_PIN, INPUT_PULLUP);

  lcd.init();
  lcd.backlight();

  lcd.setCursor(0, 0);
  lcd.print("Traffic System");
  delay(1500);
  lcd.clear();
}

void loop() {
  if (digitalRead(BUTTON_PIN) == LOW) {
    pedestrianRequest = true;
  }

  // Green light phase
  setLights(HIGH, LOW, LOW, LOW);
  lcd.setCursor(0, 0);
  lcd.print("Cars: GO       ");
  lcd.setCursor(0, 1);
  lcd.print("Ped: WAIT      ");

  for (int i = 0; i < 50; i++) {
    if (digitalRead(BUTTON_PIN) == LOW) {
      pedestrianRequest = true;
    }
    delay(100);
  }

  // Yellow light phase
  setLights(LOW, HIGH, LOW, LOW);
  lcd.setCursor(0, 0);
  lcd.print("Cars: WAIT     ");
  lcd.setCursor(0, 1);
  lcd.print("Ped: WAIT      ");
  delay(2000);

  // Red light phase
  setLights(LOW, LOW, HIGH, LOW);
  lcd.setCursor(0, 0);
  lcd.print("Cars: STOP     ");
  lcd.setCursor(0, 1);
  lcd.print("Ped: WAIT      ");
  delay(2000);

  // If pedestrian button pressed
  if (pedestrianRequest) {
    setLights(LOW, LOW, HIGH, HIGH);
    lcd.setCursor(0, 0);
    lcd.print("Cars: STOP     ");
    lcd.setCursor(0, 1);
    lcd.print("Ped: CROSS     ");

    for (int i = 0; i < 5; i++) {
      digitalWrite(BUZZER, HIGH);
      delay(300);
      digitalWrite(BUZZER, LOW);
      delay(300);
    }

    pedestrianRequest = false;
  }

  // Back to red shortly before restarting
  setLights(LOW, LOW, HIGH, LOW);
  lcd.setCursor(0, 0);
  lcd.print("Ready...       ");
  lcd.setCursor(0, 1);
  lcd.print("Next Cycle     ");
  delay(1000);
}`
    }
  },
  {
    id: 'blink',
    title: 'Blink an LED',
    difficulty: 'Beginner',
    description: 'The "Hello World" of electronics. Learn how to control a digital output pin.',
    icon: <Lightbulb className="w-6 h-6" />,
    tags: ['Digital Output', 'Delay', 'LED']
  },
  {
    id: 'potentiometer',
    title: 'Analog Input Reading',
    difficulty: 'Beginner',
    description: 'Read values from a potentiometer and map them to control other components.',
    icon: <Zap className="w-6 h-6" />,
    tags: ['Analog Input', 'ADC', 'Serial Monitor']
  },
  {
    id: 'servo',
    title: 'Servo Motor Control',
    difficulty: 'Intermediate',
    description: 'Precise position control using PWM signals and the Servo library.',
    icon: <Settings className="w-6 h-6" />,
    tags: ['PWM', 'Servo Library', 'Motors']
  },
  {
    id: 'ultrasonic',
    title: 'Distance Measurement',
    difficulty: 'Intermediate',
    description: 'Use an HC-SR04 sensor to measure distance using ultrasonic waves.',
    icon: <Ruler className="w-6 h-6" />,
    tags: ['Sensors', 'PulseIn', 'Timing']
  },
  {
    id: 'lcd',
    title: 'LCD Interface',
    difficulty: 'Intermediate',
    description: 'Display text and data on a 16x2 character LCD screen.',
    icon: <Monitor className="w-6 h-6" />,
    tags: ['I2C', 'LiquidCrystal', 'Display']
  }
];

import { generateTaskImage } from './services/gemini';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [copied, setCopied] = useState(false);
  const [aiImage, setAiImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateImage = async (title: string) => {
    setIsGenerating(true);
    const img = await generateTaskImage(title);
    if (img) setAiImage(img);
    setIsGenerating(false);
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (selectedTask) {
    const displayImage = aiImage || selectedTask.fullDetails?.image;

    return (
      <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans selection:bg-[#141414] selection:text-[#E4E3E0]">
        {/* Detail Nav */}
        <nav className="border-b border-[#141414] px-6 py-4 flex justify-between items-center sticky top-0 bg-[#E4E3E0]/80 backdrop-blur-sm z-50">
          <button 
            onClick={() => {
              setSelectedTask(null);
              setAiImage(null);
            }}
            className="flex items-center gap-2 font-bold text-xs uppercase tracking-widest hover:line-through"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Tasks
          </button>
          <div className="flex items-center gap-2">
            <Cpu className="w-6 h-6" />
            <span className="font-bold text-lg tracking-tighter uppercase">UnoHub</span>
          </div>
          <div className="w-24" /> {/* Spacer */}
        </nav>

        <div className="max-w-5xl mx-auto px-6 py-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="px-3 py-1 border border-[#141414] text-[10px] font-bold uppercase tracking-widest">
                {selectedTask.difficulty}
              </span>
              <div className="flex gap-2">
                {selectedTask.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-serif italic opacity-50">#{tag}</span>
                ))}
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-8 leading-none">
              {selectedTask.title}
            </h1>

            <div className="mb-12 border border-[#141414] bg-white p-4 relative group">
              {displayImage ? (
                <img 
                  src={displayImage} 
                  alt="Circuit Diagram" 
                  className={`w-full h-auto transition-all duration-500 ${aiImage ? '' : 'grayscale hover:grayscale-0'}`}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="aspect-video bg-[#141414]/5 flex items-center justify-center border border-dashed border-[#141414]/20">
                  <span className="font-serif italic opacity-40">No preview available</span>
                </div>
              )}
              
              <div className="mt-4 flex justify-between items-center">
                <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest">
                  {aiImage ? 'AI Generated Visualization' : 'Standard Reference Diagram'}
                </span>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleGenerateImage(selectedTask.title)}
                    disabled={isGenerating}
                    className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest border border-[#141414] px-3 py-1 hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors disabled:opacity-50"
                  >
                    {isGenerating ? (
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Activity className="w-3 h-3" />
                      </motion.div>
                    ) : <Zap className="w-3 h-3" />}
                    {isGenerating ? 'Generating...' : 'Regenerate with AI'}
                  </button>

                  {selectedTask.fullDetails?.wokwiUrl && (
                    <a 
                      href={selectedTask.fullDetails.wokwiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest bg-[#141414] text-[#E4E3E0] px-3 py-1 hover:opacity-90 transition-opacity"
                    >
                      <ExternalLink className="w-3 h-3" /> Open in Wokwi
                    </a>
                  )}
                </div>
              </div>
            </div>

            {selectedTask.fullDetails ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left Column: Info */}
                <div className="lg:col-span-2 space-y-12">
                  <section>
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                      <Info className="w-4 h-4" /> Overview
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="p-6 border border-[#141414] bg-white/50">
                        <h3 className="font-bold text-sm uppercase mb-4">What it does</h3>
                        <ul className="space-y-2 text-sm font-serif italic opacity-80">
                          {selectedTask.fullDetails.whatItDoes.map((item, i) => (
                            <li key={i} className="flex gap-2">• {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="p-6 border border-[#141414] bg-white/50">
                        <h3 className="font-bold text-sm uppercase mb-4">Real-life Use</h3>
                        <ul className="space-y-2 text-sm font-serif italic opacity-80">
                          {selectedTask.fullDetails.realLifeUse.map((item, i) => (
                            <li key={i} className="flex gap-2">• {item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                      <Terminal className="w-4 h-4" /> Arduino Code
                    </h2>
                    <div className="relative group">
                      <div className="absolute right-4 top-4 z-10">
                        <button 
                          onClick={() => copyCode(selectedTask.fullDetails!.code)}
                          className="p-2 bg-[#E4E3E0] border border-[#141414] hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors"
                        >
                          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                      <pre className="bg-[#141414] text-[#E4E3E0] p-8 overflow-x-auto font-mono text-sm leading-relaxed border border-[#141414]">
                        <code>{selectedTask.fullDetails.code}</code>
                      </pre>
                    </div>
                  </section>
                </div>

                {/* Right Column: Components & Pins */}
                <div className="space-y-12">
                  <section>
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                      <Layers className="w-4 h-4" /> Components
                    </h2>
                    <div className="space-y-2">
                      {selectedTask.fullDetails.components.map((comp, i) => (
                        <div key={i} className="flex justify-between items-center py-2 border-b border-[#141414]/10 text-sm font-serif italic">
                          <span>{comp}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                      <LinkIcon className="w-4 h-4" /> Pin Connections
                    </h2>
                    <div className="bg-[#141414] text-[#E4E3E0] p-6">
                      <div className="space-y-3">
                        {selectedTask.fullDetails.pins.map((p, i) => (
                          <div key={i} className="flex justify-between items-center text-xs font-mono">
                            <span className="opacity-60">{p.component}</span>
                            <span className="font-bold text-[#E4E3E0]">{p.pin}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  <section>
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                      <Settings className="w-4 h-4" /> Logic
                    </h2>
                    <div className="space-y-4">
                      {selectedTask.fullDetails.howItWorks.map((step, i) => (
                        <div key={i} className="p-4 border border-[#141414] bg-[#141414]/5">
                          <h4 className="font-bold text-[10px] uppercase mb-1">{step.mode}</h4>
                          <p className="text-xs font-serif italic opacity-70">{step.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </div>
            ) : (
              <div className="py-20 text-center border border-dashed border-[#141414] opacity-40">
                <p className="font-serif italic">Detailed documentation for this task is coming soon.</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans selection:bg-[#141414] selection:text-[#E4E3E0]">
      {/* Navigation */}
      <nav className="border-b border-[#141414] px-6 py-4 flex justify-between items-center sticky top-0 bg-[#E4E3E0]/80 backdrop-blur-sm z-50">
        <div className="flex items-center gap-2">
          <Cpu className="w-8 h-8" />
          <span className="font-bold text-xl tracking-tighter uppercase">UnoHub</span>
        </div>
        <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest">
          <a href="#" className="hover:line-through">Home</a>
          <a href="#" className="hover:line-through">Tasks</a>
          <a href="#" className="hover:line-through">Docs</a>
          <a href="#" className="hover:line-through">Community</a>
        </div>
        <button className="border border-[#141414] px-4 py-2 text-xs font-bold uppercase tracking-widest hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <header className="px-6 py-20 md:py-32 border-b border-[#141414]">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-serif italic text-sm opacity-60 uppercase tracking-widest mb-4 block">
              The Ultimate Reference for Arduino Uno
            </span>
            <h1 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.85] uppercase mb-8">
              Master the <br /> 
              <span className="text-stroke">Hardware</span>
            </h1>
            <p className="max-w-xl text-lg md:text-xl opacity-80 mb-12 font-serif italic">
              Explore a curated collection of tasks, projects, and technical documentation 
              designed to take you from blinking LEDs to complex embedded systems.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[#141414] text-[#E4E3E0] px-8 py-4 text-sm font-bold uppercase tracking-widest flex items-center gap-2 group">
                Explore Tasks <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border border-[#141414] px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors">
                View Specs
              </button>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Stats / Technical Specs */}
      <section className="grid grid-cols-2 md:grid-cols-4 border-b border-[#141414]">
        {[
          { label: 'Microcontroller', value: 'ATmega328P' },
          { label: 'Operating Voltage', value: '5V' },
          { label: 'Digital I/O Pins', value: '14' },
          { label: 'Analog Inputs', value: '6' }
        ].map((spec, i) => (
          <div key={i} className="p-8 border-r border-[#141414] last:border-r-0">
            <span className="font-serif italic text-[10px] opacity-50 uppercase tracking-widest block mb-2">
              {spec.label}
            </span>
            <span className="text-2xl font-bold tracking-tight font-mono">
              {spec.value}
            </span>
          </div>
        ))}
      </section>

      {/* Tasks Section */}
      <main className="px-6 py-20 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div>
            <h2 className="text-4xl font-bold tracking-tighter uppercase mb-4">Core Tasks</h2>
            <p className="opacity-60 font-serif italic">Filter by difficulty or project type</p>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map((cat) => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest border border-[#141414] whitespace-nowrap transition-colors ${
                  selectedCategory === cat ? 'bg-[#141414] text-[#E4E3E0]' : 'hover:bg-[#141414]/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#141414] border border-[#141414]">
          {tasks
            .filter(t => selectedCategory === 'All' || t.difficulty === selectedCategory)
            .map((task) => (
            <motion.div 
              layout
              key={task.id}
              onClick={() => setSelectedTask(task)}
              className="bg-[#E4E3E0] p-8 flex flex-col group cursor-pointer hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors duration-300"
            >
              <div className="mb-8 flex justify-between items-start">
                <div className="p-3 border border-current">
                  {task.icon}
                </div>
                <span className="font-serif italic text-[10px] uppercase tracking-widest opacity-50">
                  {task.difficulty}
                </span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight uppercase mb-4 group-hover:underline underline-offset-8">
                {task.title}
              </h3>
              <p className="opacity-70 mb-8 flex-grow font-serif italic leading-relaxed">
                {task.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {task.tags.map(tag => (
                  <span key={tag} className="text-[9px] font-bold uppercase tracking-widest px-2 py-1 border border-current opacity-40">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Technical Features Section */}
      <section className="bg-[#141414] text-[#E4E3E0] px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-8 leading-none">
                Built for <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E4E3E0] to-[#E4E3E0]/30">Reliability</span>
              </h2>
              <div className="space-y-8">
                {[
                  { icon: <Activity className="w-5 h-5" />, title: 'Real-time Execution', desc: 'Deterministic timing for critical control loops and sensor sampling.' },
                  { icon: <Code className="w-5 h-5" />, title: 'C++ Foundation', desc: 'Leverage the power of the Wiring framework and standard C++ libraries.' },
                  { icon: <Layers className="w-5 h-5" />, title: 'Shield Ecosystem', desc: 'Expand functionality instantly with thousands of compatible hardware shields.' }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1">{feature.icon}</div>
                    <div>
                      <h4 className="font-bold uppercase tracking-widest text-sm mb-2">{feature.title}</h4>
                      <p className="opacity-50 font-serif italic text-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-square border border-[#E4E3E0]/20 p-8 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="grid grid-cols-10 h-full w-full">
                  {Array.from({ length: 100 }).map((_, i) => (
                    <div key={i} className="border-[0.5px] border-[#E4E3E0]" />
                  ))}
                </div>
              </div>
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="relative z-10"
              >
                <Cpu className="w-48 h-48 opacity-20" />
              </motion.div>
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex justify-between items-end">
                  <div className="font-mono text-[10px] opacity-40">
                    SYSTEM_STATUS: NOMINAL<br />
                    UPTIME: 99.9%<br />
                    CORE_TEMP: 32°C
                  </div>
                  <Terminal className="w-6 h-6 opacity-40" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#141414] px-6 py-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Cpu className="w-6 h-6" />
            <span className="font-bold text-lg tracking-tighter uppercase">UnoHub</span>
          </div>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest opacity-60">
            <a href="#" className="hover:text-[#141414] transition-colors">Github</a>
            <a href="#" className="hover:text-[#141414] transition-colors">Documentation</a>
            <a href="#" className="hover:text-[#141414] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#141414] transition-colors">Terms</a>
          </div>
          <div className="font-serif italic text-[10px] opacity-40">
            © 2026 UnoHub Project. All rights reserved.
          </div>
        </div>
      </footer>

      <style>{`
        .text-stroke {
          -webkit-text-stroke: 1px #141414;
          color: transparent;
        }
      `}</style>
    </div>
  );
}
