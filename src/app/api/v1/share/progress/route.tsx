import { ImageResponse } from "next/og";
import { ApiError, fail } from "@/lib/api-response";
import { getAuthUser } from "@/lib/auth";
import { ImageLogo, SKY, urbanistFonts } from "@/lib/share-image";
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
    ["workouts this week", String(sessionsThisWeek)],
    ["kilos lifted this week", kilos.toLocaleString("en-IN")],
  ];
  const weeks = [0, 7, 14, 21].map((i) => trainedDays.slice(i, i + 7));

  const card = { display: "flex", flexDirection: "column", borderRadius: 56, padding: 52 } as const;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "#EEF3F6",
          color: "#0F1720",
          fontFamily: "Urbanist",
          fontWeight: 500,
        }}
      >
        <ImageLogo size={72} />
        <div style={{ ...card, background: SKY }}>
          <div style={{ display: "flex", fontSize: 260, fontWeight: 300, lineHeight: 1, letterSpacing: -10 }}>{streak}</div>
          <div style={{ display: "flex", marginTop: 12, fontSize: 48 }}>
            day training streak
          </div>
        </div>
        <div style={{ ...card, gap: 14, background: "#FFFFFF" }}>
          {weeks.map((week) => (
            <div key={week[0].date} style={{ display: "flex", gap: 14 }}>
              {week.map((day) => (
                <div
                  key={day.date}
                  style={{
                    display: "flex",
                    flex: 1,
                    height: 48,
                    borderRadius: 18,
                    background: day.trained ? "#8FA82C" : "#E1E8ED",
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 28 }}>
          {stats.map(([label, value]) => (
            <div key={label} style={{ ...card, flex: 1, padding: 44, background: "#FFFFFF" }}>
              <div style={{ display: "flex", fontSize: 92, fontWeight: 300, lineHeight: 1, letterSpacing: -3 }}>{value}</div>
              <div style={{ display: "flex", marginTop: 12, fontSize: 32, color: "#5B6872" }}>{label}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 36 }}>Train smarter on mess food. Pay nothing. Ever.</div>
      </div>
    ),
    {
      width: 1080,
      height: 1350,
      fonts: await urbanistFonts(),
      headers: { "Cache-Control": "private, no-store" },
    }
  );
}
