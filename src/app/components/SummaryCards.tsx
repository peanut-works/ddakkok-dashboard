import { Users, ScanLine, AlertTriangle, XCircle } from "lucide-react";
import type { SafetyCheckListItemResponse, ChildListItemResponse } from "../api";

interface SummaryCardsProps {
  checks?: SafetyCheckListItemResponse[];
  children?: ChildListItemResponse[];
}

export function SummaryCards({ checks, children }: SummaryCardsProps) {
  const today = new Date().toISOString().slice(0, 10);
  const todayChecks = checks?.filter((c) => c.created_at.startsWith(today)) ?? null;

  const totalChildren = children?.filter((c) => c.is_active).length;
  const todayTotal = todayChecks?.length;
  const todayWarn = todayChecks?.filter((c) => c.overall_status === "WARN").length;
  const todayFail = todayChecks?.filter(
    (c) => c.overall_status === "FAIL" || c.overall_status === "EXPIRED"
  ).length;

  const cards = [
    {
      icon: Users,
      iconColor: "#2A66F7",
      iconBg: "#EBF1FF",
      label: "등록 아동",
      value: totalChildren != null ? `${totalChildren}명` : "28명",
      diff: "",
      diffPositive: null as boolean | null,
      diffLabel: "활성 아동",
    },
    {
      icon: ScanLine,
      iconColor: "#2A66F7",
      iconBg: "#EBF1FF",
      label: "오늘 분석 제품",
      value: todayTotal != null ? `${todayTotal}개` : "18개",
      diff: "",
      diffPositive: null as boolean | null,
      diffLabel: "오늘 기준",
    },
    {
      icon: AlertTriangle,
      iconColor: "#C9A800",
      iconBg: "#FFF8CC",
      label: "주의 필요",
      value: todayWarn != null ? `${todayWarn}개` : "7개",
      diff: "",
      diffPositive: null as boolean | null,
      diffLabel: "오늘 기준",
    },
    {
      icon: XCircle,
      iconColor: "#FF6B6B",
      iconBg: "#FFF0F0",
      label: "사용 보류",
      value: todayFail != null ? `${todayFail}개` : "2개",
      diff: "",
      diffPositive: null as boolean | null,
      diffLabel: "오늘 기준",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "16px",
        marginBottom: "24px",
        fontFamily: "Pretendard, sans-serif",
      }}
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "16px",
              padding: "20px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 0 1px rgba(0,0,0,0.04)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
              <span style={{ fontSize: "13px", color: "#6B7280", fontWeight: 500 }}>{card.label}</span>
              <div
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "10px",
                  backgroundColor: card.iconBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={17} color={card.iconColor} strokeWidth={2.5} />
              </div>
            </div>
            <div style={{ fontSize: "26px", fontWeight: 700, color: "#1A1D23", lineHeight: "1.1", marginBottom: "6px" }}>
              {card.value}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <span style={{ fontSize: "12px", color: "#6B7280" }}>{card.diffLabel}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
