#!/bin/bash

# ================================================
# HighEQ API Endpoint Test Script
# ================================================
#
# Usage:
#   1. First run: ./test-db.sh local
#   2. In another terminal: npm run dev
#   3. Then run: ./test-api.sh [base_url]
#
#   Default base_url: http://127.0.0.1:8787
#   For remote: ./test-api.sh https://your-worker.workers.dev
# ================================================

BASE_URL="${1:-http://127.0.0.1:8787}"
PASS=0
FAIL=0
TOKEN=""

echo ""
echo "========================================"
echo "  HighEQ API Tests"
echo "  Target: $BASE_URL"
echo "========================================"
echo ""

# Helper function
test_endpoint() {
  local method="$1"
  local path="$2"
  local desc="$3"
  local data="$4"
  local auth="$5"
  local expected_status="${6:-200}"

  local url="${BASE_URL}${path}"
  local headers=(-H "Content-Type: application/json")

  if [ -n "$auth" ]; then
    headers+=(-H "Authorization: Bearer $auth")
  fi

  if [ "$method" = "GET" ]; then
    RESPONSE=$(curl -s -w "\n%{http_code}" "${headers[@]}" "$url" 2>&1)
  elif [ "$method" = "POST" ]; then
    RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "${headers[@]}" -d "$data" "$url" 2>&1)
  elif [ "$method" = "PUT" ]; then
    RESPONSE=$(curl -s -w "\n%{http_code}" -X PUT "${headers[@]}" -d "$data" "$url" 2>&1)
  elif [ "$method" = "DELETE" ]; then
    RESPONSE=$(curl -s -w "\n%{http_code}" -X DELETE "${headers[@]}" "$url" 2>&1)
  fi

  HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
  BODY=$(echo "$RESPONSE" | sed '$d')

  if [ "$HTTP_CODE" = "$expected_status" ]; then
    echo "  PASS  $method $path - $desc (HTTP $HTTP_CODE)"
    PASS=$((PASS + 1))
  else
    echo "  FAIL  $method $path - $desc (Expected $expected_status, got $HTTP_CODE)"
    echo "        Response: $BODY"
    FAIL=$((FAIL + 1))
  fi

  # Export body for chaining
  LAST_BODY="$BODY"
}

# ========================================
# 1. Health Check
# ========================================
echo "--- Health Check ---"
test_endpoint "GET" "/api/health" "Health check endpoint"
echo ""

# ========================================
# 2. Public Endpoints (No Auth)
# ========================================
echo "--- Public Endpoints ---"
test_endpoint "GET" "/api/scenes" "List public scenes"
test_endpoint "GET" "/api/tones" "List tones"
test_endpoint "GET" "/api/cases" "List published cases"
echo ""

# ========================================
# 3. Admin Login
# ========================================
echo "--- Admin Auth ---"
test_endpoint "POST" "/api/admin/login" "Admin login with correct creds" '{"username":"admin","password":"admin123"}'

# Extract token from response
TOKEN=$(echo "$LAST_BODY" | grep -o '"token":"[^"]*"' | cut -d'"' -f4)
if [ -n "$TOKEN" ]; then
  echo "  INFO  Got admin token: ${TOKEN:0:20}..."
else
  echo "  WARN  Could not extract token, admin tests may fail"
fi

test_endpoint "POST" "/api/admin/login" "Admin login with wrong creds" '{"username":"admin","password":"wrong"}' "" "401"
echo ""

# ========================================
# 4. Admin - Scenes CRUD
# ========================================
echo "--- Admin Scenes ---"
test_endpoint "GET" "/api/admin/scenes" "List all scenes (admin)" "" "$TOKEN"
test_endpoint "POST" "/api/admin/scenes" "Create a test scene" \
  '{"value":"test_scene","name":"测试场景","description":"这是一个测试场景","icon":"TestTube","tags":["标签A","标签B"]}' \
  "$TOKEN" "201"
echo ""

# ========================================
# 5. Admin - Prompts CRUD
# ========================================
echo "--- Admin Prompts ---"
test_endpoint "GET" "/api/admin/prompts" "List all prompts (admin)" "" "$TOKEN"
test_endpoint "POST" "/api/admin/prompts" "Create a test prompt" \
  '{"name":"测试提示词","content":"你是一个测试助手，请用友好的语气回复用户。","scene_id":1,"tone_id":1,"active":true}' \
  "$TOKEN" "201"
echo ""

# ========================================
# 6. Admin - Users
# ========================================
echo "--- Admin Users ---"
test_endpoint "GET" "/api/admin/users" "List all users (admin)" "" "$TOKEN"
echo ""

# ========================================
# 7. Admin - Conversations
# ========================================
echo "--- Admin Conversations ---"
test_endpoint "GET" "/api/admin/conversations" "List conversations (admin)" "" "$TOKEN"
test_endpoint "GET" "/api/admin/conversations?user_id=user_test_001" "Filter by user_id" "" "$TOKEN"
echo ""

# ========================================
# 8. Admin - Cases CRUD
# ========================================
echo "--- Admin Cases ---"
test_endpoint "GET" "/api/admin/cases" "List all cases (admin)" "" "$TOKEN"
test_endpoint "POST" "/api/admin/cases" "Create a test case" \
  '{"scene":"测试场景","tag":"测试标签","user_msg":"这是测试消息","bad_reply":"这是不好的回复","ai_reply":"这是AI的高情商回复","sort_order":99}' \
  "$TOKEN" "201"
echo ""

# ========================================
# 9. User Endpoints
# ========================================
echo "--- User Endpoints ---"
test_endpoint "POST" "/api/users" "Register a new user" \
  '{"id":"user_api_test","name":"API测试用户","type":"registered"}' "" "201"

test_endpoint "POST" "/api/conversations" "Create conversation" \
  '{"id":"conv_api_test","user_id":"user_api_test","title":"API测试对话","scene":"couple"}' "" "201"

test_endpoint "POST" "/api/conversations/conv_api_test/messages" "Send a message" \
  '{"id":"msg_api_test_1","role":"user","content":"这是一条API测试消息"}' "" "201"

test_endpoint "POST" "/api/conversations/conv_api_test/messages" "AI reply message" \
  '{"id":"msg_api_test_2","role":"assistant","content":"【温暖体贴版】这是一条API测试的AI回复消息","tones":["warm"]}' "" "201"

test_endpoint "GET" "/api/conversations/conv_api_test/messages" "Get conversation messages"
echo ""

# ========================================
# 10. Auth Guard Tests
# ========================================
echo "--- Auth Guard ---"
test_endpoint "GET" "/api/admin/scenes" "Access admin without token (should 401)" "" "" "401"
test_endpoint "GET" "/api/admin/users" "Access admin with bad token" "" "invalid_token" "401"
echo ""

# ========================================
# Summary
# ========================================
TOTAL=$((PASS + FAIL))
echo "========================================"
echo "  Test Results: $PASS/$TOTAL passed"
if [ $FAIL -gt 0 ]; then
  echo "  $FAIL test(s) FAILED"
else
  echo "  All tests PASSED!"
fi
echo "========================================"
echo ""
