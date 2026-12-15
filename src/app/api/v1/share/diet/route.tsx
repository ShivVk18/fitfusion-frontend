import { ImageResponse } from "next/og";
import { ApiError, fail } from "@/lib/api-response";
import { getAuthUser } from "@/lib/auth";
import { toDietPlan, type DietPlan } from "@/lib/meals";
import { ImageLogo, SKY, urbanistFonts } from "@/lib/share-image";
import { todayService } from "@/services/today.service";

const WIDTH = 1080;

/** Rough height of one meal block, so the image fits the plan with no big gap or cut-off. */
const mealHeight = (meal: DietPlan["meals"][number]) => 150 + meal.items.length * 50;

/** The signed-in user's latest diet chart as a PNG, ready to save or print. */
export async function GET() {
  const user = await getAuthUser();
  if (!user) return fail(new ApiError(401, "Unauthorized"));
  let plan: DietPlan | null;
  try {
    const data = await todayService.getMeals(user.id);
    plan = toDietPlan(data.plan ? [data.plan] : []);
  } catch (error) {
    return fail(error);
  }
  if (!plan || plan.meals.length === 0) return fail(new ApiError(404, "Make a meal plan first."));

  const height = 640 + plan.meals.reduce((sum, meal) => sum + mealHeight(meal) + 20, 0);
  const made = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: 64,
          gap: 28,
          background: "#EEF3F6",
          color: "#0F1720",
          fontFamily: "Urbanist",
          fontWeight: 500,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <ImageLogo size={60} />
          <div style={{ display: "flex", fontSize: 28, color: "#5B6872" }}>{made}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", borderRadius: 48, padding: 48, background: SKY }}>
          <div style={{ display: "flex", fontSize: 32, color: "#2C3A44" }}>My daily diet chart</div>
          <div style={{ display: "flex", gap: 56, marginTop: 18 }}>
            {[
              [plan.protein, "protein"],
              [`${plan.calories}`, "kcal"],
            ].map(([value, label]) => (
              <div key={label} style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                <span style={{ fontSize: 110, fontWeight: 300, lineHeight: 1, letterSpacing: -4 }}>{value}</span>
                <span style={{ fontSize: 34, color: "#2C3A44" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {plan.meals.map((meal, i) => (
          <div
            key={`${meal.name}-${i}`}
            style={{ display: "flex", flexDirection: "column", borderRadius: 40, padding: "36px 44px", background: "#FFFFFF" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 24 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
                <span style={{ fontSize: 42 }}>{meal.name}</span>
                {meal.time && <span style={{ fontSize: 28, color: "#5B6872" }}>{meal.time}</span>}
              </div>
              {meal.protein && (
                <span style={{ display: "flex", fontSize: 30, padding: "8px 22px", borderRadius: 999, background: "#D9F36B" }}>
                  {meal.protein}
                </span>
              )}
            </div>
            <div style={{ display: "flex", flexDirection: "column", marginTop: 16, gap: 10 }}>
              {meal.items.map((item, j) => (
                <div key={j} style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32, fontWeight: 300 }}>
                  <div style={{ display: "flex", width: 10, height: 10, borderRadius: 999, background: "#8FA82C" }} />
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}

        <div style={{ display: "flex", marginTop: "auto", fontSize: 28, color: "#5B6872" }}>
          Made with FitFusion · free AI fitness coach
        </div>
      </div>
    ),
    {
      width: WIDTH,
      height,
      fonts: await urbanistFonts(),
      headers: {
        "Cache-Control": "private, no-store",
        "Content-Disposition": 'attachment; filename="fitfusion-diet-chart.png"',
      },
    }
  );
}
