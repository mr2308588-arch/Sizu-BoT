const os = require("os");

function formatUptime(totalSeconds) {
  const sec = Math.floor(totalSeconds);
  const days = Math.floor(sec / 86400);
  const hours = Math.floor((sec % 86400) / 3600);
  const minutes = Math.floor((sec % 3600) / 60);
  const seconds = sec % 60;

  return {
    compact: `${days}d ${hours}h ${minutes}m ${seconds}s`,
    detailed: `Days: ${days} | Hours: ${hours}\n│ Minutes: ${minutes} | Seconds: ${seconds}`
  };
}

function buildStyledCard(userCount, threadCount, cmdCount, barFrame = "▰▱▱▱▱") {
  const up = formatUptime(process.uptime());

  const totalMemBytes = os.totalmem();
  const freeMemBytes = os.freemem();
  const usedMemMB = ((totalMemBytes - freeMemBytes) / 1024 / 1024).toFixed(1);
  const totalMemGB = (totalMemBytes / 1024 / 1024 / 1024).toFixed(1);
  const memPct = (((totalMemBytes - freeMemBytes) / totalMemBytes) * 100).toFixed(1);

  const cpuInfo = os.cpus()?.[0];
  const cpuModel = cpuInfo?.model?.trim() || "Unknown CPU";
  const cpuCores = os.cpus()?.length || 1;
  const platform = `${os.platform()} ${os.arch()}`;
  const nodeVer = process.version;

  return (
`╭───「 ⏱️ UPTIME 」───
│ 🕒 ${up.compact}
│ ${up.detailed}
│ ${barFrame}
╰──────────────────

╭───「 💻 SYSTEM 」───
│ ⚙️ CPU: ${cpuModel} (${cpuCores} Cores)
│ 🧠 RAM: ${usedMemMB} MB / ${totalMemGB} GB (${memPct}%)
│ 🖥️ Platform: ${platform}
│ 🟢 Node: ${nodeVer}
╰──────────────────

╭───「 🤖 BOT INFO 」───
│ 🤖 Bot: 🩵~Sïzû~🩵 🦋 <3
│ 💬 Commands: ${cmdCount}
│ 👥 Users: ${userCount}
│ 🧵 Threads: ${threadCount}
╰──────────────────`
  );
}

module.exports = {
  config: {
    name: "up2",
    version: "2.0.0",
    author: "Custom",
    countDown: 5,
    role: 0,
    shortDescription: {
      en: "Animated box-styled Sizu uptime card"
    },
    longDescription: {
      en: "Displays an animated box-framed uptime and system status message"
    },
    category: "system",
    guide: {
      en: "{pn}"
    }
  },

  onStart: async function ({ api, message, usersData, threadsData }) {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    let userCount = 4935;
    let threadCount = 168;
    try {
      if (usersData?.getAll) {
        const allUsers = await usersData.getAll();
        const liveUsers = Array.isArray(allUsers) ? allUsers.length : Object.keys(allUsers || {}).length;
        if (liveUsers > 0) userCount = liveUsers;
      }
    } catch (_) {}

    try {
      if (threadsData?.getAll) {
        const allThreads = await threadsData.getAll();
        const liveThreads = Array.isArray(allThreads) ? allThreads.length : Object.keys(allThreads || {}).length;
        if (liveThreads > 0) threadCount = liveThreads;
      }
    } catch (_) {}

    const cmdCount = global.GoatBot?.commands?.size || 118;

    const bars = [
      "▰▱▱▱▱ 20%",
      "▰▰▰▱▱ 60%",
      "▰▰▰▰▰ 100% ✨"
    ];

    const sent = await message.reply(buildStyledCard(userCount, threadCount, cmdCount, bars[0]));
    const msgID = sent?.messageID;

    if (!msgID || typeof api.editMessage !== "function") {
      return;
    }

    for (let i = 1; i < bars.length; i++) {
      await wait(1000);
      await api.editMessage(buildStyledCard(userCount, threadCount, cmdCount, bars[i]), msgID);
    }
  }
};
