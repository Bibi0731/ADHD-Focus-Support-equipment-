import { createSession, getSessions } from "../models/sessionModel.js";

// 保存新会话
export async function saveSession(req, res) {
    const { userId = 1, focusTime, points, avgHeartRate, avgFocus, emotions } = req.body;
    try {
        await createSession({ userId, focusTime, points, avgHeartRate, avgFocus, emotions });
        res.json({ success: true });
    } catch (err) {
        console.error("Session save error:", err);
        res.status(500).json({ error: err.message });
    }
}

// 获取历史记录
export async function fetchSessions(req, res) {
    const { userId } = req.params;
    try {
        const sessions = await getSessions(userId);
        res.json(sessions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
