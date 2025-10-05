let db;

export function setDB(database) {
    db = database;
}

// 创建新会话记录
export async function createSession({ userId, focusTime, points, avgHeartRate, avgFocus, emotions }) {
    const emotionsStr = JSON.stringify(emotions || {});
    await db.run(
        `INSERT INTO sessions (userId, focusTime, points, avgHeartRate, avgFocus, emotions)
     VALUES (?, ?, ?, ?, ?, ?)`,
        [userId, focusTime, points, avgHeartRate, avgFocus, emotionsStr]
    );
}

// 获取用户所有会话
export async function getSessions(userId) {
    return await db.all(
        `SELECT * FROM sessions WHERE userId = ? ORDER BY createdAt DESC`,
        [userId]
    );
}
