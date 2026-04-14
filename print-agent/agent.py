import requests
import time
import os
import json
import win32api
import win32print

# ------------------------------
# CONFIGURATION
# ------------------------------

SERVER = "http://localhost:3000"         # your backend URL
SHOP_ID = 1                               # shop id
DEVICE_NAME = "WINDOWS_SHOP_PC"           # device identifier
TOKEN_FILE = "agent_token.json"           # store agent token locally

# ------------------------------
# Load or request agent token
# ------------------------------

def load_token():
    if os.path.exists(TOKEN_FILE):
        with open(TOKEN_FILE, "r") as f:
            return json.load(f).get("token")
    return None

def save_token(token):
    with open(TOKEN_FILE, "w") as f:
        json.dump({"token": token}, f)

def register_agent():
    print("Registering agent with server...")
    data = {
        "shop_id": SHOP_ID,
        "device_name": DEVICE_NAME
    }
    res = requests.post(f"{SERVER}/api/agent/register", json=data)
    
    if res.status_code == 200:
        token = res.json().get("token")
        save_token(token)
        print("✔ Agent registered. Token saved.")
        return token
    else:
        print("❌ Registration failed:", res.text)
        return None

# ------------------------------
# Poll server for print jobs
# ------------------------------

def get_job(token):
    res = requests.post(f"{SERVER}/api/agent/get-job", json={"token": token})
    
    try:
        data = res.json()
    except:
        print("❌ Invalid server response")
        return None
    
    if "job" in data and data["job"]:
        return data["job"]
    return None

# ------------------------------
# Download file from server
# ------------------------------

def download_file(url, filename):
    print(f"⬇ Downloading file: {filename}")
    res = requests.get(url)

    local_path = os.path.join(os.getcwd(), filename)
    with open(local_path, "wb") as f:
        f.write(res.content)

    print("✔ File downloaded:", local_path)
    return local_path

# ------------------------------
# Print file silently
# ------------------------------

def print_file(filepath):
    try:
        printer_name = win32print.GetDefaultPrinter()
        print("🖨 Using printer:", printer_name)

        win32api.ShellExecute(
            0,
            "print",
            filepath,
            None,
            ".",
            0
        )

        print("✔ Printing started for:", filepath)
        return True

    except Exception as e:
        print("❌ Printing error:", e)
        return False

# ------------------------------
# Mark job complete
# ------------------------------

def mark_complete(token, order_id):
    res = requests.post(f"{SERVER}/api/agent/job-complete", json={
        "token": token,
        "order_id": order_id
    })
    print("✔ Job completion sent:", res.text)

# ------------------------------
# MAIN LOOP
# ------------------------------

def main():
    token = load_token()
    if not token:
        token = register_agent()

    print("🟢 Agent running... waiting for print jobs.")

    while True:
        try:
            # 1. Request job
            job = get_job(token)
            if job:
                print("📥 Received job:", job)

                file_url = job["file_url"]
                filename = job["filename"]
                order_id = job["order_id"]

                # 2. Download
                local_path = download_file(file_url, filename)

                # 3. Print
                if print_file(local_path):
                    # 4. Delete file
                    os.remove(local_path)
                    print("🗑 Deleted file after printing.")

                    # 5. Notify backend
                    mark_complete(token, order_id)

            else:
                print("⏳ No job. Checking again...")

        except Exception as e:
            print("❌ Error in loop:", e)

        time.sleep(5)

if __name__ == "__main__":
    main()
