import { ArrowLeft, Building2, CircleCheck, CircleX, Mail, Phone } from "lucide-react";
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
          <ArrowLeft size={17} aria-hidden="true" />
          Back to Mini CRM
        </Link>
      </main>
    );
  }

  return (
    <main className="page-container narrow-page">
      <Link className="back-link" to="/crm">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to Mini CRM
      </Link>
      <section className="panel details-card">
        <span className="eyebrow">Customer details</span>
        <h1 className="title-with-icon">
          <Building2 size={29} aria-hidden="true" />
          {customer.name}
        </h1>
        <p className="detail-row">
          <strong><Mail size={16} aria-hidden="true" />Email</strong>
          <span>{customer.email}</span>
        </p>
        <p className="detail-row">
          <strong><Phone size={16} aria-hidden="true" />Phone</strong>
          <span>{customer.phone}</span>
        </p>
        <p className="detail-row">
          <strong><Building2 size={16} aria-hidden="true" />Company</strong>
          <span>{customer.company}</span>
        </p>
        <p className="detail-row">
          <strong>Status</strong>
          <span className={customer.status === "Active" ? "status-badge status-active" : "status-badge status-inactive"}>
            {customer.status === "Active" ? (
              <CircleCheck size={14} aria-hidden="true" />
            ) : (
              <CircleX size={14} aria-hidden="true" />
            )}
            {customer.status}
          </span>
        </p>
      </section>
    </main>
  );
}

export default CustomerDetailsPage;
