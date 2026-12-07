import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { getCustomers } from "../data/customers.js";

function CustomerDetailsPage() {
  const { id } = useParams();
  const customer = useMemo(
    () => getCustomers().find((item) => String(item.id) === id),
    [id],
  );

  if (!customer) {
    return (
      <main className="page-container narrow-page empty-page">
        <h1>Customer not found</h1>
        <p>This customer may have been deleted.</p>
        <Link className="button button-primary" to="/crm">
          Back to Mini CRM
        </Link>
      </main>
    );
  }

  return (
    <main className="page-container narrow-page">
      <Link className="back-link" to="/crm">
        Back to Mini CRM
      </Link>
      <section className="panel details-card">
        <span className="eyebrow">Customer details</span>
        <h1>{customer.name}</h1>
        <p className="detail-row">
          <strong>Email</strong>
          <span>{customer.email}</span>
        </p>
        <p className="detail-row">
          <strong>Phone</strong>
          <span>{customer.phone}</span>
        </p>
        <p className="detail-row">
          <strong>Company</strong>
          <span>{customer.company}</span>
        </p>
        <p className="detail-row">
          <strong>Status</strong>
          <span className={customer.status === "Active" ? "status-badge status-active" : "status-badge status-inactive"}>
            {customer.status}
          </span>
        </p>
      </section>
    </main>
  );
}

export default CustomerDetailsPage;
