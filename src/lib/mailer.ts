import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "integer754@gmail.com",
    pass: "naqcjiehzzcixurf",
  },
});

const FROM = "車買取一括査定 <integer754@gmail.com>";

type LeadInfo = {
  customerName: string;
  email: string;
  phone: string;
  postalCode?: string;
  makerName?: string;
  modelName?: string;
  year?: number;
  mileage?: string;
  condition?: string;
  comment?: string;
};

const conditionLabel: Record<string, string> = {
  excellent: "非常に良い",
  good: "良い",
  fair: "普通",
  repaired: "修復歴あり",
  not_running: "不動車",
};

const mileageLabel: Record<string, string> = {
  "10000": "〜1万km",
  "30000": "1〜3万km",
  "50000": "3〜5万km",
  "70000": "5〜7万km",
  "100000": "7〜10万km",
  "150000": "10〜15万km",
  "200000": "15万km以上",
};

function carSummary(lead: LeadInfo): string {
  const parts = [
    lead.makerName,
    lead.modelName,
    lead.year ? lead.year + "年式" : null,
    lead.mileage ? (mileageLabel[lead.mileage] || lead.mileage + "km") : null,
    lead.condition ? conditionLabel[lead.condition] : null,
  ].filter(Boolean);
  return parts.join(" / ");
}

export async function sendDealerNotification(
  dealerEmail: string,
  dealerName: string,
  lead: LeadInfo,
) {
  await transporter.sendMail({
    from: FROM,
    to: dealerEmail,
    subject: "【新規査定依頼】" + (lead.makerName || "") + " " + (lead.modelName || "") + " - " + lead.customerName + "様",
    text: dealerName + " 御中\n\n新しい査定依頼が届きました。\n\n━━━ 車両情報 ━━━\n" + carSummary(lead) + "\n" + (lead.comment ? "備考: " + lead.comment + "\n" : "") + "\n━━━ お客様情報 ━━━\nお名前: " + lead.customerName + "\n電話番号: " + lead.phone + "\nメール: " + lead.email + "\n" + (lead.postalCode ? "郵便番号: " + lead.postalCode + "\n" : "") + "\nお早めにご連絡をお願いいたします。\n\n──────────────\n車買取一括査定\n",
  });
}

export async function sendUserConfirmation(lead: LeadInfo, dealerCount: number) {
  await transporter.sendMail({
    from: FROM,
    to: lead.email,
    subject: "【査定依頼完了】" + dealerCount + "社に査定を依頼しました",
    text: lead.customerName + " 様\n\nこの度は車買取一括査定をご利用いただきありがとうございます。\n以下の内容で " + dealerCount + "社 の買取業者に査定依頼を送信しました。\n\n━━━ ご依頼内容 ━━━\n" + carSummary(lead) + "\n\n━━━ 今後の流れ ━━━\n1. 各買取業者から順次ご連絡いたします（電話またはメール）\n2. 各社の査定額を比較してください\n3. 最も条件の良い業者をお選びください\n\n※ 査定は無料です。売却の義務はございません。\n※ ご不明な点がございましたら、このメールにご返信ください。\n\n──────────────\n車買取一括査定\n",
  });
}
