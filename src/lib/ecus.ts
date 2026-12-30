// ECU比較ツール（/tools/ecucompare/）のデータ。
// 数値はメーカーの公式資料から転記（確認日: CHECKED）。機種を足すときはこの配列に1件追加するだけでよい。
// n: 比較に使う数（null = 資料に記載がなく比べられない）、t: 表示する文字（省略時は n）、s: 補足

export const CHECKED = '2026-12-31';

export interface Cell {
	n: number | null;
	t?: string;
	s?: string;
	/** 機能の行だけで使う対応マーク。省略時は n から決める（1以上=o、0=x、null=u） */
	m?: Mark;
}

/** o: 対応、t: 別売品や条件つき、x: 非対応、u: 資料に記載なし */
export type Mark = 'o' | 't' | 'x' | 'u';
export const markOf = (c: Cell): Mark => c.m ?? (c.n === null ? 'u' : c.n > 0 ? 'o' : 'x');

// feat: true の行は「対応する機能」として ○×△ で表示する
export const rows = [
	{ key: 'knk', label: 'ノックセンサー入力', help: '本体に直接つなげる数', feat: true, unit: '本' },
	{ key: 'dbw', label: '電動スロットル', help: '本体だけで動かせる数', feat: true, unit: '系統' },
	{ key: 'bt', label: 'Bluetooth（BLEを含む）', help: 'スマホやタブレットとの接続', feat: true, unit: '' },
	{ key: 'wifi', label: 'Wi-Fi', help: '', feat: true, unit: '' },
	{ key: 'lam', label: '空燃比計の内蔵', help: 'ワイドバンドセンサーを直接つなげる数', feat: true, unit: '本' },
	{ key: 'map', label: '内蔵MAPセンサー', help: '', feat: true, unit: '' },
	{ key: 'egt', label: '排気温（K熱電対）入力', help: '本体に直接つなげる数', feat: true, unit: '本' },
	{ key: 'step', label: '4線ステッパーのアイドル制御', help: '本体だけで動かせるか', feat: true, unit: '' },
	{ key: 'pull', label: '温度入力のプルアップ切替', help: '純正ECUと並列につなぐときに使う', feat: true, unit: '' },
	{ key: 'injaux', label: '余った噴射出力を汎用に使う', help: '', feat: true, unit: '' },
	{ key: 'ignaux', label: '余った点火出力を汎用に使う', help: 'GND側に落とすスイッチとして', feat: true, unit: '' },
	{ key: 'inj', label: '噴射出力', help: 'インジェクター用の本数' },
	{ key: 'ign', label: '点火出力', help: '' },
	{ key: 'out', label: 'その他の出力', help: 'リレー、ソレノイド、モーターなど。電スロ用も含む' },
	{ key: 'ana', label: 'アナログ入力（温度を含む）', help: '圧力、スロットル、水温、吸気温など' },
	{ key: 'dig', label: 'デジタル入力', help: 'スイッチ、車速、カム角など' },
	{ key: 'trg', label: 'クランク・カム専用入力', help: '' },
	{ key: 'can', label: 'CAN', help: '' },
	{ key: 'log', label: '本体のログ容量', help: '' },
	{ key: 'size', label: '大きさ [mm]', help: '' },
] as const;

export type RowKey = (typeof rows)[number]['key'];

type FeatOnly = 'bt' | 'wifi' | 'map' | 'step' | 'pull' | 'injaux' | 'ignaux';
type Base = Omit<Ecu, 'cells'> & { cells: Omit<Record<RowKey, Cell>, FeatOnly> };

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
const yes = (s?: string): Cell => ({ n: null, m: 'o', s });
const no = (s?: string): Cell => ({ n: null, m: 'x', s });
const part = (s: string): Cell => ({ n: null, m: 't', s });
const unk = (s?: string): Cell => ({ n: null, m: 'u', s });

const linkBrochure = { label: 'LINK 製品カタログ（2026年4月）', url: 'https://linkecu.com/wp-content/uploads/2026/07/April-2026-product-brochure-web.pdf' };
const maxxCompare = { label: 'MaxxECU 公式の比較表', url: 'https://www.maxxecu.com/ecu_compare' };
const kim23 = { label: 'Kim23の機能比較表', url: 'https://note.com/labratory_ktech/n/n5515d1275a47' };
const linkStorm = { label: 'Storm配線ガイド（G4+）', url: 'https://downloads.linkecu.com/docs/wire-in-ecus/storm-quickstart-guide.pdf' };
const maxxStepper = { label: 'MaxxECU ステッパーの説明', url: 'https://maxxecu.com/webhelp/output_functions-idle_stepper_x_5_or_6_wire.html' };
const haltechSelector = { label: 'Haltech ECU Selector', url: 'https://www.haltech.com/ecu-selector/' };
const motecHardware = { label: 'MoTeC M1 ハードウェア資料', url: 'https://www.motec.com.au/hessian/uploads/M1_ECU_Hardware_c2517380e4.pdf' };
const ecumasterChoose = { label: 'ECUMASTER 公式の比較表', url: 'https://www.ecumaster.com/products/choose-your-ecu/' };

const base: Base[] = [
	{
		id: 'monsoon', maker: 'LINK', name: 'G4X Monsoon',
		cells: {
			inj: c(4), ign: c(4), out: c(6), dbw: none(), ana: c(6, '6', '電圧4＋温度2'), dig: c(4, '4', 'うち1本はノック入力と共用'), trg: c(2), knk: c(1, '1', 'デジタル入力4と共用'),
			egt: none(), can: c(1), lam: none(), log: text('512MB'), size: text('95×130×45'),
		},
		sources: [{ label: 'G4X MonsoonX', url: 'https://linkecu.com/products/g4x-monsoonx-ecu' }, linkBrochure, kim23],
	},
	{
		id: 'storm', maker: 'LINK', name: 'G4X Storm',
		cells: {
			inj: c(8), ign: c(8), out: c(8), dbw: none(), ana: c(11, '11', '電圧8＋温度3'), dig: c(8), trg: c(2), knk: c(2),
			egt: unknown(), can: c(1), lam: none(), log: text('512MB'), size: text('185×130×40'),
		},
		sources: [{ label: 'G4X StormX', url: 'https://linkecu.com/collections/wire-in-ecus/products/ecu-wirein-g4x-stormx' }, linkBrochure, linkStorm],
	},
	{
		id: 'fury', maker: 'LINK', name: 'G4X Fury',
		cells: {
			inj: c(8), ign: c(6), out: c(10), dbw: c(1), ana: c(13, '13', '電圧9＋温度4'),
			dig: c(10, '10', 'CANを2つ使うと8'), trg: c(2), knk: c(2),
			egt: none(), can: c(2, '2', '2つ目はデジタル入力2本と共用'), lam: c(1), log: text('512MB'), size: text('185×130×40'),
		},
		sources: [{ label: 'G4X FuryX', url: 'https://linkecu.com/products/g4x-furyx' }, linkBrochure, kim23],
	},
	{
		id: 'xtreme', maker: 'LINK', name: 'G4X Xtreme',
		cells: {
			inj: c(8), ign: c(8), out: c(10), dbw: c(1), ana: c(15, '15', '電圧11＋温度4'),
			dig: c(10, '10', 'CANを2つ使うと8'), trg: c(2), knk: c(2),
			egt: none(), can: c(2, '2', '2つ目はデジタル入力2本と共用'), lam: none(), log: text('512MB'), size: text('185×130×40'),
		},
		sources: [{ label: 'G4X XtremeX', url: 'https://linkecu.com/products/g4x-xtremex' }, linkBrochure, kim23],
	},
	{
		id: 'neo4', maker: 'LINK', name: 'G5 Voodoo Neo 4',
		cells: {
			inj: c(8), ign: c(6), out: c(12, '12', 'うち4本はデジタル入力と共用'), dbw: c(2), ana: c(7, '7', '電圧3＋温度4'),
			dig: c(10, '10', 'うち4本は出力と共用。CANを2つ使うとさらに2本減る'), trg: c(2), knk: c(2),
			egt: unknown(), can: c(2, '2', '2つ目はデジタル入力2本と共用'), lam: c(1), log: text('1GB'), size: text('107×158×45'),
		},
		sources: [{ label: 'G5 Voodoo Neo 4', url: 'https://linkecu.com/collections/g5-ecus/products/g5-voodoo-neo-4' }],
	},
	{
		id: 'neo6', maker: 'LINK', name: 'G5 Voodoo Neo 6',
		cells: {
			inj: c(12, '12', 'うち4本は出力・デジタル入力と共用'), ign: c(8), out: c(6), dbw: c(2), ana: c(7, '7', '電圧3＋温度4'),
			dig: c(10, '10', 'うち4本は噴射・出力と共用'), trg: c(2), knk: c(2),
			egt: unknown(), can: c(2), lam: c(1), log: text('1GB'), size: text('107×158×45'),
		},
		sources: [{ label: 'G5 Voodoo Neo 6', url: 'https://linkecu.com/collections/g5-ecus/products/g5-voodoo-neo-6' }],
	},
	{
		id: 'voodoopro', maker: 'LINK', name: 'G5 Voodoo Pro',
		cells: {
			inj: c(16, '16', 'うち4本は点火と共用（噴射＋点火で合計24）'), ign: c(12, '12', 'うち4本は噴射と共用'),
			out: c(14, '14', '専用6＋入出力兼用8'), dbw: c(2), ana: c(18, '18', '電圧14＋温度4'), dig: c(10), trg: c(2), knk: c(2),
			egt: unknown(), can: c(2), lam: c(2), log: text('1GB'), size: text('109×193.5×45'),
		},
		sources: [{ label: 'G5 Voodoo Pro', url: 'https://linkecu.com/products/g5-voodoo-pro-2' }],
	},
	{
		id: 'maxxstreet', maker: 'MaxxECU', name: 'GEN1 STREET',
		cells: {
			inj: c(6, '6', 'ハイインピーダンス専用'), ign: c(6), out: c(4), dbw: none(),
			ana: c(7, '7', '追加の電圧2・温度2＋スロットル、水温、吸気温の専用3'), dig: c(2), trg: c(2), knk: none(),
			egt: none(), can: c(1), lam: c(1), log: text('8MB'), size: text('140×134×42'),
		},
		sources: [{ label: 'MaxxECU STREET', url: 'https://maxxecu.com/products/street' }, maxxCompare, maxxStepper],
	},
	{
		id: 'maxxsport', maker: 'MaxxECU', name: 'GEN1 SPORT',
		cells: {
			inj: c(6), ign: c(6), out: c(9, '9', '汎用7＋モーター用2。1本は空燃比計のヒーターと共用'), dbw: c(1),
			ana: c(11, '11', '追加8（うち2本は温度）＋スロットル、水温、吸気温の専用3'), dig: c(2, '2', 'ほかに汎用出力1本もデジタル入力に変更できる'), trg: c(2), knk: none(),
			egt: none(), can: c(1), lam: c(1), log: text('8MB'), size: text('140×134×42'),
		},
		sources: [{ label: 'MaxxECU SPORT', url: 'https://maxxecu.com/products/sport' }, maxxCompare, maxxStepper, kim23],
	},
	{
		id: 'maxxrace', maker: 'MaxxECU', name: 'GEN1 RACE',
		cells: {
			inj: c(8), ign: c(8), out: c(15, '15', '汎用11（うち2本は12V出力）＋モーター用4。1本は空燃比計のヒーターと共用'),
			dbw: c(2, '2', 'モーター用4本を2本ずつ使う'),
			ana: c(11, '11', '追加8（うち2本は温度）＋スロットル、水温、吸気温の専用3'), dig: c(4, '4', 'ほかに汎用出力7もデジタル入力に変更できる'), trg: c(2), knk: c(2),
			egt: c(8), can: c(1), lam: c(1), log: text('8MB'), size: text('155×195×40'),
		},
		sources: [
			{ label: 'MaxxECU RACE', url: 'https://maxxecu.com/products/race' },
			{ label: 'RACE 配線図（REV9以降）', url: 'https://www.maxxecu.com/files/Documentation/Wirings/MaxxECU%20RACE%20(REV9+)%20-%20Wiring-en.pdf' },
			maxxCompare, maxxStepper, kim23],
	},
	{
		id: 'maxxpro', maker: 'MaxxECU', name: 'GEN1 PRO',
		cells: {
			inj: c(16), ign: c(12), out: c(30, '30', 'モーター用4を含む'), dbw: c(2),
			ana: c(22, '22', '追加の電圧16＋温度6。基本センサー用は数に入れていない'), dig: c(10), trg: c(2), knk: c(2),
			egt: c(12), can: c(2), lam: c(2), log: text('8MB'), size: text('252×180×40'),
		},
		sources: [{ label: 'MaxxECU PRO', url: 'https://maxxecu.com/products/pro' }, maxxCompare, maxxStepper],
	},
	{
		id: 'maxxgen2race', maker: 'MaxxECU', name: 'GEN2 RACE',
		cells: {
			inj: c(16), ign: c(12), out: c(16, '16', 'GND側8＋12V側4＋モーター用4'), dbw: c(2, '2', 'モーター用4本を2本ずつ使う'),
			ana: c(24), dig: c(8), trg: unknown(), knk: c(2),
			egt: c(8), can: c(2), lam: c(2), log: text('16GB'), size: text('240×138×35'),
		},
		sources: [{ label: 'MaxxECU GEN2 RACE', url: 'https://maxxecu.com/products/gen2race' }, maxxCompare],
	},
	{
		id: 'elite2500', maker: 'Haltech', name: 'Elite 2500',
		cells: {
			inj: c(8), ign: c(8), out: c(11, '11', '汎用5＋ステッパー用4＋電スロ用2'), dbw: c(1),
			ana: c(10, '10', '電圧と温度で共用'), dig: c(4), trg: c(2), knk: c(2),
			egt: part('CANの増設機器で対応'), can: c(2), lam: part('CANの外付けで対応'), log: text('8MB'), size: text('未確認'),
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
			egt: unknown(), can: c(2), lam: c(1), log: text('128MB'), size: text('未確認'),
		},
		sources: [{ label: 'Nexus S3', url: 'https://www.haltech.com/product/ht-213000-nexus-s3-ecu-only/' }, haltechSelector, { label: 'Nexus S3/S2 サポートページ', url: 'https://support.haltech.com/portal/en/kb/articles/nexus-s3-and-s2-ecu' }],
	},
	{
		id: 'm130', maker: 'MoTeC', name: 'M130',
		cells: {
			inj: c(8), ign: c(8), out: c(8, '8', 'ハーフブリッジ6＋低電流の噴射兼用2'), dbw: yes('ハーフブリッジを2本ずつ使う'),
			ana: c(12, '12', '電圧8＋温度4'), dig: c(7, '7', 'クランク・カムもここにつなぐ'), trg: text('デジタル入力と共用'), knk: c(2),
			egt: unknown(), can: c(1), lam: part('別売のLTCを使う'), log: text('250MB', '別の公式資料では128MB。使える量はライセンスによる'), size: text('107.5×127.5×38.7'),
		},
		sources: [{ label: 'MoTeC M130', url: 'https://www.motec.com.au/products/M130' }, motecHardware, { label: 'M1 ステッパー設定ガイド', url: 'https://www.motec.com.au/hessian/uploads/M1_Idle_Stepper_Motor_Setup_User_Guide_23609760bc.pdf' }],
	},
	{
		id: 'm150', maker: 'MoTeC', name: 'M150',
		cells: {
			inj: c(12), ign: c(12), out: c(16, '16', 'ハーフブリッジ10＋低電流の噴射兼用6'), dbw: yes('ハーフブリッジを2本ずつ使う'),
			ana: c(23, '23', '電圧17＋温度6'), dig: c(16, '16', 'クランク・カムもここにつなぐ'), trg: text('デジタル入力と共用'), knk: c(4),
			egt: unknown(), can: c(3), lam: part('別売のLTCを使う。ナローバンド入力は2'), log: text('250MB', '使える量はライセンスによる'), size: text('162×127.5×40.5'),
		},
		sources: [{ label: 'MoTeC M150', url: 'https://www.motec.com.au/products/M150' }, motecHardware, { label: 'M1 ステッパー設定ガイド', url: 'https://www.motec.com.au/hessian/uploads/M1_Idle_Stepper_Motor_Setup_User_Guide_23609760bc.pdf' }],
	},
	{
		id: 'kv8', maker: 'EMTRON', name: 'KV8',
		cells: {
			inj: c(8), ign: c(8), out: c(16, '16', 'うち8本はハーフブリッジ'), dbw: c(2, '2', '出力9〜12を2本ずつ使う'),
			ana: c(16, '16', 'うち6本は温度にも使える'), dig: c(14), trg: c(2), knk: c(2),
			egt: unknown(), can: c(2), lam: c(2), log: text('32MB'), size: text('未確認'),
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
			egt: c(2), can: c(1), lam: c(1), log: text('外付け', 'PCか別売ロガーで記録'), size: text('150×72×31'),
		},
		sources: [{ label: 'EMU BLACK', url: 'https://www.ecumaster.com/products/emu-black/' }, ecumasterChoose, { label: 'Bluetoothモジュール', url: 'https://www.ecumaster.com/products/bt-module/' }, { label: 'CAN Bluetoothモジュール説明書', url: 'https://www.ecumaster.com/files/Manuals/BT_CAN_Manual.pdf' }],
	},
	{
		id: 'emupro8', maker: 'ECUMASTER', name: 'EMU PRO-8',
		cells: {
			inj: c(8), ign: c(8), out: c(18, '18', '汎用12＋モーター用6'), dbw: c(2),
			ana: c(16, '16', 'ほかに高精度4（排気温と共用）'), dig: c(8, '8', 'クランク・カムもここにつなぐ'), trg: text('デジタル入力と共用'), knk: c(2),
			egt: c(4), can: c(2), lam: c(2), log: text('USBメモリ', '本体に挿して記録'), size: text('165×95×38'),
		},
		sources: [
			{ label: 'EMU PRO', url: 'https://www.ecumaster.com/products/emu-pro/' },
			{ label: 'EMU PRO-8 ピン配置', url: 'https://www.ecumaster.com/files/EMU_PRO/EMU_PRO_8_Pinout_v1.0.pdf' },
			ecumasterChoose, { label: 'CAN Bluetoothモジュール説明書', url: 'https://www.ecumaster.com/files/Manuals/BT_CAN_Manual.pdf' }],
	},
];

// 対応の有無だけの項目。LINK Fury / Xtreme / Monsoon と MaxxECU RACE / SPORT は
// Kim23の比較表（https://note.com/labratory_ktech/n/n5515d1275a47）に合わせている。
const g4x = { bt: no(), wifi: no(), injaux: yes(), ignaux: yes() };
const g5 = { bt: unk(), wifi: yes(), map: unk(), step: unk(), pull: yes('1kΩか10kΩを選べる'), injaux: yes(), ignaux: yes() };
const btMaxx = yes('BLEかどうかは資料に記載なし');
const m1 = { bt: unk(), wifi: unk('PCとはEthernetで接続'), map: unk(), step: yes('ハーフブリッジを4本使う'), pull: unk('1kΩが付いている'), injaux: part('低電流の噴射出力だけ記載あり'), ignaux: yes() };
const feats: Record<string, Record<FeatOnly, Cell>> = {
	monsoon: { ...g4x, map: yes('4bar'), step: no(), pull: no() },
	storm: { ...g4x, bt: unk(), map: unk(), step: yes('AUX5〜8を使う'), pull: yes('温度1と2') },
	fury: { ...g4x, map: no(), step: yes('AUX5〜8を使う'), pull: yes() },
	xtreme: { ...g4x, map: no(), step: yes('AUX5〜8を使う'), pull: yes() },
	neo4: g5,
	neo6: g5,
	voodoopro: g5,
	maxxstreet: { bt: no(), wifi: unk(), map: yes('4bar'), step: part('5線・6線だけ'), pull: unk(), injaux: unk(), ignaux: unk() },
	maxxsport: { bt: btMaxx, wifi: unk(), map: yes('4bar'), step: part('5線・6線だけ'), pull: no(), injaux: yes(), ignaux: part('追加モジュールが必要') },
	maxxrace: { bt: btMaxx, wifi: unk(), map: yes('4bar'), step: yes('モーター用4本を使う'), pull: yes(), injaux: yes(), ignaux: part('追加モジュールが必要') },
	maxxpro: { bt: btMaxx, wifi: unk(), map: yes('4bar'), step: yes('モーター用4本を使う'), pull: unk(), injaux: unk(), ignaux: unk() },
	maxxgen2race: { bt: btMaxx, wifi: unk(), map: yes('5.5bar'), step: unk(), pull: yes(), injaux: yes(), ignaux: yes() },
	elite2500: { bt: unk(), wifi: no(), map: yes('4bar'), step: yes(), pull: yes(), injaux: yes(), ignaux: yes() },
	nexuss3: { bt: unk(), wifi: yes(), map: yes('4bar'), step: yes('ハーフブリッジを使う'), pull: yes(), injaux: yes(), ignaux: yes() },
	m130: m1,
	m150: m1,
	kv8: { bt: unk(), wifi: unk('PCとはEthernetで接続'), map: unk(), step: yes('汎用出力を使う'), pull: yes(), injaux: yes(), ignaux: yes('1本1Aまで') },
	emublack: { bt: part('別売のBluetoothモジュール'), wifi: unk(), map: yes('4bar'), step: unk(), pull: unk(), injaux: unk(), ignaux: unk() },
	emupro8: { bt: part('別売のCAN Bluetoothモジュール（BLE）'), wifi: unk(), map: unk(), step: unk(), pull: unk(), injaux: unk(), ignaux: unk() },
};

export const ecus: Ecu[] = base.map((e) => ({ ...e, cells: { ...e.cells, ...feats[e.id] } }));
