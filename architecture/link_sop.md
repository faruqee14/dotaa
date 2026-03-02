# 🔗 Link Phase: Technical SOP

## Overview
This SOP defines how the system connects to external data sources (Stratz, OpenDota) and storage (Firebase).

## 1. Data Source: Stratz API (GraphQL)
- **Purpose:** Primary source for meta win rates, counters, and item builds.
- **Endpoint:** `https://api.stratz.com/graphql`
- **Authentication:** Bearer Token required in headers.
- **Fallback:** OpenDota REST API for basic hero definitions.

## 2. Storage: Firebase
- **Purpose:** Cache layer for hero data and item definitions to reduce API calls.
- **Services:** Firestore for data, Hosting for deployment.

## 3. Verification Protocol
1. Run `tools/handshake_opendota.js` to verify basic internet/API access.
2. Run `tools/test_stratz.js` with `.env` token to verify GraphQL access.
3. Run `tools/test_firebase.js` to verify DB write/read.

## 4. Error Handling
- If Stratz is down, UI should display "Meta data stale" or use fallback cache.
- Rate limits (Stratz Free Tier) must be respected by the cache layer.
