import json
import requests
import os

OFFICE_LON, OFFICE_LAT = 24.775185, 42.150596

script_dir = os.path.dirname(os.path.abspath(__file__))
file_path = os.path.join(script_dir, "names.json")

try:
    with open(file_path, "r", encoding="utf-8") as file:
        for line in file:
            if not line.strip():
                continue

            person = json.loads(line)
            name = person.get("name", "unknown")
            lon, lat = person["longitude"], person["latitude"]

            url = f"http://router.project-osrm.org/route/v1/driving/{OFFICE_LON},{OFFICE_LAT};{lon},{lat}?overview=false"

            try:
                res = requests.get(url).json()
                km = res["routes"][0]["distance"] / 1000
                status = "✅" if km <= 100 else "❌"
                print(f"{name}: {km:.2f} km {status}")
            except Exception as e:
                print(f"Error getting route for {name}: {e}")

except FileNotFoundError:
    print(f"Error: Could not find '{file_path}'. Please ensure 'names.json' is in the same folder.")
except json.JSONDecodeError as e:
    print(f"Error parsing JSON data: {e}")