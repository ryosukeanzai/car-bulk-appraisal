import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@/payload.config";
import { sendDealerNotification, sendUserConfirmation } from "@/lib/mailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const payload = await getPayload({ config });

    // Resolve maker/model names for emails
    let makerName: string | undefined;
    let modelName: string | undefined;
    if (body.maker) {
      try {
        const maker = await payload.findByID({ collection: "car-makers", id: body.maker });
        makerName = maker?.name;
      } catch {}
    }
    if (body.model) {
      try {
        const model = await payload.findByID({ collection: "car-models", id: body.model });
        modelName = model?.name;
      } catch {}
    }

    // Create the lead
    const lead = await payload.create({
      collection: "leads",
      data: {
        customerName: body.customerName,
        email: body.email,
        phone: body.phone,
        postalCode: body.postalCode || undefined,
        maker: body.maker || undefined,
        model: body.model || undefined,
        year: body.year ? Number(body.year) : undefined,
        mileage: body.mileage ? Number(body.mileage) : undefined,
        condition: body.condition || undefined,
        comment: body.comment || undefined,
        status: "new",
      },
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

    // Notify each dealer
    for (const dealer of dealers.docs) {
      emailPromises.push(
        sendDealerNotification(
          dealer.email as string,
          dealer.companyName as string,
          leadInfo,
        ).catch((err) => console.error("Dealer email failed:", dealer.email, err.message))
      );
    }

    // Send user confirmation
    emailPromises.push(
      sendUserConfirmation(leadInfo, dealers.docs.length)
        .catch((err) => console.error("User confirmation email failed:", err.message))
    );

    // Fire and forget - don't await to keep response fast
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
