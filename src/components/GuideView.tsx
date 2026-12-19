import React from "react";

const sectionStyle: React.CSSProperties = {
  marginBottom: "32px",
};
const h2Style: React.CSSProperties = {
  fontSize: "1.3rem",
  borderBottom: "2px solid #2e86c1",
  paddingBottom: "8px",
  marginBottom: "16px",
  color: "#1a5276",
};
const h3Style: React.CSSProperties = {
  fontSize: "1.05rem",
  margin: "16px 0 8px",
  color: "#2e86c1",
};
const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  marginBottom: "12px",
  fontSize: "0.9rem",
};
const thStyle: React.CSSProperties = {
  background: "#f0f4f8",
  padding: "10px 12px",
  textAlign: "left",
  border: "1px solid #ddd",
  fontWeight: "bold",
};
const tdStyle: React.CSSProperties = {
  padding: "10px 12px",
  border: "1px solid #ddd",
};
const codeStyle: React.CSSProperties = {
  background: "#f5f5f5",
  padding: "2px 6px",
  borderRadius: "3px",
  fontSize: "0.85rem",
  fontFamily: "monospace",
};
const boxStyle: React.CSSProperties = {
  background: "#f8f9fa",
  border: "1px solid #e0e0e0",
  borderRadius: "6px",
  padding: "16px",
  marginBottom: "12px",
  fontSize: "0.9rem",
  lineHeight: 1.7,
};
const alertStyle: React.CSSProperties = {
  background: "#fff3cd",
  border: "1px solid #ffc107",
  borderRadius: "6px",
  padding: "12px 16px",
  marginBottom: "12px",
  fontSize: "0.9rem",
};

const GuideViewComponent: React.FC = () => {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 20px", lineHeight: 1.7 }}>
      <h1 style={{ fontSize: "1.8rem", marginBottom: "8px" }}>操作ガイド・仕様書</h1>
      <p style={{ color: "#666", marginBottom: "32px" }}>
        車買取一括査定サイトの管理画面操作手順とシステム仕様
      </p>

      {/* サイト概要 */}
      <div style={sectionStyle}>
        <h2 style={h2Style}>1. サイト概要</h2>
        <div style={boxStyle}>
          <strong>目的：</strong>ユーザーが車の情報と個人情報を入力し、複数の買取業者に一括で査定依頼を送るリードジェネレーションサイト<br />
          <strong>収益モデル：</strong>業者からの送客手数料（CPA）<br />
          <strong>技術スタック：</strong>Next.js 15 + Payload CMS 3 + SQLite
        </div>

        <h3 style={h3Style}>URL一覧</h3>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>ページ</th>
              <th style={thStyle}>URL</th>
              <th style={thStyle}>説明</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={tdStyle}>トップページ</td>
              <td style={tdStyle}><span style={codeStyle}>https://220.158.16.69:4002/</span></td>
              <td style={tdStyle}>査定フォーム付きLP</td>
            </tr>
            <tr>
              <td style={tdStyle}>完了ページ</td>
              <td style={tdStyle}><span style={codeStyle}>/complete?dealers=N</span></td>
              <td style={tdStyle}>査定依頼送信後の確認画面</td>
            </tr>
            <tr>
              <td style={tdStyle}>管理画面</td>
              <td style={tdStyle}><span style={codeStyle}>https://220.158.16.69:4002/admin</span></td>
              <td style={tdStyle}>Payload CMS管理画面</td>
            </tr>
            <tr>
              <td style={tdStyle}>REST API</td>
              <td style={tdStyle}><span style={codeStyle}>/api/[collection]</span></td>
              <td style={tdStyle}>各コレクションのCRUD API</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ユーザーの査定フロー */}
      <div style={sectionStyle}>
        <h2 style={h2Style}>2. ユーザーの査定フロー</h2>
        <div style={boxStyle}>
          <strong>Step 1.</strong> トップページで車情報を入力（メーカー → 車種 → 年式 → 走行距離 → 状態）<br />
          <strong>Step 2.</strong> 個人情報を入力（氏名・電話番号・メール・郵便番号）<br />
          <strong>Step 3.</strong> 「無料で査定を依頼する」ボタンをクリック<br />
          <strong>Step 4.</strong> システムがリードをDBに保存し、有効な業者（最大10社）に紐付け<br />
          <strong>Step 5.</strong> 完了ページに「○社に査定依頼しました」と表示
        </div>
        <div style={alertStyle}>
          <strong>⚠ 現在の制限：</strong>業者へのメール通知・エリアマッチング・リード上限チェックは未実装。リードはDB保存のみ。
        </div>
      </div>

      {/* 管理画面操作 */}
      <div style={sectionStyle}>
        <h2 style={h2Style}>3. 管理画面の操作手順</h2>

        <h3 style={h3Style}>3-1. ログイン</h3>
        <div style={boxStyle}>
          <span style={codeStyle}>https://220.158.16.69:4002/admin</span> にアクセス<br />
          Email: <span style={codeStyle}>admin@car-satei.jp</span><br />
          Password: <span style={codeStyle}>admin1234</span>
        </div>

        <h3 style={h3Style}>3-2. リード（査定依頼）の確認</h3>
        <div style={boxStyle}>
          左メニュー「<strong>Leads</strong>」→ 一覧画面<br />
          各リードをクリックすると詳細を確認可能：<br />
          - お客様名・連絡先・車情報<br />
          - 送信先業者<br />
          - ステータス（新規 → 送信済み → 対応中 → 成約/キャンセル）<br /><br />
          <strong>ステータスの運用：</strong><br />
          - <strong>新規</strong>：フォーム送信直後<br />
          - <strong>送信済み</strong>：業者に紐付け完了<br />
          - <strong>対応中</strong>：業者が顧客と連絡中（手動更新）<br />
          - <strong>成約</strong>：売却完了（手動更新）<br />
          - <strong>キャンセル</strong>：顧客がキャンセル（手動更新）
        </div>

        <h3 style={h3Style}>3-3. 買取業者の管理</h3>
        <div style={boxStyle}>
          左メニュー「<strong>Dealers</strong>」→ 一覧画面<br /><br />
          <strong>業者の追加：</strong>右上「Create New」→ 以下を入力<br />
          - 会社名（必須）・担当者名・メール（必須）・電話番号<br />
          - 対応エリア（複数選択可：北海道/東北/関東/中部/近畿/中国/四国/九州・沖縄）<br />
          - 有効チェック（OFFにするとリード配信停止）<br />
          - 1日の最大リード数（デフォルト: 10）<br /><br />
          <strong>業者の停止：</strong>編集画面で「有効」のチェックを外して保存
        </div>

        <h3 style={h3Style}>3-4. メーカー・車種の管理</h3>
        <div style={boxStyle}>
          <strong>メーカー追加：</strong>「Car Makers」→「Create New」<br />
          - メーカー名（日本語）・メーカー名（英語）・表示順<br /><br />
          <strong>車種追加：</strong>「Car Models」→「Create New」<br />
          - 車種名・メーカー（プルダウン選択）・ボディタイプ<br /><br />
          ※ メーカーを先に登録してから車種を追加してください
        </div>

        <h3 style={h3Style}>3-5. コンテンツページの管理</h3>
        <div style={boxStyle}>
          「<strong>Pages</strong>」→ SEO用の記事ページを作成可能<br />
          - タイトル・スラッグ（URL）・本文（リッチテキスト）・メタディスクリプション
        </div>
      </div>

      {/* データ構造 */}
      <div style={sectionStyle}>
        <h2 style={h2Style}>4. データ構造（コレクション一覧）</h2>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>コレクション</th>
              <th style={thStyle}>スラッグ</th>
              <th style={thStyle}>説明</th>
              <th style={thStyle}>公開API</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={tdStyle}>Users</td><td style={tdStyle}>users</td><td style={tdStyle}>管理者アカウント</td><td style={tdStyle}>認証必須</td></tr>
            <tr><td style={tdStyle}>Car Makers</td><td style={tdStyle}>car-makers</td><td style={tdStyle}>自動車メーカー</td><td style={tdStyle}>読み取り公開</td></tr>
            <tr><td style={tdStyle}>Car Models</td><td style={tdStyle}>car-models</td><td style={tdStyle}>車種マスタ</td><td style={tdStyle}>読み取り公開</td></tr>
            <tr><td style={tdStyle}>Dealers</td><td style={tdStyle}>dealers</td><td style={tdStyle}>買取業者</td><td style={tdStyle}>認証必須</td></tr>
            <tr><td style={tdStyle}>Leads</td><td style={tdStyle}>leads</td><td style={tdStyle}>査定依頼（リード）</td><td style={tdStyle}>認証必須</td></tr>
            <tr><td style={tdStyle}>Pages</td><td style={tdStyle}>pages</td><td style={tdStyle}>コンテンツページ</td><td style={tdStyle}>認証必須</td></tr>
          </tbody>
        </table>
      </div>

      {/* 技術仕様 */}
      <div style={sectionStyle}>
        <h2 style={h2Style}>5. 技術仕様</h2>
        <table style={tableStyle}>
          <thead>
            <tr><th style={thStyle}>項目</th><th style={thStyle}>内容</th></tr>
          </thead>
          <tbody>
            <tr><td style={tdStyle}>フレームワーク</td><td style={tdStyle}>Next.js 15.5 (App Router)</td></tr>
            <tr><td style={tdStyle}>CMS</td><td style={tdStyle}>Payload CMS v3</td></tr>
            <tr><td style={tdStyle}>データベース</td><td style={tdStyle}>SQLite (libsql)</td></tr>
            <tr><td style={tdStyle}>サーバー</td><td style={tdStyle}>220.158.16.69 (Ubuntu 25.04)</td></tr>
            <tr><td style={tdStyle}>Node.js</td><td style={tdStyle}>v22</td></tr>
            <tr><td style={tdStyle}>内部ポート</td><td style={tdStyle}>4003 (Next.js)</td></tr>
            <tr><td style={tdStyle}>外部ポート</td><td style={tdStyle}>4002 (nginx SSL)</td></tr>
            <tr><td style={tdStyle}>プロジェクトパス</td><td style={tdStyle}><span style={codeStyle}>/root/car-satei/</span></td></tr>
            <tr><td style={tdStyle}>DBファイル</td><td style={tdStyle}><span style={codeStyle}>/root/car-satei/car-satei.db</span></td></tr>
            <tr><td style={tdStyle}>systemdサービス</td><td style={tdStyle}><span style={codeStyle}>car-satei.service</span></td></tr>
            <tr><td style={tdStyle}>GitHub</td><td style={tdStyle}><span style={codeStyle}>ryosukeanzai/car-bulk-appraisal</span></td></tr>
          </tbody>
        </table>

        <h3 style={h3Style}>サーバー操作コマンド</h3>
        <div style={{ ...boxStyle, fontFamily: "monospace", whiteSpace: "pre-line" }}>
{`# サービス再起動
systemctl restart car-satei

# ログ確認
journalctl -u car-satei -f

# 再ビルド（コード変更後）
cd /root/car-satei
NODE_OPTIONS="--no-deprecation --max-old-space-size=1024" npx next build
systemctl restart car-satei

# Git push
cd /root/car-satei
git add -A && git commit -m "変更内容" && git push`}
        </div>
      </div>

      {/* 未実装機能 */}
      <div style={sectionStyle}>
        <h2 style={h2Style}>6. 未実装・今後の開発予定</h2>
        <table style={tableStyle}>
          <thead>
            <tr><th style={thStyle}>機能</th><th style={thStyle}>状態</th><th style={thStyle}>説明</th></tr>
          </thead>
          <tbody>
            <tr><td style={tdStyle}>業者へのメール通知</td><td style={tdStyle}>未実装</td><td style={tdStyle}>リード発生時に業者にメール送信</td></tr>
            <tr><td style={tdStyle}>エリアマッチング</td><td style={tdStyle}>未実装</td><td style={tdStyle}>郵便番号→地域で対応業者をフィルタ</td></tr>
            <tr><td style={tdStyle}>リード上限チェック</td><td style={tdStyle}>未実装</td><td style={tdStyle}>1日の最大リード数を超えたら配信停止</td></tr>
            <tr><td style={tdStyle}>ユーザー確認メール</td><td style={tdStyle}>未実装</td><td style={tdStyle}>「査定依頼を受け付けました」メール</td></tr>
            <tr><td style={tdStyle}>買取相場ページ</td><td style={tdStyle}>未実装</td><td style={tdStyle}>車種別の相場情報（SEO集客用）</td></tr>
            <tr><td style={tdStyle}>独自ドメイン</td><td style={tdStyle}>未設定</td><td style={tdStyle}>現在はIPアドレス直接アクセス</td></tr>
          </tbody>
        </table>
      </div>

      <div style={{ textAlign: "center", color: "#aaa", fontSize: "0.85rem", marginTop: "40px", paddingTop: "20px", borderTop: "1px solid #eee" }}>
        最終更新: 2026年12月
      </div>
    </div>
  );
};

export default GuideViewComponent;
