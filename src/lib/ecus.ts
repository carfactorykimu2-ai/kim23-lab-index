// ECU比較ツール（/tools/ecucompare/）のデータ。
// 数値はメーカーの公式資料から転記（確認日: CHECKED）。機種を足すときはこの配列に1件追加するだけでよい。
// n: 比較に使う数（null = 資料に記載がなく比べられない）、t: 表示する文字（省略時は n）、s: 補足

export const CHECKED = '2026-12-31';

export interface Cell {
	n: number | null;
	t?: string;
	s?: string;
}

export const rows = [
	{ key: 'inj', label: '噴射出力', help: 'インジェクター専用の本数' },
	{ key: 'ign', label: '点火出力', help: '' },
	{ key: 'out', label: 'その他の出力', help: 'リレー、ソレノイド、モーターなど。電スロ用も含む' },
	{ key: 'dbw', label: '電スロ', help: '本体だけで動かせる数' },
	{ key: 'ana', label: 'アナログ入力（温度を含む）', help: '圧力、スロットル、水温、吸気温など' },
	{ key: 'dig', label: 'デジタル入力', help: 'スイッチ、車速、カム角など' },
	{ key: 'trg', label: 'クランク・カム専用入力', help: '' },
	{ key: 'knk', label: 'ノックセンサー入力', help: '' },
	{ key: 'egt', label: '排気温（K熱電対）入力', help: '本体に直接つなげる数' },
	{ key: 'can', label: 'CAN', help: '' },
	{ key: 'lam', label: '空燃比計の内蔵', help: 'ワイドバンドセンサーを直接つなげる数' },
	{ key: 'wl', label: '無線', help: '' },
	{ key: 'log', label: '本体のログ容量', help: '' },
	{ key: 'size', label: '大きさ [mm]', help: '' },
] as const;

export type RowKey = (typeof rows)[number]['key'];

export interface Ecu {
	id: string;
	maker: string;
	name: string;
	cells: Record<RowKey, Cell>;
	sources: { label: string; url: string }[];
}

const c = (n: number | null, t?: string, s?: string): Cell => ({ n, t, s });
const none = (s?: string) => c(0, 'なし', s);
const unknown = (s?: string) => c(null, '記載なし', s);
const text = (t: string, s?: string) => c(null, t, s);

const linkBrochure = { label: 'LINK 製品カタログ（2026年4月）', url: 'https://linkecu.com/wp-content/uploads/2026/07/April-2026-product-brochure-web.pdf' };
const maxxCompare = { label: 'MaxxECU 公式の比較表', url: 'https://www.maxxecu.com/ecu_compare' };
const haltechSelector = { label: 'Haltech ECU Selector', url: 'https://www.haltech.com/ecu-selector/' };
const motecHardware = { label: 'MoTeC M1 ハードウェア資料', url: 'https://www.motec.com.au/hessian/uploads/M1_ECU_Hardware_c2517380e4.pdf' };
const ecumasterChoose = { label: 'ECUMASTER 公式の比較表', url: 'https://www.ecumaster.com/products/choose-your-ecu/' };

export const ecus: Ecu[] = [
	{
		id: 'monsoon', maker: 'LINK', name: 'G4X Monsoon',
		cells: {
			inj: c(4), ign: c(4), out: c(6), dbw: none(), ana: c(6, '6', '電圧4＋温度2'), dig: c(4), trg: c(2), knk: c(1),
			egt: unknown(), can: c(1), lam: none(), wl: text('なし'), log: text('512MB'), size: text('95×130×45'),
		},
		sources: [{ label: 'G4X MonsoonX', url: 'https://linkecu.com/products/g4x-monsoonx-ecu' }, linkBrochure],
	},
	{
		id: 'storm', maker: 'LINK', name: 'G4X Storm',
		cells: {
			inj: c(8), ign: c(8), out: c(8), dbw: none(), ana: c(11, '11', '電圧8＋温度3'), dig: c(8), trg: c(2), knk: c(2),
			egt: unknown(), can: c(1), lam: none(), wl: text('なし'), log: text('512MB'), size: text('185×130×40'),
		},
		sources: [{ label: 'G4X StormX', url: 'https://linkecu.com/collections/wire-in-ecus/products/ecu-wirein-g4x-stormx' }, linkBrochure],
	},
	{
		id: 'fury', maker: 'LINK', name: 'G4X Fury',
		cells: {
			inj: c(8), ign: c(6), out: c(10), dbw: c(1), ana: c(13, '13', '電圧9＋温度4'),
			dig: c(10, '10', 'CANを2つ使うと8'), trg: c(2), knk: c(2),
			egt: unknown(), can: c(2, '2', '2つ目はデジタル入力2本と共用'), lam: c(1), wl: text('なし'), log: text('512MB'), size: text('185×130×40'),
		},
		sources: [{ label: 'G4X FuryX', url: 'https://linkecu.com/products/g4x-furyx' }, linkBrochure],
	},
	{
		id: 'xtreme', maker: 'LINK', name: 'G4X Xtreme',
		cells: {
			inj: c(8), ign: c(8), out: c(10), dbw: c(1), ana: c(15, '15', '電圧11＋温度4'),
			dig: c(10, '10', 'CANを2つ使うと8'), trg: c(2), knk: c(2),
			egt: unknown(), can: c(2, '2', '2つ目はデジタル入力2本と共用'), lam: none(), wl: text('なし'), log: text('512MB'), size: text('185×130×40'),
		},
		sources: [{ label: 'G4X XtremeX', url: 'https://linkecu.com/products/g4x-xtremex' }, linkBrochure],
	},
	{
		id: 'neo4', maker: 'LINK', name: 'G5 Voodoo Neo 4',
		cells: {
			inj: c(8), ign: c(6), out: c(12, '12', 'うち4本はデジタル入力と共用'), dbw: c(2), ana: c(7, '7', '電圧3＋温度4'),
			dig: c(10, '10', 'うち4本は出力と共用。CANを2つ使うとさらに2本減る'), trg: c(2), knk: c(2),
			egt: unknown(), can: c(2, '2', '2つ目はデジタル入力2本と共用'), lam: c(1), wl: text('Wi-Fi'), log: text('1GB'), size: text('107×158×45'),
		},
		sources: [{ label: 'G5 Voodoo Neo 4', url: 'https://linkecu.com/collections/g5-ecus/products/g5-voodoo-neo-4' }],
	},
	{
		id: 'neo6', maker: 'LINK', name: 'G5 Voodoo Neo 6',
		cells: {
			inj: c(12, '12', 'うち4本は出力・デジタル入力と共用'), ign: c(8), out: c(6), dbw: c(2), ana: c(7, '7', '電圧3＋温度4'),
			dig: c(10, '10', 'うち4本は噴射・出力と共用'), trg: c(2), knk: c(2),
			egt: unknown(), can: c(2), lam: c(1), wl: text('Wi-Fi'), log: text('1GB'), size: text('107×158×45'),
		},
		sources: [{ label: 'G5 Voodoo Neo 6', url: 'https://linkecu.com/collections/g5-ecus/products/g5-voodoo-neo-6' }],
	},
	{
		id: 'voodoopro', maker: 'LINK', name: 'G5 Voodoo Pro',
		cells: {
			inj: c(16, '16', 'うち4本は点火と共用（噴射＋点火で合計24）'), ign: c(12, '12', 'うち4本は噴射と共用'),
			out: c(14, '14', '専用6＋入出力兼用8'), dbw: c(2), ana: c(18, '18', '電圧14＋温度4'), dig: c(10), trg: c(2), knk: c(2),
			egt: unknown(), can: c(2), lam: c(2), wl: text('Wi-Fi'), log: text('1GB'), size: text('109×193.5×45'),
		},
		sources: [{ label: 'G5 Voodoo Pro', url: 'https://linkecu.com/products/g5-voodoo-pro-2' }],
	},
	{
		id: 'maxxstreet', maker: 'MaxxECU', name: 'GEN1 STREET',
		cells: {
			inj: c(6, '6', 'ハイインピーダンス専用'), ign: c(6), out: c(4), dbw: none(),
			ana: c(7, '7', '追加の電圧2・温度2＋スロットル、水温、吸気温の専用3'), dig: c(2), trg: c(2), knk: none(),
			egt: none(), can: c(1), lam: c(1), wl: text('なし'), log: text('8MB'), size: text('140×134×42'),
		},
		sources: [{ label: 'MaxxECU STREET', url: 'https://maxxecu.com/products/street' }, maxxCompare],
	},
	{
		id: 'maxxrace', maker: 'MaxxECU', name: 'GEN1 RACE',
		cells: {
			inj: c(8), ign: c(8), out: c(15, '15', '汎用11（うち2本は12V出力）＋モーター用4。1本は空燃比計のヒーターと共用'),
			dbw: c(2, '2', 'モーター用4本を2本ずつ使う'),
			ana: c(11, '11', '追加8（うち2本は温度）＋スロットル、水温、吸気温の専用3'), dig: c(4), trg: c(2), knk: c(2),
			egt: c(8), can: c(1), lam: c(1), wl: text('Bluetooth'), log: text('8MB'), size: text('155×195×40'),
		},
		sources: [
			{ label: 'MaxxECU RACE', url: 'https://maxxecu.com/products/race' },
			{ label: 'RACE 配線図（REV9以降）', url: 'https://www.maxxecu.com/files/Documentation/Wirings/MaxxECU%20RACE%20(REV9+)%20-%20Wiring-en.pdf' },
			maxxCompare,
		],
	},
	{
		id: 'maxxpro', maker: 'MaxxECU', name: 'GEN1 PRO',
		cells: {
			inj: c(16), ign: c(12), out: c(30, '30', 'モーター用4を含む'), dbw: c(2),
			ana: c(22, '22', '追加の電圧16＋温度6。基本センサー用は数に入れていない'), dig: c(10), trg: c(2), knk: c(2),
			egt: c(12), can: c(2), lam: c(2), wl: text('Bluetooth'), log: text('8MB'), size: text('252×180×40'),
		},
		sources: [{ label: 'MaxxECU PRO', url: 'https://maxxecu.com/products/pro' }, maxxCompare],
	},
	{
		id: 'maxxgen2race', maker: 'MaxxECU', name: 'GEN2 RACE',
		cells: {
			inj: c(16), ign: c(12), out: c(16, '16', 'GND側8＋12V側4＋モーター用4'), dbw: c(2, '2', 'モーター用4本を2本ずつ使う'),
			ana: c(24), dig: c(8), trg: unknown(), knk: c(2),
			egt: c(8), can: c(2), lam: c(2), wl: text('Bluetooth'), log: text('16GB'), size: text('240×138×35'),
		},
		sources: [{ label: 'MaxxECU GEN2 RACE', url: 'https://maxxecu.com/products/gen2race' }, maxxCompare],
	},
	{
		id: 'elite2500', maker: 'Haltech', name: 'Elite 2500',
		cells: {
			inj: c(8), ign: c(8), out: c(11, '11', '汎用5＋ステッパー用4＋電スロ用2'), dbw: c(1),
			ana: c(10, '10', '電圧と温度で共用'), dig: c(4), trg: c(2), knk: c(2),
			egt: unknown('CANの増設機器で対応'), can: c(2), lam: none('CANの外付けで対応'), wl: text('なし'), log: text('8MB'), size: text('未確認'),
		},
		sources: [
			haltechSelector,
			{ label: 'Elite 2500 データシート', url: 'https://merchandising.demon-tweeks.com/DT/product-images/custom-forms/hal_elite2500.pdf' },
		],
	},
	{
		id: 'nexuss3', maker: 'Haltech', name: 'Nexus S3',
		cells: {
			inj: c(8), ign: c(8), out: c(10, '10', '汎用6＋ハーフブリッジ4'), dbw: c(2),
			ana: c(11, '11', '電圧と温度で共用'), dig: c(6), trg: c(2), knk: c(2),
			egt: unknown(), can: c(2), lam: c(1), wl: text('Wi-Fi'), log: text('128MB'), size: text('未確認'),
		},
		sources: [{ label: 'Nexus S3', url: 'https://www.haltech.com/product/ht-213000-nexus-s3-ecu-only/' }, haltechSelector],
	},
	{
		id: 'm130', maker: 'MoTeC', name: 'M130',
		cells: {
			inj: c(8), ign: c(8), out: c(8, '8', 'ハーフブリッジ6＋低電流の噴射兼用2'), dbw: text('対応数の記載なし', 'ハーフブリッジを2本ずつ使う'),
			ana: c(12, '12', '電圧8＋温度4'), dig: c(7, '7', 'クランク・カムもここにつなぐ'), trg: text('デジタル入力と共用'), knk: c(2),
			egt: unknown(), can: c(1), lam: unknown(), wl: unknown('PCとはEthernetで接続'), log: text('250MB', '別の公式資料では128MB。使える量はライセンスによる'), size: text('107.5×127.5×38.7'),
		},
		sources: [{ label: 'MoTeC M130', url: 'https://www.motec.com.au/products/M130' }, motecHardware],
	},
	{
		id: 'm150', maker: 'MoTeC', name: 'M150',
		cells: {
			inj: c(12), ign: c(12), out: c(16, '16', 'ハーフブリッジ10＋低電流の噴射兼用6'), dbw: text('対応数の記載なし', 'ハーフブリッジを2本ずつ使う'),
			ana: c(23, '23', '電圧17＋温度6'), dig: c(16, '16', 'クランク・カムもここにつなぐ'), trg: text('デジタル入力と共用'), knk: c(4),
			egt: unknown(), can: c(3), lam: unknown('ナローバンド入力は2'), wl: unknown('PCとはEthernetで接続'), log: text('250MB', '使える量はライセンスによる'), size: text('162×127.5×40.5'),
		},
		sources: [{ label: 'MoTeC M150', url: 'https://www.motec.com.au/products/M150' }, motecHardware],
	},
	{
		id: 'kv8', maker: 'EMTRON', name: 'KV8',
		cells: {
			inj: c(8), ign: c(8), out: c(16, '16', 'うち8本はハーフブリッジ'), dbw: c(2, '2', '出力9〜12を2本ずつ使う'),
			ana: c(16, '16', 'うち6本は温度にも使える'), dig: c(14), trg: c(2), knk: c(2),
			egt: unknown(), can: c(2), lam: c(2), wl: unknown('PCとはEthernetで接続'), log: text('32MB'), size: text('未確認'),
		},
		sources: [
			{ label: 'EMTRON KVシリーズ ハードウェアマニュアル', url: 'https://www.epartrade.com/uploads/contents/d7ef8dfa-640a-11e8-a57b-560001755c9d/2019/02/KV-Series-Hardware-Manual-Emtron.pdf' },
			{ label: 'KV8 仕様（販売店ページ）', url: 'https://lamspeedracing.com/pages/emtron-kv8-wire-in-ecu' },
		],
	},
	{
		id: 'emublack', maker: 'ECUMASTER', name: 'EMU BLACK',
		cells: {
			inj: c(6, '6', '汎用出力2本を回すと最大8。ハイインピーダンス専用'), ign: c(6), out: c(8, '8', '汎用6＋モーター用2'), dbw: c(1),
			ana: c(9), dig: c(4, '4', '車速1＋スイッチ3'), trg: c(3), knk: c(2),
			egt: c(2), can: c(1), lam: c(1), wl: unknown(), log: text('外付け', 'PCか別売ロガーで記録'), size: text('150×72×31'),
		},
		sources: [{ label: 'EMU BLACK', url: 'https://www.ecumaster.com/products/emu-black/' }, ecumasterChoose],
	},
	{
		id: 'emupro8', maker: 'ECUMASTER', name: 'EMU PRO-8',
		cells: {
			inj: c(8), ign: c(8), out: c(18, '18', '汎用12＋モーター用6'), dbw: c(2),
			ana: c(16, '16', 'ほかに高精度4（排気温と共用）'), dig: c(8, '8', 'クランク・カムもここにつなぐ'), trg: text('デジタル入力と共用'), knk: c(2),
			egt: c(4), can: c(2), lam: c(2), wl: unknown(), log: text('USBメモリ', '本体に挿して記録'), size: text('165×95×38'),
		},
		sources: [
			{ label: 'EMU PRO', url: 'https://www.ecumaster.com/products/emu-pro/' },
			{ label: 'EMU PRO-8 ピン配置', url: 'https://www.ecumaster.com/files/EMU_PRO/EMU_PRO_8_Pinout_v1.0.pdf' },
			ecumasterChoose,
		],
	},
];
