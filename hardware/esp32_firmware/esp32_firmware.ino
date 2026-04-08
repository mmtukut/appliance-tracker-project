/*
 * Electrical Appliance Maintenance Tracking System
 * ESP32 Firmware
 * 
 * This firmware reads current sensors (ACS712), controls relays,
 * and communicates with the backend server via HTTP.
 */

#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

// ====================================
// CONFIGURATION - Edit these values
// ====================================
#define WIFI_SSID "YourOfficeWiFi"
#define WIFI_PASSWORD "YourWiFiPassword"
#define SERVER_URL "http://192.168.1.100:5000"
#define DEVICE_ID "ESP32-001"

// ====================================
// PIN DEFINITIONS
// ====================================
// Relay pins (8 channels)
const int RELAY_PINS[8] = {25, 26, 27, 14, 12, 13, 15, 2};

// ACS712 sensor pins (ADC)
const int SENSOR_PINS[8] = {36, 39, 34, 35, 32, 33, 25, 26};

// ====================================
// CALIBRATION CONSTANTS
// ====================================
const float VOLTAGE_DIVIDER_RATIO = 0.66;  // 3.3V / 5V
const float ACS712_SENSITIVITY = 0.100;    // 100mV/A for 20A variant
const float ADC_TO_VOLTAGE = 3.3 / 4095.0; // 12-bit ADC
const float ZERO_CURRENT_OFFSET = 2.5;     // ACS712 outputs 2.5V at 0A

// ====================================
// TIMING CONSTANTS
// ====================================
const unsigned long SENSOR_READ_INTERVAL = 5000;  // 5 seconds
const unsigned long COMMAND_CHECK_INTERVAL = 2000; // 2 seconds
const unsigned long WIFI_RECONNECT_INTERVAL = 10000; // 10 seconds

// ====================================
// GLOBAL VARIABLES
// ====================================
unsigned long lastSensorRead = 0;
unsigned long lastCommandCheck = 0;
unsigned long lastWiFiCheck = 0;
bool relayStates[8] = {false, false, false, false, false, false, false, false};

// ====================================
// SETUP FUNCTION
// ====================================
void setup() {
  Serial.begin(115200);
  Serial.println("\n\n=================================");
  Serial.println("Appliance Tracker ESP32 Starting");
  Serial.println("=================================\n");
  
  // Initialize relay pins as OUTPUT
  for (int i = 0; i < 8; i++) {
    pinMode(RELAY_PINS[i], OUTPUT);
    digitalWrite(RELAY_PINS[i], LOW);  // All relays OFF initially
  }
  
  // Initialize sensor pins as INPUT
  for (int i = 0; i < 8; i++) {
    pinMode(SENSOR_PINS[i], INPUT);
  }
  
  // Connect to WiFi
  connectWiFi();
  
  Serial.println("\n✅ Setup complete! Starting main loop...\n");
}

// ====================================
// MAIN LOOP
// ====================================
void loop() {
  unsigned long currentMillis = millis();
  
  // Check WiFi connection
  if (currentMillis - lastWiFiCheck >= WIFI_RECONNECT_INTERVAL) {
    lastWiFiCheck = currentMillis;
    if (WiFi.status() != WL_CONNECTED) {
      Serial.println("⚠️  WiFi disconnected! Reconnecting...");
      connectWiFi();
    }
  }
  
  // Read sensors and send data
  if (currentMillis - lastSensorRead >= SENSOR_READ_INTERVAL) {
    lastSensorRead = currentMillis;
    readAndSendSensorData();
  }
  
  // Check for control commands
  if (currentMillis - lastCommandCheck >= COMMAND_CHECK_INTERVAL) {
    lastCommandCheck = currentMillis;
    checkForControlCommands();
  }
  
  delay(100);  // Small delay to prevent WDT resets
}

// ====================================
// WIFI CONNECTION
// ====================================
void connectWiFi() {
  Serial.print("Connecting to WiFi: ");
  Serial.println(WIFI_SSID);
  
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  
  int attempts = 0;
  while (WiFi.status() != WL_CONNECTED && attempts < 20) {
    delay(500);
    Serial.print(".");
    attempts++;
  }
  
  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("\n✅ WiFi connected!");
    Serial.print("IP Address: ");
    Serial.println(WiFi.localIP());
  } else {
    Serial.println("\n❌ WiFi connection failed!");
  }
}

// ====================================
// READ CURRENT SENSOR
// ====================================
float readCurrentSensor(int channel) {
  // Read ADC value multiple times and average
  long sum = 0;
  for (int i = 0; i < 10; i++) {
    sum += analogRead(SENSOR_PINS[channel]);
    delay(10);
  }
  int avgValue = sum / 10;
  
  // Convert ADC to voltage
  float voltage = avgValue * ADC_TO_VOLTAGE * VOLTAGE_DIVIDER_RATIO;
  
  // Convert voltage to current
  // ACS712 output: 2.5V at 0A, +100mV per Amp
  float current = abs((voltage - ZERO_CURRENT_OFFSET) / ACS712_SENSITIVITY);
  
  return current;
}

// ====================================
// READ AND SEND SENSOR DATA
// ====================================
void readAndSendSensorData() {
  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("⚠️  Cannot send data - WiFi not connected");
    return;
  }
  
  Serial.println("\n📊 Reading sensors...");
  
  // Create JSON payload
  StaticJsonDocument<1024> doc;
  doc["esp32_id"] = DEVICE_ID;
  JsonArray readings = doc.createNestedArray("readings");
  
  for (int i = 0; i < 8; i++) {
    float current = readCurrentSensor(i);
    bool relayState = relayStates[i];
    
    JsonObject reading = readings.createNestedObject();
    reading["channel"] = i + 1;
    reading["current"] = current;
    reading["relay_state"] = relayState;
    
    Serial.printf("  Channel %d: %.3fA (Relay: %s)\n", 
                  i + 1, current, relayState ? "ON" : "OFF");
  }
  
  // Serialize to string
  String jsonString;
  serializeJson(doc, jsonString);
  
  // Send HTTP POST request
  HTTPClient http;
  http.begin(String(SERVER_URL) + "/api/sensor-data");
  http.addHeader("Content-Type", "application/json");
  
  int httpCode = http.POST(jsonString);
  
  if (httpCode > 0) {
    if (httpCode == 200) {
      Serial.println("✅ Data sent successfully");
    } else {
      Serial.printf("⚠️  Server returned code: %d\n", httpCode);
    }
  } else {
    Serial.printf("❌ HTTP POST failed: %s\n", http.errorToString(httpCode).c_str());
  }
  
  http.end();
}

// ====================================
// CHECK FOR CONTROL COMMANDS
// ====================================
void checkForControlCommands() {
  if (WiFi.status() != WL_CONNECTED) {
    return;
  }
  
  HTTPClient http;
  http.begin(String(SERVER_URL) + "/api/devices/" + DEVICE_ID + "/commands");
  
  int httpCode = http.GET();
  
  if (httpCode == 200) {
    String payload = http.getString();
    
    StaticJsonDocument<512> doc;
    DeserializationError error = deserializeJson(doc, payload);
    
    if (!error && doc["success"]) {
      JsonArray commands = doc["data"]["commands"];
      
      for (JsonObject cmd : commands) {
        int channel = cmd["channel"];
        bool state = cmd["relay_state"];
        
        if (channel >= 1 && channel <= 8) {
          setRelay(channel - 1, state);
          Serial.printf("🎛️  Command received: Channel %d → %s\n", 
                        channel, state ? "ON" : "OFF");
        }
      }
    }
  }
  
  http.end();
}

// ====================================
// SET RELAY STATE
// ====================================
void setRelay(int channel, bool state) {
  if (channel >= 0 && channel < 8) {
    digitalWrite(RELAY_PINS[channel], state ? HIGH : LOW);
    relayStates[channel] = state;
    delay(50);  // Small delay for relay activation
  }
}
