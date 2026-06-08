const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
app.use(express.json());

// ===== CONFIG: Fill these after creating DingTalk app =====
const APP_KEY = process.env.DINGTALK_APP_KEY || 'dingwd7zikekbgivgg0w';
const APP_SECRET = process.env.DINGTALK_APP_SECRET || '9Mx0amxzVMjtcu1Wl7EiMWX4BvpLJYU83fUXny3iKS4prmv09M1YZMW5tt5Hoh3W';

// ===== API: Get DingTalk Access Token =====
app.post('/api/dingtoken', async (req, res) => {
  try {
    const appKey = req.body.appKey || APP_KEY;
    const appSecret = req.body.appSecret || APP_SECRET;

    const resp = await fetch('https://api.dingtalk.com/v1.0/oauth2/accessToken', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ appKey, appSecret })
    });
    const data = await resp.json();

    if (data.accessToken) {
      res.json({ accessToken: data.accessToken, expireIn: data.expireIn });
    } else {
      res.status(500).json({ error: 'Failed to get token', detail: data });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== Static Files: Serve the H5 scanner page =====
app.use(express.static(path.join(__dirname, 'public')));

// ===== Health Check =====
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`TEMU Scanner server running on port ${PORT}`);
});
