// 計測・表示システム 構成ビルダー（/system/）で使う機器データ。
// 機器を追加・変更するときはここだけ直せばページに反映される。
//
// works: その機器を組み合わせられる「本体」の id 一覧。
// link:  本体とのつなぎ方（図の線に出す短いラベル）。本体ごとに変える場合は linkBy を使う。

export type CoreId = 'ver0' | 'ver1' | 'ver2' | 'ver3' | 'ver4' | 'ver5';

export interface Core {
	id: CoreId;
	label: string;
	short: string;
	hw: string;
	desc: string;
	/** 試作中など、ボタンに小さく出す状態 */
	status?: string;
}

export interface Part {
	id: string;
	label: string;
	desc: string;
	works: CoreId[];
	link?: string;
	linkBy?: Partial<Record<CoreId, string>>;
	/** 本体に内蔵されている（線を「内蔵」で描く） */
	builtinFor?: CoreId[];
}

export interface Slot {
	id: 'gps' | 'display' | 'record' | 'camera' | 'canio';
	label: string;
	multi?: boolean;
	parts: Part[];
}

export const cores: Core[] = [
	{
		id: 'ver0',
		label: 'VER0',
		short: 'スマホ＋カメラ',
		hw: 'スマホ',
		desc: 'ロガー基板なしで、スマホのGPSとUnitV2カメラだけで記録する。スマホのボタンで記録を始める。',
	},
	{
		id: 'ver1',
		label: 'VER1',
		short: '液晶つき全部入り',
		hw: 'ESP32 CAN Display',
		desc: 'ESP32と小型液晶のCAN表示器。GPSモジュールとSDを積んでいて、GPSが安定したら自動で記録を始める。',
	},
	{
		id: 'ver2',
		label: 'VER2',
		short: 'Core2で表示',
		hw: 'Core2',
		status: '試作中',
		desc: 'Core2の画面でエンジンデータを表示し、SDにも記録する。スマホのGPSをBLEで受け取り、CANでECUに送る。記録は画面のボタンで始める。',
	},
	{
		id: 'ver3',
		label: 'VER3',
		short: 'GPSなし安価版',
		hw: 'ESP32-S3',
		desc: 'VER4からGPSモジュールを外した安価版。GPSはスマホの位置情報をBLEで受け取る。CANが来たら自動で記録を始める。',
	},
	{
		id: 'ver4',
		label: 'VER4',
		short: 'GPS内蔵',
		hw: 'ESP32-S3',
		desc: 'S3基板にUART-GPSを付けた、今のメイン。GPSはモジュールだけを使い、スマホのGPSは読まない。GPSが安定したら自動で記録を始める。',
	},
	{
		id: 'ver5',
		label: 'VER5',
		short: 'Tab5で全部',
		hw: 'Tab5',
		status: '試作中',
		desc: '7インチ画面のTab5ひとつで、CAN受信・GPS・SD記録・表示まで行う。GPSはモジュールとスマホの両方に対応。ログはVER1〜4と同じ形式。',
	},
];

export const slots: Slot[] = [
	{
		id: 'gps',
		label: 'GPS',
		multi: true,
		parts: [
			{
				id: 'phone-gps',
				label: 'スマホのGPS',
				desc: 'スマホの位置情報を使う。',
				works: ['ver0', 'ver2', 'ver3', 'ver5'],
				link: 'BLE',
				builtinFor: ['ver0'],
			},
			{
				id: 'uart-gps',
				label: 'GPSモジュール',
				desc: '車載のUART-GPS。スマホがいらない。',
				works: ['ver1', 'ver4', 'ver5'],
				link: 'UART',
			},
		],
	},
	{
		id: 'display',
		label: '表示・操作',
		parts: [
			{
				id: 'app',
				label: 'スマホアプリ',
				desc: 'メーター・ステータス・DI操作・動画。VER0は専用アプリ。',
				works: ['ver0', 'ver1', 'ver2', 'ver3', 'ver4', 'ver5'],
				link: 'BLE',
				builtinFor: ['ver0'],
			},
			{
				id: 'candial',
				label: 'K23 Dial Monitor',
				desc: 'M5Stack Dial のメーター兼操作パネル。スマホアプリと同じBLEで表示するので、アプリが使える本体ならどれでも使える。回してページ切替、押してDI操作。',
				works: ['ver1', 'ver2', 'ver3', 'ver4', 'ver5'],
				link: 'BLE',
			},
			{
				id: 'lcd',
				label: '小型液晶',
				desc: 'CAN Display本体の小型液晶。',
				works: ['ver1'],
				builtinFor: ['ver1'],
			},
			{
				id: 'core2',
				label: 'Core2の画面',
				desc: 'Core2本体の画面。タコメーター・温度・DI・ステータスのページを切り替えて見る。',
				works: ['ver2'],
				builtinFor: ['ver2'],
			},
			{
				id: 'tab5',
				label: 'Tab5の画面',
				desc: 'Tab5本体の7インチタッチ画面。',
				works: ['ver5'],
				builtinFor: ['ver5'],
			},
		],
	},
	{
		id: 'record',
		label: '記録',
		multi: true,
		parts: [
			{
				id: 'sd',
				label: 'microSD',
				desc: '本体に挿したmicroSDに記録する。記録の始まり方は本体ごとに違う。',
				works: ['ver1', 'ver2', 'ver3', 'ver4', 'ver5'],
				builtinFor: ['ver1', 'ver2', 'ver3', 'ver4', 'ver5'],
			},
			{
				id: 'pcui',
				label: 'PCアプリ（PCUI）',
				desc: 'USBでつないでリアルタイム表示・記録。後からログと動画を重ねて見られる。',
				works: ['ver3', 'ver4'],
				link: 'USB',
			},
			{
				id: 'phone-log',
				label: 'スマホ内',
				desc: 'スマホにログと動画を保存する。',
				works: ['ver0'],
				builtinFor: ['ver0'],
			},
		],
	},
	{
		id: 'camera',
		label: 'カメラ',
		parts: [
			{
				id: 'unitv2',
				label: 'UnitV2',
				desc: '記録の開始・停止に合わせて録画する。動画はログと時刻を合わせて後で合成できる。',
				works: ['ver0', 'ver3', 'ver4'],
				link: 'Wi-Fi',
			},
			{
				id: 'unitv2-tab5',
				label: 'UnitV2＋Tab5モニター',
				desc: '上の構成に、映像と録画状態を見るだけのTab5モニターを追加。',
				works: ['ver3', 'ver4'],
				link: 'Wi-Fi',
			},
		],
	},
	{
		id: 'canio',
		label: 'CAN拡張',
		parts: [
			{
				id: 'canio',
				label: '自作CAN I/Oモジュール',
				desc: 'ECUのCANにつなぐDI/DO拡張。ECUMASTER CAN Switch Board／MCE18互換。スマホから仮想DIも送れる。',
				works: ['ver0', 'ver1', 'ver2', 'ver3', 'ver4', 'ver5'],
				link: 'CAN',
			},
		],
	},
];

export interface Preset {
	label: string;
	core: CoreId;
	pick: Partial<Record<Slot['id'], string[]>>;
}

export const presets: Preset[] = [
	{
		label: 'いつもの車載構成',
		core: 'ver4',
		pick: { gps: ['uart-gps'], display: ['candial'], record: ['sd'], camera: ['unitv2'] },
	},
	{
		label: 'スマホで手軽に',
		core: 'ver3',
		pick: { gps: ['phone-gps'], display: ['app'], record: ['sd'] },
	},
	{
		label: 'スマホとカメラだけ',
		core: 'ver0',
		pick: { gps: ['phone-gps'], display: ['app'], record: ['phone-log'], camera: ['unitv2'] },
	},
	{
		label: 'PCでセッティング',
		core: 'ver4',
		pick: { gps: ['uart-gps'], record: ['sd', 'pcui'], canio: ['canio'] },
	},
];

/** 現在使っているCAN ID（内容の詳しいバイト配置は載せない） */
export interface CanIdRow {
	id: number;
	dir: string;
	content: string;
	device: string;
}

export const canIds: CanIdRow[] = [
	{ id: 0x3e8, dir: 'ECU → ロガー', content: 'エンジンデータ（LINK Generic Dash）', device: 'VER1〜VER5' },
	{ id: 0x3fc, dir: 'ECU → ロガー', content: '解析用の設定値（目標λ・ノックしきい値）', device: 'VER1〜VER4' },
	{ id: 0x3ff, dir: 'ロガー → ECU', content: 'DI1〜8（アプリ・K23 Dial Monitor・画面から操作）', device: 'VER2〜VER5' },
	{ id: 0x3fd, dir: '→ ECU', content: 'GPS 位置', device: 'VER2（Core2）' },
	{ id: 0x3fe, dir: '→ ECU', content: 'GPS 速度・高度など', device: 'VER2（Core2）' },
	{ id: 0x640, dir: 'I/O → ECU', content: 'アナログ入力・DI・DO状態（0x640〜0x642）', device: 'CAN I/O（ECUMASTER互換）' },
	{ id: 0x643, dir: 'ECU → I/O', content: 'DO1〜3 の指令', device: 'CAN I/O（ECUMASTER互換）' },
	{ id: 0x700, dir: 'I/O → ECU', content: 'アナログ入力・DI（0x700〜0x703）', device: 'CAN I/O（MCE18互換）' },
	{ id: 0x6e2, dir: 'I/O → ECU', content: '仮想DI1〜8（スマホから操作）', device: 'CAN I/O（共通）' },
];
