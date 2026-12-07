import { useCallback, useEffect, useState } from "react";
import { listItems, createItem, updateItem, deleteItem, errorMessage } from "../../api/api.js";
import { useLogout } from "./adminHooks.js";

const cap = (text) => text.charAt(0).toUpperCase() + text.slice(1);

function ItemModal({ item, initial, fields, resource, noun, splitOnCreate, suggestions, onClose, onSaved, onAuthError }) {
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      if (item) {
        await updateItem(resource, item._id, form);
        onSaved(`${cap(noun)} saved`);
      } else if (splitOnCreate && String(form[splitOnCreate]).includes(",")) {
        const names = form[splitOnCreate].split(",").map((n) => n.trim()).filter(Boolean);
        const start = Number(form.order) || 0;
        await Promise.all(
          names.map((name, i) =>
            createItem(resource, { ...form, [splitOnCreate]: name, order: start + i })
          )
        );
        onSaved(`${names.length} ${noun}s added`);
      } else {
        await createItem(resource, form);
        onSaved(`${cap(noun)} added`);
      }
    } catch (err) {
      if (err?.response?.status === 401) return onAuthError();
      setError(errorMessage(err, `Could not save the ${noun}`));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`${cap(noun)} form`}>
      <div className="modal">
        <div className="modal-head">
          <h2>{item ? `Edit ${noun}` : `Add ${noun}`}</h2>
          <button className="btn btn-ghost btn-sm" type="button" onClick={onClose}>
            Close
          </button>
        </div>

        <form className="form" onSubmit={onSubmit}>
          {fields.map((f) => (
            <div className="field" key={f.name}>
             <label htmlFor={`f-${f.name}`} className={f.required ? "req" : undefined}>
  {f.label}
</label>
              {f.type === "textarea" ? (
                <textarea
                  id={`f-${f.name}`}
                  name={f.name}
                  rows={f.rows || 4}
                  value={form[f.name]}
                  onChange={set}
                  required={f.required}
                />
              ) : (
                <input
                  id={`f-${f.name}`}
                  name={f.name}
                  type={f.type || "text"}
                  value={form[f.name]}
                  onChange={set}
                  required={f.required}
                  placeholder={f.placeholder}
                  list={f.suggest ? `list-${f.name}` : undefined}
                />
              )}
              {f.suggest && (
                <datalist id={`list-${f.name}`}>
                  {suggestions[f.name].map((value) => (
                    <option key={value} value={value} />
                  ))}
                </datalist>
              )}
              {f.hint && <span className="field-hint">{f.hint}</span>}
            </div>
          ))}

          {error && <p className="notice notice-error" role="alert">{error}</p>}

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ResourceManager({
  title,
  description,
  resource,
  noun,
  columns,
  fields,
  empty,
  splitOnCreate,
}) {
  const logout = useLogout();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | "new" | item
  const [message, setMessage] = useState({ type: "", text: "" });

  const load = useCallback(async () => {
    try {
      setItems(await listItems(resource));
    } catch {
      setMessage({ type: "error", text: `Could not load ${title.toLowerCase()}` });
    } finally {
      setLoading(false);
    }
  }, [resource, title]);

  useEffect(() => {
    load();
  }, [load]);

  const nextOrder = items.reduce((max, item) => Math.max(max, item.order || 0), 0) + 1;

  const suggestions = {};
  fields.filter((f) => f.suggest).forEach((f) => {
    suggestions[f.name] = [...new Set(items.map((item) => item[f.name]).filter(Boolean))];
  });

  const toForm = (item) => {
    const form = { ...empty };
    Object.keys(empty).forEach((key) => {
      const value = item[key];
      form[key] = Array.isArray(value) ? value.join("\n") : value ?? empty[key];
    });
    return form;
  };

  const onSaved = (text) => {
    setModal(null);
    setMessage({ type: "success", text });
    load();
  };

  const onDelete = async (item) => {
    if (!window.confirm(`Delete "${columns[0].render(item)}"? This cannot be undone.`)) return;
    try {
      await deleteItem(resource, item._id);
      setMessage({ type: "success", text: `${cap(noun)} deleted` });
      load();
    } catch (err) {
      if (err?.response?.status === 401) return logout();
      setMessage({ type: "error", text: errorMessage(err, `Could not delete the ${noun}`) });
    }
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModal("new")}>
          Add {noun}
        </button>
      </div>

      {message.text && (
        <p
          className={`notice admin-toast ${message.type === "error" ? "notice-error" : "notice-success"}`}
          role="status"
        >
          {message.text}
        </p>
      )}

      {loading ? (
        <div className="skeleton" style={{ height: 200 }} />
      ) : items.length === 0 ? (
        <div className="state-box">
          <p>Nothing here yet. Add your first {noun}.</p>
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col.label}>{col.label}</th>
                ))}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id}>
                  {columns.map((col) => (
                    <td key={col.label}>{col.render(item)}</td>
                  ))}
                  <td>
                    <div className="row-actions">
                      <button className="btn btn-ghost btn-sm" onClick={() => setModal(item)}>
                        Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => onDelete(item)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <ItemModal
          key={modal === "new" ? "new" : modal._id}
          item={modal === "new" ? null : modal}
          initial={modal === "new" ? { ...empty, order: nextOrder } : toForm(modal)}
          fields={fields}
          resource={resource}
          noun={noun}
          splitOnCreate={splitOnCreate}
          suggestions={suggestions}
          onClose={() => setModal(null)}
          onSaved={onSaved}
          onAuthError={logout}
        />
      )}
    </div>
  );
}