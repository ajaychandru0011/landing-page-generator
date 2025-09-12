/**
 * API handler for lead form submissions
 * This is a simple implementation that logs the data
 * In a real application, you would store this data in a database
 */

export async function POST(request) {
  try {
    const data = await request.json();

    // Log the data (in a real app, you would save to a database)
    console.log("Lead form submission:", data);

    // Add some validation here in a real app
    if (!data.email && !data.phone) {
      return Response.json(
        { error: "Email or phone is required" },
        { status: 400 }
      );
    }

    // Store referrer information
    const referer = request.headers.get("referer") || "unknown";
    const leadData = {
      ...data,
      submitted_at: new Date().toISOString(),
      source_page: referer,
    };

    // Here you would normally save to a database
    // For demo purposes, we'll just log it
    console.log("Processed lead data:", leadData);

    // Return success response
    return Response.json({ success: true });
  } catch (error) {
    console.error("Error processing lead:", error);
    return Response.json(
      { error: "Failed to process submission" },
      { status: 500 }
    );
  }
}
