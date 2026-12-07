const customersKey = "reactverse-customers";

export const starterCustomers = [
  {
    id: 1,
    name: "Ava Patel",
    email: "ava@brightpath.example",
    phone: "555-0101",
    company: "BrightPath Studio",
    status: "Active",
  },
  {
    id: 2,
    name: "Noah Kim",
    email: "noah@northstar.example",
    phone: "555-0102",
    company: "Northstar Labs",
    status: "Active",
  },
  {
    id: 3,
    name: "Mia Garcia",
    email: "mia@greenfield.example",
    phone: "555-0103",
    company: "Greenfield Works",
    status: "Inactive",
  },
];

export function getCustomers() {
  const savedCustomers = localStorage.getItem(customersKey);
  return savedCustomers ? JSON.parse(savedCustomers) : starterCustomers;
}

export function saveCustomers(customers) {
  localStorage.setItem(customersKey, JSON.stringify(customers));
}
