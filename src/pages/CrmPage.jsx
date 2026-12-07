import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  CircleCheck,
  CircleX,
  Eye,
  Pencil,
  Plus,
  Search,
  Save,
  Trash2,
} from "lucide-react";
import { getCustomers, saveCustomers } from "../data/customers.js";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  status: "Active",
};

function CrmPage() {
  const [customers, setCustomers] = useState(getCustomers);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    saveCustomers(customers);
  }, [customers]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  function clearForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (editingId !== null) {
      setCustomers(
        customers.map((customer) =>
          customer.id === editingId
            ? { ...customer, ...form }
            : customer,
        ),
      );
      setMessage("Customer updated.");
    } else {
      const newCustomer = { id: Date.now(), ...form };
      setCustomers([...customers, newCustomer]);
      setMessage("Customer added.");
    }

    clearForm();
  }

  function editCustomer(customer) {
    setForm({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      company: customer.company,
      status: customer.status,
    });
    setEditingId(customer.id);
    setMessage("");
  }

  function deleteCustomer(id) {
    const approved = window.confirm("Are you sure you want to delete this customer?");
    if (!approved) {
      return;
    }

    setCustomers(customers.filter((customer) => customer.id !== id));
    if (editingId === id) {
      clearForm();
    }
    setMessage("Customer deleted.");
  }

  const filteredCustomers = customers.filter((customer) => {
    const searchText = search.toLowerCase();
    return (
      customer.name.toLowerCase().includes(searchText) ||
      customer.email.toLowerCase().includes(searchText)
    );
  });

  return (
    <main className="page-container">
      <section className="page-intro">
        <span className="eyebrow">Practice CRUD with local browser storage</span>
        <h1 className="title-with-icon">
          <Briefcase size={32} aria-hidden="true" />
          Mini CRM
        </h1>
        <p>Add, find, update, and manage customer records in one place.</p>
      </section>

      <section className="panel">
        <div className="section-title-row">
          <div>
            <h2>{editingId === null ? "Add a customer" : "Edit customer"}</h2>
            <p className="muted">Name, contact details, company, and status.</p>
          </div>
        </div>

        <form className="customer-form" onSubmit={handleSubmit}>
          <label>
            Customer name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="e.g. Jamie Lee"
            />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="jamie@example.com"
            />
          </label>
          <label>
            Phone number
            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              required
              placeholder="555-0100"
            />
          </label>
          <label>
            Company
            <input
              name="company"
              value={form.company}
              onChange={handleChange}
              required
              placeholder="Company name"
            />
          </label>
          <label>
            Status
            <select name="status" value={form.status} onChange={handleChange}>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </label>
          <div className="form-buttons">
            <button className="button button-primary" type="submit">
              {editingId === null ? (
                <>
                  <Plus size={17} aria-hidden="true" />
                  Add customer
                </>
              ) : (
                <>
                  <Save size={17} aria-hidden="true" />
                  Save changes
                </>
              )}
            </button>
            {editingId !== null && (
              <button
                className="button button-outline"
                type="button"
                onClick={clearForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
        {message && <p className="success-message" role="status">{message}</p>}
      </section>

      <section className="panel">
        <div className="section-title-row">
          <div>
            <h2>Customers</h2>
            <p className="muted">{customers.length} records</p>
          </div>
          <label className="search-field">
            <span className="visually-hidden">Search customers</span>
            <span className="search-input-wrap">
              <Search size={17} aria-hidden="true" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search name or email"
              />
            </span>
          </label>
        </div>

        {filteredCustomers.length === 0 ? (
          <p className="empty-message">No customers match your search.</p>
        ) : (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Company</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td data-label="Name">{customer.name}</td>
                    <td data-label="Email">{customer.email}</td>
                    <td data-label="Company">{customer.company}</td>
                    <td data-label="Status">
                      <span
                        className={
                          customer.status === "Active"
                            ? "status-badge status-active"
                            : "status-badge status-inactive"
                        }
                      >
                        {customer.status === "Active" ? (
                          <CircleCheck size={14} aria-hidden="true" />
                        ) : (
                          <CircleX size={14} aria-hidden="true" />
                        )}
                        {customer.status}
                      </span>
                    </td>
                    <td data-label="Actions">
                      <div className="table-actions">
                        <Link className="text-button" to={`/crm/${customer.id}`}>
                          <Eye size={15} aria-hidden="true" />
                          Details
                        </Link>
                        <button
                          className="text-button"
                          type="button"
                          onClick={() => editCustomer(customer)}
                        >
                          <Pencil size={15} aria-hidden="true" />
                          Edit
                        </button>
                        <button
                          className="text-button text-danger"
                          type="button"
                          onClick={() => deleteCustomer(customer.id)}
                        >
                          <Trash2 size={15} aria-hidden="true" />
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
      </section>
    </main>
  );
}

export default CrmPage;
