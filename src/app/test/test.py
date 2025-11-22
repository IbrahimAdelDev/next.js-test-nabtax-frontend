import time
import requests
import random
import json

# -----------------------------
#   CONFIG
# -----------------------------
# SENSOR_URL = "https://next-js-test-nabtax-frontend.vercel.app/api/sensor"     # عدّلها لو السيرفر ع السحابة
# ACTUATOR_URL = "https://next-js-test-nabtax-frontend.vercel.app/api/actuator"

SENSOR_URL = "http://localhost:3000/api/sensor"
ACTUATOR_URL = "http://localhost:3000/api/actuator"

SENSOR_INTERVAL = 10     # كل 10 ثواني
ACT_INTERVAL = 30        # كل 30 ثانية


# -----------------------------
#   SENSOR SIMULATION
# -----------------------------
def read_temperature():
    return round(random.uniform(20, 34), 2)

def read_humidity():
    return round(random.uniform(40, 70), 2)

def read_sound():
    return random.randint(20, 80)


# -----------------------------
#   SEND SENSOR DATA
# -----------------------------
def send_sensor_data():
    t = read_temperature()
    h = read_humidity()
    s = read_sound()

    data = [
        {"type": "temperature", "value": t, "stage": "test"},
        {"type": "humidity", "value": h, "stage": "test"},
        {"type": "ph", "value": s, "stage": "test"}
    ]

    payload = {
        "timestamp": int(time.time()),
        "data": data
    }

    try:
        r = requests.post(SENSOR_URL, json=payload, timeout=5)
        print("[SENT]", data, "   Response:", r.status_code)
    except Exception as e:
        print("[ERROR SENDING SENSOR DATA]", e)


# -----------------------------
#   GET ACTUATOR STATE
# -----------------------------
def check_actuator():
    try:
        r = requests.get(ACTUATOR_URL, timeout=5)
        print("[ACTUATOR]", r.text)

        pump = json.loads(r.text).get("pump", 0)
        fan = json.loads(r.text).get("fan", 0)
        led = json.loads(r.text).get("led", 0)

        if pump == 1:
            print(">> Pump ON")
        else:
            print(">> Pump OFF")

        if fan == 1:
            print(">> Fan ON")
        else:
            print(">> Fan OFF")

        if led == 1:
            print(">> LED ON")
        else:
            print(">> LED OFF")

    except Exception as e:
        print("[ERROR GETTING ACTUATOR]", e)


# -----------------------------
#   MAIN LOOP
# -----------------------------
def main():
    print("ESP32 Python Simulator started...")
    last_sensor = 0
    last_act = 0

    while True:
        now = time.time()

        # ارسال بيانات كل دقيقة
        if now - last_sensor >= SENSOR_INTERVAL:
            last_sensor = now
            send_sensor_data()

        # طلب حالة الأكتويتور كل 30 ثانية
        if now - last_act >= ACT_INTERVAL:
            last_act = now
            check_actuator()

        time.sleep(1)


if __name__ == "__main__":
    main()
