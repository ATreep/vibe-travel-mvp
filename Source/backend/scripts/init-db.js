const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, '../../db_tmp/travel.db');

const db = new sqlite3.Database(dbPath, async (err) => {
  if (err) {
    console.error('数据库连接失败:', err.message);
    process.exit(1);
  }
  console.log('已连接到 SQLite 数据库');
  await initDatabase();
});

async function initDatabase() {
  try {
    await createTables();
    await insertSeedData();
    console.log('数据库初始化完成！');
    db.close();
  } catch (err) {
    console.error('数据库初始化失败:', err);
    db.close();
  }
}

function runQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
}

async function createTables() {
  await runQuery('PRAGMA foreign_keys = OFF');

  await runQuery(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      phone_email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      nickname TEXT NOT NULL,
      avatar TEXT,
      created_at TEXT NOT NULL,
      last_login_at TEXT NOT NULL
    )
  `);

  await runQuery(`
    CREATE TABLE IF NOT EXISTS experience_types (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      sort_order INTEGER DEFAULT 0
    )
  `);

  await runQuery(`
    CREATE TABLE IF NOT EXISTS visual_styles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      sort_order INTEGER DEFAULT 0
    )
  `);

  await runQuery(`
    CREATE TABLE IF NOT EXISTS niche_levels (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      sort_order INTEGER DEFAULT 0
    )
  `);

  await runQuery(`
    CREATE TABLE IF NOT EXISTS travel_experiences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      subtitle TEXT,
      description TEXT,
      location TEXT,
      experience_type_id INTEGER,
      visual_style_id INTEGER,
      niche_level_id INTEGER,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      view_count INTEGER DEFAULT 0,
      favorite_count INTEGER DEFAULT 0,
      FOREIGN KEY (experience_type_id) REFERENCES experience_types(id),
      FOREIGN KEY (visual_style_id) REFERENCES visual_styles(id),
      FOREIGN KEY (niche_level_id) REFERENCES niche_levels(id)
    )
  `);

  await runQuery(`
    CREATE TABLE IF NOT EXISTS images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      travel_experience_id INTEGER NOT NULL,
      url TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0,
      description TEXT,
      uploaded_at TEXT NOT NULL,
      FOREIGN KEY (travel_experience_id) REFERENCES travel_experiences(id) ON DELETE CASCADE
    )
  `);

  await runQuery(`
    CREATE TABLE IF NOT EXISTS videos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      travel_experience_id INTEGER NOT NULL,
      url TEXT NOT NULL,
      cover_url TEXT,
      sort_order INTEGER DEFAULT 0,
      description TEXT,
      uploaded_at TEXT NOT NULL,
      FOREIGN KEY (travel_experience_id) REFERENCES travel_experiences(id) ON DELETE CASCADE
    )
  `);

  await runQuery(`
    CREATE TABLE IF NOT EXISTS favorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      travel_experience_id INTEGER NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (travel_experience_id) REFERENCES travel_experiences(id) ON DELETE CASCADE,
      UNIQUE(user_id, travel_experience_id)
    )
  `);

  await runQuery(`
    CREATE TABLE IF NOT EXISTS comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      travel_experience_id INTEGER NOT NULL,
      content TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (travel_experience_id) REFERENCES travel_experiences(id) ON DELETE CASCADE
    )
  `);

  await runQuery(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      real_name TEXT,
      created_at TEXT NOT NULL,
      last_login_at TEXT NOT NULL
    )
  `);
}

async function insertSeedData() {
  const now = new Date().toISOString();
  const hashedPassword = await bcrypt.hash('123456', 10);

  await runQuery('PRAGMA foreign_keys = OFF');

  await runQuery(`INSERT INTO experience_types (name, description, sort_order) VALUES 
    ('探险', '户外探险、极限运动类旅行体验', 1),
    ('美食', '特色美食、烹饪体验类旅行', 2),
    ('文化', '历史文化、传统习俗类旅行', 3),
    ('自然', '自然风光、生态环境类旅行', 4),
    ('艺术', '艺术欣赏、创意体验类旅行', 5)`);

  await runQuery(`INSERT INTO visual_styles (name, description, sort_order) VALUES 
    ('复古', '复古胶片风格，怀旧质感', 1),
    ('现代', '现代简约，清晰明亮', 2),
    ('自然', '原生态，真实自然', 3),
    ('梦幻', '梦幻朦胧，诗意唯美', 4),
    ('纪实', '纪实风格，真实记录', 5)`);

  await runQuery(`INSERT INTO niche_levels (name, description, sort_order) VALUES 
    ('非常小众', '鲜为人知的秘境之地', 1),
    ('比较小众', '较少人关注的特色体验', 2),
    ('一般', '有一定知名度但非热门', 3)`);

  await runQuery(`INSERT INTO users (phone_email, password, nickname, avatar, created_at, last_login_at) VALUES 
    ('user1@example.com', ?, '旅行达人小明', 'https://api.dicebear.com/7.x/avataaars/svg?seed=1', ?, ?),
    ('user2@example.com', ?, '美食探索者', 'https://api.dicebear.com/7.x/avataaars/svg?seed=2', ?, ?)`, 
    [hashedPassword, now, now, hashedPassword, now, now]);

  await runQuery(`INSERT INTO admins (username, password, real_name, created_at, last_login_at) VALUES (?, ?, ?, ?, ?)`, 
    ['admin', hashedPassword, '管理员', now, now]);

  await runQuery(`INSERT INTO travel_experiences (title, subtitle, description, location, experience_type_id, visual_style_id, niche_level_id, created_at, updated_at, view_count, favorite_count) VALUES 
    (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?),
    (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?),
    (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?),
    (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?),
    (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
    '在冰岛蓝冰洞探险', '探秘冰川之下的蓝色世界', '蓝冰洞是冰岛最令人惊叹的自然奇观之一。每年冬季，冰川融化形成的水会重新冻结，在冰川内部创造出令人叹为观止的蓝色冰洞。进入冰洞，仿佛进入了一个由蓝色水晶构成的神秘世界。冰壁上流淌着千万年形成的纹路，阳光透过冰层折射出梦幻般的蓝色光芒。这是一次对自然力量的敬畏之旅，每一步都是对未知的探索。', '冰岛 · 瓦特纳冰川', 1, 4, 1, now, now, 1280, 356,
    '京都传统茶道体验', '感受日本茶道的禅意美学', '在京都古老的茶室中，跟随茶道大师学习日本传统茶道。从选水、温碗、调茶到奉茶，每一个动作都蕴含着千年的文化传承。茶室的布置简约而雅致，插花、挂画、香道相得益彰。在安静的氛围中，品味抹茶的苦涩与回甘，感受"和敬清寂"的茶道精神。这不仅是一次茶艺学习，更是一次心灵的洗礼。', '日本 · 京都', 3, 1, 2, now, now, 2156, 523,
    '墨西哥街头美食之旅', '从玉米饼到莫雷，品味正宗墨西哥风味', '跟随当地美食家穿梭于墨西哥城的街头巷尾，发现最地道的墨西哥美食。在古老的市场里品尝新鲜制作的玉米饼，配上手工熬制的萨尔萨酱；在路边摊品尝酥脆的塔可，夹上烤得恰到好处的肉类；在家庭式小馆里品尝莫雷酱炖鸡，感受传承百年的秘方。每一道菜都讲述着墨西哥的历史与文化，每一口都是味蕾的狂欢。', '墨西哥 · 墨西哥城', 2, 5, 2, now, now, 3421, 789,
    '新西兰南岛星空露营', '在世界最黑暗的天空下仰望银河', '新西兰南岛的奥拉基麦肯奇国际黑暗天空保护区是世界上最大的黑暗天空保护区。在这里，光污染几乎为零，银河清晰可见，仿佛触手可及。在特卡波湖畔露营，夜晚躺在草地上，仰望漫天繁星，看银河从湖面升起。偶尔还能看到南极光在天空中舞动，绿色的光带如梦似幻。这是一次与宇宙对话的体验，让人感受到人类的渺小与自然的伟大。', '新西兰 · 特卡波湖', 4, 4, 1, now, now, 1890, 467,
    '威尼斯玻璃吹制艺术', '在穆拉诺岛学习千年玻璃工艺', '威尼斯的穆拉诺岛以其精湛的玻璃吹制工艺闻名于世。跟随传承数代的玻璃大师，走进古老的玻璃工坊，见证玻璃如何在1200度的高温下融化，然后被吹制、塑形、雕刻成精美的艺术品。从简单的玻璃杯到复杂的吊灯，每一件作品都是工匠心血的结晶。你甚至可以亲手尝试吹制一个属于自己的玻璃艺术品，将威尼斯的浪漫带回家。', '意大利 · 威尼斯穆拉诺岛', 5, 1, 3, now, now, 1567, 398
  ]);

  await runQuery(`INSERT INTO images (travel_experience_id, url, sort_order, description, uploaded_at) VALUES 
    (1, 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', 0, '蓝冰洞入口', ?),
    (1, 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800', 1, '冰洞内蓝色冰层', ?),
    (1, 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', 2, '冰川外部景观', ?),
    (2, 'https://images.unsplash.com/photo-1545048702-79362596cdc9?w=800', 0, '京都茶道茶室', ?),
    (2, 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=800', 1, '茶道准备', ?),
    (3, 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800', 0, '墨西哥街头塔可', ?),
    (3, 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=800', 1, '墨西哥市场美食', ?),
    (4, 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800', 0, '新西兰星空', ?),
    (4, 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=800', 1, '特卡波湖夜景', ?),
    (5, 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800', 0, '威尼斯玻璃工坊', ?),
    (5, 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800', 1, '精美玻璃艺术品', ?)`,
    [now, now, now, now, now, now, now, now, now, now, now]);

  await runQuery(`INSERT INTO comments (user_id, travel_experience_id, content, created_at) VALUES 
    (1, 1, '太震撼了！蓝冰洞的蓝色完全无法用语言形容，一生一定要去一次！', ?),
    (2, 2, '茶道体验让我真正理解了什么是"一期一会"，非常推荐！', ?),
    (1, 3, '墨西哥的美食真的太好吃了，路边摊都这么美味！', ?)`,
    [now, now, now]);

  await runQuery(`INSERT INTO favorites (user_id, travel_experience_id, created_at) VALUES 
    (1, 1, ?),
    (1, 2, ?),
    (2, 3, ?)`,
    [now, now, now]);

  await runQuery('PRAGMA foreign_keys = ON');
}
