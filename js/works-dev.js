/* =========================================================
   開発系の作品（PDF ポートフォリオ ＋ Markdown）
   ========================================================= */

/* ---------- ゲーム開発（PDF） ---------- */
WORKS.push({
  id: 'programming', title: 'ゲーム開発', tagline: 'プログラミングを制作に活かして',
  tags: ['ゲーム'], cover: 'programming-07.webp', hero: 'programming-07.webp',
  tools: ['csharp', 'unity'],
  meta: [],
  body: `
${links([['GitHub リンク', 'https://github.com/shinonome-MiDUki']])}

<h3>ゲームソフト</h3>
<h4>Rainbow Soundrop</h4>
${row(`<p>学内ゲームジャムで三日間で開発した、「声」で操作するゲームです。</p><p><strong>担当</strong>：リアルタイム音声解析と一部UIプログラミング</p><p><strong>工夫点</strong>：パフォーマンスを損なわずにリアルタイムでフーリエ解析を行うために、フーリエ解析自体をRust言語で実装し、Cargoでdll化してUnity C#からPInvoke経由で呼び出しています</p>`, fig('programming-07.webp'))}
<h4>みむかゥわUNU</h4>
${row(`<p>今年前半ネットで流行っていたボカロイド曲「みむかゥわナイストライ」をベースにした、個人制作の二次創作ゲームです。「初音ミク」とウノ対戦できます。</p>`, fig('programming-08.webp'), 'rev')}
<hr class="sep" style="margin:2em 0">
${row(`<p>学内ゲームジャムで三日間で開発した、「因習村の祠を破壊して、お墓を掃除して脱出しよう」というコンセプトのリズムゲームです。</p><p><strong>担当</strong>：プログラミング全て</p><p><strong>工夫点</strong>：リズムゲームにおいて画面と音声の同期とフレーム最適化が極めて重要であり、時間計算と毎フレームのヒット条件判定の最適化を意識しました。</p>`, fig('programming-09.webp'))}
`});

/* ---------- Maya AutoScriptingRecorder（PDF） ---------- */
const ASR_CODE = {
start: String.raw`
def start_record_console(self):
    self.tempdir = tempfile.mkdtemp() #テンポラリディレクトリ作成
    self.path = os.path.join(self.tempdir, "hfn_temp.txt") #テンポラリファイルパス作成
    with open(self.path, "w", encoding="utf-8") as f: #テンポラリファイル作成
        pass
    self.ui.recordng_label.setText("Recording Action ...")
    cmds.scriptEditorInfo(hfn=self.path, wh=True) #Mayaのスクリプトエディタの履歴をファイルに書き出し開始`,
run: String.raw`
def run_script(self):
    data_storage_path = cmds.getAttr("autoscripting_node.autoscripting_data") #データ保存パス取得
    （[省略]・・・スクリプトパスをデータ保存ファイルに基づいて作成）
    if not os.path.exists(selected_script_path): #スクリプトパス存在確認
        self.ui.run_error_label.setText("Script does not exist")
        return
    if selected_script_dir not in sys.path: #スクリプトディレクトリがsys.pathに存在しない場合追加
        sys.path.insert(0,selected_script_dir)
    module_name = selected_script
    try:
        if module_name in sys.modules:
            del sys.modules[module_name] #強制再インポート
        module = importlib.import_module(self.script_name)
        module.main()
    （・・・エラー処理）`,
process: String.raw`
def process_mel_commands_on_console(self):
    self.ui.mel_command_capture_list.clear() #リストクリア
    mel_records = [] #MELコマンド格納用リスト
    if not os.path.exists(self.path):
        print("File does not exist")
        return
    with open(self.path, "r", encoding="utf-8") as read_mel_record: #MELコマンド読み込み
        mel_record_raw = read_mel_record.readlines()
    for mel_record in mel_record_raw: #メルコマンド処理
        if mel_record.startswith("import"):
            break #import文以降無視(実行されたこのツールのスクリプトも記録されているため)
        elif mel_record.startswith("select"):
            continue #selectコマンドは無視(Mayaではselectの誤操作は多い・また選択はend_recordingの直前の選択に準拠しているため)
        else:
            mel_records.append(mel_record.strip("\n"))
    self.ui.mel_command_capture_list.addItems(mel_records) #MELコマンドをセット`,
generate: String.raw`
if generated_nodes: #生成されたノードがある場合、MELコマンド内のノード名を置換
    i = 0
    while i < len(generated_nodes):
        generated_node = generated_nodes[i]
        if generated_node in mel_command:
            mel_command = mel_command.replace(generated_node, "{new_node_" + str(i) + "[0]}") #変数に置換
        i += 1
if self.operating_mesh in mel_command: #操作対象メッシュ名を変数に置換
    mel_command = mel_command.replace(self.operating_mesh, "{" + "obj}")
if "\"" in mel_command: #ダブルクオーテーションが含まれる場合、エスケープ処理
    mel_command = mel_command.replace("\"", "\\\"")
python_command = f"mel.eval(f\"{mel_command}\")" #MELコマンドをPythonコードに変換
python_script_ls.append(python_command)`,
update: String.raw`
selected_line = self.ui.mel_command_capture_list.selectedItems() #選択行取得
selected_line[0].setText(self.ui.edit_mel_input_box.text()) #選択行更新
selected_line_text = str(selected_line[0].text()) #選択行テキスト取得
self.ui.set_to_variable_dropbox.clear()
self.ui.set_to_variable_dropbox.addItems([str(component) for component in selected_line_text.rstrip(";").split(" ")]) #変数化部分選択ドロップダウンリスト更新`,
addvar: String.raw`
def add_to_variable(self):
    （・・・選択されたMELコマンドラインを取得）
    variable_name = self.ui.variable_name_input_box.text() #ユーザの自作変数名取得
    （・・・既存変数名禁止処理）
    self.variable_original_value_dict[variable_name] = selected_line_text #deleteできるように変数の元の値を保存
    selected_variable = self.ui.set_to_variable_dropbox.currentText() #ユーザが選択した変数化するMELコマンドの部分を取得
    selected_variable_index = self.ui.set_to_variable_dropbox.currentIndex() #ユーザが選択した変数化するMELコマンドの部分のインデックスを取得
    if not re.match(r"[a-zA-Z_][a-zA-Z0-9_]*$", variable_name): #変数名が空白または不適切な場合
        self.ui.addvar_warning_label.setText("Invalid variable name")
        return
    if selected_line_index not in self.variable_of_line_record_dict:
        self.variable_of_line_record_dict[selected_line_index] = []

    self.variable_of_line_record_dict[selected_line_index].append(variable_name) #MELコマンドラインとそこに設定された変数名を記録

    if re.fullmatch(r"-?\d+", selected_variable): #整数判定
        var_type = "int"
        selected_line_component_list[selected_variable_index] = "{" + str(variable_name) + "}"
    （・・・同じアプローチで浮動小数点と文字列型を判定）
    new_selected_line = " ".join(selected_line_component_list) + ";" #選択行コンポーネントリストを結合して新しい選択行テキスト作成
    selected_line[0].setText(new_selected_line) #MELディスプレイ更新
    self.variable_name_dict[variable_name] = var_type #変数名と型を辞書に保存
    （・・・UI処理）`,
iter: String.raw`
def set_iteration(self):
    calculation_operator = self.ui.calculation_operator_dropdown.currentText() #演算子取得
    selected_variable_name = self.ui.variables_list_list.selectedItems()[0].text() #変数名取得
    try:
        init_value = float(self.ui.init_value_input_box.text()) #初期値取得
        if self.ui.allow_python_expression_checkbox.isChecked(): #Python式として扱う場合かどうか
            iteration_const = self.ui.iteration_const_input_box.text()
        else:
            iteration_const = float(self.ui.iteration_const_input_box.text())
        self.ui.iteration_warning_label.setText("")
    except ValueError: #数値じゃない場合エラーメッセージを表示
        self.ui.iteration_warning_label.setText("Only numeric value allowed")
        return
    iteration_expression = f"{init_value} + (i {calculation_operator} {iteration_const})" #イテレーション式作成
    self.variable_iteration_dict[selected_variable_name] = iteration_expression #辞書に保存
    （・・・UI処理）`
};
const box = (n, l, t, w, h) => `<span class="box" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%"><b>${n}</b></span>`;
WORKS.push({
  id: 'asr', title: 'Maya AutoScriptingRecorder', tagline: 'ツールを作るツール',
  tags: ['ツール開発'], cover: 'maya-autoscriptingrecorder-01.webp', hero: 'maya-autoscriptingrecorder-01.webp',
  tools: ['maya', 'python', 'qt'],
  meta: [['制作時間', '29時間'], ['使用ライブラリ', 'maya.cmds\nPySide6']],
  body: `
${links([['GitHub', 'https://github.com/shinonome-MiDUki/Maya-AutoScriptingRecorder/tree/main', 'shinonome-MiDUki/Maya-AutoScriptingRecorder']])}
<h3>開発動機</h3>
<p>Mayaでは繰り返し（Gキー）やDuplicate Specialなど、繰り返し作業のための機能が多く標準搭載されています。しかし、これらの機能には、さまざまな制約があります：</p>
<ul>
<li>Gキーは直前の動作しか繰り返すことができず、一連の動作を繰り返して行うことはできない</li>
<li>Gキーでは、全く同じく直前の動作を繰り返すことしかできず、パラメータを調整することはできない</li>
<li>Duplicate Specialでは、単純な計算でバリエーションを作ることしかできず、しかも対象はメッシュのトランスフォームのみである</li>
<li>動作を保存し、再利用することはできない</li>
</ul>
<p>これらの制約を解決すべく、本ツールの開発に取り組みました。</p>

<h3>解決方針</h3>
<p>「連続動作を再現する」と言えば、まず思いついたのは普段のCG作業でもよく利用しているスクリプトエディタのログ記録です。「Mayaでは、エディタ上で実行された動作に対応するMELコードがすべてログに記録しているから、記録されたMELを、異なる物体に再利用できるスクリプトに変換できるツールがあれば、標準繰り返しツールの制約を解決できるのではないか」という発想は、本ツールの基本となる仕組みです。</p>

<h3>GUI設計</h3>
${row(`<p>本ツールの仕組みはかなり複雑ですので、ユーザ体験を考慮した使いやすいツールにするためには、GUIデザインが複雑になり、maya.cmdsやMELのUI作成機能だけでは対応できないと判断しました。そのため、本ツールのGUIはQt Designerで作成し、PySide6でプログラミングされました。</p>`, fig('maya-autoscriptingrecorder-02.webp'))}

<h3>機能紹介</h3>
<div class="annot-cols"><span>A 動作記録・再生</span><span>B スクリプトエディタ</span><span>C 変数エディタ</span></div>
<div class="annot">
  <img src="${A('maya-autoscriptingrecorder-01.webp')}" alt="AutoScriptingRecorder の画面と機能番号" loading="lazy">
  ${box('1', 1, 2, 25, 16)}${box('2', 1, 22, 25, 30)}${box('3', 28, 1, 40, 52)}${box('4', 28, 55, 40, 43)}${box('5', 69, 1, 30, 11)}${box('6', 69, 14, 30, 56)}${box('7', 69, 72, 30, 26)}
</div>

<h3>A 動作記録・再生</h3>
<p>ここで、ユーザーはエディタ上の動作を記録したり、記録した動作を選択中のオブジェクトに対して実行したりすることができます。</p>
<h4>① アクションレコーダー</h4>
<p>Start Recordボタンを押すと、そこから行われた動作はすべてキャプチャー（レコーディング）されます。End Recordボタンを押すと、レコーディングを終了できます。</p>
<h4>② スクリプトシェルフ</h4>
<p>このMayaAutoScriptingRecorderで作成し保存したスクリプトの一覧から、実行したいスクリプトを選択し、ワンクリックで現在エディタで選択中のオブジェクトに対し実行できます。また、スクリプトシェルフからスクリプトの削除・編集もできます。</p>
${fold('関連コードスニペット（start_record_console関数より）', code('start_record_console', ASR_CODE.start))}
${fold('関連コードスニペット（run_script関数より）', code('run_script', ASR_CODE.run))}

<h3>B スクリプトエディタ</h3>
<p>ここでは、キャプチャーされたMELコマンドと生成されたPythonスクリプトが表示されます。ユーザはここで、カスタムしたいMELコマンドを選択したり、生成されたPythonスクリプトを直接編集したりすることができます。</p>
<h4>③ MELディスプレイ</h4>
<p>キャプチャされたMELコマンドがここで表示されます。コマンドをクリックしたら、右の変数エディタ（図の緑のCエリア）が展開されます。ユーザは選択したMELコマンドに対してさまざまなカスタム化ができます。また、UIを生成するかどうかを選択することも可能です。</p>
<h4>④ Pythonエディタ</h4>
<p>MELディスプレイのGenerate Scriptボタンを押すと、変数エディタなどでの設定に基づいてPythonスクリプトが生成されます。ここで、ユーザーはPythonを直接編集したり、自分のスクリプトシェルフに保存・登録したりすることができます。</p>
${fold('関連コードスニペット（process_mel_command_on_console関数より）', code('process_mel_commands_on_console', ASR_CODE.process))}
<p class="note">＊＊このツールで使われているコード生成ロジックは複雑で、コードの分量も大きいですので、ここではコアの一部分のみ取り上げます。気になる方はソースコード第348~487行をご参照いただけたら幸いです</p>
${fold('関連コードスニペット（generate_python_fucntion関数より抜粋）', code('generate_python_fucntion', ASR_CODE.generate))}

<h3>C 変数エディタ</h3>
<p>これは本ツールの最も独特な機能です。ユーザはキャプチャされたMELコマンドの任意部分を変数化し、そして生成されたPythonツールのUIから調整できます。さらに、MELコマンドの任意数値部分をランダム化したり、選択順序に基づいてバリエーションをつけたり（イテレーション）することも可能です。これにより、このツールは単なる「動作を複製するツール」だけでなく、より汎用的な「ツールを生み出せるツール」へと進化します。ノンプログラマーのアーティストの方もこのツールを使えば、テクニカルアーティストやエンジニアなどを経由せずに、必要なツールを自力で必要な時その場でノーコード作成することができます。</p>
<h4>⑤MELエディタ</h4>
<p>MELディスプレイで選択したMELコマンドを編集できます。</p>
${fold('関連コードスニペット（update_mel関数より抜粋）', code('update_mel', ASR_CODE.update))}
<h4>⑥変数設定</h4>
<p>ここで、ユーザはドロップダウンリストから選択したMELコマンドの任意部分を変数化し、命名することができます。ここで変数化された部分については、後ほどのPythonスクリプト生成でUIもつけられます。さらに、variable listから変数を選択し、Randomize Variableボタンを押すと、in rangeで設定された範囲で当該変数がランダム化されます。この機能は自然物の造形や散らかしの表現などに大変重宝しています。また、重複変数名などが設定されたとき、エラーメッセージが赤文字で表示されるなど、UI面でも工夫しました。</p>
${fold('関連コードスニペット（add_to_variable関数より抜粋）', code('add_to_variable', ASR_CODE.addvar))}
<h4>⑦イテレーション設定</h4>
<p>Add iterationチェックボックスにチェックをつけると展開されます。ここでは、ユーザは自分が設定した任意の数値変数に対して、イテレーション効果（複数選択の場合、選択順序によって各オブジェクトが設定された規則通りに変化します）をつけることができます。initial valueは当該変数最初の値（選択された最初のオブジェクトの場合の値）を設定することができ、その下ではイテレーションの数式を設定できます（ドロップボックスで演算子、インプットボックスで数字）。例えば、変数xscaleに対し、initial valueを1、数式をindex * 0.2に設定したら、各オブジェクトに対するxscaleの値は1+index*0.2となります。さらに、Allow Python Expressionを有効にすると、インプットボックスに入力された内容はPythonコードとして評価され、より高度なバリエーション表現をローコードで実現できます。</p>
<p class="note">＊＊ここではイテレーション式の生成のみ掲載しています。その応用については、前記と同様にソースコードの第348~487行をご参照ください</p>
${fold('関連コードスニペット（set_iteration関数より）', code('set_iteration', ASR_CODE.iter))}
`});

/* ---------- GN2Maya ---------- */
WORKS.push({
  id: 'gn2maya', title: 'GN2Maya', tagline: 'MayaからBlender Geometry Nodeを操る',
  tags: ['ツール開発'], cover: 'gn2maya-01.jpg', hero: 'gn2maya-01.jpg',
  tools: ['maya', 'blender', 'python', 'qt'],
  meta: [['制作時間', '19時間'], ['ツール・技術', 'PySide6\nBlender\nMaya（OpenMaya2.0, cmds）\nnumpy'], ['AI利用', 'numpyプログラミング支援\n一部三次元座標処理\nBlender側のUIプログラミング補助']],
  body: `
${links([['リポジトリ', 'https://github.com/shinonome-MiDUki/GN2Maya', 'GN2Maya']])}

<h3>背景</h3>
<p>BlenderのGeometry Nodesを用いたプロシージャルモデリングを活用したいものの、制作自体はMayaで行うため、書き出しに手間がかかり、プロシージャル生成の<strong>「リアルタイム性」という大きなメリット</strong>も失われていました。</p>
<p>そこで、Houdini EngineのBlender版のような、<strong>Blenderで制作したGeometry NodesアセットをMayaから直接扱えるツール</strong>を開発しました。</p>

<h3>操作感</h3>
<h4>Blender側</h4>
${grid([['gn2maya-05.jpg', '<b>ステップ1</b>：通常通りにGeometry Nodesを配置'], ['gn2maya-06.jpg', '<b>ステップ2</b>：Mayaに開示したいパラメータを右クリックして、コンテキストメニューから登録画面を開く']])}
<h4>Maya側</h4>
${grid([['gn2maya-03.jpg', '<b>ステップ1</b>：Blenderファイルをドラッグ＆ドロップ、またはファイルからブラウズ'], ['gn2maya-04.jpg', '<b>ステップ2</b>：使いたいアセットを選択して、パラメータを調整']])}
${fig('gn2maya-02.gif', 'Maya上のスライダでBlenderのGeometry Nodesのパラメータを調整する様子')}

<h3>仕組み</h3>
<h4>メモリ上でのメッシュの受け渡し</h4>
<p>ファイル経由でデータを渡し合う場合、IOがボトルネックとなり、リアルタイムでパラメータを調整し、メッシュを確認することはできません。</p>
<p>そのため、メッシュの本質は<strong>「三次元の点座標とインデックスの集合」</strong>であることを利用し、Blenderのbpy APIのスタンドアロンライブラリをMayaのPythonから呼び出すことで、<strong>三次元データのままメモリ上でデータを渡し合う</strong>ようにしました。</p>
<h4>パラメータの連携</h4>
<p>Blenderで登録されたパラメータはJSON形式で記録され、Maya側に開示されます。Maya側からは、スライダ操作でそのままBlenderのGeometry Nodesを調整できます。</p>

<h3>制約</h3>
<h4>Input Nodeへの対応</h4>
<p>Blender Geometry Nodesでは、慣習上<strong>Input Nodeによく調整されるパラメータを集約させる</strong>ことも多いので、これに合わせてツールを改善していきたいと考えています。</p>
<h4>バージョンと依存性の要件</h4>
<p>Blenderのbpyも、Mayaのcmds/OpenMaya2.0も巨大なC++バインディングライブラリなので、それらを<strong>同じPythonプロセスで実行するためには、バージョン要件や依存性の要件が厳しく</strong>なります。</p>
<p>両方最新バージョンならVFX Platformなどの標準規格に合わせていることも多いため、現在は想定通りに動作していますが、<strong>長時間作業での安定性とバージョンアップへの耐性は要検証</strong>です。</p>
<h4>メッシュの再構築</h4>
<p>現在は毎回メッシュを再構築しています。テストでは<strong>9万ポリゴン</strong>まで扱っており、重大なパフォーマンス問題はありませんでした。</p>
<p>今後は、トポロジーが変わっていない場合、メッシュを再構築せず<strong>既存メッシュの頂点移動で対応する</strong>ことで、さらなるパフォーマンス改善を図りたいと考えています。</p>
`});

/* ---------- Mayaミニツール（PDF） ---------- */
const HOTKEY_CODE = {
create: String.raw`
list = cmds.ls(selection=True)
if list:
    translate = cmds.xform(list[0], query=True, translation=True, worldSpace=True) #選択したオブジェクトのワールド座標を取得
    cmds.polyCube() #ポリゴンキューブを作成
    cmds.move(translate[0], translate[1], translate[2]) #キューブを選択したオブジェクトの位置に移動
    cmds.scale(3, 3, 3, absolute = True) #キューブを3倍に拡大
else:
    print("no selection")
    pass`,
camera: String.raw`
def camera_selection():
    current_state = cmds.selectPref(query=True, useDepth=True) #現在の選択設定(camera-based selection)を取得
    new_state = not current_state #設定を反転
    cmds.selectPref(useDepth=new_state) #新しい設定を適用

camera_selection()`,
center: String.raw`
def move_to_center():
    try:
        vtxs = cmds.ls(selection=True, flatten=True) #三点を選択
        pos_1 = cmds.xform(vtxs[0], query=True, translation=True, worldSpace=True) #一番目の頂点のワールド座標を取得
        pos_2 = cmds.xform(vtxs[1], query=True, translation=True, worldSpace=True) #二番目の頂点のワールド座標を取得

        new_x = (pos_1[0] + pos_2[0]) / 2
        new_y = (pos_1[1] + pos_2[1]) / 2
        new_z = (pos_1[2] + pos_2[2]) / 2 #二点の中間座標を計算

        target_mesh = vtxs[-1].split(".vtx")[0] #三点目が従属するメッシュを取得
        cmds.select(target_mesh) #メッシュを選択
        cmds.move(new_x, new_y, new_z) #メッシュを中間座標に移動
        return
    except:
        print("error: please select two vertices and one mesh (or a vertex of the mesh)")
        return

move_to_center()`,
uv: String.raw`
def createuv(camera_name=None):
    objs = cmds.ls(selection=True) #選択オブジェクトを取得

    if not objs:
        print("no object selected") #エラー
        return

    have_uv = False
    for obj in objs:
        uv = cmds.polyUVSet(obj, query=True, allUVSets=True) #UVセットを取得
        if uv:
            cmds.delete(obj, ch=True) #UVセットが存在する場合、履歴を削除
            have_uv = True

    camera_active = mel.eval(f'lookThru -q "{cmds.getPanel(withFocus=True)}";') #アクティブカメラ取得
    cmds.polyProjection(objs, type='planar', ch=False, mapDirection='camera', camera=camera_active) #カメラ投影でUV生成
    cmds.polyNormalizeUV(objs, normalizeType=0) #UV正規化
    print("UV generated")

createuv()`
};
WORKS.push({
  id: 'mayatools', title: 'Mayaミニツール', tagline: 'ストレスフリーな創作日常を',
  tags: ['ツール開発'], cover: null, hero: null,
  tools: ['maya', 'python', 'qt'],
  meta: [['使用ライブラリ', 'maya.cmds\nmaya.mel\nPySide6']],
  body: `
<h2>ホットキースクリプト</h2>
<h3>開発動機</h3>
<p>Mayaでは、日常的に多くの繰り返し作業が行われています。作業自体は極めて複雑なものでなくても、何度も繰り返さなければストレスになることもあります。そのため、Mayaのホットキー設定向けのスクリプトを多数開発しており、通常、エディタで調整しなければならない一連の操作を、ホットキー一つでできるようにしています。ここで、これまで開発してきたホットキー用スクリプトの中から、もっとも汎用性が高く、実際使用頻度も高い四つを紹介したいと思います。</p>

<h3>現在位置でのメッシュ作成</h3>
<p>Mayaの標準では、新規メッシュは原点で作成されますが、大規模なシーンをモデリングする際、毎回原点から今作業している箇所にメッシュを移動させなければならず、手間がかかります。そのため、現在選択しているオブジェクト（メッシュ、頂点、エッジ、面など座標情報を持つものならなんでも良い）の座標にメッシュを新規作成するスクリプトを作成し、ホットキーに割り当てました（Ctrl+Alt+1=キューブ、Ctrl+Alt+2=球体、Ctrl+Alt+3=円柱、Ctrl+Alt+4=平面、のように設定しています）</p>
${fold('ソースコード', code('現在位置でのメッシュ作成', HOTKEY_CODE.create))}

<h3>Camera-based selectionの反転</h3>
<p>CG作業する際、背面を選択するか否かの設定、つまりCamera-based selection設定の切り替えが頻繁に行われています。そのため、毎回UIから「Tool Settings→Camera-based selection」のようにクリックしなくても切り替えられるように、スクリプトを作成し、F1キーに割り当てました。</p>
${fold('ソースコード', code('camera_selection', HOTKEY_CODE.camera))}

<h3>中間点に移動</h3>
<p>モデリングするとき、あるメッシュを二つのオブジェクトの真ん中に配置することが多いですが、標準機能ではなかなか正確にできません（スナップ機能では「何もない所」にスナップできない）。そのため、三つの頂点を選択したら、三つ目に選択した頂点が属しているメッシュを、一つ目と二つ目の頂点の真ん中に移動するスクリプトを作成し、Ctrl+Uに割り当てました。</p>
${fold('ソースコード', code('move_to_center', HOTKEY_CODE.center))}
<p>ユーザ体験への工夫点としては：</p>
<ul>
<li>メッシュではなく頂点を選択の対象にしていますので、巨大な物体にも対応可能です</li>
<li>最後の移動対象については、メッシュそのものではなくメッシュの任意頂点を選択できるようにしていますので、メッシュを選択するためにObject Modeに切り替えなくても良いです（もちろんメッシュを選択しても正常に動作します）</li>
<li>プログラム上では、「一番目・二番目・三番目の頂点」ではなく、「一番目・二番目・最後の頂点」を対象にしており、過剰な選択によるエラーのリスクを抑えています</li>
</ul>

<h3>Camera-based UV作成</h3>
<p>UV展開する際、「デフォルトでついてくるUVを削除→カメラベースUV作成→UV展開」という作業が頻繁に行われていますので、これらの動作を集約したホットキーを作成しました。</p>
${fold('ソースコード', code('createuv', HOTKEY_CODE.uv))}
<p class="note">※このスクリプトは生成AI（Gemini 2）を活用し、わずか10分で作成しました。CG制作でかなり悩まされている部分ですので、素早く有効なスクリプトを作成してくれる生成AIに作業効率化のポテンシャルをすごく感じました。前述のMaya AutoScriptingRecorderに生成AIの技術を組み込んだら、より実用的なツールになるのではないか、という発想にも至りました。</p>

<h2>Unit Modelling Toolkits</h2>
<div class="keep">${row(`<p>標準のコピー機能は直近のコピーしか保存できない問題を解決するために開発したものであり、<strong>同時に複数の選択を保存</strong>し、いつでも呼び出せるMayaツールです。</p>`, fig('pdf/maya-copytool.jpg', '', 'Unit Modelling Toolkits の画面'))}</div>
`});

/* ---------- Oxoria（Markdown） ---------- */
WORKS.push({
  id: 'oxoria', title: 'Oxoria', tagline: 'クリエーターのためのリファレンスコレクションツール',
  tags: ['ツール開発'], cover: 'oxoria_ui.jpg', hero: 'oxoria_ui.jpg', tools: [],
  meta: [['担当箇所', '基本全部（8月25日から外部プルリクエストを受け付けはじめ、後ほどOSSプロジェクトとして発表予定）'], ['AI利用', '一部UIテンプレート作成\nスタイルシート作成\nドキュメント作成支援']],
  body: `
${links([['リポジトリ', 'https://github.com/shinonome-MiDUki/oxoria', 'Oxoria'], ['ドキュメント', 'https://github.com/shinonome-MiDUki/oxoria/blob/main/README.md', 'Oxoria Docs']])}
<p class="lead">PureRef など、既存のリファレンスソフトへの不満足により開発したソフトウェアです。</p>
<p>既存の同類ソフトにない、<strong>リファレンスライブラリ、セマンティック検索、スクリプトによるカスタマイズ、ヘッドレス操作などの機能</strong>が搭載されています。</p>
<div class="keep">${panel('QUICK START', `<p><code>pip install oxoria</code> でクイックスタート</p><p><code>oxoria</code> で起動</p><p><code>oxoria --reset</code> または <code>oxoria -r</code> でリセット</p>`)}</div>

<h3>UI紹介</h3>
${fig('oxoria_ui.jpg', '', 'Oxoria_UI')}
<ol><li>メニューバー</li><li>検索バー</li><li>リファレンスライブラリ</li><li>コマンドエディター</li><li>キャンバス</li></ol>

<h3>リファレンスライブラリ</h3>
<p>ユーザーはリファレンス画像にキャプションをつけて、自分のリファレンスライブラリに登録することができます。</p>
<p>ライブラリに登録されたリファレンスは将来も使うことができます。</p>
<p>もちろん登録せずキャンバスに配置することも可能です。</p>
<p><strong>今後：</strong></p>
<ol>
<li>タグ機能を実装したい</li>
<li>Florence-2 などの軽量な VLM モデルを組み込むことで、キャプションを自動提案できるようにしたい</li>
<li>現在キャンバス拡大縮小は<code>Ctrl + +</code>と<code>Ctrl + *</code>で対応していますが、マウスやタッチパッドで直感的にサイズ変更できるようにしたい</li>
</ol>

<h3>セマンティック検索</h3>
<p>リファレンスライブラリが膨大になってしまっても、欲しいリファレンスを簡単に見つけ出すために、セマンティック検索を実装しています。</p>
<p>例えば、「神」と検索したら、「神社」や「巫女」などのキーワードもヒットされます。</p>
<p><strong>軽量な sentence transformer モデルをもとに、tokenizers、onnxruntime と faiss-cpu を用いて実現しています。</strong></p>
<p>もちろん従来のキーワード検索も使用可能です（difflib.SequenceMatcher を通じて Ratcliff-Obershelp アルゴリズムで実装）。</p>
${panel('工夫点', `<p>当初、モデルサイズ300MB以下、ソフト起動時間4秒以内という制約を課していたので、最適化のため様々な工夫をしました。</p><ol>
<li>paraphrase-multilingual-MiniLM をモデルとして採用しており、元のモデルサイズは480MBもあり、制約を超えてしまったため、optimum.onnxruntime を AVX-512 VNNI 命令セットでモデルの重みを FP32 から INT8 に圧縮し、動的量子化を行った上で、ONNX変換を行うことで<strong>精度を落とさずにモデルサイズを 289MBに抑えました</strong></li>
<li>当初はランタイムで transformers と optimum.onnxruntime を使用しており、AutoTokenizer などの便利な組み込み関数があるものの、ライブラリ自体が巨大なため、起動時間が8秒であり、メモリ使用量も理想的ではなかった。そのため、tokenizers と onnxruntime といったより低レベルで軽量なライブラリに移行し、AutoTokenizer などの効果を自前実装することで、<strong>アプリの起動時間を2秒程度に抑えた。</strong></li></ol>`)}
<p><strong>今後：</strong></p>
<ol><li>開発に使った重いライブラリを配布パッケージから徹底的に排除し、配布物のサイズを減らしたい</li></ol>

<h3>スクリプトによるカスタマイズ</h3>
<p>本ソフトは、UIとバックエンドロジックの分離を徹底しており、UI上の全ての操作は、cmdディレクトリ下にあるクラスの関数に対応する。</p>
<p>AppAPI（アプリ全体に関する操作）、CanvasAPI（キャンバス操作）、ConfigAPI（設定内容の操作）、CvAPI（OpenCV実行基盤）、IoAPI（ファイル操作）、PackageAPI（プラグイン管理と操作）、ResourcesAPI（リファレンスライブラリ操作）、SearchAPI（検索機能へのアクセス）が提供されています。</p>
<p>よって、標準UIを経由せずに、ユーザーは関数を呼び出すことで、自分のワークフローに最適なカスタムスクリプトやカスタムUIを作成することができます。</p>
<p>PackageAPI というクラスも用意されており、<code>__oxoplugin__.py</code> というエントリポイントを定義するだけで、<strong>自分のツールを Oxoria のプラグインとして登録することができます。</strong></p>
<p>Oxoria のソースコードを一行も変更せずに、さまざまな拡張機能が実装可能です。</p>
<p>また、UI要素の見た目や各デフォルトパラメータ値、そしてメニューバーの配置も、全てjsonファイルで管理されており、ユーザーがカスタム化することができます。</p>
<p>さらに、プログラマブル画像処理も実装されており、コンテキストメニューから直接opencvのコードを選択中の画像に対し実行することができます。</p>
<p>これにより、制作したいアートスタイルによって、リファレンスの見た目を柔軟に調整・変更することが可能です。</p>
${panel('工夫点', `<p>プラグイン優先の設計のため、「プログラミングができないと使いづらい」ことになりがちですので、<strong>プログラミング経験のないアーティストやデザイナーも簡単に使用できるように UX面の工夫をしました。</strong></p><ol>
<li>バニラの状態でもスムーズに使えるように、基本的な機能をstd_menu_cmdとしてまとめ、デフォルトのメニューバーから使えるようにするなど、スクリプトを書かなくても使用できるようにしています</li>
<li>インアプリのスクリプト実行環境が整備されており、画面下部にあるコマンドラインでスクリプトを実行することができ、コンソール出力を開くこともできます。また事前に設定画面でコードエディタの実行ファイルパスを登録しておけば、好きなコードエディタを開いてスクリプトを作成することも可能です。「>数字」で前に実行したコードを呼び出したり、「:アルファベット」でショートカットに登録されたスクリプトを実行したりすることもできます。</li>
<li>モノクロ化などの常用の画像処理は、ワンクリックで出せるように標準搭載されています</li>
<li>メニューのAPIリファレンスから、HTMLのドキュメントファイルをブラウザで開くことができ、いつでも参照できるリファレンスを用意しています</li></ol>`)}

<h3>ヘッドレス操作</h3>
<p>アーティストは作品を制作していなくても、普段ネットで「今後参考になりうる」画像を見かけることが多いことから生まれた機能です。</p>
<p>この機能をオンにしたら、メインアプリを閉じても、アプリを起動せずに Ctrl+O キーでスクリーンショットして、そのまま自分のリファレンスライブラリに入れることができます。</p>

<h3>重複検出</h3>
<p>画像の画素に基づくハッシュをライブラリにある各画像に付与しており、同じ画像の重複登録を避けます。</p>
`});

/* ---------- ShellArc（Markdown） ---------- */
WORKS.push({
  id: 'shellarc', title: 'ShellArc', tagline: '105人のセルアニメの制作パイプラインを支える',
  tags: ['パイプライン', 'ツール開発'], cover: 'shellarc_structure.jpg', hero: 'shellarc_structure.jpg', tools: ['python', 'git', 'blender'],
  meta: [['担当箇所', '基盤コードの全部（PyCon JP 2026 を経て外部プルリクエストを受け付けはじめ、プルリクエストのレビューワーも担当しています）']],
  body: `
${links([['リポジトリ', 'https://github.com/QU-miteiken-shelltech/Shell_Arc/tree/shellarc_2026', 'ShellArc'], ['ドキュメント', 'https://github.com/QU-miteiken-shelltech/Shell_Arc/blob/main/README_jpn.md', 'ShellArc Docs'], ['Discord ボットコマンドリファレンス', 'https://qu-miteiken-shelltech.github.io/Shell_Arc/#errcode', 'ShellArc Discord']])}
<p class="lead">ShellArc は、単なるアセット管理アプリではなく、<strong>日本アニメ制作のレイアウト、原画から撮影、編集までの全工程を管理するバックエンドフレームワークライブラリです。</strong></p>
<p><strong>未定研という105人が所属している自主制作アニメーション企画の制作現場を現役で支えているフレームワークです。</strong></p>

<h3>アーキテクチャー</h3>
<div class="keep view-toggle">
  <div class="seg" role="group" aria-label="表示の切り替え">
    <button type="button" class="active" aria-pressed="true" data-view="overview">Overview</button>
    <button type="button" aria-pressed="false" data-view="detail">Detail</button>
  </div>
  <div data-pane="overview">${fig('shellarc_structure.jpg', '', 'ShellArc構成（Overview）')}</div>
  <div data-pane="detail" hidden>${fig('shellarc_architecture.jpg', '', 'ShellArcアーキテクチャ（Detail）')}</div>
</div>

<h3>105人のアニメーション企画の基盤パイプラインとしてのShellArc</h3>
<p>未定研では、去年までDropboxやメガファイル便のリンクの送り合いでデータを管理していましたが、部員数の大幅な増加により、手動管理の破綻が露呈し、データ構造がカオス化し、データフローも破綻しはじめました。</p>
<p>そこでパイプラインの整備とパイプラインツールの開発を提案し、ShellArc の発端となり、同時に部内技術機関である ShellTech も設置しました。</p>
<p>ShellArc の中核である shellarc_core モジュールを中心に、Discord ボットとデスクトップアプリケーションをフロントエンドとして展開しています。また、3Dワークフロー統合のため、ストレージサーバーと直接やりとりできる Blender アドオンを開発し、Blender を出ずにCGファイルのサーバー同期ダウンロード、修正、提出を完結できる作業体験を実現しました。相互上書きを回避するための排他ロック機能もついています。</p>
<div class="grid c3">
  ${fig('shellarc_dc.jpg', 'Discord ボットの使用例')}
  ${fig('shellarc_desktop.jpg', 'ShellArc Desktop アプリの使用例')}
  ${fig('shellarc_blender.jpg', 'ShellArc Blender アドオンの使用例')}
</div>

<h3>Gitを用いた強力なバージョン管理機能とユーザー体験の両立</h3>
<p>shellarc_core の本質は <strong>アニメ制作に特化した特殊なGitサーバーバックエンド</strong> です。</p>
<p>アニメ制作において、過去の修正バージョンを参照したい、または戻したいという状況が多く、また割り振り済みのカット、提出済みのカット、検査済みのカットなどといった、多岐にわたる状態の管理も必要であるため、<strong>Gitの強力なバージョン管理の考え方をアニメ制作のワークフローに転用することで対応しました。</strong></p>
<p>巨大なアセットファイル本体は Cloudflare の R2 ストレージに保存し、サーバー上のGitリポジトリでは Cloudflare R2 でのオブジェクトへのポインタを管理するようにしています。</p>
<p>Gitの操作は、アニメ制作の各工程として再解釈され、一個一個の関数としてラッピングされています。</p>
<p>例えば「作画監督確認」という作業は、「pendingブランチにあるファイルをmainブランチにマージしコミットする」ことになります。</p>
<p>これにより、アーティストはGitを全く意識しなくても、<code>..up</code>（アップロード）、<code>..dl</code>（ダウンロード）、<code>..appr</code>（作監検査）などの直感的な Discord コマンドでシステムをスムーズに利用できます。</p>
${panel('工夫点', `<ol>
<li>アーティストや制作進行などのユーザーに寄り添い、いかに「ユーザーの負担を減らすか」という課題に注力しました。例えば Discord には容量制限があるため、別の大容量ファイルアップロード用ウェブアプリを作る考えもあったが、「別のアプリに移行する」手間を省くために、<strong>Discord から直接署名付き URL を埋め込んだ HTML ファイルを発行できるようにし、ファイルをダウンロードしクリックするだけでブラウザで簡易なアップロードUIが立ち上がるようにしました。</strong></li>
<li>一般ユーザーにとっての使いやすさを維持しつつ、保守者や管理者などがより高度な操作ができるために、<strong>SAPYC（ShellArc Python Binding Command）という内部エクスプレッションシステムを開発し、フロントエンドから安全に ShellArc コアにあるより高度なメソッドを実行することができます。</strong></li></ol>`)}

<h3>四回にわたるリファクタリング</h3>
<p>ShellArc が今の形になるまで、アーティストの使用体験とシステムの保守性を向上させるために、4回のリファクタリングを経験しました。</p>
<ul>
<li><strong>初代</strong>：Streamlit のフロントエンドと Firebase を用いた自作の簡易バージョン管理ロジック → 既存のDiscordワークフローを捨てたくないという要望により二代目へ</li>
<li><strong>二代目</strong>：Discord ボットをフロントエンドに据え、「作品づくり新歓」という「一日でアニメを制作する」自部の新歓イベントで実運用（ドッグフーディング）→ フロントエンドとバックエンドの密結合、そして過度に複雑な依存関係によるコードの保守性と柔軟性の低さが露呈し三代目へ</li>
<li><strong>三代目</strong>：コアロジックを書き直し、階層構造のライブラリ形式を正式的に採用（「フロントエンド＞ビジネスロジック層＞クラウドIO層＞クラウド認証層＞設定層＞例外処理層」の一方向の依存関係）・Dockerの導入 → Firebaseの自作簡易バージョン管理は大規模なプロジェクトにおいて堅牢性に欠けることより四代目へ</li>
<li><strong>四代目</strong>：Gitを用いたコアロジックを正式的に実装 → 本番運用へ</li>
<li><strong>五代目（現在開発中の次期リリース <code>main</code>）</strong>：未定研内製のデータベースエンジン MSK Core をバックエンドとする、リモート作業に対応した分散型統合制作管理ツールを目指す</li>
</ul>

<h3>現場のためのツールを目指して</h3>
<p>現場の役に立つツールを目指して、アニメ制作のワークフローとアーティストの作業を理解し、様々な工夫をしました。</p>
<ol>
<li><strong>柔軟な対応ができるシステム</strong>：変化が多い制作現場に備え、「ツール側のせいでできない」ことをなくすために、ハードコードをなるべく避け、プロジェクトによって変わる設定を独立した設定ファイルで管理し、設定層のコードで処理しています。また、「カットごとに異なるアセット数」、「急遽新しいカットを入れることによるカット番号のずらし」、「他カットの素材の流用」なども標準機能で簡単に可能になっています。</li>
<li><strong>バックエンド独立のライブラリ形式がもたらすフロントエンドの自由度</strong>：バックエンドとフロントエンドが分離されているため、実際の需要に応じて、新しいツールを素早く開発することができます。例えば未定研では、「ローカルで提出された素材を一括ダウンロードしたい」という監督と撮影・編集担当からの要望があり、通常の Discord ボットと全く同じ shellarc_core バックエンドを持つ ShellArc Desktop を開発しました。</li>
</ol>

<h3>クリエーターファーストのアプローチ</h3>
<p>制作管理のツールは、制作の中心であるクリエーターに安心して使ってもらえないと意味ありませんので、クリエーターの使用体験を最優先にしたアプローチを取っています。</p>
<p>「The most profound technologies are those that disappear」という考え方をもとに、クリエーターになるべく新しい認知コストをかけずに、クリエーターの作業体験とチーム全体のワークフロー効率を改善できるツールを目指しています。</p>
<ol>
<li><strong>ヒアリングとフィードバック</strong>：「要望したら対応してもらえる」「意見言っても迷惑ではない」信頼感を育て、常にクリエーターの要望と相談を積極的に受け、早期に形にしてシステムに組み込むことを心がけています。（実際、ローカルでhtmlを開けないモバイルデバイスからでも大容量ファイルをアップロードするための「..iupbig」クラウド一時ホスティング機能、ローカルに一括ダウンロードしたいという要望から生まれたShellArc Desktop、制作進捗によって絵文字をつける機能などは全部運用中でクリエーターの要望から生まれました）</li>
<li><strong>クリエーターのニーズを観察して自主的に取り組む</strong>：クリエーターからの要望を待つだけでなく、チャットや議事録などの制作状況を見て、クリエーターのニーズを見極め、エンジニアの視点から新しい機能を追加したり、操作方法を見直したりするようにしています。（実際、制作進行が簡単に提出を代行したいという要望から生まれた提出代行モード、.clipファイルの解析操作ツール、自動zip化圧縮ツールなどはエンジニア側から追加され、現場で重宝されたものでした）</li>
<li><strong>クリエーターが使い慣れているワークフローとプラットフォームを捨てない</strong>：新しいツールに慣れさせるのではなく、できるだけ既存のワークフローを破壊せずに、新しいシステムを取り付ける考え方に則っています。例えば、未定研での ShellArc フロントエンドは、部内の制作で使ってきた Discord の拡張機能として実装されており、人事管理やスケジュール管理の可視化のために、ずっと使用されてきた Google Sheets とも連携しています。</li>
<li><strong>専門用語の排除</strong>：クリエーターが制作に専念できるように、ShellArc 内部の技術的、専門的な用語をできるだけユーザーに見せないようにしています。例えば ShellArc の例外クラスでは、操作ミス、設定ミスなどを直感的なメッセージとして表示し、想定外のエラーまたはクリエーター側で自力で解消できないエラーなどは、技術班に誘導するようにしています。</li>
<li><strong>かかる手間をなるべくエンジニア側で吸収する</strong>：デスクトップアプリをインストール・セットアップするためのシェルスクリプト、自動アップデートのためのストリーミングロジックなどを実装することで、ツールの導入・利用負担を最小にしています。</li>
</ol>

<h3>ユーザーサポート</h3>
<p>「わからない」ことが作業の妨げにならないように、ユーザーサポートに心がけています</p>
${row(`<h4 style="margin-top:0">1. 生成AI活用</h4><p>RAG技術を活用し、AIテクニカルサポートボットを構築し提供しています</p>`, fig('shellarc_nuru.jpg', '', 'チャットボット'))}
${row(`<h4 style="margin-top:0">2. コマンド生成</h4><p>複雑なSAPYCコマンドを自動生成できる生成器をドキュメントページに埋め込んでいます</p>`, fig('shellarc_sapycgen.jpg', '', 'SAPYC生成器'))}
<h4>3. 専用サポートルーム</h4>
<p>Discordの制作チャンネルに ShellArc のテクニカルサポート専用のチャンネルを作成してあります</p>

<h3>オープンソース化</h3>
<p>ShellArc は未定研発のオープンソースフレームワークですので、運用だけでなく、OSSプロジェクトとしての宣伝にも力を入れています。</p>
<p><strong>7月に開催された日本最大級の Python カンファレンスである PyCon JP で、スプリントリーダープロジェクトとして参加し、初めての外部開発者によるコントリビュートを獲得しました。</strong></p>
<p><strong>11月に開催されたオープンソースカンファレンス山口にも登壇発表をしました。</strong></p>
<p>また、外部からの AI エージェントによるプルリクエストも現れたため、プロジェクトの設計思想を固め、生成AI対応も急いでいます。</p>
`});

/* ---------- ShellArc NEXT（Markdown） ---------- */
const NEXT_SHOTS = [
  ['03', 'タスクマネージャ', '手元のタスクの状態を管理し、提出などを一元管理'],
  ['04', 'ShellArc 拡張モジュールの制作特化のチャットアプリ', 'オープンソースのMatrix をバックエンドに'],
  ['05', 'テーブルジェネレータ', 'GUIからその場に必要なテーブルビューを作成し、テンプレ化する'],
  ['06', 'パッケージツールマネージャ', '各種内製ツールをワンクリックで起動できるハブ'],
  ['07', 'DCCランチャー', 'ワンクリックで正しいバッチでプロジェクトに必要な環境でDCCツールを起動できる'],
  ['08', '設定ファイル作成UI', 'GUIから初期設定などを簡単に作成できるツール']
];
WORKS.push({
  id: 'shellarcnext', title: 'ShellArc NEXT', tagline: '独自のデータ基盤と進行管理モデルで支える次世代制作パイプラインシステム',
  tags: ['パイプライン', 'ツール開発'], cover: 'shellarc-next-01.jpg', hero: 'shellarc-next-01.jpg', tools: ['python', 'qt'],
  meta: [],
  body: `
${links([['リポジトリ', 'https://github.com/QU-miteiken-shelltech/Shell_Arc', 'ShellArc'], ['リポジトリ', 'https://github.com/QU-miteiken-shelltech/Shell_Arc_Railgun_scheduler', 'Railgun Scheduler']])}
<p class="lead">2026年の制作で ShellArc を1年間運用し、得られたフィードバックと現場で観察された需要から生まれた、未定研で現在開発中の<strong>次世代統合制作管理システム</strong>です。</p>
<p>独自開発の、制作管理に特化したデータベースエンジン <strong>Multimedia System Kernel（MSK）</strong>とスケジュール追跡エンジン <strong>Railgun Scheduler</strong> をバックエンドとする統合型制作管理ソフトウェアです。</p>
<p><strong>現在地</strong>：MSKエンジンコア、Railgun Schedulerコア、クライアントUIの枠組みが完成しており、今後は統合、デバッグと機能拡張を進めていく予定です。</p>

<div class="grid c3 shots">${NEXT_SHOTS.map(([n, t, d]) => fig(`shellarc-next-${n}.jpg`, `<b>${t}</b><span>${d}</span>`, t)).join('')}</div>

<h3>アーキテクチャ</h3>
${fig('shellarc-next-01.jpg', '', 'ShellArc NEXT のアーキテクチャ図')}

<h3>AIを考慮した開発ポリシー</h3>
<p>生成AI時代では、誰でもツールを作れるようになります。しかしその一方で、野良ツールの乱発が混乱やセキュリティの問題をもたらすのではないか、という懸念があります。</p>
<p>これに対して ShellArc NEXT が出した答えが、<strong>ソフトウェアを3つのレイヤーに分け、レイヤーごとに人間とAIの役割を定める「AIポリシー」</strong>です。</p>
${panel('レイヤー1', `<h4 style="margin-top:0">ShellArc コア：人間主導</h4>
<p>設計から実装・コーディングまでを人間主導で行います。</p>
<p>AIを使う場合は、人間による厳密なレビューを前提に、定型的・機械的な関数や、入力と結果がはっきり一対一で対応する明瞭な関数に限ります。</p>
<p>UIについては、基本的にレイアウト・配置と実現すべきユーザー体験を人間が実装し、その上のスタイルシートをAIに任せる使い方もします。</p>`)}
${panel('レイヤー2', `<h4 style="margin-top:0">ShellArc 拡張モジュール：人間が設計とレビュー、AIが実装</h4>
<p>ShellArc の配布パッケージに含まれるものの、本体とは極めて疎に連携し、データベースやストレージへの書き込みもなく、仮に不具合が起きても影響範囲が狭いモジュールです。</p>
<p>人間がアーキテクチャを設計し、AIが実装をメインに担当し、人間がセキュリティとプロジェクトとの整合性をレビューします。設計と実装方針は人間がリードしつつ、AIコーディングエージェントを積極的に活用します。</p>
<p>例えばチャットアプリのモジュールでは、ユーザーの認知負担をなるべく減らすため、これまで使ってきた Discord の使用感とUI配置をできるだけ再現することを目指しました。この模倣的な実装はAIがメインで行い、人間は通信の安全性、使用体験の確認、仕様と設計の一貫性の確保などに責任を持つ形で開発を進めました。</p>`)}
${panel('レイヤー3', `<h4 style="margin-top:0">ShellArc パッケージ（動的に追加できるプラグイン）：非エンジニアによるバイブコーディングも推奨</h4>
<p>未定研の「エンジニアリング民主化」の中核です。エンジニア以外がいわゆるバイブコーディングで書いたツールも、幅広く推奨します。</p>
<p>人間がコードを見ない前提で考え、安全性は実行基盤である ShellArc 側がソフトウェアで確保する方針です。具体的には、MCPとスキーマによる制限、システムプロンプト、ランタイムの Podman VM サンドボックス化などです。</p>`)}

<h3>現場の声から生まれた ShellArc NEXT</h3>
<p>今年度の制作中にも、制作後の反省会でも、制作陣から様々なフィードバックをもらいました。これらの現場の声から、ShellArc NEXT が開発されました。</p>
${panel('現場の声', `<h4 style="margin-top:0">制作進行へのサポートが足りない</h4>
<p>ShellArc 2026 は主に制作データを管理するもので、進行管理への対応は進捗表の更新に留まり、プロジェクト全体の進行を統括するには不十分でした。</p>
<h4>ShellArc NEXT の答え：柔軟な進捗データ可視化 + スケジューリング解析 + AI統合</h4>
<p>「感覚ではなく論理で進行を追跡し、論理的な根拠をもつ分析データを制作進行に提供できる」制作管理システムを構築します。</p>
<ul>
<li>GUIで「その場で必要なテーブルビュー」を作れる仕組み</li>
<li>リマインダ、スケジュール相談、進捗分析、人員配分の考慮をAIに手伝ってもらえる基盤</li>
</ul>`)}
${panel('現場の声', `<h4 style="margin-top:0">データの柔軟性が足りない</h4>
<p>最初に定義した進捗表の形に沿って更新することはできましたが、プロジェクトの段階や確認したい事項によって欲しいデータの表示形態は異なります。ShellArc 2026 ではそれに柔軟に対応できず、エンジニアを挟まなければならない状況でした。</p>
<h4>ShellArc NEXT の答え：構造を抱えないデータ構成</h4>
<p>柔軟性の低さの原因は、データを構造を持ったまま保存していたことにあると考え、<strong>「構造を保持しない」データ基盤</strong>を構築しました。</p>`)}
${panel('現場の声', `<h4 style="margin-top:0">現場ごとにツールのコード自体を微調整しないといけない</h4>
<h4>ShellArc NEXT の答え：現場ごとに違うものは動的に設定できる構成</h4>
<p>ShellArc は制作管理の基盤を提供しますが、プロジェクト構成、進行方向、管理の粒度、アセット分類など、現場によって違う、またはプロジェクト途中でも変更されうるものは、動的な設定ファイルとして読み込みます。</p>
<p>GUIで設定ファイルを作成できる <strong>Config Ops</strong> により、複雑な設定ファイルを手書きせずに済みます。</p>`)}
${panel('現場の声', `<h4 style="margin-top:0">作業者と管理者の距離が遠い</h4>
<p>各カットへの対応は充実していましたが、プロジェクト全体の進み具合を俯瞰的に確認し、進行状況をリアルタイムで把握することは難しく、メンバー間のスケジュール感覚のずれが進行にも悪影響を及ぼしていました。</p>
<h4>ShellArc NEXT の答え：コミュニケーションとマネジメントの一体化</h4>
<p>個人にとって最も有用なデータ表示をその場で作り出せる仕組みを整え、誰でも簡単にプロジェクトの管理データにアクセスできるようにします。</p>
<p>オープンソース通信フレームワークの Matrix を用いたコミュニケーションツールをレイヤー2モジュールとして実装し、「カット進捗」「担当作業」「提出」「議論」を全部連動させた形で統合しています。</p>
<p>データの安全性を保証するために、アクセス権限レベルも実装する予定です。</p>`)}
${panel('現場の声', `<h4 style="margin-top:0">ツールがバラバラでわかりづらい</h4>
<ul>
<li>各部署の需要を聞いてバラバラに開発した、GUIツール、Webツール、CLIツールなどが乱立</li>
<li>そもそもそんなツールがあったことすら知られていないものもある</li>
<li>実行方式・インストール方式が統一されておらず、入れ方・使い方がわからない</li>
<li>コマンドツールは非エンジニアにとってハードルが高い</li>
</ul>
<h4>ShellArc NEXT の答え：統一基盤</h4>
<p>全てのツールは、内部アプリストアのようなプラットフォーム <strong>ShellArc PackageOps</strong> で実行します。</p>
<ul>
<li>Webツール（HTML・CSS・JS）、PySide製GUIツール、CLIツールの違いはソフトウェアが吸収し、アーティストは「ワンクリックインストール・ワンクリック実行」</li>
<li>CLIツールには、JSON設定だけで簡単なGUIを付与できる仕組み</li>
<li>CLIツールは裏で Podman Linux VM で実行し、PySideツールにはAI向けのJSONスキーマとMCPを用意することで、アーティストによる実験的なツールやバイブコーディングによるツールも許容</li>
</ul>`)}
${panel('現場の声', `<h4 style="margin-top:0">DCCツールのプラグインは便利だけど、インストール方法がわからない</h4>
<h4>ShellArc NEXT の答え：DCCランチャー</h4>
<p>ShellArc からDCCツールを起動できるようにしています。ワンクリックで、必要な設定とプラグインパスを入れたバッチから、正しいバージョンのDCCツールが起動されます。</p>`)}
${panel('現場の声', `<h4 style="margin-top:0">サーバーコストがかかる</h4>
<h4>ShellArc NEXT の答え：分散処理</h4>
<p>ShellArc NEXT の最大の特徴の一つは、「大規模制作プロジェクトの管理ツールでありながら、中央サーバーを必要としない」構造です。</p>
<p>サーバーコストの削減とデータ基盤の内製化を目的に、分散型の処理を目指しています。データの処理、統合、更新はすべて各ローカル（エッジデバイス）で実行され、クラウド側にあるのは「排他ロックとAPI認証を発行するサーバーレス関数」と「データを保存するオブジェクトストレージ」のみです。</p>
<p>排他ロックの単一性を保証するために、Cloudflare の Durable Objects を採用しています。これにより、ゼロサーバーコストのリモートシステムを実現しています。</p>`)}
${panel('現場の声', `<h4 style="margin-top:0">同じバックエンドなのに、ツールごとに処理が微妙に違ってくる</h4>
<p>ShellArc にはデスクトップアプリ、DCCツール、コマンドツールなど様々なクライアントがあります。同じバックエンドなのに、全てのクライアントで同一の操作をさせようとしても微妙な違いが出るうえ、コードの重複も気になっていました。</p>
<h4>ShellArc NEXT の答え：共通デーモンプロセス</h4>
<p>Qt に依存しない ShellArc Engine と ShellArc MSK モジュールを独立プロセスとして立ち上げ、RPyC で通信します。</p>
<p>さらに、RPyC を意識せずに開発できるように、一行の呼び出しで RPC 透過プロキシをセットし、Python の metapath に割り込む設定ができる API を用意しています。まるで同じプロセスのライブラリかのように呼び出して使えます。</p>
<p>ShellArc Engine のプロセスは排他ロック付きの常駐デーモンで、いつでもクライアントからのリクエストを受け付けられます。</p>`)}

<h3>統合制作管理システム ShellArc NEXT</h3>

<h4>4層パッケージ構造</h4>
<ul>
<li><strong>shellarc_client</strong>：ShellArc NEXT の標準クライアントで、PySide6 で実装されたデスクトップアプリケーション</li>
<li><strong>shellarc_engine</strong>：バックエンド処理を担うモジュール。独立したサーバープロセスとして立ち上げ、他のDCCツールのプラグインなどからアクセスすることも可能（CLIも実装済み）</li>
<li><strong>shellarc_msk</strong>：独自データベースエンジン MSK の、ShellArc 向けの標準実装</li>
<li><strong>shellarc_devkit</strong>：デバッガーなどの開発者ツール（この部分は生成AIを積極的に使いつつ、開発の需要に応じて調整中）</li>
</ul>

<h4>疎結合のプラグイン設計</h4>
<p>ShellArc NEXT は、すべての部品をプラグインとして後付けできるというコンセプトで開発されています。そのためコアの開発段階から疎結合を心掛け、拡張性のあるようにプログラムを設計しています。</p>

<h3>データベースエンジン ShellArc MSK</h3>

<h4>バイナリ構成</h4>
${fig('shellarc-next-02.jpg', '', 'ShellArc MSK のバイナリ構成')}

<h4>「Everything is a Node」</h4>
<p>MSK の設計哲学は「すべてはノードである」です。カット数、工程名、担当者名、締切など、すべての管理データは一つの「ノード」として扱われます。それらのノードからハイパーグラフを構築でき、データとデータの関係性をリアルタイムで導出することができます。</p>
<p>これにより、データの表示形態を「必要なときに、必要な形態で」生成できます。「各カットの各担当者の進捗状況」も「各締切の各カットの作業一覧」も「各担当者の手元の作業」も、MSKエンジンの内部ではただの「ノードの繋ぎ合わせ」にすぎないため、ユーザーがGUI操作で簡単にその場で生成することができます（プリセットとして保存することも可能です）。</p>

<h4>MSK Objects</h4>
<p>MSK 内部のバイナリデータは、プログラム上はすべて「MSK Object」として扱われます。これによりデータの書き込み、読み取り、更新、比較、フィルタリング、列挙などの操作は、すべて MSK Object のメソッドとして計算することができ、開発者は一貫性の高い書き方で多様なデータ表現を記述することができます。</p>

<h4>メモリ効率とアクセス効率</h4>
<p>MSK Objects の欠点は、生成のたびに存在確認の走査が発生することです。愚直に実行すると、400件のデータ操作に対して11万回のデータアクセスが生じてしまい、データ処理が極端に遅くなってしまいます。</p>
<p>この問題に対応するため、MSK のコアエンジンでは様々な最適化を施しています。</p>
<ol>
<li><strong>MSK cache 機構</strong>：MSK には <code>msk_objcache</code> デコレーターがあり、「データの更新がない場合、一度読んだデータについて不要な再検索・再確認を省略する」ことができます。</li>
<li><strong>MSK Object の遅延生成</strong>：MSK_Entity インスタンスを生成するたびに、他の MSK Object インスタンスが生成されることがあり、これが連鎖していくと「使用されないのに形式を満たすために生成されてしまう」MSK Object が大量に発生してしまいます。そこで MSK では「その MSK Object がアクセスされるまで、実体を生成しない」ようにしており、不要なオブジェクト生成を極力抑えています。</li>
<li><strong>Container cache</strong>：ノードの基礎構造を保存する MSK_Container は、愚直にアクセスすると毎回すべての Container の走査が発生し、速度が低下します。そこで MSK では「一度アクセスされた Container のオフセット位置をハッシュマップにキャッシュする」機構を備えており、同じ Container への再アクセスは時間計算量 O(1) のオフセットアクセスで行えるようにしています。</li>
<li><strong>アドレスのハッシュマップ化</strong>：アドレスマップは実際の値を保存しているため、頻繁にアクセスされます。そこでアドレスのIDに基づくハッシュマップ形式をとり、時間計算量 O(1) でアクセスできるようにしています。</li>
<li><strong>mmap の活用</strong>：具体的なデータを保存する Container は巨大化しやすく、そのままメモリに展開するとメモリを圧迫する可能性があるため、mmap を活用し、仮想メモリを使って展開しています。</li>
<li><strong>短絡評価の特性の活用</strong>：重いオブジェクト生成が必要な条件を後に置くことで、不要なオブジェクト生成の負担を削減しました。</li>
</ol>
<p>これによりデータ処理時間が大幅に短縮され、起動時のデータ読み込みは8.9秒から0.3秒になりました。</p>

<h4>分散処理を前提とする差分解決</h4>
<p>中央サーバーにデータベースを持たず、各エッジデバイス（制作メンバーのローカル環境）でデータの追加・更新を並行して行う分散型アーキテクチャでは、「異なる端末で同時に編集されたデータを、どう衝突なく統合するか」が最大の課題となります。</p>
<ol>
<li><strong>独自の差分ソルバーとマージアルゴリズム（diff_solver / msk_merge）</strong>：ファイル全体を単純に上書きするのではなく、ハイパーグラフ内のノードやプロパティ単位の変更履歴・構造差分を解析してマージする処理を自前で実装しています。これにより、別々のカットや工程に対する並行編集を安全に統合できます。</li>
<li><strong>エッジとクラウドの責務分離による排他ロック（durable_lock）</strong>：クラウド上のオブジェクトストレージへマージ結果を書き戻す際は、Cloudflare Workers の Durable Objects を用いて、単一性が保証された排他ロックを取得します。ロック取得・差分解決・ストレージ反映のワークフローをアトミックに制御することで、サーバーの維持コストを最小限に抑えながら、競合によるデータ破損を防いでいます。</li>
</ol>
<p>これにより、制作メンバーがオフラインやローカル環境で軽快に作業を進めつつ、同期時にはプロジェクト全体の整合性が保たれる分散データ基盤を実現しています。</p>

<h3>スケジュール追跡エンジン ShellArc Railgun Scheduler</h3>

<h4>仕様駆動開発</h4>
<p>ShellArc Railgun の開発上の特徴は、「実装より形式仕様が先行する」ことです。</p>
<p>理由としては、1. ShellArc Railgun の最も重要な価値は、実装そのものよりも数理モデルとアルゴリズムのアプローチにあること、2. 多言語への移植の利便性、3. 生成AIを使いやすくするため、が挙げられます。</p>

<h4>進行管理の数理化</h4>
<p>ShellArc Railgun の考え方は、「感覚に頼りがちな進行管理を、分析可能な数理モデルでまとめる」こと、いわば「感覚の論理モデル化」です。そのため、「アニメ制作の進行」の特徴をアルゴリズムに落とし込む必要がありました。</p>
<ol>
<li><strong>幾何学的アプローチによるタスクの空間配置</strong>：プロジェクトの「工数・時間・カット」を三次元座標空間の三つの軸として捉え直すことで、進捗を三次元座標空間における点で表せるようにしました。</li>
<li><strong>進捗の定量評価</strong>：「理想的な進捗」を三次元座標空間における平面で表し、現在の進行を表す各点の位置を理想平面に照らし合わせ、理想平面からの偏差を統計的に計算することで、進行の具合を定量的に評価する試みです。</li>
<li><strong>勢いの定量化</strong>：時間軸に対する工数軸の偏微分を計算し、0〜1の間で正規化することで、そのカットの進行の勢いを数値で評価できます。また、工数軸の最先端を繋げることでプロジェクトの「フロンティア（前線）」を可視化でき、プロジェクトの進み具合を俯瞰的に捉えることができます。</li>
<li><strong>進捗のばらつきの可視化</strong>：全体として進捗が理想的であっても、特定の工程が遅延していると後で問題になることがあります。点の分布を分析することで、個別のカットや工程に顕著な遅延があるかを見極め、ボトルネックになりかねない部分に早急に対策できるようになります。</li>
</ol>
`});

/* ---------- Shell Jekyll Editor（Markdown） ---------- */
WORKS.push({
  id: 'jekyll', title: 'Shell Jekyll Editor', tagline: 'アニメコマ打ちとタイムライン操作に特化したツール',
  tags: ['ツール開発'], cover: 'shell_jekyll_newui.jpg', hero: 'shell_jekyll_newui.jpg', tools: [],
  meta: [],
  body: `
${links([['リポジトリ', 'https://github.com/QU-miteiken-shelltech/Shell_Jekyll', 'Shell Jekyll'], ['ドキュメント', 'https://github.com/QU-miteiken-shelltech/Shell_Jekyll/blob/main/manual.md', 'Shell Jekyll Docs']])}
<p class="lead">既存の After Effects などでは実現しにくい、あるいは手間がかかる<strong>柔軟なコマ打ちと複雑なタイムリマッピングに特化した</strong>、ShellTech 内製のセルアニメーションタイムライン編集ソフトです。</p>
<p>PySide6（GUIフレームワーク）とOpenGLをベースとしたソフトウェアです。</p>

<h3>UI紹介</h3>
${fig('shell_jekyll_newui.jpg', '', 'Shell_Jekyll_UI')}
<ol class="keep">
<li>インポートボタン</li>
<li>メイン映像ウィンドウ</li>
<li>リファレンス映像（Vコンなど）ウィンドウ</li>
<li>連番画像参照ウィンドウ（どの連番画像がどんな見た目なのか、メイン映像をいじらずに確認できる）</li>
<li>プレイボタン</li>
<li>エクスプレッションエディタ</li>
<li>レイヤーエディタ</li>
</ol>

<h3>クリーンコードへの配慮</h3>
<p>コードと<strong>関数責務の分離</strong>を徹底し、どの機能のコードをどこで参照できるかがすぐわかるようなコード構成に心がけています。</p>
<p>各関数の入力、出力と処理や副作用を明確にし、アプリケーションを拡張する際、新しいロジックをスムーズに既存のロジックに挟めるようにしています。</p>
<p>また、巨大化したUIコードは <strong>mixin</strong> の手法を使って分割し、より保守しやすいコードにリファクタリングしました。</p>

<h3>GPUを駆使した描画</h3>
<p>大量の連番画像を安定して30fpsでリアルタイムで再生するために、<strong>標準の QImage ではなく、OpenGL を用いてより低レベルから再生システムを実装しました。</strong> また、レイヤー構造は OpenGL の GLSL fragment shader で実現しています。</p>
<p>当初はリアルタイムで OpenGL テクスチャを生成し描画していたが、通常の編集作業中では動作するものの、CPUからGPUへのデータ転送コストとOpenGLコンテキストスイッチコストがかかり、リアルタイム再生ではコマ落ちが発生しました。</p>
<p>そのため、すべての連番画像をあらかじめテクスチャ化しVRAMに転送し、再生時はVRAMでのテクスチャへのポインタの配列をスイッチすることで最適化を図りました。</p>
<p>しかし、連番画像の合計サイズが巨大になってしまうと、VRAMが圧迫してしまうため、<strong>編集時はリアルタイムテクスチャ生成で、再生時は事前生成とキャッシュという二アプローチを併用しており</strong>、再生後のキャッシュクリアとメモリ解放にも心がけています。</p>
<p>また、連番画像を内部でインデックスで管理しているため、使い回しの場合でもメモリ消費は1枚分です。</p>
<p>テクスチャがキャッシュされている間、新規テクスチャを生成するとコンテキストスイッチによりキャッシュされたテクスチャがC++側で破棄され、アプリ側でそのポインタを参照しようとするとOSのセグメンテーションフォルトを引き起こしてしまいました。</p>
<p>それに対応すべく、<strong>メモリにテクスチャポインタがキャッシュ保持されている間はテクスチャ生成ではなくポインタのスイッチを強制し、コンテキストスイッチを禁止するロジックを実装しました。</strong></p>

<h3>エクスプレッションシステム</h3>
<p>タイムリマッピングは、規則的な操作が多いため、<strong>TCL と CEL の二つの言語によるエクスプレッションシステムを提供しています。</strong></p>
<p>TCL はより複雑な関数を記述することができ、CEL は気軽に書ける一行エクスプレッションに特化しています。</p>
<p>また記述したTCL関数をプロジェクトファイルに埋め込み、他の作業者に配布することもできます。</p>
<p>エクスプレッションが書けないクリエーターもスムーズに利用できるように、ループや三コマ打ちなどの常用のパターンをプリセットとして標準搭載しています。</p>

<h3>今後について</h3>
<p>まだ開発早期のため、不完全なところが多く、今後も改善していきたいところが多く残っています。</p>
<ol>
<li><strong>外部統合</strong>：nostal.net という画像処理ウェブアプリの作者からコード利用の許諾を得て、そのカラーグレーディングとエフェクトのシェーダーコードをプラグインとしてShell DELTAに搭載し、総合撮影ソフトウェアに仕上げる予定です</li>
<li><strong>スクリプティング機能</strong>：ロジックとUIの分離を見直し、Pythonなどのスクリプト言語でカスタム化できるようにしたい</li>
<li><strong>レイヤー・タイムシート対応</strong>：CSV形式のタイムシートに対応する予定です。マルチレイヤーエディタはまだ新機能なため、デバッグとUI/UX改善が必要です</li>
<li><strong>ストリーミングロード実装</strong>：連番画像が膨大になると、物量的にVRAMが限界を迎え、オーバーフローしてしまいますので、連番画像をチャンクに分けて、バックグラウンドストリーミングロードで解決していきたい</li>
<li><strong>例外処理</strong>：現在、「仕様書通りに操作したら動作する」ソフトウェアになっていますが、想定外の操作や誤操作などにまだ弱いため、より強力で包括的な例外処理が必要です</li>
</ol>
`});

/* ---------- NUDEC（Markdown） ---------- */
const chain = arr => `<ol class="chain">${arr.map(s => `<li>${s}</li>`).join('')}</ol>`;
WORKS.push({
  id: 'nudec', title: 'NUDEC', tagline: 'GPUネイティブの高速映像規格',
  tags: ['ツール開発'], cover: null, hero: null, tools: [],
  meta: [],
  body: `
${links([['リポジトリ', 'https://github.com/QU-miteiken-shelltech/Shell_NUDEC', 'NUDEC']])}
<p class="lead">Shell DELTA と同じく、早期開発中のプロジェクトです。</p>
<p>Shell DELTA の高速描画エンジンとして開発したもので、のちコンテナ規格プロジェクトとして独立したものです。</p>
<p><strong>KTX2 テクスチャ圧縮規格を用いた ShellTech 製の GPU ネイティブメディアコーデックとコンテナであり</strong>、今まで使用してきた VDMX の代わりに、未定研の次世代劇場上映システムコアとして予定されているものです。</p>
<p><strong>なお仕様とパイプライン設計は自分で行なったものの、エンコーダの初期実装とCMake コンフィグは生成AIを活用しています。</strong></p>

<h3>コンセプト</h3>
<p>CPU負担をなるべく減らし、GPUをフル活用した映像再生規格をコンセプトとしています。</p>
<p>技術的にはテクスチャを KTX2 に準拠し圧縮することで、クオリティを維持しつつ VRAM 使用量を抑えています。</p>
<p>またオーバーフローを避けるためにチャンクごとのストリーミングローディングを採用しており、各チャンクは texture array として管理されるため切り替えが極めて高速である。</p>

<h3>パイプライン</h3>
<h4>エンコード：</h4>
${chain(['PNG連番画像', 'KTX2で圧縮', 'N枚ごとに一個のチャンクにする', '全てを <code>.nuanim</code> バイナリファイルに書き込む'])}
<h4>デコード（再生）：</h4>
${chain(['プレーヤーから再生', 'Python から OpenGL コンテキストを宣言', 'C++ にコンテキストバンドルを渡す', 'C++でコンテキストを設定', 'VBOを定義', 'C++で <code>.nuanim</code> バイナリヘッダーを読み込む', 'チャンク0と1を OpenGL 3D Texture に変換', '<code>std::array&lt;GLuint, 2&gt;</code> に書き込み PyBind11 経由で Python に渡す', 'Python がテクスチャを参照', 'VBO経由でレイヤーを切り替える', 'チャンク0の再生が終わった時点で C++ に更新命令', 'C++が2チャンク目を処理し、<code>[1チャンク目, 2チャンク目]</code> の <code>std::array&lt;GLuint, 2&gt;</code> を返す', '以上を繰り返す'])}
<h4>終了処理：</h4>
${chain(['上映終わり', 'Textureを破棄', 'VRAM 解放', 'ガーベジコレクション'])}
<p>現在はエンコーダとデコーダを実装しており、これからは PyBind の実装に進みます。</p>
`});
