import requests
import sys

def test():
    symbol = "DOGE.X"
    url = f"https://api.stocktwits.com/api/2/streams/symbol/{symbol}.json"
    headers = {
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "application/json",
    }
    r = requests.get(url, headers=headers)
    print(f"Status: {r.status_code}")
    print(f"Headers: {r.headers}")
    if r.status_code == 200:
        print("Success!")
    else:
        print(f"Body: {r.text[:200]}")

if __name__ == "__main__":
    test()
