import { ImageResponse } from "next/og";
import { ApiError, fail } from "@/lib/api-response";
import { getAuthUser } from "@/lib/auth";
import { VOLT_GRADIENT, antonFont, imageCard } from "@/lib/share-image";
import { todayService, type TodayData } from "@/services/today.service";

/** The signed-in user's streak card as a PNG. Only they can make it; sharing it is up to them. */
export async function GET() {
  const user = await getAuthUser();
  if (!user) return fail(new ApiError(401, "Unauthorized"));
  let today: TodayData;
  try {
    today = await todayService.getToday(user.id);
  } catch (error) {
    return fail(error);
  }
  const { streak, trainedDays, weeklyVolume, sessionsThisWeek } = today;
  const kilos = weeklyVolume.reduce((sum, d) => sum + d.kilos, 0);
  const stats = [
    ["WORKOUTS THIS WEEK", String(sessionsThisWeek)],
    ["KILOS LIFTED", kilos.toLocaleString("en-IN")],
  ];
  const weeks = [0, 7, 14, 21].map((i) => trainedDays.slice(i, i + 7));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#E9E9E1",
          color: "#111",
          fontFamily: "Anton",
        }}
      >
        <div style={{ display: "flex", fontSize: 52 }}>FITFUSION</div>
        <div
          style={{
            ...imageCard,
            flexDirection: "column",
            padding: "12px 56px 36px",
            background: VOLT_GRADIENT,
          }}
        >
          <div style={{ display: "flex", fontSize: 200, lineHeight: 1.2 }}>
            {`${streak} ${streak === 1 ? "DAY" : "DAYS"}`}
          </div>
          <div style={{ display: "flex", fontSize: 52 }}>TRAINING STREAK</div>
        </div>
        <div
          style={{
            ...imageCard,
            flexDirection: "column",
            gap: 14,
            padding: 40,
            background: "#FFF",
          }}
        >
          {weeks.map((week) => (
            <div key={week[0].date} style={{ display: "flex", gap: 14 }}>
              {week.map((day) => (
                <div
                  key={day.date}
                  style={{
                    display: "flex",
                    flex: 1,
                    height: 44,
                    border: "4px solid #111",
                    borderRadius: 12,
                    background: day.trained ? "#C6F432" : "#FFF",
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 36 }}>
          {stats.map(([label, value]) => (
            <div
              key={label}
              style={{
                ...imageCard,
                flex: 1,
                flexDirection: "column",
                padding: "20px 36px 28px",
                background: "#FFF",
              }}
            >
              <div style={{ display: "flex", fontSize: 72 }}>{value}</div>
              <div style={{ display: "flex", fontSize: 30 }}>{label}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 40 }}>EAT MESS. LIFT HEAVY. PAY ₹0.</div>
      </div>
    ),
    {
      width: 1080,
      height: 1350,
      fonts: [await antonFont()],
      headers: { "Cache-Control": "private, no-store" },
    }
  );
}
