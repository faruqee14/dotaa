import requests
import json
import os

def test_handshake():
    print("🚀 Starting Handshake: OpenDota")
    try:
        response = requests.get("https://api.opendota.com/api/heroes")
        if response.status_code == 200:
            heroes = response.json()
            print(f"✅ Success! Found {len(heroes)} heroes.")
            # Store a sample in .tmp
            with open(".tmp/hero_sample.json", "w") as f:
                json.dump(heroes[:3], f, indent=2)
            return True
        else:
            print(f"❌ Failed: HTTP {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        return False

if __name__ == "__main__":
    test_handshake()
