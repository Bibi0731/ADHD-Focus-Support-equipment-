let db;

export function setDB(database) {
    db = database;
}

export async function saveSettings({ userId, focusThreshold, pomodoroTime, rewardRule, soundChoice }) {
    await db.run(
        `INSERT INTO settings (userId, focusThreshold, pomodoroTime, rewardRule, soundChoice)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(userId) DO UPDATE SET 
       focusThreshold=excluded.focusThreshold,
       pomodoroTime=excluded.pomodoroTime,
       rewardRule=excluded.rewardRule,
       soundChoice=excluded.soundChoice`,
        [userId, focusThreshold, pomodoroTime, rewardRule, soundChoice]
    );
}

export async function getSettings(userId) {
    return await db.get(`SELECT * FROM settings WHERE userId = ?`, [userId]);
}
