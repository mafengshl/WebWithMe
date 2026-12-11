import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
	// 公告标题，留空则走i18n默认标题
	title: "鄙人自介",

	// 公告内容
	content: "欢迎莅临敝庐。余常于灯下拾笔，录见闻、书感怀，存书卷杂记、浮生闲语。天地辽阔，人海萍踪，相逢本是机缘。愿君览文之时，少些尘嚣烦扰，得片刻悠然。若有共鸣，不妨留痕。",

	// 是否允许用户关闭公告
	closable: true,

	link: {
		// 启用链接
		enable: true,
		// 链接文本
		text: "更多关于我",
		// 链接 URL
		url: "/about/",
		// 内部链接
		external: false,
	},
};
