/**
 * 2027年 共通テスト「情報Ⅰ」予想模試 共通ブーストエンジン (mock-boost.js)
 * ----------------------------------------------------------------------------
 * 全9機能（サーバー0円・個人情報ゼロ・ブラウザローカル完結）:
 *  1. 選択肢 消去法取り消し線 ＆ 本文 蛍光ペンマーカー
 *  2. 自信度ワンタップ (◎/△/🎲) ＆ まぐれ正解あぶり出しカルテ
 *  3. 大問別ラップタイム自動計測 ＆ 本番ペースメーカー診断
 *  4. 設問 ⇔ 本文・DNCL該当行・図表 ワンクリック自動ジャンプ＆発光ハイライト
 *  5. やらかし病名診断 ＆ 忘却曲線リベンジバナー
 *  6. MBTI風 情報Ⅰ 受験スタイル診断（8タイプ）＆ 9:16診断カードPNG
 *  7. 全国分布ベルカーブ現在地 ＆ あと◯点で上位◯%メーター
 *  8. 3分・今日の3問ガチャ ＆ 連続学習ストリーク🔥
 *  9. 試験中 推しキャラ見守り応援（＋ガチ勢向け集中OFFスイッチ）
 */
(() => {
    'use strict';

    const STORAGE_KEY = 'joho1_mock2027_studio_v1';

    const CHARS = {
        penguin: {
            id: 'penguin',
            icon: '🐧',
            name: 'チルペンギン',
            cheers: {
                10: '10問突破だペン！まだ体力は残ってる、コタツのために淡々と進むペン。',
                20: '20問通過！折り返し目前だペン。単位の「÷8」と境界だけ気をつけるペン！',
                30: '30問到達ペン！！集中力が神がかってる、そのまま第4問まで駆け抜けるペン！',
                40: '40問突破！ゴールは目の前だペン！見直しフラグもチェックするペン！',
                time10: '残り10分だペン！迷った問題に🎲を付けて、取れる点から回収するペン！',
                gacha: '3分ガチャ起動だペン！サクッと3問解いて今日のストリークを刻むペン！',
                revenge: 'やらかしリベンジ開始だペン！昨日の自分をボコボコにするペン！'
            }
        },
        banana: {
            id: 'banana',
            icon: '🍌',
            name: 'ボクバナナ',
            cheers: {
                10: '10問クリアだバナ〜。焦ると皮むけるから深呼吸しながら解くバナ。',
                20: '20問突破バナ！いいリズム！消去法✂️で怪しい選択肢を切るバナ〜。',
                30: '30問通過！もう後半戦だバナ！DNCLは1行ずつ指差しトレースするバナ！',
                40: '40問超えたバナ！！完走まであと数問、甘いご褒美が待ってるバナ〜！',
                time10: '残り10分バナ！未解答だけはゼロにしてマークシートを埋めるバナ！',
                gacha: '今日の3問ガチャだバナ！スキマ3分で偏差値を1ミリ押し上げるバナ〜。',
                revenge: 'リベンジ特訓スタートバナ！同じ罠には二度とかからないバナ！'
            }
        },
        shiba: {
            id: 'shiba',
            icon: '🐕',
            name: '番犬柴犬',
            cheers: {
                10: '10問突破だワン！堅実な立ち上がり、そのままペースを守るワン！',
                20: '20問クリアだワン！問題文の「正しいもの／誤っているもの」を見落とすなワン！',
                30: '30問到達ワン！後半の集中力が合否を分ける、番犬が見守ってるワン！',
                40: '40問突破だワン！！あと少しでフィニッシュ、最後まで吠えて勝ち切るワン！',
                time10: '残り10分だワン！深追い厳禁、見直しフラグを優先チェックだワン！',
                gacha: '3問ガチャ出動だワン！毎日コツコツ続ける者が本番を制すワン！',
                revenge: '弱点撃破ミッション開始だワン！今日ここで完全に仕留めるワン！'
            }
        },
        hamster: {
            id: 'hamster',
            icon: '🐹',
            name: '実験ハムスター',
            cheers: {
                10: '10問達成だハム！頬袋に知識を詰め込むペースがいい感じだハム〜。',
                20: '20問突破ハム！表やグラフの「単位と母数」をじーっと見るんだハム！',
                30: '30問通過だハム！回し車が最高速になってきたハム、そのまま行くハム！',
                40: '40問到達ハム！！ラストスパート、1点も取りこぼさないハム！',
                time10: '残り10分だハム！計算メモを使ってケアレスミスを防ぐんだハム！',
                gacha: '3分ガチャ回るハム〜！サクッと解いて脳みそをウォームアップだハム！',
                revenge: '前回のリベンジだハム！解説を思い出せば絶対いけるハム！'
            }
        },
        nasu: {
            id: 'nasu',
            icon: '🍆',
            name: '眼鏡ナス',
            cheers: {
                10: '10問突破だナス。眼鏡が曇らないうちにサクサク解くナス。',
                20: '20問通過ナス。蛍光ペン🟡で条件に印を付けるとミスが激減するナス。',
                30: '30問到達だナス！プログラムのループ終了値（<= か < か）を凝視するナス！',
                40: '40問突破だナス！！もう完全制覇が見えたナス、冷静に締めるナス！',
                time10: '残り10分ナス。焦らず条件を2回読めば逆転ホームランだナス。',
                gacha: '3問ガチャ起動だナス！3分で情報Ⅰの勘を研ぎ澄ますナス！',
                revenge: 'リベンジ戦だナス！前回のミスをここで完全上書きするナス！'
            }
        },
        takoyaki: {
            id: 'takoyaki',
            icon: '🐙',
            name: '熱々たこ焼き',
            cheers: {
                10: '10問突破やで〜！外カリ中トロのええリズムで解けとるタコ！',
                20: '20問クリアやタコ！迷ったら自信度△や🎲を付けて先に進むんやで！',
                30: '30問到達タコ！！アツアツの集中力、このまま100点焼いたるタコ！',
                40: '40問突破やで〜！！最後の仕上げ、ソースたっぷり満点仕上げタコ！',
                time10: '残り10分タコ！焦げないように深呼吸して、取れる問を確実に拾うタコ！',
                gacha: '3分ガチャ開店タコ〜！サクッと3問つまみ食いして賢くなるタコ！',
                revenge: 'リベンジ焼き直しタコ！今度こそ完璧にひっくり返すタコ！'
            }
        }
    };

    // ===== つみべん16×16 2コマドット絵レンダラー =====
    const MOCK_PX_PAL = {
        K: '#0D0E12', W: '#FFFFFF', A: '#FACC15', O: '#FB923C',
        R: '#EF4444', P: '#EC4899', C: '#06B6D4', V: '#7C3AED'
    };

    const MOCK_PX_SPRITES = {
        penguin: [
            ['....KKKKKKKK....', '...KKKKKKKKKK...', '..KKKKWWWWKKKK..', '..KWWWWKKWWWWK..', '.KWKWWKWWKWWKWK.', '.KKWWWWAAWWWWKK.', '.KKKKKAAAAKKKKK.', '.KKKWWWWWWWWKKK.', 'KK.KWWCCCCWWK.KK', 'KK.KWWCCCCWWK.KK', '...KWWCCCCWWK...', '...KWWWWWWWWK...', '....KK....KK....', '...AAA....AAA...', '................', '................'],
            ['.............C..', '....KKKKKKKK....', '...KKKKKKKKKK...', '..KKKKWWWWKKKK..', '..KWWWWKKWWWWK..', '.KWKWWKWWKWWKWK.', '.KKWWWWAAWWWWKK.', '.KKKKKAAAAKKKKK.', 'KK.KWWCCCCWWK.KK', '...KWWCCCCWWK...', '...KWWCCCCWWK...', '...KWWWWWWWWK...', '...AAA....AAA...', '................', '................', '................']
        ],
        ult_penguin: [
            ['....A..AA..A....', '....AAAAAAAA....', '...KKKKKKKKKK...', '..KWWWWKKWWWWK..', '.KWKWWKWWKWWKWK.', '.KKWWWWAAWWWWKK.', '.KKKKKAAAAKKKKK.', 'CC.KWWCCCCWWK.CC', 'C..KWWCAAAWWK..C', '...KWWCCCCWWK...', '...KWWWWWWWWK...', '...KKKK..KKKK...', '..AAAA....AAAA..', '................', '................', '................'],
            ['...A..AAAA..A...', '....AAAAAAAA....', '...KKKKKKKKKK...', '..KWWWWKKWWWWK..', '.KWKWWKWWKWWKWK.', '.KKWWWWAAWWWWKK.', 'CC.KKKAAAAKKK.CC', 'C..KWWCCCCWWK..C', '...KWWCAAAWWK...', '...KWWCCCCWWK...', '...KWWWWWWWWK...', '..AAAA....AAAA..', '................', '................', '................', '................']
        ],
        banana: [
            ['......KKKK......', '.....KAAAAK.....', '....KPPPPPPK....', '....KAAAAAAK....', '....KWWAAWWK....', '....KWKAAKWK....', '....KAAAAAAK....', '....KAAKKAAK....', '..KKKAAAAAAKKK..', '.KAAKAAAAAAKAAK.', '.KAA.KAAAAK.AAK.', '.....KAAAAK.....', '.....KAAKAK.....', '.....KK..KK.....', '................', '................'],
            ['................', '......KKKK......', '.....KAAAAK.....', '....KPPPPPPK....', '....KAAAAAAK....', '....KWWAAWWK....', '....KWKAAKWK....', '....KAAAAAAK....', '.KKKKAAKKAAKKKK.', 'KAAAKAAAAAAKAAAK', '.....KAAAAK.....', '.....KAAAAK.....', '....KK....KK....', '................', '................', '................']
        ],
        shiba: [
            ['..KK........KK..', '.KAAK......KAAK.', '.KAAKKKKKKKKAAK.', '.KAAAAAAAAAAAAK.', 'KAAWWAAAAAAWWAAK', 'KAAWKAAAAAAKWAAK', 'KAAAAWWKKWWAAAAK', 'KAAAAWWWWWWAAAAK', '.KPPKKKKKKKKPPK.', '..KAAWWWWWWAAK..', '..KAAAAAAAAAAK..', '..KAAK....KAAK..', '..KKK......KKK..', '................', '................', '................'],
            ['................', '..KK........KK..', '.KAAK......KAAK.', '.KAAKKKKKKKKAAK.', '.KAAAAAAAAAAAAK.', 'KAAWWAAAAAAWWAAK', 'KAAWKAAAAAAKWAAK', 'KAAAAWWKKWWAAAAK', 'KAAAAWWWWWWAAAAK', '.KPPKKKKKKKKPPK.', '..KAAWWWWWWAAK..', '.KAAK......KAAK.', '.KKK........KKK.', '................', '................', '................']
        ],
        hamster: [
            ['..KK........KK..', '.KAAK......KAAK.', '.KWWWWWWWWWWWWK.', '.KWWWWWPPWWWWWK.', 'KAAAAAAAAAAAAAAK', 'KAAWWAAAAAAWWAAK', 'KAAWKAAAAAAKWAAK', 'KPPAAAAAAAAAAAPK', 'KPPAAAAWWAAAAPPK', '.KAAAAAWWAAAAAK.', '..KAAAAAAAAAAK..', '..KAAK....KAAK..', '..KKK......KKK..', '................', '................', '................'],
            ['................', '..KK........KK..', '.KAAK......KAAK.', '.KWWWWWWWWWWWWK.', '.KWWWWWPPWWWWWK.', 'KAAAAAAAAAAAAAAK', 'KAAWWAAAAAAWWAAK', 'KAAWKAAAAAAKWAAK', 'KPPAAAAWWAAAAPPK', 'KPPAAAAWWAAAAPPK', '..KAAAAAAAAAAK..', '.KAAK......KAAK.', '.KKK........KKK.', '................', '................', '................']
        ],
        nasu: [
            ['......CCCC......', '.....CCCCCC.....', '....KKKKKKKK....', '...KPPPPPPPPK...', '..KPPPPPPPPPPK..', '..KPPWWPPWWPPK..', '..KPPWKPPKWPPK..', '..KPPPPPPPPPPK..', '..KPPPPKKPPPPK..', '..KPPPPPPPPPPK..', '...KPPPPPPPPK...', '....KKK..KKK....', '....KK....KK....', '................', '................', '................'],
            ['.....CCCCCC.....', '....KKKKKKKK....', '...KPPPPPPPPK...', '..KPPPPPPPPPPK..', '..KPPWWPPWWPPK..', '..KPPWKPPKWPPK..', '..KPPPPPPPPPPK..', '..KPPPPKKPPPPK..', '..KPPPPPPPPPPK..', '...KPPPPPPPPK...', '....KKK..KKK....', '....KK....KK....', '................', '................', '................', '................']
        ],
        takoyaki: [
            ['...........AA...', '..........AA....', '....KKKKKKKK....', '...KPPPPPPPPK...', '..KPPPPPPPPPPK..', '.KPPPPPPPPPPPPK.', '.KAAWWAAAAWWAAK.', '.KAAWKAAAAKWAAK.', '.KAAAAAAAAAAAAK.', '.KAAAAAKKAAAAAK.', '..KAAAAAAAAAAK..', '...KAAAAAAAAK...', '....KKKKKKKK....', '................', '................', '................'],
            ['............AA..', '...........AA...', '....KKKKKKKK....', '...KPPPPPPPPK...', '..KPPPPPPPPPPK..', '.KPPPPPPPPPPPPK.', '.KAAWWAAAAWWAAK.', '.KAAWKAAAAKWAAK.', '.KAAAAAAAAAAAAK.', '.KAAAAAKKAAAAAK.', '..KAAAAAAAAAAK..', '...KAAAAAAAAK...', '....KKKKKKKK....', '................', '................', '................']
        ],
        broccoli: [
            ['....KKKKKKKK....', '..KKCCCCCCCCKK..', '.KCCCCCCCCCCCCK.', '.KCCKCCCCCCKCCK.', '.KCCCCCCCCCCCCK.', '..KKCCCCCCCCKK..', '....KWWAAWWK....', '....KWKAAKWK....', '....KAAAAAAK....', '....KAAKKAAK....', '....KAAAAAAK....', '.....KK..KK.....', '....KK....KK....', '................', '................', '................'],
            ['..KKCCCCCCCCKK..', '.KCCCCCCCCCCCCK.', '.KCCKCCCCCCKCCK.', '.KCCCCCCCCCCCCK.', '..KKCCCCCCCCKK..', '....KWWAAWWK....', '....KWKAAKWK....', '....KAAAAAAK....', '....KAAKKAAK....', '....KAAAAAAK....', '.....KK..KK.....', '....KK....KK....', '................', '................', '................', '................']
        ],
        onigiri: [
            ['................', '................', '.......KK.......', '......KWWK......', '.....KWWWWK.....', '....KWWWWWWK....', '...KWWKWWKWWK...', '..KWWWWWWWWWWK..', '..KWWWWKKWWWWK..', '.KWWKKKKKKKKWWK.', '.KWWKKKKKKKKWWK.', '.KKKKKKKKKKKKKK.', '..KKKKKKKKKKKK..', '................', '................', '................'],
            ['................', '.......KK.......', '......KWWK......', '.....KWWWWK.....', '....KWWWWWWK....', '...KWWKWWKWWK...', '..KWWWWWWWWWWK..', '..KWWWWKKWWWWK..', '.KWWKKKKKKKKWWK.', '.KWWKKKKKKKKWWK.', '.KKKKKKKKKKKKKK.', '..KKKKKKKKKKKK..', '................', '................', '................', '................']
        ],
        god: [
            ['..AA.AAAAAA.AA..', '.A..AAAAAAAA..A.', '...KKKKKKKKKK...', '..KWWKKKKKKWWK..', '.KWWKWWKKWWKWWK.', '.KWWWWWWWWWWWWK.', '.KWWWWWPPWWWWWK.', 'PP.KKAAAAAAKK.AA', 'PP.KKAWWWWAKK.AA', '.P.KKAAAAAAKK.A.', '...KKKKKKKKKK...', '...KKKK..KKKK...', '..AAAA....AAAA..', '................', '................', '................'],
            ['.AA..AAAAAA..AA.', '..A.AAAAAAAA.A..', '...KKKKKKKKKK...', '..KWWKKKKKKWWK..', '.KWWKWWKKWWKWWK.', '.KWWWWWWWWWWWWK.', 'PP.KWWWPPWWWK.AA', 'PP.KKAAAAAAKK.AA', '...KKAWWWWAKK...', '...KKAAAAAAKK...', '...KKKKKKKKKK...', '..AAAA....AAAA..', '................', '................', '................', '................']
        ]
    };

    const PET_QUOTES = {
        penguin: 'よしよし…深呼吸して単位の「÷8」と境界値だけ確認するペン…',
        banana: 'なでなで助かるバナ〜！焦らず消去法✂️で切るバナ！',
        shiba: 'なでられたワン！問題文の「誤っているもの」を見落とさないワン！',
        hamster: 'もふもふ充電完了ハム！表の母数と単位を指差し確認だハム！',
        nasu: '冷静にいこうナス。蛍光ペン🟡で条件に印を付ければ勝てるナス！',
        takoyaki: 'アツアツ脳みそを一旦冷ますタコ！迷ったら🚩と△で飛ばすんやで〜'
    };

    function drawMockPixelSprite(canvas, key, frameIdx = 0, auraColor = null, jumpPx = 0) {
        if (!canvas) return;
        const frames = MOCK_PX_SPRITES[key] || MOCK_PX_SPRITES.penguin;
        const rows = frames[frameIdx % frames.length];
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const w = canvas.width, h = canvas.height;
        ctx.clearRect(0, 0, w, h);
        const s = Math.max(1, Math.floor(Math.min(w, h) / 18));
        const ox = Math.floor((w - 16 * s) / 2);
        const oy = Math.floor((h - 16 * s) / 2) + ((frameIdx % 2 === 0) ? -1 : 1) - jumpPx;
        if (auraColor) {
            ctx.fillStyle = auraColor;
            ctx.beginPath();
            ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.44, 0, Math.PI * 2);
            ctx.fill();
        }
        for (let r = 0; r < rows.length; r++) {
            for (let c = 0; c < rows[r].length; c++) {
                const ch = rows[r][c];
                if (ch === '.') continue;
                ctx.fillStyle = MOCK_PX_PAL[ch] || '#0D0E12';
                ctx.fillRect(ox + c * s, oy + r * s, s, s);
            }
        }
    }

    function drawMbtiPixelOn2d(ctx, icon, cx, cy, size) {
        const iconMap = {
            '🐕': 'shiba', '🍆': 'nasu', '🐹': 'hamster', '🥦': 'broccoli',
            '🐧': 'penguin', '🍌': 'banana', '🐙': 'takoyaki', '🍙': 'onigiri'
        };
        const key = iconMap[icon] || 'penguin';
        const rows = (MOCK_PX_SPRITES[key] || MOCK_PX_SPRITES.penguin)[0];
        const s = Math.max(2, Math.floor(size / 16));
        const ox = Math.floor(cx - 8 * s);
        const oy = Math.floor(cy - 8 * s);
        for (let r = 0; r < rows.length; r++) {
            for (let c = 0; c < rows[r].length; c++) {
                const ch = rows[r][c];
                if (ch === '.') continue;
                ctx.fillStyle = MOCK_PX_PAL[ch] || '#0D0E12';
                ctx.fillRect(ox + c * s, oy + r * s, s, s);
            }
        }
    }

    const DISEASE_RULES = [
        {
            id: 'div8',
            name: '÷8忘れ症候群（bit / Byte 混同病）',
            rx: '処方箋：容量計算は最後に必ず「ビットかバイトか（÷8したか）」を指差し確認！',
            keys: ['バイト', 'Byte', 'bit', '÷8', '音声', 'PCM', '標本化', '量子化', '動画', '画像', 'ラスタ', 'ベクタ', '圧縮', 'ハフマン', '連長', 'UTF-8']
        },
        {
            id: 'boundary',
            name: '境界値「<=」見落とし病（オフバイワン症候群）',
            rx: '処方箋：配列は0始まり、最後の添字は「要素数 - 1」。境界の1歩ズレを小さい例(n=3)で検算！',
            keys: ['境界', 'オフバイワン', '添字', 'インデックス', '要素数', '未満', '以下', '以上', '二分探索', '2次元配列', 'フィルタ', '中央値', '探索']
        },
        {
            id: 'loop_break',
            name: 'ループ暴走＆break書き忘れ癖',
            rx: '処方箋：ソート・シフト・割当てループは「どこで止まるか」「最小/最大をいつ更新するか」をトレース表で追う！',
            keys: ['break', 'ソート', 'バブル', '選択', '挿入', '配列シフト', '関数', 'スコープ', '複合', 'DNCL', 'プログラム', 'ループ', '繰返し', '繰り返し']
        },
        {
            id: 'key_flip',
            name: '公開鍵・秘密鍵の向き逆転症候群',
            rx: '処方箋：「暗号化＝相手の公開鍵」「デジタル署名＝自分の秘密鍵で作成→公開鍵で検証」と呪文で固定！',
            keys: ['公開鍵', '秘密鍵', '署名', 'ハイブリッド', '暗号', 'TLS', 'HTTPS', 'CA', '認証局', 'ハッシュ', '証明書']
        },
        {
            id: 'db_sql',
            name: '正規化・主キー迷子＆SQL集計ミス病',
            rx: '処方箋：1セル1値・部分/推移関数従属の分離が正規化。SQLは WHERE(行絞込)→GROUP BY→ORDER BY の順！',
            keys: ['正規化', '主キー', '外部キー', 'SQL', 'JOIN', 'GROUP BY', 'WHERE', 'ORDER BY', '関係演算', '排他制御', 'トランザクション', 'DB', '表結合']
        },
        {
            id: 'outlier_corr',
            name: '外れ値＆疑似相関に一目惚れ病',
            rx: '処方箋：相関係数 r だけで因果を断定NG！必ず散布図で「外れ値1点・U字型・交絡因子（第3の要因）」を疑え！',
            keys: ['外れ値', '相関', '因果', 'シンプソン', '交絡', '残差', '擬似', '疑似', '非線形', 'アンスコム', '回帰', '決定係数', '多重共線性', '外挿']
        },
        {
            id: 'ratio_count',
            name: '帯グラフ「割合と実数」取り違え病',
            rx: '処方箋：割合(%)が増えても母数(人数)が小さければ実数は減る！箱ひげ図から「平均値・二峰性」は読めない！',
            keys: ['帯グラフ', '割合', '実数', '母数', 'クロス集計', '層別', '箱ひげ', 'ヒストグラム', '二峰性', '歪んだ', '四分位', '代表値']
        },
        {
            id: 'binary_net',
            name: '2の補数・サブネット・パリティ1ビットズレ病',
            rx: '処方箋：2の補数は「反転して+1」、サブネットはAND演算、水平垂直パリティは「誤り行×誤り列の交点」を反転！',
            keys: ['補数', 'サブネット', 'IPv4', 'NAT', 'パリティ', '誤差', '丸め', '桁落ち', '2進', '16進', 'DNS', 'ルータ', 'ルーティング', 'HTTP', 'アクセスログ']
        },
        {
            id: 'model_sim',
            name: '待ち行列・モデル前提スルー病',
            rx: '処方箋：待ち行列は「到着時刻と前客終了時刻の大きい方」が開始時刻！表計算は固定したい行/列に絶対参照！',
            keys: ['待ち行列', '窓口', 'シミュレーション', 'リボ', '絶対参照', 'モンテカルロ', '大数の法則', '確率的', '確定的', '期待値', 'モデル', '補充', '稼働率']
        },
        {
            id: 'stats_test',
            name: '帰無仮説「正しいと証明」勘違い病',
            rx: '処方箋：棄却できない＝「差があるとは言えない（保留）」であり「等しいと証明」ではない！p値 < 有意水準で棄却！',
            keys: ['仮説検定', '帰無仮説', 'p値', '有意水準', '第1種', '標準化', 'Zスコア', '偏差値', '尺度', '移動平均', 'クレンジング', '欠損値', '対照実験', 'PPDAC']
        },
        {
            id: 'logic_hw',
            name: '論理回路・ド・モルガン反転ミス病',
            rx: '処方箋：ド・モルガンは「バーを切ったら AND と OR が入れ替わる」！真理値表を全パターン書けば100%勝てる！',
            keys: ['論理', '回路', 'ド・モルガン', 'AND', 'OR', 'NOT', 'XOR', 'CPU', 'クロック', 'メモリ', 'キャッシュ']
        },
        {
            id: 'law_sec',
            name: '著作権・セキュリティ思い込み病',
            rx: '処方箋：著作権は創作時点で無方式発生、特許は出願登録！マルウェア感染の初動は「即ネットワーク遮断」！',
            keys: ['著作権', 'CC', 'クリエイティブ', '産業財産', '特許', '個人情報', '要配慮', '匿名加工', 'マルウェア', 'ソーシャル', '二要素', '生体認証', 'FRR', 'FAR', 'SQLインジェクション', 'XSS', 'デザイン', '色彩', 'RGB', 'CMY', 'ブレスト', 'KJ']
        }
    ];

    const MBTI_TYPES = {
        'A-KING': {
            code: 'A-KING',
            icon: '🐕',
            name: '全方位無双・覇王柴犬タイプ',
            desc: '基礎知識・システム・DNCL・データ分析のすべてが高水準で死角なし！本番のどんな変化球にも動じない完成型エース。',
            tip: '本番は残り10分で「設問の誤り選択／単位／境界値」の最終検算に回せば95点超えが射程圏！'
        },
        'P-TURBO': {
            code: 'P-TURBO',
            icon: '🍆',
            name: '爆速DNCL・眼鏡ナスタイプ',
            desc: '第3問プログラミングの読解スピードと処理力が抜群！論理の筋道を直感的に見抜くコーディング特化型。',
            tip: 'そのスピードを武器にしつつ、第1問の用語・法規や第4問の言葉の罠でケアレスミスをゼロにすれば無敵！'
        },
        'P-ARCH': {
            code: 'P-ARCH',
            icon: '🐹',
            name: '論理職人・コード建築ハムスタータイプ',
            desc: 'トレースやアルゴリズムを丁寧に追い切れる堅実な論理派。長編DNCLでも迷子にならない安定感が強み！',
            tip: '第1問・第2問をあと2〜3分テンポアップできれば、得意の第3問で満点を狙う余裕が倍増するハム！'
        },
        'D-GURU': {
            code: 'D-GURU',
            icon: '🥦',
            name: 'データ読解オタク・慎重ブロッコリータイプ',
            desc: 'グラフ・統計・外れ値・仮説検定の罠を見抜く眼力が鋭いデータサイエンティスト気質！第4問が最大の得点源。',
            tip: '第3問のプログラム構造（配列添字・ループ終了条件）をパターン化しておけば総合85点超えが一気に近づく！'
        },
        'S-MASTER': {
            code: 'S-MASTER',
            icon: '🐧',
            name: '電脳システム参謀・チルペンギンタイプ',
            desc: 'ネットワーク・DB・暗号・法規・モデル化など前半の知識＆仕組み理解が強い戦略家タイプ。安定して平均超えを狙える！',
            tip: '後半の第3問DNCLと第4問データ読解に時間を厚めに配分すれば、一気に上位10%へジャンプアップ！'
        },
        'L-GAMBLE': {
            code: 'L-GAMBLE',
            icon: '🍌',
            name: '豪運直感フィーバー・ボクバナナタイプ',
            desc: 'ピンときた閃きでサクサク突破する直感ファイター！決断力が速く時間切れになりにくいのが隠れた才能。',
            tip: '「🎲 勘」で当たったまぐれ正解を今すぐ再特訓で「◎ 確信」に変えれば、本番のブレが消えて安定高得点に！'
        },
        'T-DEEP': {
            code: 'T-DEEP',
            icon: '🐙',
            name: 'じっくり熟考・こだわりたこ焼きタイプ',
            desc: '1問1問と真剣に向き合い、根拠を確かめてからマークする誠実な熟考型。理解が深く伸び始めると一気に跳ねる！',
            tip: '迷った問題に30秒以上かけず「🚩見直し＋△」を付けて次へ進むルールを導入すると、全体スコアが+15点跳ね上がる！'
        },
        'G-RISER': {
            code: 'G-RISER',
            icon: '🍙',
            name: '伸びしろ無限大・覚醒前夜おにぎりタイプ',
            desc: 'まだ情報Ⅰの典型パターンを回収している最中の成長株！弱点がハッキリ見えた今が一番点数が伸びるゴールデンタイム。',
            tip: 'まずは下の「やらかし病名」と「3分3問ガチャ」で頻出パターンの型を掴めば、次の模試で+20点以上ジャンプできる！'
        }
    };

    // ===== 🐣 初心者並走ガイド：単元別・基礎ゼロ向け解き方ステップ辞書（24ジャンル） =====
    const GUIDE_UNIT_HINTS = [
        { keys: ['著作権', 'CC', 'クリエイティブ', '引用'], text: '著作権は「作品を作った瞬間」に自動で発生！引用は主従関係・出典明記・カギ括弧など明確区分が必須。CCは BY(表示)・NC(非営利)・ND(改変禁止)・SA(継承) の意味を照合しよう！' },
        { keys: ['産業財産', '特許', '意匠', '商標', '実用新案'], text: '産業財産権は「特許庁へ出願して登録」が必要！特許＝高度な発明(20年)、意匠＝デザイン(25年)、商標＝ロゴやブランド名(10年・更新可)で区別しよう！' },
        { keys: ['個人情報', '要配慮', '匿名加工', 'プライバシー'], text: '病歴や信条などの「要配慮個人情報」は取得前に原則本人の同意が必要＆オプトアウト不可！誰か特定も復元もできない加工データは「匿名加工情報」だよ。' },
        { keys: ['マルウェア', 'ソーシャル', 'フィッシング', '攻撃', 'SQLインジェクション', 'XSS'], text: 'ウイルス感染を疑ったら最優先の初動は「即ネットワーク遮断（LAN抜き・Wi-Fiオフ）」！人の油断や電話でパスワードを聞き出す手口はソーシャルエンジニアリングだよ。' },
        { keys: ['二要素', '生体認証', 'FRR', 'FAR', '認証'], text: '二要素認証は「知識(パス)・所持(スマホ)・生体(指紋)」から異なる2種類を組み合わせること！本人拒否率(FRR)と他人受入率(FAR)はシーソー（トレードオフ）の関係だよ。' },
        { keys: ['デザイン', 'ユニバーサル', 'UD', 'アクセシビリティ', '色彩', 'RGB', 'CMY'], text: 'デザイン4原則は「近接・整列・反復・対比」。色覚多様性への配慮は「色だけに頼らず形・文字・模様も併用」が鉄則！光(RGB)は混ぜると白、色料(CMY)は混ぜると黒になるよ。' },
        { keys: ['ブレスト', 'KJ', '問題解決', 'PPDAC', 'オープンデータ'], text: 'ブレスト4原則は「批判厳禁・自由奔放・質より量・結合改善」。KJ法は付箋をグループ化して構造を整理するよ！PPDACは Problem→Plan→Data→Analysis→Conclusion の順！' },
        { keys: ['ハフマン', '連長', 'ランレングス', '圧縮'], text: 'よく出る文字ほど短いビットを割り当てるのがハフマン符号（木を左=0、右=1でたどる）！同じ文字の連続を「文字＋回数」にするのがランレングス（連長）圧縮。圧縮率＝圧縮後÷圧縮前だよ。' },
        { keys: ['音声', 'PCM', '標本化', '量子化', '動画', '画像', 'ラスタ', 'ベクタ'], text: 'データ量の黄金公式：音＝Hz×bit×ch×秒÷8(Byte)、画像＝横画素×縦画素×bit÷8(Byte)、動画＝1枚分×fps×秒！最後に「ビットかバイトか（÷8したか）」を必ず指差し確認！' },
        { keys: ['UTF-8', 'ASCII', '文字コード', '文字化け'], text: 'ASCIIは7bit(128種)。文字化けは保存時と開く時の文字コード不一致が原因！UTF-8の3バイト文字は先頭パターンの固定ビットを除いた「x」の部分だけを並べて16進数に戻そう！' },
        { keys: ['補数', '誤差', '丸め', '桁落ち', '情報落ち', '2進', '16進'], text: '2の補数は「全ビット反転して＋1」（最上位1なら負の数）！2進4桁＝16進1桁。近い数の引き算＝桁落ち、大きい数＋極小の数＝情報落ち、0.1の2進無限小数切り捨て＝丸め誤差だよ。' },
        { keys: ['論理', '回路', 'ド・モルガン', 'AND', 'OR', 'NOT', 'CPU', 'クロック'], text: '論理回路は入力 (0,0)(0,1)(1,0)(1,1) を左から順にゲートへ通せば100%解ける！AND＝両方1だけ1、OR＝どっちか1なら1、NOT＝反転。ド・モルガンはバーを切るとANDとORが逆転！' },
        { keys: ['サブネット', 'IPv4', 'IPv6', 'NAT', 'ルータ', 'ルーティング', 'DNS', 'HTTP', 'アクセスログ'], text: 'DNSはドメイン名⇔IP変換の電話帳！サブネットはIPとマスクを2進数でAND演算した部分が同じなら同一ネットワーク。NATはプライベートIPとグローバルIPの変換だよ。' },
        { keys: ['パリティ', '誤り検出', '誤り訂正'], text: '偶数パリティは「1の個数が偶数になるように0か1を足す」ルール！水平垂直パリティでは「1の数が奇数になってしまった行」と「列」の交点1ビットが反転ミス箇所だよ！' },
        { keys: ['公開鍵', '秘密鍵', '署名', 'ハイブリッド', '暗号', 'TLS', 'HTTPS', 'CA', 'ハッシュ'], text: '呪文で覚えよう：「暗号化＝受信者の公開鍵（復号は受信者の秘密鍵）」「デジタル署名＝送信者の秘密鍵で作成（検証は送信者の公開鍵）」！ハイブリッド暗号は鍵交換だけ公開鍵・本体は高速な共通鍵だよ。' },
        { keys: ['正規化', '主キー', '外部キー', 'SQL', 'JOIN', 'GROUP BY', 'WHERE', '関係演算', '排他制御', 'トランザクション'], text: '主キーは重複・空欄NGのID、外部キーは別の表とつなぐ橋！SQLは FROM(表) → WHERE(行を絞る) → GROUP BY(グループ集計) → ORDER BY(並び替え) の順で読もう。同時更新の衝突防止が排他制御！' },
        { keys: ['待ち行列', '窓口', 'シミュレーション', 'モデル', '補充', '稼働率'], text: '待ち行列は表を1行ずつ手で埋めよう！客の「処理開始時刻」は『到着時刻』と『前の客の終了時刻』の大きい方（すでに空いていれば即開始）。待ち時間＝開始時刻 − 到着時刻だよ！' },
        { keys: ['リボ', '絶対参照', '表計算', 'オートフィル', '数式モデル'], text: '表計算でオートフィルしても動かしたくない行や列には絶対参照（＄マーク）を付けるよ！1ヶ月目・2ヶ月目は「残高×利率→利息→返済額→新残高」を1行ずつ電卓感覚で追えばOK！' },
        { keys: ['モンテカルロ', '大数の法則', '確率的', '期待値'], text: 'モンテカルロ法は正方形にランダム点を打ち、四分円(x²+y²<=1)に入った割合×4で円周率πを近似！試行回数を増やすほど理論確率に近づくのが「大数の法則」だよ。' },
        { keys: ['二分探索', '線形探索', '探索'], text: '二分探索は「昇順などに整列済み」が絶対条件！中央 mid = (left + right) ÷ 2 の商を調べ、探す値が大きければ left = mid + 1、小さければ right = mid - 1 で半分ずつ削るよ。' },
        { keys: ['バブル', '選択', '挿入', 'ソート', '整列'], text: 'ソートは小さな配列（3〜5個）で実際に動かして確認！バブル＝隣同士を比べて交換、選択＝残り最小を探して先頭と交換、挿入＝整列済みの正しい位置に差し込むよ。' },
        { keys: ['2次元配列', '配列', '関数', 'スコープ', 'break', 'DNCL', 'ループ', '繰返し', 'プログラム'], text: 'DNCLは「添字が0始まりか」「ループの最後が 要素数-1 か」「変数がどのタイミングで書き換わるか」を指差し確認！迷ったら右の「🔎 トレース表を開く」で変数の動きを1歩ずつ見てみよう！' },
        { keys: ['移動平均', '残差', '外れ値', '相関', '因果', 'シンプソン', '交絡', '回帰', '決定係数', '散布図', '非線形'], text: '相関係数 r だけで因果関係を決めつけちゃダメ！散布図を見て「外れ値1点に引っ張られていないか」「U字型(非線形)じゃないか」「第3の要因(交絡因子)がないか」をチェックしよう！' },
        { keys: ['仮説検定', '帰無仮説', 'p値', '有意水準', '第1種', '標準化', '偏差値', '箱ひげ', 'ヒストグラム', '二峰性', '帯グラフ', 'クロス集計', 'クレンジング', '尺度'], text: '箱ひげ図からは「平均値・度数・山の数(二峰性)」は読み取れない！帯グラフは「割合(%)」と「実数(母数×割合)」を混同しないこと！仮説検定は p値 < 有意水準 で帰無仮説を棄却だよ。' }
    ];

    // ===== 内部状態 =====
    let cfg = null;
    const boostState = {
        eliminated: {},       // qId -> Set<choiceIdx>
        confidences: {},      // qId -> 'sure' | 'maybe' | 'guess'
        lapSec: {},           // secId -> seconds
        hlMode: false,
        hlMap: {},            // secId -> Set<number>
        cheerShown: {},       // milestone key -> boolean
        cheerTimer: null,
        returnBtnTimer: null,
        lastJumpedQId: null,
        drillKind: null,      // null | 'gacha' | 'revenge' | 'lucky_wrong'
        lastDiag: null,
        // 🐣 初心者並走ガイド状態
        guideMode: false,
        guideUsed: false,
        guideSinglePref: false,
        guideHintLevel: {},   // qId -> 0 | 1 | 2
        guide5050Used: {},    // qId -> boolean
        guide5050Reasons: {}, // qId -> Array<{ idx, mark, shortOpt, reason }>
        guideHintClicks: 0,
        guide5050Clicks: 0,
        // 🔍 理解しながら解ける 6大アップグレード状態
        focusMode: false,
        focusIdxBySec: {},    // secId -> number
        dnclRubyOn: false,
        glossaryOn: false,
        formulaOpen: {},      // qId -> boolean
        moyaSessionOk: {},    // qId -> boolean
        // 🎬 第2弾「さらに深く理解できる」6大アップグレード (v3.0) 状態
        abJudge: {},          // qId -> { a: '正'|'誤'|null, b: '正'|'誤'|null }
        inlineTraceState: {}, // secId -> { scIdx: 0, step: 0, open: true }
        inlineTraceTimer: null,
        // 🗺️ 第3弾「家庭教師レベル」4大アップグレード (v4.0) 状態
        secMapOpen: {},       // secId -> boolean
        diffHighlightOn: {},  // qId -> boolean
        recipeOpen: {},       // qId -> boolean
        recipeChecked: {},    // qId -> Set<number>
        // 🎛️ 第4弾「理解の最終進化」5大アップグレード (v5.0) 状態
        coursePreset: 'normal', // 'deep' | 'normal' | 'gachi'
        gachiMode: false,
        trapMarkOn: false,
        labOpen: {},          // qId -> boolean
        // 🕸️ 第5弾「究極のわかりやすさ」5大アップグレード (v6.0) 状態
        compactPassageOn: false,
        dirPillTimer: null
    };

    // ===== ユーティリティ =====
    const $ = (id) => document.getElementById(id);

    function escapeHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/\u0022/g, '&quot;');
    }

    function todayStr() {
        const d = new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    }

    function yesterdayStr() {
        const d = new Date(Date.now() - 86400000);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    }

    function formatMMSS(sec) {
        const s = Math.max(0, Math.floor(sec || 0));
        const mm = String(Math.floor(s / 60)).padStart(2, '0');
        const ss = String(s % 60).padStart(2, '0');
        return `${mm}:${ss}`;
    }

    function formatElapsedAgo(ts) {
        if (!ts) return '前回の記録';
        const diffMin = Math.max(1, Math.floor((Date.now() - ts) / 60000));
        if (diffMin < 60) return `${diffMin}分前`;
        const diffHr = Math.floor(diffMin / 60);
        if (diffHr < 24) return `${diffHr}時間前`;
        const diffDay = Math.floor(diffHr / 24);
        return `${diffDay}日前`;
    }

    // ===== 共通 localStorage 操作（個人情報ゼロ・同一オリジン連携） =====
    function defaultStore() {
        return {
            version: 1,
            favChar: 'penguin',
            cheerEnabled: true,
            streak: { count: 0, lastDate: '', best: 0 },
            bestByVol: {},
            history: [],
            wrongBank: {},
            moyaBank: {},
            missTags: {},
            chapterStats: {},
            tourDone: false,
            infMastery: {}
        };
    }

    function loadStore() {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) return defaultStore();
            const parsed = JSON.parse(raw);
            return Object.assign(defaultStore(), parsed, {
                streak: Object.assign({ count: 0, lastDate: '', best: 0 }, parsed.streak || {}),
                bestByVol: parsed.bestByVol || {},
                history: Array.isArray(parsed.history) ? parsed.history : [],
                wrongBank: parsed.wrongBank || {},
                moyaBank: parsed.moyaBank || {},
                missTags: parsed.missTags || {},
                chapterStats: parsed.chapterStats || {},
                tourDone: Boolean(parsed.tourDone),
                infMastery: parsed.infMastery || {}
            });
        } catch (_) {
            return defaultStore();
        }
    }

    function saveStore(store) {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
        } catch (_) {
            // プライベートブラウズ等で保存不可でもクラッシュさせない
        }
    }

    function updateStreak(store) {
        const today = todayStr();
        const yest = yesterdayStr();
        if (store.streak.lastDate === today) {
            if (store.streak.count < 1) store.streak.count = 1;
        } else if (store.streak.lastDate === yest) {
            store.streak.count = (store.streak.count || 0) + 1;
            store.streak.lastDate = today;
        } else {
            store.streak.count = 1;
            store.streak.lastDate = today;
        }
        store.streak.best = Math.max(store.streak.best || 0, store.streak.count);
    }

    // ===== 統計計算（正規分布CDF・偏差値・上位%・次目標） =====
    function erfApprox(x) {
        const sign = x < 0 ? -1 : 1;
        const ax = Math.abs(x);
        const t = 1 / (1 + 0.3275911 * ax);
        const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
        return sign * y;
    }

    function normalCdf(z) {
        return 0.5 * (1 + erfApprox(z / Math.SQRT2));
    }

    function calcBellStats(rateScore) {
        const x = Math.max(0, Math.min(100, Number(rateScore) || 0));
        const m26 = 56.59, s26 = 17.5;
        const m25 = 69.26, s25 = 18.0;

        const z26 = (x - m26) / s26;
        const z25 = (x - m25) / s25;
        const top26 = Math.max(0.5, Math.min(99.5, (1 - normalCdf(z26)) * 100));
        const top25 = Math.max(0.5, Math.min(99.5, (1 - normalCdf(z25)) * 100));
        const dev26 = Math.max(25, Math.min(82, 50 + 10 * z26));
        const dev25 = Math.max(25, Math.min(82, 50 + 10 * z25));

        // 次の目標上位%ライン（2026年基準）
        const targets = [
            { pct: 50, z: 0.0 },
            { pct: 30, z: 0.5244 },
            { pct: 20, z: 0.8416 },
            { pct: 15, z: 1.0364 },
            { pct: 10, z: 1.2816 },
            { pct: 5, z: 1.6449 },
            { pct: 2, z: 2.0537 }
        ];
        let nextGoal = null;
        for (const tg of targets) {
            const reqScore = Math.min(99, Math.ceil(m26 + tg.z * s26));
            if (x < reqScore) {
                nextGoal = {
                    pct: tg.pct,
                    reqScore,
                    needPts: Math.max(1, reqScore - Math.round(x)),
                    needQs: Math.max(1, Math.ceil((reqScore - x) / 2.5))
                };
                break;
            }
        }
        return { x, m26, s26, m25, s25, top26, top25, dev26, dev25, nextGoal };
    }

    function buildBellCurveSvg(bs) {
        const W = 420, H = 162;
        const padL = 26, padR = 16, padT = 26, padB = 30;
        const plotW = W - padL - padR;
        const plotH = H - padT - padB;
        const xToPx = (val) => padL + (val / 100) * plotW;
        const pdf = (val, mean, sd) => {
            const z = (val - mean) / sd;
            return Math.exp(-0.5 * z * z);
        };

        const pts26 = [];
        const fillPts = [`${xToPx(0).toFixed(1)},${(padT + plotH).toFixed(1)}`];
        for (let v = 0; v <= 100; v += 2) {
            const px = xToPx(v);
            const py = padT + plotH - pdf(v, bs.m26, bs.s26) * (plotH - 6);
            pts26.push(`${px.toFixed(1)},${py.toFixed(1)}`);
            if (v <= bs.x) {
                fillPts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
            }
        }
        const curPx = xToPx(bs.x);
        const curPy = padT + plotH - pdf(bs.x, bs.m26, bs.s26) * (plotH - 6);
        fillPts.push(`${curPx.toFixed(1)},${curPy.toFixed(1)}`);
        fillPts.push(`${curPx.toFixed(1)},${(padT + plotH).toFixed(1)}`);

        const avg26Px = xToPx(bs.m26);
        const avg25Px = xToPx(bs.m25);
        const tagX = Math.max(padL + 44, Math.min(W - padR - 44, curPx));

        return `
            <svg class="bell-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="全国得点分布ベルカーブと現在地">
                <defs>
                    <linearGradient id="bellGradFill" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.18"/>
                        <stop offset="100%" stop-color="#FACC15" stop-opacity="0.46"/>
                    </linearGradient>
                </defs>
                <!-- 横軸 -->
                <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="rgba(148,163,184,0.45)" stroke-width="1.2"/>
                ${[0, 20, 40, 60, 80, 100].map((v) => `
                    <text x="${xToPx(v).toFixed(1)}" y="${H - 11}" fill="#94A3B8" font-size="10" text-anchor="middle" font-family="JetBrains Mono, monospace">${v}</text>
                `).join('')}
                <!-- 2026平均線 -->
                <line x1="${avg26Px.toFixed(1)}" y1="${padT}" x2="${avg26Px.toFixed(1)}" y2="${padT + plotH}" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="3,3"/>
                <text x="${avg26Px.toFixed(1)}" y="${padT - 5}" fill="#7DD3FC" font-size="9.5" text-anchor="middle" font-weight="700">26平均 56.6</text>
                <!-- 2025平均線 -->
                <line x1="${avg25Px.toFixed(1)}" y1="${padT + 10}" x2="${avg25Px.toFixed(1)}" y2="${padT + plotH}" stroke="#A78BFA" stroke-width="1.1" stroke-dasharray="3,3"/>
                <text x="${(avg25Px + 4).toFixed(1)}" y="${padT + 19}" fill="#C4B5FD" font-size="9" text-anchor="start" font-weight="700">25平均 69.3</text>
                <!-- 現在地までの塗りつぶし -->
                <polygon points="${fillPts.join(' ')}" fill="url(#bellGradFill)"/>
                <!-- 2026ベルカーブ曲線 -->
                <polyline points="${pts26.join(' ')}" fill="none" stroke="#38BDF8" stroke-width="2.4"/>
                <!-- 現在地ピン -->
                <line x1="${curPx.toFixed(1)}" y1="${curPy.toFixed(1)}" x2="${curPx.toFixed(1)}" y2="${padT + plotH}" stroke="#FACC15" stroke-width="2.4"/>
                <circle cx="${curPx.toFixed(1)}" cy="${curPy.toFixed(1)}" r="5.5" fill="#FACC15" stroke="#070C1D" stroke-width="2"/>
                <rect x="${(tagX - 42).toFixed(1)}" y="3" width="84" height="17" rx="8" fill="#FACC15"/>
                <text x="${tagX.toFixed(1)}" y="14.5" fill="#070C1D" font-size="10" font-weight="900" text-anchor="middle">あなた ${Math.round(bs.x)}点</text>
            </svg>
        `;
    }

    // ===== 機能5：やらかし病名診断 =====
    function diagnoseDiseases(wrongQs) {
        if (!wrongQs || wrongQs.length === 0) return [];
        const counts = new Map();
        wrongQs.forEach(({ q }) => {
            const hay = `${q.unit || ''} ${q.explain || ''} ${q.prompt || ''}`;
            let matched = null;
            for (const rule of DISEASE_RULES) {
                if (rule.keys.some((k) => hay.includes(k))) {
                    matched = rule;
                    break;
                }
            }
            if (!matched) {
                matched = {
                    id: 'careless',
                    name: '問題文読み飛ばし・うっかり迷子病',
                    rx: '処方箋：「正しいもの／誤っているもの」「単位」「条件の但し書き」に蛍光ペン🟡を引くだけで即治癒！'
                };
            }
            if (!counts.has(matched.id)) {
                counts.set(matched.id, { rule: matched, count: 0, labels: [] });
            }
            const entry = counts.get(matched.id);
            entry.count += 1;
            entry.labels.push(`【${q.label}】`);
        });
        return Array.from(counts.values())
            .sort((a, b) => b.count - a.count)
            .slice(0, 3);
    }

    // ===== 機能6：MBTI風 受験スタイル診断（8タイプ） =====
    function diagnoseMbti(res) {
        const sRates = {};
        Object.values(res.sectionStats || {}).forEach((st) => {
            const id = st.sec.id;
            const key = id.startsWith('sec3') ? 'sec3' : id;
            sRates[key] = st.max > 0 ? (st.score / st.max) * 100 : 0;
        });
        const r1 = sRates.sec1 != null ? sRates.sec1 : res.rate;
        const r2 = sRates.sec2 != null ? sRates.sec2 : res.rate;
        const r3 = sRates.sec3 != null ? sRates.sec3 : res.rate;
        const r4 = sRates.sec4 != null ? sRates.sec4 : res.rate;

        const totalQ = (res.details || []).length || 1;
        let guessCnt = 0;
        (res.details || []).forEach((d) => {
            if (boostState.confidences[d.q.id] === 'guess') guessCnt++;
        });
        const guessRatio = guessCnt / totalQ;
        const speedRatio = cfg && cfg.state.timeLimitSec > 0 ? (res.usedSec / cfg.state.timeLimitSec) : 0.7;

        if (res.rate >= 85) return MBTI_TYPES['A-KING'];
        if (guessRatio >= 0.25) return MBTI_TYPES['L-GAMBLE'];
        if (r3 >= 70 && r3 >= r4 && r3 >= (r1 + r2) / 2 - 5) {
            return speedRatio <= 0.75 ? MBTI_TYPES['P-TURBO'] : MBTI_TYPES['P-ARCH'];
        }
        if (r4 >= 70 && r4 >= r3) return MBTI_TYPES['D-GURU'];
        if ((r1 + r2) / 2 >= 68 && (r1 + r2) / 2 >= r3) return MBTI_TYPES['S-MASTER'];
        if (speedRatio >= 0.88 && res.rate >= 50) return MBTI_TYPES['T-DEEP'];
        if (res.rate >= 62 && speedRatio <= 0.55) return MBTI_TYPES['L-GAMBLE'];
        return MBTI_TYPES['G-RISER'];
    }

    // ===== 機能9：推しキャラ見守り携帯液晶ギア（試験中）＆ 応援トースト =====
    let examGearTick = 0;
    let examGearTimer = null;
    let titleLcdTimer = null;

    function getExamDoneCounts() {
        if (!cfg || !cfg.getAllActiveQuestions || !cfg.isQuestionAnswered) return { done: 0, total: 46 };
        const activeList = cfg.getAllActiveQuestions();
        let done = 0;
        activeList.forEach(({ q }) => {
            if (cfg.isQuestionAnswered(q)) done++;
        });
        return { done, total: activeList.length || 46 };
    }

    function getGearStage(done) {
        if (done >= 40) return { lv: 5, cls: 'lv5', label: 'MAX 虚無神', aura: 'rgba(250, 204, 21, 0.34)', god: true };
        if (done >= 30) return { lv: 4, cls: 'lv4', label: 'Lv.4 王冠', aura: 'rgba(250, 204, 21, 0.28)', ult: true };
        if (done >= 20) return { lv: 3, cls: 'lv3', label: 'Lv.3 覚醒', aura: 'rgba(16, 185, 129, 0.28)' };
        if (done >= 10) return { lv: 2, cls: 'lv2', label: 'Lv.2 集中', aura: 'rgba(56, 189, 248, 0.26)' };
        return { lv: 1, cls: '', label: 'Lv.1 見守り', aura: null };
    }

    function resolveExamSpriteKey(favChar, stage) {
        if (stage.god) return 'god';
        if (stage.ult && favChar === 'penguin') return 'ult_penguin';
        return favChar || 'penguin';
    }

    function renderExamTsumiGear(customMsg = null, jumpPx = 0) {
        const gear = $('boost-tsumi-gear');
        if (!gear) return;
        const store = loadStore();
        const visible = Boolean(boostState.inExam && store.cheerEnabled);
        gear.classList.toggle('active', visible);
        if (!visible) return;

        const ch = CHARS[store.favChar] || CHARS.penguin;
        const { done, total } = getExamDoneCounts();
        const st = getGearStage(done);
        gear.classList.remove('lv2', 'lv3', 'lv4', 'lv5');
        if (st.cls) gear.classList.add(st.cls);
        gear.classList.toggle('is-folded', Boolean(boostState.gearFolded));

        const titleEl = $('boost-tg-title');
        const lvEl = $('boost-tg-lv');
        const pillEl = $('boost-tg-pill');
        const msgEl = $('boost-tg-bubble');
        if (titleEl) titleEl.textContent = `${ch.name} LCD`;
        if (lvEl) lvEl.textContent = `${st.label} [${done}/${total}]`;
        if (pillEl) pillEl.textContent = `Lv.${st.lv} ${done}/${total}`;
        if (msgEl && customMsg) {
            msgEl.textContent = customMsg;
        } else if (msgEl && !boostState.gearMsgSet) {
            boostState.gearMsgSet = true;
            msgEl.textContent = `${ch.name}が左下で待機中！気分転換は「♥ なでる」へ`;
        }

        const cv = $('boost-tg-cv');
        if (cv) {
            const size = boostState.gearFolded ? 24 : 42;
            if (cv.width !== size) { cv.width = size; cv.height = size; }
            const sk = resolveExamSpriteKey(ch.id, st);
            drawMockPixelSprite(cv, sk, examGearTick, st.aura, jumpPx);
        }
    }

    function ensureExamTsumiGear() {
        let gear = $('boost-tsumi-gear');
        if (!gear) {
            gear = document.createElement('aside');
            gear.id = 'boost-tsumi-gear';
            gear.className = 'boost-tsumi-gear';
            gear.setAttribute('aria-label', '見守り携帯液晶ミニギア');
            gear.innerHTML = `
                <div class="boost-tg-head">
                    <span class="boost-tg-title" id="boost-tg-title">チルペンギン LCD</span>
                    <button type="button" class="boost-tg-fold-btn" id="boost-tg-fold" title="折りたたみ / 展開">－</button>
                </div>
                <div class="boost-tg-body">
                    <div class="boost-tg-lcd" id="boost-tg-lcd" title="クリックでなでる / 展開">
                        <canvas class="boost-lcd-cv" id="boost-tg-cv" width="42" height="42"></canvas>
                    </div>
                    <span class="boost-tg-pill" id="boost-tg-pill">Lv.1 0/46</span>
                    <div class="boost-tg-right">
                        <div class="boost-tg-bubble" id="boost-tg-bubble">今日も冷静に見守るペン…</div>
                        <div class="boost-tg-foot">
                            <span class="boost-tg-lv" id="boost-tg-lv">Lv.1 [0/46]</span>
                            <button type="button" class="boost-pet-mini-btn" id="boost-tg-pet">♥ なでる</button>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(gear);

            const petAction = () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                const st = loadStore();
                const ch = CHARS[st.favChar] || CHARS.penguin;
                const lcd = $('boost-tg-lcd');
                if (lcd) {
                    const h = document.createElement('span');
                    h.className = 'boost-tg-heart';
                    h.textContent = '♥';
                    lcd.appendChild(h);
                    setTimeout(() => h.remove(), 860);
                }
                renderExamTsumiGear(PET_QUOTES[ch.id] || PET_QUOTES.penguin, 3);
            };

            const foldBtn = $('boost-tg-fold');
            if (foldBtn) {
                foldBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (cfg && cfg.sound) cfg.sound.playClick();
                    boostState.gearFolded = true;
                    renderExamTsumiGear();
                });
            }
            const petBtn = $('boost-tg-pet');
            if (petBtn) {
                petBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    petAction();
                });
            }
            const lcdBox = $('boost-tg-lcd');
            if (lcdBox) {
                lcdBox.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (boostState.gearFolded) {
                        boostState.gearFolded = false;
                        renderExamTsumiGear();
                    } else {
                        petAction();
                    }
                });
            }
            gear.addEventListener('click', () => {
                if (boostState.gearFolded) {
                    boostState.gearFolded = false;
                    renderExamTsumiGear();
                }
            });
        }
        if (!examGearTimer) {
            examGearTimer = setInterval(() => {
                if (!boostState.inExam) return;
                examGearTick = (examGearTick + 1) % 2;
                renderExamTsumiGear();
            }, 550);
        }
        return gear;
    }

    function ensureCheerToast() {
        let el = $('boost-cheer-toast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'boost-cheer-toast';
            el.className = 'boost-cheer-toast';
            el.setAttribute('aria-live', 'polite');
            el.title = 'クリックで閉じる';
            el.addEventListener('click', hideCheer);
            document.body.appendChild(el);
        }
        return el;
    }

    function hideCheer() {
        const el = $('boost-cheer-toast');
        if (el) el.classList.remove('show');
        if (boostState.cheerTimer) {
            clearTimeout(boostState.cheerTimer);
            boostState.cheerTimer = null;
        }
    }

    function showCheer(milestoneKey, customMsg = null) {
        const store = loadStore();
        if (!store.cheerEnabled) return;
        const ch = CHARS[store.favChar] || CHARS.penguin;
        const msg = customMsg || (ch.cheers && ch.cheers[milestoneKey]);
        if (!msg) return;
        const el = ensureCheerToast();
        el.innerHTML = `
            <div class="boost-cheer-ico"><canvas id="boost-cheer-cv" width="34" height="34"></canvas></div>
            <div class="boost-cheer-body">
                <div class="boost-cheer-name">${escapeHtml(ch.name)}の試験見守り応援</div>
                <div class="boost-cheer-msg">「${escapeHtml(msg)}」</div>
            </div>
        `;
        const ccv = $('boost-cheer-cv');
        if (ccv) {
            const { done } = getExamDoneCounts();
            const st = getGearStage(done);
            drawMockPixelSprite(ccv, resolveExamSpriteKey(ch.id, st), 0, st.aura);
        }
        renderExamTsumiGear(msg, 2);
        el.classList.add('show');
        if (boostState.cheerTimer) clearTimeout(boostState.cheerTimer);
        boostState.cheerTimer = setTimeout(() => {
            el.classList.remove('show');
        }, 3600);
    }

    function syncCheerExamBtn() {
        const btn = $('btn-cheer-toggle-exam');
        if (btn) {
            const store = loadStore();
            const ch = CHARS[store.favChar] || CHARS.penguin;
            btn.classList.toggle('off', !store.cheerEnabled);
            btn.textContent = store.cheerEnabled ? `${ch.icon} 応援ON` : '🤫 集中OFF';
        }
        renderExamTsumiGear();
        syncGuideExamBtn();
    }

    function syncGuideExamBtn() {
        const gBtn = $('btn-guide-toggle-exam');
        if (gBtn) {
            gBtn.classList.toggle('on', boostState.guideMode);
            gBtn.textContent = boostState.guideMode ? '🐣 ガイドON' : '🐣 ガイドOFF';
        }
        const timerVal = $('timer-display');
        if (timerVal && boostState.guideMode) {
            timerVal.textContent = '∞ ガイド';
        }
    }

    function applyGuideModeState(enabled, rerender = true) {
        boostState.guideMode = Boolean(enabled);
        if (boostState.guideMode) {
            boostState.guideUsed = true;
            boostState.glossaryOn = true;
            boostState.dnclRubyOn = true;
            if (cfg && cfg.state) {
                cfg.state.timerPaused = true;
            }
        } else {
            boostState.glossaryOn = false;
            boostState.dnclRubyOn = false;
            if (cfg && cfg.state && cfg.state.mode !== 'drill') {
                cfg.state.timerPaused = false;
            }
        }
        if (cfg && cfg.updateTimerUI) cfg.updateTimerUI();
        syncGuideExamBtn();
        if (cfg && cfg.state && cfg.state.currentSecId) {
            applyDnclRuby(cfg.state.currentSecId);
            applyGlossaryMarkup(cfg.state.currentSecId);
            syncStudyToolbarUI(cfg.state.currentSecId);
            mountSectionOverviewMap(cfg.state.currentSecId);
        }
        if (rerender && cfg && cfg.rerenderQuestions) {
            cfg.rerenderQuestions();
        }
    }

    function startGuideFullExam() {
        if (!cfg || !cfg.data || !cfg.startExam) return;
        const secIds = cfg.volId === 'vol1'
            ? ['sec1', 'sec2', (cfg.state && cfg.state.selectedSec3Id) || 'sec3', 'sec4']
            : ['sec1', 'sec2', 'sec3', 'sec4'];
        boostState.guideMode = true;
        boostState.guideUsed = true;
        cfg.startExam('full', secIds, cfg.data.meta.timeLimitSec);
        applyGuideModeState(true, true);
        applyCoursePreset('deep', true);
        const badge = $('exam-mode-badge');
        if (badge) badge.textContent = '🐣 初心者並走ガイドモード（時間無制限・1問ずつ伴走）';
        showCheer('custom', '初心者ガイドモード起動！焦らなくて大丈夫。①見る場所 → ②ヒント → ③50:50 の順に一緒に解こう！');
    }

    function mountExamCheerToggle() {
        const rightBar = document.querySelector('#screen-exam .exam-top-right');
        if (!rightBar) return;
        if (!$('btn-guide-toggle-exam')) {
            const gBtn = document.createElement('button');
            gBtn.type = 'button';
            gBtn.id = 'btn-guide-toggle-exam';
            gBtn.className = 'boost-guide-toggle';
            gBtn.title = '初心者並走ガイド（ヒント＆50:50＆即時解説）のON/OFF切替';
            gBtn.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                applyGuideModeState(!boostState.guideMode, true);
                if (boostState.guideMode) {
                    showCheer('custom', '初心者ガイドをONにしたよ！各問の①見る場所・②ヒント・③50:50を使って一緒に進めよう！');
                }
            });
            rightBar.insertBefore(gBtn, rightBar.firstChild);
        }
        if (!$('btn-cheer-toggle-exam')) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.id = 'btn-cheer-toggle-exam';
            btn.className = 'boost-cheer-toggle';
            btn.title = '推しキャラ応援トーストのON/OFF切替';
            btn.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                const store = loadStore();
                store.cheerEnabled = !store.cheerEnabled;
                saveStore(store);
                syncCheerExamBtn();
                renderTitleHub();
            });
            rightBar.insertBefore(btn, rightBar.firstChild);
        }
        syncCheerExamBtn();
    }

    // ===== 機能8：3分・今日の3問ガチャ起動 =====
    function startDailyGacha() {
        if (!cfg || !cfg.data || !cfg.startExam) return;
        let poolSecs = cfg.data.sections;
        if (cfg.volId === 'vol1' && cfg.state && cfg.state.selectedSec3Id) {
            const skipSec3 = cfg.state.selectedSec3Id === 'sec3b' ? 'sec3' : 'sec3b';
            poolSecs = poolSecs.filter((s) => s.id !== skipSec3);
        }
        // 大問をシャッフルして異なる大問から優先的に計3問ピックアップ
        const shuffledSecs = [...poolSecs].sort(() => Math.random() - 0.5);
        const picked = [];
        const pickedIds = new Set();
        shuffledSecs.forEach((sec) => {
            if (picked.length >= 3 || !sec.questions || !sec.questions.length) return;
            const q = sec.questions[Math.floor(Math.random() * sec.questions.length)];
            if (q && !pickedIds.has(q.id)) {
                picked.push({ secId: sec.id, qId: q.id });
                pickedIds.add(q.id);
            }
        });
        if (picked.length === 0) return;
        const secIds = Array.from(new Set(picked.map((p) => p.secId)));
        const qIds = picked.map((p) => p.qId);
        boostState.drillKind = 'gacha';
        cfg.startExam('drill', secIds, 180, qIds);
        const badge = $('exam-mode-badge');
        if (badge) badge.textContent = `🎰 今日の3問ガチャ（目安3分・即時解説）`;
        showCheer('gacha');
    }

    // ===== 機能5：忘却曲線リベンジ起動 =====
    function startRevengeDrill() {
        if (!cfg || !cfg.data || !cfg.startExam) return;
        const store = loadStore();
        const bank = (store.wrongBank && store.wrongBank[cfg.volId]) || {};
        const validQIds = [];
        const secSet = new Set();
        cfg.data.sections.forEach((sec) => {
            sec.questions.forEach((q) => {
                if (bank[q.id]) {
                    validQIds.push(q.id);
                    secSet.add(sec.id);
                }
            });
        });
        if (validQIds.length === 0) return;
        boostState.drillKind = 'revenge';
        cfg.startExam('drill', Array.from(secSet), Math.max(240, validQIds.length * 90), validQIds);
        const badge = $('exam-mode-badge');
        if (badge) badge.textContent = `🩺 忘却曲線リベンジ特訓（${validQIds.length}問・即時解説）`;
        showCheer('revenge');
    }

    // ===== タイトル画面：ブーストハブ描画（機能5・8・9・10） =====
    function renderTitleHub() {
        if (!cfg) return;
        const heroCard = document.querySelector('#screen-title .hero-card');
        if (!heroCard) return;
        let hub = $('boost-title-hub');
        if (!hub) {
            hub = document.createElement('div');
            hub.id = 'boost-title-hub';
            hub.className = 'boost-title-hub';
            const secHead = heroCard.querySelector('.section-mode-header');
            if (secHead) heroCard.insertBefore(hub, secHead);
            else heroCard.appendChild(hub);
        }

        const store = loadStore();
        const bank = (store.wrongBank && store.wrongBank[cfg.volId]) || {};
        const revengeEntries = Object.values(bank);
        const revengeCnt = revengeEntries.length;
        const latestWrongTs = revengeEntries.reduce((mx, it) => Math.max(mx, it.lastWrongTs || 0), 0);

        const todayDone = store.streak.lastDate === todayStr();
        const streakLabel = todayDone
            ? `🔥 連続 ${store.streak.count}日（本日クリア済✓）`
            : (store.streak.count > 0
                ? `🔥 連続 ${store.streak.count}日（今日1回で継続！）`
                : '🔥 連続 0日（今日スタート！）');

        const revengeHtml = revengeCnt > 0 ? `
            <div class="boost-revenge-banner" id="boost-revenge-banner">
                <div class="boost-revenge-info">
                    <div class="boost-revenge-title">🔥 忘却曲線リベンジ！前回の「やらかし ${revengeCnt}問」今なら倒せる？</div>
                    <div class="boost-revenge-sub">最終記録：${escapeHtml(formatElapsedAgo(latestWrongTs))} ／ 正解すれば自動でやらかし帳から撃破消去！</div>
                </div>
                <button type="button" id="btn-start-revenge" class="boost-btn-revenge">⚡ 今すぐリベンジ特訓（${revengeCnt}問）</button>
            </div>
        ` : '';

        const charBtnsHtml = Object.values(CHARS).map((ch) => `
            <button type="button" class="boost-char-btn ${store.favChar === ch.id ? 'active' : ''}" data-char="${ch.id}">
                ${ch.icon} ${ch.name}
            </button>
        `).join('');

        const moyaMap = (store.moyaBank && store.moyaBank[cfg.volId]) || {};
        const moyaCnt = Object.keys(moyaMap).length;
        const moyaHtml = moyaCnt > 0 ? `
            <div class="boost-moya-banner" id="boost-moya-banner">
                <div class="boost-moya-info">
                    <div class="boost-moya-title">🌀 モヤモヤ復習ボックスに ${moyaCnt}問 登録中！</div>
                    <div class="boost-moya-sub">「まだモヤる」に印をつけた問題だけを、ガイド＆即解説付きでまとめて撃破できます。</div>
                </div>
                <button type="button" id="btn-start-moya-drill" class="boost-btn-moya-launch">🌀 モヤモヤ撃破ドリル（${moyaCnt}問）</button>
            </div>
        ` : '';

        const infBannerHtml = buildInfTitleBannerHtml(store);
        const rxTitleHtml = buildPrescriptionCardHtml(null, 'title');

        hub.innerHTML = `
            ${revengeHtml}
            ${moyaHtml}
            ${rxTitleHtml}
            ${buildChapterRadarCardHtml(true)}
            <div class="boost-guide-banner" id="boost-guide-launch-box">
                <div class="boost-guide-info">
                    <div class="boost-guide-title">🐣 基礎が不安・初めて解く人向け「初心者並走ガイドモード」</div>
                    <div class="boost-guide-sub">時間無制限！推しキャラが「①見る場所ハイライト → ②解き方ヒント → ③50:50ハズレ消し → ④1問ずつ即解説」まで隣で伴走します。</div>
                </div>
                <div class="boost-guide-actions">
                    <button type="button" id="btn-start-guide-full" class="boost-btn-guide-start">🐣 ガイド付きで一緒に解く（時間無制限）</button>
                    <label class="boost-guide-single-chk" title="オンにすると下の大問別カードもガイド付きで開きます">
                        <input type="checkbox" id="chk-guide-single" ${boostState.guideSinglePref ? 'checked' : ''}>
                        <span>大問別もガイド付き</span>
                    </label>
                </div>
            </div>
            <div class="boost-daily-row">
                <div class="boost-mini-panel">
                    <div class="boost-panel-head">
                        <span class="boost-panel-title">🎰 平日のスキマ特訓 ＆ 継続ストリーク</span>
                        <span class="boost-streak-pill ${todayDone ? 'done' : ''}" id="boost-streak-pill">${streakLabel}</span>
                    </div>
                    <button type="button" id="btn-daily-gacha" class="boost-btn-gacha">
                        🎰 3分・今日の運試し3問ガチャを引く（全大問ランダム）
                    </button>
                    <p class="boost-gacha-note">通学・休み時間の3分で3問だけ即時解説！最長連続記録：${store.streak.best || 0}日</p>
                </div>
                <div class="boost-mini-panel">
                    <div class="boost-panel-head">
                        <span class="boost-panel-title">🐧 試験中の推しキャラ見守り応援</span>
                        <button type="button" id="btn-cheer-toggle-title" class="boost-cheer-toggle ${store.cheerEnabled ? '' : 'off'}">
                            ${store.cheerEnabled ? '📣 応援ON' : '🤫 ガチ集中OFF'}
                        </button>
                    </div>
                    <div class="boost-char-picker" id="boost-char-picker">${charBtnsHtml}</div>
                    <div class="boost-title-lcd-row" id="boost-title-lcd-row">
                        <div class="boost-lcd-screen">
                            <canvas id="boost-title-lcd-cv" class="boost-lcd-cv" width="42" height="42"></canvas>
                        </div>
                        <div class="boost-title-lcd-meta">
                            <div class="boost-title-lcd-name" id="boost-title-lcd-name">${escapeHtml((CHARS[store.favChar] || CHARS.penguin).name)}（見守り待機）</div>
                            <div class="boost-title-lcd-msg" id="boost-title-lcd-msg">試験中は左下の携帯液晶ギアで進化＆応援するよ！</div>
                        </div>
                        <button type="button" id="btn-title-lcd-pet" class="boost-pet-mini-btn">♥ なでる</button>
                    </div>
                    <p class="boost-gacha-note">10問ごとの節目にドット絵液晶で脱力進化応援（本番同様に静かにしたい時は「ガチ集中OFF」へ！）</p>
                </div>
            </div>
            ${infBannerHtml}
        `;

        const infOpenBtn = $('btn-open-inf-title');
        if (infOpenBtn) {
            infOpenBtn.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                openInfDrillModal(pickRecommendedInfTopicId());
            });
        }
        bindPrescriptionEvents(hub);

        const revBtn = $('btn-start-revenge');
        if (revBtn) revBtn.addEventListener('click', startRevengeDrill);

        const moyaBtn = $('btn-start-moya-drill');
        if (moyaBtn) moyaBtn.addEventListener('click', startMoyaDrill);

        const guideStartBtn = $('btn-start-guide-full');
        if (guideStartBtn) guideStartBtn.addEventListener('click', startGuideFullExam);

        const guideSingleChk = $('chk-guide-single');
        if (guideSingleChk) {
            guideSingleChk.addEventListener('change', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                boostState.guideSinglePref = Boolean(guideSingleChk.checked);
            });
        }

        const gachaBtn = $('btn-daily-gacha');
        if (gachaBtn) gachaBtn.addEventListener('click', startDailyGacha);

        const cheerBtn = $('btn-cheer-toggle-title');
        if (cheerBtn) {
            cheerBtn.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                const st = loadStore();
                st.cheerEnabled = !st.cheerEnabled;
                saveStore(st);
                syncCheerExamBtn();
                renderTitleHub();
            });
        }

        const picker = $('boost-char-picker');
        if (picker) {
            picker.querySelectorAll('.boost-char-btn').forEach((btn) => {
                btn.addEventListener('click', () => {
                    if (cfg && cfg.sound) cfg.sound.playClick();
                    const st = loadStore();
                    st.favChar = btn.dataset.char || 'penguin';
                    saveStore(st);
                    syncCheerExamBtn();
                    renderTitleHub();
                    const ch = CHARS[st.favChar];
                    if (ch && st.cheerEnabled) {
                        showCheer('custom', `${ch.name}が今日の試験監督＆見守り係を担当するよ！一緒に頑張ろう！`);
                    }
                });
            });
        }

        // タイトル液晶ライブ描画＆「♥ なでる」
        let titleLcdFrame = 0;
        const paintTitleLcd = (jumpPx = 0) => {
            const cv = $('boost-title-lcd-cv');
            if (!cv) return;
            const st = loadStore();
            drawMockPixelSprite(cv, st.favChar || 'penguin', titleLcdFrame, 'rgba(56, 189, 248, 0.16)', jumpPx);
        };
        paintTitleLcd(0);
        if (titleLcdTimer) clearInterval(titleLcdTimer);
        titleLcdTimer = setInterval(() => {
            titleLcdFrame = (titleLcdFrame + 1) % 2;
            paintTitleLcd(0);
        }, 560);

        const titlePetBtn = $('btn-title-lcd-pet');
        if (titlePetBtn) {
            titlePetBtn.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                const st = loadStore();
                const ch = CHARS[st.favChar] || CHARS.penguin;
                const msgEl = $('boost-title-lcd-msg');
                if (msgEl) msgEl.textContent = PET_QUOTES[ch.id] || PET_QUOTES.penguin;
                paintTitleLcd(3);
            });
        }
    }

    // ===== 機能1＆4：左ペイン強化（蛍光ペンバー ＆ DNCL行ラッパー） =====
    let passageClickBound = false;

    function updateHlUI(secId) {
        const pane = $('pane-passage');
        const toggleBtn = $('btn-hl-toggle');
        const countEl = $('hl-count-pill');
        const set = boostState.hlMap[secId];
        const cnt = set ? set.size : 0;
        if (pane) pane.classList.toggle('hl-mode-on', boostState.hlMode);
        if (toggleBtn) {
            toggleBtn.classList.toggle('on', boostState.hlMode);
            toggleBtn.textContent = boostState.hlMode ? '🟡 蛍光ペン: ON（タップで塗る）' : '🟡 蛍光ペン: OFF';
        }
        if (countEl) countEl.textContent = `マーク ${cnt}箇所`;
    }

    function enhancePassage(secId) {
        const pane = $('pane-passage');
        const content = $('passage-content');
        if (!pane || !content) return;

        // 1. DNCLコードの各行を安全に <span class="dncl-line"> でラップ（機能1・4両用）
        content.querySelectorAll('.dncl-block').forEach((blk, bIdx) => {
            const headTxt = (blk.querySelector('.dncl-head') || {}).textContent || '';
            const mProg = headTxt.match(/プログラム\s*([1-9])/);
            const progNum = mProg ? mProg[1] : String(bIdx + 1);
            blk.dataset.prog = progNum;
            const pre = blk.querySelector('pre.dncl-code');
            if (!pre || pre.dataset.wrapped === '1') return;
            const rawLines = pre.innerHTML.replace(/\r\n/g, '\n').split('\n');
            while (rawLines.length && !rawLines[0].trim()) rawLines.shift();
            while (rawLines.length && !rawLines[rawLines.length - 1].trim()) rawLines.pop();
            const wrapped = rawLines.map((lineHtml) => {
                if (!lineHtml.trim()) return '<span class="dncl-line dncl-empty"> </span>';
                const mLn = lineHtml.match(/<span class="ln">\s*(\d+)\s*<\/span>/);
                const lnAttr = mLn ? ` data-ln="${mLn[1].padStart(2, '0')}"` : '';
                return `<span class="dncl-line" data-prog="${progNum}"${lnAttr}>${lineHtml}</span>`;
            }).join('');
            pre.innerHTML = wrapped;
            pre.dataset.wrapped = '1';
        });

        // 2. F-ZERO風 LAP＆スピードメーター計器バー ＆ 蛍光ペンツールバーを #passage-content 先頭に挿入
        let fzBar = content.querySelector('.fzero-hud-bar');
        if (!fzBar) {
            fzBar = document.createElement('div');
            fzBar.className = 'fzero-hud-bar';
            fzBar.innerHTML = `
                <span class="fz-cell fz-lap" id="fz-lap-val">🏎️ LAP 1/4</span>
                <span class="fz-cell fz-speed" id="fz-speed-val">420 km/h</span>
                <span class="fz-power-wrap">
                    <span style="font-size:0.66rem; color:#93C5FD;">POWER</span>
                    <span class="fz-power-track"><span class="fz-power-fill" id="fz-power-fill" style="width:0%;"></span></span>
                    <span id="fz-pct-val" style="font-size:0.68rem; color:#FDE047;">0%</span>
                </span>
            `;
            content.insertBefore(fzBar, content.firstChild);
        }
        updateFzeroHud(secId);

        let toolbar = content.querySelector('.passage-toolbar');
        if (!toolbar) {
            toolbar = document.createElement('div');
            toolbar.className = 'passage-toolbar';
            toolbar.innerHTML = `
                <div class="passage-toolbar-left">
                    <button type="button" id="btn-hl-toggle" class="btn-hl-tool">🟡 蛍光ペン: OFF</button>
                    <button type="button" id="btn-hl-clear" class="btn-hl-tool ghost">🧹 消去</button>
                </div>
                <div class="passage-toolbar-right">
                    <span id="hl-count-pill" class="hl-count-pill">マーク 0箇所</span>
                </div>
            `;
            content.insertBefore(toolbar, fzBar.nextSibling);
        }

        // 3. マーク可能要素にインデックスを振り、保持中のハイライトを復元
        if (!boostState.hlMap[secId]) boostState.hlMap[secId] = new Set();
        const hlSet = boostState.hlMap[secId];
        const targets = content.querySelectorAll('.sub-block p, .dlg-line, .exam-cond-box li, .exam-table td, .dncl-line');
        targets.forEach((el, idx) => {
            el.dataset.hlIdx = String(idx);
            if (hlSet.has(idx)) el.classList.add('hl-mark');
        });

        const toggleBtn = $('btn-hl-toggle');
        if (toggleBtn) {
            toggleBtn.onclick = () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                boostState.hlMode = !boostState.hlMode;
                updateHlUI(secId);
            };
        }
        const clearBtn = $('btn-hl-clear');
        if (clearBtn) {
            clearBtn.onclick = () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                if (boostState.hlMap[secId]) boostState.hlMap[secId].clear();
                content.querySelectorAll('.hl-mark').forEach((el) => el.classList.remove('hl-mark'));
                updateHlUI(secId);
            };
        }

        if (!passageClickBound) {
            passageClickBound = true;
            pane.addEventListener('click', (e) => {
                if (!boostState.hlMode) return;
                if (e.target.closest('.passage-toolbar')) return;
                const target = e.target.closest('[data-hl-idx]');
                if (!target) return;
                const curSec = cfg && cfg.state ? cfg.state.currentSecId : secId;
                const idx = Number(target.dataset.hlIdx);
                if (!boostState.hlMap[curSec]) boostState.hlMap[curSec] = new Set();
                if (boostState.hlMap[curSec].has(idx)) {
                    boostState.hlMap[curSec].delete(idx);
                    target.classList.remove('hl-mark');
                } else {
                    boostState.hlMap[curSec].add(idx);
                    target.classList.add('hl-mark');
                }
                if (cfg && cfg.sound) cfg.sound.playClick();
                updateHlUI(curSec);
            });
        }

        updateHlUI(secId);
        // 6大アップグレード：DNCL日本語訳・用語ポップ・空欄仮はめ込みバー配線
        mountStudyToolbarExtras(secId);
        applyDnclRuby(secId);
        applyGlossaryMarkup(secId);
        if (cfg && cfg.data && Array.isArray(cfg.data.sections)) {
            const curSec = cfg.data.sections.find((x) => x.id === secId);
            if (curSec) syncBlankPreviews(curSec);
        }
        // v3.0 機能1：DNCLコード直下インライン動画風トレース
        mountInlineTracePanel(secId);
        // v3.0 機能6：図表・テーブル「🔍 拡大」ライトボックス付与
        attachVisualZoom();
        // v4.0 機能1：30秒でつかむ！大問全体マップ＆小問ショートカット
        mountSectionOverviewMap(secId);
    }

    // ===== 機能4：設問 ⇔ 本文・DNCL行・図表 ワンクリック自動ジャンプ =====
    function extractRefs(q) {
        const refs = [];
        const seen = new Set();
        const pr = String(q.prompt || '');
        const pushUnique = (ref) => {
            const k = `${ref.type}:${ref.prog || ''}:${ref.ln || ''}:${ref.key || ''}`;
            if (seen.has(k) || refs.length >= 2) return;
            seen.add(k);
            refs.push(ref);
        };

        // 1. プログラムNのXX行目
        const reProgLine = /プログラム\s*([1-9])[^。！？\n]{0,20}?(\d{1,2})\s*行目/g;
        let m;
        while ((m = reProgLine.exec(pr)) !== null) {
            const ln = m[2].padStart(2, '0');
            pushUnique({ type: 'dncl-line', prog: m[1], ln, label: `プログラム${m[1]} ${ln}行目` });
        }

        // 2. 図・表（図1, 表A-1, 図1-4 等）
        const reFig = /(図[A-Za-z0-9-]+|表[A-Za-z0-9-]+)/g;
        while ((m = reFig.exec(pr)) !== null) {
            pushUnique({ type: 'cap', key: m[1], label: m[1] });
        }

        // 3. 下線部(a)
        const reUline = /下線部\(([a-zA-Z0-9ア-ン]+)\)/g;
        while ((m = reUline.exec(pr)) !== null) {
            pushUnique({ type: 'uline', key: `(${m[1]})`, label: `下線部(${m[1]})` });
        }

        // 4. プログラムN のみ
        if (refs.length === 0) {
            const mProg = pr.match(/プログラム\s*([1-9])/);
            if (mProg) {
                pushUnique({ type: 'dncl-prog', prog: mProg[1], label: `プログラム${mProg[1]}` });
            }
        }

        // 5. フォールバック：左ペイン内の空欄【q.label】
        if (refs.length === 0 && q.label) {
            pushUnique({ type: 'label', key: q.label, label: `該当箇所【${q.label}】` });
        }
        return refs;
    }

    function findPassageTarget(ref) {
        const content = $('passage-content');
        if (!content) return null;

        if (ref.type === 'dncl-line') {
            const hit = content.querySelector(`.dncl-line[data-prog="${ref.prog}"][data-ln="${ref.ln}"]`);
            if (hit) return hit;
            const anyLn = content.querySelector(`.dncl-line[data-ln="${ref.ln}"]`);
            if (anyLn) return anyLn;
        }
        if (ref.type === 'dncl-prog') {
            const blk = content.querySelector(`.dncl-block[data-prog="${ref.prog}"]`);
            if (blk) return blk.querySelector('.dncl-head') || blk;
        }
        if (ref.type === 'cap') {
            const caps = content.querySelectorAll('.fig-cap, h4, caption, .exam-table, .svg-box, .sub-block');
            for (const el of caps) {
                if ((el.textContent || '').includes(ref.key)) {
                    return el.closest('.svg-box, .table-wrap, .sub-block') && el.classList.contains('fig-cap')
                        ? el
                        : el;
                }
            }
        }
        if (ref.type === 'uline') {
            const uls = content.querySelectorAll('.exam-uline, .uline-tag, .dlg-line, .sub-block p');
            for (const el of uls) {
                const txt = el.textContent || '';
                if (txt.includes(`下線部${ref.key}`) || txt.includes(ref.key)) {
                    return el;
                }
            }
        }
        if (ref.type === 'label') {
            const chips = content.querySelectorAll('.blank-chip');
            for (const ch of chips) {
                const norm = (ch.textContent || '').replace(/\s+/g, '');
                if (norm.includes(`【${ref.key}】`) || norm === ref.key) {
                    return ch.closest('.dncl-line') || ch;
                }
            }
            const blocks = content.querySelectorAll('.dlg-line, .sub-block p, .exam-cond-box li, h4');
            for (const el of blocks) {
                const norm = (el.textContent || '').replace(/\s+/g, '');
                if (norm.includes(`【${ref.key}】`)) return el;
            }
        }
        return content.querySelector('.sub-block') || content;
    }

    function ensureReturnQBtn() {
        let btn = $('boost-return-q-btn');
        if (!btn) {
            btn = document.createElement('button');
            btn.type = 'button';
            btn.id = 'boost-return-q-btn';
            btn.className = 'boost-return-q-btn';
            btn.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                btn.classList.remove('show');
                if (boostState.lastJumpedQId) {
                    const card = document.querySelector(`.q-card[data-qid="${boostState.lastJumpedQId}"]`);
                    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            });
            document.body.appendChild(btn);
        }
        return btn;
    }

    function jumpToRef(ref, q) {
        const target = findPassageTarget(ref);
        if (!target) return;
        if (cfg && cfg.sound) cfg.sound.playClick();
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        document.querySelectorAll('.boost-jump-flash').forEach((el) => el.classList.remove('boost-jump-flash'));
        target.classList.add('boost-jump-flash');
        setTimeout(() => target.classList.remove('boost-jump-flash'), 2400);

        if (window.innerWidth <= 960 && q) {
            boostState.lastJumpedQId = q.id;
            const rBtn = ensureReturnQBtn();
            rBtn.textContent = `↩ 設問【${q.label}】へ戻る`;
            rBtn.classList.add('show');
            if (boostState.returnBtnTimer) clearTimeout(boostState.returnBtnTimer);
            boostState.returnBtnTimer = setTimeout(() => rBtn.classList.remove('show'), 4500);
        }
    }

    // ===== 🐣 初心者並走ガイド：ヒント生成＆ネタバレ自動マスク＆50:50 =====
    function findUnitGuideHint(q) {
        const hay = `${q.unit || ''} ${q.prompt || ''} ${q.explain || ''}`;
        for (const item of GUIDE_UNIT_HINTS) {
            if (item.keys.some((k) => hay.includes(k))) {
                return item.text;
            }
        }
        return '問題文の「正しいもの／誤っているもの」「単位」「条件の但し書き」に蛍光ペン🟡を引いて、1つずつ選択肢と照らし合わせてみよう！';
    }

    function buildSafeStep2Hint(q, sh) {
        let raw = String(q.explain || '');
        // 結論句以降を切り落として答えのネタバレを防ぐ
        raw = raw.split(/(?:よって|したがって|以上より|このため|ゆえに|答えは|正解は)/)[0].trim();
        // 先頭の「⓪〜⑤は〜」「①は〜」等の正解番号をマスク
        raw = raw.replace(/[⓪①②③④⑤⑥⑦⑧⑨]/g, '（選択肢）');
        // 正解選択肢テキストそのものが含まれる場合は [ ??? ] へ置換
        if (sh && Array.isArray(sh.ansList) && Array.isArray(sh.opts)) {
            sh.ansList.forEach((aIdx) => {
                const ansTxt = String(sh.opts[aIdx] || '').trim();
                if (ansTxt.length >= 2) {
                    raw = raw.split(ansTxt).join(' [ ??? ] ');
                }
            });
        }
        // a・b正誤表現の直接ネタバレ防止
        if (sh && sh.format === 'ab') {
            raw = raw.replace(/a\s*[は：:]\s*[正誤]/g, 'aは[要確認]').replace(/b\s*[は：:]\s*[正誤]/g, 'bは[要確認]');
        }
        if (raw.length > 105) raw = raw.slice(0, 105) + '…';

        let fmtTip = '';
        if (sh && sh.format === 'ab') {
            fmtTip = '（コツ：文 a と文 b を1つずつ○×判定すると一気に2択まで絞れるよ！）';
        } else if (sh && sh.multi > 1) {
            fmtTip = `（コツ：確実に違う選択肢を✂️で消していくと正解の${sh.multi}個が浮き上がるよ！）`;
        }
        return (raw.length >= 12 ? raw : '本文や図表の数値を1つずつ当てはめて、条件に合わない選択肢から消してみよう！') + (fmtTip ? ' ' + fmtTip : '');
    }

    const ELIM_REASON_PATTERNS = [
        { optRe: /強制終了|再起動/, qRe: /マルウェア|感染|初動|LAN/, msg: 'マルウェア感染時の最優先はネットワーク切断（LAN抜線・Wi-Fiオフ）なので、この対応は外せるよ！' },
        { optRe: /サポート番号へ電話|警告先.*電話/, qRe: /マルウェア|感染|警告|サポート/, msg: '偽警告の連絡先へ電話するのは詐欺のワナ！まずはネット遮断が基本なので外せるよ！' },
        { optRe: /手動で削除|証拠を残さない/, qRe: /マルウェア|感染|初動/, msg: '感染ファイルを独断で消すと原因調査・証拠保全ができなくなるため外せるよ！' },
        { optRe: /バッファオーバーフロー|ブルートフォース|クロスサイト|SQLインジェクション/, qRe: /心理|電話|成りすまし|聞き出|隙/, msg: '人の隙や信頼を突く手口（ソーシャルエンジニアリング）とは別の技術的攻撃名なので外せるよ！' },
        { optRe: /固定長[（(]?\s*4\s*bit/i, qRe: /5種類|6種類|7種類|8種類|5文字/, msg: '5〜8種類なら 2³=8 で3bitあれば表せるため、固定長4bitは大きすぎるよ！' },
        { optRe: /固定長[（(]?\s*2\s*bit/i, qRe: /5種類|6種類|7種類|8種類|5文字/, msg: '2bitだと 2²=4 通りしか表せず種類数が足りないため外せるよ！' },
        { optRe: /404/, qRe: /内部エラー|サーバ側|500|プログラム/, msg: '404は「ファイル未発見」で、サーバ内部障害は500。役割を照らすと外せるよ！' },
        { optRe: /500/, qRe: /未発見|見つからな|404|リンク切/, msg: '500は「サーバ内部エラー」で、ファイル未発見は404。役割を照らすと外せるよ！' },
        { optRe: /秘密鍵で暗号化|公開鍵で署名/, qRe: /公開鍵|暗号|署名/, msg: '暗号化は「相手の公開鍵」、署名は「自分の秘密鍵」という基本対応と食い違うよ！' },
        { optRe: /自分の公開鍵で復号|相手の秘密鍵/, qRe: /公開鍵|暗号|署名/, msg: '他人の秘密鍵は渡らないし、自分の公開鍵では復号できないため外せるよ！' },
        { optRe: /コピーを作らず|直接上書き|G\[y\]\[x\]\s*=\s*/, qRe: /ぼかし|フィルタ|平均|Copy/, msg: '元配列を直接上書きすると隣の色が壊れるため、複製配列を使う条件に反するよ！' },
        { optRe: /n\s*-\s*1\s*まで/, qRe: /シフト|左へ|詰め|i\s*\+\s*1/, msg: '配列を i+1 で参照するループを n-1 まで回すと配列外参照になるため外せるよ！' },
        { optRe: /相関があれば因果|必ず原因|因果関係が証明/, qRe: /相関|因果|疑似|交絡/, msg: '相関関係だけで因果と断定するのはNG（第三の要因や逆因果を疑う）なので外せるよ！' },
        { optRe: /割合が高い.*実数|母数を.*無視|そのまま人数/, qRe: /帯グラフ|割合|構成比|人数/, msg: '帯グラフは100%構成比！母数×割合で実数検算しないと人数が逆転するため外せるよ！' },
        { optRe: /排他制御.*不要|ロック.*不要/, qRe: /同時|二重|在庫|排他|トランザクション/, msg: '同時更新でデータが壊れるため、排他制御（ロック）不要の記述は外せるよ！' },
        { optRe: /主キー.*重複|主キー.*空欄|NULL.*許/, qRe: /主キー|正規化|ID/, msg: '主キーは「重複なし・空欄（NULL）なし」が鉄則なので、この記述は外せるよ！' },
        { optRe: /量子化\s*→\s*標本化|符号化\s*→\s*量子化|標本化\s*→\s*符号化/, qRe: /デジタル化|標本化|量子化|符号化/, msg: 'デジタル化の順序は必ず「標本化 → 量子化 → 符号化」なので順序違いで外せるよ！' },
        { optRe: /DHCP/, qRe: /ドメイン|名前解決|URL.*IP/, msg: 'ドメインとIPの変換（名前解決）はDNS。DHCPはIP自動割当なので外せるよ！' },
        { optRe: /DNS/, qRe: /自動割当|プライベート.*グローバル|アドレス変換/, msg: 'DNSは名前解決の仕組み。IP自動割当=DHCP、アドレス変換=NATと区別して外せるよ！' },
        { optRe: /SMTP/, qRe: /受信|Web閲覧/, msg: 'SMTPはメール「送信」用プロトコル。受信やWeb閲覧とは役割が違うため外せるよ！' },
        { optRe: /POP|IMAP/, qRe: /送信/, msg: 'POP/IMAPはメール「受信」用プロトコル。送信用はSMTPなので外せるよ！' },
        { optRe: /SSL|TLS/, qRe: /平文|暗号化しない/, msg: 'SSL/TLSは通信を暗号化する仕組みなので、平文という説明とは食い違うよ！' },
        { optRe: /ハフマン.*非可逆|ランレングス.*非可逆/, qRe: /圧縮|可逆|元に戻/, msg: 'ハフマン符号やランレングス圧縮は元のデータに完全復元できる「可逆圧縮」なので外せるよ！' },
        { optRe: /非営利.*許諾なし|個人.*転載OK|出典.*不要/, qRe: /著作|引用|肖像|CC/, msg: '非営利でも無断Web公開や出典省略はNG。引用・許諾の要件に反するため外せるよ！' },
        { optRe: /線形探索.*半分|二分探索.*整列不要/, qRe: /探索|線形|二分/, msg: '二分探索は「整列済み配列」が必須で半分ずつ絞る手法。定義が逆なので外せるよ！' },
        { optRe: /幅優先.*スタック|深さ優先.*キュー/, qRe: /幅優先|深さ優先|BFS|DFS/, msg: '幅優先(BFS)はキュー(FIFO)、深さ優先(DFS)はスタック(LIFO)なので組合せが逆だよ！' },
        { optRe: /p値.*5%以上.*棄却|p値.*大きい.*棄却/, qRe: /検定|棄却|有意|p値/, msg: '有意水準5%では「p値が0.05未満（小さい）」ときに帰無仮説を棄却するため逆だよ！' },
        { optRe: /標準偏差.*大きい.*ばらつきが小/, qRe: /標準偏差|分散|ばらつき/, msg: '標準偏差が大きいほどデータの散らばりは「大きい」ため記述が逆だよ！' },
        { optRe: /移動平均.*幅を広げ.*反応が速|端.*欠落.*減/, qRe: /移動平均|平滑/, msg: '移動平均の幅を広げると滑らかになる一方、両端欠落は増え急変への反応は鈍くなるよ！' },
        { optRe: /無制限|細部まで完全.*再現/, qRe: /モデル|シミュ/, msg: 'モデル化は重要要素を抜き出して単純化する手法のため、完全再現という記述は外せるよ！' },
        { optRe: /<=.*最小番号/, qRe: /最小|同着|Akibi/, msg: '同着時に最小番号を残すには厳密な「<」が必要。<=だと後の番号で上書きされるよ！' }
    ];

    function sanitizeElimReason(text, q, sh, revealAnswer = false) {
        let out = String(text || '').replace(/[⓪①②③④⑤⑥⑦⑧⑨]/g, '（該当選択肢）');
        if (!revealAnswer && sh && Array.isArray(sh.ansList) && Array.isArray(sh.opts)) {
            sh.ansList.forEach((aIdx) => {
                const ansTxt = String(sh.opts[aIdx] || '').trim();
                if (ansTxt.length >= 3) {
                    out = out.split(ansTxt).join('［残った選択肢］');
                }
            });
        }
        return out.replace(/\s+/g, ' ').trim();
    }

    // ========================================================================
    // ✨ v7.0 方向性D：難問42問（Vol.1〜Vol.3 各14問）全選択肢ピンポイント専用解説辞書
    //  ・キーは「正解以外の選択肢の正確な文字列」（ランダムシャッフル完全対応）
    //  ・正解肢は絶対に登録しない／丸数字や生$・生改行は不使用
    // ========================================================================
    const CUSTOM_ELIM_BY_VOL = {
        vol1: {
            q1_3: {
                '総ビット数は 215 bit、固定長（3 bit）より 85 bit 削減': '各符号長×頻度を足すと 45+50+45+40+20 = 200 bit。215 bitはAやEのビット数の掛け違いだよ！',
                '総ビット数は 200 bit、固定長（4 bit）より 200 bit 削減': 'ハフマン総数200 bitは合っているけど、5種類なら2^3=8通りに収まるので固定長は4 bitではなく3 bitだよ！',
                '総ビット数は 240 bit、固定長（3 bit）より 60 bit 削減': '総ビット数の足し算が40 bit多いよ。出現回数45の頻出文字に短い1 bit符号を当てた分を正しく合計しよう！'
            },
            q1_4: {
                'BCAD': '最後の「1110」はEだよ！Dは「1111」なので、末尾1ビットの見間違いに要注意。',
                'CBAD': '先頭の「10」はB。「110」はCなので、最初の区切り位置が1ビットずれているよ。',
                'BACE': 'B(10)の直後は「110」なのでC！先に0を単独でAと読んでしまうと後半が崩れるよ。',
                'BDCE': '「110」はC、「1111」がDだよ。2文字目で1の個数を数え間違えているよ。',
                'BAEC': '最後の2文字が逆だよ。0はA、残りの「1110」がEだから順番を左から丁寧に追おう。'
            },
            q1_5: {
                '400 KB': 'ステレオ（2ch）の「×2」を掛け忘れているよ！モノラル計算ではなく左右2チャンネル分を計算しよう。',
                '1,600 KB': '元の値の2倍になってしまっているよ。標本化20,000Hz×16bit×2ch×10秒を÷8してKBに直そう。',
                '6,400 KB': 'ビット→バイト変換の「÷8」を忘れている超定番ワナ！6,400 Kbit を8で割ると 800 KB だよ。',
                '320 KB': '量子化16bitを8bit（1バイト）と勘違いするなどの桁・乗数ミスだよ。16bit＝2バイトで計算しよう。',
                '200 KB': '÷8した後にさらにステレオや秒数で割りすぎているよ。20,000×2B×2ch×10秒＝800,000 Bだよ。'
            },
            q1_7: {
                'R1からR2への物理回線が断線している ／ R1の次ホップを LAN1 へ折り返すよう修正する': 'R1とR2の間でパケットが行き来しているのは設定ミスによるループだよ。LAN1へ折り返してもLAN3には届かないよ！',
                '宛先IPアドレスがMACアドレスと衝突している ／ R3の転送表から直接接続の行を削除する': 'IPとMACは役割が違う階層なので衝突しないよ。また直接接続の行を消すとR3がLAN3へ届けられなくなるよ！',
                'R2のDNSキャッシュが期限切れになっている ／ R1とR2のサブネットマスクをすべて0にする': 'IP転送ループはDNSではなくルーティングテーブルの次ホップ誤りが原因！マスク全0化は経路破壊になるよ。'
            },
            q1_8: {
                '4 通り ／ (NOT L) OR (A AND B)': '最終段はANDゲートだからORではないよ！ORにしてしまうと施錠中(L=1)でも条件次第で扉が開いて危険だよ。',
                '5 通り ／ NOT (L AND A AND B)': 'これはNAND相当で、L=1でもAかBが0なら開いてしまう式だよ。上段NOT Lと下段A OR BのANDを作ろう。',
                '1 通り ／ (NOT L) AND (A AND B)': '下段は「A OR B」なので、AとBの両方ではなくどちらか一方でも1ならOK！1通りは少なすぎるよ。'
            },
            q1_9: {
                '① Y = 1（開） ／ ② Y = 1（開）': '施錠中(L=1)のとき NOT L = 0 になるよ。ANDは片方が0なら必ず0になるので、条件1は閉(Y=0)になる！',
                '① Y = 1（開） ／ ② Y = 0（閉）': '条件1と条件2の判定が両方とも逆！L=1なら強制的に0、L=0・A=0・B=1なら OR側が1になって開(Y=1)になるよ。',
                '① Y = 0（閉） ／ ② Y = 0（閉）': '条件1は合っているけど、条件2はL=0でNOT L=1、かつB=1だから(A OR B)=1。AND出力はY=1（開）になるよ！'
            },
            q2_4: {
                '生徒ごとの注文画面を静的HTMLに変更し、データベースから商品表の在庫数列を削除する。': '在庫数列を消したら残数管理ができず売り越しだらけになるよ。静的HTML化も同時購入の対策にはならないよ。',
                '同時に複数端末からアクセスされた場合は、通信パケットをランダムに破棄して再送を禁止する。': 'パケットをランダム破棄して再送禁止にすると正常な注文まで失われて大混乱！トランザクション制御で解決しよう。',
                '注文表の主キーを廃止し、同じ注文IDが重複してもエラーを出さず上書き保存するよう変更する。': '主キー廃止は一意性の破壊！注文IDが上書きされると別人の注文データまで消えてしまうよ。'
            },
            q2_5: {
                '合計 6 バイト ／ 有効 24 ビット': '半角英数字「A」「1」は各1バイトだから合計は 1+1+3=5バイト！3バイトの制御ビットを除くと有効ビットは16bitだよ。',
                '合計 5 バイト ／ 有効 24 ビット': '合計5バイトは正解！でも24bitは制御ビット（1110/10/10）まで含めた総ビット数。有効なx部分は4+6+6=16bitだよ。',
                '合計 3 バイト ／ 有効 16 ビット': '有効16bitは正解！でも「A1情」は1B+1B+3Bで合計5バイト。全3文字を各1バイトと数えるミスに注意しよう。'
            },
            q2_6: {
                'U+6835（取り出した16bit：0110 1000 0011 0101）': '2バイト目の「10」という先頭制御ビットまで混ぜてしまっているよ。各バイトのx部分だけを抜き出してつなげよう。',
                'U+E683（取り出した16bit：1110 0110 1000 0011）': '1バイト目E6の先頭制御ビット「1110」を削り忘れているよ！E6→下4bit(0110)、83→下6bit、85→下6bitだよ。',
                'U+6385（取り出した16bit：0110 0011 1000 0101）': '2・3バイト目の下6bitの連結区切りがずれているよ。16bit全体「0110 0000 1100 0101」を4bitごとに16進へ直そう。',
                'U+6085（取り出した16bit：0110 0000 1000 0101）': '中ほどの「1100」が抜け落ちているよ。2バイト目(83=10000011)の下2bit「11」と3バイト目上位「00」を合わせるとCになるよ。',
                'U+6C05（取り出した16bit：0110 1100 0000 0101）': '2桁目と3桁目の「0」と「C」が逆になっているよ。0110(6)・0000(0)・1100(C)・0101(5)の順に並べよう。'
            },
            q2_9: {
                '販売後在庫 0 は品切れとみなされるため補充され、3時間目開始在庫は 10 個': '補充数はQ=6個だよ！0+6=6個であって、元の4個を残して足す10個にはならないよ。',
                '販売後在庫 0 が L=3 未満でないため補充されず、3時間目開始在庫は 0 個': '0は3未満だし、条件は「L以下（<=3）」だよ。どちらの解釈でも0は補充トリガーを満たすから開始在庫6個になる！',
                '販売後在庫 4 が L=3 を超えるため補充されず、3時間目開始在庫は 4 個': '開始在庫4から注文4を引いた「販売後在庫」は0だよ。引く前の開始在庫で補充判定してしまうミスに注意！'
            },
            q2_10: {
                '4時間目の不足数は 0 個、5時間目終了後の廃棄数は 4 個': '4時間目は開始在庫4に対して需要D=6だから2個足りないよ！在庫不足の引き算(6-4=2)と5時間目の残数を丁寧に追おう。',
                '4時間目の不足数は 2 個、5時間目終了後の廃棄数は 8 個': '不足数2は正解！でも最終5時間目の終了時は「補充しない」ルールだから、6-4=2個がそのまま廃棄数だよ（+6補充しない）。',
                '4時間目の不足数は 4 個、5時間目終了後の廃棄数は 0 個': '4時間目の開始在庫は4、需要6なので不足は2個だよ。5時間目は補充後在庫6から需要4を引いて2個残るよ。'
            },
            q2_11: {
                '1時間目終了時は補充が発生せず、4時間目に 2 個の品切れがそのまま発生する': 'L=5に変えたので、1時間目の販売後在庫4は「4<=5」を満たすよ！すぐ+6補充が走るのが変更前との違いだよ。',
                '1時間目終了時に補充(+6)が発生するが、4時間目にも 2 個の品切れが発生する': '1時間目後に+6補充→開始10。2時間目6、3時間目4(再び+6補充で開始10)となるので、4時間目の需要6は余裕でさばけるよ！',
                '1時間目終了時は補充が発生せず、4時間目終了時に在庫が 0 個でちょうど売り切れる': 'L=5のとき販売後在庫4はしっかり補充条件を満たすよ。3時間目終了時にも4<=5で補充が入る点を確認しよう。'
            },
            q3_1: {
                'n - 1': '超定番の範囲外エラー！i = n - 1 で L[i + 1] を読むと存在しない L[n] にアクセスしてクラッシュするよ。',
                'n': 'i = n まで回すと L[n] と L[n + 1] の両方が配列の外にはみ出すよ。最後の有効添字は n - 1 だよ！',
                'n - 3': '1回シフトが足りず、末尾から2番目の要素が前詰めされないまま残ってしまうよ。',
                'n + 1': '配列サイズを大きく通り越して即座に範囲外エラーになるよ。',
                '0': 'i = 0 の1回しか実行されず、要素が1つ分しか左へ詰まらないよ。'
            },
            q3_5b: {
                '除外される端画素は 20 個 ／ 1画素あたり 8 個を加算': '「5×4=20」は四隅の画素を二重に数えているよ！さらに3×3平均は中心の自分自身も含めた9個を加算するよ。',
                '除外される端画素は 16 個 ／ 1画素あたり 5 個を加算': '外周16個は正解！ただし5個加算は十字型フィルタの場合。3×3の正方形近傍なら斜め4マスも含めた9個だよ。',
                '除外される端画素は 9 個 ／ 1画素あたり 9 個を加算': '9個は「内側で計算対象になる画素数」だよ！問題が聞いているのは「除外される端画素（25-9=16個）」だよ。'
            }
        },
        vol2: {
            q1_2: {
                'SAは改変禁止を意味するため色味加工は不可だが営利販売は可能 ／ エコーチェンバー': 'SAは「同一条件継承」、改変禁止は「ND」、非営利は「NC」だよ！2つの略語の意味が完全に入れ替わっているよ。',
                'NCは著作権放棄を意味するためクレジット表記も非営利制限も不要 ／ デジタルデバイド': 'NCは「NonCommercial（非営利）」の意味！著作権放棄はCC0だよ。クレジット表記(BY)も必須だよ。',
                'BY-NC-SAは公的機関専用であり学校文化祭では許諾書がないと使用不可 ／ ソーシャルグラフ': 'CCライセンスは誰でも条件を守れば許諾なしで使える共通ルール！非営利・表示・同一条件継承を守れば利用OKだよ。'
            },
            q1_5: {
                '圧縮後 12 bit ／ 圧縮率は約 37.5%（20 bit 削減）': 'ラインAは白・黒・白の3組あるから 3組×5bit=15bitだよ。12bitは1組あたり4bitと掛け間違えているよ。',
                '圧縮後 20 bit ／ 圧縮率は約 62.5%（12 bit 削減）': 'ランレングスは変化点ごとに3組（白12・黒14・白6）で収まるよ。4組×5bit=20bitではないよ。',
                '圧縮後 15 bit ／ 圧縮率は約 53.1%（15 bit 削減）': '圧縮後15bitは正解！でも圧縮率は「圧縮後÷圧縮前＝15÷32＝約46.9%」。削減率(17÷32＝53.1%)と逆転させないで！'
            },
            q1_6: {
                '圧縮後 16 bit となり元の半分に圧縮される（交互模様でも周期性があれば必ず半減する）': 'ランレングス圧縮は「同じ値の連続」をまとめる方式だから、交互の市松模様はすべて長さ1になって逆に膨らむよ！',
                '圧縮後 32 bit となり元のサイズと完全に一致する（可逆圧縮は決して元サイズを超えない）': '可逆圧縮でもデータとの相性が悪いと元のサイズより増える（膨張する）ことがあるよ！必ず縮むわけではないんだ。',
                '圧縮後 64 bit となり元の2倍になるが、元の白黒模様の一部が失われる非可逆圧縮となる': 'ランレングス圧縮は完全に元へ戻せる「可逆圧縮」だよ。そして1組5bit×32組＝160bit（5倍）に膨張するよ。'
            },
            q1_8: {
                '① 桁落ち ／ ② 打ち切り誤差': '0.1の2進表現は無限循環小数なので「丸め誤差」、極端に大きい数に小さい数を足して消えるのが「情報落ち」だよ！',
                '① 情報落ち ／ ② 丸め誤差': '説明と誤差名がちょうど逆さま！2進小数の丸め込みが「丸め誤差」、大小の差で消えるのが「情報落ち」だよ。',
                '① オーバーフロー ／ ② 桁落ち': 'オーバーフローは表現できる最大値を超えるエラーだよ。0.1の誤差や微小数の消失とは仕組みが違うよ。',
                '① 丸め誤差 ／ ② 桁落ち': '前半の丸め誤差はバッチリ！でも桁落ちは「ほぼ等しい2数の引き算」で有効桁が減る現象。大小差の足し算は「情報落ち」だよ。',
                '① 打ち切り誤差 ／ ② 情報落ち': '後半の情報落ちはバッチリ！でも打ち切り誤差は無限級数などを途中で打ち切る誤差。2進循環小数を有限桁にするのは「丸め誤差」だよ。'
            },
            q1_9: {
                '192.168.10.16 ／ 最大 16 台': 'ネットワーク部は正解！でもホスト数16通りから「ネットワークアドレス」と「ブロードキャストアドレス」の2つを引くから最大14台だよ！',
                '192.168.10.0 ／ 最大 254 台': 'それはマスクが255.255.255.0（/24）の場合！今回は第4オクテットが240（/28）なので16刻みで区切られるよ。',
                '192.168.10.24 ／ 最大 14 台': '最大14台は正解！でも25(00011001) AND 240(11110000) は 00010000＝16だよ。24は16の倍数じゃないね。'
            },
            q2_1: {
                '付加するビットは 1 ／ データ中の 0 が 3 個で奇数になっているため': '偶数パリティは「0の個数」ではなく「1の個数」を偶数にするルールだよ！データ中の1は4個（すでに偶数）だね。',
                '付加するビットは 1 ／ 全体のビット長を 8 ビット偶数にするため': 'ビット長を揃えるのではなく「1の個数の合計」を偶数にする仕組みだよ。1が4個あるので足すのは0！',
                '付加するビットは 0 ／ 末尾のビットが 1 なので反転させるため': '答えの0は偶然同じだけど理由が違うよ。末尾ビット反転ではなく、全体の1の個数が4個（偶数）だから0を付加するよ。'
            },
            q2_2: {
                '行1・列2 に誤りあり ／ 正しいビット値は 1': '誤り位置（行1・列2）は正解！受信表の(行1, 列2)が1になっていて奇数が起きているから、反転させて0に訂正するよ。',
                '行2・列1 に誤りあり ／ 正しいビット値は 0': '行と列の番号が逆になっているよ！もう一度「1の個数が奇数になっている行・列」を丁寧に数えよう。',
                '行3・列2 に誤りあり ／ 正しいビット値は 1': '行3の1の個数は偶数だよ。奇数になっているのは行1と列2の交差点で、元の正しい値は0だよ。'
            },
            q2_6: {
                'DDoS攻撃（パスワード長増加） ／ フィッシング（ランレングス圧縮）': 'DDoSは大量通信による妨害、フィッシングは偽サイト誘導だよ。ランレングス圧縮は画像圧縮技術でセキュリティ対策ではないよ。',
                'XSS（プレースホルダ利用） ／ SQLインジェクション（ブラウザのキャッシュ削除）': '名前と対策が丸ごと逆！DBを守るプレースホルダはSQLインジェクション対策、HTMLエスケープはXSS対策だよ。',
                'ブルートフォース攻撃（CAPTCHA） ／ ランサムウェア（HTMLエスケープ処理）': 'HTMLエスケープはランサムウェア（身代金ウイルス）対策ではなくXSS対策！攻撃名と対策の対応を整理しよう。'
            },
            q2_9: {
                '利息 1,500 円 ／ 元金充当 1,500 円 ／ 月末残高 98,500 円': '年利15%を12で割ると月利は1.25%だよ（1.5%は÷10のミス！）。100,000×0.15÷12＝1,250円だよ。',
                '利息 1,250 円 ／ 元金充当 3,000 円 ／ 月末残高 97,000 円': '利息1,250円は正解！でも返済額3,000円のうちまず利息に1,250円持っていかれるので、元金が減るのは1,750円だけだよ。',
                '利息 15,000 円 ／ 元金充当 1,750 円 ／ 月末残高 112,000 円': '利息15,000円は1年分（÷12忘れ）だよ！1ヶ月分は100,000×0.15÷12＝1,250円だよ。'
            },
            q2_10: {
                '=INT(\x24B\x246*B2/12)': '固定したい年利セル(B2)と動かしたい前月残高(B6)の絶対参照が完全に逆だよ！',
                '=INT(B6*B2/12)': '下へオートフィルすると年利セルがB3, B4...とずれて壊れてしまうよ。年利B2を絶対参照で固定しよう！',
                '=INT(\x24B\x246*\x24B\x242/12)': '前月残高(B6)まで固定すると、2ヶ月目以降もずっと100,000円のまま計算されてしまうよ！',
                '=INT(B6*\x24B\x243/12)': '参照しているセルの行番号がB2ではなくB3になっているよ。表の年利が何行目にあるか見直そう。',
                '=INT(B6*\x24B\x242*12)': '年利を月利に直すときは「×12」ではなく「÷12」だよ！これだと利息が144倍になってしまうよ。'
            },
            q2_11: {
                '利息 1,250 円 ／ 月末残高 96,500 円': '前月残高が98,250円に減っているのに、1ヶ月目と同じ利息1,250円をそのまま使い回してしまっているよ。',
                '利息 1,229 円 ／ 月末残高 96,479 円': '98,250×0.15÷12＝1,228.125。INT関数は「切り捨て」だから1,229ではなく1,228円だよ！',
                '利息 1,205 円 ／ 月末残高 96,455 円': '2ヶ月目の残高98,250円に対する利息の掛け算がずれているよ。98,250×0.15÷12をゆっくり計算しよう。'
            },
            q3_1: {
                '0': '内側ループを0から回すと、もう確定した左側の最小要素までまた選んでしまって配列が壊れるよ！',
                'i - 1': 'iの左隣はすでに確定済みだよ。比較すべきは暫定最小値min_idx(=i)より右側の i + 1 から末尾まで！',
                '1': '固定値1から始めると、iが大きくなったときに確定済み要素を再び探してしまってNGだよ。',
                'n - 1': 'jをn-1から始めると末尾の1要素しか調べられず、未整列部分から最小値を見つけられないよ。',
                'min_idx': 'min_idxはiと同じ値なので自分自身とムダな比較を1回することになるよ。その右隣 i + 1 から始めよう！'
            },
            q3_5: {
                '配列が最初から完全昇順であれば、比較回数も 4 回へ激減し交換回数は 0 回になる。': '選択ソートは途中終了しないので、完全昇順でも比較回数は常に10回のまま！激減するのは挿入ソートの特徴だよ。',
                '比較回数は常に 5 回で済むが、1パスごとに最大 4 回の要素交換が発生する。': '比較回数と交換回数が逆転しているよ！比較は4+3+2+1＝10回、交換は1パス最大1回（最大4回）だよ。',
                '配列が完全降順のときは比較回数が 20 回に増え、交換回数も 10 回に増加する。': '選択ソートはどんな並びでも比較回数は n×(n-1)÷2 ＝10回で一定、交換回数も最大n-1＝4回だよ！'
            },
            q3_8: {
                '本配列では 10 回 ／ 完全昇順でも常に 10 回（選択ソートと同じ）': 'それは選択ソートの回数だよ！挿入ソートは左が昇順になった時点で内側ループを抜けるからずっと少ないよ。',
                '本配列では 4 回 ／ 完全昇順なら 0 回（ループを1回も実行しない）': '完全昇順でも「前の要素より小さいか」を毎回1回ずつ確かめるので、0回ではなく n-1＝4回比較するよ。',
                '本配列では 8 回 ／ 完全昇順なら 6 回（要素数より必ず多くなる）': 'ほぼ整列済みのデータこそ挿入ソートの得意分野！本配列では5回、完全昇順なら4回でサッと終わるよ。'
            }
        },
        vol3: {
            q1_5: {
                '6.912 MB': '1秒分のデータ量すら足りず、30fpsの「×30」を掛け忘れているよ！全300フレーム分を計算しよう。',
                '20.736 MB': '秒数「×10秒」を掛け忘れているよ！10秒動画は 30fps × 10秒 ＝ 300フレームだよ。',
                '1,658.88 MB': '24bitをそのまま掛けて「÷8」を忘れた超定番ワナ！1,658.88を8で割ると正解の207.36 MBになるよ。',
                '103.68 MB': 'ちょうど正解の半分になっているよ。24bitは3バイト（2バイトではない）なので色深度の掛け算を見直そう。',
                '69.12 MB': '色深度24bit（＝3バイト）の「×3」を忘れているよ！白黒や8bitカラーではなくフルカラー3Bで計算しよう。'
            },
            q1_6: {
                'アキュムレータ ／ 補助記憶より低速だが電源を切っても内容が保持される（不揮発性）': 'アキュムレータは演算結果を一時保管するレジスタだよ。主記憶（RAM）は高速だけど電源オフで消える揮発性！',
                'プログラムカウンタ ／ 補助記憶より大容量で電源を切っても内容が保持される（不揮発性）': '前半のプログラムカウンタは正解！でも主記憶は補助記憶より小容量で、電源を切ると消える揮発性メモリだよ。',
                '命令デコーダ ／ CPUの演算装置よりも高速にデータを永久保存できる（不揮発性）': '命令デコーダは命令を解読する回路で、アドレス保持ではないよ。主記憶も永久保存（不揮発性）ではないよ。'
            },
            q2_2: {
                '3 件 ／ 「情報入門」「暗号図鑑」「ネットワーク」': '「ネットワーク」はそもそも分野が「情報」のAND条件と14日以上の両方に合わないよ。表で1行ずつ確認しよう。',
                '3 件 ／ 「情報入門」「暗号図鑑」「歴史案内」': '「歴史案内」は分野が「歴史」だよ！WHEREの「分野=\'情報\'」で最初に外れる行だね。',
                '1 件 ／ 「情報入門」のみ': '「暗号図鑑」(B03)も分野が情報で貸出日数14日だから条件「>=14」を満たすよ！見落としに注意しよう。',
                '2 件 ／ 「情報入門」「歴史案内」': '「歴史案内」は分野条件に合わないよ。分野=\'情報\' かつ 貸出日数>=14 を両方満たす2冊を選ぼう。',
                '4 件 ／ 「情報入門」「統計探偵」「暗号図鑑」「歴史案内」': 'これは貸出日数>=14だけで絞った結果だよ！AND条件「分野=\'情報\'」も必ず同時にチェックしよう。'
            },
            q2_3: {
                'S1 は貸出 3 件・延滞計 2 日 ／ 延滞1位は S1（計 3 日）': 'S1の延滞はL01(0)+L03(2)+L06(1)=計3日、そしてS2がL02(3)+L05(5)=計8日なので1位はS2だよ！',
                'S1 は貸出 2 件・延滞計 8 日 ／ 延滞1位は S2（計 5 日）': 'S1とS2の集計データが入れ替わっているよ。貸出表の生徒IDを1行ずつS1/S2/S3に仕分けよう。',
                'S1 は貸出 3 件・延滞計 3 日 ／ 延滞1位は S3（計 0 日）': '前半S1の集計は正解！でもORDER BY DESCは「降順（大きい順）」だから、0日のS3は最下位だよ。'
            },
            q2_4: {
                '情報分野 3 件 ／ 統計分野 1 件': '貸出表の件数は全部で6件あるよ！4件分しか数えていないので、同じ本(B01やB02)を2回借りた行も見落とさないで。',
                '情報分野 3 件 ／ 統計分野 3 件': '蔵書IDを結合するとB04も情報分野だよ！統計分野はL02とL06の2件だけだから4件と2件になるよ。',
                '情報分野 5 件 ／ 統計分野 1 件': 'B02(統計)はL02とL06の2回借りられているよ！重複した貸出もすべて1件ずつ数えよう。'
            },
            q2_5: {
                '鍵 X = 受信者（生徒）の公開鍵 ／ 鍵 Y = 受信者（生徒）の秘密鍵': 'それは「秘密の内容を隠して送る公開鍵暗号」の鍵の向き！デジタル署名は送信者本人の鍵ペアを使うよ。',
                '鍵 X = 送信者（図書館）の公開鍵 ／ 鍵 Y = 送信者（図書館）の秘密鍵': '送信者の公開鍵は誰でも持っているので、それで署名できたら誰でも偽造できてしまうよ！作成は秘密鍵だよ。',
                '鍵 X = 受信者（生徒）の秘密鍵 ／ 鍵 Y = 送信者（図書館）の公開鍵': '作成側が受信者の秘密鍵では「図書館本人が発行した証明」にならないよ。作成も検証も送信者の鍵ペアだよ！'
            },
            q2_7: {
                '文書本体も図書館の秘密鍵で完全に秘匿されるため、経路上の第三者が盗聴しても文書の中身は一切読めない。': 'デジタル署名は「本人証明・改ざん検知」が目的で、文書本体は平文のまま送るから盗聴防止（機密性）はできないよ！',
                'デジタル署名単体でサーバへの大量リクエスト（DDoS攻撃）を自動的に遮断し、可用性を100%保証できる。': 'DDoS攻撃によるサービス停止（可用性の低下）を防ぐのはFWやCDN等の対策だよ。署名単体では防げないよ。',
                'ハッシュ値が平文に添付されているため、文書が1文字でも書き換えられたかどうかを検出することはできない。': 'むしろハッシュ値があるからこそ、1文字の改ざんでもハッシュ値が激変して確実に検出できるんだよ！'
            },
            q2_8: {
                '開始時刻 3 分 ／ 終了時刻 6 分 ／ 待ち時間 0 分': '前の客2が会計を終えるのは9分だよ！3分に到着してもレジが埋まっているから、9分まで待たないといけないよ。',
                '開始時刻 6 分 ／ 終了時刻 9 分 ／ 待ち時間 3 分': '前客2の終了時刻9分より前に始めてしまっているよ。開始時刻は max(到着3, 前終了9) ＝ 9分だよ！',
                '開始時刻 9 分 ／ 終了時刻 12 分 ／ 待ち時間 9 分': '開始9分・終了12分は正解！でも待ち時間は「開始9 − 到着3 ＝ 6分」だよ。到着時刻3分を引くのを忘れないで。'
            },
            q2_10: {
                'レジ1 ／ 開始 7 分・終了 11 分・待ち時間 2 分': '客3までの終了時刻を比べると、レジ1は7分空き・レジ2は6分空き！早く空くレジ2へ案内されるよ。',
                'レジ2 ／ 開始 5 分・終了 9 分・待ち時間 0 分': 'レジ2選びは正解！でもレジ2が空くのは6分だから、到着5分にはまだ始められないよ（待ち時間1分）。',
                'レジ1 ／ 開始 6 分・終了 10 分・待ち時間 1 分': '時間計算(6分開始・10分終了・待ち1分)は合っているけど、6分で空くのはレジ1ではなくレジ2だよ！'
            },
            q2_12: {
                'レジ1：75.0%（9分/12分） ／ レジ2：100.0%（12分/12分）': 'レジ1とレジ2の稼働時間がちょうど入れ替わっているよ！客1・3・5・6がレジ1で計12分だよ。',
                'レジ1：100.0%（12分/12分） ／ レジ2：50.0%（6分/12分）': 'レジ1は正解！でもレジ2は客2(5分)+客4(4分)=9分稼働しているので 9÷12＝75.0% だよ。',
                'レジ1：87.5%（10.5分/12分） ／ レジ2：87.5%（10.5分/12分）': '2台の合計稼働時間(21分)を単純に平均してしまっているよ。窓口ごとの稼働率を別々に計算しよう。'
            },
            q2_14: {
                '乱数を使えば来客する生徒の氏名や注文メニューを1週間前から100%正確に予言できるようになるから。': 'シミュレーションは個別の未来予言ではなく、ばらつきを含めた平均待ち時間や混雑リスクの傾向を見るものだよ！',
                '乱数を入れると計算手順が単純化され、レジ2台の稼働率を常に100%ちょうどへ固定できるから。': '乱数を使うのは現実のランダム変動を再現するため。稼働率を100%に固定できるわけではないよ。',
                '手計算の表トレースでは待ち時間を1分単位でしか計算できず、乱数を使わないと足し算ができないから。': '手計算でも小数・秒単位の足し算はできるよ。乱数の役割は「不確実な来店タイミングの試行をたくさん再現する」ことだよ。'
            },
            q3_4: {
                'k = 1 ／ shuryo = 13 分 ／ taiki = 11 分 ／ pay = 500 円': 'Finish=[6, 6]の同値時は「小さい番号優先(<)」なので k=0 が選ばれるよ！しかもtaiki=11(>10)だから割引で450円だよ。',
                'k = 0 ／ shuryo = 9 分 ／ taiki = 7 分 ／ pay = 500 円': '前の注文0が6分に終わるから開始は6分！調理7分を足すと6+7=13分、taiki=13-2=11分(>10)で50円引きだよ。',
                'k = 0 ／ shuryo = 13 分 ／ taiki = 9 分 ／ pay = 450 円': 'k=0・shuryo=13・pay=450は正解！でも待ち時間は到着2分を引くから taiki = 13 - 2 = 11分だよ（4分引くミスに注意）。'
            },
            q3_5: {
                '正常版：最大11分・遅延1件・売上2,200円 ／ >=10版：遅延1件・売上2,200円': '正常版は正解！でも最後の注文5がちょうど所要10分だから、「>=10」に変えると注文5も遅延になって50円引きが1件増えるよ！',
                '正常版：最大10分・遅延0件・売上2,250円 ／ >=10版：遅延1件・売上2,200円': '注文2の所要時間が11分(>10)なので正常版でも遅延が1件発生して売上は2,200円だよ！',
                '正常版：最大13分・遅延2件・売上2,150円 ／ >=10版：遅延3件・売上2,100円': '最大所要時間は注文2の11分だよ（終了時刻13分と到着2分の引き算を忘れないでね）。'
            },
            q3_7: {
                'taiki': 'taikiはループ内の「直近の最後の注文」の値だけだよ。全注文の中での最大所要時間max_tを返そう！',
                'shuryo': 'shuryoは終了時刻そのものであって所要時間ではないよ。後の判定「10分以下か」に合わないよ。',
                'M': 'Mは窓口（レジ・コンロ）の台数だよ。所要時間を返す変数ではないので判定に使えないよ。'
            }
        }
    };

    function getCustomElimReason(q, optText) {
        if (!q || !cfg || !cfg.volId) return '';
        const volMap = CUSTOM_ELIM_BY_VOL[cfg.volId];
        if (!volMap) return '';
        const qMap = volMap[q.id];
        if (!qMap) return '';
        const key = String(optText || '').trim();
        if (!key) return '';
        if (Object.prototype.hasOwnProperty.call(qMap, key)) return qMap[key];
        const norm = key.replace(/\s+/g, ' ');
        for (const k of Object.keys(qMap)) {
            if (k.replace(/\s+/g, ' ') === norm) return qMap[k];
        }
        return '';
    }

    function hasCustomElimReason(q, optText) {
        return Boolean(getCustomElimReason(q, optText));
    }

    function buildElimReason(q, sh, wIdx, revealAnswer = false) {
        const optText = String((sh && sh.opts && sh.opts[wIdx]) || '').trim();
        // 0) v7.0 難問42問ピンポイント専用解説（ランダムシャッフル完全対応・最優先）
        const customReason = getCustomElimReason(q, optText);
        if (customReason) {
            return sanitizeElimReason(customReason, q, sh, revealAnswer);
        }
        if (q && q.elimReasons && !Array.isArray(q.elimReasons) && typeof q.elimReasons === 'object' && q.elimReasons[optText]) {
            return sanitizeElimReason(q.elimReasons[optText], q, sh, revealAnswer);
        }
        if (Array.isArray(q.elimReasons) && q.elimReasons[wIdx]) {
            return sanitizeElimReason(q.elimReasons[wIdx], q, sh, revealAnswer);
        }
        const correctText = String((sh && sh.opts && sh.ansList && sh.opts[sh.ansList[0]]) || '').trim();
        const hayQ = `${q.unit || ''} ${q.prompt || ''} ${q.explain || ''}`;

        // 1) a・b 正誤組合せ問題
        if (sh && sh.format === 'ab') {
            const getAB = (s) => {
                const ma = s.match(/a\s*[：:]\s*(正|誤)/);
                const mb = s.match(/b\s*[：:]\s*(正|誤)/);
                return { a: ma ? ma[1] : '', b: mb ? mb[1] : '' };
            };
            const w = getAB(optText);
            const c = getAB(correctText);
            const diffA = w.a && c.a && w.a !== c.a;
            const diffB = w.b && c.b && w.b !== c.b;
            const ex = String(q.explain || '');
            const hintTopic = diffA && !diffB
                ? '記述 a の条件・要件'
                : (!diffA && diffB ? '記述 b の条件・要件' : '記述 a と記述 b の両方');
            const mPart = (diffB && !diffA)
                ? ex.match(/b\s*は[^。]*[。]?/)
                : ex.match(/a\s*は[^。]*[。]?/);
            let detail = mPart ? mPart[0] : '';
            detail = detail.replace(/^[ab]\s*は\s*(?:正|誤)\s*[（(]?/, '').replace(/[。）)\s]+$/g, '').trim();
            detail = detail.replace(/(?<![\u4e00-\u9faf])(?:正|誤)(?![\u4e00-\u9faf])/g, '要判定');
            if (detail.length > 46) detail = detail.slice(0, 46) + '…';
            return sanitizeElimReason(
                detail
                    ? `${hintTopic}（${detail}）を本文と照らすと、この組合せは外せるよ！`
                    : `${hintTopic}を1つずつ○×判定すると、この組合せは外せるよ！`,
                q, sh
            );
        }

        // 2) 情報I 典型誤答パターン辞書
        for (const p of ELIM_REASON_PATTERNS) {
            if (p.optRe.test(optText) && (!p.qRe || p.qRe.test(hayQ))) {
                return sanitizeElimReason(p.msg, q, sh);
            }
        }

        // 3) 複合選択肢（／区切り）で食い違う側を特定
        if (optText.includes('／') && correctText.includes('／')) {
            const wParts = optText.split('／').map((s) => s.trim());
            const cParts = correctText.split('／').map((s) => s.trim());
            const leftDiff = wParts[0] !== cParts[0];
            const rightDiff = wParts[1] !== cParts[1];
            if (leftDiff && !rightDiff) {
                return sanitizeElimReason('前半の条件・数値が本文・図表と食い違うため切り捨てられるよ！（後半だけ合っていてもNG）', q, sh);
            }
            if (!leftDiff && rightDiff) {
                return sanitizeElimReason('後半の記述・計算が条件と食い違うため切り捨てられるよ！（前半だけ合っていてもNG）', q, sh);
            }
            return sanitizeElimReason('前半・後半のどちらにも本文条件と合わない点があるため、この組合せは外せるよ！', q, sh);
        }

        // 4) 数値・計算系選択肢
        if (/\d/.test(optText)) {
            return sanitizeElimReason('問題文や図表の数値・単位（bit↔Bの÷8、境界値や掛け算）を当てはめると計算が合わず外せるよ！', q, sh);
        }

        // 5) 汎用フォールバック（単元ガイドと接続）
        const unitTip = String(findUnitGuideHint(q) || '').split('。')[0];
        return sanitizeElimReason(
            unitTip
                ? `「${unitTip}」の観点と照らすと条件に合わないため外せるよ！`
                : '本文・図表の条件と矛盾する要素が含まれているため切り捨てられるよ！',
            q, sh
        );
    }

    function applyGuide5050(q, sh) {
        if (!sh || !Array.isArray(sh.opts) || !Array.isArray(sh.ansList)) return;
        const wrongIndices = [];
        for (let i = 0; i < sh.opts.length; i++) {
            if (!sh.ansList.includes(i)) wrongIndices.push(i);
        }
        const removeCnt = Math.max(1, Math.min(wrongIndices.length - 1, Math.ceil(wrongIndices.length / 2)));
        // シャッフルして半分を消去法取り消し線へ
        const shuffled = [...wrongIndices].sort(() => Math.random() - 0.5);
        const toRemove = shuffled.slice(0, removeCnt).sort((a, b) => a - b);
        if (!boostState.eliminated[q.id]) boostState.eliminated[q.id] = new Set();
        const marks = ['⓪', '①', '②', '③', '④', '⑤', '⑥', '⑦'];
        boostState.guide5050Reasons[q.id] = toRemove.map((wIdx) => {
            boostState.eliminated[q.id].add(wIdx);
            const rawOpt = String(sh.opts[wIdx] || '').trim();
            return {
                idx: wIdx,
                mark: marks[wIdx] || String(wIdx),
                shortOpt: rawOpt.length > 26 ? rawOpt.slice(0, 26) + '…' : rawOpt,
                reason: buildElimReason(q, sh, wIdx)
            };
        });
        if (!boostState.guide5050Used[q.id]) {
            boostState.guide5050Used[q.id] = true;
            boostState.guide5050Clicks += 1;
        }
        if (cfg && cfg.sound) cfg.sound.playClick();
        if (cfg && cfg.rerenderQuestions) cfg.rerenderQuestions();
    }

    // ===== 機能1・2・4・🐣初心者ガイド：設問カード装飾フック =====
    function decorateQuestionCard({ card, head, flagBtn, promptEl, q, sh, sec, isGraded, answered }) {
        // 機能2：自信度ボタン（◎ / △ / 🎲）を見直しボタンの横へコンパクト配置
        if (head && flagBtn) {
            const tools = document.createElement('div');
            tools.className = 'q-card-tools';
            const confGrp = document.createElement('div');
            confGrp.className = 'conf-group';
            confGrp.setAttribute('role', 'group');
            confGrp.setAttribute('aria-label', '自信度');

            const defs = [
                { key: 'sure', text: '◎', title: '確信あり' },
                { key: 'maybe', text: '△', title: '少し迷った' },
                { key: 'guess', text: '🎲', title: '勘でマーク' }
            ];
            const curConf = boostState.confidences[q.id] || null;
            defs.forEach((d) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'btn-conf' + (curConf === d.key ? ' active' : '');
                b.dataset.conf = d.key;
                b.dataset.qid = q.id;
                b.title = d.title;
                b.textContent = d.text;
                b.addEventListener('click', () => {
                    if (cfg && cfg.sound) cfg.sound.playClick();
                    if (boostState.confidences[q.id] === d.key) {
                        delete boostState.confidences[q.id];
                    } else {
                        boostState.confidences[q.id] = d.key;
                    }
                    confGrp.querySelectorAll('.btn-conf').forEach((x) => {
                        x.classList.toggle('active', x.dataset.conf === boostState.confidences[q.id]);
                    });
                });
                confGrp.appendChild(b);
            });
            tools.appendChild(confGrp);
            tools.appendChild(flagBtn);
            head.appendChild(tools);
        }

        // 機能4 ＆ 🐣 初心者並走ガイドパネル
        if (card && promptEl) {
            const refs = extractRefs(q);
            if (boostState.guideMode && !isGraded) {
                const store = loadStore();
                const ch = CHARS[store.favChar] || CHARS.penguin;
                const hLevel = boostState.guideHintLevel[q.id] || 0;
                const used5050 = Boolean(boostState.guide5050Used[q.id]);
                const panel = document.createElement('div');
                panel.className = 'guide-panel';
                panel.dataset.qid = q.id;

                const baseLinkHtml = q.reviewApp
                    ? `<a class="guide-base-link" href="${q.reviewApp.url}" target="_blank" rel="noopener noreferrer">📘 基礎アプリ：${escapeHtml(q.reviewApp.title)} ↗</a>`
                    : '';

                panel.innerHTML = `
                    <div class="guide-panel-head">
                        <span class="guide-char-label">🐣 ${ch.icon} ${escapeHtml(ch.name)}の3ステップ並走ガイド</span>
                        ${baseLinkHtml}
                    </div>
                    <div class="guide-step-btns"></div>
                `;
                const btnRow = panel.querySelector('.guide-step-btns');

                // STEP 1：見る場所ジャンプ
                if (refs.length > 0) {
                    const s1 = document.createElement('button');
                    s1.type = 'button';
                    s1.className = 'btn-guide-step cyan';
                    s1.textContent = `① 📍 まず「${refs[0].label}」を見る`;
                    s1.addEventListener('click', () => jumpToRef(refs[0], q));
                    btnRow.appendChild(s1);
                }

                // STEP 2：段階ヒント（1/2 基本ルール → 2/2 この問の着眼点）
                const s2 = document.createElement('button');
                s2.type = 'button';
                s2.className = 'btn-guide-step' + (hLevel > 0 ? ' active' : '');
                s2.textContent = hLevel === 0
                    ? '② 💡 解き方ヒント (1/2)'
                    : (hLevel === 1 ? '② 💡 もう1歩ヒント (2/2)' : '② 💡 ヒント全開中 (2/2)');
                s2.addEventListener('click', () => {
                    if (cfg && cfg.sound) cfg.sound.playClick();
                    const cur = boostState.guideHintLevel[q.id] || 0;
                    if (cur < 2) {
                        boostState.guideHintLevel[q.id] = cur + 1;
                        boostState.guideHintClicks += 1;
                    }
                    if (cfg && cfg.rerenderQuestions) cfg.rerenderQuestions();
                });
                btnRow.appendChild(s2);

                // STEP 3：50:50 ハズレ消し＆絞込理由ガイド
                if (!answered) {
                    const s3 = document.createElement('button');
                    s3.type = 'button';
                    s3.className = 'btn-guide-step pink' + (used5050 ? ' used' : '');
                    s3.textContent = used5050 ? '③ ✅ 絞込＆理由表示中' : '③ ✂️ 50:50 絞る＆理由を見る';
                    s3.disabled = used5050;
                    s3.addEventListener('click', () => applyGuide5050(q, sh));
                    btnRow.appendChild(s3);
                }

                // 第3問DNCLならトレース表直行ボタンも添える
                if (sec && sec.id && sec.id.startsWith('sec3') && cfg && cfg.openTrace) {
                    const sTr = document.createElement('button');
                    sTr.type = 'button';
                    sTr.className = 'btn-guide-step cyan';
                    sTr.textContent = '🔎 トレース表で見る';
                    sTr.addEventListener('click', () => cfg.openTrace());
                    btnRow.appendChild(sTr);
                }

                // ヒント本文エリア
                if (hLevel >= 1) {
                    const hBox = document.createElement('div');
                    hBox.className = 'guide-hint-box';
                    let html = `<div><span class="guide-hint-tag">ヒント1・基本の型</span>${escapeHtml(findUnitGuideHint(q))}</div>`;
                    if (hLevel >= 2) {
                        html += `<div><span class="guide-hint-tag step2">ヒント2・この問の着眼点</span>${escapeHtml(buildSafeStep2Hint(q, sh))}</div>`;
                    }
                    hBox.innerHTML = html;
                    panel.appendChild(hBox);
                }

                // ✂️ 50:50 選択肢を絞る理由ガイドエリア
                const elimReasons = boostState.guide5050Reasons[q.id];
                if (used5050 && Array.isArray(elimReasons) && elimReasons.length > 0) {
                    const eBox = document.createElement('div');
                    eBox.className = 'guide-elim-box';
                    eBox.innerHTML = `
                        <div class="guide-elim-head">✂️ 選択肢を絞る理由（消去法ガイド）</div>
                        <ul class="guide-elim-list">
                            ${elimReasons.map((item) => `
                                <li class="guide-elim-item">
                                    <div class="guide-elim-choice"><span class="guide-elim-mark">${escapeHtml(item.mark)}</span>${escapeHtml(item.shortOpt)}</div>
                                    <div class="guide-elim-reason">→ ${escapeHtml(item.reason)}</div>
                                </li>
                            `).join('')}
                        </ul>
                        <div class="guide-elim-foot">💡 残った選択肢どうしを本文・図表の条件と比べて最終決定しよう！</div>
                    `;
                    panel.appendChild(eBox);
                }

                promptEl.insertAdjacentElement('afterend', panel);
            } else if (refs.length > 0) {
                const jumpBar = document.createElement('div');
                jumpBar.className = 'q-jump-bar';
                refs.forEach((ref) => {
                    const jBtn = document.createElement('button');
                    jBtn.type = 'button';
                    jBtn.className = 'btn-jump-ref';
                    jBtn.textContent = `📍 ${ref.label} を見る`;
                    jBtn.addEventListener('click', () => jumpToRef(ref, q));
                    jumpBar.appendChild(jBtn);
                });
                promptEl.insertAdjacentElement('afterend', jumpBar);
            }

            // 機能5：設問連動「📘 直前公式」＆「🧮 計算の型」ワンタップアシスト
            const assistBar = document.createElement('div');
            assistBar.className = 'q-assist-bar';
            const toraIdx = secIdToToraTab(sec ? sec.id : '');
            const toraBtn = document.createElement('button');
            toraBtn.type = 'button';
            toraBtn.className = 'btn-formula-assist';
            toraBtn.textContent = `📘 直前公式（${sec && sec.shortTitle ? sec.shortTitle : '公式'}）`;
            toraBtn.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                if (cfg && cfg.openTora) cfg.openTora(toraIdx);
            });
            assistBar.appendChild(toraBtn);

            const calcInfo = findCalcAssistFormula(q);
            let calcBox = null;
            if (calcInfo) {
                const isOpen = Boolean(boostState.formulaOpen[q.id]);
                const cBtn = document.createElement('button');
                cBtn.type = 'button';
                cBtn.className = 'btn-formula-assist calc' + (isOpen ? ' active' : '');
                cBtn.textContent = isOpen ? '🧮 計算の型を閉じる' : '🧮 計算の型';
                calcBox = document.createElement('div');
                calcBox.className = 'calc-assist-box' + (isOpen ? ' show' : '');
                calcBox.innerHTML = `<div class="calc-assist-title">🧮 ${escapeHtml(calcInfo.title)}</div><div class="calc-assist-formula">${escapeHtml(calcInfo.formula)}</div><div class="calc-assist-tip">💡 ${escapeHtml(calcInfo.tip)}</div>`;
                mountCalcSimulator(calcBox, q, calcInfo);
                cBtn.addEventListener('click', () => {
                    if (cfg && cfg.sound) cfg.sound.playClick();
                    boostState.formulaOpen[q.id] = !boostState.formulaOpen[q.id];
                    const nowOpen = Boolean(boostState.formulaOpen[q.id]);
                    cBtn.classList.toggle('active', nowOpen);
                    cBtn.textContent = nowOpen ? '🧮 計算の型を閉じる' : '🧮 計算の型';
                    calcBox.classList.toggle('show', nowOpen);
                });
                assistBar.appendChild(cBtn);
            }
            const insertAfterEl = card.querySelector('.guide-panel') || card.querySelector('.q-jump-bar') || promptEl;
            insertAfterEl.insertAdjacentElement('afterend', assistBar);
            if (calcBox) assistBar.insertAdjacentElement('afterend', calcBox);
        }
    }

    function wrapChoiceWithElim(cBtn, qId, idx, isGraded) {
        const row = document.createElement('div');
        row.className = 'choice-row';
        const elimSet = boostState.eliminated[qId];
        const isElim = Boolean(elimSet && elimSet.has(idx));
        if (isElim) cBtn.classList.add('eliminated');

        const toggleElim = (e) => {
            if (e) e.preventDefault();
            if (isGraded) return;
            if (cfg && cfg.sound) cfg.sound.playClick();
            if (!boostState.eliminated[qId]) boostState.eliminated[qId] = new Set();
            const s = boostState.eliminated[qId];
            if (s.has(idx)) {
                s.delete(idx);
                cBtn.classList.remove('eliminated');
                elimBtn.classList.remove('on');
            } else {
                s.add(idx);
                cBtn.classList.add('eliminated');
                elimBtn.classList.add('on');
            }
        };

        cBtn.addEventListener('contextmenu', toggleElim);

        const elimBtn = document.createElement('button');
        elimBtn.type = 'button';
        elimBtn.className = 'btn-elim' + (isElim ? ' on' : '');
        elimBtn.title = '消去法で取り消し線（選択肢の右クリックでも切替可）';
        elimBtn.textContent = '✂️';
        elimBtn.disabled = Boolean(isGraded);
        elimBtn.addEventListener('click', toggleElim);

        row.appendChild(cBtn);
        if (!isGraded) row.appendChild(elimBtn);
        return row;
    }

    // ===== 機能6：9:16 受験タイプ診断カードPNGモーダル =====
    function openMbtiCardModal() {
        if (!cfg || !boostState.lastDiag) return;
        if (cfg.sound) cfg.sound.playClick();
        const d = boostState.lastDiag;

        let backdrop = $('boost-mbti-modal');
        if (!backdrop) {
            backdrop = document.createElement('div');
            backdrop.id = 'boost-mbti-modal';
            backdrop.className = 'lego-modal-backdrop';
            backdrop.innerHTML = `
                <div class="lego-modal-window" style="max-width:480px;" role="dialog" aria-modal="true" aria-label="9:16 受験タイプ診断カードPNG">
                    <div class="lego-modal-header">
                        <h3>✨ 9:16 情報Ⅰ 受験タイプ診断カードPNG</h3>
                        <button type="button" class="lego-modal-close" data-close="1">✖</button>
                    </div>
                    <div class="lego-modal-body" style="text-align:center;">
                        <canvas id="boost-mbti-canvas" width="720" height="1280" class="boost-mbti-canvas"></canvas>
                        <button type="button" class="lego-btn-copy" id="boost-mbti-dl">📥 診断カードをPNGで保存する</button>
                        <p style="font-size:0.74rem; color:#94A3B8; margin:8px 0 0;">※ 氏名・学校名など個人情報ゼロ設計。スマホ保存や友達とのタイプ比較に最適！</p>
                    </div>
                    <div class="lego-modal-footer">
                        <button type="button" class="lego-tab-btn" data-close="1">閉じる</button>
                    </div>
                </div>
            `;
            document.body.appendChild(backdrop);
            backdrop.addEventListener('click', (e) => {
                if (e.target === backdrop || e.target.dataset.close === '1') {
                    if (cfg && cfg.sound) cfg.sound.playClick();
                    backdrop.classList.remove('active');
                }
            });
        }

        const canvas = $('boost-mbti-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const W = canvas.width, H = canvas.height;

        const wrapText = (text, maxW, fontStr) => {
            ctx.font = fontStr;
            const lines = [];
            let cur = '';
            for (const ch of String(text || '')) {
                if (ctx.measureText(cur + ch).width > maxW && cur.length > 0) {
                    lines.push(cur);
                    cur = ch;
                } else {
                    cur += ch;
                }
            }
            if (cur) lines.push(cur);
            return lines;
        };

        const paint = (imgObj) => {
            // 背景
            const bg = ctx.createLinearGradient(0, 0, W, H);
            bg.addColorStop(0, '#070C1D');
            bg.addColorStop(0.5, '#1A1142');
            bg.addColorStop(1, '#081F36');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, W, H);

            // グリッド
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
            ctx.lineWidth = 1;
            for (let x = 0; x < W; x += 36) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
            for (let y = 0; y < H; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

            // 外枠
            ctx.strokeStyle = '#FACC15';
            ctx.lineWidth = 7;
            ctx.strokeRect(20, 20, W - 40, H - 40);

            // 上部帯
            ctx.fillStyle = '#EC4899';
            ctx.fillRect(42, 42, W - 84, 46);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = '900 22px "M PLUS Rounded 1c", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`2027 共通テスト「情報Ⅰ」予想模試 ${cfg.volShort} 診断カード`, W / 2, 73);

            // タイプコード特大
            ctx.fillStyle = '#FACC15';
            ctx.font = '900 58px "JetBrains Mono", monospace';
            ctx.fillText(d.mbti.code, W / 2, 162);

            ctx.fillStyle = '#FFFFFF';
            ctx.font = '900 30px "M PLUS Rounded 1c", sans-serif';
            ctx.fillText(d.mbti.name, W / 2 + 16, 212);
            drawMbtiPixelOn2d(ctx, d.mbti.icon, 74, 200, 44);

            // 丸抜きヒーローアイコン＋スコアパネル
            const mx = 132, my = 326, mr = 72;
            ctx.save();
            ctx.beginPath();
            ctx.arc(mx, my, mr, 0, Math.PI * 2);
            ctx.closePath();
            ctx.clip();
            if (imgObj) {
                ctx.drawImage(imgObj, mx - mr, my - mr, mr * 2, mr * 2);
            } else {
                ctx.fillStyle = '#1E293B';
                ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
            }
            ctx.restore();
            ctx.strokeStyle = '#38BDF8';
            ctx.lineWidth = 5;
            ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.stroke();

            // 右側スコアBOX
            ctx.fillStyle = 'rgba(15, 23, 47, 0.92)';
            ctx.fillRect(228, 250, W - 270, 154);
            ctx.strokeStyle = '#38BDF8';
            ctx.lineWidth = 2.5;
            ctx.strokeRect(228, 250, W - 270, 154);
            ctx.textAlign = 'left';
            ctx.fillStyle = '#7DD3FC';
            ctx.font = '900 20px "M PLUS Rounded 1c", sans-serif';
            ctx.fillText(`RANK ${d.res.rank}  //  正答率 ${d.res.rate}%`, 248, 286);
            ctx.fillStyle = '#FEF08A';
            ctx.font = '900 44px "JetBrains Mono", monospace';
            ctx.fillText(`${d.res.score} / ${d.res.maxScore} 点`, 248, 340);
            ctx.fillStyle = '#BBF7D0';
            ctx.font = '900 20px "M PLUS Rounded 1c", sans-serif';
            ctx.fillText(`26基準 推定上位 ${d.bell.top26.toFixed(1)}%（偏差値 ${d.bell.dev26.toFixed(1)}）`, 248, 384);

            // タイプ解説
            ctx.fillStyle = 'rgba(244, 114, 182, 0.14)';
            ctx.fillRect(46, 430, W - 92, 134);
            ctx.strokeStyle = '#F472B6';
            ctx.lineWidth = 2;
            ctx.strokeRect(46, 430, W - 92, 134);
            ctx.fillStyle = '#FBCFE8';
            ctx.font = '900 20px "M PLUS Rounded 1c", sans-serif';
            ctx.fillText('✨ あなたの受験スタイル分析', 64, 462);
            ctx.fillStyle = '#F8FAFC';
            const dLines = wrapText(d.mbti.desc, W - 128, 'bold 20px "M PLUS Rounded 1c", sans-serif');
            dLines.slice(0, 3).forEach((ln, idx) => ctx.fillText(ln, 64, 494 + idx * 27));

            // 大問別バー
            let curY = 602;
            ctx.fillStyle = '#38BDF8';
            ctx.font = '900 24px "M PLUS Rounded 1c", sans-serif';
            ctx.fillText('📊 大問別 得点バランス', 46, curY);
            curY += 20;
            const secs = Object.values(d.res.sectionStats || {});
            secs.forEach((st) => {
                const pct = st.max > 0 ? Math.round((st.score / st.max) * 100) : 0;
                ctx.fillStyle = '#E2E8F0';
                ctx.font = '900 20px "M PLUS Rounded 1c", sans-serif';
                ctx.fillText(`${st.sec.shortTitle}  ${st.score}/${st.max}点 (${pct}%)`, 52, curY + 24);
                ctx.fillStyle = 'rgba(15, 23, 47, 0.95)';
                ctx.fillRect(52, curY + 34, W - 104, 18);
                ctx.fillStyle = pct >= 80 ? '#22C55E' : (pct >= 60 ? '#38BDF8' : '#FB7185');
                ctx.fillRect(52, curY + 34, Math.max(8, ((W - 104) * pct) / 100), 18);
                curY += 66;
            });

            // やらかし病名＆勝ち筋
            curY = Math.max(curY + 12, 910);
            ctx.fillStyle = 'rgba(250, 204, 21, 0.12)';
            ctx.fillRect(46, curY, W - 92, 178);
            ctx.strokeStyle = '#FACC15';
            ctx.lineWidth = 2;
            ctx.strokeRect(46, curY, W - 92, 178);

            const topDisease = d.diseases.length
                ? `🩺 今回のやらかし病名：${d.diseases[0].rule.name}`
                : '✨ 診断結果：健康体（ミスゼロ・本番無双状態！）';
            ctx.fillStyle = '#FEF08A';
            ctx.font = '900 21px "M PLUS Rounded 1c", sans-serif';
            const disLines = wrapText(topDisease, W - 126, '900 21px "M PLUS Rounded 1c", sans-serif');
            disLines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, 64, curY + 36 + i * 28));

            ctx.fillStyle = '#E0F2FE';
            const tipLines = wrapText(`💡 本番の勝ち筋：${d.mbti.tip}`, W - 126, 'bold 19px "M PLUS Rounded 1c", sans-serif');
            tipLines.slice(0, 3).forEach((ln, i) => ctx.fillText(ln, 64, curY + 98 + i * 26));

            // フッター（個人情報ゼロ）
            const store = loadStore();
            ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
            ctx.fillRect(46, H - 118, W - 92, 72);
            ctx.strokeStyle = '#38BDF8';
            ctx.lineWidth = 2;
            ctx.strokeRect(46, H - 118, W - 92, 72);
            ctx.textAlign = 'center';
            ctx.fillStyle = '#BAE6FD';
            ctx.font = 'bold 18px "M PLUS Rounded 1c", sans-serif';
            ctx.fillText(`🔥 連続学習 ${store.streak.count}日 ／ 累計受験 ${store.history.length}回`, W / 2, H - 86);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = '900 18px "M PLUS Rounded 1c", sans-serif';
            ctx.fillText('高校「情報Ⅰ」2027 共通テスト予想模試', W / 2, H - 58);
            ctx.textAlign = 'left';
        };

        if (cfg.heroImg) {
            const img = new Image();
            img.onload = () => paint(img);
            img.onerror = () => paint(null);
            img.src = cfg.heroImg;
        } else {
            paint(null);
        }

        const dlBtn = $('boost-mbti-dl');
        if (dlBtn) {
            dlBtn.onclick = () => {
                if (cfg && cfg.sound) cfg.sound.playSuccess();
                const a = document.createElement('a');
                a.href = canvas.toDataURL('image/png');
                a.download = `joho1_2027_type_${cfg.volId}_${d.mbti.code}.png`;
                a.click();
            };
        }

        backdrop.classList.add('active');
    }

    // ===== リザルト画面：ブースト診断パネル一括描画（機能2・3・5・6・7・10） =====
    function renderResultBoostPanel(res) {
        if (!cfg || !res) return;
        const resultCard = document.querySelector('#screen-result .result-card');
        if (!resultCard) return;

        // 1. ストレージ記録（ストリーク・履歴・3部作最高点・やらかしバンク）
        const store = loadStore();
        updateStreak(store);

        const mbti = diagnoseMbti(res);
        const bell = calcBellStats(res.rate);
        const diseases = diagnoseDiseases(res.wrongQs);

        // やらかしバンク更新：誤答は登録、正解は撃破消去
        if (!store.wrongBank[cfg.volId]) store.wrongBank[cfg.volId] = {};
        const bank = store.wrongBank[cfg.volId];
        (res.details || []).forEach((d) => {
            if (d.isCorrect) {
                delete bank[d.q.id];
            } else {
                const prev = bank[d.q.id];
                bank[d.q.id] = {
                    qId: d.q.id,
                    label: d.q.label,
                    unit: d.q.unit,
                    count: (prev ? prev.count : 0) + 1,
                    lastWrongTs: Date.now()
                };
            }
        });

        // 履歴追加＆3部作最高スコア更新（ガチャやリベンジでも履歴に残す）
        const rec = {
            volId: cfg.volId,
            volShort: cfg.volShort,
            date: todayStr(),
            ts: Date.now(),
            mode: boostState.drillKind || cfg.state.mode,
            score: res.score,
            maxScore: res.maxScore,
            rate: res.rate,
            rank: res.rank,
            usedSec: res.usedSec,
            typeCode: mbti.code
        };
        store.history.push(rec);
        if (store.history.length > 30) store.history = store.history.slice(-30);

        const prevBest = store.bestByVol[cfg.volId];
        if (cfg.state.mode === 'full' || !prevBest || res.rate > prevBest.rate) {
            if (!prevBest || res.rate >= prevBest.rate || (cfg.state.mode === 'full' && prevBest.mode !== 'full')) {
                store.bestByVol[cfg.volId] = {
                    score: res.score,
                    maxScore: res.maxScore,
                    rate: res.rate,
                    rank: res.rank,
                    date: todayStr(),
                    mode: cfg.state.mode,
                    typeCode: mbti.code
                };
            }
        }
        saveStore(store);

        // 2. 自信度×正誤マトリクス＆まぐれ正解抽出（機能2）
        const luckyQs = [];
        const maybeOkQs = [];
        const sureOkQs = [];
        const overconfQs = [];
        (res.details || []).forEach((d) => {
            const c = boostState.confidences[d.q.id] || null;
            if (d.isCorrect) {
                if (c === 'guess') luckyQs.push(d);
                else if (c === 'maybe') maybeOkQs.push(d);
                else sureOkQs.push(d);
            } else {
                if (c === 'sure') overconfQs.push(d);
            }
        });

        boostState.lastDiag = { res, mbti, bell, diseases, luckyQs, maybeOkQs, sureOkQs, overconfQs };

        // 3. リザルト画面アクションバーへ「✨ 9:16 診断カードPNG」ボタンを追加
        const actBar = document.querySelector('#screen-result .res-action-bar');
        if (actBar && !$('btn-open-mbti-card')) {
            const mBtn = document.createElement('button');
            mBtn.type = 'button';
            mBtn.id = 'btn-open-mbti-card';
            mBtn.className = 'btn-act';
            mBtn.style.background = 'linear-gradient(135deg, #EC4899, #8B5CF6)';
            mBtn.style.color = '#FFFFFF';
            mBtn.textContent = '✨ 9:16 受験タイプ診断カードPNG';
            mBtn.addEventListener('click', openMbtiCardModal);
            const cramBtn = $('btn-open-cram');
            if (cramBtn) actBar.insertBefore(mBtn, cramBtn.nextSibling);
            else actBar.appendChild(mBtn);
        }

        // 4. リザルト本体スロットを確保
        let stack = $('boost-result-stack');
        if (!stack) {
            stack = document.createElement('div');
            stack.id = 'boost-result-stack';
            stack.className = 'boost-result-stack';
            const actBarRef = resultCard.querySelector('.res-action-bar');
            if (actBarRef) resultCard.insertBefore(stack, actBarRef);
            else resultCard.appendChild(stack);
        }

        // 機能3：ラップタイムHTML
        const secStatsList = Object.values(res.sectionStats || {});
        let maxOverSec = 0, maxOverName = '';
        const lapItemsHtml = secStatsList.map((st) => {
            const actual = boostState.lapSec[st.sec.id] || 0;
            const targetSec = (st.sec.targetMinutes || 15) * 60;
            const pct = Math.min(100, Math.round((actual / Math.max(1, targetSec)) * 100));
            const diffSec = actual - targetSec;
            if (diffSec > maxOverSec) {
                maxOverSec = diffSec;
                maxOverName = st.sec.shortTitle;
            }
            const statusTxt = diffSec > 90
                ? `+${Math.round(diffSec / 60)}分オーバー`
                : (actual > 0 ? '理想ペース内' : '滞在記録なし');
            return `
                <div class="lap-item">
                    <div class="lap-top">
                        <span>${escapeHtml(st.sec.shortTitle)}（目安 ${st.sec.targetMinutes || 15}分）</span>
                        <span>実測 ${formatMMSS(actual)} ／ ${statusTxt}</span>
                    </div>
                    <div class="lap-track">
                        <div class="lap-fill ${diffSec > 90 ? 'over' : ''}" style="width:${Math.max(4, pct)}%"></div>
                    </div>
                </div>
            `;
        }).join('');

        const paceMsg = maxOverSec > 120
            ? `🐧「${maxOverName}で目安より約${Math.round(maxOverSec / 60)}分オーバーしたペン！迷った問は🚩で飛ばして先に取れる点を回収する作戦が効くワン！」`
            : '🐧「各大問とも理想ペース内でさばけているペン！本番でもこの時計感覚をキープすれば見直しタイムまで作れるワン！」';

        // 機能2：まぐれ正解HTML
        const combinedIds = Array.from(new Set([
            ...res.wrongQs.map((x) => x.q.id),
            ...luckyQs.map((x) => x.q.id)
        ]));
        const luckyDetailHtml = luckyQs.length > 0 ? `
            <div class="lucky-list">
                ${luckyQs.map((d) => `<span class="lucky-chip">🎲 ${escapeHtml(d.sec.shortTitle)}【${escapeHtml(d.q.label)}】${escapeHtml(d.q.unit)}</span>`).join('')}
            </div>
            <button type="button" id="btn-retry-wrong-lucky" class="boost-btn-revenge" style="align-self:flex-start;">
                🔥 不正解＋まぐれ正解をまとめて再特訓（${combinedIds.length}問）
            </button>
        ` : `<p class="mbti-desc">🎲 勘によるまぐれ正解は 0問！自信度マーク（◎/△/🎲）を付けながら解くと、本番で落ちやすい「危うい正解」をあぶり出せます。</p>`;

        // 機能5：やらかし病名HTML
        const diseaseHtml = diseases.length > 0
            ? diseases.map((item) => `
                <div class="disease-item">
                    <div class="disease-title">🤒 ${escapeHtml(item.rule.name)}（${item.count}問：${item.labels.slice(0, 4).join(' ')}）</div>
                    <div class="disease-rx">${escapeHtml(item.rule.rx)}</div>
                </div>
            `).join('')
            : `
                <div class="disease-item healthy">
                    <div class="disease-title">✨ 異常なし（健康体・本番無双ステータス！）</div>
                    <div class="disease-rx">全問ノーミスでやらかし病ゼロ！この調子で他回の予想模試も完全制覇しよう！</div>
                </div>
            `;

        // 機能7：次目標メッセージ
        const nextGoalHtml = bell.nextGoal
            ? `🎯 あと <strong>+${bell.nextGoal.needPts}点（約${bell.nextGoal.needQs}問）</strong> で 2026年基準 <strong>上位 ${bell.nextGoal.pct}% ライン（${bell.nextGoal.reqScore}点）</strong> を突破！`
            : '👑 2026年本試験基準で <strong>全国トップ2%圏内（神領域）</strong> に到達しています！';

        const guideResBannerHtml = boostState.guideUsed ? `
            <div class="boost-guide-res-banner" id="boost-guide-res-banner">
                🐣 <strong>初心者並走ガイド付きで完走お疲れさま！</strong>（ヒント活用：${boostState.guideHintClicks}回 ／ 50:50アシスト：${boostState.guide5050Clicks}回）<br>
                まずは「どこを見て・どう考えるか」の型を掴むのが一番大事！次はガイドOFFの本番モードで自分の実力を試してみよう！（※Classroom提出用の「あいことば」はそのまま提出できます。上位バッジ★/👑は本番自力クリアで解放！）
            </div>
        ` : '';

        stack.innerHTML = `
            ${guideResBannerHtml}
            <div class="boost-res-grid-2">
                <!-- 機能6：MBTI風 受験スタイル診断 -->
                <div class="boost-card hot" id="boost-mbti-card">
                    <h4>✨ 情報Ⅰ 受験スタイル診断（8タイプ）</h4>
                    <div class="mbti-head-row">
                        <div class="mbti-avatar"><canvas id="boost-mbti-px-cv" width="44" height="44" style="image-rendering:pixelated;display:block;"></canvas></div>
                        <div>
                            <span class="mbti-code">${mbti.code}</span>
                            <div class="mbti-name">${escapeHtml(mbti.name)}</div>
                        </div>
                    </div>
                    <p class="mbti-desc">${escapeHtml(mbti.desc)}</p>
                    <div class="mbti-tip">💡 本番の勝ち筋：${escapeHtml(mbti.tip)}</div>
                    <button type="button" id="btn-open-mbti-inline" class="btn-mbti-png">📱 9:16 診断カードPNGを作成・保存</button>
                </div>

                <!-- 機能7：全国分布ベルカーブ＆現在地 -->
                <div class="boost-card gold" id="boost-bell-card">
                    <h4>📈 もし今日が本番だったら？全国分布ベルカーブ</h4>
                    <div class="bell-kpi-row">
                        <div class="bell-kpi">
                            <div class="bell-kpi-lbl">2026基準 推定上位</div>
                            <div class="bell-kpi-val">上位 ${bell.top26.toFixed(1)}%</div>
                        </div>
                        <div class="bell-kpi">
                            <div class="bell-kpi-lbl">2026基準 偏差値目安</div>
                            <div class="bell-kpi-val">${bell.dev26.toFixed(1)}</div>
                        </div>
                        <div class="bell-kpi">
                            <div class="bell-kpi-lbl">2025基準 推定上位</div>
                            <div class="bell-kpi-val">上位 ${bell.top25.toFixed(1)}%</div>
                        </div>
                    </div>
                    ${buildBellCurveSvg(bell)}
                    <div class="bell-next-goal">${nextGoalHtml}</div>
                    <p class="bell-footnote">※ 本模試の正答率と過去本試験公表平均点からの学習用シミュレーション目安です。</p>
                </div>
            </div>

            <div class="boost-res-grid-2">
                <!-- 機能3：大問別ラップタイム＆ペースメーカー -->
                <div class="boost-card" id="boost-lap-card">
                    <h4>⏱️ 大問別ラップタイム ＆ ペースメーカー診断</h4>
                    <div class="lap-list">${lapItemsHtml}</div>
                    <div class="mbti-tip">${escapeHtml(paceMsg)}</div>
                    ${buildPaceCoachBoxHtml(res)}
                </div>

                <!-- 機能5：やらかし病名診断 -->
                <div class="boost-card hot" id="boost-disease-card">
                    <h4>🩺 ミスの癖を直撃！「やらかし病名」診断カルテ</h4>
                    <div class="disease-list">${diseaseHtml}</div>
                </div>
            </div>

            <!-- 機能2：自信度＆まぐれ正解あぶり出しカルテ -->
            <div class="boost-card gold" id="boost-lucky-card">
                <h4>🎯 自信度 × 正誤マトリクス ＆ 「まぐれ正解」あぶり出しカルテ</h4>
                <div class="conf-matrix-row">
                    <div class="conf-stat-box">
                        <div class="conf-stat-num">${sureOkQs.length}</div>
                        <div class="conf-stat-lbl">💎 実力正解 (◎/通常)</div>
                    </div>
                    <div class="conf-stat-box">
                        <div class="conf-stat-num">${maybeOkQs.length}</div>
                        <div class="conf-stat-lbl">🤔 迷い正解 (△)</div>
                    </div>
                    <div class="conf-stat-box lucky">
                        <div class="conf-stat-num">${luckyQs.length}</div>
                        <div class="conf-stat-lbl">⚠️ まぐれ正解 (🎲)</div>
                    </div>
                    <div class="conf-stat-box overconf">
                        <div class="conf-stat-num">${overconfQs.length}</div>
                        <div class="conf-stat-lbl">💥 確信ミス (◎で×)</div>
                    </div>
                </div>
                ${luckyDetailHtml}
            </div>
            ${buildResultMoyaBannerHtml()}
            <div class="boost-card purple" id="boost-miss-strategy-card"></div>
            ${buildPrescriptionCardHtml(res, 'res')}
            ${buildChapterRadarCardHtml(false)}
        `;

        refreshMissStrategyCard(res);
        bindPrescriptionEvents(stack);

        const resMoyaBtn = $('btn-start-moya-drill-res');
        if (resMoyaBtn) resMoyaBtn.addEventListener('click', startMoyaDrill);

        const mbtiInlineBtn = $('btn-open-mbti-inline');
        if (mbtiInlineBtn) mbtiInlineBtn.addEventListener('click', openMbtiCardModal);

        const mbtiCv = $('boost-mbti-px-cv');
        if (mbtiCv) {
            const mctx = mbtiCv.getContext('2d');
            if (mctx) {
                mctx.clearRect(0, 0, mbtiCv.width, mbtiCv.height);
                drawMbtiPixelOn2d(mctx, mbti.icon, 22, 22, 36);
            }
        }

        const luckyRetryBtn = $('btn-retry-wrong-lucky');
        if (luckyRetryBtn && combinedIds.length > 0) {
            luckyRetryBtn.addEventListener('click', () => {
                const secIds = Array.from(new Set([
                    ...res.wrongQs.map((x) => x.sec.id),
                    ...luckyQs.map((x) => x.sec.id)
                ]));
                boostState.drillKind = 'lucky_wrong';
                cfg.startExam('drill', secIds, Math.max(300, combinedIds.length * 90), combinedIds);
                const badge = $('exam-mode-badge');
                if (badge) badge.textContent = `🎯 不正解＋まぐれ正解 再特訓（${combinedIds.length}問）`;
            });
        }

        // タイトル画面ハブも最新化しておく
        boostState.drillKind = null;
        renderTitleHub();
    }

    // ===== 詳細解説アイテムへ自信度タグを返す =====
    function getDetailConfidenceBadgeHtml(d) {
        const c = boostState.confidences[d.q.id];
        if (!c) return '';
        if (d.isCorrect && c === 'guess') {
            return '<span class="detail-conf-tag lucky">🎲 まぐれ正解（要復習！）</span>';
        }
        if (!d.isCorrect && c === 'sure') {
            return '<span class="detail-conf-tag overconf">◎ 確信ミス（思い込み注意！）</span>';
        }
        const map = { sure: '◎ 確信', maybe: '△ 迷い', guess: '🎲 勘' };
        return `<span class="detail-conf-tag">${map[c]}</span>`;
    }

    // ===== F-ZERO風 LAP＆スピードメーター更新 =====
    function updateFzeroHud(secId) {
        if (!cfg) return;
        const lapEl = $('fz-lap-val');
        const spdEl = $('fz-speed-val');
        const fillEl = $('fz-power-fill');
        const pctEl = $('fz-pct-val');
        if (!lapEl && !spdEl) return;

        const secOrder = ['sec1', 'sec2', 'sec3', 'sec3b', 'sec4'];
        const curSec = secId || (cfg.state && cfg.state.currentSecId) || 'sec1';
        const lapNum = curSec === 'sec1' ? 1 : curSec === 'sec2' ? 2 : (curSec === 'sec3' || curSec === 'sec3b') ? 3 : 4;
        if (lapEl) lapEl.textContent = `🏎️ LAP ${lapNum}/4`;

        let done = 0;
        let total = 1;
        if (cfg.getAllActiveQuestions && cfg.isQuestionAnswered) {
            const list = cfg.getAllActiveQuestions();
            total = Math.max(1, list.length);
            list.forEach(({ q }) => { if (cfg.isQuestionAnswered(q)) done++; });
        }
        const pct = Math.round((done / total) * 100);
        if (fillEl) fillEl.style.width = `${pct}%`;
        if (pctEl) pctEl.textContent = `${pct}%`;

        const totalSec = Object.values(boostState.lapSec || {}).reduce((a, b) => a + b, 0);
        const qPerMin = totalSec > 15 ? (done / (totalSec / 60)) : (done * 0.8);
        const kmh = Math.min(999, Math.max(240, Math.round(320 + qPerMin * 260)));
        if (spdEl) {
            spdEl.textContent = kmh >= 680 ? `🔥 BOOST ${kmh} km/h` : `⚡ ${kmh} km/h`;
            spdEl.classList.toggle('boost', kmh >= 680);
        }
    }

    // ===== 💾 別PC・スマホ引き継ぎ（予想模試3部作 共通セーブ） =====
    let mockTransfer = null;
    const CHAR_KEYS = ['penguin', 'banana', 'shiba', 'hamster', 'nasu', 'takoyaki'];

    function packMockStoreCompact(st) {
        const charIdx = Math.max(0, CHAR_KEYS.indexOf(st.favChar || 'penguin'));
        const hist = (Array.isArray(st.history) ? st.history : []).slice(-6).map(h => [
            h.volId || 'vol1',
            Number(h.score) || 0,
            Number(h.maxScore) || 100,
            Number(h.rate) || 0,
            String(h.date || '').replace(/-/g, ''),
            h.mbti || 'G-RISER'
        ]);
        const wbEntries = Object.entries(st.wrongBank || {})
            .sort((a, b) => (Number(b[1] && b[1].lastWrongAt) || 0) - (Number(a[1] && a[1].lastWrongAt) || 0))
            .slice(0, 14)
            .map(([k, v]) => [k, Number(v && v.count) || 1, (v && v.volId) || 'vol1', (v && v.qId) || k]);
        const compact = {
            f: charIdx,
            c: st.cheerEnabled ? 1 : 0,
            s: [
                Number(st.streak && st.streak.count) || 0,
                String((st.streak && st.streak.lastDate) || '').replace(/-/g, ''),
                Number(st.streak && st.streak.best) || 0
            ],
            b: st.bestByVol || {},
            h: hist,
            w: wbEntries
        };
        return window.LegoTransfer.utf8Bytes(JSON.stringify(compact));
    }

    function unpackMockStoreCompact(bytes) {
        const obj = JSON.parse(window.LegoTransfer.utf8Decode(bytes));
        const fmtDate = (d) => (d && d.length === 8) ? `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}` : '';
        const history = Array.isArray(obj.h) ? obj.h.map(h => ({
            volId: h[0] || 'vol1',
            score: Number(h[1]) || 0,
            maxScore: Number(h[2]) || 100,
            rate: Number(h[3]) || 0,
            date: fmtDate(h[4]),
            mbti: h[5] || 'G-RISER'
        })) : [];
        const wrongBank = {};
        (Array.isArray(obj.w) ? obj.w : []).forEach(w => {
            wrongBank[w[0]] = {
                count: Number(w[1]) || 1,
                volId: w[2] || 'vol1',
                qId: w[3] || w[0],
                lastWrongAt: Date.now()
            };
        });
        return {
            version: 1,
            favChar: CHAR_KEYS[obj.f] || 'penguin',
            cheerEnabled: Boolean(obj.c),
            streak: {
                count: Number(obj.s && obj.s[0]) || 0,
                lastDate: fmtDate(obj.s && obj.s[1]),
                best: Number(obj.s && obj.s[2]) || 0
            },
            bestByVol: obj.b && typeof obj.b === 'object' ? obj.b : {},
            history,
            wrongBank
        };
    }

    function initMockTransfer() {
        if (typeof window.LegoTransfer === 'undefined') return;
        const hdr = document.querySelector('.header-actions');
        if (hdr && !document.getElementById('btn-mock-transfer')) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.id = 'btn-mock-transfer';
            btn.className = 'btn-tool';
            btn.style.borderColor = '#38BDF8';
            btn.style.color = '#BAE6FD';
            btn.textContent = '💾 引き継ぎ';
            btn.addEventListener('click', () => mockTransfer && mockTransfer.open());
            hdr.insertBefore(btn, hdr.firstChild);
        }
        mockTransfer = window.LegoTransfer.create({
            appTag: 'M',
            sound: cfg && cfg.sound,
            getCurrentSummary() {
                const st = loadStore();
                const vols = Object.keys(st.bestByVol || {}).length;
                const rev = Object.keys(st.wrongBank || {}).length;
                return `連続学習 <strong>${st.streak.count || 0}日🔥</strong> ｜ 記録済み模試 <strong>${vols}回分</strong> ｜ リベンジ対象 <strong>${rev}問</strong>`;
            },
            exportBytes() {
                return packMockStoreCompact(loadStore());
            },
            describePayload(bytes) {
                const inc = unpackMockStoreCompact(bytes);
                const bestStr = Object.entries(inc.bestByVol || {}).map(([k, v]) => `${k}: ${v}点`).join(' / ') || '記録なし';
                return `🔥 連続ストリーク：<strong>${inc.streak.count}日（最長 ${inc.streak.best}日）</strong><br>📊 模試ベスト：<strong>${escapeHtml(bestStr)}</strong> ／ リベンジ対象 <strong>${Object.keys(inc.wrongBank || {}).length}問</strong>`;
            },
            importBytes(bytes, mode) {
                const inc = unpackMockStoreCompact(bytes);
                if (mode === 'overwrite') {
                    saveStore(inc);
                    return `（ストリーク ${inc.streak.count}日・履歴 ${inc.history.length}件）`;
                }
                const cur = loadStore();
                const mergedBest = Object.assign({}, cur.bestByVol || {});
                Object.entries(inc.bestByVol || {}).forEach(([k, v]) => {
                    mergedBest[k] = Math.max(Number(mergedBest[k]) || 0, Number(v) || 0);
                });
                const mergedWb = Object.assign({}, cur.wrongBank || {});
                Object.entries(inc.wrongBank || {}).forEach(([k, v]) => {
                    if (!mergedWb[k]) mergedWb[k] = v;
                    else mergedWb[k].count = Math.max(Number(mergedWb[k].count) || 1, Number(v.count) || 1);
                });
                const mergedStreak = {
                    count: (inc.streak.lastDate || '') >= (cur.streak.lastDate || '')
                        ? Math.max(inc.streak.count || 0, cur.streak.count || 0)
                        : (cur.streak.count || 0),
                    lastDate: (inc.streak.lastDate || '') >= (cur.streak.lastDate || '') ? inc.streak.lastDate : cur.streak.lastDate,
                    best: Math.max(cur.streak.best || 0, inc.streak.best || 0)
                };
                const seenH = new Set();
                const mergedHist = [...(cur.history || []), ...(inc.history || [])].filter(h => {
                    const key = `${h.volId}_${h.date}_${h.score}_${h.maxScore}`;
                    if (seenH.has(key)) return false;
                    seenH.add(key);
                    return true;
                }).slice(-12);
                saveStore({
                    version: 1,
                    favChar: inc.favChar || cur.favChar || 'penguin',
                    cheerEnabled: cur.cheerEnabled,
                    streak: mergedStreak,
                    bestByVol: mergedBest,
                    history: mergedHist,
                    wrongBank: mergedWb
                });
                return `（ストリーク ${mergedStreak.count}日・ベスト ${Object.keys(mergedBest).length}回分を合体！）`;
            },
            onAfterImport() {
                renderTitleHub();
                syncCheerExamBtn();
            }
        });
    }

    // ========================================================================
    // 🎓 「理解しながら解ける」6大アップグレード（v2.0）
    //  1. 1問ずつ集中ナビ ＆ 本文自動リンク
    //  2. 空欄リアルタイム仮はめ込み ＆ DNCL「1行かんたん日本語訳」トグル
    //  3. 本文インライン「情報Ⅰ用語ふりがなポップアップ」
    //  4. 赤ペン解説の「3段構造化 ＆ 誤答ワナ診断」
    //  5. 設問連動「公式＆計算アシスト」ワンタップ呼び出し
    //  6. 「わかった！／まだモヤる」納得チェック ＆ モヤモヤ撃破ドリル
    // ========================================================================

    const GLOSSARY_TERMS_RAW = [
        ['ソーシャルエンジニアリング', '技術的な穴ではなく、電話・なりすまし・うっかりミスなど「人の心理や隙」を突いてパスワード等を盗む手口。'],
        ['ルーティングループ', 'ルータの転送設定ミスでパケットがA→B→Aのように同じ場所を回り続け、目的地に届かなくなる現象。'],
        ['トランザクション', '口座振替の「引出＋入金」など、途中で失敗したら全部やり直す（不可分な）ひとまとまりのDB処理。'],
        ['ユニバーサルデザイン', '年齢・言語・障害の有無にかかわらず、最初からできるだけ多くの人が使いやすいよう設計する考え方。'],
        ['要配慮個人情報', '病歴・信条・人種など不当な差別につながり得る個人情報。原則として取得前に本人の同意が必須。'],
        ['匿名加工情報', '特定の個人を識別できず、元の個人情報へ復元もできないよう加工された統計・利活用向けデータ。'],
        ['デジタル署名', '送信者が「自分の秘密鍵」で作り、受信者が「送信者の公開鍵」で本人確認＆改ざん検知する仕組み。'],
        ['ハイブリッド暗号', '本文は高速な「共通鍵暗号」で暗号化し、その共通鍵の受け渡しだけ安全な「公開鍵暗号」を使う併用方式。'],
        ['接頭語条件', 'どの文字の符号語も、別の文字の符号語の先頭部分にならないルール。区切りなしで一意に復号できる。'],
        ['ランレングス', '同じ文字や色の連続を「文字＋回数」で短く表す可逆圧縮（連長圧縮）。FAXや単純な画像に強い。'],
        ['ハフマン符号化', '出現回数が多い文字ほど短いビット、少ない文字ほど長いビットを割り当てる可逆圧縮方式。'],
        ['推移関数従属', '主キー → A → B のように、非キー項目を経由して別項目が決まる依存関係。第3正規化で表を分ける対象。'],
        ['更新時異常', '同じデータが複数行に重複しているため、1か所だけ修正して残りを見落とし矛盾が起きるDBトラブル。'],
        ['二要素認証', '「知識（パスワード）」「所持（スマホ）」「生体（指紋）」の3要素から異なる2種類を組み合わせる認証。'],
        ['オプトアウト', '本人の事前同意なしで個人情報を第三者提供する際、本人の求めがあれば停止できる仕組み（要配慮は不可）。'],
        ['多重共線性', '重回帰分析で説明変数どうしの相関が強すぎて、各変数の係数が不安定になり解釈しづらくなる現象。'],
        ['シンプソンのパラドックス', '全体で見るとある傾向なのに、グループ（層）別に見ると傾向が逆転する現象。層別確認が必須。'],
        ['残差プロット', '横軸に予測値やx、縦軸に「残差（実測−推定）」を描いた図。0の線付近に均等に散るほど当てはまりが良い。'],
        ['モンテカルロ法', '乱数（ランダムな点）を大量に発生させて面積や確率を近似的に求めるシミュレーション手法。'],
        ['大数の法則', 'サイコロや試行の回数を増やすほど、実際の出現割合が理論上の確率に近づいていく法則。'],
        ['ド・モルガンの法則', '「NOT(A AND B) = (NOT A) OR (NOT B)」など、否定のバーを切るとANDとORが入れ替わる法則。'],
        ['バブルソート', '隣り合う2要素を比較し、逆順なら入れ替える操作を繰り返して整列するアルゴリズム。'],
        ['挿入ソート', '先頭側の整列済み部分に、次の1要素を正しい位置へ差し込んでいく整列アルゴリズム。'],
        ['選択ソート', '未整列部分から最小（または最大）値を探し出し、先頭要素と交換していく整列アルゴリズム。'],
        ['排他制御', '複数のユーザーが同じ在庫データを同時更新して二重販売等が起きないよう、一時的にロックをかける仕組み。'],
        ['可逆圧縮', '圧縮したデータを展開すると、元のデータと1ビットも違わず完全に復元できる圧縮方式。'],
        ['非可逆圧縮', '人が気づきにくい細部（高周波成分など）を間引いて大きく縮める方式。元の状態には完全に戻らない。'],
        ['公衆送信', 'Webサイト公開や動画投稿など、不特定多数の人が受信できる状態にすること（非営利でも無断はNG）。'],
        ['マルウェア', 'ウイルス・ワーム・ランサムウェア・スパイウェアなど、悪意を持って作られた不正ソフトウェアの総称。'],
        ['帰無仮説', '仮説検定で「差がない・効果がない」と仮に置く出発点の仮説。p値が有意水準未満なら棄却する。'],
        ['有意水準', '「偶然にしては珍しすぎる」と判断する確率のボーダーライン（共通テストでは主に5%＝0.05）。'],
        ['交絡因子', '見かけ上相関のある2変数（XとY）の両方に影響を与え、擬似相関を生み出す「第3の隠れた要因」。'],
        ['擬似相関', '直接の因果関係がないのに、交絡因子などのせいで2変数に強い相関があるように見えてしまう現象。'],
        ['線形探索', '配列の先頭から1つずつ順番に目的の値を探す方法。整列不要だがデータ数に比例して遅くなる。'],
        ['二分探索', '昇順・降順に整列済みの配列で、中央と比較して探索範囲を半分ずつ削る高速な探索方法。'],
        ['移動平均', '前後数日分の平均を順に計算して短期のギザギザ（ノイズ）をならし、長期トレンドを見やすくする手法。'],
        ['決定係数', '回帰モデルがデータのばらつきをどれだけ説明できているかを示す指標（0〜1、1に近いほど当てはまり良）。'],
        ['標準偏差', 'データが平均値からどれくらい散らばっているかを示す数値。大きいほどばらつきが大きい。'],
        ['待ち行列', '窓口に順番待ちする客の流れをモデル化したもの。到着間隔とサービス時間の関係で待ち時間が決まる。'],
        ['絶対参照', '表計算ソフトで数式をコピーしても参照先がズレないよう、列・行の前に「＄」を付けて固定する指定。'],
        ['外部キー', '別の表の主キーを参照し、リレーショナルデータベースで表と表を関連付けるための列。'],
        ['正規化', '重複や更新漏れを防ぐため、一定のルールに従って1つの大きな表を複数の小さな表へ分割整理すること。'],
        ['著作権', 'イラスト・文章・音楽・プログラムなどの創作物を保護する権利。届出不要で創作した瞬間に発生する。'],
        ['肖像権', '自分の顔や姿を無断で撮影・公開されないよう主張できる人格的な権利。公道でも鮮明な公開は要注意。'],
        ['情報落ち', 'とても大きな数と極小の数を足し算したとき、小さい側の値が桁あふれで無視されて消えてしまう誤差。'],
        ['丸め誤差', '0.1を2進数の無限小数で表すときなど、桁数の上限で切り捨て・四捨五入して生じる小さな誤差。'],
        ['桁落ち', 'ほぼ等しい2つの浮動小数点数を引き算したとき、有効数字が大きく減ってしまう計算誤差。'],
        ['標本化', 'アナログ波形を一定の時間間隔で区切り、離散的な点として取り出す処理（デジタル化の第1段階）。'],
        ['量子化', '標本化したアナログ値を、用意した段階（ビット数）の整数値へ丸める処理（デジタル化の第2段階）。'],
        ['符号化', '量子化した数値を0と1の2進数ビット列へ変換して記録する処理（デジタル化の第3段階）。'],
        ['2の補数', '2進数で負の数を表す定番方式。全ビットを反転（0⇔1）して最後に+1すると作れる。'],
        ['サブネット', '大きなネットワークを分割した区画。IPとサブネットマスクをAND演算して同じネットワークか判定する。'],
        ['パリティ', 'データ列の1の個数が偶数（または奇数）になるよう検査ビットを1bit付け、1ビット誤りを検出する仕組み。'],
        ['認証局', '公開鍵が本当に正当な運営者のものかをデジタル証明書で保証する信頼された第三者機関（CA）。'],
        ['公開鍵', '誰に配布しても安全なペアの片割れ。「暗号化」や「署名の検証」に使われる。'],
        ['秘密鍵', '本人だけが厳重に管理するペアの片割れ。「暗号文の復号」や「署名の作成」に使われる。'],
        ['ハッシュ', '任意のデータから固定長の要約値（ハッシュ値）を作る一方向計算。元の文には戻せず改ざん検知に使う。'],
        ['二峰性', 'ヒストグラムで山が2つ見える分布。異なる集団が混ざっているサインで、箱ひげ図からは見抜けない。'],
        ['外れ値', '他のデータから極端に離れた1点。平均値や相関係数を大きく歪めるため散布図で必ず確認する。'],
        ['主キー', '表の各行を1つに特定する列。重複なし＆空欄（NULL）なしが絶対ルール。'],
        ['引用', '自分の文章が「主」・他人の文章が「従」であり、明確に区別し出所を明示すれば許諾なく使える著作権例外。'],
        ['外挿', '観測データの範囲を大きく超えた領域まで回帰直線などを延長して予測すること（精度低下に注意）。'],
        ['残差', '「実測値 − 推定値（予測値）」の差。プラスなら予測より上振れ、マイナスなら下振れ。'],
        ['UTF-8', '世界の文字を1〜4バイトの可変長で表す標準的な文字コード。英数字は1B、日本語の多くは3B。'],
        ['DHCP', 'ネットワークに接続した端末へIPアドレスやゲートウェイ等を自動で割り当てる仕組み。'],
        ['GROUP BY', 'SQLで指定した列の値が同じ行をグループ化し、合計・平均・件数などを集計する句。'],
        ['JOIN', 'SQLで主キーや外部キーを条件にして2つの表を横に結合する命令。'],
        ['DNS', 'ドメイン名（例：example.com）とIPアドレスを相互に変換するインターネットの電話帳。'],
        ['NAT', 'プライベートIPアドレスとグローバルIPアドレスをルータで相互変換する技術。'],
        ['TTL', 'パケットの生存時間（経由できるルータ上限）。ループによる無限循環を防ぎ0で破棄される。'],
        ['SQL', 'リレーショナルデータベースからデータの検索・抽出・集計・更新を行うための標準言語。']
    ].sort((a, b) => b[0].length - a[0].length);

    const GLOSSARY_MAP = {};
    GLOSSARY_TERMS_RAW.forEach(([k, v]) => { GLOSSARY_MAP[k] = v; });

    function secIdToToraTab(secId) {
        if (!secId) return 0;
        if (secId === 'sec1') return 0;
        if (secId === 'sec2') return 1;
        if (secId.startsWith('sec3')) return 2;
        if (secId === 'sec4') return 3;
        return 0;
    }

    const CALC_ASSIST_RULES = [
        { keys: ['音声', 'PCM', '標本化', '量子化', '録音'], title: 'PCM音声データ量の公式', formula: 'データ量(B) = 標本化(Hz) × 量子化(bit) × ch × 秒 ÷ 8', tip: '最後に「bitかByteか（÷8）」と「1KB=1000か1024か」を確認！' },
        { keys: ['動画', 'フレーム', 'fps'], title: '動画データ量の公式', formula: '1枚分(B) = 横×縦×色bit÷8 ／ 全体 = 1枚分 × fps × 秒', tip: '圧縮率（例：1/10）があれば最後に掛ける。' },
        { keys: ['画像', '画素', 'ピクセル', '解像度'], title: '画像データ量の公式', formula: 'データ量(B) = 横画素 × 縦画素 × 1画素bit ÷ 8', tip: 'フルカラー24bitは1画素あたり3Byte。' },
        { keys: ['ハフマン'], title: 'ハフマン符号の総ビット数', formula: '総bit = Σ(各文字の符号長 × 出現回数)', tip: '比較相手の固定長は 2^k >= 種類数 を満たす最小の k bit。' },
        { keys: ['圧縮率', 'ランレングス', '連長'], title: '圧縮率の公式', formula: '圧縮率 = 圧縮後のデータ量 ÷ 圧縮前のデータ量', tip: '「削減率」を聞かれたら 1 − 圧縮率！読み違いに注意。' },
        { keys: ['UTF-8', '文字コード'], title: 'UTF-8 3バイト復号の型', formula: '1110xxxx 10xxxxxx 10xxxxxx → xを16bit連結 → 4bitずつ16進', tip: '先頭制御ビット（1110 / 10 / 10）を除いた x だけ取り出す。' },
        { keys: ['補数', '2進', '16進'], title: '2の補数・基数変換の型', formula: '2の補数 = 全ビット反転 + 1 ／ 2進4桁 = 16進1桁', tip: '8bitなら重み 128, 64, 32, 16, 8, 4, 2, 1。' },
        { keys: ['サブネット', 'IPv4'], title: 'サブネット計算の型', formula: 'ネットワーク部 = IPアドレス AND サブネットマスク', tip: 'ホスト部の「全0＝NWアドレス」「全1＝ブロードキャスト」。' },
        { keys: ['パリティ'], title: '偶数パリティ検算の型', formula: '各行・各列の「1の個数」が偶数になるよう確認', tip: 'エラー行とエラー列が交わる1マスが反転したビット！' },
        { keys: ['待ち行列', '窓口'], title: '待ち行列シミュレーションの型', formula: '開始 = max(到着, 前客の終了) ／ 待ち = 開始 − 到着', tip: '1行ずつ表に時刻を埋めて検算するのが最確実。' },
        { keys: ['リボ', '利息', '複利', '残高'], title: '利率・返済計算の型', formula: '今月利息 = 前月残高 × 年利 ÷ 12 ／ 新残高 = 前月残高 + 利息 − 返済額', tip: '元利均等か元金定額か、表の定義を確認しよう。' },
        { keys: ['モンテカルロ'], title: 'モンテカルロ法 π近似', formula: 'π ≈ 4 × (四分円内の点数 ÷ 全試行点数)', tip: '四分円の判定条件は x*x + y*y <= 1。' },
        { keys: ['二分探索'], title: '二分探索の計算回数', formula: 'mid = (left + right) ÷ 2（切り捨て） ／ 最大回数 ≈ ceil(log2(n+1))', tip: 'n=1000なら 2^10=1024 なので最大10回程度！' },
        { keys: ['バブル', '選択', '挿入', '比較回数'], title: 'ソート比較回数の基本', formula: '全比較回数 = n × (n - 1) ÷ 2', tip: '早期終了フラグ付きバブルは整列済みなら n-1 回で終了。' },
        { keys: ['移動平均'], title: '移動平均の公式', formula: 'k日移動平均 = 連続k日分の合計 ÷ k', tip: '幅kを広げると滑らかになるが両端の欠落が増える。' },
        { keys: ['残差'], title: '残差の公式', formula: '残差 = 実測値 − 推定値（回帰値）', tip: '0より上なら上振れ、±3σを超えたら外れ値候補。' },
        { keys: ['帯グラフ', '割合', '構成比'], title: '帯グラフの実数検算', formula: '実数 = そのグループの母数（合計人数） × 割合(%) ÷ 100', tip: '割合が高くても母数が少なければ実数は小さくなる！' },
        { keys: ['偏差値', '標準化'], title: '標準化・偏差値の公式', formula: 'z = (値 − 平均) ÷ 標準偏差 ／ 偏差値 = 50 + 10 × z', tip: '平均ぴったりなら z=0、偏差値50。' },
        { keys: ['仮説検定', 'p値', '有意水準'], title: '仮説検定の判定ルール', formula: 'p値 < 有意水準(例:0.05) → 帰無仮説を棄却（差がある）', tip: 'p値が大きいときは「棄却できない」（差があると言えない）。' }
    ];

    function findCalcAssistFormula(q) {
        const hay = `${q.unit || ''} ${q.prompt || ''}`;
        for (const r of CALC_ASSIST_RULES) {
            if (r.keys.some((k) => hay.includes(k))) return r;
        }
        return null;
    }

    function translateDnclLine(rawText) {
        const t = rawText.replace(/^\s*\d+\s*/, '').trim();
        if (!t || t.startsWith('#')) return t.startsWith('#') ? 'メモ行' : '';
        if (/^関数\s+([A-Za-z0-9_]+)\(([^)]*)\)\s*を定義/.test(t)) return '処理のまとまり（関数）を定義';
        if (/繰り返しを抜ける/.test(t)) return '条件を満たしたのでループを強制終了（break）';
        if (/そうでなくもし/.test(t)) return '前の条件が外れて、次の条件に合うなら';
        if (/そうでなければ/.test(t)) return 'どの条件にも合わなければ';
        if (/もし.*ならば/.test(t)) return 'この条件が成り立つときだけ実行';
        if (/から\s*n\s*-\s*2\s*まで/.test(t)) return '隣と比べるため最後の1つ手前まで反復';
        if (/から\s*n\s*-\s*1\s*まで/.test(t)) return '配列の先頭から末尾まで全部チェック';
        if (/の間繰り返す/.test(t)) return '条件が成り立つあいだずっと反復（無限ループ注意）';
        if (/繰り返す/.test(t)) return '回数を決めてループ実行';
        if (/を返す/.test(t)) return '計算結果を呼び出し元へ戻す';
        if (/表示する\(/.test(t)) return '結果を画面に出力して確認';
        if (/要素数\(/.test(t)) return '配列にいくつ要素が入っているか取得';
        if (/÷\s*2/.test(t)) return '2で割った商（切り捨て）で中央などを計算';
        if (/tmp/.test(t)) return '上書きで消えないよう値を一時退避（交換テクニック）';
        if (/Copy/.test(t)) return '元の配列を壊さないよう複製側を読み書き';
        if (/=\s*[A-Za-z0-9_]+\s*\+\s*1\b/.test(t)) return 'カウンターを1つ増やす';
        if (/=\s*[A-Za-z0-9_]+\s*-\s*1\b/.test(t)) return '値を1つ減らす';
        if (/%/.test(t)) return '割り算の「余り」を計算';
        if (/\[[a-z]+\]\[[a-z]+\]/.test(t)) return '2次元配列（表）の行と列を参照';
        if (/=\s*0\b/.test(t)) return '変数を0で初期化（スタート準備）';
        if (/=\s*-1\b/.test(t)) return '「まだ見つかっていない」印として-1を代入';
        return '';
    }

    function applyDnclRuby(secId) {
        const content = $('passage-content');
        if (!content) return;
        content.querySelectorAll('.dncl-jp-note').forEach((n) => n.remove());
        if (!boostState.dnclRubyOn) return;
        content.querySelectorAll('.dncl-line').forEach((lnEl) => {
            if (lnEl.classList.contains('dncl-empty')) return;
            const note = translateDnclLine(lnEl.textContent || '');
            if (!note) return;
            const span = document.createElement('span');
            span.className = 'dncl-jp-note';
            span.textContent = `💡 ${note}`;
            lnEl.appendChild(span);
        });
    }

    function closeGlossaryPop() {
        const pop = $('boost-glossary-pop');
        if (pop) pop.classList.remove('show');
    }

    function showGlossaryPop(term) {
        const desc = GLOSSARY_MAP[term];
        if (!desc) return;
        let pop = $('boost-glossary-pop');
        if (!pop) {
            pop = document.createElement('div');
            pop.id = 'boost-glossary-pop';
            pop.className = 'boost-glossary-pop';
            pop.innerHTML = `<div class="gl-pop-head"><strong id="gl-pop-title"></strong><button type="button" id="gl-pop-close" class="gl-pop-close" aria-label="閉じる">✕</button></div><div id="gl-pop-body" class="gl-pop-body"></div>`;
            document.body.appendChild(pop);
            const cBtn = pop.querySelector('#gl-pop-close');
            if (cBtn) cBtn.addEventListener('click', closeGlossaryPop);
        }
        const tEl = pop.querySelector('#gl-pop-title');
        const bEl = pop.querySelector('#gl-pop-body');
        if (tEl) tEl.textContent = `📖 ${term}`;
        if (bEl) bEl.textContent = desc;
        pop.classList.add('show');
        if (cfg && cfg.sound) cfg.sound.playClick();
    }

    function unwrapGlossaryTerms(root) {
        if (!root) return;
        root.querySelectorAll('button.glossary-term').forEach((btn) => {
            const txt = document.createTextNode(btn.textContent || '');
            btn.replaceWith(txt);
        });
        root.normalize();
    }

    function applyGlossaryMarkup() {
        const content = $('passage-content');
        if (!content) return;
        unwrapGlossaryTerms(content);
        if (!boostState.glossaryOn) {
            closeGlossaryPop();
            return;
        }
        const usedCount = {};
        const targets = content.querySelectorAll('.sub-block p, .dlg-line span:not(.dlg-sp), .exam-cond-box li, .exam-lead-box p');
        const termKeys = GLOSSARY_TERMS_RAW.map((x) => x[0]);
        targets.forEach((el) => {
            const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
                acceptNode(node) {
                    const p = node.parentElement;
                    if (!p) return NodeFilter.FILTER_REJECT;
                    if (p.closest('.dncl-block, code, svg, button, .glossary-term, .blank-chip, .uline-tag')) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    return node.nodeValue && node.nodeValue.trim().length >= 2
                        ? NodeFilter.FILTER_ACCEPT
                        : NodeFilter.FILTER_REJECT;
                }
            });
            const nodes = [];
            let cur;
            while ((cur = walker.nextNode())) nodes.push(cur);
            nodes.forEach((tNode) => {
                const text = tNode.nodeValue;
                let earliest = null;
                for (let i = 0; i < termKeys.length; i++) {
                    const term = termKeys[i];
                    if ((usedCount[term] || 0) >= 2) continue;
                    const idx = text.indexOf(term);
                    if (idx >= 0) {
                        if (!earliest || idx < earliest.idx || (idx === earliest.idx && term.length > earliest.term.length)) {
                            earliest = { term, idx };
                        }
                    }
                }
                if (!earliest) return;
                const frag = document.createDocumentFragment();
                const before = text.slice(0, earliest.idx);
                const after = text.slice(earliest.idx + earliest.term.length);
                if (before) frag.appendChild(document.createTextNode(before));
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'glossary-term';
                btn.dataset.term = earliest.term;
                btn.textContent = earliest.term;
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    showGlossaryPop(earliest.term);
                });
                frag.appendChild(btn);
                if (after) frag.appendChild(document.createTextNode(after));
                usedCount[earliest.term] = (usedCount[earliest.term] || 0) + 1;
                tNode.replaceWith(frag);
            });
        });
    }

    function syncStudyToolbarUI(secId) {
        const gBtn = $('btn-glossary-toggle');
        if (gBtn) {
            gBtn.classList.toggle('on', boostState.glossaryOn);
            gBtn.textContent = boostState.glossaryOn ? '📖 用語解説: ON' : '📖 用語解説: OFF';
        }
        const rBtn = $('btn-dncl-ruby-toggle');
        if (rBtn) {
            rBtn.classList.toggle('on', boostState.dnclRubyOn);
            rBtn.textContent = boostState.dnclRubyOn ? '🇯🇵 DNCL日本語訳: ON' : '🇯🇵 DNCL日本語訳: OFF';
        }
    }

    function mountStudyToolbarExtras(secId) {
        const content = $('passage-content');
        const left = content ? content.querySelector('.passage-toolbar-left') : null;
        if (!content || !left) return;
        if (!$('btn-glossary-toggle')) {
            const gBtn = document.createElement('button');
            gBtn.type = 'button';
            gBtn.id = 'btn-glossary-toggle';
            gBtn.className = 'btn-hl-tool study-toggle';
            gBtn.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                boostState.glossaryOn = !boostState.glossaryOn;
                applyGlossaryMarkup();
                syncStudyToolbarUI(secId);
            });
            left.appendChild(gBtn);
        }
        const hasDncl = content.querySelectorAll('.dncl-block').length > 0;
        const existRuby = $('btn-dncl-ruby-toggle');
        if (hasDncl && !existRuby) {
            const rBtn = document.createElement('button');
            rBtn.type = 'button';
            rBtn.id = 'btn-dncl-ruby-toggle';
            rBtn.className = 'btn-hl-tool study-toggle';
            rBtn.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                boostState.dnclRubyOn = !boostState.dnclRubyOn;
                applyDnclRuby(secId);
                syncStudyToolbarUI(secId);
            });
            left.appendChild(rBtn);
        } else if (!hasDncl && existRuby) {
            existRuby.remove();
        }
        if (!$('btn-compact-passage-toggle')) {
            const cBtn = document.createElement('button');
            cBtn.type = 'button';
            cBtn.id = 'btn-compact-passage-toggle';
            cBtn.className = 'btn-hl-tool study-toggle';
            cBtn.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                boostState.compactPassageOn = !boostState.compactPassageOn;
                applyCompactPassageMode();
            });
            left.appendChild(cBtn);
        }
        applyCompactPassageMode();
        syncStudyToolbarUI(secId);
    }

    function syncBlankPreviews(sec) {
        const content = $('passage-content');
        if (!content || !sec || !cfg || !cfg.state) return;
        const chips = content.querySelectorAll('.blank-chip');
        if (!chips.length) return;
        const ansByLabel = {};
        (sec.questions || []).forEach((q) => {
            const sh = cfg.state.shuffledMap && cfg.state.shuffledMap[q.id];
            const chosen = cfg.state.answers && cfg.state.answers[q.id];
            if (!sh) return;
            let text = '';
            if (Array.isArray(chosen) && chosen.length > 0) {
                text = chosen.slice().sort((a, b) => a - b).map((i) => sh.opts[i] || '').join('・');
            } else if (chosen !== undefined && sh.opts[chosen] !== undefined) {
                text = sh.opts[chosen];
            }
            if (text) {
                const normLbl = String(q.label || '').replace(/[\s【】]/g, '');
                ansByLabel[normLbl] = text.length > 22 ? text.slice(0, 22) + '…' : text;
            }
        });
        chips.forEach((ch) => {
            if (!ch.dataset.origText) ch.dataset.origText = ch.textContent || '';
            const norm = ch.dataset.origText.replace(/[\s【】]/g, '');
            const preview = ansByLabel[norm];
            if (preview) {
                ch.classList.add('blank-filled');
                ch.innerHTML = `<span class="blank-lbl">【${escapeHtml(norm)}】</span><span class="blank-val">${escapeHtml(preview)}</span>`;
            } else {
                ch.classList.remove('blank-filled');
                ch.textContent = ch.dataset.origText;
            }
        });
    }

    function getMoyaMap() {
        const st = loadStore();
        return (cfg && st.moyaBank && st.moyaBank[cfg.volId]) || {};
    }

    function setMoyaState(q, secId, isMoya) {
        if (!cfg || !q) return;
        const st = loadStore();
        if (!st.moyaBank) st.moyaBank = {};
        if (!st.moyaBank[cfg.volId]) st.moyaBank[cfg.volId] = {};
        if (isMoya) {
            st.moyaBank[cfg.volId][q.id] = { unit: q.unit || '', label: q.label || '', secId: secId || '', ts: Date.now() };
            delete boostState.moyaSessionOk[q.id];
        } else {
            delete st.moyaBank[cfg.volId][q.id];
            boostState.moyaSessionOk[q.id] = true;
        }
        saveStore(st);
    }

    function createMoyaCheckRow(q, secId) {
        const row = document.createElement('div');
        row.className = 'moya-check-row';
        const isMoya = Boolean(getMoyaMap()[q.id]);
        const isOk = !isMoya && Boolean(boostState.moyaSessionOk[q.id]);
        const okBtn = document.createElement('button');
        okBtn.type = 'button';
        okBtn.className = 'btn-moya ok' + (isOk ? ' active' : '');
        okBtn.textContent = isOk ? '✅ 腑に落ちた！（済）' : '✅ 腑に落ちた！';
        const ngBtn = document.createElement('button');
        ngBtn.type = 'button';
        ngBtn.className = 'btn-moya ng' + (isMoya ? ' active' : '');
        ngBtn.textContent = isMoya ? '🌀 まだモヤる（登録済）' : '🌀 まだモヤる（要復習）';
        okBtn.addEventListener('click', () => {
            if (cfg && cfg.sound) cfg.sound.playSuccess();
            setMoyaState(q, secId, false);
            okBtn.classList.add('active');
            okBtn.textContent = '✅ 腑に落ちた！（済）';
            ngBtn.classList.remove('active');
            ngBtn.textContent = '🌀 まだモヤる（要復習）';
        });
        ngBtn.addEventListener('click', () => {
            if (cfg && cfg.sound) cfg.sound.playClick();
            setMoyaState(q, secId, true);
            ngBtn.classList.add('active');
            ngBtn.textContent = '🌀 まだモヤる（登録済）';
            okBtn.classList.remove('active');
            okBtn.textContent = '✅ 腑に落ちた！';
        });
        const lbl = document.createElement('span');
        lbl.className = 'moya-lbl';
        lbl.textContent = '納得度チェック：';
        row.appendChild(lbl);
        row.appendChild(okBtn);
        row.appendChild(ngBtn);
        return row;
    }

    function buildResultMoyaBannerHtml() {
        const moyaCnt = Object.keys(getMoyaMap()).length;
        if (moyaCnt <= 0) return '';
        return `
            <div class="boost-moya-banner res" id="boost-moya-banner-res">
                <div class="boost-moya-info">
                    <div class="boost-moya-title">🌀 「まだモヤる」登録中：${moyaCnt}問</div>
                    <div class="boost-moya-sub">納得いくまで、ガイド＆即解説付きでまとめて解き直そう！</div>
                </div>
                <button type="button" id="btn-start-moya-drill-res" class="boost-btn-moya-launch">🌀 モヤモヤ撃破ドリル（${moyaCnt}問）</button>
            </div>
        `;
    }

    function startMoyaDrill() {
        if (!cfg || !cfg.data || !cfg.startExam) return;
        const map = getMoyaMap();
        const qIds = Object.keys(map);
        if (qIds.length === 0) return;
        const secSet = new Set();
        cfg.data.sections.forEach((sec) => {
            if (sec.questions.some((q) => map[q.id])) secSet.add(sec.id);
        });
        const secIds = Array.from(secSet);
        if (secIds.length === 0) return;
        boostState.drillKind = 'moya';
        cfg.startExam('drill', secIds, Math.max(300, qIds.length * 120), qIds);
        applyGuideModeState(true, true);
        applyCoursePreset('deep', true);
        const badge = $('exam-mode-badge');
        if (badge) badge.textContent = `🌀 モヤモヤ撃破ドリル（${qIds.length}問・ガイド＆即解説）`;
        showCheer('custom', 'モヤモヤ撃破ドリル起動！納得したら「✅ 腑に落ちた！」を押してスッキリ消そう！');
    }

    function buildStructuredExplainInnerHtml(q, sh, chosen, isCorrect, isAnswered) {
        const rawExp = String(q.explain || '').trim();
        const parts = rawExp.split(/(?<=。)/).map((s) => s.trim()).filter(Boolean);
        const core = parts[0] || rawExp;
        const rest = parts.slice(1).join(' ');
        const highlightFormula = (txt) => escapeHtml(txt).replace(/([0-9][0-9.,\s+\-×÷=^/（）()]*[0-9a-zA-Z%]+)/g, (m) => {
            return /[+\-×÷=^/]/.test(m) && m.length >= 4 ? `<span class="exp-formula">${m}</span>` : m;
        });

        let trapHtml = '';
        if (!isCorrect && isAnswered && sh && Array.isArray(sh.ansList)) {
            let wrongIdx = -1;
            if (Array.isArray(chosen)) {
                wrongIdx = chosen.find((i) => !sh.ansList.includes(i));
                if (wrongIdx === undefined) wrongIdx = -1;
            } else if (typeof chosen === 'number' && !sh.ansList.includes(chosen)) {
                wrongIdx = chosen;
            }
            if (wrongIdx >= 0 && sh.opts && sh.opts[wrongIdx] !== undefined) {
                const reason = buildElimReason(q, sh, wrongIdx, true);
                trapHtml = `<div class="exp-step-trap"><div class="exp-step-tag trap">⚠️ あなたが選んだ誤答のワナ</div><div class="exp-step-body">${escapeHtml(reason)}</div></div>`;
            }
        }

        const ruleRaw = String(findUnitGuideHint(q) || '').split('。')[0];
        const ruleHtml = ruleRaw
            ? `<div class="exp-step-rule"><span class="exp-rule-tag">📌 1行鉄則</span>${escapeHtml(ruleRaw)}。</div>`
            : '';

        return `
            <div class="exp-3step">
                <div class="exp-step-core"><div class="exp-step-tag core">🎯 ズバリ結論・要点</div><div class="exp-step-body">${highlightFormula(core)}</div></div>
                ${rest ? `<div class="exp-step-calc"><div class="exp-step-tag calc">🧮 根拠・計算ステップ</div><div class="exp-step-body">${highlightFormula(rest)}</div></div>` : ''}
                ${trapHtml}
                ${ruleHtml}
            </div>
        `;
    }

    function applyFocusModeUI(sec) {
        const paneQ = $('pane-questions');
        const listEl = $('questions-list');
        if (!paneQ || !listEl || !sec) return;
        const cards = Array.from(listEl.querySelectorAll('.q-card[data-qid]'));
        let bar = $('boost-focus-bar');
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'boost-focus-bar';
            bar.className = 'focus-nav-bar';
            listEl.parentElement.insertBefore(bar, listEl);
        }
        if (cards.length <= 1) {
            bar.style.display = 'none';
            cards.forEach((c) => c.classList.remove('focus-hidden'));
            return;
        }
        bar.style.display = 'flex';
        const secId = sec.id;
        let idx = boostState.focusIdxBySec[secId] || 0;
        if (idx < 0) idx = 0;
        if (idx >= cards.length) idx = cards.length - 1;
        boostState.focusIdxBySec[secId] = idx;

        cards.forEach((c, i) => {
            c.classList.toggle('focus-hidden', boostState.focusMode && i !== idx);
        });

        const curCard = cards[idx];
        const curQId = curCard ? curCard.dataset.qid : '';
        const curQ = (sec.questions || []).find((x) => x.id === curQId) || null;

        let navHtml = '';
        if (boostState.focusMode) {
            const dots = cards.map((c, i) => {
                const qid = c.dataset.qid;
                const qObj = (sec.questions || []).find((x) => x.id === qid);
                const lbl = qObj ? qObj.label : String(i + 1);
                const doneCls = c.classList.contains('answered') ? ' done' : '';
                const flagCls = c.classList.contains('flagged') ? ' flagged' : '';
                const curCls = i === idx ? ' active' : '';
                return `<button type="button" class="focus-dot-btn${doneCls}${flagCls}${curCls}" data-fidx="${i}">${escapeHtml(lbl)}</button>`;
            }).join('');
            navHtml = `
                <div class="focus-step-row">
                    <button type="button" id="btn-focus-prev" class="focus-arrow-btn" ${idx === 0 ? 'disabled' : ''}>◀ 前</button>
                    <span class="focus-pos-label">空欄【${escapeHtml(curQ ? curQ.label : String(idx + 1))}】(${idx + 1}/${cards.length})</span>
                    <button type="button" id="btn-focus-next" class="focus-arrow-btn" ${idx === cards.length - 1 ? 'disabled' : ''}>次 ▶</button>
                </div>
                <div class="focus-dots-row">${dots}</div>
            `;
        }

        bar.innerHTML = `
            <div class="focus-top-row">
                <button type="button" id="btn-focus-mode-toggle" class="btn-focus-toggle ${boostState.focusMode ? 'on' : ''}">
                    ${boostState.focusMode ? '🔍 1問集中: ON（一覧へ戻す）' : '📋 一覧表示中 → 🔍 1問集中へ'}
                </button>
                ${boostState.focusMode ? '<span class="focus-tip">切替で左ペインも自動移動</span>' : ''}
            </div>
            ${navHtml}
        `;

        const jumpSilent = (q) => {
            if (!q || window.innerWidth <= 960) return;
            const refs = extractRefs(q);
            if (!refs || !refs.length) return;
            const target = findPassageTarget(refs[0]);
            if (!target) return;
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            document.querySelectorAll('.boost-jump-flash').forEach((el) => el.classList.remove('boost-jump-flash'));
            target.classList.add('boost-jump-flash');
            setTimeout(() => target.classList.remove('boost-jump-flash'), 2000);
        };

        const tog = $('btn-focus-mode-toggle');
        if (tog) {
            tog.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                boostState.focusMode = !boostState.focusMode;
                applyFocusModeUI(sec);
                if (boostState.focusMode && curQ) jumpSilent(curQ);
            });
        }
        const prevBtn = $('btn-focus-prev');
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                boostState.focusIdxBySec[secId] = Math.max(0, idx - 1);
                applyFocusModeUI(sec);
                const nextCard = cards[boostState.focusIdxBySec[secId]];
                const nq = nextCard ? (sec.questions || []).find((x) => x.id === nextCard.dataset.qid) : null;
                jumpSilent(nq);
            });
        }
        const nextBtn = $('btn-focus-next');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                boostState.focusIdxBySec[secId] = Math.min(cards.length - 1, idx + 1);
                applyFocusModeUI(sec);
                const nextCard = cards[boostState.focusIdxBySec[secId]];
                const nq = nextCard ? (sec.questions || []).find((x) => x.id === nextCard.dataset.qid) : null;
                jumpSilent(nq);
            });
        }
        bar.querySelectorAll('.focus-dot-btn').forEach((db) => {
            db.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                boostState.focusIdxBySec[secId] = Number(db.dataset.fidx || 0);
                applyFocusModeUI(sec);
                const nextCard = cards[boostState.focusIdxBySec[secId]];
                const nq = nextCard ? (sec.questions || []).find((x) => x.id === nextCard.dataset.qid) : null;
                jumpSilent(nq);
            });
        });
    }

    function afterRenderQuestions(sec) {
        if (!sec || !cfg || !cfg.state) return;
        // 機能2：左ペイン空欄の仮はめ込み同期
        syncBlankPreviews(sec);
        // 機能4＆6：即時解説を3段構造化＆納得度チェック付与
        document.querySelectorAll('#questions-list .q-card[data-qid]').forEach((card) => {
            const expEl = card.querySelector('.instant-explain');
            if (!expEl || expEl.dataset.structured === '1') return;
            const qId = card.dataset.qid;
            const q = (sec.questions || []).find((x) => x.id === qId);
            if (!q) return;
            const sh = cfg.state.shuffledMap && cfg.state.shuffledMap[qId];
            const chosen = cfg.state.answers && cfg.state.answers[qId];
            const isAns = cfg.isQuestionAnswered ? cfg.isQuestionAnswered(q) : chosen !== undefined;
            const isOk = cfg.isQuestionCorrect ? cfg.isQuestionCorrect(q) : false;
            const headStrong = expEl.querySelector('strong');
            const headHtml = headStrong ? headStrong.outerHTML : '';
            const revLink = expEl.querySelector('a.inline-review-link');
            const revHtml = revLink ? revLink.outerHTML : '';
            expEl.innerHTML = `${headHtml}${buildStructuredExplainInnerHtml(q, sh, chosen, isOk, isAns)}${revHtml ? `<div class="exp-rev-wrap">${revHtml}</div>` : ''}`;
            expEl.dataset.structured = '1';
            if (!card.querySelector('.moya-check-row')) {
                expEl.insertAdjacentElement('afterend', createMoyaCheckRow(q, sec.id));
            }
            // v3.0 機能4：推しキャラ先生に「なぜ？」深掘り解説
            if (!card.querySelector('.deep-why-wrap')) {
                const anchor = card.querySelector('.moya-check-row') || expEl;
                anchor.insertAdjacentElement('afterend', createDeepWhyWidget(q));
            }
            // v3.0 機能5：10秒ミニ確認クイズ（類題1問）
            if (!card.querySelector('.mini-quiz-wrap')) {
                const anchor2 = card.querySelector('.deep-why-wrap') || card.querySelector('.moya-check-row') || expEl;
                anchor2.insertAdjacentElement('afterend', createMiniConfirmQuiz(q, sec.id, !isOk));
            }
            // v4.0 機能6：誤答時は「なぜ落とした？」ミス原因タグ付与
            if (!isOk && !card.querySelector('.miss-tag-row')) {
                const anchor3 = card.querySelector('.mini-quiz-wrap') || card.querySelector('.deep-why-wrap') || card.querySelector('.moya-check-row') || expEl;
                anchor3.insertAdjacentElement('afterend', createMissTagRow(q, () => {
                    if (cfg && cfg.state && cfg.state.lastResult) refreshMissStrategyCard(cfg.state.lastResult);
                }));
            }
            // v6.0 機能2：全選択肢（正解＋全ハズレ）完全解剖テーブル
            if (!card.querySelector('.anatomy-wrap') && !card.dataset.toolsDocked) {
                const anchorA = card.querySelector('.miss-tag-row') || card.querySelector('.mini-quiz-wrap') || card.querySelector('.deep-why-wrap') || card.querySelector('.moya-check-row') || expEl;
                anchorA.insertAdjacentElement('afterend', createAllChoiceAnatomyWidget(q, sh));
            }
            // v7.0 方向性A：解説後の縦積みツールボタンを1行ツール棚へ集約
            organizeExpToolsDock(card, ['.anatomy-wrap', '.deep-why-wrap', '.mini-quiz-wrap'], card.querySelector('.miss-tag-row') || card.querySelector('.moya-check-row') || expEl);
            // v8.0 ルートA：無限類題リベンジボタンを1行ツール棚へ追加
            attachInfRevengeBtn(card, q);
        });
        // v3.0 機能3：a・b正誤問題 / v4.0 機能2：選択肢の違い強調 / v4.0 機能3：3ステップ思考レシピ / v6.0 機能4：双方向リンク
        document.querySelectorAll('#questions-list .q-card[data-qid]').forEach((card) => {
            const qId = card.dataset.qid;
            const q = (sec.questions || []).find((x) => x.id === qId);
            if (!q) return;
            const sh = cfg.state.shuffledMap && cfg.state.shuffledMap[qId];
            const isGraded = Boolean(cfg.state.gradedSections && cfg.state.gradedSections[sec.id]);
            if (sh && sh.format === 'ab' && !isGraded) {
                attachAbSorter(card, q, sh);
            }
            attachChoiceDiffToggle(card, q, sh);
            if (boostState.guideMode && !isGraded) {
                attachStepRecipe(card, q, sh);
            }
            // v5.0 機能2：引っかけ注意語の自動強調マーカー
            applyTrapWordHighlight(card);
            // v5.0 機能3：8種「触って納得！ミニ実験室」
            attachMiniLab(card, q);
            // v6.0 機能4：双方向リンク（設問タップで左ペイン対応図表がふんわり点灯）
            bindCardSoftLink(card, q);
        });
        // v5.0 機能5：大問クリア直後の「この大問で手に入れた3つの武器」
        mountSectionWeaponsCard(sec);
        // 機能1：1問集中ナビ描画
        applyFocusModeUI(sec);
        syncCoursePresetBarUI();
    }

    function afterRenderDetailList(res, filterMode) {
        if (!res || !Array.isArray(res.details) || !cfg || !cfg.state) return;
        const listEl = $('res-detail-list');
        if (!listEl) return;
        const items = filterMode === 'wrong'
            ? res.details.filter((d) => !d.isCorrect)
            : res.details;
        const cards = listEl.querySelectorAll('.detail-item');
        cards.forEach((card, i) => {
            const d = items[i];
            if (!d || !d.q) return;
            const expEl = card.querySelector('.detail-exp');
            if (expEl && expEl.dataset.structured !== '1') {
                const sh = cfg.state.shuffledMap && cfg.state.shuffledMap[d.q.id];
                const isAns = Array.isArray(d.chosen) ? d.chosen.length > 0 : d.chosen !== undefined;
                expEl.innerHTML = `<strong>🖊️ 赤ペン3段解説：</strong>${buildStructuredExplainInnerHtml(d.q, sh, d.chosen, d.isCorrect, isAns)}`;
                expEl.dataset.structured = '1';
            }
            if (!card.querySelector('.moya-check-row')) {
                card.appendChild(createMoyaCheckRow(d.q, d.sec ? d.sec.id : ''));
            }
            if (!card.querySelector('.deep-why-wrap')) {
                card.appendChild(createDeepWhyWidget(d.q));
            }
            if (!card.querySelector('.mini-quiz-wrap')) {
                card.appendChild(createMiniConfirmQuiz(d.q, d.sec ? d.sec.id : '', !d.isCorrect));
            }
            if (!d.isCorrect && !card.querySelector('.miss-tag-row')) {
                card.appendChild(createMissTagRow(d.q, () => refreshMissStrategyCard(res)));
            }
            // v6.0 機能2：全選択肢（正解＋全ハズレ）完全解剖テーブル
            if (!card.querySelector('.anatomy-wrap') && !card.dataset.toolsDocked) {
                const shA = cfg.state.shuffledMap && cfg.state.shuffledMap[d.q.id];
                if (shA) card.appendChild(createAllChoiceAnatomyWidget(d.q, shA));
            }
            // v5.0 機能4：結果画面「ここが証拠！」図表・DNCLインライン覗き見
            if (!card.querySelector('.ev-peek-wrap') && !card.dataset.toolsDocked) {
                const expAnchor = card.querySelector('.detail-exp') || card;
                if (expAnchor && expAnchor !== card) {
                    expAnchor.insertAdjacentElement('afterend', createEvidencePeekWidget(d));
                } else {
                    card.appendChild(createEvidencePeekWidget(d));
                }
            }
            // v7.0 方向性A：結果画面の縦積みツールボタンも1行ツール棚へ集約
            organizeExpToolsDock(card, ['.ev-peek-wrap', '.anatomy-wrap', '.deep-why-wrap', '.mini-quiz-wrap'], card.querySelector('.miss-tag-row') || card.querySelector('.moya-check-row') || card.querySelector('.detail-exp'));
            // v8.0 ルートA：無限類題リベンジボタンを結果画面の1行ツール棚へも追加
            attachInfRevengeBtn(card, d.q);
        });
    }

    // ========================================================================
    // 🎬 第2弾「さらに深く理解できる」6大アップグレード (v3.0)
    //  1. 第3問 DNCL「コード連動・インライン動画風トレース」
    //  2. 設問内「そのまま試せるミニ検算シミュレータ」
    //  3. a・b正誤問題「1文ずつ ○ / × 仕分けアシスト」
    //  4. 推しキャラ先生に「なぜ？」をもう1歩聞く深掘り解説
    //  5. 解説直後の「10秒ミニ確認クイズ（類題1問チャレンジ）」
    //  6. 図表タップ拡大ズーム（＋左下ギア初期折りたたみ＆上部通知バー）
    // ========================================================================

    // --- 機能1：インライン動画風トレース ---
    function stopInlineTraceAuto() {
        if (boostState.inlineTraceTimer) {
            clearInterval(boostState.inlineTraceTimer);
            boostState.inlineTraceTimer = null;
        }
        const playBtn = $('btn-it-play');
        if (playBtn) {
            playBtn.classList.remove('playing');
            playBtn.textContent = '⏩ 自動再生';
        }
    }

    function clearInlineTraceLineHi() {
        document.querySelectorAll('#passage-content .dncl-line.it-line-active').forEach((el) => {
            el.classList.remove('it-line-active');
        });
    }

    function highlightLineFromTraceRow(row) {
        clearInlineTraceLineHi();
        if (!Array.isArray(row)) return;
        const joined = row.join(' ');
        const m = joined.match(/(?:^|\s|L)(\d{1,2})\s*(?:行目?|行)/i) || joined.match(/\bL(\d{1,2})\b/i);
        if (!m) return;
        const ln = m[1].padStart(2, '0');
        const hit = document.querySelector(`#passage-content .dncl-line[data-ln="${ln}"]`);
        if (hit) hit.classList.add('it-line-active');
    }

    function mountInlineTracePanel(secId) {
        const content = $('passage-content');
        if (!content || !cfg || !cfg.data || !Array.isArray(cfg.data.sections)) return;
        const existing = $('boost-inline-trace');
        if (existing) existing.remove();
        const sec = cfg.data.sections.find((s) => s.id === secId);
        if (!sec || !Array.isArray(sec.traceScenarios) || sec.traceScenarios.length === 0) return;

        if (!boostState.inlineTraceState[secId]) {
            boostState.inlineTraceState[secId] = { scIdx: 0, step: 0, open: true };
        }
        const st = boostState.inlineTraceState[secId];
        if (st.scIdx >= sec.traceScenarios.length) st.scIdx = 0;

        const box = document.createElement('section');
        box.id = 'boost-inline-trace';
        box.className = 'inline-trace-box';
        const firstDncl = content.querySelector('.dncl-block');
        if (firstDncl) firstDncl.insertAdjacentElement('afterend', box);
        else content.appendChild(box);

        const renderBox = () => {
            const sc = sec.traceScenarios[st.scIdx] || sec.traceScenarios[0];
            if (!sc || !Array.isArray(sc.rows) || sc.rows.length === 0) return;
            if (st.step >= sc.rows.length) st.step = sc.rows.length - 1;
            if (st.step < 0) st.step = 0;

            const curRow = sc.rows[st.step];
            const prevRow = st.step > 0 ? sc.rows[st.step - 1] : null;
            const cols = Array.isArray(sc.cols) ? sc.cols : [];
            const isPlaying = Boolean(boostState.inlineTraceTimer);

            const tabsHtml = sec.traceScenarios.length > 1
                ? `<div class="it-tabs">${sec.traceScenarios.map((s, i) => `<button type="button" class="it-tab-btn${i === st.scIdx ? ' active' : ''}" data-sc="${i}">${escapeHtml(s.title)}</button>`).join('')}</div>`
                : '';

            const watchHtml = cols.map((colName, cIdx) => {
                const val = curRow[cIdx] !== undefined ? String(curRow[cIdx]) : '';
                const changed = prevRow !== null && String(prevRow[cIdx] !== undefined ? prevRow[cIdx] : '') !== val;
                return `<div class="it-watch-card${changed ? ' tr-changed' : ''}"><span class="it-watch-key">${escapeHtml(colName)}</span><strong class="it-watch-val">${escapeHtml(val)}</strong></div>`;
            }).join('');

            const miniRowsHtml = sc.rows.slice(0, st.step + 1).map((r, rIdx) => {
                const cls = rIdx === st.step ? 'it-row-cur' : '';
                return `<tr class="${cls}">${cols.map((_, ci) => `<td>${escapeHtml(r[ci] !== undefined ? r[ci] : '')}</td>`).join('')}</tr>`;
            }).join('');

            box.innerHTML = `
                <div class="it-head">
                    <span class="it-title">🎬 コード連動・ライブトレース（変化した変数が発光！）</span>
                    <button type="button" id="btn-it-fold" class="it-fold-btn">${st.open ? 'たたむ' : '開く'}</button>
                </div>
                <div class="it-body"${st.open ? '' : ' style="display:none;"'}>
                    ${tabsHtml}
                    <div class="it-desc">${escapeHtml(sc.desc || '')}</div>
                    <div class="it-controls">
                        <button type="button" id="btn-it-first" class="it-ctrl-btn">⏮ 最初</button>
                        <button type="button" id="btn-it-prev" class="it-ctrl-btn" ${st.step === 0 ? 'disabled' : ''}>◀ 1歩戻す</button>
                        <span class="it-step-lbl">Step ${st.step + 1} / ${sc.rows.length}</span>
                        <button type="button" id="btn-it-next" class="it-ctrl-btn accent" ${st.step >= sc.rows.length - 1 ? 'disabled' : ''}>▶ 1歩進める</button>
                        <button type="button" id="btn-it-play" class="it-ctrl-btn play${isPlaying ? ' playing' : ''}">${isPlaying ? '⏸ 停止' : '⏩ 自動再生'}</button>
                    </div>
                    <div class="it-watch-grid">${watchHtml}</div>
                    <div class="it-mini-tbl-wrap">
                        <table class="it-mini-tbl">
                            <thead><tr>${cols.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr></thead>
                            <tbody>${miniRowsHtml}</tbody>
                        </table>
                    </div>
                </div>
            `;

            if (st.open) highlightLineFromTraceRow(curRow);
            else clearInlineTraceLineHi();

            const foldBtn = box.querySelector('#btn-it-fold');
            if (foldBtn) foldBtn.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                st.open = !st.open;
                if (!st.open) stopInlineTraceAuto();
                renderBox();
            });
            box.querySelectorAll('.it-tab-btn').forEach((tb) => {
                tb.addEventListener('click', () => {
                    if (cfg && cfg.sound) cfg.sound.playClick();
                    stopInlineTraceAuto();
                    st.scIdx = Number(tb.dataset.sc || 0);
                    st.step = 0;
                    renderBox();
                });
            });
            const bFirst = box.querySelector('#btn-it-first');
            if (bFirst) bFirst.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                stopInlineTraceAuto(); st.step = 0; renderBox();
            });
            const bPrev = box.querySelector('#btn-it-prev');
            if (bPrev) bPrev.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                stopInlineTraceAuto(); st.step = Math.max(0, st.step - 1); renderBox();
            });
            const bNext = box.querySelector('#btn-it-next');
            if (bNext) bNext.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playLightOn();
                stopInlineTraceAuto(); st.step = Math.min(sc.rows.length - 1, st.step + 1); renderBox();
            });
            const bPlay = box.querySelector('#btn-it-play');
            if (bPlay) bPlay.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                if (boostState.inlineTraceTimer) {
                    stopInlineTraceAuto();
                    return;
                }
                if (st.step >= sc.rows.length - 1) st.step = 0;
                renderBox();
                boostState.inlineTraceTimer = setInterval(() => {
                    const curSc = sec.traceScenarios[st.scIdx] || sec.traceScenarios[0];
                    if (!curSc || st.step >= curSc.rows.length - 1) {
                        stopInlineTraceAuto();
                        return;
                    }
                    st.step += 1;
                    renderBox();
                }, 1100);
                const pb = box.querySelector('#btn-it-play');
                if (pb) { pb.classList.add('playing'); pb.textContent = '⏸ 停止'; }
            });
        };

        renderBox();
    }

    // --- 機能2：設問内「そのまま試せるミニ検算シミュレータ」 ---
    function detectSimKind(q, calcInfo) {
        const hay = `${calcInfo ? calcInfo.title : ''} ${q.unit || ''} ${q.prompt || ''}`;
        if (/音声|PCM|標本化|量子化|録音/.test(hay)) return 'pcm';
        if (/動画|画像|画素|ピクセル|fps|解像度/.test(hay)) return 'media';
        if (/UTF-8/.test(hay)) return 'utf8';
        if (/補数|2進|16進|基数/.test(hay)) return 'radix';
        if (/帯グラフ|割合|構成比/.test(hay)) return 'ratio';
        if (/偏差値|標準化/.test(hay)) return 'zscore';
        return 'stat';
    }

    function mountCalcSimulator(calcBox, q, calcInfo) {
        if (!calcBox || calcBox.querySelector('.calc-sim-wrap')) return;
        const kind = detectSimKind(q, calcInfo);
        const wrap = document.createElement('div');
        wrap.className = 'calc-sim-wrap';
        wrap.addEventListener('click', (e) => e.stopPropagation());

        const fmt = (n) => Number.isFinite(n) ? Number(n.toFixed(3)).toLocaleString('ja-JP') : '—';

        if (kind === 'pcm') {
            wrap.innerHTML = `
                <div class="calc-sim-head">🧪 ミニ音声データ量シミュレータ（数値を変えて途中式チェック）</div>
                <div class="calc-sim-grid g4">
                    <label><span>Hz</span><input type="number" class="calc-sim-input" data-k="hz" value="20000" min="1"></label>
                    <label><span>bit</span><input type="number" class="calc-sim-input" data-k="bit" value="16" min="1"></label>
                    <label><span>ch</span><input type="number" class="calc-sim-input" data-k="ch" value="2" min="1"></label>
                    <label><span>秒</span><input type="number" class="calc-sim-input" data-k="sec" value="10" min="1"></label>
                </div>
                <div class="calc-sim-out"></div>
            `;
            const update = () => {
                const hz = Number(wrap.querySelector('[data-k="hz"]').value) || 0;
                const bit = Number(wrap.querySelector('[data-k="bit"]').value) || 0;
                const ch = Number(wrap.querySelector('[data-k="ch"]').value) || 0;
                const sec = Number(wrap.querySelector('[data-k="sec"]').value) || 0;
                const bits = hz * bit * ch * sec;
                const bytes = bits / 8;
                wrap.querySelector('.calc-sim-out').innerHTML =
                    `${fmt(hz)} × ${fmt(bit)} × ${fmt(ch)} × ${fmt(sec)} = <strong>${fmt(bits)} bit</strong><br>÷ 8 → <strong>${fmt(bytes)} Byte</strong>（= ${fmt(bytes / 1000)} KB[1000進] / ${fmt(bytes / 1024)} KiB[1024進]）`;
            };
            wrap.querySelectorAll('input').forEach((el) => el.addEventListener('input', update));
            update();
        } else if (kind === 'media') {
            wrap.innerHTML = `
                <div class="calc-sim-head">🧪 ミニ画像・動画データ量シミュレータ</div>
                <div class="calc-sim-grid g5">
                    <label><span>横px</span><input type="number" class="calc-sim-input" data-k="w" value="640" min="1"></label>
                    <label><span>縦px</span><input type="number" class="calc-sim-input" data-k="h" value="480" min="1"></label>
                    <label><span>色bit</span><input type="number" class="calc-sim-input" data-k="b" value="24" min="1"></label>
                    <label><span>fps</span><input type="number" class="calc-sim-input" data-k="fps" value="1" min="1"></label>
                    <label><span>秒</span><input type="number" class="calc-sim-input" data-k="sec" value="1" min="1"></label>
                </div>
                <div class="calc-sim-out"></div>
            `;
            const update = () => {
                const w = Number(wrap.querySelector('[data-k="w"]').value) || 0;
                const h = Number(wrap.querySelector('[data-k="h"]').value) || 0;
                const b = Number(wrap.querySelector('[data-k="b"]').value) || 0;
                const fps = Number(wrap.querySelector('[data-k="fps"]').value) || 1;
                const sec = Number(wrap.querySelector('[data-k="sec"]').value) || 1;
                const frameB = (w * h * b) / 8;
                const totalB = frameB * fps * sec;
                wrap.querySelector('.calc-sim-out').innerHTML =
                    `1枚分 = ${fmt(w)}×${fmt(h)}×${fmt(b)}÷8 = <strong>${fmt(frameB)} B</strong><br>全体 = <strong>${fmt(totalB)} B</strong>（${fmt(totalB / 1000)} KB / ${fmt(totalB / 1000000)} MB）`;
            };
            wrap.querySelectorAll('input').forEach((el) => el.addEventListener('input', update));
            update();
        } else if (kind === 'utf8') {
            wrap.innerHTML = `
                <div class="calc-sim-head">🧪 ミニ UTF-8 3バイト復号シミュレータ</div>
                <div class="calc-sim-grid g1">
                    <label><span>3バイト2進（スペース区切り）</span><input type="text" class="calc-sim-input" data-k="bin" value="11100011 10000001 10000010"></label>
                </div>
                <div class="calc-sim-out"></div>
            `;
            const update = () => {
                const parts = wrap.querySelector('[data-k="bin"]').value.trim().split(/\s+/);
                const out = wrap.querySelector('.calc-sim-out');
                if (parts.length !== 3 || !/^1110[01]{4}$/.test(parts[0]) || !/^10[01]{6}$/.test(parts[1]) || !/^10[01]{6}$/.test(parts[2])) {
                    out.textContent = '1110xxxx 10xxxxxx 10xxxxxx の形式で入力してね！';
                    return;
                }
                const payload = parts[0].slice(4) + parts[1].slice(2) + parts[2].slice(2);
                const cp = parseInt(payload, 2);
                const hex = cp.toString(16).toUpperCase().padStart(4, '0');
                const ch = String.fromCodePoint(cp);
                out.innerHTML = `抽出16bit：<code>${payload.replace(/(.{4})/g, '$1 ').trim()}</code><br>符号位置：<strong>U+${hex}</strong>（文字：<strong>${escapeHtml(ch)}</strong>）`;
            };
            wrap.querySelector('input').addEventListener('input', update);
            update();
        } else if (kind === 'radix') {
            wrap.innerHTML = `
                <div class="calc-sim-head">🧪 ミニ2進・16進・2の補数 変換機（8bit）</div>
                <div class="calc-sim-grid g1">
                    <label><span>10進数（-128〜255）</span><input type="number" class="calc-sim-input" data-k="dec" value="45" min="-128" max="255"></label>
                </div>
                <div class="calc-sim-out"></div>
            `;
            const update = () => {
                const raw = parseInt(wrap.querySelector('[data-k="dec"]').value, 10);
                const out = wrap.querySelector('.calc-sim-out');
                if (Number.isNaN(raw)) { out.textContent = '整数を入力してね！'; return; }
                const clamped = Math.max(-128, Math.min(255, raw));
                const byteVal = (clamped + 256) & 0xFF;
                const bin = byteVal.toString(2).padStart(8, '0');
                const hex = byteVal.toString(16).toUpperCase().padStart(2, '0');
                const comp2 = (((~byteVal) + 1) & 0xFF).toString(2).padStart(8, '0');
                out.innerHTML = `2進(8bit)：<code>${bin.slice(0, 4)} ${bin.slice(4)}</code> ｜ 16進：<strong>0x${hex}</strong><br>2の補数（符号反転）：<code>${comp2.slice(0, 4)} ${comp2.slice(4)}</code>`;
            };
            wrap.querySelector('input').addEventListener('input', update);
            update();
        } else if (kind === 'ratio') {
            wrap.innerHTML = `
                <div class="calc-sim-head">🧪 ミニ帯グラフ「割合 → 実数」検算機</div>
                <div class="calc-sim-grid g2">
                    <label><span>母数（合計人数）</span><input type="number" class="calc-sim-input" data-k="n" value="120" min="0"></label>
                    <label><span>割合（%）</span><input type="number" class="calc-sim-input" data-k="p" value="35" min="0" max="100" step="0.1"></label>
                </div>
                <div class="calc-sim-out"></div>
            `;
            const update = () => {
                const n = Number(wrap.querySelector('[data-k="n"]').value) || 0;
                const p = Number(wrap.querySelector('[data-k="p"]').value) || 0;
                wrap.querySelector('.calc-sim-out').innerHTML = `${fmt(n)} × ${fmt(p)} ÷ 100 = <strong>${fmt((n * p) / 100)} 人</strong>`;
            };
            wrap.querySelectorAll('input').forEach((el) => el.addEventListener('input', update));
            update();
        } else if (kind === 'zscore') {
            wrap.innerHTML = `
                <div class="calc-sim-head">🧪 ミニ標準化(z)・偏差値シミュレータ</div>
                <div class="calc-sim-grid g3">
                    <label><span>得点</span><input type="number" class="calc-sim-input" data-k="x" value="72"></label>
                    <label><span>平均</span><input type="number" class="calc-sim-input" data-k="m" value="56"></label>
                    <label><span>標準偏差</span><input type="number" class="calc-sim-input" data-k="s" value="10" min="0.1" step="0.1"></label>
                </div>
                <div class="calc-sim-out"></div>
            `;
            const update = () => {
                const x = Number(wrap.querySelector('[data-k="x"]').value) || 0;
                const m = Number(wrap.querySelector('[data-k="m"]').value) || 0;
                const s = Number(wrap.querySelector('[data-k="s"]').value) || 1;
                const z = (x - m) / s;
                const t = 50 + 10 * z;
                wrap.querySelector('.calc-sim-out').innerHTML = `z = (${fmt(x)} − ${fmt(m)}) ÷ ${fmt(s)} = <strong>${fmt(z)}</strong> ／ 偏差値 = <strong>${fmt(t)}</strong>`;
            };
            wrap.querySelectorAll('input').forEach((el) => el.addEventListener('input', update));
            update();
        } else {
            wrap.innerHTML = `
                <div class="calc-sim-head">🧪 ミニ検算ツール（式を選んで即確認）</div>
                <div class="calc-sim-grid g3">
                    <label><span>値 A (n)</span><input type="number" class="calc-sim-input" data-k="a" value="100"></label>
                    <label><span>値 B</span><input type="number" class="calc-sim-input" data-k="b" value="80"></label>
                    <label><span>計算式</span>
                        <select class="calc-sim-input" data-k="op">
                            <option value="sub">残差・差 (A - B)</option>
                            <option value="div">比率・圧縮率 (A ÷ B)</option>
                            <option value="mul">積 (A × B)</option>
                            <option value="avg">平均 ((A + B) ÷ 2)</option>
                            <option value="comb">総比較 n(n-1)÷2</option>
                        </select>
                    </label>
                </div>
                <div class="calc-sim-out"></div>
            `;
            const update = () => {
                const a = Number(wrap.querySelector('[data-k="a"]').value) || 0;
                const b = Number(wrap.querySelector('[data-k="b"]').value) || 0;
                const op = wrap.querySelector('[data-k="op"]').value;
                const out = wrap.querySelector('.calc-sim-out');
                if (op === 'sub') out.innerHTML = `${fmt(a)} − ${fmt(b)} = <strong>${fmt(a - b)}</strong>`;
                else if (op === 'div') out.innerHTML = b === 0 ? '0では割れません' : `${fmt(a)} ÷ ${fmt(b)} = <strong>${fmt(a / b)}</strong>（${fmt((a / b) * 100)}%）`;
                else if (op === 'mul') out.innerHTML = `${fmt(a)} × ${fmt(b)} = <strong>${fmt(a * b)}</strong>`;
                else if (op === 'avg') out.innerHTML = `(${fmt(a)} + ${fmt(b)}) ÷ 2 = <strong>${fmt((a + b) / 2)}</strong>`;
                else out.innerHTML = `${fmt(a)} × (${fmt(a)} − 1) ÷ 2 = <strong>${fmt((a * (a - 1)) / 2)}</strong>`;
            };
            wrap.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', update));
            update();
        }
        calcBox.appendChild(wrap);
    }

    // --- 機能3：a・b正誤問題「1文ずつ ○ / × 仕分けアシスト」 ---
    function updateAbSuggestion(card, q, sh) {
        const st = boostState.abJudge[q.id] || { a: null, b: null };
        const rows = card.querySelectorAll('.ab-stmt-row');
        rows.forEach((row, idx) => {
            const key = idx === 0 ? 'a' : 'b';
            row.querySelectorAll('.btn-ab-j').forEach((btn) => {
                btn.classList.toggle('active', st[key] === btn.dataset.val);
            });
        });
        card.querySelectorAll('.choice-btn').forEach((cBtn) => {
            const txt = cBtn.textContent || '';
            const ma = txt.match(/a\s*[：:]\s*(正|誤)/);
            const mb = txt.match(/b\s*[：:]\s*(正|誤)/);
            cBtn.classList.remove('ab-suggested', 'ab-dim');
            const oldTag = cBtn.querySelector('.ab-match-chip');
            if (oldTag) oldTag.remove();
            if (!ma || !mb || (!st.a && !st.b)) return;
            const matchA = !st.a || ma[1] === st.a;
            const matchB = !st.b || mb[1] === st.b;
            if (matchA && matchB) {
                if (st.a && st.b) {
                    cBtn.classList.add('ab-suggested');
                    const chip = document.createElement('span');
                    chip.className = 'ab-match-chip';
                    chip.textContent = '✨ 判定一致！';
                    cBtn.appendChild(chip);
                }
            } else {
                cBtn.classList.add('ab-dim');
            }
        });
    }

    function attachAbSorter(card, q, sh) {
        const abBox = card.querySelector('.ab-stmt-box');
        if (!abBox || abBox.dataset.abReady === '1') return;
        abBox.dataset.abReady = '1';
        if (!boostState.abJudge[q.id]) boostState.abJudge[q.id] = { a: null, b: null };
        const tip = document.createElement('div');
        tip.className = 'ab-sorter-tip';
        tip.textContent = '⚖️ 1文ずつ ○ / × で仕分けると、一致する選択肢が自動で光るよ！';
        abBox.insertBefore(tip, abBox.firstChild);

        const rows = abBox.querySelectorAll('.ab-stmt-row');
        rows.forEach((row, idx) => {
            const key = idx === 0 ? 'a' : 'b';
            const grp = document.createElement('div');
            grp.className = 'ab-judge-btns';
            [['正', '○ 正'], ['誤', '× 誤']].forEach(([val, lbl]) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'btn-ab-j ' + (val === '正' ? 'ok' : 'ng');
                btn.dataset.val = val;
                btn.textContent = lbl;
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (cfg && cfg.sound) cfg.sound.playClick();
                    boostState.abJudge[q.id][key] = boostState.abJudge[q.id][key] === val ? null : val;
                    updateAbSuggestion(card, q, sh);
                });
                grp.appendChild(btn);
            });
            row.appendChild(grp);
        });
        updateAbSuggestion(card, q, sh);
    }

    // --- 機能4：推しキャラ先生に「なぜ？」をもう1歩聞く深掘り解説 ---
    const DEEP_WHY_RULES = [
        { keys: ['ハフマン', '接頭語'], analogy: 'モールス信号や郵便番号と同じで「よく使う文字ほど短い住所」にすると手紙全体の長さがグッと縮む！', trap: '木を作るときに「大きい方」から合体させたり、左枝(0)/右枝(1)を途中で逆に読むケアレスミス。', mantra: '小さい2つから合体・葉だけに文字！' },
        { keys: ['音声', 'PCM', '標本化', '量子化'], analogy: '滑らかな坂道を「等間隔の階段（標本化）」にして、各段の高さを「整数メモリの丸め（量子化）」で記録するイメージ！', trap: '単位の bit を Byte に直す最後の「÷8」忘れや、ステレオ(2ch)の掛け忘れ！', mantra: 'Hz×bit×ch×秒÷8、最後は指差し確認！' },
        { keys: ['UTF-8', '文字化け'], analogy: '1文字を1〜4両編成の電車に分け、先頭車両で「これは3両編成！」とわかる案内札（1110 / 10 / 10）が付いている。', trap: '先頭の制御ビット（1110, 10, 10）まで誤って2進数→16進数に混ぜてしまうミス。', mantra: '案内札(1110/10/10)をはがして x だけ16bit！' },
        { keys: ['公開鍵', '秘密鍵', '署名'], analogy: '公開鍵は「誰でも入れられる鍵付きポストの投入口」、秘密鍵は「本人だけが持つ取り出し口のカギ」！', trap: '「暗号化＝自分の公開鍵」や「署名＝相手の公開鍵」と向きが逆になってしまうミス。', mantra: '暗号＝相手の公開鍵、署名＝自分の秘密鍵！' },
        { keys: ['正規化', '主キー', '外部キー', '更新時異常'], analogy: '全員の住所録に「部長の電話番号」を毎回コピペして書くと、部長の番号変更時に1人だけ直し忘れて事故る！だから別表に分ける。', trap: '主キーに「重複あり」や「空欄(NULL)OK」を選んでしまう基本ミス。', mantra: '1セル1値・重複なし・空欄なしが主キー！' },
        { keys: ['排他制御', 'トランザクション'], analogy: '最後のコンサートの1席を2人が同時にポチったとき、先に触った人だけロックして順番待ちさせる「トイレの鍵」。', trap: '「高速化のためロックを外してよい」など安全性より速さを優先させるひっかけ。', mantra: '同時更新の二重事故はロック(排他制御)で防止！' },
        { keys: ['SQL', 'JOIN', 'GROUP BY', 'WHERE'], analogy: '名簿で「まず2年A組だけ絞り(WHERE) → 部活ごとに人数を数え(GROUP BY) → 多い順に並べる(ORDER BY)」手順！', trap: 'GROUP BY の後に集計前条件を WHERE に書くなど、実行順序の勘違い。', mantra: 'FROM→WHERE→GROUP BY→ORDER BY！' },
        { keys: ['二分探索'], analogy: '分厚い辞書で「た」を探すとき、1ページ目からめくらず真ん中を開いて半分ずつ捨てる方法。', trap: '整列していない配列にも使えると思い込むミス＆「mid + 1 / mid - 1」の書き忘れで無限ループ！', mantra: '整列済み限定！+1と-1で必ず範囲を縮める！' },
        { keys: ['バブル', '選択', '挿入', 'ソート'], analogy: 'トランプの手札を並べ替えるとき、隣どうし交換(バブル)・最小を抜いて先頭(選択)・隙間に差込(挿入)の3流派。', trap: '外側ループが n-1 回なのか n-2 までなのか、添字「0始まり」のズレ（オフバイワン）。', mantra: '小さい3〜5個の手札で1回動かして検算！' },
        { keys: ['2次元配列', 'フィルタ', 'Copy', 'ぼかし'], analogy: '模造紙に描いた絵の上から直接ペンキを塗りつぶすと、次のマスの見本まで汚れてしまう！だから透明フィルム(Copy)に描く。', trap: '外周マスまで 3×3 を参照して配列外エラーになるミスや Copy 未使用の直接上書き。', mantra: 'Copy分離＆外周は 1 〜 要素数-2！' },
        { keys: ['残差', '移動平均', '回帰'], analogy: '移動平均は「スマホのブレ補正」。強い補正（幅を広げる）ほど滑らかだが、急なカーブには遅れて反応し両端が欠ける。', trap: '「幅を広げると急変への反応が速くなる」「両端欠落が減る」という逆向き記述。', mantra: '幅広＝滑らか・反応鈍い・両端欠落増！' },
        { keys: ['相関', '因果', '交絡', 'シンプソン', '外れ値'], analogy: '「アイスの売上」と「水難事故数」は一緒に増えるけど原因は「気温(第3の要因)」。アイスを禁止しても事故は減らない！', trap: '相関係数 r が 0.9 近くあるだけで「AがBの原因」と飛びついてしまうワナ。', mantra: '相関≠因果！外れ値・U字・第3要因を疑え！' },
        { keys: ['仮説検定', 'p値', '有意水準', '帰無仮説'], analogy: '「このサイコロは普通(差がない)」と仮置きして振ったら、偶然では 2%(p=0.02) しか起きない偏りが出た→「普通じゃない！」と棄却。', trap: 'p値が小さいのに「棄却できない」と読んだり、逆に大きいのに「差がある」と断定する逆転。', mantra: 'p < 0.05 なら「偶然じゃない＝棄却」！' },
        { keys: ['帯グラフ', '割合', '構成比'], analogy: '「10人中8人賛成(80%)」と「100人中50人賛成(50%)」では、割合は前者が高いのに人数(実数)は後者が圧倒的に多い！', trap: '帯グラフの見た目長さ(%)だけで「人数が一番多い」と即断するひっかけ。', mantra: '帯グラフは必ず「母数×割合」で実数検算！' },
        { keys: ['箱ひげ', 'ヒストグラム', '二峰性'], analogy: '箱ひげ図は「身長の並びを4等分したしおり」。並んだ人数や平均点、山が2つあるかまでは分からない。', trap: '箱の中央線を「平均値」と読み違えたり、山の個数が箱ひげ図で分かると思い込むミス。', mantra: '箱ひげは中央値＆四分位のみ！平均・山数はNG！' },
        { keys: ['マルウェア', 'ソーシャル', 'フィッシング'], analogy: '部屋で水漏れしたら、雑巾で拭く前にまず元栓を閉める！ウイルス感染も同じでまずネットから切り離す。', trap: '「画面のサポート番号へ電話」「怪しいファイルだけ手動削除」を選んでしまうワナ。', mantra: '感染初動は「即ネット遮断」＆証拠保全！' },
        { keys: ['著作', '引用', '肖像', '公衆送信'], analogy: 'レポートの引用は「自分の料理(主)に、スパイス(従)として一言添えて産地を書く」イメージ。', trap: '「学校の文化祭＝非営利だから何でもWeb公開OK」という超定番の誤解。', mantra: '非営利でも無断Web公開NG！主従・区別・出所！' },
        { keys: ['待ち行列', 'シミュレーション'], analogy: 'レジが1台のコンビニで、前の客が会計中なら「前の客が終わった瞬間」が自分の会計スタート時刻！', trap: 'すでに窓口が空いているのに、到着時刻を無視して前の終了時刻を使ってしまうミス。', mantra: '開始＝max(到着, 前客終了)、待ち＝開始−到着！' },
        { keys: ['パリティ', '誤り検出'], analogy: '出席番号のチェックで「各横列・各縦列に必ず偶数個の○」と決めておけば、1か所だけ消えた交差点が一発でバレる！', trap: '2ビット同時に反転すると1の個数の偶奇が変わらず見抜けない点の見落とし。', mantra: '奇数になった行×列の交点1マスが犯人！' }
    ];

    function findDeepWhy(q) {
        const hay = `${q.unit || ''} ${q.prompt || ''} ${q.explain || ''}`;
        for (const r of DEEP_WHY_RULES) {
            if (r.keys.some((k) => hay.includes(k))) return r;
        }
        return {
            analogy: '長い問題文は「条件カード」を1枚ずつ机に並べて確認する感覚で読むと整理しやすいよ！',
            trap: '「正しいもの／誤っているもの」「単位」「以上／未満」の読み違いで2択まで絞ったあとに落としやすい。',
            mantra: '条件・単位・否定語を指差し確認して消去法！'
        };
    }

    function createDeepWhyWidget(q) {
        const wrap = document.createElement('div');
        wrap.className = 'deep-why-wrap';
        const st = loadStore();
        const ch = CHARS[st.favChar] || CHARS.penguin;
        const info = findDeepWhy(q);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-deep-why';
        btn.textContent = `🙋 ${ch.name}先生にもう1歩「なぜ？」を聞く`;
        const box = document.createElement('div');
        box.className = 'deep-why-box';
        box.innerHTML = `
            <div class="dw-card analogy"><strong>🧸 身近なたとえ話：</strong>${escapeHtml(info.analogy)}</div>
            <div class="dw-card trap"><strong>🕳️ 9割が引っかかるワナ：</strong>${escapeHtml(info.trap)}</div>
            <div class="dw-card mantra"><strong>🔑 本番3秒の合言葉：</strong>${escapeHtml(info.mantra)}</div>
        `;
        btn.addEventListener('click', () => {
            if (cfg && cfg.sound) cfg.sound.playClick();
            const open = box.classList.toggle('show');
            btn.classList.toggle('active', open);
            btn.textContent = open
                ? `▲ ${ch.name}先生の解説をたたむ`
                : `🙋 ${ch.name}先生にもう1歩「なぜ？」を聞く`;
        });
        wrap.appendChild(btn);
        wrap.appendChild(box);
        return wrap;
    }

    // --- 機能5：解説直後の「10秒ミニ確認クイズ（類題1問チャレンジ）」 ---
    const MINI_QUIZ_BANK = [
        { keys: ['音声', 'PCM', '標本化', '量子化'], q: '【類題】10,000Hz・8bit・モノラル(1ch)・10秒の非圧縮音声のデータ量は？', opts: ['100 KB', '800 KB', '200 KB'], ans: 0, msg: '10,000×8×1×10÷8 = 100,000 B = 100 KB！÷8を完璧に押さえたね！' },
        { keys: ['ハフマン', '固定長'], q: '【類題】6種類の文字を最小の固定長符号で表すと1文字何bit必要？', opts: ['2 bit', '3 bit', '4 bit'], ans: 1, msg: '2^2=4 < 6 <= 2^3=8 なので最小は 3 bit！' },
        { keys: ['UTF-8'], q: '【類題】UTF-8の3バイト文字テンプレート「1110xxxx 10xxxxxx 10xxxxxx」で文字情報に使えるxは合計何bit？', opts: ['12 bit', '16 bit', '24 bit'], ans: 1, msg: '4 + 6 + 6 = 16 bit！制御ビットを除くのがポイント！' },
        { keys: ['補数', '2進'], q: '【類題】8bitで +3 (00000011) の「2の補数（-3）」はどれ？', opts: ['11111100', '11111101', '10000011'], ans: 1, msg: '反転 11111100 に +1 して 11111101！' },
        { keys: ['論理', 'AND', 'OR', 'NOT'], q: '【類題】入力 A=1, B=0 のとき、出力が 1 になるゲートは？', opts: ['AND', 'OR', 'NOT A'], ans: 1, msg: 'ORは片方でも1なら出力1になるよ！' },
        { keys: ['公開鍵', '秘密鍵', '署名'], q: '【類題】送信者Aが「デジタル署名」を作るときに使う鍵は？', opts: ['Aの秘密鍵', 'Aの公開鍵', 'Bの公開鍵'], ans: 0, msg: '署名作成は自分の秘密鍵、検証は自分の公開鍵！' },
        { keys: ['主キー', '正規化'], q: '【類題】主キーとして絶対に守らなければならない条件は？', opts: ['重複なし・空欄(NULL)なし', '数値だけを使う'], ans: 0, msg: '各行を1つに特定するため重複も空欄もNG！' },
        { keys: ['SQL', 'GROUP BY', 'WHERE'], q: '【類題】SQLで行を条件で絞り込んでからグループ集計する正しい並び順は？', opts: ['WHERE → GROUP BY', 'GROUP BY → WHERE'], ans: 0, msg: '先にWHEREで行を絞ってからGROUP BYで集計！' },
        { keys: ['排他制御', 'トランザクション'], q: '【類題】在庫1個を2人が同時注文したときの二重販売を防ぐ仕組みは？', opts: ['排他制御（ロック）', 'ハフマン符号化'], ans: 0, msg: '同時更新をロックで調停する排他制御が鉄則！' },
        { keys: ['二分探索'], q: '【類題】要素数1,000の昇順配列を二分探索するとき、最大比較回数のおよその目安は？', opts: ['約10回', '約500回', '約1,000回'], ans: 0, msg: '2^10 = 1,024 なのでわずか10回程度で見つかる！' },
        { keys: ['バブル', '選択', '挿入', 'ソート'], q: '【類題】要素数5の配列で隣どうし全比較する標準バブルソートの比較回数は？', opts: ['10回', '15回', '25回'], ans: 0, msg: '5 × (5 - 1) ÷ 2 = 10回！' },
        { keys: ['仮説検定', 'p値', '有意水準'], q: '【類題】有意水準5%（0.05）で p値 = 0.02 だったときの結論は？', opts: ['帰無仮説を棄却する（差あり）', '帰無仮説を棄却できない'], ans: 0, msg: 'p=0.02 < 0.05 なので偶然とは言い難く棄却する！' },
        { keys: ['相関', '因果', '交絡'], q: '【類題】相関係数 r = 0.92 だったとき、言えることとして正しいのは？', opts: ['強い正の相関がある', '必ずXがYの原因だ'], ans: 0, msg: '相関が強いだけで因果関係は断定できない！' },
        { keys: ['帯グラフ', '割合'], q: '【類題】A組(20人)の賛成率80%とB組(100人)の賛成率30%、実数が多いのは？', opts: ['A組（16人）', 'B組（30人）'], ans: 1, msg: '母数×割合で検算するとB組の30人の方が圧倒的に多い！' },
        { keys: ['著作', '引用'], q: '【類題】非営利の文化祭公式Webサイトに他人の商業写真を無断掲載するのは？', opts: ['OK（非営利だから）', 'NG（公衆送信権の侵害）'], ans: 1, msg: '非営利でも不特定多数へのWeb公開(公衆送信)は無断NG！' },
        { keys: ['マルウェア', '感染', '初動'], q: '【類題】不審なファイルを開いて感染が疑われたとき、最優先の初動は？', opts: ['LAN切断・Wi-Fiオフ', '怪しいファイルを削除して再起動'], ans: 0, msg: '被害拡大と情報流出を止めるためまずネット遮断！' },
        { keys: ['箱ひげ'], q: '【類題】箱ひげ図から「読み取れない」ものはどれ？', opts: ['中央値・四分位範囲', '平均値・山の個数(二峰性)'], ans: 1, msg: '箱ひげ図から平均値や分布の山数は読み取れない！' },
        { keys: ['移動平均'], q: '【類題】移動平均の日数幅を「3日 → 7日」に広げると何が起きる？', opts: ['滑らかになり急変への反応が鈍る', '急変への反応が速く鋭くなる'], ans: 0, msg: '幅が広いほどノイズが減るが、反応が鈍く両端欠落も増える！' },
        { keys: ['待ち行列'], q: '【類題】客が「10:02到着」で前の客が「10:05終了」のとき、この客の処理開始時刻は？', opts: ['10:02', '10:05'], ans: 1, msg: '窓口が空く10:05まで待つため max(10:02, 10:05) = 10:05！' }
    ];

    function findMiniQuiz(q) {
        const hay = `${q.unit || ''} ${q.prompt || ''} ${q.explain || ''}`;
        for (const item of MINI_QUIZ_BANK) {
            if (item.keys.some((k) => hay.includes(k))) return item;
        }
        return null;
    }

    function createMiniConfirmQuiz(q, secId, emphasize = false) {
        const item = findMiniQuiz(q);
        const wrap = document.createElement('div');
        wrap.className = 'mini-quiz-wrap';
        if (!item) return wrap;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-mini-quiz-open' + (emphasize ? ' emphasize' : '');
        btn.textContent = '⚡ 10秒ミニ確認クイズ（類題1問）';
        const box = document.createElement('div');
        box.className = 'mini-quiz-box';
        const optsHtml = item.opts.map((o, i) => `<button type="button" class="mq-opt-btn" data-mi="${i}">${escapeHtml(o)}</button>`).join('');
        box.innerHTML = `<div class="mq-q">${escapeHtml(item.q)}</div><div class="mq-opts">${optsHtml}</div><div class="mq-res"></div>`;
        btn.addEventListener('click', () => {
            if (cfg && cfg.sound) cfg.sound.playClick();
            const open = box.classList.toggle('show');
            btn.classList.toggle('active', open);
        });
        box.querySelectorAll('.mq-opt-btn').forEach((ob) => {
            ob.addEventListener('click', () => {
                const pick = Number(ob.dataset.mi);
                const resEl = box.querySelector('.mq-res');
                box.querySelectorAll('.mq-opt-btn').forEach((b) => b.classList.remove('ok', 'ng'));
                if (pick === item.ans) {
                    ob.classList.add('ok');
                    if (cfg && cfg.sound) cfg.sound.playSuccess();
                    resEl.className = 'mq-res ok';
                    resEl.textContent = `🎉 定着OK！${item.msg}`;
                } else {
                    ob.classList.add('ng');
                    if (cfg && cfg.sound) cfg.sound.playAlert();
                    resEl.className = 'mq-res ng';
                    resEl.textContent = '惜しい！もう1度だけ選択肢を比べてみよう！';
                }
            });
        });
        wrap.appendChild(btn);
        wrap.appendChild(box);
        return wrap;
    }

    // --- 機能6：図表タップ拡大ズーム ---
    function closeVisualZoom() {
        const modal = $('boost-zoom-modal');
        if (modal) modal.classList.remove('show');
    }

    function openVisualZoom(targetEl, labelText) {
        if (!targetEl) return;
        let modal = $('boost-zoom-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'boost-zoom-modal';
            modal.className = 'boost-zoom-modal';
            modal.innerHTML = `
                <div class="boost-zoom-card" role="dialog" aria-modal="true" aria-label="図表拡大表示">
                    <div class="boost-zoom-head">
                        <strong id="boost-zoom-title">🔍 図表の拡大表示</strong>
                        <button type="button" id="btn-zoom-close" class="gl-pop-close">✕ 閉じる</button>
                    </div>
                    <div id="boost-zoom-body" class="boost-zoom-body"></div>
                </div>
            `;
            document.body.appendChild(modal);
            modal.addEventListener('click', (e) => {
                if (e.target === modal) closeVisualZoom();
            });
            const cb = modal.querySelector('#btn-zoom-close');
            if (cb) cb.addEventListener('click', closeVisualZoom);
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') closeVisualZoom();
            });
        }
        const tEl = modal.querySelector('#boost-zoom-title');
        const bEl = modal.querySelector('#boost-zoom-body');
        if (tEl) tEl.textContent = `🔍 ${labelText || '図表の拡大表示'}`;
        if (bEl) {
            bEl.innerHTML = '';
            const clone = targetEl.cloneNode(true);
            clone.querySelectorAll('.btn-zoom-visual').forEach((x) => x.remove());
            // SVG内のID重複衝突を回避
            let idIdx = 0;
            const idMap = {};
            clone.querySelectorAll('svg [id]').forEach((node) => {
                const oldId = node.getAttribute('id');
                if (!oldId) return;
                const newId = `zoom_${oldId}_${++idIdx}`;
                idMap[oldId] = newId;
                node.setAttribute('id', newId);
            });
            if (Object.keys(idMap).length > 0) {
                clone.querySelectorAll('svg *').forEach((node) => {
                    ['marker-end', 'marker-start', 'fill', 'stroke', 'clip-path', 'filter'].forEach((attr) => {
                        const v = node.getAttribute(attr);
                        if (!v || !v.includes('url(#')) return;
                        let nv = v;
                        Object.entries(idMap).forEach(([o, n]) => {
                            nv = nv.split(`url(#${o})`).join(`url(#${n})`);
                        });
                        if (nv !== v) node.setAttribute(attr, nv);
                    });
                });
            }
            bEl.appendChild(clone);
        }
        modal.classList.add('show');
        if (cfg && cfg.sound) cfg.sound.playClick();
    }

    function attachVisualZoom() {
        const content = $('passage-content');
        if (!content) return;
        content.querySelectorAll('.svg-frame').forEach((frame) => {
            if (frame.dataset.zoomReady === '1') return;
            frame.dataset.zoomReady = '1';
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn-zoom-visual';
            btn.textContent = '🔍 拡大';
            const cap = frame.querySelector('.fig-cap');
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openVisualZoom(frame, cap ? cap.textContent.trim() : '図表の拡大表示');
            });
            frame.appendChild(btn);
        });
        content.querySelectorAll('table.exam-table').forEach((tbl) => {
            if (tbl.dataset.zoomReady === '1') return;
            tbl.dataset.zoomReady = '1';
            const bar = document.createElement('div');
            bar.className = 'tbl-zoom-bar';
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn-zoom-visual inline';
            btn.textContent = '🔍 表を拡大表示';
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openVisualZoom(tbl, '表の拡大表示');
            });
            bar.appendChild(btn);
            tbl.parentElement.insertBefore(bar, tbl);
        });
    }

    // ========================================================================
    // 🗺️ 第3弾「家庭教師レベル」4大アップグレード (v4.0：案1・2・3・6)
    //  1. 30秒でつかむ！大問全体マップ＆小問ショートカット
    //  2. 選択肢どうしの「“違い”だけ自動ハイライト比較」（完全ネタバレなし）
    //  3. 設問ごと「3ステップ思考レシピ（チェックリスト式解き方ナビ）」
    //  6. 「なぜ落とした？」ミス原因タグ分析 ＆ 最短＋15点作戦ボード
    // ========================================================================

    // --- 機能1：30秒でつかむ！大問全体マップ＆小問ショートカット ---
    function mountSectionOverviewMap(secId) {
        const content = $('passage-content');
        if (!content || !cfg || !cfg.data || !Array.isArray(cfg.data.sections)) return;
        const old = $('boost-sec-map');
        if (old) old.remove();
        const sec = cfg.data.sections.find((s) => s.id === secId);
        if (!sec) return;

        const isOpen = boostState.secMapOpen[secId] !== undefined
            ? Boolean(boostState.secMapOpen[secId])
            : Boolean(boostState.guideMode);

        const subBlocks = Array.from(content.querySelectorAll('.sub-block'));
        const jumpItems = subBlocks.map((blk, i) => {
            const h4 = blk.querySelector('h4');
            const raw = h4 ? (h4.textContent || '').trim() : `小問${i + 1}`;
            const short = raw.length > 22 ? raw.slice(0, 22) + '…' : raw;
            return { idx: i, title: short };
        });

        const unitSet = [];
        (sec.questions || []).forEach((q) => {
            const cleaned = String(q.unit || '').replace(/^第\d章[：:\s]*/, '').trim();
            if (cleaned && !unitSet.includes(cleaned) && unitSet.length < 5) unitSet.push(cleaned);
        });

        const wrap = document.createElement('section');
        wrap.id = 'boost-sec-map';
        wrap.className = 'sec-overview-map';

        const jumpsHtml = jumpItems.length > 0
            ? `<div class="sec-map-jumps">${jumpItems.map((it) => `<button type="button" class="sec-map-jump" data-sb="${it.idx}">📍 ${escapeHtml(it.title)}</button>`).join('')}</div>`
            : '';
        const unitsHtml = unitSet.length > 0
            ? `<div class="sec-map-units">${unitSet.map((u) => `<span class="sec-map-unit-chip">${escapeHtml(u)}</span>`).join('')}</div>`
            : '';

        wrap.innerHTML = `
            <div class="sec-map-head">
                <span class="sec-map-title">🗺️ 30秒全体マップ：${escapeHtml(sec.shortTitle)}（${sec.scoreTotal}点 ／ 目安${sec.targetMinutes}分 ／ 全${(sec.questions || []).length}空欄）</span>
                <button type="button" id="btn-sec-map-toggle" class="sec-map-toggle">${isOpen ? 'たたむ' : '開く'}</button>
            </div>
            <div class="sec-map-body"${isOpen ? '' : ' style="display:none;"'}>
                ${unitsHtml}
                ${jumpsHtml}
            </div>
        `;

        const tb = content.querySelector('.passage-toolbar');
        if (tb) tb.insertAdjacentElement('afterend', wrap);
        else content.insertBefore(wrap, content.firstChild);

        const tog = wrap.querySelector('#btn-sec-map-toggle');
        const body = wrap.querySelector('.sec-map-body');
        if (tog && body) {
            tog.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                const nowOpen = body.style.display === 'none';
                boostState.secMapOpen[secId] = nowOpen;
                body.style.display = nowOpen ? '' : 'none';
                tog.textContent = nowOpen ? 'たたむ' : '開く';
            });
        }
        wrap.querySelectorAll('.sec-map-jump').forEach((jb) => {
            jb.addEventListener('click', () => {
                const target = subBlocks[Number(jb.dataset.sb || 0)];
                if (!target) return;
                if (cfg && cfg.sound) cfg.sound.playClick();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                document.querySelectorAll('.boost-jump-flash').forEach((el) => el.classList.remove('boost-jump-flash'));
                target.classList.add('boost-jump-flash');
                setTimeout(() => target.classList.remove('boost-jump-flash'), 2000);
            });
        });
    }

    // --- 機能2：選択肢どうしの「“違い”だけ自動ハイライト比較」（完全ネタバレなし） ---
    function tokenizeChoiceText(text) {
        const re = /([0-9]+(?:[.,][0-9]+)?(?:\s*(?:bit|Byte|KB|MB|Hz|回|人|%|秒|点|行))?|[A-Za-z_][A-Za-z0-9_[\]()+\-*/]*|[一-龥々]+|[ァ-ヶー]+|[ぁ-ん]+|.)/g;
        return String(text || '').match(re) || [];
    }

    function applyChoiceDiffHighlight(card, sh, on) {
        if (!card || !sh || !Array.isArray(sh.opts)) return;
        const btns = Array.from(card.querySelectorAll('.choice-btn'));
        if (!btns.length) return;

        if (!on) {
            btns.forEach((btn) => {
                const sp = btn.querySelectorAll('span')[1];
                if (sp && sp.dataset.origText !== undefined) {
                    sp.textContent = sp.dataset.origText;
                }
            });
            return;
        }

        // sh.ans / sh.ansList は一切参照しない（純粋なテキスト間比較のみ）
        const tokenLists = btns.map((btn) => {
            const sp = btn.querySelectorAll('span')[1];
            if (!sp) return [];
            if (sp.dataset.origText === undefined) sp.dataset.origText = sp.textContent || '';
            return tokenizeChoiceText(sp.dataset.origText);
        });

        const docFreq = {};
        tokenLists.forEach((toks) => {
            const seen = new Set();
            toks.forEach((tk) => {
                const key = tk.trim();
                if (!key) return;
                if (!seen.has(key)) {
                    seen.add(key);
                    docFreq[key] = (docFreq[key] || 0) + 1;
                }
            });
        });

        const commonThreshold = Math.max(2, btns.length - 1);
        btns.forEach((btn, i) => {
            const sp = btn.querySelectorAll('span')[1];
            if (!sp) return;
            const toks = tokenLists[i];
            sp.innerHTML = toks.map((tk) => {
                const trimmed = tk.trim();
                if (!trimmed) return escapeHtml(tk);
                const freq = docFreq[trimmed] || 0;
                if (freq >= commonThreshold) {
                    return `<span class="diff-common">${escapeHtml(tk)}</span>`;
                }
                const isMeaningful = trimmed.length >= 2 || /[0-9A-Za-z+\-×÷=<>]/.test(trimmed);
                if (isMeaningful) {
                    return `<span class="diff-unique">${escapeHtml(tk)}</span>`;
                }
                return escapeHtml(tk);
            }).join('');
        });
    }

    function attachChoiceDiffToggle(card, q, sh) {
        if (!card || !q || !sh || sh.format === 'ab' || !Array.isArray(sh.opts) || sh.opts.length < 3) return;
        const avgLen = sh.opts.reduce((s, o) => s + String(o || '').length, 0) / sh.opts.length;
        if (avgLen < 6) return;
        const assistBar = card.querySelector('.q-assist-bar');
        if (!assistBar || assistBar.querySelector('.btn-formula-assist.diff')) return;

        const isOn = Boolean(boostState.diffHighlightOn[q.id]);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-formula-assist diff' + (isOn ? ' active' : '');
        btn.textContent = isOn ? '🔍 違い強調: ON（戻す）' : '🔍 選択肢の違いだけ強調';
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (cfg && cfg.sound) cfg.sound.playClick();
            boostState.diffHighlightOn[q.id] = !boostState.diffHighlightOn[q.id];
            const nowOn = Boolean(boostState.diffHighlightOn[q.id]);
            btn.classList.toggle('active', nowOn);
            btn.textContent = nowOn ? '🔍 違い強調: ON（戻す）' : '🔍 選択肢の違いだけ強調';
            applyChoiceDiffHighlight(card, sh, nowOn);
        });
        assistBar.appendChild(btn);
        if (isOn) applyChoiceDiffHighlight(card, sh, true);
    }

    // --- 機能3：設問ごと「3ステップ思考レシピ（チェックリスト式解き方ナビ）」 ---
    function buildStepRecipe(q, sh) {
        const hay = `${q.unit || ''} ${q.prompt || ''}`;
        if (sh && sh.format === 'ab') {
            return [
                '記述 a だけを読み、本文・条件と照らして ○ か × か先に決める',
                '記述 b だけを読み、ひっかけ語（必ず・不要・非営利など）を確認して ○/× を決める',
                '上の「○/× 仕分けボタン」を押して光った1選択肢を選ぶ'
            ];
        }
        if (sh && sh.multi > 1) {
            return [
                `選ぶ個数（${sh.multi}つ）と条件（正しいもの／誤っているもの）を確認する`,
                '絶対に違う選択肢から ✂️ 消去法で2つ以上カットする',
                `残った選択肢から条件に完全一致する ${sh.multi}つ を選ぶ`
            ];
        }
        if (/プログラム|DNCL|配列|ループ|関数|ソート|探索/.test(hay)) {
            return [
                '添字が0始まりか・ループの開始と終了値（n-1 / n-2）を確認する',
                '小さい例やライブトレース（▶ 1歩進める）で1〜2周だけ変数を追う',
                '空欄に選択肢を仮はめ込みして、左ペインのコードが自然に動くか確かめる'
            ];
        }
        if (/計算|データ量|ビット|バイト|Hz|UTF-8|補数|期待値|実数|割合|偏差値|比較回数/.test(hay)) {
            return [
                '問題文から必要な数値・単位（bit/Byte・%・秒・人）を抜き出す',
                '「🧮 計算の型」を開き、公式の型に数値をそのまま当てはめる',
                '最後の「÷8」や「切り捨て/四捨五入」「単位換算」をもう1回だけ検算する'
            ];
        }
        if (/図|表|グラフ|散布図|残差|箱ひげ|移動平均|クロス集計/.test(hay)) {
            return [
                'グラフの縦軸・横軸のラベルと単位（人数か％か）を「🔍 拡大」で確認する',
                '外れ値・母数の違い・逆転現象（層別や期間）がないか目を光らせる',
                '「🔍 選択肢の違いだけ強調」で数値や条件語を見比べて1つに絞る'
            ];
        }
        return [
            '問題文の条件語（「正しいもの」「誤っているもの」「もっとも適当」）を確認する',
            '左ペインの該当箇所へジャンプし、分からない語は「📖 用語解説」で調べる',
            '「🔍 選択肢の違いだけ強調」や ✂️ 消去法で候補を2択まで絞って決定する'
        ];
    }

    function attachStepRecipe(card, q, sh) {
        const panel = card.querySelector('.guide-panel');
        const btnRow = panel ? panel.querySelector('.guide-step-btns') : null;
        if (!panel || !btnRow || btnRow.querySelector('.btn-guide-step.recipe')) return;

        const steps = buildStepRecipe(q, sh);
        if (!boostState.recipeChecked[q.id]) boostState.recipeChecked[q.id] = new Set();
        const chkSet = boostState.recipeChecked[q.id];
        const isOpen = Boolean(boostState.recipeOpen[q.id]);

        const tog = document.createElement('button');
        tog.type = 'button';
        tog.className = 'btn-guide-step recipe' + (isOpen ? ' active' : '');
        const updateTogLabel = () => {
            tog.textContent = `🧭 思考レシピ (${chkSet.size}/${steps.length})`;
        };
        updateTogLabel();

        const box = document.createElement('div');
        box.className = 'recipe-box' + (isOpen ? ' show' : '');
        box.innerHTML = steps.map((txt, i) => {
            const done = chkSet.has(i);
            return `<button type="button" class="recipe-step-btn${done ? ' done' : ''}" data-ri="${i}"><span class="rc-chk">${done ? '✅' : '☐'}</span><span class="rc-txt">STEP${i + 1}：${escapeHtml(txt)}</span></button>`;
        }).join('');

        tog.addEventListener('click', (e) => {
            e.stopPropagation();
            if (cfg && cfg.sound) cfg.sound.playClick();
            boostState.recipeOpen[q.id] = !boostState.recipeOpen[q.id];
            const nowOpen = Boolean(boostState.recipeOpen[q.id]);
            tog.classList.toggle('active', nowOpen);
            box.classList.toggle('show', nowOpen);
        });
        box.querySelectorAll('.recipe-step-btn').forEach((sb) => {
            sb.addEventListener('click', (e) => {
                e.stopPropagation();
                if (cfg && cfg.sound) cfg.sound.playLightOn();
                const ri = Number(sb.dataset.ri || 0);
                if (chkSet.has(ri)) chkSet.delete(ri);
                else chkSet.add(ri);
                const done = chkSet.has(ri);
                sb.classList.toggle('done', done);
                const icon = sb.querySelector('.rc-chk');
                if (icon) icon.textContent = done ? '✅' : '☐';
                updateTogLabel();
            });
        });

        btnRow.appendChild(tog);
        panel.appendChild(box);
    }

    // --- 機能6：「なぜ落とした？」ミス原因タグ分析 ＆ 最短＋15点作戦ボード ---
    const MISS_TAG_DEFS = [
        { key: 'knowledge', icon: '📚', label: '知識不足', color: '#60A5FA', advice: '下の「弱点アプリ直行リンク」と「📖 用語解説ON」で基礎用語を固めれば一気に＋15点狙える！' },
        { key: 'calc', icon: '🧮', label: '計算ミス', color: '#FACC15', advice: '最後の「÷8（bit→Byte）」と「境界の±1」をミニ検算シミュレータで2回確認するだけで＋12点！' },
        { key: 'read', icon: '👀', label: '読み違い', color: '#F472B6', advice: '「正しいもの／誤っているもの」「単位」「母数」に蛍光ペン🟡を引く習慣だけで＋10〜15点！' },
        { key: 'time', icon: '⏱️', label: '時間不足', color: '#FB923C', advice: '第1問を12分で切り上げ、30秒迷う問は🚩見直しで飛ばす時間配分で＋10点！' }
    ];

    function getMissTagMap() {
        const st = loadStore();
        return (cfg && st.missTags && st.missTags[cfg.volId]) || {};
    }

    function setMissTag(qId, tagKey) {
        if (!cfg || !qId) return;
        const st = loadStore();
        if (!st.missTags) st.missTags = {};
        if (!st.missTags[cfg.volId]) st.missTags[cfg.volId] = {};
        if (st.missTags[cfg.volId][qId] === tagKey) {
            delete st.missTags[cfg.volId][qId];
        } else {
            st.missTags[cfg.volId][qId] = tagKey;
        }
        saveStore(st);
    }

    function createMissTagRow(q, onChangeCb) {
        const row = document.createElement('div');
        row.className = 'miss-tag-row';
        const lbl = document.createElement('span');
        lbl.className = 'miss-lbl';
        lbl.textContent = '失点原因メモ：';
        row.appendChild(lbl);

        const curTag = getMissTagMap()[q.id] || null;
        MISS_TAG_DEFS.forEach((def) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn-miss-tag' + (curTag === def.key ? ' active' : '');
            btn.dataset.tk = def.key;
            btn.textContent = `${def.icon} ${def.label}`;
            btn.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                setMissTag(q.id, def.key);
                const nowTag = getMissTagMap()[q.id] || null;
                row.querySelectorAll('.btn-miss-tag').forEach((b) => {
                    b.classList.toggle('active', b.dataset.tk === nowTag);
                });
                if (onChangeCb) onChangeCb();
            });
            row.appendChild(btn);
        });
        return row;
    }

    function refreshMissStrategyCard(res) {
        const card = $('boost-miss-strategy-card');
        if (!card) return;
        const map = getMissTagMap();
        const wrongIds = new Set((res && Array.isArray(res.wrongQs) ? res.wrongQs : []).map((x) => x.q.id));
        const counts = { knowledge: 0, calc: 0, read: 0, time: 0 };
        let taggedTotal = 0;
        Object.entries(map).forEach(([qId, tk]) => {
            if ((wrongIds.size === 0 || wrongIds.has(qId)) && counts[tk] !== undefined) {
                counts[tk] += 1;
                taggedTotal += 1;
            }
        });

        let topDef = null;
        MISS_TAG_DEFS.forEach((d) => {
            if (counts[d.key] > 0 && (!topDef || counts[d.key] > counts[topDef.key])) topDef = d;
        });

        const barsHtml = MISS_TAG_DEFS.map((d) => {
            const cnt = counts[d.key];
            const pct = taggedTotal > 0 ? Math.round((cnt / taggedTotal) * 100) : 0;
            return `
                <div class="miss-bar-row">
                    <span class="miss-bar-lbl">${d.icon} ${d.label}</span>
                    <span class="miss-bar-track"><span class="miss-bar-fill" style="width:${pct}%; background:${d.color};"></span></span>
                    <span class="miss-bar-cnt">${cnt}件</span>
                </div>
            `;
        }).join('');

        const adviceHtml = topDef
            ? `<div class="miss-advice-box"><strong>🎯 最優先＋15点作戦（${topDef.icon} ${topDef.label} 対策）：</strong>${escapeHtml(topDef.advice)}</div>`
            : `<div class="miss-advice-box muted">下の不正解カードの「失点原因メモ（📚知識 / 🧮計算 / 👀読み違い / ⏱️時間）」をタップすると、あなた専用の＋15点作戦が自動作成されます！</div>`;

        card.innerHTML = `
            <h4>🏷️ 失点原因グラフ ＆ 本番まで＋15点伸ばす最短作戦ボード</h4>
            <div class="miss-strat-bars">${barsHtml}</div>
            ${adviceHtml}
        `;
    }

    // ========================================================================
    // 🎛️ 第4弾「理解の最終進化」5大アップグレード (v5.0)
    //  1. 迷わない！「3つの学習コース 1タップ切替プリセット」
    //  2. 設問文の「引っかけ注意語 自動強調マーカー」
    //  3. 4大ラスボス単元「触って納得！ミニ実験室」（論理/二分探索/ハフマン/SQL）
    //  4. 結果画面「ここが証拠！」図表・DNCLインライン覗き見
    //  5. 大問クリア直後「この大問で手に入れた3つの武器」ミニまとめカード
    // ========================================================================

    // --- 機能1：3つの学習コース 1タップ切替プリセット ---
    function syncCoursePresetBarUI() {
        const bar = $('boost-course-bar');
        if (!bar) return;
        bar.querySelectorAll('.btn-course-preset').forEach((b) => {
            b.classList.toggle('active', b.dataset.preset === boostState.coursePreset);
        });
        const tBtn = $('btn-trap-mark-toggle');
        if (tBtn) {
            const active = Boolean(boostState.trapMarkOn || boostState.guideMode) && !boostState.gachiMode;
            tBtn.classList.toggle('on', active);
            tBtn.textContent = active ? '⚡ 引っかけ語: ON' : '⚡ 引っかけ語: OFF';
            tBtn.disabled = Boolean(boostState.gachiMode);
        }
    }

    function applyCoursePreset(preset, silent = false) {
        if (!['deep', 'normal', 'gachi'].includes(preset)) preset = 'normal';
        boostState.coursePreset = preset;
        const curSec = cfg && cfg.state ? cfg.state.currentSecId : '';

        if (preset === 'deep') {
            boostState.gachiMode = false;
            boostState.guideMode = true;
            boostState.guideUsed = true;
            boostState.glossaryOn = true;
            boostState.dnclRubyOn = true;
            boostState.trapMarkOn = true;
            boostState.focusMode = true;
            if (curSec) boostState.secMapOpen[curSec] = true;
            document.body.classList.remove('boost-gachi-mode');
            if (cfg && cfg.state) cfg.state.timerPaused = true;
        } else if (preset === 'gachi') {
            boostState.gachiMode = true;
            boostState.guideMode = false;
            boostState.glossaryOn = false;
            boostState.dnclRubyOn = false;
            boostState.trapMarkOn = false;
            boostState.focusMode = false;
            boostState.compactPassageOn = false;
            if (curSec) boostState.secMapOpen[curSec] = false;
            closeGlossaryPop();
            stopInlineTraceAuto();
            hideDirPill();
            applyCompactPassageMode();
            document.body.classList.add('boost-gachi-mode');
            if (cfg && cfg.state && cfg.state.mode !== 'drill') cfg.state.timerPaused = false;
        } else {
            boostState.gachiMode = false;
            boostState.guideMode = false;
            boostState.glossaryOn = false;
            boostState.dnclRubyOn = false;
            boostState.trapMarkOn = false;
            boostState.focusMode = false;
            if (curSec) boostState.secMapOpen[curSec] = false;
            document.body.classList.remove('boost-gachi-mode');
            if (cfg && cfg.state && cfg.state.mode !== 'drill') cfg.state.timerPaused = false;
        }

        if (cfg && cfg.updateTimerUI) cfg.updateTimerUI();
        syncGuideExamBtn();
        if (curSec) {
            applyDnclRuby(curSec);
            applyGlossaryMarkup(curSec);
            syncStudyToolbarUI(curSec);
            mountSectionOverviewMap(curSec);
        }
        if (cfg && cfg.rerenderQuestions) cfg.rerenderQuestions();
        syncCoursePresetBarUI();

        if (!silent && cfg && cfg.sound) {
            cfg.sound.playClick();
            if (preset === 'deep') showCheer('custom', '🐣 とことん理解コース！用語・日本語訳・1問集中・引っかけ強調を全部ONにしたよ！');
            else if (preset === 'gachi') hideCheer();
        }
    }

    function mountCoursePresetBar() {
        const tabsBar = $('sec-tabs-bar');
        if (!tabsBar || !tabsBar.parentElement) return;
        let bar = $('boost-course-bar');
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'boost-course-bar';
            bar.className = 'course-preset-bar';
            bar.setAttribute('aria-label', '学習コース切替');
            bar.innerHTML = `
                <div class="course-preset-left">
                    <span class="course-preset-lbl">学習コース：</span>
                    <button type="button" class="btn-course-preset" data-preset="deep">🐣 とことん理解</button>
                    <button type="button" class="btn-course-preset" data-preset="normal">🎯 標準演習</button>
                    <button type="button" class="btn-course-preset gachi" data-preset="gachi">🔥 本番ガチ60分</button>
                </div>
                <div class="course-preset-right">
                    <button type="button" id="btn-trap-mark-toggle" class="btn-trap-toggle">⚡ 引っかけ語: OFF</button>
                    <button type="button" id="btn-open-tour" class="btn-tour-open" title="最初の10秒ガイドをもう一度見る">❓ 使い方</button>
                </div>
            `;
            tabsBar.parentElement.insertBefore(bar, tabsBar);
            bar.querySelectorAll('.btn-course-preset').forEach((btn) => {
                btn.addEventListener('click', () => applyCoursePreset(btn.dataset.preset));
            });
            const tBtn = bar.querySelector('#btn-trap-mark-toggle');
            if (tBtn) {
                tBtn.addEventListener('click', () => {
                    if (boostState.gachiMode) return;
                    if (cfg && cfg.sound) cfg.sound.playClick();
                    boostState.trapMarkOn = !boostState.trapMarkOn;
                    document.querySelectorAll('#questions-list .q-card[data-qid]').forEach(applyTrapWordHighlight);
                    syncCoursePresetBarUI();
                });
            }
            const tourBtn = bar.querySelector('#btn-open-tour');
            if (tourBtn) {
                tourBtn.addEventListener('click', () => {
                    if (cfg && cfg.sound) cfg.sound.playClick();
                    openBoostTourModal(0);
                });
            }
        }
        syncCoursePresetBarUI();
    }

    // --- 機能2：設問文の「引っかけ注意語 自動強調マーカー」 ---
    const TRAP_NEG_RE = /(誤っているもの|適切でないもの|正しくないもの|該当しない|含まない|不要|必ず|すべて|2つ選べ|二つ選べ|非営利|無断|だけ|のみ)/g;
    const TRAP_UNIT_RE = /(未満|以下|以上|より大き|より小さ|切り捨て|四捨五入|KiB|Byte|bit|KB|MB|Hz|bps|0始まり|昇順|降順)/g;

    function highlightTrapText(raw) {
        const safe = escapeHtml(raw);
        return safe
            .replace(TRAP_NEG_RE, '<mark class="trap-mark neg">$1</mark>')
            .replace(TRAP_UNIT_RE, '<mark class="trap-mark unit">$1</mark>');
    }

    function applyTrapWordHighlight(card) {
        if (!card) return;
        const on = Boolean(boostState.trapMarkOn || boostState.guideMode) && !boostState.gachiMode;
        const targets = [];
        const pr = card.querySelector('.q-prompt');
        if (pr) targets.push(pr);
        card.querySelectorAll('.ab-stmt-row').forEach((row) => {
            const sp = row.querySelectorAll('span')[1];
            if (sp && !sp.classList.contains('ab-tag')) targets.push(sp);
        });
        targets.forEach((el) => {
            if (el.dataset.origTrapText === undefined) {
                el.dataset.origTrapText = el.textContent || '';
            }
            if (!on) {
                el.textContent = el.dataset.origTrapText;
            } else {
                el.innerHTML = highlightTrapText(el.dataset.origTrapText);
            }
        });
    }

    // --- 機能3：8種ラスボス単元「触って納得！ミニ実験室」 ---
    function detectMiniLabKind(q) {
        const hay = `${q.unit || ''} ${q.prompt || ''}`;
        if (/サブネット|IPv4|ネットワーク部/.test(hay)) return 'subnet';
        if (/パリティ|誤り検出|誤り訂正/.test(hay)) return 'parity';
        if (/モンテカルロ|四分円|円周率/.test(hay)) return 'monte';
        if (/移動平均|外れ値|残差|散布図|相関係数/.test(hay)) return 'stat_vis';
        if (/論理回路|ゲート|ド・モルガン|\bAND\b|\bOR\b|\bNOT\b/.test(hay)) return 'logic';
        if (/二分探索|bsearch/.test(hay)) return 'bsearch';
        if (/ハフマン|接頭語/.test(hay)) return 'huffman';
        if (/\bSQL\b|\bSELECT\b|\bGROUP BY\b|\bWHERE\b|\bORDER BY\b/.test(hay)) return 'sql';
        return '';
    }

    function renderMiniLabContent(box, kind) {
        box.innerHTML = '';
        box.addEventListener('click', (e) => e.stopPropagation());

        if (kind === 'logic') {
            const st = { A: 0, B: 0, C: 0 };
            box.innerHTML = `
                <div class="lab-title">⚡ ミニ論理回路スイッチ実験：Y = (NOT A) AND (B OR C)</div>
                <div class="lab-sw-row">
                    <button type="button" class="lab-sw-btn" data-in="A">A = 0</button>
                    <button type="button" class="lab-sw-btn" data-in="B">B = 0</button>
                    <button type="button" class="lab-sw-btn" data-in="C">C = 0</button>
                </div>
                <div class="lab-gate-flow">
                    <span class="lab-gate-node" id="lab-n-nota">NOT A = 1</span>
                    <span class="lab-gate-arrow">＋</span>
                    <span class="lab-gate-node" id="lab-n-bc">B OR C = 0</span>
                    <span class="lab-gate-arrow">→</span>
                    <span class="lab-gate-node out" id="lab-n-y">出力 Y = 0</span>
                </div>
            `;
            const paint = () => {
                const nA = st.A ? 0 : 1;
                const bc = (st.B || st.C) ? 1 : 0;
                const y = (nA && bc) ? 1 : 0;
                box.querySelectorAll('.lab-sw-btn').forEach((b) => {
                    const k = b.dataset.in;
                    b.textContent = `${k} = ${st[k]}`;
                    b.classList.toggle('on', st[k] === 1);
                });
                const eA = box.querySelector('#lab-n-nota');
                const eBC = box.querySelector('#lab-n-bc');
                const eY = box.querySelector('#lab-n-y');
                eA.textContent = `NOT A = ${nA}`; eA.classList.toggle('on', nA === 1);
                eBC.textContent = `B OR C = ${bc}`; eBC.classList.toggle('on', bc === 1);
                eY.textContent = `出力 Y = ${y}`; eY.classList.toggle('on', y === 1);
            };
            box.querySelectorAll('.lab-sw-btn').forEach((b) => {
                b.addEventListener('click', () => {
                    if (cfg && cfg.sound) cfg.sound.playClick();
                    const k = b.dataset.in;
                    st[k] = st[k] ? 0 : 1;
                    paint();
                });
            });
            paint();
            return;
        }

        if (kind === 'bsearch') {
            const ARR = [12, 18, 25, 34, 49, 60, 72, 88];
            let target = 72, buggy = false, L = 0, R = 7, mid = -1, steps = 0, msg = '「▶ 1歩進める」を押してみよう！', done = false;
            box.innerHTML = `
                <div class="lab-title">🔎 ミニ二分探索 ＆ 「+1忘れ無限ループ」実験</div>
                <div class="lab-ctrl-row">
                    <select class="calc-sim-input lab-sel-target" aria-label="探索値">
                        <option value="72">探索値: 72 (あり)</option>
                        <option value="18">探索値: 18 (あり)</option>
                        <option value="99">探索値: 99 (未登録)</option>
                    </select>
                    <button type="button" class="lab-mode-btn">正常 (mid+1)</button>
                    <button type="button" class="it-ctrl-btn accent lab-step-btn">▶ 1歩進める</button>
                    <button type="button" class="it-ctrl-btn lab-reset-btn">↻ リセット</button>
                </div>
                <div class="lab-arr-row"></div>
                <div class="lab-msg"></div>
            `;
            const paint = () => {
                const row = box.querySelector('.lab-arr-row');
                row.innerHTML = ARR.map((v, i) => {
                    const cls = (i < L || i > R) ? 'out' : (i === mid ? 'mid' : 'in');
                    return `<div class="lab-arr-cell ${cls}"><small>[${i}]</small><strong>${v}</strong></div>`;
                }).join('');
                box.querySelector('.lab-mode-btn').textContent = buggy ? '⚠️ +1忘れバグ版' : '✅ 正常 (mid+1)';
                box.querySelector('.lab-mode-btn').classList.toggle('bug', buggy);
                box.querySelector('.lab-msg').textContent = `L=${L}, R=${R}, 回数=${steps} ｜ ${msg}`;
            };
            const reset = () => { L = 0; R = 7; mid = -1; steps = 0; done = false; msg = '探索スタート準備OK！'; paint(); };
            box.querySelector('.lab-sel-target').addEventListener('change', (e) => { target = Number(e.target.value); reset(); });
            box.querySelector('.lab-mode-btn').addEventListener('click', () => { buggy = !buggy; reset(); });
            box.querySelector('.lab-reset-btn').addEventListener('click', reset);
            box.querySelector('.lab-step-btn').addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playLightOn();
                if (done) return;
                if (L > R) { msg = '見つかりませんでした（return -1）'; done = true; paint(); return; }
                const prevL = L;
                steps++;
                mid = Math.floor((L + R) / 2);
                if (ARR[mid] === target) { msg = `🎉 A[${mid}]=${target} を ${steps}回 で発見！`; done = true; }
                else if (ARR[mid] < target) {
                    L = buggy ? mid : mid + 1;
                    if (buggy && L === prevL && steps >= 3) {
                        msg = `🚨 無限ループ発生！L=${L}, R=${R}, mid=${mid} で範囲が1ミリも縮まりません！`;
                        done = true;
                    } else {
                        msg = `A[${mid}]=${ARR[mid]} < ${target} → 右半分へ（L=${L}）`;
                    }
                } else {
                    R = buggy ? mid : mid - 1;
                    msg = `A[${mid}]=${ARR[mid]} > ${target} → 左半分へ（R=${R}）`;
                }
                paint();
            });
            paint();
            return;
        }

        if (kind === 'huffman') {
            const CODES = { '0': 'A', '10': 'B', '110': 'C', '1111': 'D', '1110': 'E' };
            const SAMPLES = ['1011001110', '0101101111'];
            let bits = SAMPLES[0], pos = 0, tokens = [];
            box.innerHTML = `
                <div class="lab-title">🌲 ハフマン1文字ずつ色分け復号実験（接頭語条件）</div>
                <div class="lab-ctrl-row">
                    <span class="lab-code-dict">A=0 / B=10 / C=110 / D=1111 / E=1110</span>
                </div>
                <div class="lab-ctrl-row">
                    <select class="calc-sim-input lab-huff-sel" aria-label="符号列">
                        <option value="1011001110">1011001110</option>
                        <option value="0101101111">0101101111</option>
                    </select>
                    <button type="button" class="it-ctrl-btn accent lab-step-btn">▶ 1文字ずつ復号</button>
                    <button type="button" class="it-ctrl-btn lab-reset-btn">↻ リセット</button>
                </div>
                <div class="lab-huff-out"></div>
            `;
            const paint = () => {
                const rest = bits.slice(pos);
                const chips = tokens.map((t, i) => `<span class="lab-huff-chip c${i % 4}">${escapeHtml(t.code)}→<strong>${t.ch}</strong></span>`).join('');
                const word = tokens.map((t) => t.ch).join('');
                box.querySelector('.lab-huff-out').innerHTML = `${chips}${rest ? `<span class="lab-huff-rest">${escapeHtml(rest)}</span>` : `<span class="lab-huff-done">🎉 完成：<strong>${word}</strong></span>`}`;
            };
            const reset = () => { pos = 0; tokens = []; paint(); };
            box.querySelector('.lab-huff-sel').addEventListener('change', (e) => { bits = e.target.value; reset(); });
            box.querySelector('.lab-reset-btn').addEventListener('click', reset);
            box.querySelector('.lab-step-btn').addEventListener('click', () => {
                if (pos >= bits.length) return;
                if (cfg && cfg.sound) cfg.sound.playLightOn();
                let buf = '';
                for (let i = pos; i < bits.length; i++) {
                    buf += bits[i];
                    if (CODES[buf]) {
                        tokens.push({ code: buf, ch: CODES[buf] });
                        pos = i + 1;
                        break;
                    }
                }
                paint();
            });
            paint();
            return;
        }

        if (kind === 'sql') {
            const ROWS = [
                { cls: '1A', item: 'たこ焼き', price: 300 },
                { cls: '1B', item: 'お茶', price: 150 },
                { cls: '1A', item: 'クレープ', price: 400 },
                { cls: '1B', item: '焼きそば', price: 350 },
                { cls: '1C', item: '綿あめ', price: 200 }
            ];
            let step = 0;
            box.innerHTML = `
                <div class="lab-title">🗄️ SQL 3段階変形実験（行の変化を目で追おう）</div>
                <div class="lab-ctrl-row">
                    <button type="button" class="lab-sql-btn" data-st="0">① 全件(FROM)</button>
                    <button type="button" class="lab-sql-btn" data-st="1">② WHERE ≥300</button>
                    <button type="button" class="lab-sql-btn" data-st="2">③ GROUP BY クラス</button>
                    <button type="button" class="lab-sql-btn" data-st="3">④ ORDER BY DESC</button>
                </div>
                <div class="lab-sql-out"></div>
            `;
            const paint = () => {
                box.querySelectorAll('.lab-sql-btn').forEach((b) => b.classList.toggle('active', Number(b.dataset.st) === step));
                const out = box.querySelector('.lab-sql-out');
                if (step === 0 || step === 1) {
                    const list = step === 0 ? ROWS : ROWS.filter((r) => r.price >= 300);
                    out.innerHTML = `<table class="lab-sql-tbl"><thead><tr><th>クラス</th><th>商品</th><th>金額</th></tr></thead><tbody>${list.map((r) => `<tr><td>${r.cls}</td><td>${r.item}</td><td>${r.price}</td></tr>`).join('')}</tbody></table>`;
                } else {
                    const grp = {};
                    ROWS.filter((r) => r.price >= 300).forEach((r) => { grp[r.cls] = (grp[r.cls] || 0) + r.price; });
                    let list = Object.entries(grp).map(([cls, sum]) => ({ cls, sum }));
                    if (step === 3) list.sort((a, b) => b.sum - a.sum);
                    out.innerHTML = `<table class="lab-sql-tbl"><thead><tr><th>クラス</th><th>合計金額</th></tr></thead><tbody>${list.map((r) => `<tr><td>${r.cls}</td><td>${r.sum}</td></tr>`).join('')}</tbody></table>`;
                }
            };
            box.querySelectorAll('.lab-sql-btn').forEach((b) => {
                b.addEventListener('click', () => {
                    if (cfg && cfg.sound) cfg.sound.playClick();
                    step = Number(b.dataset.st);
                    paint();
                });
            });
            paint();
            return;
        }

        if (kind === 'subnet') {
            let ip2 = 200, maskBits = 24;
            const IP1 = 25;
            const toBin8 = (n) => (n & 255).toString(2).padStart(8, '0');
            box.innerHTML = `
                <div class="lab-title">🌐 サブネットAND実験（同一ネットワークか一発判定！）</div>
                <div class="lab-ctrl-row">
                    <select class="calc-sim-input lab-sn-ip2" aria-label="比較IP">
                        <option value="200">相手IP: 192.168.10.200</option>
                        <option value="140">相手IP: 192.168.10.140</option>
                        <option value="100">相手IP: 192.168.10.100</option>
                    </select>
                    <button type="button" class="lab-sn-mask active" data-m="24">/24 (255.255.255.0)</button>
                    <button type="button" class="lab-sn-mask" data-m="25">/25 (255.255.255.128)</button>
                </div>
                <div class="lab-subnet-out"></div>
            `;
            const paint = () => {
                const mask4 = maskBits === 24 ? 0 : 128;
                const nw1 = IP1 & mask4;
                const nw2 = ip2 & mask4;
                const same = nw1 === nw2;
                box.querySelectorAll('.lab-sn-mask').forEach((b) => b.classList.toggle('active', Number(b.dataset.m) === maskBits));
                box.querySelector('.lab-subnet-out').innerHTML = `
                    <div class="lab-sn-grid">
                        <div>自分(.25)：<code>${toBin8(IP1)}</code> AND <code>${toBin8(mask4)}</code> = <strong>${nw1}</strong></div>
                        <div>相手(.${ip2})：<code>${toBin8(ip2)}</code> AND <code>${toBin8(mask4)}</code> = <strong>${nw2}</strong></div>
                    </div>
                    <div class="lab-sn-res ${same ? 'ok' : 'ng'}">${same ? '✅ 第4オクテットのNW部が一致 → 同じネットワーク！' : '❌ 第4オクテットのNW部が不一致 → 別ネットワーク（ルータ経由）！'}</div>
                `;
            };
            box.querySelector('.lab-sn-ip2').addEventListener('change', (e) => { ip2 = Number(e.target.value); paint(); });
            box.querySelectorAll('.lab-sn-mask').forEach((b) => b.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                maskBits = Number(b.dataset.m); paint();
            }));
            paint();
            return;
        }

        if (kind === 'parity') {
            const orig = [[1, 0, 1], [0, 1, 1], [1, 1, 0]];
            const grid = orig.map((r) => r.slice());
            box.innerHTML = `
                <div class="lab-title">🎯 水平垂直パリティ 1ビット誤り発見実験（マスを押して反転！）</div>
                <div class="lab-parity-wrap"></div>
                <div class="lab-msg lab-p-msg"></div>
                <div class="lab-ctrl-row"><button type="button" class="it-ctrl-btn lab-p-reset">↻ 全部もとに戻す</button></div>
            `;
            const paint = () => {
                let flips = 0;
                const rowErr = [0, 1, 2].map((r) => (grid[r].reduce((a, b) => a + b, 0) % 2) === 1);
                const colErr = [0, 1, 2].map((c) => ((grid[0][c] + grid[1][c] + grid[2][c]) % 2) === 1);
                for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (grid[r][c] !== orig[r][c]) flips++;
                const rErrCnt = rowErr.filter(Boolean).length;
                const cErrCnt = colErr.filter(Boolean).length;

                let html = '<div class="lab-parity-grid">';
                html += '<div class="lab-p-hdr"></div><div class="lab-p-hdr">列1</div><div class="lab-p-hdr">列2</div><div class="lab-p-hdr">列3</div><div class="lab-p-hdr">行偶奇</div>';
                for (let r = 0; r < 3; r++) {
                    html += `<div class="lab-p-hdr">行${r + 1}</div>`;
                    for (let c = 0; c < 3; c++) {
                        const isCulprit = rErrCnt === 1 && cErrCnt === 1 && rowErr[r] && colErr[c];
                        const isErrLine = rowErr[r] || colErr[c];
                        html += `<button type="button" class="lab-p-cell${isErrLine ? ' err' : ''}${isCulprit ? ' culprit' : ''}" data-r="${r}" data-c="${c}">${grid[r][c]}</button>`;
                    }
                    html += `<div class="lab-p-sum${rowErr[r] ? ' err' : ''}">${rowErr[r] ? '奇!' : '偶'}</div>`;
                }
                html += '<div class="lab-p-hdr">列偶奇</div>';
                for (let c = 0; c < 3; c++) {
                    html += `<div class="lab-p-sum${colErr[c] ? ' err' : ''}">${colErr[c] ? '奇!' : '偶'}</div>`;
                }
                html += '<div class="lab-p-hdr">✓</div></div>';
                box.querySelector('.lab-parity-wrap').innerHTML = html;
                const msgEl = box.querySelector('.lab-p-msg');
                if (flips === 0) msgEl.textContent = '全行・全列の1の個数が偶数（正常）！どれか1マスを押して壊してみよう！';
                else if (rErrCnt === 1 && cErrCnt === 1) msgEl.textContent = `🎯 犯人特定！（${rowErr.indexOf(true) + 1}行目 × ${colErr.indexOf(true) + 1}列目）の交差点1ビットが反転！`;
                else msgEl.textContent = `⚠️ ${flips}マス反転中：複数ビット同時反転は偶奇が戻り1か所特定できない（限界）！`;
                box.querySelectorAll('.lab-p-cell').forEach((cell) => {
                    cell.addEventListener('click', () => {
                        if (cfg && cfg.sound) cfg.sound.playClick();
                        const r = Number(cell.dataset.r), c = Number(cell.dataset.c);
                        grid[r][c] = grid[r][c] ? 0 : 1;
                        paint();
                    });
                });
            };
            box.querySelector('.lab-p-reset').addEventListener('click', () => {
                for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) grid[r][c] = orig[r][c];
                paint();
            });
            paint();
            return;
        }

        if (kind === 'monte') {
            let total = 0, inside = 0;
            box.innerHTML = `
                <div class="lab-title">🎲 モンテカルロ法 π近似ライブ散布実験（四分円×4）</div>
                <div class="lab-monte-flex">
                    <canvas class="lab-monte-cv" width="150" height="150"></canvas>
                    <div class="lab-monte-side">
                        <div class="lab-ctrl-row">
                            <button type="button" class="it-ctrl-btn accent lab-m-add" data-n="10">+10点</button>
                            <button type="button" class="it-ctrl-btn accent lab-m-add" data-n="100">+100点</button>
                            <button type="button" class="it-ctrl-btn lab-m-add" data-n="500">+500点</button>
                            <button type="button" class="it-ctrl-btn lab-m-reset">↻</button>
                        </div>
                        <div class="lab-msg lab-m-msg">点を打って 3.14 に近づく様子を見てみよう！</div>
                    </div>
                </div>
            `;
            const cv = box.querySelector('.lab-monte-cv');
            const ctx = cv.getContext('2d');
            const resetCanvas = () => {
                total = 0; inside = 0;
                ctx.fillStyle = '#020617'; ctx.fillRect(0, 0, 150, 150);
                ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.arc(0, 150, 150, -Math.PI / 2, 0); ctx.stroke();
                box.querySelector('.lab-m-msg').textContent = '全0点 ｜ ボタンを押してランダム点を打とう！';
            };
            const addDots = (n) => {
                for (let i = 0; i < n; i++) {
                    const x = Math.random(), y = Math.random();
                    const isIn = (x * x + y * y) <= 1;
                    total++; if (isIn) inside++;
                    ctx.fillStyle = isIn ? '#22D3EE' : '#FB7185';
                    ctx.fillRect(Math.floor(x * 149), Math.floor((1 - y) * 149), 2, 2);
                }
                const piEst = (4 * inside) / total;
                box.querySelector('.lab-m-msg').innerHTML = `全体: <strong>${total}</strong> ／ 円内: <strong>${inside}</strong><br>4 × ${inside} ÷ ${total} = <strong>π ≈ ${piEst.toFixed(3)}</strong>`;
            };
            box.querySelectorAll('.lab-m-add').forEach((b) => b.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playLightOn();
                addDots(Number(b.dataset.n));
            }));
            box.querySelector('.lab-m-reset').addEventListener('click', resetCanvas);
            resetCanvas();
            return;
        }

        if (kind === 'stat_vis') {
            let mode = 'outlier', hasOut = false, maWin = 3;
            const BASE_PTS = [[1, 2], [2, 3.2], [3, 4.1], [4, 5.0], [5, 6.2]];
            const OUT_PT = [6, 0.4];
            const SERIES = [20, 48, 22, 55, 30, 62, 34];
            const calcR = (pts) => {
                const n = pts.length;
                const mx = pts.reduce((a, p) => a + p[0], 0) / n;
                const my = pts.reduce((a, p) => a + p[1], 0) / n;
                let sxy = 0, sxx = 0, syy = 0;
                pts.forEach((p) => { const dx = p[0] - mx, dy = p[1] - my; sxy += dx * dy; sxx += dx * dx; syy += dy * dy; });
                return (sxx && syy) ? sxy / Math.sqrt(sxx * syy) : 0;
            };
            box.innerHTML = `
                <div class="lab-title">📈 外れ値1点＆移動平均ライブ実験</div>
                <div class="lab-ctrl-row">
                    <button type="button" class="lab-sql-btn lab-sv-tab active" data-m="outlier">外れ値でr激変</button>
                    <button type="button" class="lab-sql-btn lab-sv-tab" data-m="ma">移動平均の幅比較</button>
                </div>
                <div class="lab-sv-ctrl"></div>
                <div class="lab-sv-view"></div>
            `;
            const paint = () => {
                box.querySelectorAll('.lab-sv-tab').forEach((b) => b.classList.toggle('active', b.dataset.m === mode));
                const ctrl = box.querySelector('.lab-sv-ctrl');
                const view = box.querySelector('.lab-sv-view');
                if (mode === 'outlier') {
                    const pts = hasOut ? [...BASE_PTS, OUT_PT] : BASE_PTS;
                    const r = calcR(pts);
                    ctrl.innerHTML = `<button type="button" class="it-ctrl-btn ${hasOut ? 'play playing' : 'accent'} lab-sv-outbtn">${hasOut ? '外れ値1点を外す' : '＋ 右下に外れ値1点を追加'}</button>`;
                    const dots = pts.map((p, i) => {
                        const cx = 24 + p[0] * 34;
                        const cy = 96 - p[1] * 12;
                        const isOut = hasOut && i === pts.length - 1;
                        return `<circle cx="${cx}" cy="${cy}" r="${isOut ? 6 : 4.5}" fill="${isOut ? '#FB7185' : '#22D3EE'}" stroke="#FFF" stroke-width="1.2"/>`;
                    }).join('');
                    view.innerHTML = `
                        <svg viewBox="0 0 260 110" class="lab-stat-svg"><line x1="20" y1="98" x2="245" y2="98" stroke="#64748B"/><line x1="20" y1="10" x2="20" y2="98" stroke="#64748B"/>${dots}</svg>
                        <div class="lab-msg">相関係数 r = <strong>${r.toFixed(3)}</strong>（${hasOut ? '⚠️ たった1点の外れ値で相関が激減！' : 'きれいな正の相関！右下の追加ボタンを押してみよう'}）</div>
                    `;
                    ctrl.querySelector('.lab-sv-outbtn').addEventListener('click', () => {
                        if (cfg && cfg.sound) cfg.sound.playClick();
                        hasOut = !hasOut; paint();
                    });
                } else {
                    ctrl.innerHTML = `<div class="lab-ctrl-row"><button type="button" class="lab-sql-btn lab-sv-ma${maWin === 3 ? ' active' : ''}" data-w="3">3日移動平均</button><button type="button" class="lab-sql-btn lab-sv-ma${maWin === 5 ? ' active' : ''}" data-w="5">5日移動平均</button></div>`;
                    const half = Math.floor(maWin / 2);
                    const rawPts = SERIES.map((v, i) => `${30 + i * 32},${98 - v}`).join(' ');
                    const maCoords = [];
                    for (let i = half; i < SERIES.length - half; i++) {
                        let sum = 0;
                        for (let k = -half; k <= half; k++) sum += SERIES[i + k];
                        maCoords.push(`${30 + i * 32},${98 - (sum / maWin)}`);
                    }
                    const missing = half * 2;
                    view.innerHTML = `
                        <svg viewBox="0 0 260 110" class="lab-stat-svg"><polyline points="${rawPts}" fill="none" stroke="#64748B" stroke-width="2" stroke-dasharray="3,2"/><polyline points="${maCoords.join(' ')}" fill="none" stroke="#FACC15" stroke-width="3"/></svg>
                        <div class="lab-msg">${maWin}日移動平均：計算できるのは <strong>${SERIES.length - missing}/${SERIES.length}日</strong>（両端欠落 ${missing}日）。幅が広いほど滑らか＆反応鈍化！</div>
                    `;
                    ctrl.querySelectorAll('.lab-sv-ma').forEach((b) => b.addEventListener('click', () => {
                        if (cfg && cfg.sound) cfg.sound.playClick();
                        maWin = Number(b.dataset.w); paint();
                    }));
                }
            };
            box.querySelectorAll('.lab-sv-tab').forEach((b) => b.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                mode = b.dataset.m; paint();
            }));
            paint();
        }
    }

    function attachMiniLab(card, q) {
        if (!card || !q) return;
        const kind = detectMiniLabKind(q);
        if (!kind) return;
        const assistBar = card.querySelector('.q-assist-bar');
        if (!assistBar || assistBar.querySelector('.btn-formula-assist.lab')) return;

        const isOpen = Boolean(boostState.labOpen[q.id]);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-formula-assist lab' + (isOpen ? ' active' : '');
        btn.textContent = isOpen ? '🧪 実験ラボを閉じる' : '🧪 触って実験ラボ';

        const box = document.createElement('div');
        box.className = 'mini-lab-box' + (isOpen ? ' show' : '');
        renderMiniLabContent(box, kind);

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (cfg && cfg.sound) cfg.sound.playClick();
            boostState.labOpen[q.id] = !boostState.labOpen[q.id];
            const nowOpen = Boolean(boostState.labOpen[q.id]);
            btn.classList.toggle('active', nowOpen);
            btn.textContent = nowOpen ? '🧪 実験ラボを閉じる' : '🧪 触って実験ラボ';
            box.classList.toggle('show', nowOpen);
        });
        assistBar.appendChild(btn);
        const calcBox = card.querySelector('.calc-assist-box');
        (calcBox || assistBar).insertAdjacentElement('afterend', box);
    }

    // --- 機能4：結果画面「ここが証拠！」図表・DNCLインライン覗き見 ---
    function extractEvidenceCloneForResult(sec, q) {
        if (!sec || !sec.passageHtml) return null;
        const tmp = document.createElement('div');
        tmp.innerHTML = sec.passageHtml;
        const refs = extractRefs(q);
        let target = null;
        for (const ref of refs) {
            if (ref.type === 'dncl-line' || ref.type === 'dncl-prog') {
                const blks = tmp.querySelectorAll('.dncl-block');
                const idx = Math.max(0, Number(ref.prog || 1) - 1);
                target = blks[idx] || blks[0] || null;
                if (target) break;
            }
            if (ref.type === 'cap') {
                const cands = tmp.querySelectorAll('.svg-frame, .exam-table, .sub-block');
                for (const el of cands) {
                    if ((el.textContent || '').includes(ref.key)) { target = el; break; }
                }
                if (target) break;
            }
            if (ref.type === 'uline') {
                const cands = tmp.querySelectorAll('.dlg-line, .sub-block p');
                for (const el of cands) {
                    if ((el.textContent || '').includes(ref.key)) { target = el; break; }
                }
                if (target) break;
            }
        }
        if (!target) target = tmp.querySelector('.svg-frame, .dncl-block, .exam-table, .sub-block');
        if (!target) return null;
        const clone = target.cloneNode(true);
        // SVG内ID重複衝突回避
        let idIdx = 0;
        const idMap = {};
        clone.querySelectorAll('svg [id]').forEach((node) => {
            const oldId = node.getAttribute('id');
            if (!oldId) return;
            const newId = `ev_${q.id}_${oldId}_${++idIdx}`;
            idMap[oldId] = newId;
            node.setAttribute('id', newId);
        });
        if (Object.keys(idMap).length > 0) {
            clone.querySelectorAll('svg *').forEach((node) => {
                ['marker-end', 'marker-start', 'fill', 'stroke', 'clip-path', 'filter'].forEach((attr) => {
                    const v = node.getAttribute(attr);
                    if (!v || !v.includes('url(#')) return;
                    let nv = v;
                    Object.entries(idMap).forEach(([o, n]) => { nv = nv.split(`url(#${o})`).join(`url(#${n})`); });
                    if (nv !== v) node.setAttribute(attr, nv);
                });
            });
        }
        return clone;
    }

    function createEvidencePeekWidget(d) {
        const wrap = document.createElement('div');
        wrap.className = 'ev-peek-wrap';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-ev-peek';
        btn.textContent = '📍 問題の図表・本文（ここが証拠！）を確認';
        const box = document.createElement('div');
        box.className = 'ev-peek-box';
        let built = false;
        btn.addEventListener('click', () => {
            if (cfg && cfg.sound) cfg.sound.playClick();
            if (!built) {
                built = true;
                const clone = extractEvidenceCloneForResult(d.sec, d.q);
                if (clone) box.appendChild(clone);
                else box.innerHTML = '<div class="ev-empty">該当する本文・図表が見つかりませんでした。</div>';
            }
            const open = box.classList.toggle('show');
            btn.classList.toggle('active', open);
            btn.textContent = open ? '▲ 証拠の図表・本文をたたむ' : '📍 問題の図表・本文（ここが証拠！）を確認';
        });
        wrap.appendChild(btn);
        wrap.appendChild(box);
        return wrap;
    }

    // --- 機能5：大問クリア直後の「この大問で手に入れた3つの武器」 ---
    function mountSectionWeaponsCard(sec) {
        const listEl = $('questions-list');
        if (!listEl || !sec || !cfg || !cfg.state) return;
        const old = $('boost-sec-weapons');
        if (old) old.remove();
        if (boostState.gachiMode) return;

        const targetQs = (sec.questions || []).filter((q) => !cfg.state.drillQIds || cfg.state.drillQIds.has(q.id));
        const isGraded = Boolean(cfg.state.gradedSections && cfg.state.gradedSections[sec.id]);
        const doneCnt = targetQs.filter((q) => cfg.isQuestionAnswered && cfg.isQuestionAnswered(q)).length;
        if (!isGraded && (targetQs.length === 0 || doneCnt < targetQs.length)) return;

        const weapons = [];
        const seen = new Set();
        targetQs.forEach((q) => {
            const u = String(q.unit || '').replace(/^第\d章[：:\s]*/, '').trim();
            if (!u || seen.has(u) || weapons.length >= 3) return;
            seen.add(u);
            weapons.push({ unit: u, mantra: findDeepWhy(q).mantra });
        });
        if (weapons.length === 0) return;

        const card = document.createElement('div');
        card.id = 'boost-sec-weapons';
        card.className = 'sec-weapons-card';
        card.innerHTML = `
            <div class="weapons-head">🎒 ${escapeHtml(sec.shortTitle)}で手に入れた ${weapons.length}つの武器！</div>
            <div class="weapons-list">
                ${weapons.map((w, i) => `<div class="weapon-item"><span class="weapon-num">武器${i + 1}</span><div class="weapon-body"><strong>${escapeHtml(w.unit)}</strong><span>🔑 ${escapeHtml(w.mantra)}</span></div></div>`).join('')}
            </div>
        `;
        const banner = listEl.querySelector('#sec-grade-banner');
        if (banner) banner.insertAdjacentElement('afterend', card);
        else listEl.insertBefore(card, listEl.firstChild);
    }

    // ========================================================================
    // 🕸️ 第5弾「究極のわかりやすさ」残る4機能 (v6.0)
    //  2. 全選択肢（正解＋全ハズレ）完全解剖テーブル
    //  3. 条件＆図表だけスッキリ抽出ビュー（会話折りたたみ）
    //  4. 双方向リンク（設問タップで左ペイン対応図表がふんわり点灯＆方向ピル）
    //  5. 3部作横断「6章・弱点レーダーチャート」
    // ========================================================================

    // --- 機能2：全選択肢（正解＋全ハズレ）完全解剖テーブル ---
    function createAllChoiceAnatomyWidget(q, sh) {
        const wrap = document.createElement('div');
        wrap.className = 'anatomy-wrap';
        if (!sh || !Array.isArray(sh.opts) || sh.opts.length < 2) return wrap;
        const marks = ['⓪', '①', '②', '③', '④', '⑤', '⑥', '⑦'];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-anatomy-open';
        btn.textContent = `📋 全${sh.opts.length}選択肢の○×解剖を見る`;
        const box = document.createElement('div');
        box.className = 'anatomy-box';
        let built = false;
        btn.addEventListener('click', () => {
            if (cfg && cfg.sound) cfg.sound.playClick();
            if (!built) {
                built = true;
                const firstExp = String(q.explain || '').split(/(?<=。)/)[0] || String(q.explain || '');
                const rowsHtml = sh.opts.map((opt, idx) => {
                    const isAns = Array.isArray(sh.ansList) && sh.ansList.includes(idx);
                    const isCustom = !isAns && hasCustomElimReason(q, opt);
                    const reason = isAns ? firstExp : buildElimReason(q, sh, idx, true);
                    const customTag = isCustom ? '<span class="anatomy-custom-tag">✨ 専用解説</span>' : '';
                    return `
                        <div class="anatomy-row ${isAns ? 'ok' : 'ng'}${isCustom ? ' is-custom' : ''}">
                            <div class="anatomy-opt"><span class="anatomy-badge">${isAns ? '⭕ 正解' : '❌ ×'}</span><span class="anatomy-mark">${marks[idx] || idx}</span>${customTag}${escapeHtml(opt)}</div>
                            <div class="anatomy-reason">${escapeHtml(reason)}</div>
                        </div>
                    `;
                }).join('');
                box.innerHTML = rowsHtml;
            }
            const open = box.classList.toggle('show');
            btn.classList.toggle('active', open);
            btn.textContent = open ? `▲ 全${sh.opts.length}選択肢の解剖をたたむ` : `📋 全${sh.opts.length}選択肢の○×解剖を見る`;
        });
        wrap.appendChild(btn);
        wrap.appendChild(box);
        return wrap;
    }

    // --- 機能3：条件＆図表だけスッキリ抽出ビュー ---
    function applyCompactPassageMode() {
        const content = $('passage-content');
        const cBtn = $('btn-compact-passage-toggle');
        if (cBtn) {
            const on = Boolean(boostState.compactPassageOn && !boostState.gachiMode);
            cBtn.classList.toggle('on', on);
            cBtn.textContent = on ? '✂️ 条件＆図表だけ: ON' : '✂️ 条件＆図表だけ: OFF';
        }
        if (!content) return;
        const active = Boolean(boostState.compactPassageOn && !boostState.gachiMode);
        content.classList.toggle('compact-passage-on', active);
        if (active) {
            content.querySelectorAll('.exam-dialog').forEach((dlg) => {
                if (dlg.dataset.compactBound === '1') return;
                dlg.dataset.compactBound = '1';
                dlg.title = 'クリックで会話文を開閉';
                dlg.addEventListener('click', () => {
                    if (!content.classList.contains('compact-passage-on')) return;
                    dlg.classList.toggle('dlg-expanded');
                });
            });
        } else {
            content.querySelectorAll('.exam-dialog.dlg-expanded').forEach((d) => d.classList.remove('dlg-expanded'));
        }
    }

    // --- 機能4：双方向リンク（ふんわり点灯＆方向ピル） ---
    function hideDirPill() {
        const pill = $('boost-dir-pill');
        if (pill) pill.classList.remove('show');
        if (boostState.dirPillTimer) {
            clearTimeout(boostState.dirPillTimer);
            boostState.dirPillTimer = null;
        }
    }

    function showDirPill(dir, label, target) {
        let pill = $('boost-dir-pill');
        if (!pill) {
            pill = document.createElement('button');
            pill.type = 'button';
            pill.id = 'boost-dir-pill';
            pill.className = 'boost-dir-pill';
            document.body.appendChild(pill);
        }
        pill.textContent = `${dir === 'up' ? '↑ 上' : '↓ 下'}に「${label}」あり（タップで移動）`;
        pill.onclick = () => {
            if (cfg && cfg.sound) cfg.sound.playClick();
            hideDirPill();
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                document.querySelectorAll('.boost-jump-flash').forEach((el) => el.classList.remove('boost-jump-flash'));
                target.classList.add('boost-jump-flash');
                setTimeout(() => target.classList.remove('boost-jump-flash'), 2000);
            }
        };
        pill.classList.add('show');
        if (boostState.dirPillTimer) clearTimeout(boostState.dirPillTimer);
        boostState.dirPillTimer = setTimeout(hideDirPill, 4200);
    }

    function bindCardSoftLink(card, q) {
        if (!card || !q || card.dataset.softLinkBound === '1') return;
        card.dataset.softLinkBound = '1';
        const trigger = () => {
            if (boostState.gachiMode || window.innerWidth <= 960) return;
            const refs = extractRefs(q);
            if (!refs || !refs.length) return;
            const target = findPassageTarget(refs[0]);
            if (!target) return;
            document.querySelectorAll('#passage-content .boost-soft-link').forEach((el) => el.classList.remove('boost-soft-link'));
            target.classList.add('boost-soft-link');
            const pane = $('pane-passage');
            if (!pane) return;
            const pr = pane.getBoundingClientRect();
            const tr = target.getBoundingClientRect();
            if (tr.bottom < pr.top + 20) showDirPill('up', refs[0].label, target);
            else if (tr.top > pr.bottom - 20) showDirPill('down', refs[0].label, target);
            else hideDirPill();
        };
        card.addEventListener('pointerdown', trigger);
        card.addEventListener('focusin', trigger);
    }

    // --- 機能5：3部作横断「6章・弱点レーダーチャート」 ---
    const CHAPTER_DEFS = [
        { key: 'ch1', short: '1章 社会', full: '第1章：情報社会・知財・法規' },
        { key: 'ch2', short: '2章 デザイン', full: '第2章：情報デザイン・UD・色彩' },
        { key: 'ch3', short: '3章 デジタル', full: '第3章：圧縮・音・画像・論理' },
        { key: 'ch4', short: '4章 アルゴ', full: '第4章：DNCL・配列・探索・整列' },
        { key: 'ch5', short: '5章 NW・DB', full: '第5章：NW・暗号・DB・SQL' },
        { key: 'ch6', short: '6章 データ', full: '第6章：統計・相関・検定・回帰' }
    ];

    function detectChapterKey(q, sec) {
        const u = String(q.unit || '');
        const m = u.match(/第([1-6])章/);
        if (m) return `ch${m[1]}`;
        const hay = `${u} ${q.prompt || ''} ${sec ? sec.title : ''}`;
        if (/著作|引用|肖像|知財|個人情報|CC|産業財産/.test(hay)) return 'ch1';
        if (/デザイン|ユニバーサル|UD|RGB|CMY|色彩|ピクト/.test(hay)) return 'ch2';
        if (/圧縮|ハフマン|音声|PCM|画像|動画|UTF-8|補数|2進|16進|論理|パリティ/.test(hay)) return 'ch3';
        if (/DNCL|配列|ループ|関数|ソート|バブル|選択|挿入|二分探索|線形探索|モンテカルロ/.test(hay)) return 'ch4';
        if (/DNS|FW|ルータ|サブネット|IPv|NAT|DHCP|公開鍵|秘密鍵|署名|SSL|TLS|SQL|正規化|主キー|排他制御|マルウェア|認証/.test(hay)) return 'ch5';
        return 'ch6';
    }

    function recordChapterStats(res) {
        if (!res || !Array.isArray(res.details)) return;
        const st = loadStore();
        if (!st.chapterStats) st.chapterStats = {};
        res.details.forEach((d) => {
            if (!d || !d.q) return;
            const ck = detectChapterKey(d.q, d.sec);
            if (!st.chapterStats[ck]) st.chapterStats[ck] = { ok: 0, tot: 0 };
            st.chapterStats[ck].tot += 1;
            if (d.isCorrect) st.chapterStats[ck].ok += 1;
        });
        saveStore(st);
    }

    function buildChapterRadarCardHtml(hideIfEmpty) {
        const st = loadStore();
        const stats = st.chapterStats || {};
        const totalAnswered = CHAPTER_DEFS.reduce((a, c) => a + ((stats[c.key] && stats[c.key].tot) || 0), 0);
        if (hideIfEmpty && totalAnswered === 0) return '';

        const cx = 130, cy = 110, R = 74;
        const pt = (idx, ratio) => {
            const ang = (-Math.PI / 2) + (idx * (Math.PI * 2) / 6);
            return [cx + Math.cos(ang) * R * ratio, cy + Math.sin(ang) * R * ratio];
        };
        const poly = (ratio) => CHAPTER_DEFS.map((_, i) => pt(i, ratio).map((n) => n.toFixed(1)).join(',')).join(' ');
        const gridSvg = [0.33, 0.66, 1].map((r) => `<polygon points="${poly(r)}" fill="none" stroke="rgba(148,163,184,0.28)" stroke-width="1"/>`).join('');
        const axesSvg = CHAPTER_DEFS.map((_, i) => {
            const [x, y] = pt(i, 1);
            return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(148,163,184,0.25)" stroke-width="1"/>`;
        }).join('');

        let weakest = null;
        const rates = CHAPTER_DEFS.map((c) => {
            const s = stats[c.key] || { ok: 0, tot: 0 };
            const pct = s.tot > 0 ? Math.round((s.ok / s.tot) * 100) : 0;
            if (s.tot > 0 && (!weakest || pct < weakest.pct)) weakest = { ...c, pct, ok: s.ok, tot: s.tot };
            return { ...c, ok: s.ok, tot: s.tot, pct };
        });

        const dataPoly = rates.map((r, i) => pt(i, Math.max(0.08, r.pct / 100)).map((n) => n.toFixed(1)).join(',')).join(' ');
        const dotsSvg = rates.map((r, i) => {
            const [x, y] = pt(i, Math.max(0.08, r.pct / 100));
            return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="${r.tot > 0 ? '#FACC15' : '#64748B'}"/>`;
        }).join('');
        const lblSvg = rates.map((r, i) => {
            const [x, y] = pt(i, 1.24);
            return `<text x="${x.toFixed(1)}" y="${(y + 3).toFixed(1)}" text-anchor="middle" fill="#BAE6FD" font-size="9.5" font-weight="800">${r.short}</text>`;
        }).join('');

        const chipsHtml = rates.map((r) => `
            <div class="radar-chip ${r.tot === 0 ? 'empty' : (r.pct >= 70 ? 'good' : 'weak')}">
                <span>${r.short}</span>
                <strong>${r.tot > 0 ? `${r.pct}%` : '未記録'}</strong>
                <small>${r.ok}/${r.tot}</small>
            </div>
        `).join('');

        const tipHtml = weakest
            ? `🎯 最優先強化ポイント：<strong>${escapeHtml(weakest.full)}</strong>（現在 ${weakest.pct}%）`
            : '模試を1回採点すると、Vol.1〜Vol.3をまたいだ6章レーダーチャートが自動で描かれます！';

        return `
            <div class="boost-card cyan boost-radar-card" id="${hideIfEmpty ? 'boost-radar-card-title' : 'boost-radar-card-res'}">
                <h4>🕸️ 3部作横断 6章・弱点レーダーチャート（累計 ${totalAnswered}問集計）</h4>
                <div class="radar-flex">
                    <svg viewBox="0 0 260 220" class="radar-svg" aria-label="6章レーダーチャート">
                        ${gridSvg}${axesSvg}
                        <polygon points="${dataPoly}" fill="rgba(56,189,248,0.28)" stroke="#38BDF8" stroke-width="2"/>
                        ${dotsSvg}${lblSvg}
                    </svg>
                    <div class="radar-chips">${chipsHtml}</div>
                </div>
                <div class="radar-tip">${tipHtml}</div>
            </div>
        `;
    }

    // ========================================================================
    // 🧹 v7.0 方向性A：UIダイエット（1行ツール棚）＆ 初見10秒 3ステップ・チュートリアル
    // ========================================================================
    function organizeExpToolsDock(container, selectors, anchorEl) {
        if (!container || container.dataset.toolsDocked === '1' || container.querySelector('.exp-tools-dock')) return;
        const found = [];
        selectors.forEach((sel) => {
            const w = container.querySelector(sel);
            if (!w) return;
            const btn = w.querySelector(':scope > button');
            const panel = w.querySelector(':scope > div');
            if (!btn || !panel) {
                w.remove();
                return;
            }
            found.push({ w, btn, panel });
        });
        if (!found.length) return;
        const dock = document.createElement('div');
        dock.className = 'exp-tools-dock';
        dock.dataset.docked = '1';
        const bar = document.createElement('div');
        bar.className = 'exp-tools-bar';
        const panels = document.createElement('div');
        panels.className = 'exp-tools-panels';
        found.forEach(({ w, btn, panel }) => {
            bar.appendChild(btn);
            panels.appendChild(panel);
            w.remove();
        });
        dock.appendChild(bar);
        dock.appendChild(panels);
        if (anchorEl && anchorEl.parentElement === container) {
            anchorEl.insertAdjacentElement('afterend', dock);
        } else {
            container.appendChild(dock);
        }
        container.dataset.toolsDocked = '1';
    }

    const TOUR_SLIDES = [
        {
            icon: '🐣',
            step: 'STEP 1 / 3',
            title: 'まずは「学習コース」を1タップで選ぼう！',
            body: '上部のバーで <strong>🐣 とことん理解</strong>（時間無制限・ガイド全部ON）／ <strong>🎯 標準演習</strong> ／ <strong>🔥 本番ガチ60分</strong> をいつでも切り替えられます。最初は迷ったら「とことん理解」がおすすめ！',
            tags: ['時間無制限で安心', 'いつでも切替OK', '引っかけ語マーカー']
        },
        {
            icon: '🔍',
            step: 'STEP 2 / 3',
            title: '長文＆コードは「押せる・光る・動く」で攻略！',
            body: '問題カードを押すと、左側の対応する<strong>図表や表がふんわり点灯</strong>！青い下線の用語はタップで辞書表示、図表は<strong>🔍 拡大</strong>、第3問は<strong>DNCLライブトレース＆8種ミニ実験室</strong>で手を動かして納得できます。',
            tags: ['図表が自動点灯', '青線タップで用語解説', 'ミニ実験室8種']
        },
        {
            icon: '🧰',
            step: 'STEP 3 / 3',
            title: '答え合わせ後は「1行ツール棚」から深掘り！',
            body: '解説の下にある横並びボタンから、<strong>全選択肢○×解剖（難問42問は全ハズレ専用解説✨）</strong>・推しキャラ先生の<strong>「なぜ？」</strong>・<strong>10秒確認クイズ</strong>がスッキリ開けます。',
            tags: ['全ハズレ専用解説', '1行でスッキリ表示', '❓使い方で再表示OK']
        }
    ];
    let tourStepIdx = 0;

    function ensureBoostTourModal() {
        let modal = $('boost-tour-modal');
        if (modal) return modal;
        modal = document.createElement('div');
        modal.id = 'boost-tour-modal';
        modal.className = 'boost-tour-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', '10秒でわかる予想模試の使い方');
        modal.innerHTML = `
            <div class="boost-tour-card">
                <div class="tour-head">
                    <span class="tour-step-pill" id="tour-step-pill">STEP 1 / 3</span>
                    <button type="button" class="tour-skip-btn" id="btn-tour-skip">スキップ ×</button>
                </div>
                <div class="tour-icon" id="tour-icon">🐣</div>
                <h3 class="tour-title" id="tour-title"></h3>
                <p class="tour-body" id="tour-body"></p>
                <div class="tour-tags" id="tour-tags"></div>
                <div class="tour-dots" id="tour-dots"></div>
                <div class="tour-actions">
                    <button type="button" class="tour-btn ghost" id="btn-tour-prev">◀ 戻る</button>
                    <button type="button" class="tour-btn primary" id="btn-tour-next">次へ ▶</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeBoostTourModal(true);
        });
        const skipBtn = modal.querySelector('#btn-tour-skip');
        const prevBtn = modal.querySelector('#btn-tour-prev');
        const nextBtn = modal.querySelector('#btn-tour-next');
        if (skipBtn) skipBtn.addEventListener('click', () => {
            if (cfg && cfg.sound) cfg.sound.playClick();
            closeBoostTourModal(true);
        });
        if (prevBtn) prevBtn.addEventListener('click', () => {
            if (cfg && cfg.sound) cfg.sound.playClick();
            if (tourStepIdx > 0) {
                tourStepIdx -= 1;
                renderBoostTourSlide();
            }
        });
        if (nextBtn) nextBtn.addEventListener('click', () => {
            if (cfg && cfg.sound) cfg.sound.playClick();
            if (tourStepIdx < TOUR_SLIDES.length - 1) {
                tourStepIdx += 1;
                renderBoostTourSlide();
            } else {
                closeBoostTourModal(true);
            }
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('show')) {
                closeBoostTourModal(true);
            }
        });
        return modal;
    }

    function renderBoostTourSlide() {
        const s = TOUR_SLIDES[tourStepIdx] || TOUR_SLIDES[0];
        const pill = $('tour-step-pill');
        const icon = $('tour-icon');
        const title = $('tour-title');
        const body = $('tour-body');
        const tags = $('tour-tags');
        const dots = $('tour-dots');
        const prevBtn = $('btn-tour-prev');
        const nextBtn = $('btn-tour-next');
        if (pill) pill.textContent = s.step;
        if (icon) icon.textContent = s.icon;
        if (title) title.textContent = s.title;
        if (body) body.innerHTML = s.body;
        if (tags) tags.innerHTML = s.tags.map((t) => `<span class="tour-tag">${escapeHtml(t)}</span>`).join('');
        if (dots) {
            dots.innerHTML = TOUR_SLIDES.map((_, i) => `<span class="tour-dot ${i === tourStepIdx ? 'active' : ''}"></span>`).join('');
        }
        if (prevBtn) prevBtn.disabled = tourStepIdx === 0;
        if (nextBtn) nextBtn.textContent = tourStepIdx === TOUR_SLIDES.length - 1 ? '🚀 さあ始めよう！' : '次へ ▶';
    }

    function openBoostTourModal(startIdx = 0) {
        tourStepIdx = Math.max(0, Math.min(TOUR_SLIDES.length - 1, Number(startIdx) || 0));
        const modal = ensureBoostTourModal();
        renderBoostTourSlide();
        modal.classList.add('show');
    }

    function closeBoostTourModal(markDone = true) {
        const modal = $('boost-tour-modal');
        if (modal) modal.classList.remove('show');
        if (markDone) {
            const st = loadStore();
            if (!st.tourDone) {
                st.tourDone = true;
                saveStore(st);
            }
        }
    }

    // ========================================================================
    // ♾️🧭 v8.0 ルートA：無限パラメータ類題ジェネレータ（10単元）
    //                  ＋ 公開69本「今日の5分処方箋」＆ 60分ペース配分コーチ
    // ========================================================================
    function rPick(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function rInt(min, max) {
        return min + Math.floor(Math.random() * (max - min + 1));
    }

    function fmtNum(n) {
        return Number(n).toLocaleString('ja-JP');
    }

    function buildUnique4Choices(correctStr, decoyList) {
        const uniq = [correctStr];
        const seen = new Set([correctStr]);
        for (const d of decoyList) {
            const s = String(d || '').trim();
            if (!s || seen.has(s)) continue;
            seen.add(s);
            uniq.push(s);
            if (uniq.length === 4) break;
        }
        // 万一4択未満になった場合の安全補完
        let pad = 1;
        while (uniq.length < 4) {
            const cand = `${correctStr}（別解案${pad++}）`;
            if (!seen.has(cand)) {
                seen.add(cand);
                uniq.push(cand);
            }
        }
        // Fisher-Yatesシャッフル
        for (let i = uniq.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [uniq[i], uniq[j]] = [uniq[j], uniq[i]];
        }
        return { opts: uniq, ansIdx: uniq.indexOf(correctStr) };
    }

    const INF_TOPICS = [
        {
            id: 'pcm',
            ch: 'ch3',
            icon: '🎧',
            name: 'PCM音声',
            keys: ['PCM', '標本化', '量子化', 'モノラル', 'ステレオ', '音のデジタル'],
            gen() {
                const hz = rPick([10000, 16000, 20000, 24000, 32000, 40000]);
                const bits = rPick([8, 16, 24]);
                const ch = rPick([1, 2]);
                const sec = rPick([5, 10, 15, 20]);
                const chLabel = ch === 2 ? 'ステレオ(2ch)' : 'モノラル(1ch)';
                const totalBits = hz * bits * ch * sec;
                const kb = totalBits / 8 / 1000;
                const ans = `${fmtNum(kb)} KB`;
                const chErr = ch === 2 ? kb / 2 : kb * 2;
                const bitErr = bits === 8 ? kb * 2 : kb / 2;
                const { opts, ansIdx } = buildUnique4Choices(ans, [
                    `${fmtNum(kb * 8)} KB`,
                    `${fmtNum(chErr)} KB`,
                    `${fmtNum(bitErr)} KB`,
                    `${fmtNum(kb * 2)} KB`,
                    `${fmtNum(Math.max(10, Math.round(kb / 4)))} KB`
                ]);
                return {
                    qHtml: `標本化周波数 <strong>${fmtNum(hz)} Hz</strong>・量子化ビット数 <strong>${bits} bit</strong>・<strong>${chLabel}</strong> で <strong>${sec} 秒</strong> 録音した非圧縮音声のデータ量は？（1 KB = 1,000 B）`,
                    opts,
                    ansIdx,
                    explain: `${fmtNum(hz)} × ${bits} bit × ${ch} ch × ${sec} 秒 = ${fmtNum(totalBits)} bit。バイト変換で <strong>÷8</strong> すると ${fmtNum(totalBits / 8)} B = <strong>${ans}</strong>！（「÷8忘れ」の ${fmtNum(kb * 8)} KB や ch数の掛け違いに注意！）`
                };
            }
        },
        {
            id: 'image_video',
            ch: 'ch3',
            icon: '🎬',
            name: '画像・動画',
            keys: ['動画データ', 'フルカラー', '色深度', 'fps', 'フレーム', '画素', '画像のデジタル'],
            gen() {
                if (Math.random() < 0.5) {
                    const [w, h] = rPick([[800, 600], [1000, 600], [1000, 800], [1200, 500], [500, 400], [1000, 500]]);
                    const bp = rPick([1, 3]);
                    const bits = bp * 8;
                    const kb = (w * h * bp) / 1000;
                    const ans = `${fmtNum(kb)} KB`;
                    const altBp = bp === 3 ? kb / 3 : kb * 3;
                    const { opts, ansIdx } = buildUnique4Choices(ans, [
                        `${fmtNum(kb * 8)} KB`,
                        `${fmtNum(altBp)} KB`,
                        `${fmtNum(kb * 2)} KB`,
                        `${fmtNum(kb / 2)} KB`
                    ]);
                    return {
                        qHtml: `解像度 <strong>${fmtNum(w)} × ${fmtNum(h)} 画素</strong>・色深度 <strong>${bits} bit（${bp} B）</strong> の非圧縮静止画1枚のデータ量は？（1 KB = 1,000 B）`,
                        opts,
                        ansIdx,
                        explain: `${fmtNum(w)} × ${fmtNum(h)} = ${fmtNum(w * h)} 画素。${bits} bit = ${bp} B なので、${fmtNum(w * h)} × ${bp} B = ${fmtNum(w * h * bp)} B = <strong>${ans}</strong>！（bitのまま掛けた「÷8忘れ」${fmtNum(kb * 8)} KB に注意！）`
                    };
                }
                const [w, h] = rPick([[500, 400], [1000, 500], [800, 500]]);
                const fps = rPick([10, 20, 30]);
                const sec = rPick([5, 10]);
                const frameB = w * h * 3;
                const mb = (frameB * fps * sec) / 1000000;
                const ans = `${fmtNum(mb)} MB`;
                const { opts, ansIdx } = buildUnique4Choices(ans, [
                    `${fmtNum(mb * 8)} MB`,
                    `${fmtNum(mb / 3)} MB`,
                    `${fmtNum(mb / fps)} MB`,
                    `${fmtNum(mb / sec)} MB`,
                    `${fmtNum(mb * 2)} MB`
                ]);
                return {
                    qHtml: `<strong>${fmtNum(w)} × ${fmtNum(h)} 画素</strong>・フルカラー（<strong>24 bit = 3 B</strong>）・<strong>${fps} fps</strong>・<strong>${sec} 秒</strong> の非圧縮動画のデータ量は？（1 MB = 1,000,000 B）`,
                    opts,
                    ansIdx,
                    explain: `1フレーム = ${fmtNum(w)} × ${fmtNum(h)} × 3 B = ${fmtNum(frameB)} B。全フレーム = ${fps} × ${sec} = ${fps * sec} 枚。掛け合わせて ÷1,000,000 で <strong>${ans}</strong>！`
                };
            }
        },
        {
            id: 'huffman_fixed',
            ch: 'ch3',
            icon: '🌲',
            name: 'ハフマン・固定長',
            keys: ['ハフマン', '固定長', '可変長', '接頭語'],
            gen() {
                if (Math.random() < 0.45) {
                    const types = rPick([5, 6, 7, 9, 12, 15, 17, 25, 33, 50, 65]);
                    const minBit = Math.ceil(Math.log2(types));
                    const len = rPick([10, 20, 40, 50, 100]);
                    const total = len * minBit;
                    const ans = `${minBit} bit ／ ${fmtNum(total)} bit`;
                    const { opts, ansIdx } = buildUnique4Choices(ans, [
                        `${minBit - 1} bit ／ ${fmtNum(len * (minBit - 1))} bit`,
                        `${minBit + 1} bit ／ ${fmtNum(len * (minBit + 1))} bit`,
                        `${minBit} bit ／ ${fmtNum(len * (minBit + 1))} bit`,
                        `${minBit + 2} bit ／ ${fmtNum(len * (minBit + 2))} bit`
                    ]);
                    return {
                        qHtml: `<strong>${types} 種類</strong> の文字を区別できる最小の固定長符号の1文字ビット数と、<strong>${len} 文字</strong> 分の総ビット数は？`,
                        opts,
                        ansIdx,
                        explain: `2^${minBit - 1} = ${Math.pow(2, minBit - 1)} &lt; ${types} &lt;= 2^${minBit} = ${Math.pow(2, minBit)} より最小は <strong>${minBit} bit</strong>。${len} 文字分は ${len} × ${minBit} = <strong>${fmtNum(total)} bit</strong>！`
                    };
                }
                const cA = rPick([40, 45, 50, 55]);
                const cB = rPick([20, 25, 30]);
                const rem = 100 - cA - cB;
                const cC = Math.ceil(rem / 2 / 5) * 5;
                const cD = rem - cC;
                const huff = 1 * cA + 2 * cB + 3 * cC + 3 * cD;
                const fixed = 2 * 100;
                const saved = fixed - huff;
                const ans = `総 ${huff} bit ／ ${saved} bit 削減`;
                const { opts, ansIdx } = buildUnique4Choices(ans, [
                    `総 ${huff + 15} bit ／ ${saved - 15} bit 削減`,
                    `総 ${huff} bit ／ ${saved + 100} bit 削減`,
                    `総 ${huff + 25} bit ／ ${Math.max(5, saved - 25)} bit 削減`,
                    `総 ${huff - 10} bit ／ ${saved + 10} bit 削減`
                ]);
                return {
                    qHtml: `4文字（計100文字）にハフマン符号 <code>A:0(1bit)</code>・<code>B:10(2bit)</code>・<code>C:110(3bit)</code>・<code>D:111(3bit)</code> を割り当てた。出現数が <strong>A=${cA}, B=${cB}, C=${cC}, D=${cD}</strong> のとき、総ビット数と固定長2bit比の削減量は？`,
                    opts,
                    ansIdx,
                    explain: `ハフマン総数 = 1×${cA} + 2×${cB} + 3×${cC} + 3×${cD} = <strong>${huff} bit</strong>。固定長(2bit)は 2×100 = 200 bit なので、200 − ${huff} = <strong>${saved} bit 削減</strong>！`
                };
            }
        },
        {
            id: 'twos_comp',
            ch: 'ch3',
            icon: '🔢',
            name: '2の補数・進数',
            keys: ['補数', '2進数', '16進数', '基数'],
            gen() {
                if (Math.random() < 0.55) {
                    const n = rInt(3, 62);
                    const posBin = n.toString(2).padStart(8, '0');
                    const invBin = (255 - n).toString(2).padStart(8, '0');
                    const negBin = (256 - n).toString(2).padStart(8, '0');
                    const signMag = (128 + n).toString(2).padStart(8, '0');
                    const offBin = (256 - n + 1).toString(2).padStart(8, '0');
                    const { opts, ansIdx } = buildUnique4Choices(negBin, [invBin, signMag, offBin, (254 - n).toString(2).padStart(8, '0')]);
                    return {
                        qHtml: `8ビットの「2の補数」表現で、<strong>+${n}（<code>${posBin}</code>）</strong> に対応する負数 <strong>−${n}</strong> のビット列はどれ？`,
                        opts,
                        ansIdx,
                        explain: `手順は「全ビット反転 → +1」！<code>${posBin}</code> を反転すると <code>${invBin}</code>（これは1の補数）。そこに +1 して <strong><code>${negBin}</code></strong>！`
                    };
                }
                let n = rInt(42, 253);
                if (n % 16 === 0) n += 3;
                const bin = n.toString(2).padStart(8, '0');
                const binSp = `${bin.slice(0, 4)} ${bin.slice(4)}`;
                const hex = n.toString(16).toUpperCase().padStart(2, '0');
                const hi = hex[0], lo = hex[1];
                const swapHex = `${lo}${hi}`;
                const plus1 = ((n + 1) % 256).toString(16).toUpperCase().padStart(2, '0');
                const minus16 = ((n - 16 + 256) % 256).toString(16).toUpperCase().padStart(2, '0');
                const plus16 = ((n + 16) % 256).toString(16).toUpperCase().padStart(2, '0');
                const { opts, ansIdx } = buildUnique4Choices(hex, [swapHex, plus1, minus16, plus16]);
                return {
                    qHtml: `2進数 <strong><code>${binSp}</code></strong> を16進数（2桁）に変換したものはどれ？`,
                    opts,
                    ansIdx,
                    explain: `4ビットずつ区切る鉄則！上位 <code>${bin.slice(0, 4)}</code> = ${parseInt(bin.slice(0, 4), 2)}(<strong>${hi}</strong>)、下位 <code>${bin.slice(4)}</code> = ${parseInt(bin.slice(4), 2)}(<strong>${lo}</strong>) → つなげて <strong>${hex}</strong>！`
                };
            }
        },
        {
            id: 'logic_gate',
            ch: 'ch3',
            icon: '⚡',
            name: '論理回路',
            keys: ['論理回路', '真理値', 'NOT', 'NAND', 'XOR'],
            gen() {
                const L = rInt(0, 1), A = rInt(0, 1), B = rInt(0, 1);
                const t = rInt(0, 2);
                let expr = '', xName = '', xVal = 0, yVal = 0, expText = '';
                if (t === 0) {
                    xVal = L ? 0 : 1;
                    const orVal = (A || B) ? 1 : 0;
                    yVal = (xVal && orVal) ? 1 : 0;
                    expr = '(NOT L) AND (A OR B)';
                    xName = 'NOT L';
                    expText = `NOT ${L} = ${xVal}、(${A} OR ${B}) = ${orVal}。最後に AND で ${xVal} AND ${orVal} = <strong>${yVal}</strong>！`;
                } else if (t === 1) {
                    xVal = (A && B) ? 0 : 1;
                    yVal = (L || xVal) ? 1 : 0;
                    expr = 'L OR (NOT (A AND B))';
                    xName = 'NOT (A AND B)';
                    expText = `${A} AND ${B} = ${(A && B) ? 1 : 0} を反転して X = ${xVal}。最後に OR で ${L} OR ${xVal} = <strong>${yVal}</strong>！`;
                } else {
                    xVal = (L && A) ? 1 : 0;
                    const notB = B ? 0 : 1;
                    yVal = (xVal || notB) ? 1 : 0;
                    expr = '(L AND A) OR (NOT B)';
                    xName = 'L AND A';
                    expText = `${L} AND ${A} = ${xVal}、NOT ${B} = ${notB}。最後に OR で ${xVal} OR ${notB} = <strong>${yVal}</strong>！`;
                }
                const ans = `X = ${xVal} ／ Y = ${yVal}`;
                const { opts, ansIdx } = buildUnique4Choices(ans, [
                    `X = ${xVal} ／ Y = ${1 - yVal}`,
                    `X = ${1 - xVal} ／ Y = ${yVal}`,
                    `X = ${1 - xVal} ／ Y = ${1 - yVal}`
                ]);
                return {
                    qHtml: `論理式 <code>Y = ${expr}</code> に <strong>L=${L}, A=${A}, B=${B}</strong> を入力したとき、中間値 <code>X = ${xName}</code> と最終出力 <code>Y</code> の組合せは？`,
                    opts,
                    ansIdx,
                    explain: expText
                };
            }
        },
        {
            id: 'subnet',
            ch: 'ch5',
            icon: '🌐',
            name: 'サブネット',
            keys: ['サブネット', 'ホスト', 'ネットワークアドレス', 'CIDR'],
            gen() {
                const cfgSub = rPick([
                    { p: 26, mask: 192, block: 64 },
                    { p: 27, mask: 224, block: 32 },
                    { p: 28, mask: 240, block: 16 },
                    { p: 29, mask: 248, block: 8 }
                ]);
                let ip4 = rInt(1, 254);
                while (ip4 % cfgSub.block === 0 || ip4 % cfgSub.block === cfgSub.block - 1) {
                    ip4 = rInt(1, 254);
                }
                const net4 = Math.floor(ip4 / cfgSub.block) * cfgSub.block;
                const hosts = cfgSub.block - 2;
                const ans = `192.168.10.${net4} ／ 最大 ${hosts} 台`;
                const wrongNet = net4 + cfgSub.block / 2;
                const { opts, ansIdx } = buildUnique4Choices(ans, [
                    `192.168.10.${net4} ／ 最大 ${cfgSub.block} 台`,
                    `192.168.10.${wrongNet < 256 ? wrongNet : 0} ／ 最大 ${hosts} 台`,
                    `192.168.10.0 ／ 最大 254 台`,
                    `192.168.10.${net4} ／ 最大 ${hosts - 1} 台`
                ]);
                return {
                    qHtml: `IPアドレス <strong><code>192.168.10.${ip4}</code></strong>、サブネットマスク <strong><code>255.255.255.${cfgSub.mask}（/${cfgSub.p}）</code></strong> のネットワークアドレスと接続できる最大ホスト台数は？`,
                    opts,
                    ansIdx,
                    explain: `/${cfgSub.p} のホスト部は ${32 - cfgSub.p} bit → 1サブネット ${cfgSub.block} 個区切り！${ip4} は ${net4}〜${net4 + cfgSub.block - 1} の範囲なので先頭の <strong>192.168.10.${net4}</strong>。ネットワーク＆ブロードキャストの<strong>2つを引く</strong>から最大 <strong>${hosts} 台</strong>！`
                };
            }
        },
        {
            id: 'parity',
            ch: 'ch5',
            icon: '🧩',
            name: '水平垂直パリティ',
            keys: ['パリティ', '誤り訂正', '誤り検出'],
            gen() {
                const grid = [];
                for (let r = 0; r < 3; r++) {
                    grid.push([rInt(0, 1), rInt(0, 1), rInt(0, 1)]);
                }
                const rowP = grid.map((row) => row.reduce((a, b) => a + b, 0) % 2);
                const colP = [0, 1, 2].map((c) => (grid[0][c] + grid[1][c] + grid[2][c]) % 2);
                const cornerP = rowP.reduce((a, b) => a + b, 0) % 2;
                const er = rInt(0, 2), ec = rInt(0, 2);
                const origVal = grid[er][ec];
                const rx = grid.map((row) => row.slice());
                rx[er][ec] = 1 - origVal;

                const thRow = '<tr><th></th><th>列0</th><th>列1</th><th>列2</th><th>行P</th></tr>';
                const bodyRows = [0, 1, 2].map((r) => `<tr><th>行${r}</th><td>${rx[r][0]}</td><td>${rx[r][1]}</td><td>${rx[r][2]}</td><td class="p-cell">${rowP[r]}</td></tr>`).join('');
                const footRow = `<tr><th>列P</th><td class="p-cell">${colP[0]}</td><td class="p-cell">${colP[1]}</td><td class="p-cell">${colP[2]}</td><td class="p-cell">${cornerP}</td></tr>`;
                const tblHtml = `<table class="inf-parity-tbl">${thRow}${bodyRows}${footRow}</table>`;

                const ans = `行${er}・列${ec} ／ 正しい値 ${origVal}`;
                const altR = (er + 1) % 3;
                const altC = (ec + 1) % 3;
                const { opts, ansIdx } = buildUnique4Choices(ans, [
                    `行${er}・列${ec} ／ 正しい値 ${1 - origVal}`,
                    `行${ec}・列${er} ／ 正しい値 ${origVal}`,
                    `行${altR}・列${ec} ／ 正しい値 ${origVal}`,
                    `行${er}・列${altC} ／ 正しい値 ${1 - origVal}`
                ]);
                return {
                    qHtml: `次の表は<strong>偶数パリティ</strong>（各行・各列の1の個数が偶数）で送られ、<strong>データ部（行0〜2・列0〜2）に1ビットだけ誤り</strong>が起きた受信結果である。誤り位置と正しい元のビット値は？${tblHtml}`,
                    opts,
                    ansIdx,
                    explain: `1の個数が<strong>奇数</strong>になっているのは「<strong>行${er}</strong>」と「<strong>列${ec}</strong>」！交点（行${er}, 列${ec}）は現在 ${rx[er][ec]} なので、反転させた <strong>${origVal}</strong> が正しい元の値だよ！`
                };
            }
        },
        {
            id: 'sort_search',
            ch: 'ch4',
            icon: '⚔️',
            name: '探索・整列回数',
            keys: ['選択ソート', 'バブルソート', '挿入ソート', '二分探索', '線形探索', '比較回数'],
            gen() {
                if (Math.random() < 0.55) {
                    const n = rPick([5, 6, 7, 8, 9, 10, 12]);
                    const ansN = (n * (n - 1)) / 2;
                    const ans = `${ansN} 回`;
                    const { opts, ansIdx } = buildUnique4Choices(ans, [
                        `${n * n} 回`,
                        `${(n * (n + 1)) / 2} 回`,
                        `${n * (n - 1)} 回`,
                        `${n - 1} 回`
                    ]);
                    return {
                        qHtml: `要素数 <strong>n = ${n}</strong> の配列を「選択ソート」で昇順に並べ替えるとき、要素どうしの<strong>比較回数</strong>の合計は？（並び順によらず一定）`,
                        opts,
                        ansIdx,
                        explain: `選択ソートの比較回数は <code>n × (n − 1) ÷ 2</code>！よって ${n} × ${n - 1} ÷ 2 = <strong>${ansN} 回</strong>だよ！（n² = ${n * n} 回との混同に注意！）`
                    };
                }
                const n = rPick([15, 31, 63, 100, 127, 255, 500, 1000, 1024]);
                const maxCmp = Math.floor(Math.log2(n)) + 1;
                const ans = `最大 ${maxCmp} 回`;
                const { opts, ansIdx } = buildUnique4Choices(ans, [
                    `最大 ${Math.ceil(n / 2)} 回`,
                    `最大 ${maxCmp - 1} 回`,
                    `最大 ${maxCmp + 2} 回`,
                    `最大 ${n} 回`
                ]);
                return {
                    qHtml: `昇順に整列済みの要素数 <strong>${fmtNum(n)}</strong> 個のデータから<strong>二分探索</strong>で値を探すとき、必要な<strong>最大比較回数</strong>は？（2^${maxCmp - 1} = ${fmtNum(Math.pow(2, maxCmp - 1))}、2^${maxCmp} = ${fmtNum(Math.pow(2, maxCmp))}）`,
                    opts,
                    ansIdx,
                    explain: `二分探索は1回比較するたびに候補が半分！${fmtNum(n)} は 2^${maxCmp} 未満（または以下）なので <strong>最大 ${maxCmp} 回</strong> で必ず発見できるよ！`
                };
            }
        },
        {
            id: 'queue',
            ch: 'ch6',
            icon: '🏪',
            name: '待ち行列',
            keys: ['待ち行列', 'レジ', '窓口', '到着時刻', '稼働率'],
            gen() {
                const arr = rInt(1, 10);
                const wait = rInt(1, 7);
                const prevEnd = arr + wait;
                const proc = rInt(2, 7);
                const start = Math.max(arr, prevEnd);
                const end = start + proc;
                const ans = `開始 ${start}分 ／ 終了 ${end}分 ／ 待ち ${wait}分`;
                const { opts, ansIdx } = buildUnique4Choices(ans, [
                    `開始 ${arr}分 ／ 終了 ${arr + proc}分 ／ 待ち 0分`,
                    `開始 ${start}分 ／ 終了 ${end}分 ／ 待ち ${end - arr}分`,
                    `開始 ${start + 1}分 ／ 終了 ${end + 1}分 ／ 待ち ${wait + 1}分`,
                    `開始 ${Math.max(arr, prevEnd - 1)}分 ／ 終了 ${Math.max(arr, prevEnd - 1) + proc}分 ／ 待ち ${Math.max(0, wait - 1)}分`
                ]);
                return {
                    qHtml: `1窓口レジで、前の客の会計終了が <strong>${prevEnd} 分</strong>、次の客の到着が <strong>${arr} 分</strong>、会計所要時間が <strong>${proc} 分</strong> のとき、この客の開始時刻・終了時刻・待ち時間は？`,
                    opts,
                    ansIdx,
                    explain: `開始時刻は <code>max(到着${arr}, 前終了${prevEnd}) = ${start}分</code>！終了は ${start} + ${proc} = <strong>${end}分</strong>、待ち時間は ${start} − ${arr} = <strong>${wait}分</strong>だよ！`
                };
            }
        },
        {
            id: 'revo_ma',
            ch: 'ch6',
            icon: '📈',
            name: 'リボ払い・移動平均',
            keys: ['リボ', '年利', '利息', '元金', '移動平均', '平滑'],
            gen() {
                if (Math.random() < 0.55) {
                    const pair = rPick([
                        { bal: 60000, apr: 15, pay: 3000 },
                        { bal: 80000, apr: 15, pay: 3000 },
                        { bal: 100000, apr: 12, pay: 3000 },
                        { bal: 100000, apr: 15, pay: 3000 },
                        { bal: 100000, apr: 18, pay: 4000 },
                        { bal: 120000, apr: 15, pay: 4000 },
                        { bal: 240000, apr: 15, pay: 5000 }
                    ]);
                    const interest = Math.round((pair.bal * pair.apr) / 100 / 12);
                    const principal = pair.pay - interest;
                    const newBal = pair.bal - principal;
                    const ans = `利息 ${fmtNum(interest)}円 ／ 元金充当 ${fmtNum(principal)}円 ／ 残高 ${fmtNum(newBal)}円`;
                    const { opts, ansIdx } = buildUnique4Choices(ans, [
                        `利息 ${fmtNum(interest)}円 ／ 元金充当 ${fmtNum(pair.pay)}円 ／ 残高 ${fmtNum(pair.bal - pair.pay)}円`,
                        `利息 ${fmtNum(interest * 12)}円 ／ 元金充当 ${fmtNum(principal)}円 ／ 残高 ${fmtNum(pair.bal + interest * 12 - pair.pay)}円`,
                        `利息 ${fmtNum(interest + 250)}円 ／ 元金充当 ${fmtNum(principal - 250)}円 ／ 残高 ${fmtNum(newBal + 250)}円`
                    ]);
                    return {
                        qHtml: `残高 <strong>${fmtNum(pair.bal)} 円</strong>・<strong>年利 ${pair.apr}%</strong> のリボ払いで、今月 <strong>${fmtNum(pair.pay)} 円</strong> 返済した。1ヶ月目の利息・元金充当・月末残高は？`,
                        opts,
                        ansIdx,
                        explain: `月利息 = ${fmtNum(pair.bal)} × ${pair.apr / 100} ÷ 12 = <strong>${fmtNum(interest)}円</strong>。元金充当 = ${fmtNum(pair.pay)} − ${fmtNum(interest)} = <strong>${fmtNum(principal)}円</strong>。残高 = ${fmtNum(pair.bal)} − ${fmtNum(principal)} = <strong>${fmtNum(newBal)}円</strong>！`
                    };
                }
                const d1 = rInt(8, 22), d2 = rInt(12, 34), d3 = rInt(10, 30);
                let d4 = rInt(10, 32);
                const rem = (d2 + d3 + d4) % 3;
                if (rem !== 0) d4 += (3 - rem);
                const d5 = rInt(14, 38);
                const ma = (d2 + d3 + d4) / 3;
                const wrong123 = Math.round(((d1 + d2 + d3) / 3) * 10) / 10;
                const wrong345 = Math.round(((d3 + d4 + d5) / 3) * 10) / 10;
                const ans = `${ma}`;
                const { opts, ansIdx } = buildUnique4Choices(ans, [
                    `${wrong123}`,
                    `${wrong345}`,
                    `${ma + 2}`,
                    `${Math.max(1, ma - 2)}`,
                    `${ma + 3}`
                ]);
                return {
                    qHtml: `日別売上（千円）：1日目=<strong>${d1}</strong>, 2日目=<strong>${d2}</strong>, 3日目=<strong>${d3}</strong>, 4日目=<strong>${d4}</strong>, 5日目=<strong>${d5}</strong>。前後を含む<strong>3日移動平均</strong>で、<strong>3日目の値</strong>はどれ？`,
                    opts,
                    ansIdx,
                    explain: `3日目を中心にした前後3日（2・3・4日目）の平均！(${d2} + ${d3} + ${d4}) ÷ 3 = ${d2 + d3 + d4} ÷ 3 = <strong>${ma}</strong> だよ！`
                };
            }
        }
    ];

    function detectInfTopicId(q) {
        if (!q) return null;
        const hay = `${q.unit || ''} ${q.prompt || ''} ${q.explain || ''}`;
        for (const t of INF_TOPICS) {
            if (t.keys.some((k) => hay.includes(k))) return t.id;
        }
        return null;
    }

    function pickRecommendedInfTopicId() {
        const st = loadStore();
        const mast = st.infMastery || {};
        const now = Date.now();
        // 復習期限が到来した単元 → 未マスター単元 → 先頭
        for (const t of INF_TOPICS) {
            const m = mast[t.id];
            if (m && m.mastered && m.nextReviewTs && now >= m.nextReviewTs) return t.id;
        }
        for (const t of INF_TOPICS) {
            const m = mast[t.id];
            if (!m || !m.mastered) return t.id;
        }
        return INF_TOPICS[0].id;
    }

    function countInfMastered(store) {
        const mast = (store && store.infMastery) || {};
        return INF_TOPICS.reduce((acc, t) => acc + (mast[t.id] && mast[t.id].mastered ? 1 : 0), 0);
    }

    function buildInfTitleBannerHtml(store) {
        const done = countInfMastered(store);
        const now = Date.now();
        const dueCnt = INF_TOPICS.filter((t) => {
            const m = (store.infMastery || {})[t.id];
            return m && m.mastered && m.nextReviewTs && now >= m.nextReviewTs;
        }).length;
        const dueBadge = dueCnt > 0 ? `<span class="inf-due-badge">🔔 復習期日 ${dueCnt}単元</span>` : '';
        return `
            <div class="boost-inf-banner" id="boost-inf-banner">
                <div class="boost-inf-info">
                    <div class="boost-inf-title">♾️ 無限パラメータ類題特訓（10単元・数値ランダム自動生成） ${dueBadge}</div>
                    <div class="boost-inf-sub">答えの暗記を卒業！PCM音声・ハフマン・サブネット・パリティ・待ち行列・リボ払い等を<strong>3問連続正解</strong>で完全マスター（現在 <strong>${done} / ${INF_TOPICS.length}</strong> 単元👑）</div>
                </div>
                <button type="button" id="btn-open-inf-title" class="boost-btn-inf-start">♾️ 無限特訓を開く</button>
            </div>
        `;
    }

    function attachInfRevengeBtn(card, q) {
        if (!card || !q) return;
        const tid = detectInfTopicId(q);
        if (!tid) return;
        const bar = card.querySelector('.exp-tools-bar');
        if (!bar || bar.querySelector('.btn-inf-revenge')) return;
        const topic = INF_TOPICS.find((x) => x.id === tid);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-inf-revenge';
        btn.dataset.topic = tid;
        btn.textContent = `♾️ ${topic ? topic.name : '類題'}を数値違いで特訓`;
        btn.addEventListener('click', () => {
            if (cfg && cfg.sound) cfg.sound.playClick();
            openInfDrillModal(tid);
        });
        bar.appendChild(btn);
    }

    let infActiveTopicId = 'pcm';
    let infCurQ = null;
    let infAnswered = false;

    function ensureInfDrillModal() {
        let modal = $('boost-inf-modal');
        if (modal) return modal;
        modal = document.createElement('div');
        modal.id = 'boost-inf-modal';
        modal.className = 'boost-inf-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', '無限パラメータ類題特訓');
        modal.innerHTML = `
            <div class="inf-modal-card">
                <div class="inf-head">
                    <div class="inf-head-title">♾️ 無限パラメータ類題特訓 <span class="inf-head-sub" id="inf-mastery-sum">0/10 👑</span></div>
                    <button type="button" class="inf-close-btn" id="btn-inf-close">閉じる ×</button>
                </div>
                <div class="inf-topic-tabs" id="inf-topic-tabs"></div>
                <div class="inf-streak-bar" id="inf-streak-bar"></div>
                <div class="inf-q-box" id="inf-q-box"></div>
                <div class="inf-opts" id="inf-opts"></div>
                <div class="inf-exp-box" id="inf-exp-box"></div>
                <div class="inf-foot">
                    <button type="button" class="inf-next-btn" id="btn-inf-next">▶ 次の数値違い問題へ</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeInfDrillModal();
        });
        const closeBtn = modal.querySelector('#btn-inf-close');
        if (closeBtn) closeBtn.addEventListener('click', () => {
            if (cfg && cfg.sound) cfg.sound.playClick();
            closeInfDrillModal();
        });
        const nextBtn = modal.querySelector('#btn-inf-next');
        if (nextBtn) nextBtn.addEventListener('click', () => {
            if (cfg && cfg.sound) cfg.sound.playClick();
            renderInfQuestion();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('show')) closeInfDrillModal();
        });
        return modal;
    }

    function renderInfTabsAndStreak() {
        const st = loadStore();
        const mast = st.infMastery || {};
        const sumEl = $('inf-mastery-sum');
        if (sumEl) sumEl.textContent = `${countInfMastered(st)}/${INF_TOPICS.length} 👑`;
        const tabsEl = $('inf-topic-tabs');
        if (tabsEl) {
            tabsEl.innerHTML = INF_TOPICS.map((t) => {
                const m = mast[t.id] || {};
                const active = t.id === infActiveTopicId ? 'active' : '';
                const crown = m.mastered ? ' 👑' : '';
                return `<button type="button" class="inf-tab-btn ${active} ${m.mastered ? 'mastered' : ''}" data-tid="${t.id}">${t.icon} ${escapeHtml(t.name)}${crown}</button>`;
            }).join('');
            tabsEl.querySelectorAll('.inf-tab-btn').forEach((b) => {
                b.addEventListener('click', () => {
                    if (cfg && cfg.sound) cfg.sound.playClick();
                    infActiveTopicId = b.dataset.tid;
                    renderInfQuestion();
                });
            });
        }
        const m = mast[infActiveTopicId] || { streak: 0, bestStreak: 0, totalOk: 0, totalTry: 0, mastered: false };
        const streak = Math.min(3, m.streak || 0);
        const dots = [0, 1, 2].map((i) => `<span class="inf-s-dot ${i < streak ? 'on' : ''}">${i < streak ? '●' : '○'}</span>`).join('');
        const sbar = $('inf-streak-bar');
        if (sbar) {
            sbar.innerHTML = `
                <div class="inf-s-left">3連続でマスター：${dots} <strong>${m.streak || 0}/3</strong></div>
                <div class="inf-s-right">${m.mastered ? '👑 完全マスター済！' : `累計 ${m.totalOk || 0}/${m.totalTry || 0} 正解`}</div>
            `;
        }
    }

    function renderInfQuestion() {
        const topic = INF_TOPICS.find((t) => t.id === infActiveTopicId) || INF_TOPICS[0];
        infActiveTopicId = topic.id;
        infCurQ = topic.gen();
        infAnswered = false;
        renderInfTabsAndStreak();
        const qBox = $('inf-q-box');
        const optsEl = $('inf-opts');
        const expEl = $('inf-exp-box');
        if (qBox) qBox.innerHTML = `<span class="inf-q-tag">${topic.icon} ${escapeHtml(topic.name)}｜毎回ランダム数値</span><div class="inf-q-text">${infCurQ.qHtml}</div>`;
        if (expEl) {
            expEl.className = 'inf-exp-box';
            expEl.innerHTML = '';
        }
        if (optsEl) {
            const marks = ['①', '②', '③', '④'];
            optsEl.innerHTML = infCurQ.opts.map((o, i) => `<button type="button" class="inf-opt-btn" data-oi="${i}"><span class="inf-opt-mk">${marks[i]}</span>${escapeHtml(o)}</button>`).join('');
            optsEl.querySelectorAll('.inf-opt-btn').forEach((ob) => {
                ob.addEventListener('click', () => {
                    if (infAnswered) return;
                    infAnswered = true;
                    const pick = Number(ob.dataset.oi);
                    const isOk = pick === infCurQ.ansIdx;
                    optsEl.querySelectorAll('.inf-opt-btn').forEach((b, idx) => {
                        b.disabled = true;
                        if (idx === infCurQ.ansIdx) b.classList.add('ok');
                        else if (idx === pick) b.classList.add('ng');
                    });
                    const st = loadStore();
                    if (!st.infMastery) st.infMastery = {};
                    const rec = st.infMastery[topic.id] || { streak: 0, bestStreak: 0, totalOk: 0, totalTry: 0, mastered: false, nextReviewTs: 0 };
                    rec.totalTry = (rec.totalTry || 0) + 1;
                    let justMastered = false;
                    if (isOk) {
                        rec.totalOk = (rec.totalOk || 0) + 1;
                        rec.streak = (rec.streak || 0) + 1;
                        rec.bestStreak = Math.max(rec.bestStreak || 0, rec.streak);
                        if (rec.streak >= 3) {
                            if (!rec.mastered) justMastered = true;
                            rec.mastered = true;
                            rec.nextReviewTs = Date.now() + 3 * 86400 * 1000;
                        }
                        if (cfg && cfg.sound) cfg.sound.playSuccess();
                    } else {
                        rec.streak = 0;
                        if (cfg && cfg.sound) cfg.sound.playAlert();
                    }
                    st.infMastery[topic.id] = rec;
                    saveStore(st);
                    renderInfTabsAndStreak();
                    if (expEl) {
                        expEl.className = `inf-exp-box show ${isOk ? 'ok' : 'ng'}`;
                        const head = isOk
                            ? (justMastered ? '🎉 3連続正解！この単元を完全マスター（👑）しました！（3日後に忘却曲線リマインド）' : `⭕ 正解！（${rec.streak}連続）`)
                            : '❌ 惜しい！連続カウントリセット。下のステップを見て次の数値でリベンジ！';
                        expEl.innerHTML = `<div class="inf-exp-head">${head}</div><div class="inf-exp-body">${infCurQ.explain}</div>`;
                    }
                    if (!boostState.inExam) renderTitleHub();
                });
            });
        }
    }

    function openInfDrillModal(topicId) {
        infActiveTopicId = (topicId && INF_TOPICS.some((t) => t.id === topicId)) ? topicId : pickRecommendedInfTopicId();
        const modal = ensureInfDrillModal();
        renderInfQuestion();
        modal.classList.add('show');
    }

    function closeInfDrillModal() {
        const modal = $('boost-inf-modal');
        if (modal) modal.classList.remove('show');
    }

    // --- 柱2：公開69本からの「今日の5分処方箋」＆ 60分ペース配分コーチ ---
    const RX_BASE_URL = 'https://kawahara-ryu.github.io/';
    const PRESCRIPTION_APPS = [
        // 1章
        { ch: 'ch1', slug: 'joho1-ch1-ip-copyright', title: '知財鑑定ラボ', desc: '著作権・引用・CCライセンス', keys: ['著作', '引用', 'CC', '肖像', '知財'] },
        { ch: 'ch1', slug: 'joho1-ch1-moral-dochu', title: 'モラル道中記', desc: '産業財産権と情報モラル審判', keys: ['特許', '商標', '意匠', '実用新案', 'モラル'] },
        { ch: 'ch1', slug: 'joho1-ch1-security-law', title: '拒否柴警備の情報社会サバイバル', desc: '個人情報・法規・SNS炎上', keys: ['個人情報', '炎上', '法規', '肖像'] },
        { ch: 'ch1', slug: 'joho1-ch1-media-tv', title: 'バズりペンギンの情報社会テレビ局', desc: 'フェイクニュース・フィルターバブル', keys: ['フィルターバブル', 'エコーチェンバー', 'フェイク', '1次情報'] },
        // 2章
        { ch: 'ch2', slug: 'joho1-ch2-suikomi-ham', title: 'すいこみハムのピクトグラムの泉', desc: 'UD7原則・ピクトグラム', keys: ['UD', 'ユニバーサル', 'ピクト'] },
        { ch: 'ch2', slug: 'joho1-ch2-color-ud-rescue', title: '8-bit色覚・UDレスキュー', desc: 'CUD・明度差・RGB', keys: ['色', 'RGB', 'CMY', 'CUD', '明度'] },
        { ch: 'ch2', slug: 'joho1-ch2-ui-ud', title: '真・クソUI病棟', desc: 'アフォーダンス・分かりやすいUI', keys: ['UI', 'デザイン', 'アフォーダンス'] },
        { ch: 'ch2', slug: 'joho1-ch2-html-css', title: '爆速HTML/CSSスタジオ', desc: 'HTMLタグとCSS装飾構造', keys: ['HTML', 'CSS', 'Webページ'] },
        // 3章
        { ch: 'ch3', slug: 'joho1-ch3-pcm-dj', title: '音のデジタル化とPCM脱力DJブース', desc: '標本化・量子化・容量計算', keys: ['PCM', '音声', '標本化', '量子化', 'Hz'] },
        { ch: 'ch3', slug: 'joho1-ch3-huffman-parity', title: 'ハフマン符号とパリティ検品工場', desc: '可変長圧縮木＆誤り訂正', keys: ['ハフマン', 'パリティ', '圧縮', 'ランレングス'] },
        { ch: 'ch3', slug: 'joho1-ch3-adder-kitchen', title: '論理回路と真理値表の電脳キッチン', desc: 'AND/OR/NOT・半加算器', keys: ['論理', '真理値', 'AND', 'OR', 'NOT', '回路'] },
        { ch: 'ch3', slug: 'joho1-ch3-mojibake', title: '脱力文字化け探偵局', desc: 'UTF-8・文字コード復号', keys: ['UTF-8', '文字コード', 'ASCII', 'Unicode'] },
        { ch: 'ch3', slug: 'joho1-ch3-zero-one-puzzle', title: '0と1の換石パズル', desc: '2の補数・2進数シフト', keys: ['補数', '2進', '16進', 'シフト'] },
        { ch: 'ch3', slug: 'joho1-ch3-calc-error', title: '限界ポンコツ電卓', desc: '丸め誤差・情報落ち・桁落ち', keys: ['誤差', '浮動小数', '丸め', '情報落ち', '桁落ち'] },
        { ch: 'ch3', slug: 'joho1-ch3-anatomy', title: 'コンピュータ解体新書', desc: '五大装置・CPU命令サイクル', keys: ['五大装置', 'CPU', 'プログラムカウンタ', '主記憶', '揮発'] },
        { ch: 'ch3', slug: 'joho1-ch3-image-rgb', title: '画像のデジタル化とRGBスタジオ', desc: '画素・色深度・動画容量', keys: ['画素', '画像', '動画', 'fps'] },
        // 4章
        { ch: 'ch4', slug: 'joho1-ch4-algo-card-den', title: 'アルゴ・カード伝', desc: '線形vs二分探索＆3大整列', keys: ['二分探索', '線形探索', 'ソート', '整列', '比較回数'] },
        { ch: 'ch4', slug: 'joho1-ch4-glass-onigiri', title: 'ガラスのおにぎり探検隊', desc: '配列添字・境界値1ズレ防止', keys: ['境界', '添字', '配列', 'n - 2', 'n - 1'] },
        { ch: 'ch4', slug: 'joho1-ch4-kungfu-shiba2', title: 'カンフー柴とおにぎり2', desc: 'while/forループと条件分岐', keys: ['ループ', 'while', 'for', '条件分岐', 'DNCL'] },
        { ch: 'ch4', slug: 'joho1-ch4-front-chikuwa', title: 'フロントちくわ', desc: '2次元配列と二重ループ', keys: ['2次元', '二重ループ', '画像フィルタ', '画素数'] },
        { ch: 'ch4', slug: 'joho1-ch4-rock-banana2', title: 'ロックバナナ2', desc: '8大アルゴリズム総攻略', keys: ['アルゴリズム', 'モンテカルロ', 'シミュレーション'] },
        // 5章
        { ch: 'ch5', slug: 'joho1-ch5-dns-ip-lab', title: 'DNSとIPアドレス案内所', desc: 'サブネットマスク・ホスト数', keys: ['DNS', 'IP', 'サブネット', 'ホスト'] },
        { ch: 'ch5', slug: 'joho1-ch5-kagi-legend', title: 'カギ伝説', desc: '公開鍵・デジタル署名・ハッシュ', keys: ['公開鍵', '秘密鍵', '署名', 'TLS', 'HTTPS', 'ハッシュ'] },
        { ch: 'ch5', slug: 'joho1-ch5-database-kitchen-lab', title: 'データベース食堂の表結合キッチン', desc: '主キー・SQL・JOIN・正規化', keys: ['SQL', 'SELECT', 'WHERE', 'GROUP BY', 'JOIN', '主キー', '正規化', 'トランザクション', '排他制御'] },
        { ch: 'ch5', slug: 'joho1-ch5-galaxy-packet', title: 'ギャラクシーパケット防衛隊', desc: 'DNS→FWルール・ポート番号', keys: ['FW', 'ファイアウォール', 'ポート', 'パケット'] },
        { ch: 'ch5', slug: 'joho1-ch5-web-quest', title: '8-bit Web通信クエスト', desc: 'ルータ経路制御・HTTP・Cookie', keys: ['ルータ', '経路', '転送表', 'HTTP', 'Cookie'] },
        { ch: 'ch5', slug: 'joho1-ch5-security-office', title: 'ねこ検疫所と要塞オフィス', desc: 'マルウェア初動・XSS/SQLi', keys: ['マルウェア', 'インジェクション', 'XSS', '初動', 'ランサム'] },
        // 6章
        { ch: 'ch6', slug: 'joho1-ch6-fami-chikuwa', title: 'ファミちくわスタジアム\'27', desc: 'クロス集計・仮説検定・モデル化', keys: ['仮説検定', 'p値', '有意水準', 'クロス集計', '帯グラフ'] },
        { ch: 'ch6', slug: 'joho1-ch6-data-stallion', title: 'データ・スタリオン', desc: '相関≠因果・回帰予測・モデル', keys: ['相関', '因果', '回帰', '交絡', 'モデル'] },
        { ch: 'ch6', slug: 'joho1-ch6-queue-panic', title: 'ねこコンビニ 行列パニック', desc: '待ち行列トレース・窓口稼働率', keys: ['待ち行列', 'レジ', '稼働率', '在庫', '補充'] },
        { ch: 'ch6', slug: 'joho1-ch6-residual-ma', title: '残差プロットと移動平均の観測所', desc: '移動平均・外れ値検出', keys: ['移動平均', '残差', '外れ値', '平滑'] },
        { ch: 'ch6', slug: 'joho1-ch6-nekketsu-chikuwa', title: '熱血ちくわ大運動会', desc: '箱ひげ図・四分位範囲・代表値', keys: ['箱ひげ', '四分位', '中央値', '標準偏差', '分散'] },
        { ch: 'ch6', slug: 'joho1-ch6-excel-duel', title: 'エクセル猫の電脳決闘', desc: '表計算・絶対参照・関数', keys: ['表計算', '絶対参照', '相対参照', 'INT', 'SUM', 'リボ'] }
    ];

    function pickPrescriptionApps(res) {
        const picked = [];
        const usedSlug = new Set();
        const addApp = (app, reason) => {
            if (!app || usedSlug.has(app.slug) || picked.length >= 2) return;
            usedSlug.add(app.slug);
            picked.push({ app, reason });
        };

        if (res && Array.isArray(res.wrongQs) && res.wrongQs.length > 0) {
            // 誤答テキストとキーワード一致する公開アプリを優先選出
            for (const w of res.wrongQs) {
                const hay = `${w.q.unit || ''} ${w.q.prompt || ''} ${w.q.explain || ''}`;
                for (const app of PRESCRIPTION_APPS) {
                    if (app.keys.some((k) => hay.includes(k))) {
                        addApp(app, `誤答「${w.q.label}」の直感復習`);
                        break;
                    }
                }
                if (picked.length >= 2) break;
            }
        }
        // 不足分は6章レーダー最弱章から補完
        const st = loadStore();
        const cStats = st.chapterStats || {};
        const rankedCh = CHAPTER_DEFS
            .map((c) => {
                const s = cStats[c.key] || { ok: 0, tot: 0 };
                return { key: c.key, short: c.short, pct: s.tot > 0 ? s.ok / s.tot : 1.1, tot: s.tot };
            })
            .sort((a, b) => a.pct - b.pct);
        for (const chObj of rankedCh) {
            if (picked.length >= 2) break;
            const cands = PRESCRIPTION_APPS.filter((a) => a.ch === chObj.key && !usedSlug.has(a.slug));
            if (cands.length > 0) {
                const label = chObj.tot > 0 ? `弱点「${chObj.short}」対策（正答率${Math.round(chObj.pct * 100)}%）` : `おすすめ「${chObj.short}」`;
                addApp(cands[0], label);
            }
        }
        return picked;
    }

    function pickRxInfTopic(res) {
        if (res && Array.isArray(res.wrongQs)) {
            for (const w of res.wrongQs) {
                const tid = detectInfTopicId(w.q);
                if (tid) return INF_TOPICS.find((t) => t.id === tid);
            }
        }
        const recId = pickRecommendedInfTopicId();
        return INF_TOPICS.find((t) => t.id === recId) || INF_TOPICS[0];
    }

    function buildPrescriptionCardHtml(res, suffix) {
        const st = loadStore();
        const hasHistory = (Object.keys(st.chapterStats || {}).length > 0) || (Object.keys((st.wrongBank && st.wrongBank[cfg.volId]) || {}).length > 0);
        if (!res && !hasHistory) return '';

        const apps = pickPrescriptionApps(res);
        const rxTopic = pickRxInfTopic(res);
        const wrongBankCnt = Object.keys((st.wrongBank && st.wrongBank[cfg.volId]) || {}).length;
        const doneInf = countInfMastered(st);

        const appsHtml = apps.map(({ app, reason }) => `
            <a class="rx-app-link" href="${RX_BASE_URL}${app.slug}/" target="_blank" rel="noopener noreferrer">
                <div class="rx-app-top"><strong>🎮 ${escapeHtml(app.title)}</strong><span class="rx-app-go">開く ↗</span></div>
                <div class="rx-app-meta">${escapeHtml(app.desc)} ／ ${escapeHtml(reason)}</div>
            </a>
        `).join('');

        return `
            <div class="boost-card cyan boost-rx-card" id="boost-rx-card-${suffix}">
                <h4>🧭 今日の5分処方箋（公開アプリ × 無限類題 × 忘却曲線）</h4>
                <div class="rx-step-list">
                    <div class="rx-step">
                        <div class="rx-step-badge">STEP 1｜2分</div>
                        <div class="rx-step-body">
                            <div class="rx-step-head">弱点に直結する体験型アプリで感覚をつかむ</div>
                            <div class="rx-apps-grid">${appsHtml}</div>
                        </div>
                    </div>
                    <div class="rx-step">
                        <div class="rx-step-badge">STEP 2｜2分</div>
                        <div class="rx-step-body">
                            <div class="rx-step-head">数値違いの無限類題で「分かったつもり」をゼロにする（現在 ${doneInf}/${INF_TOPICS.length}👑）</div>
                            <button type="button" class="btn-rx-inf-launch" data-tid="${rxTopic.id}">♾️ ${rxTopic.icon} ${escapeHtml(rxTopic.name)}の無限類題を今すぐ3問解く</button>
                        </div>
                    </div>
                    <div class="rx-step">
                        <div class="rx-step-badge">STEP 3｜忘却曲線</div>
                        <div class="rx-step-body">
                            <div class="rx-step-head">記憶を固定するベストな復習タイミング</div>
                            <div class="rx-curve-row">
                                <span class="rx-curve-chip now">今日：誤答${wrongBankCnt}問を見直し</span>
                                <span class="rx-curve-chip">明日(1日後)：再テスト</span>
                                <span class="rx-curve-chip">3日後：無限類題</span>
                                <span class="rx-curve-chip">7日後：本番60分</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    function bindPrescriptionEvents(rootEl) {
        if (!rootEl) return;
        rootEl.querySelectorAll('.btn-rx-inf-launch').forEach((btn) => {
            btn.addEventListener('click', () => {
                if (cfg && cfg.sound) cfg.sound.playClick();
                openInfDrillModal(btn.dataset.tid);
            });
        });
    }

    function buildPaceCoachBoxHtml(res) {
        const secStatsList = Object.values((res && res.sectionStats) || {});
        const totalSec = secStatsList.reduce((acc, st) => acc + (boostState.lapSec[st.sec.id] || 0), 0);
        const totalQs = (res && Array.isArray(res.details) ? res.details.length : 0) || 1;
        const avgPerQ = totalSec > 0 ? Math.round(totalSec / totalQs) : 0;

        let worst = null;
        secStatsList.forEach((st) => {
            const actual = boostState.lapSec[st.sec.id] || 0;
            const target = (st.sec.targetMinutes || 15) * 60;
            const diff = actual - target;
            if (!worst || diff > worst.diff) worst = { name: st.sec.shortTitle, actual, target, diff };
        });

        const modelStr = secStatsList.map((st) => st.sec.targetMinutes || 15).join(' / ') || '12 / 16 / 18 / 14';
        const coachTip = (worst && worst.diff > 120)
            ? `⚡ 時間泥棒は「${escapeHtml(worst.name)}」（+${Math.round(worst.diff / 60)}分超過）。2分以上迷う問は🚩で飛ばし、先に小問・知識問題を回収しよう！`
            : `🏁 配分バランス良好！本番では各大問「${modelStr}分」のペース配分を目安に見直しタイムを作ろう！`;

        return `
            <div class="pace-coach-box">
                <div class="pace-coach-kpis">
                    <span>合計計測：<strong>${formatMMSS(totalSec)}</strong></span>
                    <span>1問平均：<strong>${avgPerQ > 0 ? `${avgPerQ}秒` : '未計測'}</strong></span>
                    <span>理想モデル：<strong>${modelStr}分</strong></span>
                </div>
                <div class="pace-coach-tip">${coachTip}</div>
            </div>
        `;
    }

    // ===== 公開API =====
    const MockBoost = {
        init(config) {
            cfg = config;
            ensureExamTsumiGear();
            ensureCheerToast();
            mountExamCheerToggle();
            renderTitleHub();
            initMockTransfer();
        },

        onShowTitle() {
            boostState.inExam = false;
            document.body.classList.remove('boost-gachi-mode');
            closeGlossaryPop();
            stopInlineTraceAuto();
            closeVisualZoom();
            closeBoostTourModal(false);
            closeInfDrillModal();
            hideDirPill();
            renderExamTsumiGear();
            hideCheer();
            renderTitleHub();
        },

        onStartExam(mode) {
            boostState.inExam = true;
            closeGlossaryPop();
            stopInlineTraceAuto();
            closeVisualZoom();
            boostState.gearFolded = true;
            boostState.gearMsgSet = false;
            ensureExamTsumiGear();
            renderExamTsumiGear();
            boostState.eliminated = {};
            boostState.confidences = {};
            boostState.lapSec = {};
            boostState.hlMap = {};
            boostState.cheerShown = {};
            boostState.guideHintLevel = {};
            boostState.guide5050Used = {};
            boostState.guide5050Reasons = {};
            boostState.guideHintClicks = 0;
            boostState.guide5050Clicks = 0;
            boostState.focusIdxBySec = {};
            boostState.formulaOpen = {};
            boostState.moyaSessionOk = {};
            boostState.abJudge = {};
            boostState.secMapOpen = {};
            boostState.diffHighlightOn = {};
            boostState.recipeOpen = {};
            boostState.recipeChecked = {};
            boostState.labOpen = {};
            boostState.compactPassageOn = false;
            hideDirPill();
            boostState.coursePreset = 'normal';
            boostState.gachiMode = false;
            boostState.trapMarkOn = false;
            boostState.glossaryOn = false;
            boostState.dnclRubyOn = false;
            document.body.classList.remove('boost-gachi-mode');
            // 大問別起動時に「大問別もガイド付き」チェックがONなら自動ガイドON、それ以外はOFF初期化（ガイドフル起動時は直後にtrue化）
            const autoSingleGuide = (mode === 'single' && boostState.guideSinglePref);
            boostState.guideMode = autoSingleGuide;
            boostState.guideUsed = autoSingleGuide;
            if (mode !== 'drill') boostState.drillKind = null;
            mountExamCheerToggle();
            mountCoursePresetBar();
            syncCheerExamBtn();
            if (autoSingleGuide) {
                setTimeout(() => applyGuideModeState(true, true), 0);
            }
            setTimeout(() => {
                if (boostState.inExam && !boostState.gachiMode && !loadStore().tourDone) {
                    openBoostTourModal(0);
                }
            }, 90);
        },

        isGuideMode() {
            return Boolean(boostState.guideMode);
        },

        wasGuideUsed() {
            return Boolean(boostState.guideUsed);
        },

        syncTimerLabel() {
            syncGuideExamBtn();
        },

        onTick(currentSecId, timeLeftSec) {
            if (!currentSecId) return;
            boostState.lapSec[currentSecId] = (boostState.lapSec[currentSecId] || 0) + 1;
            updateFzeroHud(currentSecId);
            if (cfg && cfg.state && cfg.state.mode === 'full' && timeLeftSec === 600 && !boostState.cheerShown.time10) {
                boostState.cheerShown.time10 = true;
                showCheer('time10');
            }
        },

        onPassageRendered(secId) {
            closeGlossaryPop();
            stopInlineTraceAuto();
            closeVisualZoom();
            hideDirPill();
            enhancePassage(secId);
        },

        decorateQuestionCard(params) {
            decorateQuestionCard(params);
        },

        wrapChoiceWithElim(cBtn, qId, idx, isGraded) {
            return wrapChoiceWithElim(cBtn, qId, idx, isGraded);
        },

        onAnswerSelected(qId, idx) {
            if (boostState.eliminated[qId]) {
                boostState.eliminated[qId].delete(idx);
            }
            if (!cfg || !cfg.getAllActiveQuestions || !cfg.isQuestionAnswered) return;
            const activeList = cfg.getAllActiveQuestions();
            let done = 0;
            activeList.forEach(({ q }) => {
                if (cfg.isQuestionAnswered(q)) done++;
            });
            [10, 20, 30, 40].forEach((m) => {
                if (done === m && !boostState.cheerShown[m]) {
                    boostState.cheerShown[m] = true;
                    showCheer(m);
                }
            });
            renderExamTsumiGear(null, 3);
            updateFzeroHud();
        },

        onSectionGraded() {
            const store = loadStore();
            updateStreak(store);
            saveStore(store);
        },

        onSubmitResult(res) {
            boostState.inExam = false;
            document.body.classList.remove('boost-gachi-mode');
            closeGlossaryPop();
            stopInlineTraceAuto();
            closeVisualZoom();
            closeBoostTourModal(false);
            closeInfDrillModal();
            hideDirPill();
            recordChapterStats(res);
            renderExamTsumiGear();
            hideCheer();
            renderResultBoostPanel(res);
        },

        getDetailConfidenceBadgeHtml(d) {
            return getDetailConfidenceBadgeHtml(d);
        },

        openMbtiCardModal() {
            openMbtiCardModal();
        },

        startDailyGacha() {
            startDailyGacha();
        },

        getStore() {
            return loadStore();
        },

        afterRenderQuestions(sec) {
            afterRenderQuestions(sec);
        },

        afterRenderDetailList(res, filterMode) {
            afterRenderDetailList(res, filterMode);
        },

        _debugGenAll(n = 20) {
            const report = [];
            for (const t of INF_TOPICS) {
                for (let i = 0; i < n; i++) {
                    const q = t.gen();
                    report.push({ id: t.id, len: q.opts.length, uniq: new Set(q.opts).size, ansIdx: q.ansIdx, hasBad: /NaN|undefined|null|\$/.test(q.qHtml + q.explain + q.opts.join('')), expLen: (q.explain || '').length });
                }
            }
            return report;
        }
    };

    window.MockBoost = MockBoost;
})();
