const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// 读取数据
function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    const init = { names: [], stats: {}, history: [] };
    fs.writeFileSync(DATA_FILE, JSON.stringify(init, null, 2));
    return init;
  }
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  } catch {
    return { names: [], stats: {}, history: [] };
  }
}

// 写入数据
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// 格式化时间
function formatTime() {
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

// GET /api/data — 获取所有数据
app.get('/api/data', (req, res) => {
  res.json(readData());
});

// POST /api/names — 添加参与者
app.post('/api/names', (req, res) => {
  const { name } = req.body;
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: '名字不能为空' });
  }
  const trimmed = name.trim().slice(0, 20);
  const data = readData();
  if (data.names.includes(trimmed)) {
    return res.status(409).json({ error: '名字已存在' });
  }
  data.names.push(trimmed);
  if (!data.stats[trimmed]) data.stats[trimmed] = 0;
  writeData(data);
  res.json({ names: data.names, stats: data.stats });
});

// DELETE /api/names/:name — 删除参与者
app.delete('/api/names/:name', (req, res) => {
  const name = decodeURIComponent(req.params.name);
  const data = readData();
  const idx = data.names.indexOf(name);
  if (idx === -1) return res.status(404).json({ error: '未找到该名字' });
  data.names.splice(idx, 1);
  // 保留历史统计，不删除 stats
  writeData(data);
  res.json({ names: data.names, stats: data.stats });
});

// POST /api/draw — 执行抽签
app.post('/api/draw', (req, res) => {
  const data = readData();
  if (data.names.length === 0) {
    return res.status(400).json({ error: '名单为空' });
  }
  const winner = data.names[Math.floor(Math.random() * data.names.length)];
  data.stats[winner] = (data.stats[winner] || 0) + 1;
  const count = data.stats[winner];
  data.history = data.history || [];
  data.history.unshift({ name: winner, count, time: formatTime() });
  if (data.history.length > 50) data.history = data.history.slice(0, 50);
  writeData(data);
  res.json({ winner, count, names: data.names, stats: data.stats, history: data.history });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
