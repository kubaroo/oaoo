#!/bin/bash

echo "======================================"
echo "🌐 현재 PC의 IP 주소:"
echo "======================================"
ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}'
echo ""
echo "📝 src/shared/services/api.ts 파일의"
echo "   API_BASE_URL을 위 IP로 변경하세요!"
echo ""
echo "예: const API_BASE_URL = 'http://위IP주소:3001/api';"
echo "======================================"


