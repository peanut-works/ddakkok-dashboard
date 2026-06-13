import { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { SummaryCards } from "../components/SummaryCards";
import { KanbanBoard } from "../components/KanbanBoard";
import { AnalyticsCharts } from "../components/AnalyticsCharts";
import { RecentList } from "../components/RecentList";
import { NotificationPanel } from "../components/NotificationPanel";
import {
  api,
  type UserContext,
  type DashboardSummaryResponse,
  type SafetyCheckListItemResponse,
  type ChildListItemResponse,
} from "../api";

export function DashboardPage() {
  const [user, setUser] = useState<UserContext | null>(null);
  const [summary, setSummary] = useState<DashboardSummaryResponse | null>(null);
  const [safetyChecks, setSafetyChecks] = useState<SafetyCheckListItemResponse[] | undefined>(undefined);
  const [children, setChildren] = useState<ChildListItemResponse[] | undefined>(undefined);

  useEffect(() => {
    async function load() {
      try {
        const me = await api.getMe();
        setUser(me);

        const classroomId = me.classroom?.id;

        const [dashSummary, checks] = await Promise.all([
          api.getDashboardSummary(classroomId).catch(() => null),
          api.getSafetyChecks(classroomId, 30).catch(() => undefined as SafetyCheckListItemResponse[] | undefined),
        ]);

        if (dashSummary) setSummary(dashSummary);
        if (checks) setSafetyChecks(checks);

        if (classroomId) {
          const kids = await api.getChildren(classroomId).catch(() => undefined as ChildListItemResponse[] | undefined);
          if (kids) setChildren(kids);
        }
      } catch {
        // 데이터 로드 실패 시 mock 데이터로 폴백
      }
    }
    void load();
  }, []);

  const latestCheck = safetyChecks?.[0] ?? null;

  return (
    <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
      <div
        style={{
          flex: "0 0 75%",
          maxWidth: "75%",
          padding: "28px 20px 28px 28px",
          overflowY: "auto",
        }}
      >
        <Header user={user} />
        <SummaryCards checks={safetyChecks} children={children} />
        <KanbanBoard latestCheck={latestCheck} />
        <AnalyticsCharts />
        <RecentList checks={safetyChecks?.slice(0, 10)} />
      </div>
      <div
        style={{
          flex: "0 0 25%",
          maxWidth: "25%",
          padding: "28px 24px 28px 4px",
          overflowY: "auto",
          borderLeft: "1px solid #E4E6EA",
        }}
      >
        <h2
          style={{
            fontSize: "16px",
            fontWeight: 700,
            color: "#1A1D23",
            margin: "0 0 16px",
            fontFamily: "Pretendard, sans-serif",
          }}
        >
          알림
        </h2>
        <NotificationPanel
          recallAlerts={summary?.recall_alerts}
          expiryAlerts={summary?.expiry_alerts}
        />
      </div>
    </div>
  );
}
