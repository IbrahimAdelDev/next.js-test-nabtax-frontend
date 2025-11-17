let latestSensorData = {
  temperature: null,
  humidity: null,
  sound: null,
  timestamp: null
};

export async function POST(req) {
  try {
    const body = await req.json();

    latestSensorData = {
      data: body.data,
      timestamp: Date.now()
    };

    return Response.json({ status: "ok" });
  } catch (error) {
    return Response.json({ error: "Invalid format" }, { status: 400 });
  }
}

export async function GET() {
  return Response.json(latestSensorData);
}
