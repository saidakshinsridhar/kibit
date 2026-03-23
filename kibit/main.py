import pandas as pd
import json
from data_fetch import fetch_tweets
from sentiment import analyze_sentiment
from trend import compute_trends

def main():
    coins = ["DOGE", "SHIB", "PEPE"]
    limit = 100
    
    all_tweets = []
    
    print("--- Meme Coin Trend Intelligence Engine ---")
    
    # 1. Fetch Data
    for coin in coins:
        df_coin = fetch_tweets(coin, limit=limit)
        all_tweets.append(df_coin)
        
    full_df = pd.concat(all_tweets, ignore_index=True)
    
    # 2. Sentiment Analysis
    print("[*] Running sentiment analysis...")
    full_df = analyze_sentiment(full_df)
    
    # 3. Compute Trends
    print("[*] Computing trend scores...")
    summary_df = compute_trends(full_df)
    
    # 4. Sort and Print Summary
    summary_df = summary_df.sort_values(by='trend_score', ascending=False)
    
    print("\n--- Market Summary ---")
    print(summary_df[['coin', 'avg_sentiment', 'trend_score', 'label']].to_string(index=False))
    
    if not summary_df.empty:
        top_coin = summary_df.iloc[0]['coin']
        print(f"\n🔥 Top Trending Coin: {top_coin}")
    
    # 5. Export JSON (clean structured data)
    output_path = "../frontend/public/output.json"
    result_json = summary_df.to_dict(orient='records')
    with open(output_path, 'w') as f:
        json.dump(result_json, f, indent=4)
        
    print(f"\n[*] Results saved to {output_path}")

if __name__ == "__main__":
    main()
