import pandas as pd
import numpy as np
import re

def compute_trends(df):
    """
    Compute trend scores, hype, and engagement metrics per coin.
    """
    if df.empty:
        return pd.DataFrame()
        
    summary_list = []
    
    for coin in df['coin'].unique():
        coin_df = df[df['coin'] == coin].copy()
        coin_df['date'] = pd.to_datetime(coin_df['date'])
        coin_df = coin_df.sort_values(by='date')
        
        # 1. Average Sentiment
        avg_sentiment = coin_df['sentiment'].mean()
        
        # 2. Mention Count
        mentions = len(coin_df)
        
        # 3. Growth Signal (Momentum)
        mid = len(coin_df) // 2
        recent_mentions = len(coin_df.iloc[mid:])
        old_mentions = len(coin_df.iloc[:mid])
        growth = (recent_mentions - old_mentions) / max(old_mentions, 1)
        
        # 4. Hype Score
        def get_hype(text):
            if not text or not isinstance(text, str):
                return 0.0
            exclamation_count = text.count("!")
            rocket_count = text.count("🚀")
            caps_words = len(re.findall(r'\b[A-Z]{3,}\b', text))
            return (exclamation_count * 0.1) + (rocket_count * 0.3) + (caps_words * 0.2)
            
        hype_score = coin_df['text'].apply(get_hype).mean()
        
        # 5. Engagement
        engagement = (coin_df['likeCount'].fillna(0) + 2 * coin_df['retweetCount'].fillna(0)).sum()
        
        summary_list.append({
            "coin": coin,
            "avg_sentiment": avg_sentiment,
            "mentions": mentions,
            "growth": growth,
            "hype": hype_score,
            "engagement": engagement
        })
        
    summary_df = pd.DataFrame(summary_list)
    
    if not summary_df.empty:
        # 1. Normalize mentions, hype, and engagement across coins using min-max
        # Also normalize growth for consistency
        for col in ['mentions', 'hype', 'engagement', 'growth']:
            min_val = summary_df[col].min()
            max_val = summary_df[col].max()
            if max_val != min_val:
                summary_df[f'{col}_norm'] = (summary_df[col] - min_val) / (max_val - min_val)
            else:
                summary_df[f'{col}_norm'] = 0.5 # Default middle ground
                
        # 2. Update scoring formula to use normalized values
        # Formula: 0.4*sent + 0.2*mentions_norm + 0.2*hype_norm + 0.1*engagement_norm + 0.1*growth_norm
        summary_df['trend_score'] = (
            0.4 * summary_df['avg_sentiment'] +
            0.2 * summary_df['mentions_norm'] +
            0.2 * summary_df['hype_norm'] +
            0.1 * summary_df['engagement_norm'] +
            0.1 * summary_df['growth_norm']
        )
        
        # 3. Add competition penalty
        # trend_score = trend_score - 0.3 * (1 - mentions_normalized)
        summary_df['trend_score'] = summary_df['trend_score'] - 0.3 * (1 - summary_df['mentions_norm'])
        
        # 4. Ensure trend_score remains between 0 and 1
        summary_df['trend_score'] = summary_df['trend_score'].clip(0.0, 1.0)
        
        # 5. Initial classification thresholds
        def get_label(score):
            if score > 0.65: return "🚀 Bullish"
            if score < 0.3: return "🔻 Bearish"
            return "⚖️ Neutral"
            
        summary_df['label'] = summary_df['trend_score'].apply(get_label)
        
        # 6. Rank-based forced labeling
        # Sort coins by trend_score
        summary_df = summary_df.sort_values(by='trend_score', ascending=False).reset_index(drop=True)
        
        if len(summary_df) >= 2:
            # Force highest -> Bullish
            summary_df.loc[0, 'label'] = "🚀 Bullish"
            # Force lowest -> Bearish
            summary_df.loc[len(summary_df)-1, 'label'] = "🔻 Bearish"
        elif len(summary_df) == 1:
            summary_df.loc[0, 'label'] = "🚀 Bullish"
            
    return summary_df

if __name__ == "__main__":
    # Test data
    test_data = pd.DataFrame([
        {"coin": "PEPE", "sentiment": 0.8, "text": "PEPE TO THE MOON!!! 🚀🚀🚀", "likeCount": 100, "retweetCount": 50},
        {"coin": "DOGE", "sentiment": -0.1, "text": "Doge is okay", "likeCount": 10, "retweetCount": 2}
    ])
    print(compute_trends(test_data))
