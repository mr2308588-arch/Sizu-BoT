const fs = require("fs-extra");
const { utils } = global;

module.exports = {
	config: {
		name: "prefix",
		version: "2.1",
		author: "Sumon",
		countDown: 5,
		role: 0,
		description: "CHANGE GROUP OR GLOBAL BOT PREFIX",
		category: "config",
		guide: {
			en:
				"   {pn} <NEW PREFIX> : CHANGE GROUP PREFIX"
				+ "\n   EXAMPLE: {pn} !"
				+ "\n\n   {pn} <NEW PREFIX> -g : CHANGE GLOBAL PREFIX (ADMIN ONLY)"
				+ "\n   EXAMPLE: {pn} ! -g"
				+ "\n\n   {pn} reset : RESET GROUP PREFIX"
				+ "\n\n   TYPE PREFIX TO VIEW CURRENT PREFIX"
		}
	},

	langs: {
		en: {
			reset:
				"╭━━━『 ♻️ 𝗣𝗥𝗘𝗙𝗜𝗫 𝗥𝗘𝗦𝗘𝗧 』━━━╮\n" +
				"┃\n" +
				"┃ ✅ 𝗣𝗥𝗘𝗙𝗜𝗫 𝗥𝗘𝗦𝗘𝗧 𝗦𝗨𝗖𝗖𝗘𝗦𝗦𝗙𝗨𝗟𝗟𝗬!\n" +
				"┃\n" +
				"┃ 🌐 𝗗𝗘𝗙𝗔𝗨𝗟𝗧 𝗣𝗥𝗘𝗙𝗜𝗫: 【 %1 】\n" +
				"┃\n" +
				"╰━━━━━━━━━━━━━━━━━━━━╯\n" +
				"⚡ 𝗣𝗢𝗪𝗘𝗥𝗘𝗗 𝗕𝗬 𝗦𝗨𝗠𝗢𝗡 ⚡",

			onlyAdmin:
				"╭━━━『 🚫 𝗔𝗖𝗖𝗘𝗦𝗦 𝗗𝗘𝗡𝗜𝗘𝗗 』━━━╮\n" +
				"┃\n" +
				"┃ ❌ 𝗔𝗗𝗠𝗜𝗡 𝗢𝗡𝗟𝗬!\n" +
				"┃\n" +
				"┃ 👑 𝗢𝗡𝗟𝗬 𝗕𝗢𝗧 𝗔𝗗𝗠𝗜𝗡𝗜𝗦𝗧𝗥𝗔𝗧𝗢𝗥𝗦\n" +
				"┃ 𝗖𝗔𝗡 𝗖𝗛𝗔𝗡𝗚𝗘 𝗧𝗛𝗘 𝗚𝗟𝗢𝗕𝗔𝗟 𝗣𝗥𝗘𝗙𝗜𝗫!\n" +
				"┃\n" +
				"╰━━━━━━━━━━━━━━━━━━━━╯",

			confirmGlobal:
				"╭━━━『 🌐 𝗚𝗟𝗢𝗕𝗔𝗟 𝗣𝗥𝗘𝗙𝗜𝗫 』━━━╮\n" +
				"┃\n" +
				"┃ ⚙️ 𝗚𝗟𝗢𝗕𝗔𝗟 𝗣𝗥𝗘𝗙𝗜𝗫 𝗖𝗛𝗔𝗡𝗚𝗘\n" +
				"┃\n" +
				"┃ 🔰 𝗬𝗢𝗨 𝗔𝗥𝗘 𝗔𝗕𝗢𝗨𝗧 𝗧𝗢 𝗖𝗛𝗔𝗡𝗚𝗘\n" +
				"┃ 𝗧𝗛𝗘 𝗣𝗥𝗘𝗙𝗜𝗫 𝗢𝗙 𝗧𝗛𝗘 𝗘𝗡𝗧𝗜𝗥𝗘\n" +
				"┃ 𝗕𝗢𝗧 𝗦𝗬𝗦𝗧𝗘𝗠!\n" +
				"┃\n" +
				"┃ 💙 𝗥𝗘𝗔𝗖𝗧 𝗧𝗢 𝗧𝗛𝗜𝗦 𝗠𝗘𝗦𝗦𝗔𝗚𝗘\n" +
				"┃ 𝗧𝗢 𝗖𝗢𝗡𝗙𝗜𝗥𝗠 𝗧𝗛𝗘 𝗖𝗛𝗔𝗡𝗚𝗘!\n" +
				"┃\n" +
				"╰━━━━━━━━━━━━━━━━━━━━╯",

			confirmThisThread:
				"╭━━━『 💬 𝗚𝗥𝗢𝗨𝗣 𝗣𝗥𝗘𝗙𝗜𝗫 』━━━╮\n" +
				"┃\n" +
				"┃ 🔧 𝗚𝗥𝗢𝗨𝗣 𝗣𝗥𝗘𝗙𝗜𝗫 𝗖𝗛𝗔𝗡𝗚𝗘\n" +
				"┃\n" +
				"┃ 💬 𝗬𝗢𝗨 𝗔𝗥𝗘 𝗔𝗕𝗢𝗨𝗧 𝗧𝗢 𝗖𝗛𝗔𝗡𝗚𝗘\n" +
				"┃ 𝗧𝗛𝗘 𝗖𝗢𝗠𝗠𝗔𝗡𝗗 𝗣𝗥𝗘𝗙𝗜𝗫 𝗙𝗢𝗥\n" +
				"┃ 𝗧𝗛𝗜𝗦 𝗚𝗥𝗢𝗨𝗣!\n" +
				"┃\n" +
				"┃ 💙 𝗥𝗘𝗔𝗖𝗧 𝗧𝗢 𝗧𝗛𝗜𝗦 𝗠𝗘𝗦𝗦𝗔𝗚𝗘\n" +
				"┃ 𝗧𝗢 𝗖𝗢𝗡𝗙𝗜𝗥𝗠 𝗧𝗛𝗘 𝗖𝗛𝗔𝗡𝗚𝗘!\n" +
				"┃\n" +
				"╰━━━━━━━━━━━━━━━━━━━━╯",

			successGlobal:
				"╭━━━『 👑 𝗚𝗟𝗢𝗕𝗔𝗟 𝗨𝗣𝗗𝗔𝗧𝗘𝗗 』━━━╮\n" +
				"┃\n" +
				"┃ ✅ 𝗚𝗟𝗢𝗕𝗔𝗟 𝗣𝗥𝗘𝗙𝗜𝗫 𝗖𝗛𝗔𝗡𝗚𝗘𝗗!\n" +
				"┃\n" +
				"┃ 🌐 𝗡𝗘𝗪 𝗣𝗥𝗘𝗙𝗜𝗫: 【 %1 】\n" +
				"┃\n" +
				"┃ 🚀 𝗘𝗡𝗧𝗜𝗥𝗘 𝗕𝗢𝗧 𝗦𝗬𝗦𝗧𝗘𝗠\n" +
				"┃ 𝗛𝗔𝗦 𝗕𝗘𝗘𝗡 𝗨𝗣𝗗𝗔𝗧𝗘𝗗!\n" +
				"┃\n" +
				"╰━━━━━━━━━━━━━━━━━━━━╯\n" +
				"⚡ 𝗣𝗢𝗪𝗘𝗥𝗘𝗗 𝗕𝗬 𝗦𝗨𝗠𝗢𝗡 ⚡",

			successThisThread:
				"╭━━━『 💎 𝗚𝗥𝗢𝗨𝗣 𝗨𝗣𝗗𝗔𝗧𝗘𝗗 』━━━╮\n" +
				"┃\n" +
				"┃ ✅ 𝗚𝗥𝗢𝗨𝗣 𝗣𝗥𝗘𝗙𝗜𝗫 𝗖𝗛𝗔𝗡𝗚𝗘𝗗!\n" +
				"┃\n" +
				"┃ 💬 𝗡𝗘𝗪 𝗣𝗥𝗘𝗙𝗜𝗫: 【 %1 】\n" +
				"┃\n" +
				"┃ 🚀 𝗚𝗥𝗢𝗨𝗣 𝗦𝗘𝗧𝗧𝗜𝗡𝗚𝗦\n" +
				"┃ 𝗨𝗣𝗗𝗔𝗧𝗘𝗗 𝗦𝗨𝗖𝗖𝗘𝗦𝗦𝗙𝗨𝗟𝗟𝗬!\n" +
				"┃\n" +
				"╰━━━━━━━━━━━━━━━━━━━━╯\n" +
				"⚡ 𝗣𝗢𝗪𝗘𝗥𝗘𝗗 𝗕𝗬 𝗦𝗨𝗠𝗢𝗡 ⚡",

			myPrefix:
				"╭━━━『 ✨ 𝗣𝗥𝗘𝗙𝗜𝗫 𝗜𝗡𝗙𝗢 』━━━╮\n" +
				"┃\n" +
				"┃ 🤖 𝗚𝗟𝗢𝗕𝗔𝗟 𝗣𝗥𝗘𝗙𝗜𝗫\n" +
				"┃ ➤ 【 %1 】\n" +
				"┃\n" +
				"┃ 💬 𝗚𝗥𝗢𝗨𝗣 𝗣𝗥𝗘𝗙𝗜𝗫\n" +
				"┃ ➤ 【 %2 】\n" +
				"┃\n" +
				"┃ 👑 𝗗𝗘𝗩𝗘𝗟𝗢𝗣𝗘𝗥: 𝗦𝗨𝗠𝗢𝗡\n" +
				"┃\n" +
				"╰━━━━━━━━━━━━━━━━━━━━╯\n" +
				"💙 𝗣𝗢𝗪𝗘𝗥𝗘𝗗 𝗕𝗬 𝗦𝗨𝗠𝗢𝗡"
		}
	},

	onStart: async function ({
		message,
		role,
		args,
		commandName,
		event,
		threadsData,
		getLang
	}) {
		if (!args[0])
			return message.SyntaxError();

		if (args[0].toLowerCase() === "reset") {
			await threadsData.set(
				event.threadID,
				null,
				"data.prefix"
			);

			return message.reply(
				getLang("reset", global.GoatBot.config.prefix)
			);
		}

		const newPrefix = args[0];

		if (newPrefix.length > 10)
			return message.reply(
				"❌ 𝗜𝗡𝗩𝗔𝗟𝗜𝗗 𝗣𝗥𝗘𝗙𝗜𝗫!\n\n𝗣𝗥𝗘𝗙𝗜𝗫 𝗠𝗨𝗦𝗧 𝗡𝗢𝗧 𝗘𝗫𝗖𝗘𝗘𝗗 𝟭𝟬 𝗖𝗛𝗔𝗥𝗔𝗖𝗧𝗘𝗥𝗦!"
			);

		const formSet = {
			commandName,
			author: event.senderID,
			newPrefix,
			setGlobal: false
		};

		if (args[1] === "-g") {
			if (role < 2)
				return message.reply(getLang("onlyAdmin"));

			formSet.setGlobal = true;
		}

		return message.reply(
			getLang(
				formSet.setGlobal
					? "confirmGlobal"
					: "confirmThisThread"
			),
			(err, info) => {
				if (err || !info)
					return;

				formSet.messageID = info.messageID;

				global.GoatBot.onReaction.set(
					info.messageID,
					formSet
				);
			}
		);
	},

	onReaction: async function ({
		message,
		threadsData,
		event,
		Reaction,
		getLang
	}) {
		const {
			author,
			newPrefix,
			setGlobal
		} = Reaction;

		if (event.userID !== author)
			return;

		if (setGlobal) {
			global.GoatBot.config.prefix = newPrefix;

			fs.writeFileSync(
				global.client.dirConfig,
				JSON.stringify(
					global.GoatBot.config,
					null,
					2
				)
			);

			return message.reply(
				getLang("successGlobal", newPrefix)
			);
		}

		await threadsData.set(
			event.threadID,
			newPrefix,
			"data.prefix"
		);

		return message.reply(
			getLang("successThisThread", newPrefix)
		);
	},

	onChat: async function ({
		event,
		message,
		getLang
	}) {
		if (
			event.body &&
			event.body.trim().toLowerCase() === "prefix"
		) {
			return () => {
				return message.reply(
					getLang(
						"myPrefix",
						global.GoatBot.config.prefix,
						utils.getPrefix(event.threadID)
					)
				);
			};
		}
	}
};
