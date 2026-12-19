import React from "react";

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
const boxStyle: React.CSSProperties = {
  background: "#f8f9fa",
  border: "1px solid #e0e0e0",
  borderRadius: "6px",
  padding: "16px",
  marginBottom: "12px",
  fontSize: "0.9rem",
  lineHeight: 1.8,
};
const numStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: "24px",
  height: "24px",
  borderRadius: "50%",
  background: "#2e86c1",
  color: "#fff",
  fontSize: "0.8rem",
  fontWeight: "bold",
  marginRight: "8px",
  flexShrink: 0,
};
const stepStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "flex-start",
  marginBottom: "10px",
};
const tipStyle: React.CSSProperties = {
  background: "#e8f4fd",
  border: "1px solid #b3d9f2",
  borderRadius: "6px",
  padding: "12px 16px",
  marginBottom: "12px",
  fontSize: "0.9rem",
};
const warnStyle: React.CSSProperties = {
  background: "#fff3cd",
  border: "1px solid #ffc107",
  borderRadius: "6px",
  padding: "12px 16px",
  marginBottom: "12px",
  fontSize: "0.9rem",
};
const sectionStyle: React.CSSProperties = { marginBottom: "36px" };

const GuideViewComponent: React.FC = () => {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 20px", lineHeight: 1.7 }}>
      <h1 style={{ fontSize: "1.8rem", marginBottom: "8px" }}>管理画面 操作ガイド</h1>
      <p style={{ color: "#666", marginBottom: "32px" }}>
        車買取一括査定サイトの管理・運用手順をまとめています。
      </p>

      {/* 全体の流れ */}
      <div style={sectionStyle}>
        <h2 style={h2Style}>全体の流れ</h2>
        <div style={boxStyle}>
          <div style={stepStyle}><span style={numStyle}>1</span><span>お客様がサイトで車情報・個人情報を入力して査定依頼</span></div>
          <div style={stepStyle}><span style={numStyle}>2</span><span>登録済みの買取業者にメールで自動通知（最大10社）</span></div>
          <div style={stepStyle}><span style={numStyle}>3</span><span>お客様にも確認メールが届く</span></div>
          <div style={stepStyle}><span style={numStyle}>4</span><span>各業者がお客様に連絡・査定額を提示</span></div>
          <div style={stepStyle}><span style={numStyle}>5</span><span>管理画面でリードのステータスを更新して進捗管理</span></div>
        </div>
      </div>

      {/* リードの確認・管理 */}
      <div style={sectionStyle}>
        <h2 style={h2Style}>リード（査定依頼）の確認・管理</h2>
        <div style={boxStyle}>
          <div style={stepStyle}><span style={numStyle}>1</span><span>左メニューの「<strong>Leads</strong>」をクリック</span></div>
          <div style={stepStyle}><span style={numStyle}>2</span><span>一覧から確認したいリードをクリック</span></div>
          <div style={stepStyle}><span style={numStyle}>3</span><span>車両情報・お客様情報・送信先業者を確認</span></div>
          <div style={stepStyle}><span style={numStyle}>4</span><span>「ステータス」を進捗に合わせて更新して保存</span></div>
        </div>

        <h3 style={h3Style}>ステータスの意味</h3>
        <div style={boxStyle}>
          <strong>新規</strong> — フォーム送信直後（業者への通知前）<br />
          <strong>送信済み</strong> — 業者にメール通知完了<br />
          <strong>対応中</strong> — 業者がお客様と連絡中<br />
          <strong>成約</strong> — 売却が成立した<br />
          <strong>キャンセル</strong> — お客様がキャンセルした
        </div>
        <div style={tipStyle}>
          <strong>ポイント：</strong>ステータスを「対応中」→「成約」に変更することで、成約率を把握できます。定期的に更新しましょう。
        </div>
      </div>

      {/* 買取業者の管理 */}
      <div style={sectionStyle}>
        <h2 style={h2Style}>買取業者の管理</h2>

        <h3 style={h3Style}>業者を追加する</h3>
        <div style={boxStyle}>
          <div style={stepStyle}><span style={numStyle}>1</span><span>左メニューの「<strong>Dealers</strong>」をクリック</span></div>
          <div style={stepStyle}><span style={numStyle}>2</span><span>右上の「<strong>Create New</strong>」をクリック</span></div>
          <div style={stepStyle}><span style={numStyle}>3</span><span>以下を入力：</span></div>
          <div style={{ paddingLeft: "36px" }}>
            ・<strong>会社名</strong>（必須）<br />
            ・<strong>担当者名</strong><br />
            ・<strong>メールアドレス</strong>（必須）— 査定依頼の通知先<br />
            ・<strong>電話番号</strong><br />
            ・<strong>対応エリア</strong>（複数選択可）<br />
            ・<strong>有効</strong> — チェックが入っている業者にのみリードが送られます<br />
            ・<strong>1日の最大リード数</strong>
          </div>
          <div style={{ ...stepStyle, marginTop: "10px" }}><span style={numStyle}>4</span><span>「Save」で保存</span></div>
        </div>

        <h3 style={h3Style}>業者を一時停止する</h3>
        <div style={boxStyle}>
          業者の編集画面で「<strong>有効</strong>」のチェックを外して保存すると、その業者にはリードが配信されなくなります。再開する場合はチェックを入れ直してください。
        </div>

        <div style={warnStyle}>
          <strong>注意：</strong>メールアドレスが間違っていると業者に通知が届きません。登録時に必ず確認してください。
        </div>
      </div>

      {/* メーカー・車種の管理 */}
      <div style={sectionStyle}>
        <h2 style={h2Style}>メーカー・車種の管理</h2>

        <h3 style={h3Style}>メーカーを追加する</h3>
        <div style={boxStyle}>
          <div style={stepStyle}><span style={numStyle}>1</span><span>左メニューの「<strong>Car Makers</strong>」→「Create New」</span></div>
          <div style={stepStyle}><span style={numStyle}>2</span><span>メーカー名を入力（例：トヨタ）</span></div>
          <div style={stepStyle}><span style={numStyle}>3</span><span>表示順の数字を入力（小さいほど上に表示）</span></div>
          <div style={stepStyle}><span style={numStyle}>4</span><span>「Save」で保存</span></div>
        </div>

        <h3 style={h3Style}>車種を追加する</h3>
        <div style={boxStyle}>
          <div style={stepStyle}><span style={numStyle}>1</span><span>左メニューの「<strong>Car Models</strong>」→「Create New」</span></div>
          <div style={stepStyle}><span style={numStyle}>2</span><span>車種名を入力（例：プリウス）</span></div>
          <div style={stepStyle}><span style={numStyle}>3</span><span>メーカーをプルダウンから選択</span></div>
          <div style={stepStyle}><span style={numStyle}>4</span><span>ボディタイプを選択</span></div>
          <div style={stepStyle}><span style={numStyle}>5</span><span>「Save」で保存</span></div>
        </div>

        <div style={tipStyle}>
          <strong>ポイント：</strong>メーカーを先に登録してから車種を追加してください。車種登録時にメーカーを選択する必要があります。
        </div>
      </div>

      {/* メール通知について */}
      <div style={sectionStyle}>
        <h2 style={h2Style}>メール通知について</h2>
        <div style={boxStyle}>
          査定依頼が入ると、以下のメールが自動送信されます：<br /><br />
          <strong>1. 業者向け通知メール</strong><br />
          有効な全業者に、お客様の車両情報と連絡先を記載したメールが届きます。<br /><br />
          <strong>2. お客様向け確認メール</strong><br />
          お客様に「○社に査定依頼しました」という確認メールが届きます。
        </div>
        <div style={warnStyle}>
          <strong>注意：</strong>業者のメールアドレスが正しくない場合、通知は届きません。リードが来ているのに連絡がないと業者から言われた場合は、メールアドレスを確認してください。
        </div>
      </div>

      {/* コンテンツページ */}
      <div style={sectionStyle}>
        <h2 style={h2Style}>コンテンツページの管理</h2>
        <div style={boxStyle}>
          左メニューの「<strong>Pages</strong>」から、サイトに掲載する記事ページを作成・編集できます。<br /><br />
          <div style={stepStyle}><span style={numStyle}>1</span><span>「Create New」をクリック</span></div>
          <div style={stepStyle}><span style={numStyle}>2</span><span>タイトル・スラッグ（URL）・本文を入力</span></div>
          <div style={stepStyle}><span style={numStyle}>3</span><span>メタディスクリプション（検索結果に表示される説明文）を入力</span></div>
          <div style={stepStyle}><span style={numStyle}>4</span><span>「Save」で保存</span></div>
        </div>
      </div>

      <div style={{ textAlign: "center", color: "#aaa", fontSize: "0.85rem", marginTop: "40px", paddingTop: "20px", borderTop: "1px solid #eee" }}>
        最終更新: 2026年12月
      </div>
    </div>
  );
};

export default GuideViewComponent;
