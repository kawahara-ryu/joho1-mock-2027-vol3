/**
 * 2027年 共通テスト「情報Ⅰ」第3回 予想模試（長編DNCL強化 × 実戦総合ファイナル・60分・全46設問・100点満点）
 * 第1回・第2回と重複ゼロの重要単元＋第3問は本試験超えの合計64行長編DNCL（28行＋36行）を搭載！
 * ※ 全46設問の数値・アルゴリズムはPythonで完全検算済み・文長バイアス0・ネタバレ0設計
 */

const GH_BASE = 'https://kawahara-ryu.github.io';

window.MOCK_EXAM_2027_VOL3 = {
    meta: {
        title: '2027年 共通テスト「情報Ⅰ」第3回 予想模試',
        subtitle: '長編DNCL強化 × 2027実戦総合ファイナル（60分・全46設問・100点満点）',
        totalScore: 100,
        timeLimitSec: 3600,
        nationalAvgRef: 56.59,
        passcode: '76行の長編DNCLと仮説検定を制覇してファイナル優勝だナス'
    },

    // 9:16 スマホ直前カンペPNG用の最重要公式4選
    cramFormulas: [
        {
            head: '① 画像＆動画データ量 ＆ ド・モルガン・生体認証',
            body: '静止画(B)=画素×(bit÷8)、縦横1/2→1/4倍。動画=静止画×fps×秒。NOT(A AND B)=(NOT A) OR (NOT B)。しきい値厳格化→FAR低下・FRR上昇！'
        },
        {
            head: '② SQL実践クエリ ＆ デジタル署名 ＆ 2窓口待ち行列',
            body: '行抽出=WHERE、列抽出=SELECT、集約=GROUP BY。署名は送信者秘密鍵で暗号化→送信者公開鍵で検証！2レジは min(free) へ案内し開始=max(到着,空き)。'
        },
        {
            head: '③ 長編DNCL：関数分割・複数配列・複合条件ソート＆探索',
            body: '関数は引数の配列から最小位置や評価値を返す部品！複合ソートは第1キー(VIP)優先→同点時のみ第2キー(調理時間)比較。条件達成したらbreak！'
        },
        {
            head: '④ 仮説検定（p値＜5%）＆ ヒストグラム・外れ値相関罠',
            body: '帰無仮説のもとで観測値以上が起きる確率p値が有意水準5%未満なら棄却！二峰性は箱ひげ図だけでは見えない。外れ値1点で相関係数rは激変！'
        }
    ],

    // 直前公式＆読解ポイント集（虎の巻モーダル用タブ）
    toraTabs: [
        {
            label: '第1問：知財・動画・CPU・DNS・認証',
            html: `
                <h4>⚖️ 産業財産権 ＆ 個人情報保護法</h4>
                <ul>
                    <li><strong>産業財産権（登録主義）</strong>：特許権（発明・出願20年）、実用新案権（考案・10年）、意匠権（デザイン・25年）、<strong>商標権</strong>（マーク・10年だが<strong>更新で半永久的</strong>）。</li>
                    <li><strong>要配慮個人情報</strong>（病歴・信条・犯罪歴等）は取得時に本人同意必須・オプトアウト第三者提供不可。</li>
                </ul>
                <h4>🎬 画像・動画データ量 ＆ CPU五大装置・ド・モルガン</h4>
                <ul>
                    <li>ラスタ画像は縦横1/2でデータ量<strong>1/4倍</strong>。ベクタ画像は数式保持で拡大してもジャギーなし。</li>
                    <li>動画(B) ＝ <code>横画素 × 縦画素 × (色深度bit ÷ 8) × fps × 秒</code>。</li>
                    <li>CPUは制御＋演算。次の命令番地は<strong>プログラムカウンタ</strong>。<code>NOT(A AND B) = (NOT A) OR (NOT B)</code>。</li>
                </ul>
                <h4>🌐 DNS階層 ＆ 二要素・生体認証</h4>
                <ul>
                    <li>DNS名前解決：キャッシュDNS → <strong>ルートDNS → TLD（.jp等） → 権威DNS</strong>。</li>
                    <li>生体認証のしきい値を厳しくすると<strong>他人受入率(FAR)は低下</strong>（安全UP）するが、<strong>本人拒否率(FRR)は上昇</strong>（利便DOWN）。</li>
                </ul>
            `
        },
        {
            label: '第2問：SQL・デジタル署名・待ち行列',
            html: `
                <h4>🗄️ SQL実践クエリ（関係演算）</h4>
                <ul>
                    <li><code>SELECT 列</code>（射影）・<code>FROM 表</code>・<code>JOIN 表 ON キー</code>（結合）・<code>WHERE 行条件</code>（選択）・<code>GROUP BY グループ列</code>（集約）・<code>ORDER BY 列 DESC</code>（降順並替）。</li>
                </ul>
                <h4>✍️ デジタル署名 ＆ ハッシュ値</h4>
                <ul>
                    <li>文書本体から一方向性の<strong>ハッシュ値</strong>を計算し、<strong>送信者の秘密鍵</strong>で暗号化して署名作成 → 受信者は<strong>送信者の公開鍵</strong>で復号し、手元で計算したハッシュ値と一致すれば「本人確認＆改ざん無し」を証明！</li>
                </ul>
                <h4>🧾 待ち行列モデル（1窓口 vs 複数窓口）</h4>
                <ul>
                    <li>複数レジでは <code>free[k]</code>（終了予定時刻）が最小のレジへ案内。<code>開始時刻 = max(到着時刻, レジ空き時刻)</code>、<code>待ち時間 = 開始時刻 − 到着時刻</code>。</li>
                    <li><strong>稼働率</strong> ＝ <code>そのレジの合計処理時間 ÷ 全処理完了時刻</code>。</li>
                </ul>
            `
        },
        {
            label: '第3問：64行長編DNCL読解の極意',
            html: `
                <h4>📜 長編プログラムを迷わず読む3ステップ</h4>
                <ol>
                    <li><strong>配列の意味を最初に紙へメモ</strong>：添字 <code>i</code> が「何番目の注文か」、各配列（<code>Arrive</code>, <code>Cook</code>, <code>Finish</code>, <code>Count</code>）が何を持つか把握する。</li>
                    <li><strong>関数は「入力（引数）と出力（戻り値）」だけ先に掴む</strong>：<code>saitan_kichen(Finish)</code> は「一番早く空くキッチン番号」、<code>eval_kitchen(M, ...)</code> は「M台での最大所要時間」を返す箱として読む。</li>
                    <li><strong>境界条件と複合ソート条件を指差し確認</strong>：「10分超（<code>&gt; 10</code>）」と「10分以下（<code>&lt;= 10</code>）」の等号有無、複合ソートの「第1条件が違うとき vs 同点のとき」を厳密に追う！</li>
                </ol>
            `
        },
        {
            label: '第4問：仮説検定・分布・クレンジング・外れ値',
            html: `
                <h4>🎲 統計的仮説検定（p値と有意水準）</h4>
                <ul>
                    <li><strong>帰無仮説 H₀</strong>（差がない・細工がない）を仮定した分布で、観測データ以上に極端な結果が偶然出る確率（<strong>p値</strong>）が<strong>有意水準（5%等）未満</strong>なら H₀ を棄却し「統計的に有意」と判断！</li>
                    <li>H₀ が棄却できないときは「差があるとは言えない」であり、「差がないと証明された」ではない！</li>
                    <li><strong>第1種の過誤</strong>＝H₀が真なのに誤って棄却する誤り（確率は有意水準に一致）。</li>
                </ul>
                <h4>📉 ヒストグラム vs 箱ひげ図 ＆ 外れ値トラップ</h4>
                <ul>
                    <li><strong>二峰性（山が2つ）</strong>は箱ひげ図だけでは読み取れないためヒストグラム併用が必須！</li>
                    <li>欠損値コード（<code>-99</code> や <code>0</code>）をそのまま平均に含めると値が歪む（データクレンジング必須）。</li>
                    <li>外れ値がたった1点混じるだけで相関係数 <code>r</code> が <code>+0.08 → +0.92</code> へ激変するため、必ず散布図を目視する！</li>
                </ul>
            `
        }
    ],

    sections: [
        // ====================================================================
        // 第1問（20点・小問集合・10空欄 ア〜コ・ファイナル厳選）
        // ====================================================================
        {
            id: 'sec1',
            number: 1,
            shortTitle: '第1問',
            title: '第1問 小問集合（産業財産権・個人情報・文字/画像/動画・CPU・ド・モルガン・DNS・生体認証）',
            scoreTotal: 20,
            targetMinutes: 12,
            castName: 'ハチマキ柴犬 ＆ 眼鏡ナス ＆ タコさんウインナー ＆ ヘッドホンたこ焼き',
            castQuote: '「第1回・第2回とかぶりゼロの実戦ファイナル小問10連発だワン！動画計算とド・モルガンとFRR/FARまで全部仕留めるナス！」',
            passageHtml: `
                <div class="exam-lead-box">
                    <span class="exam-tag">第1問（配点 20点 / 目安12分）</span>
                    <p>次の問い（問1〜問4）に答えよ。文化祭の総合システム運営チームを務める<strong>柴犬さん・ナスさん・ウインナーさん・たこ焼きさん</strong>は、オリジナル商品の権利保護と名簿データの取り扱い、広報用画像・動画のデータ量試算、部室PCのハードウェアと論理式の整理、および校内DNS・生体認証システムの導入方針について先生と確認している。</p>
                </div>

                <div class="sub-block">
                    <h4>問1　産業財産権の保護制度と個人情報保護法</h4>
                    <p>広報・法務担当の<strong>柴犬さん</strong>は、文化祭オリジナルグッズのロゴマーク登録や新機構の発明保護、および来場者アンケートの個人情報管理ルールについて<strong>表1-0</strong>に整理した。</p>
                    <table class="exam-table">
                        <thead>
                            <tr><th>相談ID</th><th>検討中の内容と確認したい法的ルール</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>F-01</td><td>発明（特許権）、物品の形状考案（実用新案権）、デザイン（意匠権）、商品・サービスのマーク（商標権）のうち、<strong>更新手続きにより半永久的に権利を維持できる産業財産権</strong>を確認したい。</td></tr>
                            <tr><td>F-02</td><td>アレルギーや病歴など本人に不当な差別や偏見が生じないよう特に慎重な配慮が必要な情報（<span class="exam-uline"><span class="uline-tag">(a)</span></span>）の取得ルールと、特定の個人を識別できず復元もできない形へ加工して分析に活用できる情報（<span class="exam-uline"><span class="uline-tag">(b)</span></span>）の名称を確認したい。</td></tr>
                        </tbody>
                    </table>
                    <div class="fig-cap" style="margin-top:8px;">表1-0B：産業財産権4種の保護対象・出願登録・存続期間の整理（一部空欄）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>権利名</th><th>保護の対象</th><th>発生要件</th><th>存続期間（原則）</th><th>更新</th></tr>
                        </thead>
                        <tbody>
                            <tr><td><strong>特許権</strong></td><td>高度な技術的アイデア（発明）</td><td>特許庁への出願・登録</td><td><strong>[ ? (【ア】) ]</strong></td><td>不可</td></tr>
                            <tr><td><strong>実用新案権</strong></td><td>物品の形状・構造等の考案</td><td>特許庁への出願・登録</td><td>出願から 10 年</td><td>不可</td></tr>
                            <tr><td><strong>意匠権</strong></td><td>物品・画面等のデザイン</td><td>特許庁への出願・登録</td><td>出願から 25 年</td><td>不可</td></tr>
                            <tr><td><strong>[ ? (【ア】) ]</strong></td><td>商品・サービスのネーミングやロゴ</td><td>特許庁への出願・登録</td><td>登録から 10 年</td><td><strong>更新で半永久</strong></td></tr>
                        </tbody>
                    </table>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">柴犬さん：</span><span>表1-0と表1-0Bを見比べて整理したよ！著作権は作品を作った瞬間に自動発生する（無方式主義）けれど、産業財産権4種はすべて特許庁への出願と登録が必要なんだね。その中でブランドロゴを何十年も守り続けられる権利はどれだっけ（<strong>【ア】</strong>）？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>そう、更新制度の有無が大きな違いだよ。それからF-02の個人情報保護法では、本人のアレルギーや病歴のような極めて繊細な情報（下線部(a)）は取得時に原則として本人の事前同意が必要で、オプトアウト（本人の求めがあれば停止する方式）での第三者提供も禁じられているんだ。一方、統計分析に広く活用できる「個人識別も復元もできない加工データ」（下線部(b)）の正確な名称も区別しておこう（<strong>【イ】</strong>）。</span></div>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ア】（F-01）・【イ】（F-02）</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問2　文字コードの比較・ラスタ画像 vs ベクタ画像・動画データ量</h4>
                    <p>デジタル制作担当の<strong>ナスさん</strong>は、テキストファイルが別PCで「文字化け」を起こした原因と、文化祭ロゴを拡大印刷したときの画質差、さらにプロモーション動画のファイル容量を見積もっている。</p>
                    <div class="exam-cond-box">
                        <div class="exam-cond-title">🎬 画像・動画データの試算条件（ヘッダ情報・圧縮なし、<code>1 KB = 1,000 B</code>, <code>1 MB = 1,000,000 B</code>）</div>
                        <ul>
                            <li><strong>静止画（ラスタ形式）</strong>：横 <strong>800 画素</strong> × 縦 <strong>600 画素</strong>、フルカラー <strong>24 bit</strong>（1画素＝3バイト）。なお、Webサムネイル用に<strong>縦横それぞれの画素数を 1/2 に縮小</strong>（400×300画素）した版も作成する。</li>
                            <li><strong>非圧縮動画</strong>：1フレームあたり 横 <strong>640 画素</strong> × 縦 <strong>360 画素</strong>、フルカラー <strong>24 bit</strong>、フレームレート <strong>30 fps</strong>（1秒間に30コマ）、再生時間 <strong>10 秒間</strong>（音声は含めない）。</li>
                        </ul>
                    </div>
                    <div class="fig-cap" style="margin-top:8px;">表1-1：代表的な文字コードの比較（ASCII・Shift_JIS・UTF-8）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>文字コード</th><th>1文字あたりの符号長</th><th>主な特徴と対応文字</th></tr>
                        </thead>
                        <tbody>
                            <tr><td><code>ASCII</code></td><td>7 bit（128種類）</td><td>半角英数字・記号・制御文字のみ（日本語は表現不可）</td></tr>
                            <tr><td><code>Shift_JIS</code></td><td>1〜2 バイト</td><td>従来の日本語PC等で広く利用（半角1B・全角漢字等2B）</td></tr>
                            <tr><td><code>UTF-8</code></td><td>1〜4 バイト（可変長）</td><td>Unicodeの符号化方式。ASCIIと完全互換・日本語漢字は主に3B</td></tr>
                        </tbody>
                    </table>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ナスさん：</span><span>部室のWindows機で <code>Shift_JIS</code> で保存したテキストファイルを、別の端末で <code>UTF-8</code> として開いたら意味不明な記号がズラッと並んで「文字化け」しちゃったよ！これってファイル自体が壊れたの？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>いや、中のビット列自体は壊れていなくて「保存（符号化）の規則」と「読み込み（復号）の規則」が食い違っているだけなんだ（<strong>【ウ】</strong>）。続けて画像と動画の容量計算も確認しよう。ラスタ画像は縦横それぞれを <code>1/2</code> にすると面積（画素数）は <code>1/2 × 1/2 = 1/4</code> 倍になる点と、動画は「1フレーム容量 × <code>fps</code> × 秒数」で求める点に注意してね（<strong>【エ】【オ】</strong>）。</span></div>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ウ】【エ】【オ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問3　コンピュータの五大装置・CPU命令サイクルとド・モルガンの法則</h4>
                    <p>ハードウェア担当の<strong>ウインナーさん</strong>は、ノイマン型コンピュータの記憶階層（キャッシュメモリ・主記憶装置・補助記憶装置）とCPUの命令実行手順（フェッチ→デコード→実行）、さらに警報装置の論理式を簡単化するための<strong>ド・モルガンの法則</strong>と<strong>ベン図（図1-1）</strong>を確認している。</p>
                    <div class="dual-visual-grid">
                        <div class="svg-frame">
                            <div class="fig-cap">図1-1(左)：記憶装置の速度と容量のピラミッド</div>
                            <svg viewBox="0 0 280 156" class="exam-svg" aria-label="記憶装置の階層ピラミッド図">
                                <rect x="2" y="2" width="276" height="152" rx="10" fill="#130820" stroke="#FB923C" stroke-opacity="0.5" stroke-width="1.5"/>
                                <polygon points="140,14 82,52 198,52" fill="#FB923C" fill-opacity="0.92"/>
                                <text x="140" y="37" text-anchor="middle" fill="#130820" font-size="9" font-weight="900">レジスタ</text>
                                <text x="140" y="48" text-anchor="middle" fill="#130820" font-size="9" font-weight="900">キャッシュ</text>
                                <polygon points="80,56 200,56 226,92 54,92" fill="#F472B6" fill-opacity="0.82"/>
                                <text x="140" y="79" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="900">主記憶装置（RAM）</text>
                                <polygon points="60,96 220,96 254,136 26,136" fill="#38BDF8" fill-opacity="0.55" stroke="#38BDF8"/>
                                <text x="140" y="120" text-anchor="middle" fill="#E0F2FE" font-size="11" font-weight="900">補助記憶装置（SSD / HDD）</text>
                                <text x="14" y="34" fill="#FDE047" font-size="9.5" font-weight="900">▲ 超高速・小容量</text>
                                <text x="14" y="148" fill="#A3E635" font-size="9.5" font-weight="900">▼ 大容量・不揮発性</text>
                            </svg>
                        </div>
                        <div class="svg-frame">
                            <div class="fig-cap">図1-1(右)：2入力 A, B のベン図 4 領域</div>
                            <svg viewBox="0 0 280 156" class="exam-svg" aria-label="ドモルガンの法則確認用ベン図">
                                <rect x="2" y="2" width="276" height="152" rx="10" fill="#130820" stroke="#A3E635" stroke-opacity="0.5" stroke-width="1.5"/>
                                <rect x="18" y="16" width="244" height="122" rx="8" fill="#1E1033" stroke="#94A3B8"/>
                                <circle cx="106" cy="78" r="46" fill="#FB923C" fill-opacity="0.32" stroke="#FB923C" stroke-width="2"/>
                                <circle cx="174" cy="78" r="46" fill="#38BDF8" fill-opacity="0.32" stroke="#38BDF8" stroke-width="2"/>
                                <text x="26" y="130" fill="#FDE047" font-size="10" font-weight="900">① 外側</text>
                                <text x="84" y="82" text-anchor="middle" fill="#FED7AA" font-size="10" font-weight="900">② Aのみ</text>
                                <text x="140" y="82" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="900">③ 重なり</text>
                                <text x="196" y="82" text-anchor="middle" fill="#BAE6FD" font-size="10" font-weight="900">④ Bのみ</text>
                                <text x="92" y="29" text-anchor="middle" fill="#FB923C" font-size="10.5" font-weight="900">集合A</text>
                                <text x="188" y="29" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-weight="900">集合B</text>
                            </svg>
                        </div>
                    </div>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ウインナーさん：</span><span>図1-1(左)のピラミッドを見ると、CPUに最も近いレジスタやキャッシュは超高速だけど容量が小さく、逆にSSDなどの補助記憶装置は大容量で電源を切っても消えない（不揮発性）んだね。CPUが主記憶から命令を順番に読み出す（フェッチする）とき、「次に読むべき命令の番地」を覚えている専用レジスタは何て名前だったかな（<strong>【カ】</strong>）？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>命令サイクルの基本だね！さらに右の図1-1(右)のベン図で警報装置の条件式 <code>NOT (A AND B)</code> を考えてみよう。ド・モルガンの法則を使うと、全体の <code>NOT</code> を分解したときに <code>AND</code> と <code>OR</code> が入れ替わる性質があるよ。4つの領域①〜④のうち、出力が <code>1</code> になる領域を塗り分けて確かめよう（<strong>【キ】</strong>）。</span></div>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【カ】【キ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問4　DNS名前解決の階層構造と多要素認証・生体認証の精度評価</h4>
                    <p>セキュリティ担当の<strong>たこ焼きさん</strong>は、ブラウザへ <code>www.fes.example.jp</code> と入力した際にIPアドレスが解決される<strong>DNSの問い合わせ階層</strong>と、運営本部システムへ導入する<strong>二要素認証</strong>および<strong>指紋認証（バイオメトリクス）</strong>の判定しきい値設定について検討した（<strong>図1-2</strong>）。</p>
                    <div class="svg-frame">
                        <div class="fig-cap">図1-2：生体認証における判定しきい値と「本人拒否率（FRR）」「他人受入率（FAR）」の関係</div>
                        <svg viewBox="0 0 540 144" class="exam-svg" aria-label="生体認証のFRRとFARのトレードオフ曲線">
                            <rect x="2" y="2" width="536" height="140" rx="10" fill="#130820" stroke="#F472B6" stroke-opacity="0.5" stroke-width="1.5"/>
                            <line x1="56" y1="20" x2="56" y2="112" stroke="#94A3B8" stroke-width="1.5"/>
                            <line x1="56" y1="112" x2="496" y2="112" stroke="#94A3B8" stroke-width="1.5"/>
                            <text x="50" y="28" text-anchor="end" fill="#94A3B8" font-size="9.5">高</text>
                            <text x="50" y="114" text-anchor="end" fill="#94A3B8" font-size="9.5">0%</text>
                            <text x="108" y="128" text-anchor="middle" fill="#A3E635" font-size="10" font-weight="800">← ゆるい（通りやすい）</text>
                            <text x="276" y="128" text-anchor="middle" fill="#FDE047" font-size="10.5" font-weight="900">一致度の判定しきい値</text>
                            <text x="442" y="128" text-anchor="middle" fill="#FB923C" font-size="10" font-weight="800">厳しい（厳格） →</text>
                            <!-- FAR曲線 (右下がり) -->
                            <path d="M 76 28 Q 180 42, 276 74 T 476 108" fill="none" stroke="#F43F5E" stroke-width="3"/>
                            <text x="155" y="26" fill="#FDA4AF" font-size="10.5" font-weight="900">他人受入率（FAR）</text>
                            <!-- FRR曲線 (右上がり) -->
                            <path d="M 76 108 Q 180 102, 276 74 T 476 28" fill="none" stroke="#38BDF8" stroke-width="3"/>
                            <text x="385" y="26" text-anchor="middle" fill="#7DD3FC" font-size="10.5" font-weight="900">本人拒否率（FRR）</text>
                            <!-- 交点 -->
                            <line x1="276" y1="22" x2="276" y2="112" stroke="#FDE047" stroke-dasharray="4,3"/>
                            <circle cx="276" cy="74" r="5" fill="#FDE047"/>
                            <text x="276" y="96" text-anchor="middle" fill="#FEF08A" font-size="9.5" font-weight="900">バランス点</text>
                        </svg>
                    </div>
                    <div class="svg-frame" style="margin-bottom:10px;">
                        <div class="fig-cap">図1-3：キャッシュDNSサーバによる階層的な名前解決（<code>www.fes.example.jp</code> 未キャッシュ時）</div>
                        <svg viewBox="0 0 540 132" class="exam-svg" aria-label="DNS階層名前解決のシーケンス図">
                            <rect x="2" y="2" width="536" height="128" rx="10" fill="#130820" stroke="#A3E635" stroke-opacity="0.5" stroke-width="1.5"/>
                            <rect x="14" y="34" width="96" height="64" rx="8" fill="#23123A" stroke="#38BDF8" stroke-width="1.8"/>
                            <text x="62" y="58" text-anchor="middle" fill="#7DD3FC" font-size="10.5" font-weight="900">端末ブラウザ</text>
                            <text x="62" y="74" text-anchor="middle" fill="#CBD5E1" font-size="9">www.fes.</text>
                            <text x="62" y="87" text-anchor="middle" fill="#CBD5E1" font-size="9">example.jp?</text>

                            <line x1="112" y1="66" x2="146" y2="66" stroke="#38BDF8" stroke-width="2.2"/>
                            <polygon points="146,66 138,61 138,71" fill="#38BDF8"/>

                            <rect x="148" y="28" width="110" height="76" rx="8" fill="#1E1033" stroke="#FDE047" stroke-width="2"/>
                            <text x="203" y="52" text-anchor="middle" fill="#FEF08A" font-size="10.5" font-weight="900">キャッシュDNS</text>
                            <text x="203" y="69" text-anchor="middle" fill="#E2E8F0" font-size="9">未保存のため</text>
                            <text x="203" y="83" text-anchor="middle" fill="#A3E635" font-size="9.5" font-weight="900">上位から順に照会</text>

                            <line x1="260" y1="40" x2="316" y2="30" stroke="#FB923C" stroke-width="2"/>
                            <polygon points="316,30 307,27 309,36" fill="#FB923C"/>
                            <rect x="318" y="14" width="206" height="28" rx="6" fill="#2A1520" stroke="#FB923C" stroke-width="1.5"/>
                            <text x="421" y="32" text-anchor="middle" fill="#FED7AA" font-size="10" font-weight="900">第1段階：［ 頂点「.」を管理 (【ク】) ］</text>

                            <line x1="260" y1="66" x2="316" y2="66" stroke="#F472B6" stroke-width="2"/>
                            <polygon points="316,66 308,61 308,71" fill="#F472B6"/>
                            <rect x="318" y="52" width="206" height="28" rx="6" fill="#291234" stroke="#F472B6" stroke-width="1.5"/>
                            <text x="421" y="70" text-anchor="middle" fill="#FBCFE8" font-size="10" font-weight="900">第2段階：［ .jp 等を管理 (【ク】) ］</text>

                            <line x1="260" y1="92" x2="316" y2="104" stroke="#A3E635" stroke-width="2"/>
                            <polygon points="316,104 309,97 307,106" fill="#A3E635"/>
                            <rect x="318" y="90" width="206" height="28" rx="6" fill="#13291A" stroke="#A3E635" stroke-width="1.5"/>
                            <text x="421" y="108" text-anchor="middle" fill="#D9F99D" font-size="10" font-weight="900">第3段階：［ 最終IPを応答 (【ク】) ］</text>
                        </svg>
                    </div>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">たこ焼きさん：</span><span>図1-3のように、DNSはドメイン名の右側（頂点のルート）から左側へ向かって階層的にたどってIPアドレスを解決するんだね（<strong>【ク】</strong>）。次にログイン認証だけど、「パスワード＋秘密の質問」にすれば2回チェックするから二要素認証になるよね？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>そこが定番の落とし穴だよ！認証の3要素は「<strong>知識</strong>（パスワード等）」「<strong>所持</strong>（スマホ・ICカード等）」「<strong>生体</strong>（指紋・顔等）」の3種類。同じ要素を2つ重ねただけでは「二段階」ではあっても「<strong>二要素</strong>」にはならないんだ（<strong>【ケ】</strong>）。さらに図1-2の指紋認証で、判定しきい値を厳しく（右へ）動かしたときに <code>FAR</code> と <code>FRR</code> がどう相反して動くかも確認しておこう（<strong>【コ】</strong>）。</span></div>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ク】【ケ】【コ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q1_1',
                    label: 'ア',
                    points: 2,
                    format: 'vocab6',
                    unit: '第1章：産業財産権の保護対象と存続期間',
                    prompt: '表1-0の F-01 および表1-0Bについて、10年ごとの更新で半永久的に維持できる産業財産権と、特許権の存続期間の組合せを次の語群から選べ。',
                    opts: [
                        '商標権（10年ごと更新可） ／ 特許権は出願から原則 20 年',
                        '意匠権（10年ごと更新可） ／ 特許権は出願から原則 10 年',
                        '実用新案権（10年ごと更新可） ／ 特許権は創作から死後 70 年',
                        '商標権（無方式で自動発生） ／ 特許権は出願から原則 25 年',
                        '商標権（10年ごと更新可） ／ 特許権は出願から原則 10 年',
                        '意匠権（10年ごと更新可） ／ 特許権は出願から原則 20 年'
                    ],
                    ans: 0,
                    explain: 'ブランド名やロゴを守る「商標権」は10年ごとの更新登録により半永久的に保護可能！特許権は出願から20年、実用新案権は10年、意匠権は25年（いずれも特許庁への出願・登録が必要）。',
                    reviewApp: { title: '知財鑑定ラボ 著作権とCCライセンス工房', url: `${GH_BASE}/joho1-ch1-ip-copyright/` }
                },
                {
                    id: 'q1_2',
                    label: 'イ',
                    points: 2,
                    unit: '第1章：個人情報保護法（要配慮個人情報・匿名加工情報）',
                    prompt: '表1-0の F-02 の下線部 (a)・(b) に当てはまる用語と法的ルールの組合せとして正しいものを選べ。',
                    opts: [
                        '(a) 要配慮個人情報（取得に原則本人同意必須・オプトアウト不可） ／ (b) 匿名加工情報',
                        '(a) 匿名加工情報（本人の同意なく自由に第三者販売が可能） ／ (b) 要配慮個人情報',
                        '(a) 統計公開情報（オプトアウト手続きだけで無断収集が可能） ／ (b) 著作権保護情報',
                        '(a) 機密暗号情報（暗号化すれば個人情報保護法の対象外になる） ／ (b) 二次利用情報'
                    ],
                    ans: 0,
                    explain: '病歴・信条・人種などの「要配慮個人情報」は本人の事前同意が必須でオプトアウトによる第三者提供も禁止！一方、特定個人を識別・復元できないよう法令基準で加工した「匿名加工情報」は本人同意なしで第三者提供しデータ活用できる。',
                    reviewApp: { title: '拒否柴警備の情報社会サバイバル', url: `${GH_BASE}/joho1-ch1-security-law/` }
                },
                {
                    id: 'q1_3',
                    label: 'ウ',
                    points: 2,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第3章：文字コード（ASCII・Shift_JIS・UTF-8）と文字化け',
                    prompt: '表1-1の文字コードおよび「文字化け」の原因に関する次の記述 a・b の正誤の組合せとして正しいものを選べ。',
                    statements: {
                        a: 'テキストファイルの文字化けは保存時の文字コードと読み込み時の文字コードが食い違うことで発生し、UTF-8 は ASCII と互換性を保ちつつ多言語を1〜4バイト可変長で表す。',
                        b: 'ASCII コードは日本語の常用漢字をすべて収録した 16 ビット固定長の文字コードであり、UTF-8 は英数字を含め常に 1 バイト固定長で保存する規格である。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 1,
                    explain: 'a は正（Shift_JISで保存した文書をUTF-8で開くなどエンコードとデコードの不一致で文字化けが発生する）。b は誤（ASCIIは英数字・記号128種の7bitコードであり漢字は含まない。UTF-8も可変長1〜4バイト！）。',
                    reviewApp: { title: '文字のデジタル化と脱力文字化け探偵局', url: `${GH_BASE}/joho1-ch3-mojibake/` }
                },
                {
                    id: 'q1_4',
                    label: 'エ',
                    points: 2,
                    unit: '第3章：ラスタ画像（縮小1/4倍）vs ベクタ画像',
                    prompt: '問2のラスタ静止画（800×600画素・24bit）を縦横それぞれ 1/2 に縮小したサムネイルのデータ量と、拡大印刷しても輪郭がギザギザにならない画像形式の組合せを選べ。',
                    opts: [
                        '360 KB（元の 1/4 倍） ／ ベクタ形式',
                        '720 KB（元の 1/2 倍） ／ ベクタ形式',
                        '360 KB（元の 1/4 倍） ／ ラスタ形式',
                        '1,440 KB（元の 1 倍） ／ ラスタ形式'
                    ],
                    ans: 0,
                    explain: '元画像は 800×600×3B = 1,440,000 B (1.44 MB)。縦横1/2（400×300）にすると画素数は 1/2 × 1/2 = 1/4倍になり、400×300×3B = 360,000 B = 360 KB！拡大しても劣化しないのは点座標と数式で描くベクタ形式だ。',
                    reviewApp: { title: '画像のデジタル化とRGB脱力フォトスタジオ', url: `${GH_BASE}/joho1-ch3-image-rgb/` }
                },
                {
                    id: 'q1_5',
                    label: 'オ',
                    points: 2,
                    format: 'vocab6',
                    unit: '第3章：動画データ量の計算（画素×色深度×fps×秒）',
                    prompt: '問2の非圧縮動画（640×360画素、24bitフルカラー、30 fps、10秒間、音声なし）の総データ量（1 MB = 1,000,000 B）を次の語群から選べ。',
                    opts: [
                        '207.36 MB',
                        '6.912 MB',
                        '20.736 MB',
                        '1,658.88 MB',
                        '103.68 MB',
                        '69.12 MB'
                    ],
                    ans: 0,
                    explain: '1フレーム = 640×360×3B = 691,200 B。30 fps × 10秒 = 300フレームなので 691,200 × 300 = 207,360,000 B = 207.36 MB！÷8忘れ（1,658.88 MB）や fps 掛け忘れ（6.912 MB）に要注意。',
                    reviewApp: { title: '画像のデジタル化とRGB脱力フォトスタジオ', url: `${GH_BASE}/joho1-ch3-image-rgb/` }
                },
                {
                    id: 'q1_6',
                    label: 'カ',
                    points: 2,
                    unit: '第3章：五大装置・CPU命令サイクル・記憶階層',
                    prompt: '図1-1(左)およびCPUの動作について、次に実行すべき命令が格納されている主記憶上の番地を保持するレジスタ名と、主記憶装置（RAM）の特徴の組合せを選べ。',
                    opts: [
                        'プログラムカウンタ ／ 補助記憶より高速だが電源を切ると内容が消える（揮発性）',
                        'アキュムレータ ／ 補助記憶より低速だが電源を切っても内容が保持される（不揮発性）',
                        'プログラムカウンタ ／ 補助記憶より大容量で電源を切っても内容が保持される（不揮発性）',
                        '命令デコーダ ／ CPUの演算装置よりも高速にデータを永久保存できる（不揮発性）'
                    ],
                    ans: 0,
                    explain: '次に実行する命令の主記憶アドレスを指すのが「プログラムカウンタ（命令アドレスレジスタ）」。主記憶（RAM）はSSD等の補助記憶より圧倒的に高速だが、電源断で内容が消える揮発性メモリである。',
                    reviewApp: { title: 'コンピュータ解体新書（五大装置＆CPU）', url: `${GH_BASE}/joho1-ch3-anatomy/` }
                },
                {
                    id: 'q1_7',
                    label: 'キ',
                    points: 2,
                    unit: '第3章：ド・モルガンの法則とベン図4領域',
                    prompt: '論理式「NOT (A AND B)」をド・モルガンの法則で変形した等価な式と、図1-1(右)のベン図で出力が 1（真）となる領域の組合せを選べ。',
                    opts: [
                        '(NOT A) OR (NOT B) ／ ①・②・④ の 3 領域（③ 重なり以外すべて）',
                        '(NOT A) AND (NOT B) ／ ① の 1 領域のみ（外側のみ）',
                        '(NOT A) OR (NOT B) ／ ②・③・④ の 3 領域（① 外側以外すべて）',
                        '(NOT A) AND (NOT B) ／ ①・②・④ の 3 領域（③ 重なり以外すべて）'
                    ],
                    ans: 0,
                    explain: 'ド・モルガンの法則より NOT(A AND B) = (NOT A) OR (NOT B)（バーを切ると AND と OR が入れ替わる！）。ベン図では A AND B（③ 重なり）以外の ①・②・④ の3領域がすべて 1 になる！',
                    reviewApp: { title: '論理回路と真理値表・ベン図の電脳キッチン', url: `${GH_BASE}/joho1-ch3-adder-kitchen/` }
                },
                {
                    id: 'q1_8',
                    label: 'ク',
                    points: 2,
                    unit: '第5章：DNS名前解決の階層手順',
                    prompt: 'キャッシュDNSサーバが「www.fes.example.jp」のIPアドレスをキャッシュしていない場合、上位から下位へ順に問い合わせるDNSサーバの正しい順序を選べ。',
                    opts: [
                        'ルートDNSサーバ → .jp 等のTLDサーバ → 該当ドメインの権威DNSサーバ',
                        '該当ドメインの権威DNSサーバ → .jp 等のTLDサーバ → ルートDNSサーバ',
                        'DHCPサーバ → Webサーバ → ルートDNSサーバ',
                        'ファイアウォール → 認証局（CA） → MACアドレス管理サーバ'
                    ],
                    ans: 0,
                    explain: 'DNSはドメイン名の一番右（頂点のルート）から左へ向かって階層的にたどる！キャッシュ未ヒット時は「ルートDNS → TLD(.jp) → 権威DNS」の順に照会してIPアドレスを取得する。',
                    reviewApp: { title: 'DNSとIPアドレス案内所', url: `${GH_BASE}/joho1-ch5-dns-ip-lab/` }
                },
                {
                    id: 'q1_9',
                    label: 'ケ',
                    points: 2,
                    multi: 2,
                    unit: '第1・5章：二要素認証（3要素の区別）',
                    prompt: 'ログイン時の安全性を高める「二要素認証（知識・所持・生体のうち異なる2要素を組み合わせる認証）」に該当する組合せを、次の5つから 2 つ選べ（順不同・完答）。',
                    opts: [
                        'ログインパスワード（知識） ＋ スマホアプリに表示されるワンタイムパスワード（所持）',
                        'ログインパスワード（知識） ＋ 生年月日と「秘密の質問」の答え（知識）',
                        '生徒証ICカード（所持） ＋ USBセキュリティキー（所持）',
                        '生徒証ICカードのかざし読み取り（所持） ＋ 指紋または顔による本人確認（生体）',
                        '指紋認証（生体） ＋ 虹彩・静脈認証（生体）'
                    ],
                    ans: [0, 3],
                    explain: '二要素認証は「知識・所持・生体」の異なる2カテゴリーの組合せが必須！「知識＋所持」および「所持＋生体」の2つが正解！同じカテゴリーを2つ重ねただけでは二要素認証にならない。',
                    reviewApp: { title: '拒否柴警備の情報社会サバイバル', url: `${GH_BASE}/joho1-ch1-security-law/` }
                },
                {
                    id: 'q1_10',
                    label: 'コ',
                    points: 2,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第5章：生体認証（FRRとFARのトレードオフ）',
                    prompt: '図1-2において、指紋認証の一致度判定しきい値を「右側（より厳しい側）」へ動かしたときの変化に関する次の記述 a・b の正誤の組合せを選べ。',
                    statements: {
                        a: '他人が誤って認証を通過してしまう「他人受入率（FAR）」は低下し、なりすましによる不正侵入を防ぎやすくなる。',
                        b: '本人の指の乾燥や角度ズレなどで認証が弾かれる「本人拒否率（FRR）」は上昇し、認証の利便性が低下するトレードオフが生じる。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 0,
                    explain: 'a・b ともに正！しきい値を厳しく（右へ）すると他人受入率（FAR）が下がって安全性は高まる一方、本人拒否率（FRR）が上がるトレードオフ関係にある！',
                    reviewApp: { title: 'ねこ検疫所と要塞オフィス（情報セキュリティ）', url: `${GH_BASE}/joho1-ch5-security-office/` }
                }
            ]
        },

        // ====================================================================
        // 第2問（30点＝A 15点・7問 ア〜キ ＋ B 15点・7問 ク〜セ）
        // ====================================================================
        {
            id: 'sec2',
            number: 2,
            shortTitle: '第2問',
            title: '第2問 A：図書館DBのSQL実践＆デジタル署名（15点） ／ B：1窓口vs2窓口の待ち行列モデル（15点）',
            scoreTotal: 30,
            targetMinutes: 16,
            castName: '眼鏡ナス司書 ＆ タコさんウインナー店長',
            castQuote: '「AはSQLクエリ(WHERE/JOIN/GROUP BY)＋デジタル署名、Bは教科書6章p.30〜33超定番の2レジ待ち行列ガントチャートだナス！」',
            passageHtml: `
                <div class="exam-lead-box">
                    <span class="exam-tag">第2問 A（配点 15点）：図書管理リレーショナルDBのSQL実践操作 ＆ デジタル署名による改ざん検知</span>
                    <p>次の文章を読み、後の問い（【ア】〜【キ】）に答えよ。図書委員の<strong>ナスさん</strong>と<strong>柴犬さん</strong>は、校内図書館の「蔵書表」と「貸出表」（<strong>表A-1</strong>）に対してデータベース操作言語（SQL）で必要な一覧や集計結果を取り出す手順と、生徒へ電子発行する「貸出証明書PDF」の改ざん・なりすましを防ぐ<strong>デジタル署名</strong>の仕組みを先生と確認している。</p>
                </div>

                <div class="sub-block">
                    <h4>問1　リレーショナルデータベースのSQL実践クエリ（選択・射影・結合・集約）</h4>
                    <div class="dual-visual-grid">
                        <div>
                            <div class="fig-cap">表A-1(左)：蔵書表（主キー：蔵書ID）</div>
                            <table class="exam-table compact">
                                <thead>
                                    <tr><th>蔵書ID</th><th>書名</th><th>分野</th><th>貸出日数</th></tr>
                                </thead>
                                <tbody>
                                    <tr><td>B01</td><td>情報入門</td><td>情報</td><td>14</td></tr>
                                    <tr><td>B02</td><td>統計探偵</td><td>統計</td><td>7</td></tr>
                                    <tr><td>B03</td><td>暗号図鑑</td><td>情報</td><td>14</td></tr>
                                    <tr><td>B04</td><td>ネットワーク</td><td>情報</td><td>7</td></tr>
                                    <tr><td>B05</td><td>歴史案内</td><td>歴史</td><td>14</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div>
                            <div class="fig-cap">表A-1(右)：貸出表（主キー：貸出ID）</div>
                            <table class="exam-table compact">
                                <thead>
                                    <tr><th>貸出ID</th><th>生徒ID</th><th>蔵書ID</th><th>延滞日数</th></tr>
                                </thead>
                                <tbody>
                                    <tr><td>L01</td><td>S1</td><td>B01</td><td>0</td></tr>
                                    <tr><td>L02</td><td>S2</td><td>B02</td><td>3</td></tr>
                                    <tr><td>L03</td><td>S1</td><td>B03</td><td>2</td></tr>
                                    <tr><td>L04</td><td>S3</td><td>B01</td><td>0</td></tr>
                                    <tr><td>L05</td><td>S2</td><td>B04</td><td>5</td></tr>
                                    <tr><td>L06</td><td>S1</td><td>B02</td><td>1</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="exam-cond-box" style="margin-top:8px;">
                        <div class="exam-cond-title">🗄️ 【図書館DBで検証する3本のSQLクエリ】</div>
                        <ul>
                            <li><strong>クエリ Q1</strong>：<code>SELECT 書名 FROM 蔵書表 WHERE 分野 = '情報' AND 貸出日数 &gt;= 14</code></li>
                            <li><strong>クエリ Q2</strong>：<code>SELECT 生徒ID, COUNT(*), SUM(延滞日数) AS 合計延滞 FROM 貸出表 GROUP BY 生徒ID ORDER BY 合計延滞 DESC</code></li>
                            <li><strong>クエリ Q3</strong>：<code>SELECT 蔵書表.分野, COUNT(*) FROM 貸出表 JOIN 蔵書表 ON 貸出表.蔵書ID = 蔵書表.蔵書ID GROUP BY 蔵書表.分野</code></li>
                        </ul>
                    </div>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ナスさん：</span><span>表A-1に対してSQLで問い合わせを行うとき、「条件に合う行だけを抜き出す操作（<code>WHERE</code>）」「必要な列だけを抜き出す操作（<code>SELECT</code>）」「共通の <code>蔵書ID</code> で2つの表をつなぐ操作（<code>JOIN</code>）」をそれぞれ関係演算で何と呼ぶか整理したよ（<strong>【ア】</strong>）。</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">柴犬さん：</span><span>じゃあクエリ Q1〜Q3 を1本ずつ手で実行してみよう！まず Q1 の <code>WHERE 分野 = '情報' AND 貸出日数 &gt;= 14</code> は、両方の条件を同時に満たす行だけ残るから何冊になるかな（<strong>【イ】</strong>）？</span></div>
                        <div class="dlg-line"><span class="dlg-sp">ナスさん：</span><span>次の Q2 は <code>GROUP BY 生徒ID</code> で貸出表を生徒ごとにグループ化して、貸出件数と合計延滞日数を出すクエリだね。<code>S1</code>・<code>S2</code>・<code>S3</code> の3人分をそれぞれ合計して、降順（<code>DESC</code>）に並べると延滞1位は誰になるだろう（<strong>【ウ】</strong>）？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>最後の Q3 が実戦の要だよ！貸出表には「分野」の列がないから、<code>蔵書ID</code> をキーにして蔵書表と結合（<code>JOIN</code>）してから集計するんだ。このとき「蔵書表にある冊数」ではなく「貸出表の延べ貸出件数（計6件）」を分野別に振り分けて数える点に気をつけてね（<strong>【エ】</strong>）。</span></div>
                    </div>
                </div>

                <div class="sub-block">
                    <h4>問2　デジタル署名とハッシュ関数による本人確認・改ざん検知</h4>
                    <p>続いて2人は、図書館システムが発行した電子証明書（文書データ）が「確かに図書館本人が発行したものであり、途中で1文字も書き換えられていないこと」を証明するための<strong>デジタル署名</strong>の流れを<strong>図A-1</strong>にまとめた。</p>
                    <div class="svg-frame">
                        <div class="fig-cap">図A-1：ハッシュ関数と公開鍵暗号方式を用いたデジタル署名の付与・検証フロー</div>
                        <svg viewBox="0 0 560 154" class="exam-svg" aria-label="デジタル署名のフロー図">
                            <rect x="2" y="2" width="556" height="150" rx="10" fill="#130820" stroke="#FB923C" stroke-opacity="0.5" stroke-width="1.5"/>
                            <rect x="14" y="18" width="160" height="118" rx="9" fill="#23123A" stroke="#FB923C" stroke-width="2"/>
                            <text x="94" y="39" text-anchor="middle" fill="#FDBA74" font-size="11.5" font-weight="900">送信者（図書館）</text>
                            <text x="94" y="60" text-anchor="middle" fill="#F1F5F9" font-size="10">① 文書からハッシュ値H算出</text>
                            <text x="94" y="80" text-anchor="middle" fill="#FDE047" font-size="10" font-weight="900">② Hを［ 鍵 X ］で暗号化</text>
                            <text x="94" y="98" text-anchor="middle" fill="#F9A8D4" font-size="9.5">→ これが「デジタル署名」</text>
                            <text x="94" y="118" text-anchor="middle" fill="#CBD5E1" font-size="9.5">③ 文書＋署名を送信</text>

                            <line x1="178" y1="77" x2="246" y2="77" stroke="#A3E635" stroke-width="2.6"/>
                            <polygon points="246,77 237,72 237,82" fill="#A3E635"/>
                            <text x="212" y="68" text-anchor="middle" fill="#BEF264" font-size="9.5" font-weight="900">文書＋署名</text>

                            <rect x="252" y="18" width="294" height="118" rx="9" fill="#1C1030" stroke="#38BDF8" stroke-width="2"/>
                            <text x="399" y="39" text-anchor="middle" fill="#7DD3FC" font-size="11.5" font-weight="900">受信者（生徒・先生）の検証手順</text>
                            <text x="399" y="60" text-anchor="middle" fill="#F1F5F9" font-size="10">④ 届いた文書から自分でハッシュ値 H' を再計算</text>
                            <text x="399" y="80" text-anchor="middle" fill="#FDE047" font-size="10" font-weight="900">⑤ 署名を［ 鍵 Y ］で復号して元の H を復元</text>
                            <rect x="274" y="92" width="250" height="32" rx="6" fill="#0F2922" stroke="#22C55E"/>
                            <text x="399" y="112" text-anchor="middle" fill="#86EFAC" font-size="10.5" font-weight="900">⑥ H == H' なら「本人発行＆改ざん無し」と確定!</text>
                        </svg>
                    </div>
                    <div class="fig-cap" style="margin-top:8px;">表A-2：公開鍵暗号による「暗号化通信（秘匿）」vs「デジタル署名（認証・改ざん検知）」の比較</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>目的・方式</th><th>送信側が使う鍵</th><th>受信側が使う鍵</th><th>主に達成できるセキュリティ特性</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>暗号化通信（盗聴防止）</td><td>受信者の公開鍵</td><td>受信者の秘密鍵</td><td>機密性（第三者に中身を読まれない）</td></tr>
                            <tr><td><strong>デジタル署名（図A-1）</strong></td><td><strong>［ 鍵 X (【オ】) ］</strong></td><td><strong>［ 鍵 Y (【オ】) ］</strong></td><td>本人証明（なりすまし防止）・完全性（改ざん検知）</td></tr>
                        </tbody>
                    </table>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp alt">柴犬さん：</span><span>あれ、図A-1と表A-2を見比べると、デジタル署名は普通の公開鍵暗号通信とは使う鍵の向きが逆なんだね！図書館本人しか作れない署名を作って、生徒や先生なら誰でも検証できるようにするにはどの鍵を使えばいいんだっけ（<strong>【オ】</strong>）？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>「本人だけが持つ秘密鍵でハンコを押し、誰でも入手できる公開鍵でそのハンコを確認する」と覚えると一生忘れないよ！さらに、通信途中で誰かが1文字でも改ざんしたときのハッシュ値の変化（<strong>【カ】</strong>）と、「デジタル署名を付けただけの平文文書」で守れること・守れないことの違い（<strong>【キ】</strong>）もしっかり確認しておこう。</span></div>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ア】【イ】【ウ】【エ】【オ】【カ】【キ】</strong> に解答せよ。</p>
                </div>

                <div class="exam-lead-box" style="margin-top:18px;">
                    <span class="exam-tag">第2問 B（配点 15点）：コンビニレジの待ち行列シミュレーション（1窓口 vs 2窓口ガントチャート比較）</span>
                    <p>次の文章を読み、後の問い（【ク】〜【セ】）に答えよ。文化祭模擬店「ウインナー焼きそば屋」のレジ担当<strong>ウインナーさん</strong>は、昼休みの行列クレームを解消するため、来店する客6名（客1〜客6）の到着時刻とレジ処理時間（<strong>表B-1</strong>）を用いて、<strong>レジ1台運用</strong>と<strong>レジ2台運用</strong>の待ち時間と稼働率を<strong>待ち行列モデル</strong>で比較検証した。</p>
                </div>

                <div class="sub-block">
                    <div class="exam-cond-box">
                        <div class="exam-cond-title">🧾 【待ち行列シミュレーション規則】</div>
                        <ol>
                            <li>客は到着時刻の早い順（客1→客6）に並び、<strong>空いているレジ（終了予定時刻が最も早いレジ）</strong>へ案内される。2台のレジが同時に空いている場合は<strong>レジ1を優先</strong>する。</li>
                            <li>レジが空いた時刻より前に客が到着していれば、レジが空いた瞬間に会計開始（<code>開始時刻 = レジ空き時刻</code>）となり、その差が<strong>待ち時間</strong>（<code>開始時刻 − 到着時刻</code>）となる。すでにレジが空いていれば到着と同時に開始（待ち時間 <code>0分</code>）となる。</li>
                            <li>各レジの<strong>稼働率</strong>は、全客の会計が終了した時刻（全終了時刻）を分母とし、<code>そのレジの合計処理時間 ÷ 全終了時刻 × 100(%)</code> で定義する。</li>
                        </ol>
                    </div>

                    <div class="fig-cap">表B-1：客6名の到着時刻・処理時間と「レジ1台運用」の手計算トレース表（単位：分）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>客番号</th><th>到着時刻</th><th>処理時間</th><th>[1台] 開始時刻</th><th>[1台] 終了時刻</th><th>[1台] 待ち時間</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>客1</td><td>0</td><td>4</td><td>0</td><td>4</td><td>0</td></tr>
                            <tr><td>客2</td><td>1</td><td>5</td><td>4</td><td>9</td><td>3</td></tr>
                            <tr><td>客3</td><td>3</td><td>3</td><td><strong>[ ? (【ク】) ]</strong></td><td><strong>[ ? (【ク】) ]</strong></td><td><strong>[ ? (【ク】) ]</strong></td></tr>
                            <tr><td>客4</td><td>5</td><td>4</td><td>12</td><td>16</td><td>7</td></tr>
                            <tr><td>客5</td><td>6</td><td>2</td><td>16</td><td>18</td><td><strong>[ ? (【ケ】) ]</strong></td></tr>
                            <tr><td>客6</td><td>9</td><td>3</td><td>18</td><td>21</td><td>9</td></tr>
                        </tbody>
                    </table>

                    <div class="svg-frame" style="margin-top:8px;">
                        <div class="fig-cap">図B-1：レジ2台運用時のタイムライン（ガントチャート・客1〜客3まで表示、客4〜客6は自分で追跡せよ）</div>
                        <svg viewBox="0 0 560 144" class="exam-svg" aria-label="2窓口待ち行列のガントチャート図">
                            <rect x="2" y="2" width="556" height="140" rx="10" fill="#130820" stroke="#A3E635" stroke-opacity="0.5" stroke-width="1.5"/>
                            <!-- 時間軸 0..14分 (x=72 .. 520, 1分=32px) -->
                            <line x1="72" y1="112" x2="532" y2="112" stroke="#94A3B8" stroke-width="1.5"/>
                            <g fill="#94A3B8" font-size="9.5" text-anchor="middle">
                                <text x="72" y="128">0</text><text x="104" y="128">1</text><text x="136" y="128">2</text>
                                <text x="168" y="128">3</text><text x="200" y="128">4</text><text x="232" y="128">5</text>
                                <text x="264" y="128">6</text><text x="296" y="128">7</text><text x="328" y="128">8</text>
                                <text x="360" y="128">9</text><text x="392" y="128">10</text><text x="424" y="128">11</text>
                                <text x="456" y="128">12</text><text x="488" y="128">13</text><text x="520" y="128">14分</text>
                            </g>
                            <text x="62" y="46" text-anchor="end" fill="#FB923C" font-size="11.5" font-weight="900">レジ1</text>
                            <text x="62" y="90" text-anchor="end" fill="#38BDF8" font-size="11.5" font-weight="900">レジ2</text>

                            <!-- レジ1: 客1(0..4), 客3(4..7), 客5/6は? -->
                            <rect x="72" y="26" width="128" height="30" rx="5" fill="#EA580C" stroke="#FED7AA"/>
                            <text x="136" y="45" text-anchor="middle" fill="#FFF" font-size="11" font-weight="900">客1 (0→4)</text>
                            <rect x="200" y="26" width="96" height="30" rx="5" fill="#F97316" stroke="#FED7AA"/>
                            <text x="248" y="45" text-anchor="middle" fill="#FFF" font-size="11" font-weight="900">客3 (4→7)</text>
                            <rect x="298" y="26" width="160" height="30" rx="5" fill="#23123A" stroke="#FDE047" stroke-dasharray="4,3"/>
                            <text x="378" y="45" text-anchor="middle" fill="#FEF08A" font-size="10.5" font-weight="900">客5・客6を追跡 (【サ】)</text>

                            <!-- レジ2: 空き(0..1), 客2(1..6), 客4は? -->
                            <rect x="72" y="70" width="32" height="30" rx="4" fill="#1E293B" stroke="#475569" stroke-dasharray="3,2"/>
                            <text x="88" y="89" text-anchor="middle" fill="#94A3B8" font-size="9">空</text>
                            <rect x="104" y="70" width="160" height="30" rx="5" fill="#0284C7" stroke="#BAE6FD"/>
                            <text x="184" y="89" text-anchor="middle" fill="#FFF" font-size="11" font-weight="900">客2 (1→6)</text>
                            <rect x="266" y="70" width="128" height="30" rx="5" fill="#23123A" stroke="#FDE047" stroke-dasharray="4,3"/>
                            <text x="330" y="89" text-anchor="middle" fill="#FEF08A" font-size="10.5" font-weight="900">客4を追跡 (【コ】)</text>
                        </svg>
                    </div>
                    <div class="fig-cap" style="margin-top:8px;">表B-2：レジ1台運用 vs レジ2台運用のシミュレーション評価指標まとめ（客1〜客6・単位：分）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>運用方式</th><th>全客の終了時刻</th><th>最大待ち時間</th><th>全6名の合計待ち / 平均待ち</th><th>レジ稼働率</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>レジ 1 台運用</td><td>21 分</td><td><strong>[ ? (【ケ】) ]</strong></td><td><strong>[ ? (【ケ】) ]</strong> / 約 5.8 分</td><td>レジ1：100.0%（21/21分）</td></tr>
                            <tr><td>レジ 2 台運用</td><td><strong>[ ? (【サ】) ]</strong></td><td><strong>[ ? (【サ】) ]</strong></td><td>3 分 / <strong>[ ? (【サ】) ]</strong></td><td>レジ1・2：<strong>[ ? (【シ】) ]</strong></td></tr>
                        </tbody>
                    </table>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ウインナーさん：</span><span>表B-1（レジ1台運用）を見ると、最初の客1は待ち時間0分なのに、客2からどんどん行列が伸びて客5では長い待ち時間が発生してしまっているね（<strong>【ク】【ケ】</strong>）。</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">柴犬さん：</span><span>一方、図B-1（レジ2台運用）では、客3まで処理した時点でレジ1は <code>7分</code> に空き、レジ2は <code>6分</code> に空くよ！だから5分に到着した客4はどちらのレジへ案内されるかすぐ分かるね（<strong>【コ】</strong>）。そのまま客5・客6まで追跡すると全終了時刻も待ち時間も劇的に減りそうだ（<strong>【サ】</strong>）！</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>素晴らしい！ただ、レジを増やした後は表B-2の各レジの<strong>稼働率</strong>（<strong>【シ】</strong>）やスタッフ人件費とのトレードオフ（<strong>【ス】</strong>）、さらには固定6名データから現実のランダムな来客を再現する<strong>確率的待ち行列シミュレーション</strong>へどう発展させるか（<strong>【セ】</strong>）まで見通して結論をまとめよう。</span></div>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ク】【ケ】【コ】【サ】【シ】【ス】【セ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q2_1',
                    label: 'ア',
                    points: 2,
                    format: 'vocab6',
                    unit: '第5章：リレーショナルDBの関係演算（選択・射影・結合）',
                    prompt: 'リレーショナルデータベースの基本操作について、「条件に合う行を抽出」「特定の列を抽出」「共通キーで2表を連結」の名称の組合せを次の語群から選べ。',
                    opts: [
                        '選択（WHERE） ／ 射影（SELECT） ／ 結合（JOIN）',
                        '射影（SELECT） ／ 選択（WHERE） ／ 正規化（NORMALIZE）',
                        '結合（JOIN） ／ 選択（WHERE） ／ 射影（SELECT）',
                        '選択（WHERE） ／ 集約（GROUP BY） ／ 排他制御（LOCK）',
                        '射影（SELECT） ／ 結合（JOIN） ／ 選択（WHERE）',
                        '選択（WHERE） ／ 射影（SELECT） ／ 正規化（NORMALIZE）'
                    ],
                    ans: 0,
                    explain: '行の条件絞り込み＝「選択（WHERE）」、列の取り出し＝「射影（SELECT）」、共通の主キー・外部キーによる複数表の連結＝「結合（JOIN）」！選択（行）と射影（列）の取り違えに要注意。',
                    reviewApp: { title: 'データベース食堂の表結合キッチン', url: `${GH_BASE}/joho1-ch5-database-kitchen-lab/` }
                },
                {
                    id: 'q2_2',
                    label: 'イ',
                    points: 2,
                    format: 'vocab6',
                    unit: '第5章：SQL WHERE句（複合AND条件抽出）',
                    prompt: 'クエリ Q1（SELECT 書名 FROM 蔵書表 WHERE 分野 = \'情報\' AND 貸出日数 >= 14）を実行したとき、抽出される行数と書名の組合せを次の語群から選べ。',
                    opts: [
                        '2 件 ／ 「情報入門」「暗号図鑑」',
                        '3 件 ／ 「情報入門」「暗号図鑑」「ネットワーク」',
                        '3 件 ／ 「情報入門」「暗号図鑑」「歴史案内」',
                        '1 件 ／ 「情報入門」のみ',
                        '2 件 ／ 「情報入門」「歴史案内」',
                        '4 件 ／ 「情報入門」「統計探偵」「暗号図鑑」「歴史案内」'
                    ],
                    ans: 0,
                    explain: '分野が「情報」なのは B01(14日)・B03(14日)・B04(7日) の3冊。さらに AND 条件「貸出日数 >= 14」を満たすのは B01「情報入門」と B03「暗号図鑑」のちょうど 2件！',
                    reviewApp: { title: 'データベース食堂の表結合キッチン', url: `${GH_BASE}/joho1-ch5-database-kitchen-lab/` }
                },
                {
                    id: 'q2_3',
                    label: 'ウ',
                    points: 2,
                    unit: '第5章：SQL GROUP BY・集計関数・ORDER BY',
                    prompt: '表A-1の貸出表を生徒IDごとにグループ化（GROUP BY 生徒ID）して貸出件数と合計延滞日数を集計したとき、S1 の集計結果と、合計延滞日数が多い順（DESC）で1位になる生徒IDの組合せを選べ。',
                    opts: [
                        'S1 は貸出 3 件・延滞計 3 日 ／ 延滞1位は S2（計 8 日）',
                        'S1 は貸出 3 件・延滞計 2 日 ／ 延滞1位は S1（計 3 日）',
                        'S1 は貸出 2 件・延滞計 8 日 ／ 延滞1位は S2（計 5 日）',
                        'S1 は貸出 3 件・延滞計 3 日 ／ 延滞1位は S3（計 0 日）'
                    ],
                    ans: 0,
                    explain: '貸出表を生徒別に集計すると、S1 = L01(0)+L03(2)+L06(1) → 3件・延滞計3日。S2 = L02(3)+L05(5) → 2件・延滞計8日。S3 = L04(0) → 1件・0日。よって延滞降順1位は S2（計8日）！',
                    reviewApp: { title: 'データベース食堂の表結合キッチン', url: `${GH_BASE}/joho1-ch5-database-kitchen-lab/` }
                },
                {
                    id: 'q2_4',
                    label: 'エ',
                    points: 3,
                    unit: '第5章：SQL JOIN（表結合）＋ 分野別件数集計',
                    prompt: '表A-1の「貸出表」と「蔵書表」を蔵書IDで結合（JOIN）したうえで分野ごとの延べ貸出件数を集計したとき、「情報」分野と「統計」分野の貸出件数の組合せを選べ。',
                    opts: [
                        '情報分野 4 件 ／ 統計分野 2 件',
                        '情報分野 3 件 ／ 統計分野 1 件',
                        '情報分野 3 件 ／ 統計分野 3 件',
                        '情報分野 5 件 ／ 統計分野 1 件'
                    ],
                    ans: 0,
                    explain: '貸出6件を蔵書表と結合すると、L01(B01:情報), L02(B02:統計), L03(B03:情報), L04(B01:情報), L05(B04:情報), L06(B02:統計) となる！よって情報=4件、統計=2件（歴史=0件）！蔵書表の冊数(3冊/1冊)と混同しないよう注意。',
                    reviewApp: { title: 'データベース食堂の表結合キッチン', url: `${GH_BASE}/joho1-ch5-database-kitchen-lab/` }
                },
                {
                    id: 'q2_5',
                    label: 'オ',
                    points: 2,
                    unit: '第5章：デジタル署名の鍵の向き（送信者秘密鍵→公開鍵）',
                    prompt: '図A-1のデジタル署名フローにおいて、手順②の［鍵 X］（署名作成用）と手順⑤の［鍵 Y］（署名検証用）に入る鍵の組合せとして正しいものを選べ。',
                    opts: [
                        '鍵 X = 送信者（図書館）の秘密鍵 ／ 鍵 Y = 送信者（図書館）の公開鍵',
                        '鍵 X = 受信者（生徒）の公開鍵 ／ 鍵 Y = 受信者（生徒）の秘密鍵',
                        '鍵 X = 送信者（図書館）の公開鍵 ／ 鍵 Y = 送信者（図書館）の秘密鍵',
                        '鍵 X = 受信者（生徒）の秘密鍵 ／ 鍵 Y = 送信者（図書館）の公開鍵'
                    ],
                    ans: 0,
                    explain: 'デジタル署名は「本人しか作れず、誰でも検証できるハンコ」！だから作成時は『送信者の秘密鍵』で暗号化し、検証時は『送信者の公開鍵』で復号する（暗号化通信の鍵の向きと真逆なので超頻出！）。',
                    reviewApp: { title: '公開鍵暗号とデジタル署名', url: `${GH_BASE}/joho1-ch5-public-key-lab/` }
                },
                {
                    id: 'q2_6',
                    label: 'カ',
                    points: 2,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第5章：ハッシュ関数の特性と改ざん検知原理',
                    prompt: '図A-1のハッシュ関数を用いたデジタル署名検証に関する次の記述 a・b の正誤の組合せとして正しいものを選べ。',
                    statements: {
                        a: 'ハッシュ関数は可逆変換であるため、受信したハッシュ値 H から元の正しい文書全文を逆算復元し、改ざんされた文字を自動修復できる。',
                        b: '通信経路上で第三者が文書中の数字を1文字でも改ざんすると、受信側が再計算したハッシュ値 H\' が大きく変化し、署名を復号した H と一致しなくなるため改ざんを検知できる。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 2,
                    explain: 'a は誤（ハッシュ関数は一方向性であり、ハッシュ値から元の文書を逆算復元することはできない！）。b は正（入力が1ビットでも変わると出力ハッシュ値が激変するため H != H\' で改ざんを確実に検知できる）。',
                    reviewApp: { title: '公開鍵暗号とデジタル署名', url: `${GH_BASE}/joho1-ch5-public-key-lab/` }
                },
                {
                    id: 'q2_7',
                    label: 'キ',
                    points: 2,
                    multi: 2,
                    unit: '第5章：公開鍵暗号（秘匿）vs デジタル署名（認証・完全性）',
                    prompt: '図A-1のデジタル署名を付与しただけの「平文文書」をそのままインターネット送信した場合の性質として正しいものを、次の5つから 2 つ選べ（順不同・完答）。',
                    opts: [
                        '送信者（図書館）本人が発行した文書であることの証明（なりすまし防止）と、途中の改ざん検知（完全性）は達成できる。',
                        '文書本体も図書館の秘密鍵で完全に秘匿されるため、経路上の第三者が盗聴しても文書の中身は一切読めない。',
                        'デジタル署名単体でサーバへの大量リクエスト（DDoS攻撃）を自動的に遮断し、可用性を100%保証できる。',
                        '文書本体は平文のまま送信されるため、通信内容の盗聴防止（機密性）を確保するには別途 TLS 等の暗号化を併用する必要がある。',
                        'ハッシュ値が平文に添付されているため、文書が1文字でも書き換えられたかどうかを検出することはできない。'
                    ],
                    ans: [0, 3],
                    explain: 'デジタル署名が担うのは「本人証明（なりすまし防止・否認防止）」と「改ざん検知（完全性）」であり、文書本体の盗聴防止（機密性）は担わないため別途暗号化併用が必要！この2つが正解。',
                    reviewApp: { title: '公開鍵暗号とデジタル署名', url: `${GH_BASE}/joho1-ch5-public-key-lab/` }
                },
                {
                    id: 'q2_8',
                    label: 'ク',
                    points: 2,
                    unit: '第6章：待ち行列モデル（1窓口トレース）',
                    prompt: '表B-1（レジ1台運用）において、客3（到着時刻 3分、処理時間 3分）の「会計開始時刻」「会計終了時刻」「待ち時間」の組合せとして正しいものを選べ。',
                    opts: [
                        '開始時刻 9 分 ／ 終了時刻 12 分 ／ 待ち時間 6 分',
                        '開始時刻 3 分 ／ 終了時刻 6 分 ／ 待ち時間 0 分',
                        '開始時刻 6 分 ／ 終了時刻 9 分 ／ 待ち時間 3 分',
                        '開始時刻 9 分 ／ 終了時刻 12 分 ／ 待ち時間 9 分'
                    ],
                    ans: 0,
                    explain: '前の客2が 9 分に会計終了するため、3分に到着した客3の開始時刻は 9分！終了時刻は 9 + 3 = 12分、待ち時間は 開始9 − 到着3 = 6分となる。',
                    reviewApp: { title: 'ねこコンビニ・行列パニック', url: `${GH_BASE}/joho1-ch6-queue-panic/` }
                },
                {
                    id: 'q2_9',
                    label: 'ケ',
                    points: 2,
                    unit: '第6章：1窓口での最大待ち時間と総待ち時間',
                    prompt: '表B-1（レジ1台運用）で客1〜客6全員の会計が終わったときの「客5の待ち時間（最大待ち時間）」と「全6名の合計待ち時間」の組合せを選べ。',
                    opts: [
                        '最大待ち時間 10 分 ／ 合計待ち時間 35 分',
                        '最大待ち時間 9 分 ／ 合計待ち時間 29 分',
                        '最大待ち時間 10 分 ／ 合計待ち時間 25 分',
                        '最大待ち時間 12 分 ／ 合計待ち時間 38 分'
                    ],
                    ans: 0,
                    explain: '客5は到着6分・開始16分なので待ち時間 = 16 − 6 = 10分（6名中で最長！）。全6名の待ち時間は 0 + 3 + 6 + 7 + 10 + 9 = 35分（平均約5.8分）となる。',
                    reviewApp: { title: 'ねこコンビニ・行列パニック', url: `${GH_BASE}/joho1-ch6-queue-panic/` }
                },
                {
                    id: 'q2_10',
                    label: 'コ',
                    points: 2,
                    unit: '第6章：2窓口待ち行列のレジ割当て判定',
                    prompt: '図B-1（レジ2台運用）において、客4（到着時刻 5分、処理時間 4分）が案内されるレジ番号と、客4の「開始時刻・終了時刻・待ち時間」の組合せを選べ。',
                    opts: [
                        'レジ2 ／ 開始 6 分・終了 10 分・待ち時間 1 分',
                        'レジ1 ／ 開始 7 分・終了 11 分・待ち時間 2 分',
                        'レジ2 ／ 開始 5 分・終了 9 分・待ち時間 0 分',
                        'レジ1 ／ 開始 6 分・終了 10 分・待ち時間 1 分'
                    ],
                    ans: 0,
                    explain: '客3まで割り当てた時点でレジ1は7分空き、レジ2は6分空き！早く空くレジ2が選ばれ、客4（到着5分）は6分開始・10分終了・待ち時間 6 − 5 = 1分となる！',
                    reviewApp: { title: 'ねこコンビニ・行列パニック', url: `${GH_BASE}/joho1-ch6-queue-panic/` }
                },
                {
                    id: 'q2_11',
                    label: 'サ',
                    points: 3,
                    unit: '第6章：2窓口での全客完了時刻・最大待ち時間改善',
                    prompt: '図B-1（レジ2台運用）の続きを客6まで追跡したとき、全員の会計が完了する「全終了時刻」と「全6名の最大待ち時間・平均待ち時間」の組合せを選べ。',
                    opts: [
                        '全終了時刻 12 分 ／ 最大待ち時間 1 分・平均待ち時間 0.5 分',
                        '全終了時刻 13 分 ／ 最大待ち時間 2 分・平均待ち時間 1.0 分',
                        '全終了時刻 12 分 ／ 最大待ち時間 0 分・平均待ち時間 0.0 分',
                        '全終了時刻 15 分 ／ 最大待ち時間 3 分・平均待ち時間 1.5 分'
                    ],
                    ans: 0,
                    explain: '客5(到着6, 処理2)→早く空くレジ1(7分空き)へ：7→9分(待ち1分)。客6(到着9, 処理3)→早く空くレジ1(9分空き)へ：9→12分(待ち0分)！全終了時刻は12分（1台の21分から9分短縮）、待ち時間は [0,0,1,1,1,0] で最大1分・平均 3÷6 = 0.5分へ激減！',
                    reviewApp: { title: 'ねこコンビニ・行列パニック', url: `${GH_BASE}/joho1-ch6-queue-panic/` }
                },
                {
                    id: 'q2_12',
                    label: 'シ',
                    points: 2,
                    unit: '第6章：窓口稼働率の計算',
                    prompt: 'レジ2台運用（全終了時刻 12分）における「レジ1の稼働率」と「レジ2の稼働率」の組合せとして正しいものを選べ。',
                    opts: [
                        'レジ1：100.0%（12分/12分） ／ レジ2：75.0%（9分/12分）',
                        'レジ1：75.0%（9分/12分） ／ レジ2：100.0%（12分/12分）',
                        'レジ1：100.0%（12分/12分） ／ レジ2：50.0%（6分/12分）',
                        'レジ1：87.5%（10.5分/12分） ／ レジ2：87.5%（10.5分/12分）'
                    ],
                    ans: 0,
                    explain: 'レジ1は客1(4)+客3(3)+客5(2)+客6(3)=計12分稼働 → 12÷12 = 100.0%！レジ2は客2(5)+客4(4)=計9分稼働 → 9÷12 = 75.0%！',
                    reviewApp: { title: 'ねこコンビニ・行列パニック', url: `${GH_BASE}/joho1-ch6-queue-panic/` }
                },
                {
                    id: 'q2_13',
                    label: 'ス',
                    points: 2,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第6章：窓口数増設のトレードオフ評価',
                    prompt: 'レジを1台から2台へ増設した場合の効果と運用上のトレードオフ（表B-2）に関する次の記述 a・b の正誤の組合せを選べ。',
                    statements: {
                        a: 'レジを2台にすると最大待ち時間は 10 分から 1 分へ激減する一方、レジ2に空き時間が生じるなど人件費・設備コストとのバランス検討が必要になる。',
                        b: '客6名の会計処理時間の合計（21分）自体は変わらないため、レジを2台へ増やしても全客の会計が完了する全終了時刻は 21 分のまま短縮されない。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 1,
                    explain: 'a は正（待ち時間短縮と人員コスト・遊休時間増加のトレードオフ評価が重要）。b は誤（2台並列処理により全終了時刻は 21 分から 12 分へと 9 分間も短縮される！）。',
                    reviewApp: { title: 'ねこコンビニ・行列パニック', url: `${GH_BASE}/joho1-ch6-queue-panic/` }
                },
                {
                    id: 'q2_14',
                    label: 'セ',
                    points: 2,
                    unit: '第6章：確定的表トレースから確率的待ち行列シミュレーションへ',
                    prompt: '今回の固定データ（6名）での手計算モデルを、実際の文化祭昼休みの混雑予測へ発展させるために、コンピュータ上で「乱数」を組み込んで多数回試行する主な理由を選べ。',
                    opts: [
                        '客の到着間隔や会計時間は毎回ランダムに変動するため、多数の試行から平均待ち時間や最悪時の混雑リスクを評価できるから。',
                        '乱数を使えば来客する生徒の氏名や注文メニューを1週間前から100%正確に予言できるようになるから。',
                        '乱数を入れると計算手順が単純化され、レジ2台の稼働率を常に100%ちょうどへ固定できるから。',
                        '手計算の表トレースでは待ち時間を1分単位でしか計算できず、乱数を使わないと足し算ができないから。'
                    ],
                    ans: 0,
                    explain: '現実の来店間隔やレジ対応時間は一定ではなく確率的にばらつく。乱数を用いた確率的待ち行列シミュレーションを数百〜数千回実行すれば、平均値だけでなく「混雑が重なったとき最大何分待たせるか」というリスクまで見積もれる！',
                    reviewApp: { title: 'ねこコンビニ・行列パニック', url: `${GH_BASE}/joho1-ch6-queue-panic/` }
                }
            ]
        },

        // ====================================================================
        // 第3問（25点・長編DNCL強化スペシャル：35行＋41行＝合計76行・11空欄 ア〜サ）
        // ====================================================================
        {
            id: 'sec3',
            number: 3,
            shortTitle: '第3問',
            title: '第3問 長編DNCLプログラミング（合計76行：調理スケジューラ・複合優先ソート・予算内最小台数探索）',
            scoreTotal: 25,
            targetMinutes: 17,
            castName: '眼鏡ナス・エンジニア ＆ ハチマキ柴犬店長 ＆ タコさんウインナー調理長',
            castQuote: '「プログラム1(35行)＋プログラム2(41行)＝計76行の本番超え長編DNCLだナス！関数3本と複合ソート＆break忘れバグまで完全制覇せよ！」',
            passageHtml: `
                <div class="exam-lead-box">
                    <span class="exam-tag">第3問（配点 25点 / 目安17分）：文化祭フードコート 調理スケジューラ ＆ 優先ソート・最適台数探索エンジン</span>
                    <p>次の文章を読み、後の問い（【ア】〜【サ】）に答えよ。文化祭のフードコート運営チームに所属する<strong>ナスさん</strong>と<strong>柴犬さん</strong>は、複数の調理キッチン（1台につき同時に1品だけ調理可能）へ次々と届く注文を自動で割り当て、所要時間・遅延件数・割引後売上を集計するプログラム（<strong>プログラム1：35行</strong>）を作成した。さらに、予約客の優先処理と、人件費予算の範囲内で遅延をゼロにする最小のキッチン台数を求める拡張プログラム（<strong>プログラム2：41行</strong>）へと発展させている。なお、以下のすべてのプログラムにおいて配列の添字は <code>0</code> から始まるものとする。</p>
                </div>

                <div class="sub-block">
                    <h4>問1・問2　基本スケジューラ（関数 <code>saitan_kichen</code>・2台キッチン割当て・遅延50円割引）</h4>
                    <p>まず2人は、注文番号 <code>0〜5</code> の計6件について、注文受付時刻（分）を配列 <code>Arrive</code>、調理時間（分）を配列 <code>Cook</code>、定価（円）を配列 <code>Price</code> に格納した。キッチンは初期状態で2台（番号 <code>0</code> と <code>1</code>）あり、各キッチンの現在の空き予定時刻を配列 <code>Finish = [0, 0]</code>、調理件数を配列 <code>Count = [0, 0]</code> で管理する。また、店のサービス規則として<strong>「受付時刻から調理完了までの所要時間 <code>taiki</code> が 10分を超えた（<code>taiki &gt; 10</code>）注文」</strong>は遅延とみなし、定価から <strong>50円割引</strong>する仕組みを組み込んだ（<strong>表3-1・プログラム1</strong>）。</p>

                    <div class="fig-cap">表3-1：試運転に用いる注文6件のデータ（添字 0〜5）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>注文添字 i</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>受付時刻 <code>Arrive[i]</code>（分）</td><td>0</td><td>1</td><td>2</td><td>4</td><td>5</td><td>8</td></tr>
                            <tr><td>調理時間 <code>Cook[i]</code>（分）</td><td>6</td><td>5</td><td>7</td><td>4</td><td>3</td><td>5</td></tr>
                            <tr><td>VIP予約 <code>Vip[i]</code>（1=VIP, 0=通常）</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td></tr>
                            <tr><td>定価 <code>Price[i]</code>（円）</td><td>400</td><td>350</td><td>500</td><td>300</td><td>250</td><td>450</td></tr>
                        </tbody>
                    </table>

                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">ナスさん：</span><span>新しい注文 <code>i</code> が届いたら、まず01〜06行目の関数 <code>saitan_kichen(Finish)</code> を呼んで、<strong>空き予定時刻 <code>Finish[j]</code> が最も小さいキッチン番号 <code>best</code></strong> を見つけ出すんだね（<strong>【ア】</strong>）。もし2台が同じ時刻に空くときは、番号が小さい方をそのまま優先するよ。</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">柴犬さん：</span><span>キッチン <code>k</code> が決まったら、19〜22行目で調理開始時刻 <code>kaishi</code> を決めるんだね。もし選ばれたキッチンの空き予定時刻 <code>Finish[k]</code> が注文受付時刻 <code>Arrive[i]</code> より後（まだ前の料理を作っている途中）なら、前の料理が終わる時刻（<strong>【イ】</strong>）から調理を始める。すでに空いていれば受付時刻 <code>Arrive[i]</code> から即スタートだね！</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>その通り！そして26行目の所要時間 <code>taiki</code> は「受付時刻から調理完了までのお客さんの待ち＋調理の合計時間」だから、完了時刻 <code>shuryo</code> と受付時刻 <code>Arrive[i]</code> の差で求めるよ（<strong>【ウ】</strong>）。ここで特に注目したいのが31行目の遅延判定 <code>taiki &gt; 10</code> だね。注文0から注文5まで順番に手計算トレースして、注文2の結果（<strong>【エ】</strong>）と全6件終了時の集計出力、さらに「もし31行目を <code>taiki &gt;= 10</code> に書き換えたらどうなるか」（<strong>【オ】</strong>）まで確かめてみよう！</span></div>
                    </div>

                    <div class="svg-frame" style="margin:8px 0 10px;">
                        <div class="fig-cap">図3-1：プログラム1（2台キッチン）における注文0〜注文2の割当てタイムライン（遅延判定：<code>taiki &gt; 10</code>）</div>
                        <svg viewBox="0 0 540 130" class="exam-svg" aria-label="2台キッチン調理スケジューラのタイムライン図">
                            <rect x="2" y="2" width="536" height="126" rx="10" fill="#130820" stroke="#FB923C" stroke-opacity="0.5" stroke-width="1.5"/>
                            <line x1="68" y1="98" x2="514" y2="98" stroke="#94A3B8" stroke-width="1.5"/>
                            <g fill="#94A3B8" font-size="9.5" text-anchor="middle">
                                <text x="68" y="114">0</text><text x="116" y="114">2</text><text x="164" y="114">4</text>
                                <text x="212" y="114">6</text><text x="260" y="114">8</text><text x="308" y="114">10</text>
                                <text x="356" y="114">12</text><text x="404" y="114">14</text><text x="452" y="114">16</text>
                                <text x="500" y="114">18分</text>
                            </g>
                            <text x="58" y="40" text-anchor="end" fill="#FB923C" font-size="11" font-weight="900">K0</text>
                            <text x="58" y="80" text-anchor="end" fill="#38BDF8" font-size="11" font-weight="900">K1</text>

                            <rect x="68" y="22" width="144" height="26" rx="5" fill="#EA580C" stroke="#FED7AA"/>
                            <text x="140" y="39" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="900">注文0 (0→6分 / 所要6)</text>
                            <rect x="214" y="22" width="286" height="26" rx="5" fill="#23123A" stroke="#FDE047" stroke-dasharray="4,3"/>
                            <text x="357" y="39" text-anchor="middle" fill="#FEF08A" font-size="10" font-weight="900">注文2以降をプログラム1で追跡せよ（【エ】【オ】）</text>

                            <rect x="92" y="62" width="120" height="26" rx="5" fill="#0284C7" stroke="#BAE6FD"/>
                            <text x="152" y="79" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="900">注文1 (1→6分 / 所要5)</text>
                            <rect x="214" y="62" width="286" height="26" rx="5" fill="#23123A" stroke="#38BDF8" stroke-dasharray="4,3"/>
                            <text x="357" y="79" text-anchor="middle" fill="#BAE6FD" font-size="10" font-weight="900">注文2以降の割当て・完了時刻を追跡（【エ】【オ】）</text>
                        </svg>
                    </div>

                    <div class="dncl-block">
                        <div class="dncl-head">プログラム1：複数キッチン調理スケジューラ ＆ 遅延割引集計（DNCL・全35行）</div>
<pre class="dncl-code"><span class="ln">01</span> 関数 saitan_kichen(Finish) を定義する：
<span class="ln">02</span>   best = 0
<span class="ln">03</span>   j を 1 から 要素数(Finish) - 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">04</span>     もし <span class="blank-chip">【 ア 】</span> ならば：
<span class="ln">05</span>       best = j
<span class="ln">06</span>   best を返す
<span class="ln">07</span>
<span class="ln">08</span> Arrive = [0, 1, 2, 4, 5, 8]              # 注文受付時刻（分）
<span class="ln">09</span> Cook   = [6, 5, 7, 4, 3, 5]              # 調理時間（分）
<span class="ln">10</span> Price  = [400, 350, 500, 300, 250, 450]  # 定価（円）
<span class="ln">11</span> Finish = [0, 0]                          # 各キッチンの空き予定時刻
<span class="ln">12</span> Count  = [0, 0]                          # 各キッチンの担当調理件数
<span class="ln">13</span> wa_taiki = 0                             # 所要時間の合計
<span class="ln">14</span> max_taiki = 0                            # 最大所要時間
<span class="ln">15</span> chien = 0                                # 遅延件数（10分超）
<span class="ln">16</span> uriage = 0                               # 割引後売上合計
<span class="ln">17</span> i を 0 から 要素数(Arrive) - 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">18</span>   k = saitan_kichen(Finish)
<span class="ln">19</span>   もし Finish[k] &gt; Arrive[i] ならば：
<span class="ln">20</span>     kaishi = <span class="blank-chip">【 イ 】</span>
<span class="ln">21</span>   そうでなければ：
<span class="ln">22</span>     kaishi = Arrive[i]
<span class="ln">23</span>   shuryo = kaishi + Cook[i]
<span class="ln">24</span>   Finish[k] = shuryo
<span class="ln">25</span>   Count[k] = Count[k] + 1
<span class="ln">26</span>   taiki = <span class="blank-chip">【 ウ 】</span>
<span class="ln">27</span>   wa_taiki = wa_taiki + taiki
<span class="ln">28</span>   もし taiki &gt; max_taiki ならば：
<span class="ln">29</span>     max_taiki = taiki
<span class="ln">30</span>   pay = Price[i]
<span class="ln">31</span>   もし taiki &gt; 10 ならば：
<span class="ln">32</span>     chien = chien + 1
<span class="ln">33</span>     pay = pay - 50
<span class="ln">34</span>   uriage = uriage + pay
<span class="ln">35</span> 表示する("最大所要:", max_taiki, "分 / 遅延:", chien, "件 / 売上:", uriage, "円")</pre>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ア】【イ】【ウ】【エ】【オ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問3　仕様拡張（複合キー優先ソート関数 ＋ 予算内最小キッチン台数探索：全41行）</h4>
                    <p>プログラム1の試運転の結果、キッチン2台では遅延が発生してしまうことが判明した。そこで2人は、以下の2つの機能を組み込んだ<strong>プログラム2（全41行）</strong>を作成した（なお、プログラム1で定義した関数 <code>saitan_kichen</code> および配列 <code>Arrive, Cook, Vip</code> はそのまま利用できるものとする）。</p>
                    <div class="exam-cond-box">
                        <div class="exam-cond-title">⚙️ 【プログラム2の拡張仕様】</div>
                        <ol>
                            <li><strong>複合キー優先ソート関数 <code>sort_yusen(Order, Vip, Cook)</code></strong>（01〜15行目）：開店前（時刻0）に一括予約された注文番号配列 <code>Order</code> を、<strong>第1優先「VIP予約（<code>Vip</code> の降順：1が先、0が後）」</strong>、<strong>第2優先「VIPランクが同じ場合は調理時間 <code>Cook</code> が短い順（昇順）」</strong>に並べ替える。</li>
                            <li><strong>台数評価関数 <code>eval_kitchen(M, Arrive, Cook)</code></strong>（17〜31行目）：キッチン台数 <code>M</code> を引数に受け取り、表3-1の注文列を処理したときの<strong>最大所要時間 <code>max_t</code></strong> を計算して返す。</li>
                            <li><strong>予算内最小台数探索（メイン処理）</strong>（33〜41行目）：キッチン1台あたり人件費が <strong>3,000円</strong> かかるとき、総人件費予算 <code>yosan = 12,000円</code> 以内で、かつ最大所要時間が <strong>10分以下</strong> となる<strong>最小の台数 <code>best_M</code></strong> を <code>M = 1</code> から <code>6</code> まで順に探索して見つけたら即座に探索を終了する。</li>
                        </ol>
                    </div>

                    <div class="dncl-block">
                        <div class="dncl-head">プログラム2：複合優先ソート ＆ 予算内最小キッチン台数探索（DNCL・全41行）</div>
<pre class="dncl-code"><span class="ln">01</span> 関数 sort_yusen(Order, Vip, Cook) を定義する：
<span class="ln">02</span>   m = 要素数(Order)
<span class="ln">03</span>   a を 0 から m - 2 まで 1 ずつ増やしながら繰り返す：
<span class="ln">04</span>     b を 0 から m - 2 - a まで 1 ずつ増やしながら繰り返す：
<span class="ln">05</span>       i1 = Order[b]
<span class="ln">06</span>       i2 = Order[b + 1]
<span class="ln">07</span>       swap = 0
<span class="ln">08</span>       もし Vip[i1] &lt; Vip[i2] ならば：
<span class="ln">09</span>         swap = 1
<span class="ln">10</span>       そうでなくもし <span class="blank-chip">【 カ 】</span> ならば：
<span class="ln">11</span>         swap = 1
<span class="ln">12</span>       もし swap == 1 ならば：
<span class="ln">13</span>         tmp = Order[b]
<span class="ln">14</span>         Order[b] = Order[b + 1]
<span class="ln">15</span>         Order[b + 1] = tmp
<span class="ln">16</span>
<span class="ln">17</span> 関数 eval_kitchen(M, Arrive, Cook) を定義する：
<span class="ln">18</span>   Finish = 要素数 M で全要素 0 の配列
<span class="ln">19</span>   max_t = 0
<span class="ln">20</span>   i を 0 から 要素数(Arrive) - 1 まで 1 ずつ増やしながら繰り返す：
<span class="ln">21</span>     k = saitan_kichen(Finish)
<span class="ln">22</span>     もし Finish[k] &gt; Arrive[i] ならば：
<span class="ln">23</span>       kaishi = Finish[k]
<span class="ln">24</span>     そうでなければ：
<span class="ln">25</span>       kaishi = Arrive[i]
<span class="ln">26</span>     shuryo = kaishi + Cook[i]
<span class="ln">27</span>     Finish[k] = shuryo
<span class="ln">28</span>     taiki = shuryo - Arrive[i]
<span class="ln">29</span>     もし taiki &gt; max_t ならば：
<span class="ln">30</span>       max_t = taiki
<span class="ln">31</span>   <span class="blank-chip">【 キ 】</span> を返す
<span class="ln">32</span>
<span class="ln">33</span> yosan = 12000                            # 人件費上限予算（円）
<span class="ln">34</span> best_M = -1                              # 条件達成の最小台数（未発見=-1）
<span class="ln">35</span> M を 1 から 6 まで 1 ずつ増やしながら繰り返す：
<span class="ln">36</span>   kekka = eval_kitchen(M, Arrive, Cook)
<span class="ln">37</span>   cost = M * 3000
<span class="ln">38</span>   もし <span class="blank-chip">【 ク 】</span> ならば：
<span class="ln">39</span>     best_M = M
<span class="ln">40</span>     <span class="blank-chip">【 ケ 】</span>
<span class="ln">41</span> 表示する("最適台数:", best_M, "台")</pre>
                    </div>

                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp alt">柴犬さん：</span><span>ちょっと待ってナスさん！プログラム2の08〜11行目で、<code>Vip[i1] &lt; Vip[i2]</code> が偽だったとき、10行目にうっかり <code>Cook[i1] &gt; Cook[i2]</code> だけ書いちゃうとダメなんだよね？もし左の <code>i1</code> が VIP(1) で右の <code>i2</code> が通常(0) のときに、調理時間だけで入れ替えてしまったらVIP優先ルールが壊れちゃう！</span></div>
                        <div class="dlg-line"><span class="dlg-sp">ナスさん：</span><span>危ない危ない！だから10行目【カ】は「VIPランクが同じであるとき」という前提条件も <code>かつ</code> で必ず入れないとダメだね。さらに35〜41行目の最小台数探索で、もし40行目の【ケ】を書き忘れたまま実行したら、<code>best_M</code> に何台が表示されてしまうかも検証しておこう（<strong>【サ】</strong>）！</span></div>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【カ】【キ】【ク】【ケ】【コ】【サ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q3_1',
                    label: 'ア',
                    points: 2,
                    format: 'vocab6',
                    unit: '第4章：配列の最小値インデックス探索関数',
                    prompt: 'プログラム1の 04 行目【ア】に入る、空き予定時刻が最も早いキッチン番号 best を更新する条件式（同値時は番号が小さい方を維持）を次の語群から選べ。',
                    opts: [
                        'Finish[j] < Finish[best]',
                        'Finish[j] <= Finish[best]',
                        'Finish[j] > Finish[best]',
                        'j < Finish[best]',
                        'Finish[j] >= Finish[best]',
                        'Finish[j] == Finish[best]'
                    ],
                    ans: 0,
                    explain: '最小値位置を更新するので Finish[j] < Finish[best]！もし等号付きの <= にすると、同時刻に空くキッチンがあった場合に番号の大きい方へ上書きされて仕様違反になる点に注意！',
                    reviewApp: { title: '関数マトリョーシカの遺言（関数とスコープ）', url: `${GH_BASE}/joho1-ch4-matryoshka/` }
                },
                {
                    id: 'q3_2',
                    label: 'イ',
                    points: 2,
                    unit: '第4章：条件分岐による開始時刻決定',
                    prompt: 'プログラム1の 20 行目【イ】に入る、選ばれたキッチン k が受付時刻より後までふさがっているときの調理開始時刻 kaishi を選べ。',
                    opts: [
                        'Finish[k]',
                        'Arrive[i] + Cook[i]',
                        'Finish[k] - Arrive[i]',
                        'Count[k]'
                    ],
                    ans: 0,
                    explain: 'Finish[k] > Arrive[i] は「注文が届いた時点ではまだキッチン k が前の調理中」という意味。前の調理が終わる Finish[k] を待って開始する！',
                    reviewApp: { title: 'ねこ宅配・配列パニック（配列演習）', url: `${GH_BASE}/joho1-ch4-array-panic/` }
                },
                {
                    id: 'q3_3',
                    label: 'ウ',
                    points: 2,
                    unit: '第4章：所要時間の数式表現',
                    prompt: 'プログラム1の 26 行目【ウ】に入る、注文受付時刻から調理完了までの合計所要時間 taiki の計算式を選べ。',
                    opts: [
                        'shuryo - Arrive[i]',
                        'kaishi - Arrive[i]',
                        'shuryo - kaishi',
                        'Finish[k] + Cook[i]'
                    ],
                    ans: 0,
                    explain: '受付時刻 Arrive[i] から調理完了時刻 shuryo までの所要時間は shuryo - Arrive[i]！（kaishi - Arrive[i] は調理前の純待ち時間、shuryo - kaishi は調理時間 Cook[i] そのもの）。',
                    reviewApp: { title: 'ねこ宅配・配列パニック（配列演習）', url: `${GH_BASE}/joho1-ch4-array-panic/` }
                },
                {
                    id: 'q3_4',
                    label: 'エ',
                    points: 2,
                    unit: '第4章：長編DNCLの手計算トレース（注文2）',
                    prompt: 'プログラム1を表3-1の注文0から順に実行したとき、注文2（Arrive=2, Cook=7, Price=500）の「割当てキッチン k」「完了時刻 shuryo」「所要時間 taiki」「支払額 pay」の組合せを選べ。',
                    opts: [
                        'k = 0 ／ shuryo = 13 分 ／ taiki = 11 分 ／ pay = 450 円',
                        'k = 1 ／ shuryo = 13 分 ／ taiki = 11 分 ／ pay = 500 円',
                        'k = 0 ／ shuryo = 9 分 ／ taiki = 7 分 ／ pay = 500 円',
                        'k = 0 ／ shuryo = 13 分 ／ taiki = 9 分 ／ pay = 450 円'
                    ],
                    ans: 0,
                    explain: '注文0→K0(0..6), 注文1→K1(1..6) で Finish=[6, 6]！同値時は番号小優先なので注文2は k=0 へ！kaishi=6, shuryo=6+7=13分, taiki=13−2=11分(>10分遅延!) → 50円引きで pay=450円！',
                    reviewApp: { title: 'ねこコンビニ・行列パニック', url: `${GH_BASE}/joho1-ch6-queue-panic/` }
                },
                {
                    id: 'q3_5',
                    label: 'オ',
                    points: 3,
                    unit: '第4章：全6注文トレース ＆ 境界条件（> 10 vs >= 10）',
                    prompt: 'プログラム1を全6注文終了まで実行した35行目の表示結果と、もし31行目を誤って「taiki >= 10」に変えたときの遅延件数・売上の組合せを選べ。',
                    opts: [
                        '正常版：最大11分・遅延1件・売上2,200円 ／ >=10版：遅延2件・売上2,150円',
                        '正常版：最大11分・遅延1件・売上2,200円 ／ >=10版：遅延1件・売上2,200円',
                        '正常版：最大10分・遅延0件・売上2,250円 ／ >=10版：遅延1件・売上2,200円',
                        '正常版：最大13分・遅延2件・売上2,150円 ／ >=10版：遅延3件・売上2,100円'
                    ],
                    ans: 0,
                    explain: '注文3→K1(6..10, 所要6分), 注文4→K1(10..13, 所要8分), 注文5→K0(13..18, 所要10分！)。よって正常版(>10)は注文2のみ遅延で最大11分・遅延1件・売上2250−50=2200円！>=10に変えると注文5(所要10分ちょうど)も遅延になり2件・2150円になる！',
                    reviewApp: { title: 'エンドレス・スクワット地獄（反復処理①）', url: `${GH_BASE}/joho1-ch4-squat-loop/` }
                },
                {
                    id: 'q3_6',
                    label: 'カ',
                    points: 3,
                    format: 'vocab6',
                    unit: '第4章：複合キーソートの第2条件式',
                    prompt: 'プログラム2の 10 行目【カ】に入る、「VIPランクが同じ場合に限り、調理時間 Cook が短い方を前へ並べる」ための交換条件式を次の語群から選べ。',
                    opts: [
                        'Vip[i1] == Vip[i2] かつ Cook[i1] > Cook[i2]',
                        'Cook[i1] > Cook[i2]',
                        'Vip[i1] == Vip[i2] または Cook[i1] > Cook[i2]',
                        'Vip[i1] > Vip[i2] かつ Cook[i1] < Cook[i2]',
                        'Vip[i1] == Vip[i2] かつ Cook[i1] < Cook[i2]',
                        'Vip[i1] != Vip[i2] かつ Cook[i1] > Cook[i2]'
                    ],
                    ans: 0,
                    explain: '第1キーが同じ（Vip[i1] == Vip[i2]）であることを確認したうえで、左の調理時間の方が長い（Cook[i1] > Cook[i2]）ときに交換する！Vip同値チェックを抜かすとVIP客が後ろへ回される大バグになる。',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3_7',
                    label: 'キ',
                    points: 2,
                    unit: '第4章：評価関数の戻り値設計',
                    prompt: 'プログラム2の 31 行目【キ】に入る、関数 eval_kitchen が呼び出し元（36行目）へ返すべき変数名を選べ。',
                    opts: [
                        'max_t',
                        'taiki',
                        'shuryo',
                        'M'
                    ],
                    ans: 0,
                    explain: '36〜38行目で返り値 kekka を「最大所要時間 10分以下か」の判定に使うため、全注文の最大所要時間を記録した変数 max_t を返す！',
                    reviewApp: { title: '関数マトリョーシカの遺言（関数とスコープ）', url: `${GH_BASE}/joho1-ch4-matryoshka/` }
                },
                {
                    id: 'q3_8',
                    label: 'ク',
                    points: 2,
                    unit: '第4章：複数制約を満たす複合AND条件',
                    prompt: 'プログラム2の 38 行目【ク】に入る、「最大所要時間が 10分以下 かつ 人件費が予算（yosan）以内」を判定する条件式を選べ。',
                    opts: [
                        'kekka <= 10 かつ cost <= yosan',
                        'kekka < 10 または cost <= yosan',
                        'kekka >= 10 かつ cost <= yosan',
                        'kekka <= 10 かつ cost > yosan'
                    ],
                    ans: 0,
                    explain: '「10分以下（<= 10）」かつ「予算以内（<= yosan）」の両方を同時に満たす必要があるので、論理積「かつ」で繋いだ kekka <= 10 かつ cost <= yosan が正解！',
                    reviewApp: { title: 'ループ・オブ・ザ・デッド（条件反復＆break）', url: `${GH_BASE}/joho1-ch4-zombie-loop/` }
                },
                {
                    id: 'q3_9',
                    label: 'ケ',
                    points: 2,
                    unit: '第4章：最小解確定時の早期終了（break）',
                    prompt: 'プログラム2の 40 行目【ケ】に入る、条件を満たす「最小の」台数 best_M が見つかった直後に実行すべき処理を選べ。',
                    opts: [
                        '繰り返しを抜ける',
                        'M = M - 1',
                        'best_M = -1',
                        'yosan = yosan - cost'
                    ],
                    ans: 0,
                    explain: 'M を 1 から昇順に試しているため、最初に条件を満たした M がそのまま「最小の最適台数」となる！後続のより大きな台数で上書きされないよう「繰り返しを抜ける（break）」が必須！',
                    reviewApp: { title: 'ループ・オブ・ザ・デッド（条件反復＆break）', url: `${GH_BASE}/joho1-ch4-zombie-loop/` }
                },
                {
                    id: 'q3_10',
                    label: 'コ',
                    points: 2,
                    unit: '第4章：複合優先ソートの結果トレース',
                    prompt: '表3-1の注文番号配列 Order = [0, 1, 2, 3, 4, 5] に対してプログラム2の関数 sort_yusen(Order, Vip, Cook) を実行した直後の、先頭3要素（Order[0], Order[1], Order[2]）の並びを選べ。',
                    opts: [
                        '[4, 2, 3]',
                        '[2, 4, 3]',
                        '[4, 3, 1]',
                        '[4, 2, 0]'
                    ],
                    ans: 0,
                    explain: 'まず VIP=1 の注文は 2(Cook=7) と 4(Cook=3) の2件 → 調理時間が短い順なので 4 → 2！続く通常(VIP=0)は 0(Cook=6), 1(Cook=5), 3(Cook=4), 5(Cook=5) → 調理時間最短の 3 が3番目に来るため先頭3件は [4, 2, 3]！',
                    reviewApp: { title: '二分カラテ師範とバブル相撲部屋', url: `${GH_BASE}/joho1-ch4-karate-sumo/` }
                },
                {
                    id: 'q3_11',
                    label: 'サ',
                    points: 3,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第4章：最小台数探索トレース ＆ break忘れバグの挙動',
                    prompt: 'プログラム2の33〜41行目（予算 yosan = 12,000円、1台 3,000円、最大所要10分以下）の実行結果に関する次の記述 a・b の正誤の組合せを選べ。',
                    statements: {
                        a: '正常に実行すると M = 3（最大所要 7 分・人件費 9,000 円）で条件を初めて満たして探索を終了し、最適台数として 3 台が表示される。',
                        b: '40行目【ケ】の「繰り返しを抜ける」を書き忘れたまま実行すると、M = 4（人件費 12,000 円）で best_M が 4 に上書きされた後、M = 5, 6 は予算超過で条件が偽となるため、最終的に 4 台が誤出力される。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 0,
                    explain: 'a・b ともに正！M=1(22分NG), M=2(11分NG), M=3(7分・9,000円→OK！)。break を忘れると M=4(7分・12,000円 <= 12,000円)も真になって上書きされ、M=5(15,000円)・M=6(18,000円)は予算超過でスキップされるため 6台ではなく 4台が出力されるのが絶妙な引っかけ！',
                    reviewApp: { title: 'ループ・オブ・ザ・デッド（条件反復＆break）', url: `${GH_BASE}/joho1-ch4-zombie-loop/` }
                }
            ],

            // 第3問 動的ステップトレース表（3シナリオ）
            traceScenarios: [
                {
                    id: 'tr_prog1',
                    title: '① プログラム1（2台キッチン・6注文の割当て＆割引）',
                    desc: 'Finish=[0,0] から注文0〜5を割り当てたときの完了時刻・所要時間・遅延判定（>10分）の全ステップ！',
                    cols: ['注文 i', '選択K', '受付/調理', '開始→完了', '所要 taiki', '遅延(>10)? / 支払', '更新後 Finish'],
                    rows: [
                        ['注文0', 'K0', '0分 / 6分', '0 → 6分', '6 分', '通常 / 400円', '[6, 0]'],
                        ['注文1', 'K1', '1分 / 5分', '1 → 6分', '5 分', '通常 / 350円', '[6, 6]'],
                        ['注文2', 'K0 (同値小)', '2分 / 7分', '6 → 13分', '11 分 (!)', '遅延1件 / 450円(-50)', '[13, 6]'],
                        ['注文3', 'K1', '4分 / 4分', '6 → 10分', '6 分', '通常 / 300円', '[13, 10]'],
                        ['注文4', 'K1', '5分 / 3分', '10 → 13分', '8 分', '通常 / 250円', '[13, 13]'],
                        ['注文5', 'K0 (同値小)', '8分 / 5分', '13 → 18分', '10 分 (境界!)', '通常(>10は偽) / 450円', '[18, 13] (計2,200円)']
                    ]
                },
                {
                    id: 'tr_sort',
                    title: '② プログラム2：複合優先ソート sort_yusen 結果',
                    desc: 'VIP降順（1→0）かつ同VIP内は調理時間Cook昇順に並んだ全6件の優先順位！',
                    cols: ['新順位', '注文番号 Order', 'VIPランク', '調理時間 Cook', '優先された理由'],
                    rows: [
                        ['1番目 [0]', '注文 4', 'VIP = 1 ★', '3 分', 'VIPの中で最も調理時間が短い'],
                        ['2番目 [1]', '注文 2', 'VIP = 1 ★', '7 分', 'VIP2件目（通常客より必ず先）'],
                        ['3番目 [2]', '注文 3', '通常 = 0', '4 分', '通常客の中で調理時間が最短'],
                        ['4番目 [3]', '注文 1', '通常 = 0', '5 分', '通常客の調理5分（元順序保持）'],
                        ['5番目 [4]', '注文 5', '通常 = 0', '5 分', '通常客の調理5分（2件目）'],
                        ['6番目 [5]', '注文 0', '通常 = 0', '6 分', '通常客の中で最も調理時間が長い']
                    ]
                },
                {
                    id: 'tr_optm',
                    title: '③ プログラム2：最小台数探索 M=1..6（正常 vs break忘れ）',
                    desc: '予算12,000円＆最大所要10分以下を満たす最小台数探索で、break忘れがなぜ6台でなく4台になるか完全追跡！',
                    cols: ['台数 M', '最大所要 kekka', '人件費 cost', '条件(<=10 かつ <=12000)', '正常版 best_M', 'break忘れ版 best_M'],
                    rows: [
                        ['M = 1', '22 分 (NG)', '3,000 円', '❌ 偽', '-1', '-1'],
                        ['M = 2', '11 分 (NG)', '6,000 円', '❌ 偽', '-1', '-1'],
                        ['M = 3', '7 分 (OK)', '9,000 円', '⭕ 真！', '3 → break終了！', '3（続行してしまう!）'],
                        ['M = 4', '7 分 (OK)', '12,000 円', '⭕ 真！', '（終了済み）', '4 に上書き！'],
                        ['M = 5', '7 分 (OK)', '15,000 円(超過)', '❌ 偽', '（終了済み）', '4 のまま'],
                        ['M = 6', '7 分 (OK)', '18,000 円(超過)', '❌ 偽', '（終了済み）', '最終出力 = 4 台！']
                    ]
                }
            ]
        },

        // ====================================================================
        // 第4問（25点・データの活用・11空欄 ア〜サ・仮説検定/分布/クレンジング/外れ値）
        // ====================================================================
        {
            id: 'sec4',
            number: 4,
            shortTitle: '第4問',
            title: '第4問 データの活用（統計的仮説検定p値・ヒストグラムvs箱ひげ図・クレンジング・外れ値1点相関激変）',
            scoreTotal: 25,
            targetMinutes: 15,
            castName: '消しゴムおにぎり書記 ＆ ヘッドホンたこ焼き分析官',
            castQuote: '「福引ルーレットの細工を暴く『統計的仮説検定(p値<5%)』と、外れ値たった1点で相関 r=0.08→0.92 に化ける罠を完全看破するニギ！」',
            passageHtml: `
                <div class="exam-lead-box">
                    <span class="exam-tag">第4問（配点 25点 / 目安15分）：福引ルーレットの仮説検定・分布形状の比較・外れ値による相関トラップ検証</span>
                    <p>次の文章を読み、後の問い（【ア】〜【サ】）に答えよ。文化祭評価チームの<strong>おにぎりさん</strong>と<strong>たこ焼きさん</strong>は、①「当たり確率 <code>20%</code> のはずの福引ルーレットが本当に公正か」を確かめる<strong>統計的仮説検定</strong>、②アンケートデータの欠損値クリーニングと<strong>ヒストグラム・箱ひげ図の対応</strong>、および③模擬店のポスター枚数と来場者数の<strong>散布図における外れ値の影響</strong>を分析している。</p>
                </div>

                <div class="sub-block">
                    <h4>問1　シミュレーションに基づく統計的仮説検定（帰無仮説・p値・有意水準5%）</h4>
                    <p>縁日ブースの福引ルーレットは、設計上ちょうど <strong>20%（1/5）</strong> の確率で「当たり」が出るはずであった。ところがリハーサルで実際に <strong>50回</strong> 回したところ、期待値（10回）を大きく上回る <strong>17回（34%）</strong> も当たりが出た。そこで2人は、<strong>「ルーレットに細工はなく、当たり確率はちょうど 20% である」という仮説（帰無仮説 H₀）</strong>を立て、「当たり確率 20% の公正なルーレットを50回回す」シミュレーションをコンピュータ上で <strong>1,000回</strong> 実行し、当たり回数の度数分布（<strong>図4-1・表4-1</strong>）を作成した。</p>

                    <div class="dual-visual-grid">
                        <div class="svg-frame">
                            <div class="fig-cap">図4-1：帰無仮説 H₀（確率20%・50回試行）の1,000回シミュレーション分布</div>
                            <svg viewBox="0 0 310 172" class="exam-svg" aria-label="仮説検定のシミュレーション度数分布ヒストグラム">
                                <rect x="2" y="2" width="306" height="168" rx="10" fill="#130820" stroke="#FB923C" stroke-opacity="0.5" stroke-width="1.5"/>
                                <line x1="36" y1="22" x2="36" y2="132" stroke="#94A3B8" stroke-width="1.5"/>
                                <line x1="36" y1="132" x2="294" y2="132" stroke="#94A3B8" stroke-width="1.5"/>
                                <!-- 棒グラフ (4..19回) -->
                                <g fill="#38BDF8" fill-opacity="0.78">
                                    <rect x="44" y="124" width="12" height="8"/>
                                    <rect x="58" y="114" width="12" height="18"/>
                                    <rect x="72" y="96" width="12" height="36"/>
                                    <rect x="86" y="72" width="12" height="60"/>
                                    <rect x="100" y="50" width="12" height="82"/>
                                    <rect x="114" y="34" width="12" height="98"/>
                                    <rect x="128" y="38" width="12" height="94"/>
                                    <rect x="142" y="56" width="12" height="76"/>
                                    <rect x="156" y="78" width="12" height="54"/>
                                    <rect x="170" y="98" width="12" height="34"/>
                                    <rect x="184" y="112" width="12" height="20"/>
                                    <rect x="198" y="120" width="12" height="12"/>
                                </g>
                                <!-- 17回以上 (棄却域ハイライト) -->
                                <g fill="#F43F5E">
                                    <rect x="214" y="121" width="12" height="11"/>
                                    <rect x="228" y="126" width="12" height="6"/>
                                    <rect x="242" y="129" width="12" height="3"/>
                                    <rect x="256" y="130" width="12" height="2"/>
                                </g>
                                <line x1="212" y1="22" x2="212" y2="132" stroke="#FDE047" stroke-width="1.8" stroke-dasharray="4,3"/>
                                <text x="216" y="36" fill="#FEF08A" font-size="9.5" font-weight="900">観測値 17回以上</text>
                                <text x="216" y="50" fill="#FDA4AF" font-size="9.5" font-weight="900">→ 1,000回中 21回!</text>
                                <g fill="#94A3B8" font-size="9" text-anchor="middle">
                                    <text x="50" y="146">5</text>
                                    <text x="120" y="146" fill="#7DD3FC" font-weight="800">10(期待値)</text>
                                    <text x="190" y="146">15</text>
                                    <text x="220" y="146" fill="#FDA4AF" font-weight="900">17</text>
                                    <text x="262" y="146">20回</text>
                                </g>
                                <text x="165" y="162" text-anchor="middle" fill="#CBD5E1" font-size="9">有意水準 α = 5%（0.05）と p値を比較</text>
                            </svg>
                        </div>
                        <div>
                            <div class="fig-cap">表4-1：1,000回シミュレーションの右裾（15回以上）度数</div>
                            <table class="exam-table compact">
                                <thead>
                                    <tr><th>当たり回数（50回中）</th><th>発生回数（/1,000回）</th><th>累積（以上）</th></tr>
                                </thead>
                                <tbody>
                                    <tr><td>15 回</td><td>29 回</td><td>68 回</td></tr>
                                    <tr><td>16 回</td><td>18 回</td><td>39 回</td></tr>
                                    <tr><td><strong>17 回</strong></td><td>12 回</td><td><strong>21 回</strong></td></tr>
                                    <tr><td><strong>18 回</strong></td><td>6 回</td><td>9 回</td></tr>
                                    <tr><td><strong>19 回以上</strong></td><td>3 回</td><td>3 回</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">おにぎりさん：</span><span>表4-1を見ると、細工のない公正なルーレットでも、50回中17回以上当たることは1,000回中 <code>21回</code> 起きたんだね。有意水準を <code>5%</code> に設定したとき、この確率（p値）はどう判定すればいいかな？（<strong>【ア】</strong>）</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">たこ焼きさん：</span><span>逆に、もし別のルーレットで当たりが <code>15回</code> だったら、15回以上は1,000回中 <code>68回（6.8%）</code> 起きるから有意水準 <code>5%</code> を超えて帰無仮説を棄却できないね。そのときは「このルーレットには細工が一切ないことが100%証明された！」と断言していいの？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>そこが統計的仮説検定で最もひっかかりやすい論理ポイントだよ！「棄却できない」とは何を意味するのか、さらに本当は細工がないのに偶然2.1%を引いて「細工あり」と誤判定してしまう誤りの名称（<strong>【イ】【ウ】</strong>）もしっかり整理しておこう。</span></div>
                    </div>
                    <div class="exam-cond-box" style="margin-top:8px;">
                        <div class="exam-cond-title">🎲 【統計的仮説検定の設計手順メモ】</div>
                        <ol>
                            <li><strong>帰無仮説 H₀</strong>：「当たり確率はちょうど 20%（細工なし）」 ／ <strong>対立仮説 H₁</strong>：「当たり確率は 20% より高い」</li>
                            <li><strong>有意水準 α</strong>：実験前に <strong>5%（0.05）</strong> と固定する（結果を見てから事後変更しない）。</li>
                            <li><strong>p値の判定</strong>：H₀ のもとで観測値（17回）以上に極端な事象が偶然起こる確率（p値）が <code>5% 未満</code> なら H₀ を棄却、<code>5% 以上</code> なら棄却せず判断を留保する。</li>
                        </ol>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【ア】【イ】【ウ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問2　ヒストグラム vs 箱ひげ図の特性とデータクレンジングの罠</h4>
                    <p>次に2人は、文化祭アンケートの「滞在時間（分）」データを集計しようとしたところ、CSVファイルの未回答欄にシステムの初期コードとして <strong><code>-99</code></strong> や <strong><code>0</code></strong> が混入していたことに気づいた。また、午前組（1つの山で右に長い裾がある分布）と午後組（短時間層と長時間層の<strong>2つの山＝二峰性</strong>に分かれた分布）について、ヒストグラムと箱ひげ図を見比べた。</p>
                    <div class="fig-cap">表4-2：アンケート「滞在時間（分）」生CSVデータの先頭6件サンプル（クレンジング前）</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>回答ID</th><th>来場区分</th><th>滞在時間（分）</th><th>備考・システム記録</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>R001</td><td>午前組</td><td>45</td><td>正常回答</td></tr>
                            <tr><td>R002</td><td>午前組</td><td><strong>-99</strong></td><td>未回答時のシステム自動入力コード</td></tr>
                            <tr><td>R003</td><td>午前組</td><td>240</td><td>部活OBによる長時間滞在（実測正常値）</td></tr>
                            <tr><td>R004</td><td>午後組</td><td><strong>0</strong></td><td>滞在時間欄が空欄のまま送信された未入力値</td></tr>
                            <tr><td>R005</td><td>午後組</td><td>30</td><td>正常回答（短時間層）</td></tr>
                            <tr><td>R006</td><td>午後組</td><td>135</td><td>正常回答（長時間層）</td></tr>
                        </tbody>
                    </table>
                    <div class="svg-frame" style="margin-top:8px;">
                        <div class="fig-cap">図4-2A：午前組（右に長い裾）vs 午後組（二峰性）のヒストグラムと箱ひげ図の対比</div>
                        <svg viewBox="0 0 540 162" class="exam-svg" aria-label="右裾長い分布と二峰性分布のヒストグラムと箱ひげ図比較">
                            <rect x="2" y="2" width="536" height="158" rx="10" fill="#130820" stroke="#A3E635" stroke-opacity="0.5" stroke-width="1.5"/>
                            <!-- 左：午前組（右に長い裾） -->
                            <text x="136" y="21" text-anchor="middle" fill="#FDE047" font-size="11" font-weight="900">午前組：右に長い裾を引く分布</text>
                            <line x1="26" y1="104" x2="246" y2="104" stroke="#94A3B8" stroke-width="1.5"/>
                            <g fill="#38BDF8" fill-opacity="0.78">
                                <rect x="34" y="54" width="22" height="50"/>
                                <rect x="58" y="34" width="22" height="70"/>
                                <rect x="82" y="60" width="22" height="44"/>
                                <rect x="106" y="78" width="22" height="26"/>
                                <rect x="130" y="90" width="22" height="14"/>
                                <rect x="154" y="95" width="22" height="9"/>
                                <rect x="178" y="98" width="22" height="6"/>
                                <rect x="202" y="99" width="22" height="5"/>
                            </g>
                            <!-- 箱ひげ図（左） -->
                            <line x1="40" y1="126" x2="220" y2="126" stroke="#FDE047" stroke-width="2"/>
                            <rect x="58" y="118" width="56" height="16" fill="#0284C7" fill-opacity="0.6" stroke="#38BDF8"/>
                            <line x1="76" y1="118" x2="76" y2="134" stroke="#FDE047" stroke-width="2.5"/>
                            <text x="136" y="150" text-anchor="middle" fill="#BAE6FD" font-size="9.5" font-weight="800">一部の極大な値に平均値が右へ引かれる</text>

                            <line x1="270" y1="18" x2="270" y2="148" stroke="#334155" stroke-dasharray="4,4"/>

                            <!-- 右：午後組（二峰性） -->
                            <text x="404" y="21" text-anchor="middle" fill="#F472B6" font-size="11" font-weight="900">午後組：2つの山（二峰性分布）</text>
                            <line x1="294" y1="104" x2="514" y2="104" stroke="#94A3B8" stroke-width="1.5"/>
                            <g fill="#F472B6" fill-opacity="0.78">
                                <rect x="302" y="62" width="22" height="42"/>
                                <rect x="326" y="38" width="22" height="66"/>
                                <rect x="350" y="72" width="22" height="32"/>
                                <rect x="374" y="96" width="22" height="8"/>
                                <rect x="398" y="96" width="22" height="8"/>
                                <rect x="422" y="70" width="22" height="34"/>
                                <rect x="446" y="38" width="22" height="66"/>
                                <rect x="470" y="66" width="22" height="38"/>
                            </g>
                            <!-- 箱ひげ図（右） -->
                            <line x1="308" y1="126" x2="492" y2="126" stroke="#FDE047" stroke-width="2"/>
                            <rect x="336" y="118" width="124" height="16" fill="#DB2777" fill-opacity="0.55" stroke="#F472B6"/>
                            <line x1="398" y1="118" x2="398" y2="134" stroke="#FDE047" stroke-width="2.5"/>
                            <text x="404" y="150" text-anchor="middle" fill="#FBCFE8" font-size="9.5" font-weight="800">箱ひげ図だけでは「谷と2つの山」が見えない!</text>
                        </svg>
                    </div>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">おにぎりさん：</span><span>表4-2を見て！未回答の <code>-99</code> や <code>0</code> が混じったまま平均値を出したら、滞在時間が実態よりずっと短く計算されちゃうよ（<strong>【エ】</strong>）！</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">たこ焼きさん：</span><span>しかも<strong>図4-2A</strong>の右（午後組）を見比べて驚いたよ！箱ひげ図だけを見ると左右対称でふつうの1つの山に見えるのに、ヒストグラムに描いたら「30分前後の短時間層」と「135分前後の長時間層」の2つの山に真っ二つに分かれていたんだ（<strong>【オ】</strong>）！</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>とても重要な気づきだね！さらに左の午前組のように「右に長い裾を引く分布」では、平均値と中央値のどちらが大きくなるかも図4-2Aから直感的に確認しておこう（<strong>【カ】</strong>）。</span></div>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【エ】【オ】【カ】</strong> に解答せよ。</p>
                </div>

                <div class="sub-block">
                    <h4>問3　散布図における外れ値1点の罠（見かけの相関）とデータ可視化の重要性</h4>
                    <p>最後に2人は、模擬店15団体の「校内ポスター掲示枚数 <code>x</code>（枚）」と「1日来場者数 <code>y</code>（人）」の関係を調べた（<strong>図4-2</strong>）。表計算の <code>CORREL</code> 関数で全15団体の相関係数を計算したところ <strong><code>r = +0.92</code></strong> という極めて強い正の相関が出たため、おにぎりさんは「ポスターを増やせば確実に客が激増する！」と喜んだ。ところが、たこ焼きさんが散布図（<strong>図4-2</strong>）を描いてみると、一般の14教室（青点）は横ばいに散らばっており、体育館の大型メインステージ1団体（赤点：<code>x = 50枚, y = 600人</code>）だけが飛び抜けた外れ値になっていた。この1団体を除いた14教室だけで相関係数を再計算すると、なんと <strong><code>r = +0.08</code></strong>（ほぼ無相関）へと激変した！</p>

                    <div class="svg-frame">
                        <div class="fig-cap">図4-2：模擬店15団体のポスター枚数 x と来場者数 y の散布図（全15点 r=+0.92 vs 赤点除外14点 r=+0.08）</div>
                        <svg viewBox="0 0 540 186" class="exam-svg" aria-label="外れ値1点により相関係数が激変する散布図">
                            <rect x="2" y="2" width="536" height="182" rx="10" fill="#130820" stroke="#F472B6" stroke-opacity="0.5" stroke-width="1.5"/>
                            <line x1="60" y1="20" x2="60" y2="152" stroke="#94A3B8" stroke-width="1.5"/>
                            <line x1="60" y1="152" x2="514" y2="152" stroke="#94A3B8" stroke-width="1.5"/>
                            <g fill="#94A3B8" font-size="9.5" text-anchor="end">
                                <text x="54" y="34">600</text>
                                <text x="54" y="92">300</text>
                                <text x="54" y="155">0人</text>
                            </g>
                            <g fill="#94A3B8" font-size="9.5" text-anchor="middle">
                                <text x="60" y="168">0</text>
                                <text x="148" y="168">10</text>
                                <text x="236" y="168">20</text>
                                <text x="324" y="168">30</text>
                                <text x="412" y="168">40</text>
                                <text x="496" y="168">50枚(x)</text>
                            </g>
                            <!-- 全15点の回帰線(外れ値に引っ張られる) -->
                            <line x1="70" y1="138" x2="502" y2="28" stroke="#F43F5E" stroke-width="2" stroke-dasharray="6,4"/>
                            <text x="394" y="92" text-anchor="middle" fill="#FDA4AF" font-size="10" font-weight="900">全15点: r = +0.92（外れ値に牽引!）</text>
                            <!-- 一般14教室の横ばい帯 -->
                            <rect x="86" y="106" width="136" height="32" rx="8" fill="#38BDF8" fill-opacity="0.12" stroke="#38BDF8" stroke-dasharray="3,2"/>
                            <g fill="#38BDF8">
                                <circle cx="95" cy="128" r="4"/><circle cx="104" cy="118" r="4"/><circle cx="113" cy="126" r="4"/>
                                <circle cx="122" cy="114" r="4"/><circle cx="131" cy="130" r="4"/><circle cx="140" cy="120" r="4"/>
                                <circle cx="149" cy="124" r="4"/><circle cx="158" cy="116" r="4"/><circle cx="167" cy="127" r="4"/>
                                <circle cx="176" cy="122" r="4"/><circle cx="185" cy="126" r="4"/><circle cx="194" cy="115" r="4"/>
                                <circle cx="203" cy="128" r="4"/><circle cx="212" cy="119" r="4"/>
                            </g>
                            <text x="172" y="96" text-anchor="middle" fill="#7DD3FC" font-size="9.8" font-weight="900">一般14教室のみ: r = +0.08（ほぼ無相関）</text>
                            <!-- 外れ値1点 (体育館メインステージ) -->
                            <circle cx="496" cy="30" r="6.5" fill="#F43F5E" stroke="#FDE047" stroke-width="2"/>
                            <text x="486" y="48" text-anchor="end" fill="#FEF08A" font-size="10" font-weight="900">★体育館メインステージ (50枚, 600人)</text>
                        </svg>
                    </div>
                    <div class="fig-cap" style="margin-top:8px;">表4-3：模擬店15団体のポスター枚数 x と来場者数 y の比較統計表</div>
                    <table class="exam-table compact">
                        <thead>
                            <tr><th>集計対象</th><th>団体数</th><th>ポスター枚数 x の範囲</th><th>来場者数 y の範囲</th><th>相関係数 r</th></tr>
                        </thead>
                        <tbody>
                            <tr><td><strong>全15団体</strong>（体育館を含む）</td><td>15</td><td>5 〜 50 枚</td><td>70 〜 600 人</td><td><strong>r = +0.92</strong></td></tr>
                            <tr><td><strong>一般14教室のみ</strong>（青点）</td><td>14</td><td>5 〜 18 枚</td><td>70 〜 130 人</td><td><strong>r = +0.08</strong></td></tr>
                            <tr><td>体育館メインステージ（赤点）</td><td>1</td><td>50 枚</td><td>600 人</td><td>（収容規模が異なる別枠）</td></tr>
                        </tbody>
                    </table>
                    <div class="exam-dialog">
                        <div class="dlg-line"><span class="dlg-sp">おにぎりさん：</span><span>表4-3と図4-2を見て背筋が凍ったよ…！もし散布図を描かずに <code>r = +0.92</code> という数字だけ信じて「来年は全教室ポスターを50枚貼ろう！」って提案していたら大失敗するところだったね（<strong>【キ】【ク】</strong>）。</span></div>
                        <div class="dlg-line"><span class="dlg-sp alt">たこ焼きさん：</span><span>でも体育館メインステージの「50枚・600人」って入力ミスじゃなくて実際に起きたデータだよね？この外れ値はどう扱うのが誠実な分析なのかな（<strong>【ケ】</strong>）？それに、もし別のデータで綺麗なU字型（放物線）の規則があったとき、相関係数 <code>r</code> はどうなるんだろう（<strong>【コ】</strong>）？</span></div>
                        <div class="dlg-line"><span class="dlg-sp teacher">先生：</span><span>良い質問だね！外れ値は「入力ミス」か「実在する異質カテゴリ」かを必ず確認して層別・分離報告するのが鉄則だよ。また相関係数 <code>r</code> はあくまで「直線的な相関」しか測れない弱点があるんだ。最後に、一般14教室でポスター枚数単独の効果が薄かった事実を踏まえ、<strong>PPDACサイクル</strong>で次年度へどう改善提案を繋げるかもまとめよう（<strong>【サ】</strong>）。</span></div>
                    </div>
                    <p class="exam-q-ref">→ 右側の空欄 <strong>【キ】【ク】【ケ】【コ】【サ】</strong> に解答せよ。</p>
                </div>
            `,
            questions: [
                {
                    id: 'q4_1',
                    label: 'ア',
                    points: 2,
                    unit: '第6章：統計的仮説検定（p値算出と棄却判定）',
                    prompt: '表4-1・図4-1において、帰無仮説 H₀ のもとで観測値「17回以上」が偶然発生する確率（p値）と、有意水準 5% での正しい判定の組合せを選べ。',
                    opts: [
                        'p値 = 2.1%（0.021）＜ 5% のため、帰無仮説 H₀ を棄却し「当たり確率は20%より高いと判断する」',
                        'p値 = 1.2%（0.012）＞ 5% のため、帰無仮説 H₀ を採択し「細工はないと断定する」',
                        'p値 = 21.0%（0.210）＞ 5% のため、帰無仮説 H₀ を棄却せず「差があるとは言えない」',
                        'p値 = 3.9%（0.039）＜ 5% のため、17回ちょうど以外をすべて外れ値として削除する'
                    ],
                    ans: 0,
                    explain: 'p値は「観測値以上に極端な結果（17回＋18回＋19回以上）」の合計確率！表4-1より 12+6+3 = 21回 / 1,000回 = 2.1%（0.021）＜ 有意水準 5% なので、帰無仮説 H₀ を棄却し「確率20%より高い（有意）」と判定する！',
                    reviewApp: { title: 'サイコロ神社の豪運猫', url: `${GH_BASE}/joho1-ch6-dice-shrine/` }
                },
                {
                    id: 'q4_2',
                    label: 'イ',
                    points: 3,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第6章：帰無仮説が棄却できないときの正しい解釈',
                    prompt: '別のルーレットで当たりが 15 回（15回以上の発生確率 6.8% ＞ 有意水準 5%）となり帰無仮説を棄却できなかったときの結論・手続きに関する次の記述 a・b の正誤の組合せを選べ。',
                    statements: {
                        a: '帰無仮説を棄却できなかったため、「このルーレットの当たり確率は厳密に 20.0% であり、細工が一切ないことが数学的に 100% 証明された」と断定できる。',
                        b: '当初設定した有意水準 5% では棄却できなかったが、結果を見た後に有意水準を事後的に 10% へ変更すれば 6.8% < 10% となるため、「細工あり」と発表してよい。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 3,
                    explain: 'a・b ともに誤！棄却できないときは「差があるとは言えない（十分な証拠がない）」と留保するにとどまり、差ゼロの証明にはならない！また結果を見てから有意水準を都合よく書き換える行為（pハッキング）は統計学的に厳禁！',
                    reviewApp: { title: 'サイコロ神社の豪運猫', url: `${GH_BASE}/joho1-ch6-dice-shrine/` }
                },
                {
                    id: 'q4_3',
                    label: 'ウ',
                    points: 2,
                    unit: '第6章：第1種の過誤（あわてものの誤り）と有意水準',
                    prompt: '本当はルーレットに細工がない（帰無仮説 H₀ が正しい）にもかかわらず、たまたま珍しい偏りが出て誤って「細工がある（H₀ 棄却）」と判定してしまう誤りの名称と、その発生確率の上限を選べ。',
                    opts: [
                        '第1種の過誤 ／ 発生確率は設定した有意水準（本例では 5%）',
                        '第2種の過誤 ／ 発生確率は常に 0%（絶対に起きない）',
                        '第1種の過誤 ／ 発生確率は必ず 50%（半分は間違える）',
                        '丸め誤差 ／ 発生確率はシミュレーション回数で決まり有意水準とは無関係'
                    ],
                    ans: 0,
                    explain: '真の帰無仮説を誤って棄却してしまうのが「第1種の過誤（生産者危険／あわてものの誤り）」で、その確率をあらかじめ許容上限（例：5%や1%）として設定したものが有意水準 α である！',
                    reviewApp: { title: 'サイコロ神社の豪運猫', url: `${GH_BASE}/joho1-ch6-dice-shrine/` }
                },
                {
                    id: 'q4_4',
                    label: 'エ',
                    points: 2,
                    unit: '第6章：データクレンジング（欠損値コード -99 の処理）',
                    prompt: 'アンケートCSVの未回答欄に入っていたシステムコード「-99」や「0」をそのまま残して滞在時間の平均値を計算した場合に起きる問題と、正しいデータクレンジング手順を選べ。',
                    opts: [
                        '異常な負値や0に引っ張られて平均値が実態より低く歪むため、未回答は欠損値(NULL)として除外し集計する。',
                        '-99 を含めても平均値には影響せず中央値だけが異常になるため、平均値だけを使えば修正は不要である。',
                        '未回答欄にはすべて「最大値」を上書き代入すれば、元の標本数を減らさずに正確な平均値が得られる。',
                        '-99 が混入していても標準偏差は常に 0 になるため、数値変換を行わずそのままグラフ化してよい。'
                    ],
                    ans: 0,
                    explain: '欠損値コード（-99 や無回答0）をそのまま数値計算に含めると平均値や分散が大きく破壊される！分析前にデータ型・範囲・欠損値コードを確認して除外・適切処理する工程が「データクレンジング」だ！',
                    reviewApp: { title: 'データクリーニング工場', url: `${GH_BASE}/joho1-ch6-data-cleaning/` }
                },
                {
                    id: 'q4_5',
                    label: 'オ',
                    points: 2,
                    multi: 2,
                    unit: '第6章：ヒストグラム vs 箱ひげ図（二峰性・分布形状）',
                    prompt: '図4-2A（午前組・午後組のヒストグラムと箱ひげ図）から読み取れるグラフ特性および分布の読み取りとして正しいものを、次の5つから 2 つ選べ（順不同・完答）。',
                    opts: [
                        '箱ひげ図は五数要約に特化しているため、午後組のように山が2つに分かれる二峰性を見落とす恐れがあり、ヒストグラムを併用すべきである。',
                        '箱ひげ図には必ず山の個数と最頻値が正確に描画されるため、ヒストグラムを作成する意義はまったくない。',
                        '箱ひげ図は複数グループの中央値や四分位範囲を1画面で横に並べて比較する用途に優れ、ヒストグラムは分布の詳細な山・谷の把握に優れる。',
                        '二峰性の分布では中央値が常に最大値と一致するため、箱ひげ図の箱が1本の線に潰れて即座に判別できる。',
                        'ヒストグラムは質的データの割合比較専用であり、滞在時間のような量的データには使用できない。'
                    ],
                    ans: [0, 2],
                    explain: '箱ひげ図は複数群の中央値・IQR比較に強い一方、箱内部の二峰性（山と谷）が見えない弱点があるためヒストグラムと役割分担して併用するのが鉄則！この2つが正解。',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_6',
                    label: 'カ',
                    points: 2,
                    format: 'vocab6',
                    unit: '第6章：歪んだ分布（右に裾が長い）と代表値の大小関係',
                    prompt: '図4-2Aの午前組のように、大部分のデータは小さめの値に集まりつつ一部の極めて大きな値によって「右に長い裾を引く分布」における代表値の一般的な大小関係を次の語群から選べ。',
                    opts: [
                        '平均値 ＞ 中央値（一部の極端に大きい値に平均値が右へ引っ張られるため）',
                        '平均値 ＜ 中央値（一部の極端に大きい値に中央値が右へ引っ張られるため）',
                        '平均値 ＝ 中央値（分布の左右が非対称でも両者は常に厳密に一致するため）',
                        '最頻値 ＞ 平均値（裾が右に長いほど最頻値が最大値に近づくため）',
                        '最小値 ＞ 中央値（右裾が長いと最小値が中央値を追い越すため）',
                        '四分位範囲 ＝ 0（右裾が長い分布では中央50%がすべて同一値になるため）'
                    ],
                    ans: 0,
                    explain: '所得分布や滞在時間のように右に長い裾（高値の外れ値側）を引く分布では、平均値が大きい値に引っ張られて「最頻値 ＜ 中央値 ＜ 平均値」になりやすい！実態把握には外れ値に強い中央値も併記しよう。',
                    reviewApp: { title: 'データクリーニング工場', url: `${GH_BASE}/joho1-ch6-data-cleaning/` }
                },
                {
                    id: 'q4_7',
                    label: 'キ',
                    points: 2,
                    unit: '第6章：外れ値1点による相関係数激変（図4-2読解）',
                    prompt: '図4-2の散布図において、一般14教室ではほぼ無相関（r = +0.08）であるのに、体育館メインステージ1点を加えただけで全15点の相関係数が r = +0.92 へ跳ね上がった直接の理由を選べ。',
                    opts: [
                        'x と y がともに極端に大きい外れ値1点が、全体の平均から大きく離れて共分散の値を圧倒的に支配したため。',
                        'データ数が14個から15個（奇数）へ増えると、相関係数の公式上必ず +0.9 以上の値になる性質があるため。',
                        '一般14教室のデータに強い負の相関があり、体育館の1点がそれを反転させて正の相関へ変えたため。',
                        '表計算の CORREL 関数は最大値と最小値の2点だけを使って傾きを計算する簡易式を採用しているため。'
                    ],
                    ans: 0,
                    explain: '相関係数 r は「平均からの偏差の積（共分散）」を使うため、平均から極端に離れた1点 (50, 600) が存在すると (x−x̄)(y−ȳ) が巨大になり、他の14点の無相関を完全に覆い隠してしまう！',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_8',
                    label: 'ク',
                    points: 3,
                    format: 'ab',
                    noShuffle: true,
                    unit: '第6章：散布図可視化の重要性（アンスコムの数値例）',
                    prompt: '図4-2・表4-3の結果から得られるデータ分析上の教訓に関する次の記述 a・b の正誤の組合せを選べ。',
                    statements: {
                        a: '相関係数 r などの要約統計量だけで結論を出さず、必ず散布図を描いて外れ値や異質なグループの混在を目視確認する必要がある。',
                        b: '散布図上で外れ値が1点でも見つかった場合は、その発生理由や入力ミスかどうかの確認を一切行わず、常に機械的に永久削除するのが統計学の鉄則である。'
                    },
                    opts: [
                        'a：正 ／ b：正',
                        'a：正 ／ b：誤',
                        'a：誤 ／ b：正',
                        'a：誤 ／ b：誤'
                    ],
                    ans: 1,
                    explain: 'a は正（平均・標準偏差・相関係数が一致しても散布図の形が全く異なるアンスコムの数値例のように可視化は不可欠）。b は誤（外れ値には入力ミスと「体育館ステージのような実在する別規模データ」があるため、必ず原因を確認し必要に応じて層別・分離報告する！）。',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_9',
                    label: 'ケ',
                    points: 2,
                    unit: '第6章：異質データの扱い（層別・分離分析）',
                    prompt: '図4-2の「体育館メインステージ（50枚, 600人）」のデータを扱う際の適切な分析方針として、最も妥当なものを選べ。',
                    opts: [
                        '入力ミスではなく収容規模が根本的に異なる異質なカテゴリなので、「一般教室」と「体育館」を分けて分析・報告する。',
                        'システムエラーによる文字化けデータとみなして、来場者数 600人を 60人へ勝手に書き換えて再計算する。',
                        '一般教室の14点をすべて除外し、体育館メインステージ1点だけを使って単回帰直線を引く。',
                        'ポスター枚数 50枚を 0枚に書き換えて、一般教室の平均値と同じ位置へ強制移動させる。'
                    ],
                    ans: 0,
                    explain: '外れ値には「入力ミス（修正・除外対象）」と「実在する異質ケース（層別・個別考察対象）」の2種がある！体育館は実在する別規模カテゴリなので、一般教室14件とは分けて分析・報告するのが誠実なデータサイエンスだ。',
                    reviewApp: { title: 'データクリーニング工場', url: `${GH_BASE}/joho1-ch6-data-cleaning/` }
                },
                {
                    id: 'q4_10',
                    label: 'コ',
                    points: 2,
                    unit: '第6章：非線形関係（U字型）と相関係数 r',
                    prompt: '仮に別の調査で、ある2変数 x と y の散布図が綺麗な放物線（U字型：xが中央付近でy最小、両端でy最大）を描いているとき、相関係数 r の値として最も起こりやすいものを選べ。',
                    opts: [
                        'r ≈ 0（相関係数は直線的な関係しか測れないため、強い曲線関係でも 0 付近になり得る）',
                        'r ≈ +1.0（何らかの規則的な関係があれば曲線でも必ず +1.0 に近づく）',
                        'r ≈ -1.0（下に凸のU字型は必ず完全な負の相関 -1.0 になる）',
                        'r ≈ +2.0（直線より変化が急なので相関係数が 1.0 を超える）'
                    ],
                    ans: 0,
                    explain: '相関係数 r（−1 〜 +1）はあくまで「直線的な相関の強さ」だけを測る指標！綺麗なU字型（2次関数）のように明確な法則があっても、左右対称なら相関係数はほぼ 0 になるため、やはり散布図確認が不可欠！',
                    reviewApp: { title: 'データ分析刑事・一匹狼の事件簿', url: `${GH_BASE}/joho1-ch6-data-detective/` }
                },
                {
                    id: 'q4_11',
                    label: 'サ',
                    points: 3,
                    unit: '第6章：PPDACサイクルに基づく改善提案の根拠づけ',
                    prompt: '今回の分析結果（一般14教室ではポスター枚数と来場者数の相関 r = +0.08）を踏まえ、来年度の一般教室向け集客施策をPPDACサイクルで提案する際の最も適切な結論を選べ。',
                    opts: [
                        '一般教室ではポスター枚数増だけでは来場者増に結びついていないため、掲示場所・呼び込み・SNS告知など別要因を新たに仮説検証する。',
                        '全15団体の相関係数が +0.92 だった事実のみを根拠に、来年度は全教室へポスター50枚以上の印刷を義務づける。',
                        '相関が低かったためデータ分析自体を中止し、来年度からは一切の来場者数記録を行わない方針へ切り替える。',
                        'r = +0.08 でも正の値である以上、ポスターを500枚貼れば一般教室でも必ず6,000人来場すると結論づける。'
                    ],
                    ans: 0,
                    explain: 'PPDACサイクル（Problem→Plan→Data→Analysis→Conclusion）では、分析で得た客観的証拠（一般教室では枚数単独の効果が薄い）を正直に踏まえ、次の改善仮説（SNS・導線・企画内容等）へサイクルを回すのが王道！',
                    reviewApp: { title: 'たこ焼き探偵のPDCA問題解決ラボ', url: `${GH_BASE}/joho1-ch1-pdca-lab/` }
                }
            ]
        }
    ]
};
