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
        guide5050Clicks: 0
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
            wrongBank: {}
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
                wrongBank: parsed.wrongBank || {}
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
            if (cfg && cfg.state) {
                cfg.state.timerPaused = true;
            }
        } else if (cfg && cfg.state && cfg.state.mode !== 'drill') {
            cfg.state.timerPaused = false;
        }
        if (cfg && cfg.updateTimerUI) cfg.updateTimerUI();
        syncGuideExamBtn();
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

        hub.innerHTML = `
            ${revengeHtml}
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
        `;

        const revBtn = $('btn-start-revenge');
        if (revBtn) revBtn.addEventListener('click', startRevengeDrill);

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

    function sanitizeElimReason(text, q, sh) {
        let out = String(text || '').replace(/[⓪①②③④⑤⑥⑦⑧⑨]/g, '（該当選択肢）');
        if (sh && Array.isArray(sh.ansList) && Array.isArray(sh.opts)) {
            sh.ansList.forEach((aIdx) => {
                const ansTxt = String(sh.opts[aIdx] || '').trim();
                if (ansTxt.length >= 3) {
                    out = out.split(ansTxt).join('［残った選択肢］');
                }
            });
        }
        return out.replace(/\s+/g, ' ').trim();
    }

    function buildElimReason(q, sh, wIdx) {
        if (Array.isArray(q.elimReasons) && q.elimReasons[wIdx]) {
            return sanitizeElimReason(q.elimReasons[wIdx], q, sh);
        }
        const optText = String((sh && sh.opts && sh.opts[wIdx]) || '').trim();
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
        `;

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
            renderExamTsumiGear();
            hideCheer();
            renderTitleHub();
        },

        onStartExam(mode) {
            boostState.inExam = true;
            boostState.gearFolded = window.innerWidth <= 820;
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
            // 大問別起動時に「大問別もガイド付き」チェックがONなら自動ガイドON、それ以外はOFF初期化（ガイドフル起動時は直後にtrue化）
            const autoSingleGuide = (mode === 'single' && boostState.guideSinglePref);
            boostState.guideMode = autoSingleGuide;
            boostState.guideUsed = autoSingleGuide;
            if (mode !== 'drill') boostState.drillKind = null;
            mountExamCheerToggle();
            syncCheerExamBtn();
            if (autoSingleGuide) {
                setTimeout(() => applyGuideModeState(true, true), 0);
            }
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
        }
    };

    window.MockBoost = MockBoost;
})();
