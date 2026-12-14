
function showReminder() {
    const reminders = [
        "Never share your passwords with anyone.",
        "Think before clicking suspicious links.",
        "Use strong passwords to protect your accounts.",
        "Enable two-factor authentication.",
        "Protect your personal information online."
    ];

    const randomIndex = Math.floor(Math.random() * reminders.length);

    document.getElementById("message").textContent = reminders[randomIndex];
}
