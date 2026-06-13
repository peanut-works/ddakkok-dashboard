import { AlertOctagon, CalendarX } from "lucide-react";
import type { RecallAlertResponse, ExpiryAlertResponse } from "../api";

interface NotificationPanelProps {
  recallAlerts?: RecallAlertResponse[];
  expiryAlerts?: ExpiryAlertResponse[];
}

function calcDDay(expiryDateStr: string): string {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(expiryDateStr);
  expiry.setHours(0, 0, 0, 0);
  const diff = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diff < 0) return `D+${Math.abs(diff)}`;
  if (diff === 0) return "D-Day";
  return `D-${diff}`;
}

const MOCK_RECALL: RecallAlertResponse[] = [
  {
    id: 1,
    product_name: "마이디데이 브로멜라인",
    manufacturer: "주식회사 피비에이치",
    category: "식품",
    reason: "알레르기 유발 원료 미표시",
    recall_date: "2026-04-23",
    action_guide: "섭취를 중단하고 구입처에 반품하세요.",
    severity: "HIGH",
    is_new: true,
  },
];

const MOCK_EXPIRY: ExpiryAlertResponse[] = [
  { product_id: 108, product_name: "베이비 로션", expiry_date: "2026-06-19", alert_type: "EXPIRING", message: "유통기한 임박", severity: "HIGH" },
  { product_id: 109, product_name: "키즈 선크림", expiry_date: "2026-06-24", alert_type: "EXPIRING", message: "유통기한 임박", severity: "MEDIUM" },
  { product_id: 110, product_name: "올리브 샴푸", expiry_date: "2026-06-27", alert_type: "EXPIRING", message: "유통기한 임박", severity: "MEDIUM" },
];

export function NotificationPanel({ recallAlerts, expiryAlerts }: NotificationPanelProps) {
  const recalls = recallAlerts ?? MOCK_RECALL;
  const expiries = expiryAlerts ?? MOCK_EXPIRY;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        fontFamily: "Pretendard, sans-serif",
      }}
    >
      {/* Recall Alerts */}
      <div
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: "16px",
          padding: "20px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 0 1px rgba(0,0,0,0.04)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
          <AlertOctagon size={16} color="#FF6B6B" strokeWidth={2.5} />
          <h3 style={{ fontSize: "14px", fontWeight: 700, color: "#1A1D23", margin: 0, flex: 1 }}>
            리콜 알림
          </h3>
          <span
            style={{
              backgroundColor: "#FF6B6B",
              color: "#FFFFFF",
              borderRadius: "20px",
              padding: "1px 8px",
              fontSize: "11px",
              fontWeight: 700,
            }}
          >
            {recalls.length}
          </span>
        </div>
        {recalls.length === 0 ? (
          <p style={{ fontSize: "12px", color: "#6B7280", textAlign: "center", margin: "8px 0" }}>
            현재 리콜 알림이 없습니다.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {recalls.map((alert, idx) => (
              <div
                key={alert.id}
                style={{
                  padding: "10px 10px",
                  borderRadius: "10px",
                  backgroundColor: idx === 0 ? "#FFF5F5" : "#FAFAFA",
                  border: idx === 0 ? "1px solid #FFCACA" : "1px solid transparent",
                  marginBottom: idx < recalls.length - 1 ? "4px" : "0",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "3px" }}>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: "#1A1D23" }}>
                    {alert.product_name}
                  </span>
                  {alert.is_new && (
                    <span
                      style={{
                        backgroundColor: "#FF6B6B",
                        color: "#FFFFFF",
                        fontSize: "9px",
                        fontWeight: 700,
                        padding: "2px 6px",
                        borderRadius: "6px",
                      }}
                    >
                      NEW
                    </span>
                  )}
                </div>
                <p style={{ fontSize: "11px", color: "#6B7280", margin: 0, lineHeight: "1.4" }}>
                  {alert.reason}
                </p>
                <p style={{ fontSize: "10px", color: "#9CA3AF", margin: "2px 0 0", lineHeight: "1.3" }}>
                  {alert.manufacturer} · {alert.recall_date}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Expiry Products */}
      <div
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: "16px",
          padding: "20px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 0 1px rgba(0,0,0,0.04)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
          <CalendarX size={16} color="#C9A800" strokeWidth={2.5} />
          <h3 style={{ fontSize: "14px", fontWeight: 700, color: "#1A1D23", margin: 0, flex: 1 }}>
            유효기간 임박 제품
          </h3>
          <span
            style={{
              backgroundColor: "#FFF8CC",
              color: "#C9A800",
              borderRadius: "20px",
              padding: "1px 8px",
              fontSize: "11px",
              fontWeight: 700,
            }}
          >
            {expiries.length}
          </span>
        </div>
        {expiries.length === 0 ? (
          <p style={{ fontSize: "12px", color: "#6B7280", textAlign: "center", margin: "8px 0" }}>
            유효기간 임박 제품이 없습니다.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {expiries.map((product) => {
              const dDay = calcDDay(product.expiry_date);
              const isExpired = product.alert_type === "EXPIRED";
              return (
                <div
                  key={product.product_id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 12px",
                    borderRadius: "10px",
                    backgroundColor: "#FAFAFA",
                    border: "1px solid #E4E6EA",
                  }}
                >
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: 700, color: "#1A1D23", marginBottom: "2px" }}>
                      {product.product_name}
                    </div>
                    <div style={{ fontSize: "10px", color: "#6B7280" }}>
                      {product.expiry_date} {isExpired ? "만료됨" : "만료"}
                    </div>
                  </div>
                  <span
                    style={{
                      backgroundColor: isExpired ? "#FFF0F0" : "#FFF8CC",
                      color: isExpired ? "#FF6B6B" : "#C9A800",
                      fontSize: "11px",
                      fontWeight: 700,
                      padding: "4px 10px",
                      borderRadius: "20px",
                      whiteSpace: "nowrap",
                      border: `1px solid ${isExpired ? "#FFCACA" : "#F5E88A"}`,
                    }}
                  >
                    {dDay}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
