import Database from "better-sqlite3";
import nodemailer from "nodemailer";

const DB_PATH = "/root/car-satei/car-satei.db";
const ADMIN_EMAIL = "integer754@gmail.com";
const FROM = "車買取一括査定 <integer754@gmail.com>";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: { user: "integer754@gmail.com", pass: "naqcjiehzzcixurf" },
});

function formatDate(d) {
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}`;
}

async function main() {
  const db = new Database(DB_PATH, { readonly: true });

  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const weekAgoISO = weekAgo.toISOString();
  const periodFrom = formatDate(weekAgo);
  const periodTo = formatDate(now);

  // Total leads this week
  const totalThisWeek = db.prepare(
    "SELECT COUNT(*) as cnt FROM leads WHERE created_at >= ?"
  ).get(weekAgoISO);

  // Leads by status
  const byStatus = db.prepare(
    "SELECT status, COUNT(*) as cnt FROM leads WHERE created_at >= ? GROUP BY status ORDER BY cnt DESC"
  ).all(weekAgoISO);

  // Leads by maker
  const byMaker = db.prepare(`
    SELECT COALESCE(m.name, '未選択') as maker_name, COUNT(*) as cnt
    FROM leads l
    LEFT JOIN car_makers m ON l.maker_id = m.id
    WHERE l.created_at >= ?
    GROUP BY l.maker_id
    ORDER BY cnt DESC
    LIMIT 10
  `).all(weekAgoISO);

  // Total leads all time
  const totalAll = db.prepare("SELECT COUNT(*) as cnt FROM leads").get();

  // Leads by status all time
  const allByStatus = db.prepare(
    "SELECT status, COUNT(*) as cnt FROM leads GROUP BY status ORDER BY cnt DESC"
  ).all();

  // Active dealers
  const activeDealers = db.prepare(
    "SELECT COUNT(*) as cnt FROM dealers WHERE active = 1"
  ).get();

  // Recent leads (last 5)
  const recentLeads = db.prepare(`
    SELECT l.customer_name, l.phone, l.email, l.created_at,
           COALESCE(m.name, '') as maker_name,
           COALESCE(cm.name, '') as model_name,
           l.year, l.status
    FROM leads l
    LEFT JOIN car_makers m ON l.maker_id = m.id
    LEFT JOIN car_models cm ON l.model_id = cm.id
    ORDER BY l.created_at DESC
    LIMIT 5
  `).all();

  db.close();

  const statusLabel = {
    new: "新規",
    sent: "送信済み",
    in_progress: "対応中",
    closed: "成約",
    cancelled: "キャンセル",
  };

  // Build report
  let report = "";
  report += `車買取一括査定 週次レポート\n`;
  report += `集計期間: ${periodFrom} 〜 ${periodTo}\n`;
  report += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;

  report += `■ 今週の査定依頼数: ${totalThisWeek.cnt}件\n\n`;

  if (byStatus.length > 0) {
    report += `■ ステータス別（今週）\n`;
    for (const row of byStatus) {
      report += `  ${statusLabel[row.status] || row.status}: ${row.cnt}件\n`;
    }
    report += `\n`;
  }

  if (byMaker.length > 0) {
    report += `■ メーカー別（今週）\n`;
    for (const row of byMaker) {
      report += `  ${row.maker_name}: ${row.cnt}件\n`;
    }
    report += `\n`;
  }

  report += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  report += `■ 累計\n`;
  report += `  総査定依頼数: ${totalAll.cnt}件\n`;
  report += `  有効業者数: ${activeDealers.cnt}社\n`;
  if (allByStatus.length > 0) {
    report += `  ステータス別:\n`;
    for (const row of allByStatus) {
      report += `    ${statusLabel[row.status] || row.status}: ${row.cnt}件\n`;
    }
  }
  report += `\n`;

  if (recentLeads.length > 0) {
    report += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    report += `■ 直近の査定依頼\n\n`;
    for (const lead of recentLeads) {
      const car = [lead.maker_name, lead.model_name, lead.year ? `${lead.year}年式` : ""].filter(Boolean).join(" ");
      const date = lead.created_at ? lead.created_at.substring(0, 10) : "";
      report += `  ${date} | ${lead.customer_name} | ${car || "車種未選択"} | ${statusLabel[lead.status] || lead.status}\n`;
    }
    report += `\n`;
  }

  report += `──────────────\n`;
  report += `管理画面: https://220.158.16.69:4002/admin\n`;

  await transporter.sendMail({
    from: FROM,
    to: ADMIN_EMAIL,
    subject: `【週次レポート】査定依頼 ${totalThisWeek.cnt}件（${periodFrom}〜${periodTo}）`,
    text: report,
  });

  console.log(`Weekly report sent: ${totalThisWeek.cnt} leads this week`);
}

main().catch((err) => {
  console.error("Weekly report error:", err);
  process.exit(1);
});
