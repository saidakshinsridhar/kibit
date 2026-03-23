from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
import pandas as pd

def analyze_sentiment(df):
    """
    Compute compound sentiment score using VADER and crypto slang adjustments.
    """
    analyzer = SentimentIntensityAnalyzer()
    
    # Custom crypto slang dictionary
    slang_bonus = {
        "moon": 0.6,
        "bullish": 0.7,
        "pump": 0.8,
        "gem": 0.6,
        "buy the dip": 0.5,
        "rekt": -0.8,
        "rug": -0.9,
        "dump": -0.7,
        "scam": -1.0
    }
    
    def get_tweet_sentiment(text):
        if not text or not isinstance(text, str):
            return 0.0
            
        # Get base VADER score
        vs = analyzer.polarity_scores(text)
        compound = vs['compound']
        
        # Apply slang bonus
        text_lower = text.lower()
        bonus = 0.0
        for word, value in slang_bonus.items():
            if word in text_lower:
                bonus += value
                
        # Final sentiment clipped between -1 and 1
        # Reduce slang impact for higher stability
        final_score = compound + (0.5 * bonus)
        return max(-1.0, min(1.0, final_score))

    df['sentiment'] = df['text'].apply(get_tweet_sentiment)
    return df

if __name__ == "__main__":
    test_df = pd.DataFrame({"text": ["This is bullish! Moon soon!", "Got rekt by the rug pull", "Dogecoin is fine"]})
    result = analyze_sentiment(test_df)
    print(result)
