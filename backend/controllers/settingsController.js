import { saveSettings, getSettings } from "../models/settingsModel.js";

export async function updateSettings(req, res) {
    const { userId = 1, focusThreshold, pomodoroTime, rewardRule } = req.body;
    try {
        await saveSettings({ userId, focusThreshold, pomodoroTime, rewardRule });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

export async function fetchSettings(req, res) {
    const { userId } = req.params;
    try {
        const settings = await getSettings(userId);
        res.json(settings || {});
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
