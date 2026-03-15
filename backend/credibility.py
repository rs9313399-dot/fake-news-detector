import re
from datetime import datetime

# Known fake news domains ki list
FAKE_DOMAINS = [
    "infowars.com", "naturalnews.com", "beforeitsnews.com",
    "worldnewsdailyreport.com", "empirenews.net", "thelastlineofdefense.org",
    "newslo.com", "abcnews.com.co", "realclearpolitics.com"
]

# Known credible domains
CREDIBLE_DOMAINS = [
    "reuters.com", "apnews.com", "bbc.com", "bbc.co.uk",
    "nytimes.com", "theguardian.com", "washingtonpost.com",
    "ndtv.com", "thehindu.com", "hindustantimes.com",
    "timesofindia.com", "indianexpress.com"
]

def extract_domain(url: str) -> str:
    url = url.lower().strip()
    url = re.sub(r'^https?://', '', url)
    url = re.sub(r'^www\.', '', url)
    domain = url.split('/')[0]
    return domain

def get_credibility_score(url: str) -> dict:
    domain = extract_domain(url)
    score = 50  # default neutral score
    reasons = []

    # Check fake domains
    if any(fake in domain for fake in FAKE_DOMAINS):
        score = 10
        reasons.append("⚠️ Known fake news source")

    # Check credible domains
    elif any(credible in domain for credible in CREDIBLE_DOMAINS):
        score = 90
        reasons.append("✅ Established credible source")

    # HTTPS check
    if url.startswith("https"):
        score = min(score + 5, 100)
        reasons.append("🔒 Secure HTTPS connection")
    else:
        score = max(score - 10, 0)
        reasons.append("⚠️ No HTTPS")

    # Domain extension check
    if domain.endswith(".gov") or domain.endswith(".edu"):
        score = min(score + 20, 100)
        reasons.append("🏛️ Government/Educational source")
    elif domain.endswith(".org"):
        score = min(score + 5, 100)
        reasons.append("🌐 Organization domain")

    # Rating
    if score >= 75:
        rating = "HIGH"
    elif score >= 45:
        rating = "MEDIUM"
    else:
        rating = "LOW"

    return {
        "domain": domain,
        "credibility_score": score,
        "rating": rating,
        "reasons": reasons
    }