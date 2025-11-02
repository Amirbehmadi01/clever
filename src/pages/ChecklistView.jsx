import { useLocation, useNavigate } from "react-router-dom";
import { commonStyles, theme } from "../styles";
import { getChecklistTypeName } from "../data/checklistQuestions";

const ChecklistView = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const checklist = state?.checklist;

  if (!checklist) {
    return (
      <div style={commonStyles.pageContainer}>
        <div style={commonStyles.contentWrapper}>
          <p style={{ color: theme.colors.error, fontSize: "1.2rem" }}>❌ چک‌لیست یافت نشد.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={commonStyles.pageContainer}>
      <div style={commonStyles.contentWrapper}>
        <div style={commonStyles.card}>
          <h2 style={commonStyles.title}>
            📋 {checklist.title} - {getChecklistTypeName(checklist.type)}
          </h2>

          <div style={{ marginBottom: theme.spacing.lg, textAlign: "center", color: theme.colors.textMuted }}>
            <div>تاریخ تکمیل: {new Date(checklist.createdAt).toLocaleDateString("fa-IR")}</div>
          </div>

          <div style={{ overflowX: "auto", width: "100%" }}>
            <table style={commonStyles.table}>
              <thead>
                <tr>
                  <th style={commonStyles.tableHeader}>مغایرت</th>
                  <th style={commonStyles.tableHeader}>دارد</th>
                  <th style={commonStyles.tableHeader}>ندارد</th>
                  <th style={commonStyles.tableHeader}>عدم کاربرد</th>
                  <th style={commonStyles.tableHeader}>توضیحات</th>
                </tr>
              </thead>
              <tbody>
                {checklist.items.map((item, idx) => {
                  const hasAnswer = item.answer === "دارد" || item.answer === "ندارد" || item.answer === "عدم کاربرد";
                  return (
                    <tr
                      key={idx}
                      style={{
                        ...(idx % 2 === 0 ? commonStyles.tableRowEven : {}),
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "rgba(112, 130, 56, 0.05)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor =
                          idx % 2 === 0 ? "rgba(112, 130, 56, 0.02)" : "transparent";
                      }}
                    >
                      <td style={{ ...commonStyles.tableCell, width: "40%" }}>{item.question}</td>
                      <td style={commonStyles.tableCell}>
                        {item.answer === "دارد" ? "✓" : ""}
                      </td>
                      <td style={commonStyles.tableCell}>
                        {item.answer === "ندارد" ? (
                          <span style={{ color: theme.colors.error, fontWeight: "bold" }}>✗</span>
                        ) : (
                          ""
                        )}
                      </td>
                      <td style={commonStyles.tableCell}>
                        {item.answer === "عدم کاربرد" ? "—" : ""}
                      </td>
                      <td style={commonStyles.tableCell}>{item.comment || "-"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {checklist.image && (
            <div style={{ marginTop: theme.spacing.lg, textAlign: "center" }}>
              <label style={{ display: "block", marginBottom: theme.spacing.sm, fontWeight: "600" }}>
                📸 عکس ضمیمه:
              </label>
              <img
                src={`http://localhost:5000${checklist.image}`}
                alt="عکس چک‌لیست"
                style={{
                  maxWidth: "100%",
                  maxHeight: "400px",
                  borderRadius: theme.borderRadius.md,
                  border: `1px solid ${theme.colors.border}`,
                  boxShadow: "0 2px 8px rgba(112, 130, 56, 0.15)",
                }}
              />
            </div>
          )}

          {checklist.supervisorSignature && (
            <div style={{ marginTop: theme.spacing.lg }}>
              <label style={{ display: "block", marginBottom: theme.spacing.sm, fontWeight: "600", textAlign: "center" }}>
                ✍️ امضای نظارت‌کننده:
              </label>
              <div
                style={{
                  width: "100%",
                  maxWidth: "500px",
                  margin: "0 auto",
                  padding: theme.spacing.md,
                  backgroundColor: theme.colors.background,
                  border: `2px solid ${theme.colors.primary}`,
                  borderRadius: theme.borderRadius.lg,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <img
                  src={checklist.supervisorSignature}
                  alt="امضای نظارت‌کننده"
                  style={{
                    maxWidth: "100%",
                    maxHeight: "150px",
                    borderRadius: theme.borderRadius.md,
                  }}
                />
              </div>
            </div>
          )}

          <div style={{ ...commonStyles.buttonRow, marginTop: theme.spacing.lg }}>
            <button
              onClick={() => navigate(-1)}
              style={commonStyles.buttonSecondary}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = theme.colors.secondaryHover;
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = theme.colors.secondary;
              }}
            >
              🔙 بازگشت
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChecklistView;
