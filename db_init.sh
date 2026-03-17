#!/bin/bash

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DB_DIR="$SCRIPT_DIR/Source/db_tmp"
DB_FILE="$DB_DIR/travel.db"

echo "=========================================="
echo "100种不可思议旅行 - 数据库初始化脚本"
echo "=========================================="
echo ""

if [ -d "$DB_DIR" ]; then
    echo "检测到数据库目录已存在，正在清空..."
    rm -f "$DB_DIR"/*
else
    mkdir -p "$DB_DIR"
fi
echo "数据库目录已创建：$DB_DIR"

cd "$SCRIPT_DIR/Source/backend"
echo ""
echo "正在初始化数据库..."
node scripts/init-db.js

echo ""
echo "=========================================="
echo "数据库初始化完成！"
echo "数据库文件: $DB_FILE"
echo "包含数据:"
echo "  - 5条高质量旅行体验"
echo "  - 2个测试用户"
echo "  - 1个管理员账号"
echo "=========================================="
