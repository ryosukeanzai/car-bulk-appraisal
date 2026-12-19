import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@/payload.config";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const payload = await getPayload({ config });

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
