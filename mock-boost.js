/**
 * 2027年 共通テスト「情報Ⅰ」予想模試3部作 共通ブーストエンジン (mock-boost.js)
 * ----------------------------------------------------------------------------
 * 全10機能（サーバー0円・個人情報ゼロ・同一オリジン localStorage 連携）:
 *  1. 選択肢 消去法取り消し線 ＆ 本文 蛍光ペンマーカー
 *  2. 自信度ワンタップ (◎/△/🎲) ＆ まぐれ正解あぶり出しカルテ
 *  3. 大問別ラップタイム自動計測 ＆ 本番ペースメーカー診断
 *  4. 設問 ⇔ 本文・DNCL該当行・図表 ワンクリック自動ジャンプ＆発光ハイライト
 *  5. やらかし病名診断 ＆ 忘却曲線リベンジバナー
 *  6. MBTI風 情報Ⅰ 受験スタイル診断（8タイプ）＆ 9:16診断カードPNG
 *  7. 全国分布ベルカーブ現在地 ＆ あと◯点で上位◯%メーター
 *  8. 3分・今日の3問ガチャ ＆ 連続学習ストリーク🔥
 *  9. 試験中 推しキャラ見守り応援（＋ガチ勢向け集中OFFスイッチ）
 * 10. 3部作横断 成長グラフ ＆ コンプリート限定称号
 */
(() => {
    'use strict';

    const STORAGE_KEY = 'joho1_mock2027_studio_v1';

    const TRILOGY_META = [
        {
            id: 'vol1',
            short: 'Vol.1',
            name: '第1回 本命予想',
            sub: '圧縮・DB・UTF-8・2次元配列',
            url: 'https://kawahara-ryu.github.io/joho1-mock-2027/'
        },
        {
            id: 'vol2',
            short: 'Vol.2',
            name: '第2回 未出題定番',
            sub: '補数・サブネット・ソート・π',
            url: 'https://kawahara-ryu.github.io/joho1-mock-2027-vol2/'
        },
        {
            id: 'vol3',
            short: 'Vol.3',
            name: '第3回 長編DNCL',
            sub: 'SQL・署名・76行DNCL・検定',
            url: 'https://kawahara-ryu.github.io/joho1-mock-2027-vol3/'
        }
    ];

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
        lastDiag: null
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

    // ===== 機能10：3部作横断成長グラフSVG ＆ 称号 =====
    function buildGrowthSvg(history) {
        const W = 680, H = 136;
        const padL = 44, padR = 28, padT = 24, padB = 26;
        const plotW = W - padL - padR;
        const plotH = H - padT - padB;
        const recent = (history || []).slice(-10);

        const yToPx = (val) => padT + plotH - (Math.max(0, Math.min(100, val)) / 100) * plotH;
        const avgY = yToPx(56.59);

        if (recent.length === 0) {
            return `
                <svg class="boost-growth-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="成長グラフ（記録待ち）">
                    <line x1="${padL}" y1="${avgY.toFixed(1)}" x2="${W - padR}" y2="${avgY.toFixed(1)}" stroke="#38BDF8" stroke-width="1.3" stroke-dasharray="5,4"/>
                    <text x="${W - padR - 4}" y="${(avgY - 5).toFixed(1)}" fill="#7DD3FC" font-size="11" text-anchor="end">2026平均 56.6点</text>
                    <text x="${W / 2}" y="${H / 2 + 14}" fill="#94A3B8" font-size="13.5" font-weight="700" text-anchor="middle">初回採点すると、ここに3部作横断の成長折れ線グラフが刻まれます！</text>
                </svg>
            `;
        }

        const stepX = recent.length === 1 ? 0 : plotW / (recent.length - 1);
        const coords = recent.map((h, i) => {
            const cx = recent.length === 1 ? padL + plotW / 2 : padL + i * stepX;
            const cy = yToPx(h.rate);
            return { cx, cy, h };
        });
        const poly = coords.map((p) => `${p.cx.toFixed(1)},${p.cy.toFixed(1)}`).join(' ');
        const colorByVol = { vol1: '#FACC15', vol2: '#34D399', vol3: '#F472B6' };

        return `
            <svg class="boost-growth-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="予想模試3部作のスコア推移グラフ">
                ${[0, 50, 100].map((v) => `
                    <line x1="${padL}" y1="${yToPx(v).toFixed(1)}" x2="${W - padR}" y2="${yToPx(v).toFixed(1)}" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>
                    <text x="${padL - 8}" y="${(yToPx(v) + 4).toFixed(1)}" fill="#94A3B8" font-size="11" text-anchor="end" font-family="JetBrains Mono, monospace">${v}</text>
                `).join('')}
                <line x1="${padL}" y1="${avgY.toFixed(1)}" x2="${W - padR}" y2="${avgY.toFixed(1)}" stroke="#38BDF8" stroke-width="1.3" stroke-dasharray="5,4"/>
                <text x="${W - padR}" y="${(avgY - 5).toFixed(1)}" fill="#7DD3FC" font-size="10.5" text-anchor="end">26平均 56.6</text>
                ${coords.length > 1 ? `<polyline points="${poly}" fill="none" stroke="#FACC15" stroke-width="2.6"/>` : ''}
                ${coords.map((p) => `
                    <circle cx="${p.cx.toFixed(1)}" cy="${p.cy.toFixed(1)}" r="5" fill="${colorByVol[p.h.volId] || '#FACC15'}" stroke="#070C1D" stroke-width="1.8"/>
                    <text x="${p.cx.toFixed(1)}" y="${Math.max(14, p.cy - 9).toFixed(1)}" fill="#FEF08A" font-size="11" font-weight="900" text-anchor="middle">${p.h.rate}%</text>
                    <text x="${p.cx.toFixed(1)}" y="${H - 7}" fill="#CBD5E1" font-size="10.5" font-weight="800" text-anchor="middle">${escapeHtml(p.h.volShort || '')}</text>
                `).join('')}
            </svg>
        `;
    }

    function computeTrophies(store) {
        const b = store.bestByVol || {};
        const playedVols = ['vol1', 'vol2', 'vol3'].filter((v) => b[v] && typeof b[v].rate === 'number');
        const allPlayed = playedVols.length === 3;
        const all70 = allPlayed && playedVols.every((v) => b[v].rate >= 70);
        const all85 = allPlayed && playedVols.every((v) => b[v].rate >= 85);
        return [
            { icon: '🥉', label: '模試チャレンジャー（1回受験）', earned: store.history.length >= 1 },
            { icon: '🥈', label: '3部作踏破（Vol.1〜3完走）', earned: allPlayed },
            { icon: '🥇', label: '情報Ⅰマスター（全3回70%↑）', earned: all70 },
            { icon: '👑', label: '2027伝説の覇王（全3回85%↑）', earned: all85 }
        ];
    }

    function renderTrilogyHtml(store) {
        const curVolId = cfg ? cfg.volId : 'vol1';
        const trophies = computeTrophies(store);
        const cardsHtml = TRILOGY_META.map((m) => {
            const best = store.bestByVol[m.id];
            const isCur = m.id === curVolId;
            const scoreTxt = best ? `最高 ${best.rate}% (RANK ${best.rank})` : '未挑戦';
            if (isCur) {
                return `
                    <div class="boost-vol-card current">
                        <div class="boost-vol-top">
                            <span>${m.short}</span>
                            <span class="boost-vol-cur-tag">▶ 現在プレイ中</span>
                        </div>
                        <div class="boost-vol-name">${m.name}</div>
                        <div class="boost-vol-score">${scoreTxt}</div>
                        <div class="boost-vol-link">${m.sub}</div>
                    </div>
                `;
            }
            return `
                <a class="boost-vol-card" href="${m.url}" target="_blank" rel="noopener noreferrer">
                    <div class="boost-vol-top">
                        <span>${m.short}</span>
                        <span>↗ 開く</span>
                    </div>
                    <div class="boost-vol-name">${m.name}</div>
                    <div class="boost-vol-score">${scoreTxt}</div>
                    <div class="boost-vol-link">${m.sub}</div>
                </a>
            `;
        }).join('');

        return `
            <div class="boost-trilogy-box">
                <div class="boost-panel-head">
                    <span class="boost-panel-title">📊 予想模試3部作 横断ダッシュボード ＆ 成長グラフ（自動記録・サーバー0円）</span>
                    <span class="boost-streak-pill">累計受験 ${store.history.length}回</span>
                </div>
                <div class="boost-trilogy-grid">${cardsHtml}</div>
                <div class="boost-growth-svg-wrap">${buildGrowthSvg(store.history)}</div>
                <div class="boost-badge-strip">
                    ${trophies.map((t) => `<span class="boost-trophy-chip ${t.earned ? 'earned' : ''}">${t.icon} ${t.label}${t.earned ? ' ✓' : ''}</span>`).join('')}
                </div>
            </div>
        `;
    }

    // ===== 機能9：推しキャラ応援トースト =====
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
            <div class="boost-cheer-ico">${ch.icon}</div>
            <div class="boost-cheer-body">
                <div class="boost-cheer-name">${escapeHtml(ch.name)}の試験見守り応援</div>
                <div class="boost-cheer-msg">「${escapeHtml(msg)}」</div>
            </div>
        `;
        el.classList.add('show');
        if (boostState.cheerTimer) clearTimeout(boostState.cheerTimer);
        boostState.cheerTimer = setTimeout(() => {
            el.classList.remove('show');
        }, 3600);
    }

    function syncCheerExamBtn() {
        const btn = $('btn-cheer-toggle-exam');
        if (!btn) return;
        const store = loadStore();
        const ch = CHARS[store.favChar] || CHARS.penguin;
        btn.classList.toggle('off', !store.cheerEnabled);
        btn.textContent = store.cheerEnabled ? `${ch.icon} 応援ON` : '🤫 集中OFF';
    }

    function mountExamCheerToggle() {
        const rightBar = document.querySelector('#screen-exam .exam-top-right');
        if (!rightBar || $('btn-cheer-toggle-exam')) return;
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
                    <p class="boost-gacha-note">10問ごとの節目に右下で脱力応援（クリック邪魔ゼロ）。本番同様に静かにしたい時はOFFへ！</p>
                </div>
            </div>
            ${renderTrilogyHtml(store)}
        `;

        const revBtn = $('btn-start-revenge');
        if (revBtn) revBtn.addEventListener('click', startRevengeDrill);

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
            const lines = pre.innerHTML.split('\n');
            const wrapped = lines.map((lineHtml) => {
                if (!lineHtml.trim()) return lineHtml;
                const mLn = lineHtml.match(/<span class="ln">\s*(\d+)\s*<\/span>/);
                const lnAttr = mLn ? ` data-ln="${mLn[1].padStart(2, '0')}"` : '';
                return `<span class="dncl-line" data-prog="${progNum}"${lnAttr}>${lineHtml}</span>`;
            }).join('\n');
            pre.innerHTML = wrapped;
            pre.dataset.wrapped = '1';
        });

        // 2. 蛍光ペンツールバーを #passage-content 先頭に挿入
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
            content.insertBefore(toolbar, content.firstChild);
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

    // ===== 機能1・2・4：設問カード装飾フック =====
    function decorateQuestionCard({ card, head, flagBtn, promptEl, q, isGraded }) {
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

        // 機能4：本文・DNCL行・図表ジャンプボタン
        if (card && promptEl) {
            const refs = extractRefs(q);
            if (refs.length > 0) {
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
            ctx.fillText(`${d.mbti.icon} ${d.mbti.name}`, W / 2, 212);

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
            ctx.fillText('高校「情報Ⅰ」2027 共通テスト予想模試 3部作スタジオ', W / 2, H - 58);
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

        stack.innerHTML = `
            <div class="boost-res-grid-2">
                <!-- 機能6：MBTI風 受験スタイル診断 -->
                <div class="boost-card hot" id="boost-mbti-card">
                    <h4>✨ 情報Ⅰ 受験スタイル診断（8タイプ）</h4>
                    <div class="mbti-head-row">
                        <div class="mbti-avatar">${mbti.icon}</div>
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

            <!-- 機能10：3部作横断 成長グラフ＆称号 -->
            ${renderTrilogyHtml(store)}
        `;

        const mbtiInlineBtn = $('btn-open-mbti-inline');
        if (mbtiInlineBtn) mbtiInlineBtn.addEventListener('click', openMbtiCardModal);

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

    // ===== 公開API =====
    const MockBoost = {
        init(config) {
            cfg = config;
            ensureCheerToast();
            mountExamCheerToggle();
            renderTitleHub();
        },

        onShowTitle() {
            hideCheer();
            renderTitleHub();
        },

        onStartExam(mode) {
            boostState.eliminated = {};
            boostState.confidences = {};
            boostState.lapSec = {};
            boostState.hlMap = {};
            boostState.cheerShown = {};
            if (mode !== 'drill') boostState.drillKind = null;
            mountExamCheerToggle();
            syncCheerExamBtn();
        },

        onTick(currentSecId, timeLeftSec) {
            if (!currentSecId) return;
            boostState.lapSec[currentSecId] = (boostState.lapSec[currentSecId] || 0) + 1;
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
        },

        onSectionGraded() {
            const store = loadStore();
            updateStreak(store);
            saveStore(store);
        },

        onSubmitResult(res) {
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
