import { useState } from "react";
import API from "../services/api";
import { useParams, useNavigate } from "react-router-dom";
import { commonStyles, theme } from "../styles";
import SupervisorSignature from "../components/SupervisorSignature";
import { checklistQuestions, getChecklistTypeName } from "../data/checklistQuestions";

const ChecklistPage = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState([]);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [supervisorSignature, setSupervisorSignature] = useState(null);

  const questions = checklistQuestions[type] || checklistQuestions.tablo;

  const handleAnswerChange = (index, field, value) => {
    const updated = [...formData];
    updated[index] = { ...updated[index], [field]: value };
    setFormData(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert("لطفاً عنوان چک‌لیست را وارد کنید");
      return;
    }
    setLoading(true);

    const cleanedData = questions.map((q, idx) => ({
      question: q,
      answer: formData[idx]?.answer || "",
      comment: formData[idx]?.comment || "",
    }));

    try {
      const data = new FormData();
      data.append("title", title);
      data.append("type", type);
      data.append("items", JSON.stringify(cleanedData));
      data.append("supervisorSignature", supervisorSignature || "");
      if (image) data.append("image", image);

      await API.post("/checklists", data, { headers: { "Content-Type": "multipart/form-data" } });

      alert("✅ چک‌لیست با موفقیت ذخیره شد");
      setFormData([]);
      setImage(null);
      setTitle("");
      setSupervisorSignature(null);
      navigate(-1);
    } catch (error) {
      console.error("Error creating checklist:", error);
      alert("❌ خطا در ذخیره چک‌لیست");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={commonStyles.pageContainer}>
      <div style={commonStyles.contentWrapper}>
        <div style={commonStyles.card}>
          <h2 style={commonStyles.title}>
            📝 چک‌لیست {getChecklistTypeName(type)}
          </h2>

          <form onSubmit={handleSubmit} style={{ width: "100%" }}>
            <div style={{ marginBottom: theme.spacing.lg, textAlign: "center" }}>
              <label style={{ display: "block", marginBottom: theme.spacing.sm, fontWeight: "600" }}>
                📌 عنوان چک‌لیست (کد یا محل):
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="مثلاً تابلو برق 12 یا بالابر 3"
                style={{
                  ...commonStyles.input,
                  maxWidth: "500px",
                  margin: "0 auto",
                }}
                required
              />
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
                  {questions.map((q, index) => (
                    <tr
                      key={index}
                      style={{
                        ...(index % 2 === 0 ? commonStyles.tableRowEven : {}),
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "rgba(112, 130, 56, 0.05)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor =
                          index % 2 === 0 ? "rgba(112, 130, 56, 0.02)" : "transparent";
                      }}
                    >
                      <td style={{ ...commonStyles.tableCell, width: "40%" }}>{q}</td>
                      {["دارد", "ندارد", "عدم کاربرد"].map((option) => (
                        <td key={option} style={commonStyles.tableCell}>
                          <input
                            type="radio"
                            name={`question-${index}`}
                            value={option}
                            checked={formData[index]?.answer === option}
                            onChange={(e) => handleAnswerChange(index, "answer", e.target.value)}
                            style={{
                              accentColor: theme.colors.primary,
                              width: "25px",
                              height: "18px",
                              cursor: "pointer",
                            }}
                          />
                        </td>
                      ))}
                      <td style={commonStyles.tableCell}>
                        <textarea
                          value={formData[index]?.comment || ""}
                          onChange={(e) => handleAnswerChange(index, "comment", e.target.value)}
                          style={{
                            ...commonStyles.textarea,
                            width: "90%",
                            minHeight: "35px",
                          }}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ marginTop: theme.spacing.lg, textAlign: "center" }}>
              <label style={{ display: "block", marginBottom: theme.spacing.sm, fontWeight: "600" }}>
                📸 آپلود عکس:
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                style={{
                  ...commonStyles.input,
                  maxWidth: "400px",
                  margin: "0 auto",
                  padding: theme.spacing.sm,
                }}
              />
            </div>

            <div style={{ marginTop: theme.spacing.lg }}>
              <SupervisorSignature onSignatureSave={setSupervisorSignature} />
            </div>

            <div style={commonStyles.buttonRow}>
              <button
                type="submit"
                disabled={loading}
                style={{
                  ...commonStyles.button,
                  opacity: loading ? 0.6 : 1,
                  cursor: loading ? "not-allowed" : "pointer",
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.target.style.backgroundColor = theme.colors.primaryHover;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    e.target.style.backgroundColor = theme.colors.primary;
                  }
                }}
              >
                {loading ? "در حال ذخیره..." : "ذخیره چک‌لیست"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChecklistPage;
