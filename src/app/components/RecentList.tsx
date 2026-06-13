import { CheckCircle2, AlertTriangle, XCircle, ChevronRight } from "lucide-react";
import type { SafetyCheckListItemResponse } from "../api";

interface RecentListProps {
  checks?: SafetyCheckListItemResponse[];
}

const statusConfig = {
  PASS: { icon: CheckCircle2, color: "#2A66F7", bg: "#EBF1FF", label: "안전" },
  WARN: { icon: AlertTriangle, color: "#C9A800", bg: "#FFF8CC", label: "주의 필요" },
  FAIL: { icon: XCircle, color: "#FF6B6B", bg: "#FFF0F0", label: "사용 보류" },
  EXPIRED: { icon: XCircle, color: "#FF6B6B", bg: "#FFF0F0", label: "유통기한 초과" },
  UNKNOWN: { icon: AlertTriangle, color: "#C9A800", bg: "#FFF8CC", label: "확인 필요" },
} as const;

function getStatusCfg(status: string) {
  return statusConfig[status as keyof typeof statusConfig] ?? statusConfig.UNKNOWN;
}

function formatTime(isoString: string): string {
  const dt = new Date(isoString);
  const todayStr = new Date().toISOString().slice(0, 10);
  const dtStr = isoString.slice(0, 10);
  if (dtStr === todayStr) {
    return `${String(dt.getHours()).padStart(2, "0")}:${String(dt.getMinutes()).padStart(2, "0")}`;
  }
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (dtStr === yesterday.toISOString().slice(0, 10)) {
    return `어제 ${String(dt.getHours()).padStart(2, "0")}:${String(dt.getMinutes()).padStart(2, "0")}`;
  }
  return dtStr;
}

const MOCK_CHECKS: SafetyCheckListItemResponse[] = [
  { id: 1, product: { id: 1, name: "퓨어 물티슈 캡형 (100매)", category: "WET_TISSUE" }, classroom_id: 1, overall_status: "PASS", pass_count: 18, warn_count: 0, fail_count: 0, expired_count: 0, unknown_count: 0, total_count: 18, children: [], created_at: new Date().toISOString() },
  { id: 2, product: { id: 2, name: "키즈 샴푸 (500ml)", category: "SHAMPOO" }, classroom_id: 1, overall_status: "WARN", pass_count: 16, warn_count: 2, fail_count: 0, expired_count: 0, unknown_count: 0, total_count: 18, children: [], created_at: new Date(Date.now() - 51 * 60000).toISOString() },
  { id: 3, product: { id: 3, name: "베이비 로션 (300ml)", category: "LOTION" }, classroom_id: 1, overall_status: "PASS", pass_count: 18, warn_count: 0, fail_count: 0, expired_count: 0, unknown_count: 0, total_count: 18, children: [], created_at: new Date(Date.now() - 80 * 60000).toISOString() },
  { id: 4, product: { id: 4, name: "유아용 세탁세제 (1L)", category: "DETERGENT" }, classroom_id: 1, overall_status: "FAIL", pass_count: 16, warn_count: 0, fail_count: 2, expired_count: 0, unknown_count: 0, total_count: 18, children: [], created_at: new Date(Date.now() - 24 * 60 * 60000).toISOString() },
];

export function RecentList({ checks }: RecentListProps) {
  const records = checks ?? MOCK_CHECKS;

  return (
    <div
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 0 1px rgba(0,0,0,0.04)",
        fontFamily: "Pretendard, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#1A1D23", margin: 0 }}>
          최근 분석 기록
        </h3>
        <button
          style={{
            display: "flex",
            alignItems: "center",
            gap: "3px",
            border: "none",
            backgroundColor: "transparent",
            color: "#2A66F7",
            fontSize: "13px",
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "Pretendard, sans-serif",
          }}
        >
          전체 보기 <ChevronRight size={14} />
        </button>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {records.map((record, idx) => {
          const cfg = getStatusCfg(record.overall_status);
          const Icon = cfg.icon;
          return (
            <div
              key={record.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 0",
                borderBottom: idx < records.length - 1 ? "1px solid #F0F0F4" : "none",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    backgroundColor: cfg.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={17} color={cfg.color} strokeWidth={2.5} />
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#1A1D23", marginBottom: "2px" }}>
                    {record.product.name}
                  </div>
                  <div style={{ fontSize: "11px", color: "#6B7280" }}>{formatTime(record.created_at)}</div>
                </div>
              </div>
              <span
                style={{
                  backgroundColor: cfg.bg,
                  color: cfg.color,
                  fontSize: "11px",
                  fontWeight: 700,
                  padding: "3px 10px",
                  borderRadius: "20px",
                  whiteSpace: "nowrap",
                }}
              >
                {cfg.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
