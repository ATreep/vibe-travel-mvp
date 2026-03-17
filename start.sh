#!/bin/bash

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "=========================================="
echo "100种不可思议旅行 - 项目启动脚本"
echo "=========================================="
echo ""

echo "步骤 1/4: 初始化数据库..."
"$SCRIPT_DIR/db_init.sh"
echo ""

echo "步骤 2/4: 启动后端服务..."
cd "$SCRIPT_DIR/Source/backend"
npm start &
BACKEND_PID=$!
echo "后端服务已启动 (PID: $BACKEND_PID), 端口: 3000"

sleep 3

echo "步骤 3/4: 启动前端服务..."
cd "$SCRIPT_DIR/Source/frontend"
npm run dev &
FRONTEND_PID=$!
echo "前端服务已启动 (PID: $FRONTEND_PID), 端口: 5173"

sleep 2

echo ""
echo "步骤 4/4: 打开浏览器..."
echo ""
echo "⚠️  重要提示：如果是首次启动或遇到自动登录问题，请在浏览器中："
echo "   1. 打开开发者工具 (F12)"
echo "   2. 进入 Application/存储 标签"
echo "   3. 清除 localStorage 中的所有数据"
echo "   4. 刷新页面"
echo ""
if command -v open &> /dev/null; then
    open "http://localhost:5173"
elif command -v xdg-open &> /dev/null; then
    xdg-open "http://localhost:5173"
else
    echo "请手动在浏览器中打开：http://localhost:5173"
fi

echo ""
echo "=========================================="
echo "项目启动成功！"
echo ""
echo "访问地址:"
echo "  - 前端: http://localhost:5173"
echo "  - 后端 API: http://localhost:3000"
echo ""
echo "样例账号:"
echo "  - 普通用户: user1@example.com / 123456"
echo "  - 普通用户: user2@example.com / 123456"
echo "  - 管理员: admin / 123456"
echo ""
echo "按 Ctrl+C 停止服务"
echo "=========================================="

trap "echo ''; echo '正在停止服务...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0" INT TERM

wait
