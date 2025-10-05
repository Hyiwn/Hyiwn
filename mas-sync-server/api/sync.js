// 简单的同步API服务器
let savedData = {};

export default async function handler(req, res) {
  // 设置CORS头，允许跨域访问
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // 处理预检请求
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'POST') {
    try {
      const { action, session, payload } = req.body;
      console.log('收到请求:', action, session);

      if (action === 'push_save') {
        // 保存数据
        savedData[session] = payload;
        console.log('数据保存成功:', session);
        return res.json({
          status: 'success', 
          message: '存档上传成功',
          session: session
        });
      } 
      else if (action === 'pull_save') {
        // 获取数据
        const data = savedData[session] || null;
        console.log('返回数据给:', session);
        return res.json({
          status: 'success', 
          data: data,
          message: data ? '存档下载成功' : '无存档数据'
        });
      }
      else if (action === 'ping') {
        // 服务检查
        return res.json({
          status: 'success', 
          message: '同步服务正常运行',
          timestamp: Date.now()
        });
      }
      else {
        return res.json({
          status: 'error', 
          message: '未知操作: ' + action
        });
      }
    } catch (error) {
      console.error('服务器错误:', error);
      return res.json({
        status: 'error', 
        message: '服务器处理错误: ' + error.message
      });
    }
  }

  // 其他HTTP方法
  return res.status(405).json({
    status: 'error', 
    message: '只支持POST请求'
  });
}