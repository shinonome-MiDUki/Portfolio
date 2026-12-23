/* =========================================================
   CG 作品（PDF ポートフォリオより）
   ========================================================= */

/* ---------- 水辺のマール ---------- */
WORKS.push({
  id: 'mizumaru', title: '水辺のマール', tagline: '大規模チーム制作に耐えるアプローチを考えて',
  tags: ['CG映像', 'パイプライン'], cover: 'mizumaru-06.webp', hero: 'mizumaru-06.webp',
  tools: ['houdini', 'blender', 'maya', 'designer', 'nuke'],
  meta: [['制作期間', '5ヶ月'], ['役職', 'パイプラインTD\nFX TA\nCG監督'], ['AI利用', 'VEXコーディング支援\nソルバー開発支援\nレンダリング結果補正']],
  body: `
${grid(['mizumaru-05.gif', 'mizumaru-03.jpg', 'mizumaru-04.gif', 'mizumaru-02.jpg', 'mizumaru-01.gif', 'mizumaru-06.webp'], 3, true)}
<p class="lead">芸工祭企画「未定研」で制作した作品で、CG監督、TDとしてパイプライン構築、プロシージャル生成とシェーダー構築を担当しました。</p>
<p>100人以上が所属している規模の団体で、作品も20分以上・275カットに及ぶ長い作品のため、リスニング・フィードバック対応のイテレーション速度を上げ、限られた時間とリソースで最大限のクオリティを出すアプローチが非常に重要でした。</p>

<h3>各役職業務</h3>
<div class="role-grid">
${panel('', `<h4>パイプラインTD</h4><ul>
<li>制作から上映までのパイプライン構築</li>
<li>全ての制作データの流れ、形式を策定・統一</li>
<li>パイプライン管理エンジン ShellArc の開発・保守</li>
<li>上映システム ShellJekyll の利用</li>
<li>AIを使う開発の場合はAIの管理と責任元</li></ul>
<div class="links">${workLink('shellarc', 'ShellArc の詳細')}</div>`)}
${panel('', `<h4>FXテクニカルアーティスト</h4><ul>
<li>Houdiniを用いたプロシージャルモデリングと物理シミュレーション</li>
<li>水表現のルックデヴの主導（本作の水表現専任アーティスト）</li></ul>`)}
${panel('', `<h4>CG監督</h4><ul>
<li>監督のCG相談役（表現を実現するための技術提案）</li>
<li>技術選定（アプローチ、ソフト、AI使用の判断）</li>
<li>アーティストへの技術的フィードバックと監督への補足提案</li>
<li>アセット統合</li></ul>`)}
${panel('', `<h4>ShellTech</h4><ul>
<li>デジタル制作ワークフローを改善するために、私の提案で設立された技術開発部署</li>
<li>各部署からの技術提案とヒアリング・受注開発</li>
<li>上映システム ShellJekyll の開発・保守</li></ul>`)}
</div>

<h3>作品に合う「水の表現」</h3>
<p>本作品の世界は「水門」を中心とする町「アーチ」であり、「水」自体が非常に重要なキーオブジェクトとして機能しており、洪水、泡、水中、川、濁り水、吸い込みなど、多様な水の形態や運動が登場します。これらを「水辺のマールの世界観に合う形で」、そして「2D手書きアニメーションに馴染ませやすい形で」CGで表現することが重要な課題となりました。</p>
<p>そこで採用したアプローチは「Houdiniを用いた水のシミュレーション」と「Blenderを用いたシェーダーとライティング調整」。選定理由はHoudiniの柔軟かつ高精度・効率的な物理シミュレーション能力、そしてBlenderの調整イテレーションの速さと部内のユーザー人口の多さです。</p>
${row(`<p>水のシミュレーションで使用されたノードグラフ（カットごとに調整はあるが、基本同じ流れで実現できています）</p><p>紫色は衝突対象の定義で、黄色は静止的な水の初期状態定義で、ピンクは流れ出る水の初期状態定義で、緑色はシミュレーションとその後にメッシュ化処理になっています。</p><div class="stack">${fig('mizumaru-08.png')}${fig('mizumaru-09.png')}</div>`, `${fig('mizumaru-04.gif')}${fig('mizumaru-37.gif')}`)}
<p>Houdiniでシミュレーションし直さずに、Blenderで監督と対話しながら、または次の工程の担当者が柔軟にリアルタイムで調整できるように、HoudiniでのAttribute付与を工夫した。今回の制作で最も重要となったのはVorticityとVelocityであり、これをUSDファイルに書き込み、Blenderで読み込むことによって、Blenderのシェーダーエディタやジオメトリノードを使ってさまざまな調整とルックデヴが可能となりました</p>
${row(`<p>一例として、水が障害物に当たるたび発生する泡は、BlenderジオメトリノードとHoudini側で用意されたvorticity attributeによって実現された（vorticity、velocity、またはその両方で制御する試行も行われたが、物理的な衝撃の強さより、水の渦度と激しさの具現化としての説得力という観点からvorticityのアプローチを採用しました）。Houdini側からwhitewater solverで泡も物理シミュレーションで作る試みもあったが、アニメらしいデフォルメな表現に合わなかった、かつ計算時間も不必要に増大するため、Blenderで作るアプローチに着地しました。</p>`, `<div class="stack">${fig('mizumaru-10.webp')}${fig('mizumaru-flood.gif')}</div>`)}
${row(`<p>作中には、「水面下（水中）から吸い込み口を見上げる視点で、水が泡立てながらどんどん吸い込まれていく」シーンがありました。Houdiniのwhite water solver でシミュレートを行う案を検討しましたが、「物理的な正確性よりも「吸い込まれていく勢い」を強調したい」という美術の要求と残された時間（２日未満）に対し、Houdini 試行時間、計算時間とレンダリングが膨大すぎたため見送りました。</p><p>その代わりに Claude Code の補助のもとで、簡易な流体ソルバーをC++で開発することにしました。物理的な正確性よりも記号的な意味を重視し、1フレーム約5万点規模に抑え、192フレーム（7秒間）のシミュレーションをわずか2分で完了しました。その結果を.ply形式として Houdini でさらに微調整を施し、Blenderにエクスポートしレンダリングし、撮影のメンバーに納品しました。</p>${fold('当時使ったプロンプト', `<p class="quote">こんなシーンがあります
幅25メートルの川の末端に大きなコンクリート構造物があります
その下に高さが狭い開口部があります
開口部の広さはおよそ川の1/3 - 1/2 ほどである
水はこの開口部に強く吸い込まれていく
なお水位はこの開口部の最上部よりも少しだけ高い（埋もれている）
この場合、「川に潜って、顔の向きを水が吸い込まれていく向きに合わせて、開口部を前も方斜め上にして見上げる」ことを想像してください
顔の真上に泡立てながら、吸い込まれみ開口部の内壁を擦る水流があるはずです
このシーンをシミュレートできるコードをC++で書いてほしい
要件：
C++コードは点群を出力すること
C++バージョンはC++ 20、コンパイラはClang、OSはMacOS Apple Silicon、メイクシステムはçmakeで
重複インクルード対策は #pragma once で
なるべく標準ライブラリのみ使うこと。外部ラブラリーを使う場合、CMakeLists.txtでビルド時にネットからダウンロードすべきである。必要な時だけvcpkgを使うこと
この点群はpoints の.ply形式としてBlenderに読まれるべきである
水の実体は要りません。必要なのは泡とwhitewaterのみである
写実性を求めていません。アニメに使います。よって計算を簡単にしつつも説得力のあるシーンにすること。
結果を簡単に可視化できるHTML/CSS/JS製のページもください。index.htmlにまとめること
まずすること：
シーンへの理解を確認しますので、まずあなたの理解に基づいてこのシーンの略ずを描きなさい</p>`)}`, `${fig('mizumaru-38.jpg')}${fig('mizumaru-39.gif')}`, 'rev')}
${row(fig('mizumaru-11.png'), `<p>Houdiniの強力なプログラミング環境VEXも積極的に活用しました。</p><p>水の吸い込み表現は、VEXで実装された独自の簡易ソルバーで実現しました。</p>`, 'rev')}
${row(`<p>水泡の表現は、VDBフィールドで泡の分裂を実現し、mountainノードで不規則なゆれを再現しました。さらにVEXで独自のSolverノードを実装し、アルキメデス原理をベースに、物理的説得力とアニメ的表現を兼ね合わせた浮力計算と水中抵抗計算を実現しました</p>${fig('mizumaru-13.png')}`, grid(['mizumaru-43.gif', 'mizumaru-12.jpg'], 2), 'rev')}

<h3>物量で説得力を出す町</h3>
<p>本作品では、町の「アーチ」が遠景、中景で映されるシーンが多くあります。それらを一貫性のある空間にするために、CG背景が使われた。しかし、仕様が出され、着手してから上映までわずか１週間しかなく、１週間でバリエーションのある百近くの建物を制作するのは不可能でした。そこで、Houdiniを用いたプロシージャル生成とプロシージャル配置が行われた。</p>
<p>試行錯誤とフィードバック・調整のループ速度を上げるために、CGを専門としない美術チームが制作に参画しやすい方法を整備しなければなりません。</p>
${row(`<p>一つ目は分布マップによる配置です。マップのRGBチャンネルはそれぞれ「一般建物密度」「建物平均高さ」「塔状建物密度」に対応し、そのマップはHoudiniでvector型のアトリビュートに変換され、SOPレベルでのメッシュ配置に使用されます。また、線をカーブに変換し、建物配置のガイドにする仕組みも組まれています。これにより、美術チームはHoudiniを操作しなくても、マップを編集するだけですぐ新しい結果を確認することができました。</p>`, grid(['mizumaru-14.jpg', 'mizumaru-15.jpg'], 2))}
${row(`${fig('mizumaru-16.png')}${fig('mizumaru-17.png')}`, `<p>二つ目は調整できるバリエーションのパラメータを変数として、1~2個のNULLノードに集約することです。これにより、美術チームからフィードバックと要望を受けながら、リアルタイムで配置とモデルを調整するワークフローが非常にスムーズで効率的になり、試行錯誤のコストが下がり、より早く理想のデザインに辿り着くことができました。</p>`)}
${row(`<p>三つ目はVEXの細分化とパラメータ化です。柔軟な制御を実現するために、VEXを積極的に使用しました。VEXを使う際は、長大なスクリプトを一個のノードに集約するより、機能で分類し、同じ機能のためのコードを一個のノードとする、という方針を採用しています。そしてコード内の重要変数は、chfやchiなどの関数でパラメータとして公開しています。これにより、コードを理解しなくてもある程度処理のロジックを追え、自力で微調整可能なシステムができました。</p>`, fig('mizumaru-18.png'), 'narrow')}
<p>アセット制作の面では、「パーツ組み立て」というワークフローを徹底しました。必要な建物を最小単位に細分化してから発注し、それらをHoudiniで組み立てました。今回の場合、一棟の建物は「窓、階段、屋根、屋上、フェンス、壁、柱、柱先端、装飾物」に分けられています。これにより限られた部品で最大限のバリエーションとカスタム処理が行えるようになり、ビルだけでなく、回転と変形のロジックをHoudini側で組むことで一部の塔状建物を同じ部品セットで組み立てることができました。</p>
${row(fig('mizumaru-19.png'), `<p>→ 一般建物の組み立てグラフ<br>（オレンジ＝前処理・緑＝壁・黄色＝柱・赤＝本体組み立て・青＝階段/屋根・紫＝配置のアトリビュートマップの導入）</p><p>配置用グラフからアトリビュートマップの属性を受け取り、それをpointに設定することによって、アトリビュートマップの設定だけで、各建物のランダム幅も連動して細かくコントロールすることができました。</p><div class="grid c2" style="grid-template-columns:minmax(0,792fr) minmax(0,1677fr)">${fig('mizumaru-35.png')}${fig('mizumaru-36.png')}</div>${grid(['mizumaru-40.gif', 'mizumaru-41.webp'], 2)}`, 'rev narrow')}

<h3>大規模地形生成</h3>
${row(`<p>本作品の舞台であるアーチは、巨大なクレーター地帯の中にあります。そのため、広大で縦横無尽なクレーター群を表現する必要がありました。本制作ではHoudiniのHeightfieldで実現しています。</p>`, fig('mizumaru-20.webp'))}
${row(fig('mizumaru-21.png'), `<p>地形生成に使用したノードグラフ<br>（緑＝クレーター出現点・黄色＝Heightfield生成・赤＝インスタンス複製）</p><p>目指した表現を実現するためには、23K * 23K以上の面積をもつHeightfieldが必要でした。しかし、Heightfieldの面積が上がるにつれ計算量も増大し、必要な解像度を維持したまま面積を23K * 23Kに上げると、動作が非常に重くなり、応答ごとに数分かかってしまい実用的ではありませんでした。</p><p>そこで、8K * 8KのHeightfieldをまず生成し、それを縦横三回ずつインスタンス複製を行い、繋ぎ目はGPUサーバーでStable Diffusion Control NetのInpaint処理を用いて、AI技術で画像の意匠を改変せずに破綻してしまった箇所だけ修正することで実現しました。</p>`, 'rev narrow')}
${row(`<p>大きく浅いクレーター数個と小さいが深めのクレーター多数欲しい、というフィードバックに応じて、二種類の球体を配置し、それぞれに異なるHeightfieldマスクをかけ、最終的にマスクを合体させるアプローチをとりました。</p>`, fig('mizumaru-22.webp'))}
<p>実際の対話調整の例で、そしてこれらの変更はほぼ最初のノードグラフをベースにしています</p>
<div class="flow">
  <div class="step">${fig('mizumaru-23.webp')}<div class="comment">大地を覆うように 無限にほしい</div></div>
  <div class="step">${fig('mizumaru-24.webp')}<div class="comment">ある程度規則的のほうがアニメっぽい</div></div>
  <div class="step">${fig('mizumaru-25.webp')}<div class="comment">密度高すぎると ちょっと気持ち悪い</div></div>
  <div class="step">${fig('mizumaru-26.webp')}<div class="comment">平面の部分はもっと平面であることを強調したい</div></div>
  <div class="step">${fig('mizumaru-27.webp')}<div class="comment">重ならないぐらい密度上げて、緩やかに</div></div>
  <div class="step">${fig('mizumaru-28.webp')}</div>
</div>
${fig('mizumaru-29.webp')}

<h3>プロシージャルテクスチャー生成</h3>
<p>本作品では、独自な世界観と舞台がゆえに、既存のテクスチャアセットやサーフェーススキャンベースのテクスチャ画像を流用することができないところが多いです。そこで、設定意図にあうテクスチャを効率よく生産するために、Substance 3D Designerを用いたプロシージャルテクスチャ生成が用いられた。</p>
${grid(['mizumaru-30.webp', 'mizumaru-32.webp', 'mizumaru-31.webp', 'mizumaru-34.webp', 'mizumaru-33.webp'], 3)}
`});

/* ---------- 赫 ---------- */
WORKS.push({
  id: 'aka', title: 'POVホラーアニメーション「赫」', cardTitle: '和風ホラーPOV映像「赫」', tagline: '美しき和風ホラーをめざして',
  tags: ['CG映像'], cover: 'aka-02.webp', hero: 'aka-02.webp',
  tools: ['maya', 'blender', 'houdini', 'marvelous', 'painter', 'designer', 'sampler', 'nuke', 'ae', 'premiere', 'reaper', 'audacity', 'audition'],
  meta: [['制作期間', '6週間'], ['担当部分', '全工程']],
  body: `
${grid(['aka-06.webp', 'aka-05.webp', 'aka-04.webp', 'aka-02.webp', 'aka-03.webp', 'aka-01.webp'], 2, true)}
<p>制作期間：６週間 - 内３週間映像制作、１週間最適化とレンダリング、２週間音響設計</p>
${links([['詳しいテクニカルノート', 'https://shinonome-miduki.github.io/AKA-technical_note/'], ['作品', 'https://drive.google.com/file/d/1Zn7Vm16ddiO7RNs3zcwIko1DqFXZ3ay6/view?usp=sharing']])}

<h3>コンセプト</h3>
<p class="lead">本作品は、「和風の美学を感じられる、没入感のあるPOVホラー映像」をめざして制作されました。</p>
<p>そのため、単なる恐怖だけでなく、和風の美と空気感も重要であり、「グロテスクの中に美しさ」という一見矛盾している概念を表現する必要がありました。鮮烈な彼岸花や静謐な神社といった日本の伝統的な美的世界観に、生体組織による異質な侵食を重ね合わせることで独特の不気味さを構築しました。一人称視点の丁寧な演出と技術的アプローチにより、観客が異界へ迷い込んだかのような臨場感あふれるホラー体験を追求しています。</p>

<h3>パイプライン設計とツール選定</h3>
<p>データ連携の厳密性と作業効率、レンダリングクオリティなどを考慮し、用途・工程ごとに最適なソフトウェア・ミドルウェアを選定してパイプラインを構築し、品質と作業効率の最大化を両立させました。</p>
<h4>DCC （メイン/モデリング/シーン構築）：Autodesk Maya / Blender</h4>
<ul>
<li>Maya: 建築物の正確な寸法でのモデリング・UV展開・データ厳密性の確保</li>
<li>Blender：Geometry Nodesによるプロシージャル生成を積極的に活用。また最終レイアウト、撮影・ライティング はBlenderで行いました。クリーチャーモデリングについてはBlenderのスカルプトモードで行いました。</li>
</ul>
${grid(['aka-07.png', 'aka-08.png'], 2)}
${grid(['aka-09.webp', 'aka-10.webp', 'aka-11.webp'], 3)}
<h4>テクスチャ & テクスチャスキャン：Substance 3D Painter / Sampler / Designer</h4>
<ul>
<li>Painter：テクスチャリングソフト・巨大なオブジェクトについてはUDIMワークフローを導入</li>
<li>Designer：バケモノの顔の生体組織を牛肉のスキャンデータに基づいてプロシージャル的に作成</li>
<li>Sampler：実物サーフェススキャンデータからのシームレス・法線テクスチャ生成</li>
</ul>
${grid(['aka-13.webp', 'aka-12.webp'], 2)}
${grid(['aka-16.webp', 'aka-14.webp', 'aka-15.webp'], 3)}
<h4>シミュレーション：Houdini / Marvelous Designer</h4>
${row(`<ul>
<li>Houdini（Pyro）：タイトル画面のインク拡散エフェクトの作成</li>
<li>Marvelous Designer: クロスシミュレーション（Alembic経由でBlenderを連携）</li>
</ul>`, grid(['aka-18.webp', 'aka-17.webp'], 2))}
<h4>コンポジット & 仕上げ: NukeX / After Effects / Adobe Premiere Pro</h4>
<ul>
<li>NukeX: Multi-layer OpenEXRを用いたマルチチャンネル合成</li>
<li>After Effects / Premiere Pro: タイムライン編集・最終グレーディング・出力（ProRes 4444 XQ）</li>
</ul>

<h3>プロシージャル生成</h3>
<p>汎用性と再利用性を高めるため、アセット制作および特殊効果にプロシージャル手法を積極的に導入しました。</p>
<h4>Blender Geometry Nodes 活用例</h4>
<ol>
<li><strong>彼岸花生成システム</strong>：カーブの曲率をべき関数で制御し、花びらから中心部のシベ（球体スナップ）まで完全プロシージャル生成</li>
<li><strong>壁面・生体組織の侵食表現</strong>：頂点グループの動的定義とディスプレースメント適用により、壁面が生体組織へリアルタイム侵食するアニメーションを構築。シェーダーへアルファ値を渡すことでマテリアル拡散も同期</li>
<li><strong>水中血液拡散・波紋システム</strong>：正弦関数で波紋を生成し、そして波の中心からの距離をジオメトリノードで計算し、float属性としてシェーダーに渡すことで液体と血液の自然な混ざり合いを表現</li>
<li><strong>階段生成</strong>：傾斜・段数を自在に調整できる「階段ノード」とそれに連携し、常に正しい比例でテクスチャを投影できるシェーダーノードのセット</li>
</ol>
${grid(['aka-19.webp', 'aka-20.webp'], 2)}
<h4>Houdini Pyro シミュレーションの活用</h4>
${row(`<p>タイトル画面の水中インク拡散はHoudini Pyroソルバーで実現しました。</p><p>Buoyancyを低く設定し、TurbulenceとDisturbanceを強化することで、水中で繊細に漂う流体挙動を再現できました</p>`, fig('aka-21.png'), 'narrow')}

<h3>レンダリング最適化</h3>
<p>クオリティと映像美を妥協せずに、いかにデータ効率を上げ、現実的な制作期間に収めるかというレンダリング最適化が大きな課題となりました。試行錯誤を重ね、各段階のボトルネックと制作イテレーションを阻害する要素を特定し、対策を練ることで、1 フレーム平均 レンダリング時間が10分から70秒程度に、総出力データ量も500GB超えから129GBに収めることができました。</p>
<ol>
<li><strong>AOV分割</strong> - 落ち葉、キャラクター、環境HDR、部屋、つる等をカットごとに個別のAOVパスへ分割することで、必要なフレームのみを選択的に書き出し無駄な計算を省略できました。またMulti-layer EXR出力時、視覚的に無劣化なDWAB圧縮を採用し、出力データ量を抑えました</li>
<li><strong>サンプリング数の最適化とノイズ制御</strong> - 基本サンプリング数を16~64に抑え、影やマスク等の補助レイヤーは1~4サンプリングで処理し、デノイザーで自然に補正しました。また、暗いシーンでのデノイズ劣化を防ぐため、レンダリング時は高明度で出力し、コンポジット段階で意図したトーンまで減光するようにしました</li>
<li><strong>レンダリングエンジンのハイブリッド運用</strong> - 主体レイヤーはCyclesを用いつつ、影パスや簡易マテリアルエフェクトはEEVEEを採用することで画質と速度のバランスを追求しました。特定フレームの比較検証により、視覚差がないことを確認の上で切り替えを実施し、コンポジットで異種エンジンからの出力を違和感なく合成しました</li>
<li><strong>LOD導入</strong> - 背景の樹木ポリゴンによるBVH構造構築遅延のオーバーヘッドを解消するため、Decimateモディファイアを用いた3段階のLODモデルを作成し、ジオメトリノードで構築したLODシステムを用いて配置しました。これによりBVH構築時間を約30%ほど短縮しました</li>
<li><strong>ジオメトリ・VRAMリソースの最適化</strong> - 4Kテクスチャの質感を維持するため、カット/レイヤーごとに不要なアセット・マテリアルを物理削除した個別シーンを作成しました。また定期的なBlender再起動によるメモリキャッシュ解放を行い、VRAM消費を抑制し、メインメモリへの退避によるI/Oボトルネックを抑えることで描画速度の低下を防げました</li>
</ol>

<h3>コンポジット</h3>
<p>3DCG側のレンダリング負荷を極限まで削減しつつ、絵としての完成度を高めるため、NukeXを中心としたMulti-layer OpenEXRベースのマルチパスコンポジットを採用しました。</p>
<h4>1. 疑似空間・質感表現の構築</h4>
<ul>
<li><strong>擬似フォグ表現</strong> - Mistパスに夕暮れ色を乗算後、NoiseパスとPositionパスを組み合わせ、質感のざらつきとオブジェクト位置に応じた疑似深度・色相変化を付与${ba('aka-22.webp', 'aka-23.webp', '', '')}</li>
<li><strong>床の液体浸水エフェクト</strong> - 3DCGでの屈折・伝導計算を回避。机のPositionパス（Z軸）から生成したアルファで透明度をグラデーション制御し、浸水表現を再現${ba('aka-24.webp', 'aka-25.webp', '', '')}</li>
<li><strong>髪の毛の質感復元</strong> - 暗所での黒潰れを防ぐため、髪のBeautyパスに赤色を乗算したAOパスを合成。ライティングを崩さず自然な赤みと立体感・反射を再現${ba('aka-26.webp', 'aka-27.webp', '', '')}</li>
<li><strong>落ち葉の非破壊合成</strong> - メイン背景を再レンダーせず、Cryptomatteでマスク抽出して落ち葉を合成。Diffuse Lightパスの微オフセットで影を疑似生成</li>
</ul>
<h4>2. ライティングとカラープロセッシング</h4>
<ul>
<li><strong>プロローグ画像</strong> - 神秘感と歴史的な重厚感を出すために、プロローグでは、Blenderからカラーでレンダーし、Nukeで加工したモノクロの静止背景を採用${ba('aka-28.webp', 'aka-29.webp', '', '')}</li>
<li><strong>ハイキーレンダリングからのリライト</strong> - 暗所デノイズの精度低下を防ぐため、明るいライティング（白などの中立色 or 意図した色相の明度を上げたもの）で出力後、NukeXでGain調整とAO加算を実施${ba('aka-30.webp', 'aka-31.webp', '', '')}${ba('aka-32.webp', 'aka-33.webp', '', '')}</li>
<li><strong>パーツ別カラー調整</strong> - 壁の赤みを抑えて背後の生体組織を強調、木製家具には環境光の散乱（赤み）を乗せるなど、オブジェクトごとに個別の色調補正を施し世界観を強調</li>
</ul>
<h4>3. アニメーション演出とエラーのコンポジットリカバリ</h4>
<ul>
<li><strong>カラスによるシーン遷移・群集増殖</strong> - カラスの前線に沿ったRoto Paintマスクで、夕空から赤空への環境変化を表現。鳥の群れは2D上で複製・スケール blur 調整し、3Dポリゴン増加を回避${ba('aka-35.webp', 'aka-34.webp', '', '')}</li>
<li><strong>HDR白飛びのリカバリ</strong> - ワールドシェーダーの白飛び発覚時、新しい空で全カットをリレンダリングせず、空が隠れる4フレームの隙に天球をZ軸170度回転し、コンポジットで残りの部分に馴染ませた。これにより、既存カットのライティングを破壊せずに雲の質感を回復</li>
</ul>
<hr class="sep">
${panel('UNREAL ENGINE 5.7', `<p>「赫」で作成したモデルを活かし、Unreal Engine 5.7で別作品も制作しました。</p>${fig('aka-36.webp')}<p>Niagaraシステムで雨粒を作成し、Post-process Volume で画面と色彩を調整し、最後は Blender Compositor で追加のカラー調整を行いました。</p>`)}
`});

/* ---------- 蒼穹に駆ける ---------- */
WORKS.push({
  id: 'soukyu', title: '蒼穹に駆ける', tagline: '想像を具現化して',
  tags: ['CG背景'], cover: 'train-01.webp', hero: 'train-01.webp',
  tools: ['maya', 'blender', 'painter'],
  meta: [['制作時間', '55時間'], ['ポリゴン数', '7433462\n(インスタンス含む）']],
  body: `
<p class="quote">「人はたまに、夢と現実を見分けられなくなることがあるらしい

例えば、目が覚めたら、あなたはある列車に寝転がっていた
行き先も知らぬまま、ただ揺らされているあなたがいた
真っ白の車内には、澄みわたった水が浅く溜まっており、わずかに霞んだ空気が潮香っていた
人の気配はなかった」</p>
<p>そんな画面をイメージしつつ、制作に取り組みました。</p>

<h3>リファレンス集め</h3>
${grid(['train-03.jpg', 'train-04.jpg', 'train-05.jpg'], 3, true)}
<p>作品の説得力を向上させるために、電車車内の異なる角度の画像を集め、現実の電車の構造などを徹底的に考察した上で、非写実的な要素を盛り込みました。</p>

<h3>モデリング</h3>
${grid(['train-06.webp', 'train-09.jpg', 'train-08.jpg'], 3)}
${grid(['train-07.jpg', 'train-10.jpg', 'train-11.jpg'], 3)}
<p>Mayaで電車を細部までこだわって、丁寧にモデリングしました。</p>
${grid([['train-12.webp', 'AO'], ['train-13.webp', 'Diffuse Color']], 2)}

<h3>シェーダー（マテリアル）</h3>
<p>モデルとSubstance Painterで作成したテクスチャをBlenderに読み込み、仕上げていきます。</p>
<p>現代ハイエンドアニメーションの背景としても違和感のない、高品質なアニメ調環境モデルに仕上げるために、シェーダーに力を入れました。</p>
<p>ここでは<br>１）水シェーダー<br>２）雨粒シェーダー<br>３）ワールドシェーダー<br>の三つを中心に紹介します。</p>
<h4>１）水シェーダー</h4>
${fig('train-14.jpg')}
<ul>
<li><strong>水面のきらめきと雨粒とのインタラクション</strong> - 水面のメッシュが雨粒に反応し波紋を出せるようにDynamic Paint Physicsを適用し、そして波紋の法線に基づいて発光の範囲と程度を定義しました</li>
<li><strong>反射度、屈折率操作</strong> - フォトリアルとは違い、物理的に正確な屈折表現より、アニメらしい透明感を優先してパラメータを調整しました</li>
<li><strong>水面色のばらつき</strong> - 法線に基づき水面のベースカラーを調整し、より柔らかく、透明感のある陰影表現を強調しました</li>
</ul>
<h4>２）雨粒シェーダー</h4>
${fig('train-15.jpg')}
<ul><li><strong>距離計算による馴染ませ</strong> - 雨粒の不透明度と発光強度がカメラからの距離と水面からの距離に反比例になるように設定し、奥行き感を演出しました</li></ul>
<h4>３）ワールドシェーダー</h4>
${fig('train-16.jpg')}
<ul>
<li><strong>Light Pathノードを用いた環境光影響制御</strong> - 直接光による照明と間接光による照明の色を調整することで、環境光表現の単調さを回避しました</li>
<li><strong>ジオメトリノードベースで雲の書き足し</strong> - ジオメトリノードで雲を生成し、より立体的で説得力のある空を実現しました</li>
</ul>
${fig('train-17.webp', '雲生成ノード')}

<h3>コンポジット</h3>
${ba('train-18.webp', 'train-01.webp')}
<p>より鮮やかで情報量の高い背景にするために、コンポジットにも力を入れました。色調補正のほか、AOVとCryptoMatteの合成も活用しています。</p>
<h4>１）色調補正</h4>
<p>青みのオーバーレイとRGBカーブ・彩度調整で、絵全体をより鮮やかで、アニメと相性のいい色彩に仕上げました</p>
<h4>２）フォグ表現</h4>
<p>Noise Texture と Mist パスを用いて、コンポジットでフォグを表現することで、フォグによるレンダリング負荷の増大を避けました</p>
<h4>３）Ambient Occlusion AOV による凹凸強調</h4>
<p>生のレンダリング結果では、陰影が薄く、画面が平面的に見えてしまったため、Ambient Occlusionパスを用いて凹凸を強調し、画面をより立体的に、リッチに見せられるように工夫しました。</p>
${ba('train-21.webp', 'train-20.webp', 'Without AO', 'With AO')}
<h4>４）CryptoMatte を用いて遠景表現</h4>
${row(`<p>各車両の構造が同じであることを利用し、カメラと車両の相対位置を合わせて、車両の後ろの扉を前に車両の後ろの扉のように見せることで、不要なポリゴンを省略できました</p>`, fig('train-22.jpg'), 'narrow')}
`});

/* ---------- 夜明け市場 ---------- */
WORKS.push({
  id: 'yoake', title: '夜明け市場', tagline: 'レトロな「エモさ」を考えて',
  tags: ['CG背景'], cover: 'yoake-ichiba-01.webp', hero: 'yoake-ichiba-01.webp',
  tools: ['maya', 'painter', 'arnold'],
  meta: [['制作時間', '72時間'], ['ポリゴン数', '459472']],
  body: `
<p class="lead">本作品は、福島県いわき市にある、復興飲食店街「夜明け市場」をベースにした作品です。現地を観光する際見かけて、その情緒的で趣がある風景に魅力を感じ、その雰囲気をCGで再現したいと考えました。</p>
<p>単なる再現だけでなく、リアルさに心がけつつ、画面全体の空気感と色合いを細かく調整し、シネマチックな画面に仕上げました。</p>
${grid([['yoake-ichiba-02.webp', 'AO'], ['yoake-ichiba-03.webp', 'Diffuse Color']], 2)}

<h3>リファレンス</h3>
${grid(['yoake-ichiba-04.webp', 'yoake-ichiba-05.webp', 'yoake-ichiba-06.webp'], 3, true)}
<p>自分で現地で撮影した素材とネットで追加で集めた画像をリファレンスに制作方針とイメージを決めました。</p>

<h3>モデリング</h3>
${fig('yoake-ichiba-07.png')}
<p>歴史感のある場所ですので、適度なばらつきと不規則性を入れるように工夫しました。例えば地面のタイルはPythonスクリプトを用いてランダム化させ、両側の地面はカットを入れて平面からわずかにずらすようにしました。</p>
${grid(['yoake-ichiba-09.png', 'yoake-ichiba-08.png'], 2)}
${row(grid(['yoake-ichiba-10.png', 'yoake-ichiba-11.png', 'yoake-ichiba-12.png', 'yoake-ichiba-13.png', 'yoake-ichiba-14.png'], 3), `<p>各種小物も、作品の説得力を損なわないように、トポロジーに心掛けつつ丁寧にモデリングを行いました。不要なジオメトリを見極め、無駄のないポリゴン数も意識しました。</p>`, 'rev')}

<h3>テクスチャ</h3>
<p>「レトロ感」の解像度と説得力を高めるため、特にテクスチャにこだわり、アセットの汚れや摩耗、腐食などの劣化を表現しました。単なる劣化でなく、画面の文脈に合う劣化、違和感のない劣化、見え心地の良い劣化とは何かを考えつつ制作に取り組みました。</p>
${grid(['yoake-ichiba-15.webp', 'yoake-ichiba-19.webp', 'yoake-ichiba-16.webp', 'yoake-ichiba-18.webp', 'yoake-ichiba-17.webp', 'yoake-ichiba-20.webp'], 3)}

<h3>ライティング</h3>
${grid([['yoake-ichiba-21.png', 'ライティング配置'], ['yoake-ichiba-22.webp', 'ホワイトライト']], 2)}
<p>不自然な強い反射光などについては、aiLightBlockerを用いて細かいブロッキングを行いました。また、不自然な陰影も、補助ライトで照明調整を行いました。</p>
<div class="grid c2">
  ${ba('yoake-ichiba-23.png', 'yoake-ichiba-24.png')}
  ${ba('yoake-ichiba-25.png', 'yoake-ichiba-26.png')}
  ${ba('yoake-ichiba-29.png', 'yoake-ichiba-30.webp')}
  ${ba('yoake-ichiba-27.png', 'yoake-ichiba-28.png')}
</div>
<h4>ライティングプロセス：</h4>
<div class="flow">
  ${['yoake-ichiba-32.png', 'yoake-ichiba-31.webp', 'yoake-ichiba-33.webp', 'yoake-ichiba-34.webp', 'yoake-ichiba-36.webp', 'yoake-ichiba-35.webp', 'yoake-ichiba-37.webp', 'yoake-ichiba-38.webp']
    .map((f, i) => `<div class="step">${fig(f, '', 'ライティングプロセス ' + (i + 1))}<span class="num">${i + 1}</span></div>`).join('')}
</div>
${fig('yoake-ichiba-01.webp', '完成', '夜明け市場 完成画像')}

<h3>レンダリング</h3>
<p>「記憶や夢の中にありそうな歪んだレトロ世界」のような架空のノスタルジーと夢幻的な空気感を演出するために、Arnoldカメラの魚眼設定で歪みを出し、そしてaiAtmosphericVolumeを用いてフォグ効果を作りました。</p>
`});

/* ---------- Psychederhythm ---------- */
WORKS.push({
  id: 'psychederhythm', title: 'Psychederhythm', tagline: '圧倒的な「細かさ」目指して',
  tags: ['モデリング'], cover: 'psychederhythm-01.jpg', hero: 'psychederhythm-01.jpg',
  tools: ['maya', 'painter'],
  meta: [['制作時間', '15時間'], ['ポリゴン数', '728157']],
  body: `
<p class="lead">劇場版総集編「ガールズバンドクライ」を鑑賞した後、作品登場人物「河原木桃香」が使用しているPsychederhythmのギターを超高精度で再現してみました。総ポリゴン数70万超えのハイポリモデルで、どの角度からクローズアップしても破綻しない高精度を目指しました。</p>

<h3>リファレンス集め</h3>
<p>画像だけでなく、現実のPsychederhythmやフィギュア写真も参考にしました</p>
${grid(['psychederhythm-02.webp', 'psychederhythm-03.webp', 'psychederhythm-04.jpeg', 'psychederhythm-05.jpg'], 4, true)}

<h3>モデリング</h3>
${grid(['psychederhythm-07.webp', 'psychederhythm-06.webp'], 2)}
${row(`<p>隅々までこだわって、トポロジーにも注意しつつモデリングしました。UV展開についても、UDIM 2枚を使って、高画質なテクスチャを目指しました。</p>`, fig('psychederhythm-08.webp'), 'narrow')}
<h4>クローズアップ</h4>
${grid(['psychederhythm-10.webp', 'psychederhythm-12.webp', 'psychederhythm-09.png', 'psychederhythm-13.webp'], 2)}
${fig('psychederhythm-11.png')}

<h3>テクスチャ</h3>
<p>テクスチャリングはSubstance Painterで行いました。色や材質などはアニメと実物を考察し、両方の特徴をバランスよく取り入れて決定しました。</p>
${panel('ここがポイント！！', `<h4 style="margin-top:4px">質感の再現</h4><p>Substance Painterのマスク機能を巧妙に組み合わせることで、質感の再現を試みました</p>
<div class="grid c2">
  <div>${fig('psychederhythm-21.jpg')}<p class="note" style="text-align:center;margin:0">↓</p>${fig('psychederhythm-14.webp')}${fig('psychederhythm-15.png', 'ベースカラーを自作し、紋様だけSubstance搭載のテクスチャアセットをマスク(wood_roughレイヤー)として使用しました')}</div>
  <div>${fig('psychederhythm-22.jpg')}<p class="note" style="text-align:center;margin:0">↓</p>${fig('psychederhythm-16.webp')}${fig('psychederhythm-17.png', 'Cloudフィルレイヤーとコントラストの調整で、色ムラを表現しました')}</div>
</div>`)}
`});

/* ---------- ふみきりと鳥居 ---------- */
WORKS.push({
  id: 'fumikiri', title: 'ふみきりと鳥居', tagline: '幻想的・エーテル的なビジュアルを目指して',
  tags: ['CG背景'], cover: 'fumikiri-01.webp', hero: 'fumikiri-01.webp',
  tools: ['maya', 'unreal', 'painter', 'blender', 'speedtree', 'clipstudio'],
  meta: [['制作時間', '65時間'], ['ポリゴン数', '117504\n(植物除く）']],
  body: `
<p class="lead">本作品は、埼玉県白岡市JR宇都宮線上にある「宮道踏切」をベースにしたCG背景作品です。最初は「心霊スポット紹介」としてネットで見かけたのですが、「鳥居と鉄道」という神秘的な雰囲気と構図に魅力を感じ、「CGを用いてこのワンシーンの神秘感と美しさをシネマティックに演出できるのではないか」と考え、制作に取り組みました。</p>
<p>シーンの神秘感を維持しながら、エーテル的で、幻想的なセミリアルビジュアルを意識して制作しました。対比色である赤と青のライティングを組み合わせた構図で、画面の色温度を上げ、霊妙でファンタジックな空間を演出しつつ、主役である鳥居をホットスポットとしてその存在感を強めました。フォグエフェクトは青ライトの拡散を制御し、画面全体のカラーグレーディングを安定させ、神社に神秘感と重厚感を加味しました。</p>

<h3>リファレンス集め</h3>
${grid(['fumikiri-03.jpeg', 'fumikiri-02.jpeg', 'fumikiri-04.webp'], 3, true)}
<p>作品の説得力を向上させるために、宮道踏切をはじめとする全国各地の踏切の参考画像を集め、踏切の構造などを徹底的に考察しました</p>

<h3>モデリング</h3>
${row(fig('fumikiri-05.webp'), `<p>Mayaでのワイヤーフレームです。植物（SpeedtreeとQuixel Megascan）と鉄道のバラスト（Blender Geometry Nodes）は別のソフトで制作したためMayaでのモデルに含まれていません。</p>`)}
${panel('ここがポイント！！①', `<h4 style="margin-top:4px">人工物（電柱）の作り込み</h4>${row(`<p>電柱のモデルをパイプ一本、ネジ一個まで丁寧にモデリングし、情報量を持たせました。同時にトポロジーも考慮し、見た目だけでなく、メッシュとしての正確さも目指しました</p>`, fig('fumikiri-06.png'), 'narrow')}`)}
${fig('fumikiri-08.webp')}
${row(fig('fumikiri-07.webp'), `<p>鉄道バラストの不規則性を鑑み、ランダム性を持つプロシージャー生成が適していると判断し、Blender Geometry Nodesを採用しました。Geometry Nodesを使うことにより、バラストのバリエーションを素早く作成することができました。</p>`)}
${panel('ここがポイント！！②', `${grid(['fumikiri-09.webp', 'fumikiri-10.webp'], 2)}<p>ランダム性を持つvoronoi textureを使ってメッシュを変形させ、そしてrandom valueを使ってバラストのインスタンスを配置しており、バラストの形にも位置にも、ランダム性を持たせました。</p>`)}
${row(`<p>一部の樹木モデリングはSpeedtreeを採用しました。樹木を全てQuixel Megascansで取得する考えもありましたが、バリエーションを持ちながらもビジュアル的に違和感のないアセットはなかなか確保できないため、樹木の多様性と作業効率のバランスを考慮し、MegascansとSpeedtreeを併用するワークフローを採用しました。</p>`, fig('fumikiri-11.webp'))}

<h3>UV展開とテクスチャ</h3>
${row(fig('fumikiri-13.webp'), `<p>15枚の UDIMs を使用し、圧倒的な高画質を目指しました。UVの歪みやシームの切れ目にも注意しながら、丁寧にUV展開を行いました。一部形状が規則的な物体については自動展開を使い、効率化を図りました。</p>`)}
${row(`<p>アセットをAdobe Substance 3D Painterにインポートし、特にリアル感のある自然風化や汚れに心がけてテクスチャリングをしました。（看板はUE5で処理した）。</p>`, fig('fumikiri-12.webp'))}
${panel('ここがポイント！！③', `<h4 style="margin-top:4px">テクスチャアセットのカスタム化</h4>${row(`<p>地面のテクスチャは現実の写真（フリー画像アセット）を活用しましたが、最初は十数枚の画像でテストしても、作品のビジュアルに合う画像が見つかりませんでした。最終的にアセットを右のように複雑な加工を施し、作品全体のビジュアルに溶け込ませるよう工夫しました。</p>`, fig('fumikiri-14.png', '地面テクスチャのレイヤー<br>あとでも参照・修正しやすいよう、各レイヤーが適切に命名されています'), 'narrow')}`)}

<h3>レイアウトとライティング</h3>
${row(`${fig('fumikiri-16.webp')}<div class="labels"><span>明</span><span>暗</span></div>`, `<p>Unreal Engine 5でMaya（Substance Painter）、SpeedtreeとMegascansのアセットが合流します。ここでレイアウトとライティングが行われました。</p>`)}
<p>図で示されているように、ライティングにより明暗の対比が作られており、鑑賞者の視線を中央にある鳥居に誘導します。赤みを帯びたライティングは鳥居の神秘感を加味しました。</p>

<h3>ポストプロセス（等加工）</h3>
${fig('fumikiri-01.webp')}
<div class="labels"><span>Megascansの岩に置き換え、より説得力のある地面にしました</span><span>Geometry Nodesによるバラスト</span><span>Foliageでランダム配置される草</span><span>Non-visible mesh による影輪郭線の修正</span><span>レンズフレアの追加</span></div>
<p>図で示されているように、最終的な加工で作品の完成度を大きく向上させました。図示に加え、画面全体にかけたポストプロセス効果は：</p>
<p>１）フォグを活用し画面に青みをつけることで、真ん中にある赤い鳥居をさらに強調しつつ、シーンをよりシネマティック、そしてファンタジックに演出できました<br>２）カラーグレーディングで画面全体の色を安定させました</p>
`});

/* ---------- スピードシーンメイキング ---------- */
const speedItem = (imgs, head, toolKeys, text, extra = '') => row(
  imgs.length > 1 ? grid(imgs, 2) : fig(imgs[0]),
  `<p class="sub-label" style="margin-bottom:6px">${head}</p>${icons(toolKeys)}<p style="margin-top:12px">${text}</p>${extra}`);
WORKS.push({
  id: 'speed', title: 'スピードシーンメイキング・モデリング', tagline: 'スピードも、クオリティも',
  tags: ['CG背景', 'モデリング'], cover: 'speed-scene-making-04.png', hero: 'speed-scene-making-02.webp',
  tools: ['blender', 'ae', 'vicon', 'maya', 'painter'],
  meta: [], compact: false,
  body: `
<p class="lead">素早く、効率高く高品質のCG背景を制作する練習も行っています。</p>
${speedItem(['speed-scene-making-01.webp'], 'Blender Nation 掲載！ ／ 制作時間：7時間', ['blender', 'ae'], 'リミナルスペースPOVホラー映像です。簡素なモデルでも、After Effectsを用いた合成処理でリッチに見せるようにしました。', links([['YOUTUBE', 'https://www.youtube.com/watch?v=ozqUhJ1HvUM']]))}
${speedItem(['speed-scene-making-02.webp'], '制作時間：9時間', ['blender'], '「夕暮れのオフィス」をモチーフとするアニメ調のCG背景です。パーティクル効果、ライティングとフォグでシネマティックな空気感を演出し、ジオメトリノードでアセットを効率よく配置した。')}
${speedItem(['speed-scene-making-03.webp'], '制作時間：10時間', ['blender'], 'アニメ調の夜の街を制作しました。近景と遠景、見える度合い、ライティング関係を考慮し、モデルディティールの細かさを決め、無駄なポリゴンを省略し、アセット制作時間を短縮させました。またカラーグレーディングで、アニメらしい雰囲気を演出しました。')}
${speedItem(['speed-scene-making-04.png'], 'Blender Nation 掲載！ ／ 制作時間：14時間', ['blender', 'vicon'], 'ジオメトリノードとシェーダーエディタを用いて、完全プロシージャル都市夜景を制作しました。')}
${speedItem(['speed-scene-making-05.png', 'speed-scene-making-06.webp'], '制作時間：５時間', ['maya', 'painter'], 'フォトリアルなハイポリ天秤モデルです。カーブ機能、MASHネットワークを生かして、モデルを効率よく制作しました。')}
${speedItem(['speed-scene-making-07.png'], '制作時間：3時間', ['maya'], 'とある魔術の禁書目録に登場したクローチェディピエトロのモデルです。カラーグレーディングでの雰囲気演出を意識しました。')}
`});
