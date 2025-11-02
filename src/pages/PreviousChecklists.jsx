import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import { commonStyles, theme } from "../styles";
import DownloadDropdown from "../components/DownloadDropdown";

const PreviousChecklists = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const [checklists, setChecklists] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchChecklists = async () => {
      try {
        const { data } = await API.get(`/checklists`, { params: { type } });
        setChecklists(data);
        setError("");
      } catch (err) {
        setError("خطا در دریافت چک‌لیست‌ها", err);
        setChecklists([]);
      }
    };

    if (type) fetchChecklists();
  }, [type]);


  const openImage = (image) => {
    if (!image) return;
    const url = image.startsWith("http") ? image : `http://localhost:5000${image}`;
    window.open(url, "_blank");
  };

  const startEdit = (checklist) => {
    setEditingId(checklist._id);
    setEditDraft({
      title: checklist.title || "",
      items: checklist.items.map((it) => ({
        question: it.question || "",
        answer: it.answer || "",
        comment: it.comment || "",
      })),
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditDraft(null);
  };

  const saveEdit = async (id) => {
    try {
      const { data } = await API.put(`/checklists/${id}`, {
        title: editDraft.title,
        items: editDraft.items,
      });
      setChecklists((prev) => prev.map((c) => (c._id === id ? data.checklist : c)));
      cancelEdit();
    } catch (e) {
      alert(e?.response?.data?.message || "به‌روزرسانی ناموفق بود");
    }
  };

  return (
    <div style={commonStyles.pageContainer}>
      <div style={commonStyles.contentWrapper}>
        <h2 style={commonStyles.title}>چک‌لیست‌های قبلی ({type})</h2>
        
        <div style={commonStyles.buttonRow}>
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

        {error && (
          <div
            style={{
              color: theme.colors.error,
              textAlign: "center",
              padding: theme.spacing.md,
              background: theme.colors.errorBg,
              borderRadius: theme.borderRadius.md,
              border: "1px solid #fca5a5",
              boxShadow: "0 2px 8px rgba(220, 38, 38, 0.15)",
              width: "100%",
              maxWidth: "800px",
            }}
          >
            {error}
          </div>
        )}

        {checklists.length === 0 && !error ? (
          <div
            style={{
              textAlign: "center",
              color: theme.colors.textMuted,
              padding: "40px 20px",
              fontSize: "1.1rem",
              background: theme.colors.background,
              borderRadius: theme.borderRadius.lg,
              boxShadow: "0 2px 8px rgba(112, 130, 56, 0.15)",
              border: "1px solid " + theme.colors.border,
              width: "100%",
              maxWidth: "600px",
            }}
          >
            چک‌لیستی برای این نوع ثبت نشده است.
          </div>
        ) : (
          <div
            style={{
              ...commonStyles.card,
              overflowX: "auto",
            }}
          >
            <table style={commonStyles.table}>
              <thead>
                <tr>
                  <th style={commonStyles.tableHeader}>عنوان</th>
                  <th style={commonStyles.tableHeader}>تاریخ تکمیل</th>
                  <th style={commonStyles.tableHeader}>عملیات</th>
                </tr>
              </thead>
              <tbody>
                {checklists.map((c, idx) => (
                  <tr
                    key={c._id}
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
                    <td style={commonStyles.tableCell}>
                      {editingId === c._id ? (
                        <input
                          value={editDraft.title}
                          onChange={(e) => setEditDraft({ ...editDraft, title: e.target.value })}
                          style={{
                            ...commonStyles.input,
                            maxWidth: "200px",
                            margin: "0 auto",
                            display: "block",
                          }}
                        />
                      ) : (
                        <strong>{c.title}</strong>
                      )}
                    </td>
                    <td style={commonStyles.tableCell}>
                      {new Date(c.createdAt).toLocaleDateString("fa-IR")}
                    </td>
                    <td style={commonStyles.tableCell}>
                      <div style={{ ...commonStyles.buttonRow, marginTop: 0 }}>
                        <button
                          onClick={() => navigate("/checklist-view", { state: { checklist: c } })}
                          style={{
                            ...commonStyles.button,
                            fontSize: "clamp(0.75rem, 2vw, 0.875rem)",
                            padding: "6px 12px",
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = theme.colors.primaryHover;
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = theme.colors.primary;
                          }}
                        >
                          مشاهده چک‌لیست
                        </button>
                        <button
                          onClick={() => openImage(c.image)}
                          style={{
                            ...commonStyles.button,
                            fontSize: "clamp(0.75rem, 2vw, 0.875rem)",
                            padding: "6px 12px",
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = theme.colors.primaryHover;
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = theme.colors.primary;
                          }}
                        >
                          مشاهده تصویر
                        </button>
                        <DownloadDropdown checklist={c} />
                        {editingId === c._id ? (
                          <>
                            <button
                              onClick={() => saveEdit(c._id)}
                              style={{
                                ...commonStyles.button,
                                fontSize: "clamp(0.75rem, 2vw, 0.875rem)",
                                padding: "6px 12px",
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.backgroundColor = theme.colors.primaryHover;
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.backgroundColor = theme.colors.primary;
                              }}
                            >
                              ذخیره
                            </button>
                            <button
                              onClick={cancelEdit}
                              style={{
                                ...commonStyles.buttonSecondary,
                                fontSize: "clamp(0.75rem, 2vw, 0.875rem)",
                                padding: "6px 12px",
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.backgroundColor = theme.colors.secondaryHover;
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.backgroundColor = theme.colors.secondary;
                              }}
                            >
                              انصراف
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => startEdit(c)}
                            style={{
                              ...commonStyles.buttonSecondary,
                              fontSize: "clamp(0.75rem, 2vw, 0.875rem)",
                              padding: "6px 12px",
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.backgroundColor = theme.colors.secondaryHover;
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.backgroundColor = theme.colors.secondary;
                            }}
                          >
                            ویرایش
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default PreviousChecklists;
