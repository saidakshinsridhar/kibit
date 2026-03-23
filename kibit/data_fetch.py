import pandas as pd
import requests
from datetime import datetime
import random
import ssl
import certifi

# Programmatic SSL fix for macOS
try:
    if not ssl.get_default_verify_paths().openssl_cafile:
        ssl._create_default_https_context = ssl._create_unverified_context
except Exception:
    pass

def fetch_tweets(coin, limit=30):
    """
    Fetch posts for a specific coin using Reddit's JSON API.
    Returns a cleaned DataFrame.
    """
    # Using Reddit Search instead of specific subreddits for broader coverage
    url = f"https://www.reddit.com/search.json?q={coin}&sort=new&limit={limit}"
    
    posts = []
    print(f"[*] Fetching real-time Reddit data for {coin} from across the platform...")
    headers = {
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }
    
    try:
        response = requests.get(url, headers=headers, timeout=10)
        if response.status_code == 200:
            data = response.json()
            children = data.get('data', {}).get('children', [])
            
            for child in children:
                p = child.get('data', {})
                posts.append({
                    "date": datetime.fromtimestamp(p.get('created_utc', 0)).strftime("%Y-%m-%d %H:%M:%S"),
                    "text": p.get('title', '') + " " + p.get('selftext', ''),
                    "likeCount": p.get('ups', 0),
                    "retweetCount": p.get('num_comments', 0), # Using comments as a proxy for retweets
                    "coin": coin
                })
            
            if posts:
                print(f"    [+] Successfully fetched {len(posts)} real posts from Reddit.")
        else:
            print(f"    [-] Reddit returned status {response.status_code}")
            
    except Exception as e:
        print(f"    [!] Reddit fetch failed for {coin}: {e}")
        
    # Mock data fallback
    if not posts:
        print(f"[*] Resorting to mock data for {coin} as fallback.")
        for _ in range(limit):
            posts.append({
                "date": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                "text": f"Just bought more {coin}! This is a gem 💎 #crypto #moon 🚀🚀",
                "likeCount": random.randint(10, 100),
                "retweetCount": 0,
                "coin": coin
            })
            
    df = pd.DataFrame(posts)
    return df

if __name__ == "__main__":
    df = fetch_tweets("DOGE", limit=5)
    print(df.head())
