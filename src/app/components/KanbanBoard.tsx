import { CheckCircle2, AlertTriangle, XCircle, ChevronRight } from "lucide-react";
import type { SafetyCheckListItemResponse, SafetyCheckChild } from "../api";

interface KanbanBoardProps {
  latestCheck?: SafetyCheckListItemResponse | null;
}

function ColumnHeader({
  icon,
  label,
  count,
  accentColor,
  accentBg,
}: {
  icon: React.ReactNode;
  label: string;
  count: number;
  accentColor: string;
  accentBg: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "10px 16px",
        borderRadius: "10px",
        backgroundColor: accentBg,
        marginBottom: "12px",
      }}
    >
      {icon}
      <span style={{ fontSize: "14px", fontWeight: 700, color: accentColor, flex: 1 }}>{label}</span>
      <span
        style={{
          backgroundColor: accentColor,
          color: "#FFFFFF",
          borderRadius: "20px",
          padding: "1px 9px",
          fontSize: "12px",
          fontWeight: 700,
        }}
      >
        {count}명
      </span>
    </div>
  );
}

function SafeChildCard({ child }: { child: SafetyCheckChild }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 12px",
        borderRadius: "10px",
        border: "1px solid #E4E6EA",
        backgroundColor: "#FAFAFA",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <div
          style={{
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            backgroundColor: "#EBF1FF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "11px",
            fontWeight: 700,
            color: "#2A66F7",
          }}
        >
          {child.child_name[0]}
        </div>
        <span style={{ fontSize: "13px", fontWeight: 600, color: "#1A1D23" }}>{child.child_name}</span>
      </div>
    </div>
  );
}

function WarnChildCard({ child, accentColor, accentBg, borderColor }: { child: SafetyCheckChild; accentColor: string; accentBg: string; borderColor: string }) {
  return (
    <div
      style={{
        padding: "10px 12px",
        borderRadius: "10px",
        border: `1px solid ${borderColor}`,
        backgroundColor: accentBg,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", marginBottom: "4px" }}>
        <div
          style={{
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            backgroundColor: accentColor + "33",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "11px",
            fontWeight: 700,
            color: accentColor,
            marginRight: "8px",
          }}
        >
          {child.child_name[0]}
        </div>
        <span style={{ fontSize: "13px", fontWeight: 600, color: "#1A1D23" }}>{child.child_name}</span>
      </div>
      <span style={{ fontSize: "11px", color: accentColor, fontWeight: 500, paddingLeft: "36px" }}>
        {child.status_label}
      </span>
    </div>
  );
}

const MOCK_CHECK: SafetyCheckListItemResponse = {
  id: 0,
  product: { id: 1, name: "퓨어 물티슈 캡형 (100매)", category: "WET_TISSUE" },
  classroom_id: 1,
  overall_status: "WARN",
  pass_count: 18,
  warn_count: 7,
  fail_count: 2,
  expired_count: 0,
  unknown_count: 0,
  total_count: 27,
  children: [
    { child_id: 1, child_name: "김서준", status: "PASS", status_label: "사용 가능" },
    { child_id: 2, child_name: "이지은", status: "PASS", status_label: "사용 가능" },
    { child_id: 3, child_name: "박민준", status: "PASS", status_label: "사용 가능" },
    { child_id: 4, child_name: "최서연", status: "PASS", status_label: "사용 가능" },
    { child_id: 5, child_name: "정도윤", status: "PASS", status_label: "사용 가능" },
    { child_id: 6, child_name: "이유나", status: "WARN", status_label: "피부 자극 성분 주의" },
    { child_id: 7, child_name: "강하준", status: "WARN", status_label: "향료 알레르기 주의" },
    { child_id: 8, child_name: "한서연", status: "WARN", status_label: "접촉성 주의 성분" },
    { child_id: 9, child_name: "오지호", status: "WARN", status_label: "피부 민감 주의" },
    { child_id: 10, child_name: "송민재", status: "WARN", status_label: "향료 알레르기 주의" },
    { child_id: 11, child_name: "조하나", status: "FAIL", status_label: "MIT 성분 포함" },
    { child_id: 12, child_name: "임도현", status: "FAIL", status_label: "CMIT/MIT 포함" },
  ],
  created_at: new Date().toISOString(),
};

export function KanbanBoard({ latestCheck }: KanbanBoardProps) {
  const check = latestCheck ?? MOCK_CHECK;
  const safeChildren = check.children.filter((c) => c.status === "PASS");
  const warnChildren = check.children.filter((c) => c.status === "WARN");
  const failChildren = check.children.filter((c) => c.status === "FAIL" || c.status === "EXPIRED" || c.status === "UNKNOWN");

  const safeCount = check.pass_count;
  const warnCount = check.warn_count;
  const failCount = check.fail_count + check.expired_count + check.unknown_count;

  const PREVIEW_LIMIT = 5;

  return (
    <div
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: "16px",
        padding: "20px",
        marginBottom: "24px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 0 1px rgba(0,0,0,0.04)",
        fontFamily: "Pretendard, sans-serif",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
        <h2 style={{ fontSize: "16px", fontWeight: 700, color: "#1A1D23", margin: 0 }}>
          아동별 안전 판정 현황
        </h2>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "5px 10px",
            borderRadius: "8px",
            backgroundColor: "#F5F6FA",
            border: "1.5px solid #E4E6EA",
          }}
        >
          <span style={{ fontSize: "12px", color: "#3D4350", fontWeight: 500 }}>
            분석 제품: {check.product.name}
          </span>
        </div>
        <button
          style={{
            padding: "5px 12px",
            borderRadius: "8px",
            border: "1.5px solid #2A66F7",
            backgroundColor: "#FFFFFF",
            color: "#2A66F7",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "Pretendard, sans-serif",
          }}
        >
          다른 제품 선택
        </button>
      </div>

      {/* 3 Columns */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
        {/* Safe */}
        <div>
          <ColumnHeader
            icon={<CheckCircle2 size={16} color="#2A66F7" strokeWidth={2.5} />}
            label="안전"
            count={safeCount}
            accentColor="#2A66F7"
            accentBg="#EBF1FF"
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {safeChildren.slice(0, PREVIEW_LIMIT).map((child) => (
              <SafeChildCard key={child.child_id} child={child} />
            ))}
            {safeCount > PREVIEW_LIMIT && (
              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "4px",
                  padding: "8px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "transparent",
                  color: "#2A66F7",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "Pretendard, sans-serif",
                }}
              >
                전체 {safeCount}명 보기 <ChevronRight size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Warn */}
        <div>
          <ColumnHeader
            icon={<AlertTriangle size={16} color="#C9A800" strokeWidth={2.5} />}
            label="주의 필요"
            count={warnCount}
            accentColor="#C9A800"
            accentBg="#FFF8CC"
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {warnChildren.slice(0, PREVIEW_LIMIT).map((child) => (
              <WarnChildCard
                key={child.child_id}
                child={child}
                accentColor="#C9A800"
                accentBg="#FFFEF0"
                borderColor="#F5E88A"
              />
            ))}
            {warnCount > PREVIEW_LIMIT && (
              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "4px",
                  padding: "8px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "transparent",
                  color: "#C9A800",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "Pretendard, sans-serif",
                }}
              >
                전체 {warnCount}명 보기 <ChevronRight size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Fail */}
        <div>
          <ColumnHeader
            icon={<XCircle size={16} color="#FF6B6B" strokeWidth={2.5} />}
            label="사용 보류"
            count={failCount}
            accentColor="#FF6B6B"
            accentBg="#FFF0F0"
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {failChildren.slice(0, PREVIEW_LIMIT).map((child) => (
              <WarnChildCard
                key={child.child_id}
                child={child}
                accentColor="#FF6B6B"
                accentBg="#FFF8F8"
                borderColor="#FFCACA"
              />
            ))}
            {failCount > PREVIEW_LIMIT && (
              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "4px",
                  padding: "8px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "transparent",
                  color: "#FF6B6B",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "Pretendard, sans-serif",
                }}
              >
                전체 {failCount}명 보기 <ChevronRight size={13} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
