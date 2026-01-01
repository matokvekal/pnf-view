"""
Test chart URL to see what works
"""
from urllib.parse import quote
import urllib.request

def test_url(symbol, encode=False, param_order=1):
    """Test different URL formats"""
    if encode:
        chart_params = quote('PWTA[PA][D][F!3!!]', safe='')
        if param_order == 1:
            url = f"https://stockcharts.com/pnf/chart?c={symbol},{chart_params}&pnf=y&r=1234"
        else:
            url = f"https://stockcharts.com/pnf/chart?c={symbol},{chart_params}&r=1234&pnf=y"
    else:
        if param_order == 1:
            url = f"https://stockcharts.com/pnf/chart?c={symbol},PWTA[PA][D][F!3!!]&pnf=y&r=1234"
        else:
            url = f"https://stockcharts.com/pnf/chart?c={symbol},PWTA[PA][D][F!3!!]&r=1234&pnf=y"

    print(f"\nTesting: {url}")

    try:
        # Add headers to simulate a browser request
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        req = urllib.request.Request(url, headers=headers)
        response = urllib.request.urlopen(req)
        print(f"✓ SUCCESS - Status: {response.status}")
        print(f"  Content-Type: {response.headers.get('Content-Type')}")
        content = response.read()
        print(f"  Length: {len(content)} bytes")
        return True
    except urllib.error.HTTPError as e:
        print(f"✗ FAILED - HTTP Error {e.code}: {e.reason}")
        return False
    except Exception as e:
        print(f"✗ FAILED - {e}")
        return False

# Test with a known symbol
symbol = 'AAPL'

print("="*60)
print(f"Testing chart URLs for {symbol}")
print("="*60)

print("\n1. Without encoding, &pnf=y&r=...")
result1 = test_url(symbol, encode=False, param_order=1)

print("\n2. Without encoding, &r=...&pnf=y (user's format)")
result2 = test_url(symbol, encode=False, param_order=2)

print("\n3. With encoding, &pnf=y&r=...")
result3 = test_url(symbol, encode=True, param_order=1)

print("\n4. With encoding, &r=...&pnf=y")
result4 = test_url(symbol, encode=True, param_order=2)

print("\n" + "="*60)
if result1:
    print("✓ Use format 1: No encoding, &pnf=y&r=...")
elif result2:
    print("✓ Use format 2: No encoding, &r=...&pnf=y")
elif result3:
    print("✓ Use format 3: With encoding, &pnf=y&r=...")
elif result4:
    print("✓ Use format 4: With encoding, &r=...&pnf=y")
else:
    print("✗ All formats failed - URL pattern might be wrong")
