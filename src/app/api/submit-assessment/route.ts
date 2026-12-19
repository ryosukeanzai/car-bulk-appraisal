import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@/payload.config";
import { sendDealerNotification, sendUserConfirmation } from "@/lib/mailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const payload = await getPayload({ config });

    // Parse IDs as numbers for relationship fields
    const makerId = body.maker ? Number(body.maker) : undefined;
    const modelId = body.model ? Number(body.model) : undefined;

    // Resolve maker/model names for emails
    let makerName: string | undefined;
    let modelName: string | undefined;
    if (makerId) {
      try {
        const maker = await payload.findByID({ collection: "car-makers", id: makerId });
        makerName = maker?.name;
      } catch {}
    }
    if (modelId) {
      try {
        const model = await payload.findByID({ collection: "car-models", id: modelId });
        modelName = model?.name;
      } catch {}
    }

    // Create the lead
    const leadData: Record<string, any> = {
      customerName: body.customerName,
      email: body.email,
      phone: body.phone,
      status: "new",
    };
    if (body.postalCode) leadData.postalCode = body.postalCode;
    if (makerId) leadData.maker = makerId;
    if (modelId) leadData.model = modelId;
    if (body.year) leadData.year = Number(body.year);
    if (body.mileage) leadData.mileage = Number(body.mileage);
    if (body.condition) leadData.condition = body.condition;
    if (body.comment) leadData.comment = body.comment;

    const lead = await payload.create({
      collection: "leads",
      data: leadData,
    });

    // Find active dealers
    const dealers = await payload.find({
      collection: "dealers",
      where: { active: { equals: true } },
      limit: 10,
    });

    // Update lead with dealer assignments
    if (dealers.docs.length > 0) {
      await payload.update({
        collection: "leads",
        id: lead.id,
        data: {
          sentToDealers: dealers.docs.map((d) => d.id),
          status: "sent",
        },
      });
    }

    // Prepare lead info for emails
    const leadInfo = {
      customerName: body.customerName,
      email: body.email,
      phone: body.phone,
      postalCode: body.postalCode,
      makerName,
      modelName,
      year: body.year ? Number(body.year) : undefined,
      mileage: body.mileage,
      condition: body.condition,
      comment: body.comment,
    };

    // Send emails in background (don't block response)
    const emailPromises: Promise<void>[] = [];

    for (const dealer of dealers.docs) {
      emailPromises.push(
        sendDealerNotification(
          dealer.email as string,
          dealer.companyName as string,
          leadInfo,
        ).catch((err) => console.error("Dealer email failed:", dealer.email, err.message))
      );
    }

    emailPromises.push(
      sendUserConfirmation(leadInfo, dealers.docs.length)
        .catch((err) => console.error("User confirmation email failed:", err.message))
    );

    Promise.all(emailPromises).catch(() => {});

    return NextResponse.json({
      success: true,
      dealerCount: dealers.docs.length,
      leadId: lead.id,
    });
  } catch (err: any) {
    console.error("Submit assessment error:", err);
    return NextResponse.json(
      { success: false, error: "送信に失敗しました" },
      { status: 500 }
    );
  }
}
