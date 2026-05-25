import { useEffect, useState } from "react";
import axios from "axios";
import "./customer.css";

export default function Subscription({ setPage }) {

  const [subscriptions, setSubscriptions] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [services, setServices] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    customer_id: "",
    service_id: "",
    start_date: "",
    end_date: "",
    status: "",
  });

  // GET SUBSCRIPTIONS
  const getSubscriptions = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/subscriptions"
      );
      console.log("Subscriptions:", response.data);
      setSubscriptions(response.data.data || []);
    } catch (error) {
      console.log("GET SUBSCRIPTIONS ERROR:", error);
    }
  };

  // GET CUSTOMERS
  const getCustomers = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/dropdown/customers"
      );
      console.log("Customers:", response.data);
      setCustomers(response.data.data || []);
    } catch (error) {
      console.log("GET CUSTOMERS ERROR:", error);
    }
  };

  // GET SERVICES
  const getServices = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/dropdown/services"
      );
      console.log("Services:", response.data);
      setServices(response.data.data || []);
    } catch (error) {
      console.log("GET SERVICES ERROR:", error);
    }
  };

  // LOAD DATA
  useEffect(() => {
    getSubscriptions();
    getCustomers();
    getServices();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("FORM DATA:", form);

      const response = await axios.post(
        "http://127.0.0.1:8000/api/subscriptions",
        {
          customer_id: parseInt(form.customer_id),
          service_id: parseInt(form.service_id),
          start_date: form.start_date,
          end_date: form.end_date,
          status: form.status,
        }
      );

      console.log("POST SUCCESS:", response.data);

      alert("Subscription berhasil ditambahkan");

      // REFRESH TABLE
      getSubscriptions();

      // RESET FORM
      setForm({
        customer_id: "",
        service_id: "",
        start_date: "",
        end_date: "",
        status: "",
      });

      // CLOSE MODAL
      setShowModal(false);

    } catch (error) {
      console.log("POST ERROR:", error);

      if (error.response) {
        console.log("Error Response:", error.response.data);
        alert("Submit gagal: " + JSON.stringify(error.response.data.message || error.response.data));
      } else {
        alert("Submit gagal");
      }
    }
  };

  return (

    <div className="container">

      {/* SIDEBAR */}
      <div className="sidebar">

        <div className="logo">
          ERP
        </div>

        <ul>

          <li>
            Users
          </li>

          <li onClick={() => setPage("customers")}>
            Customers
          </li>

          <li onClick={() => setPage("services")}>
            Services
          </li>

          <li className="active">
            Subscription
          </li>

        </ul>

      </div>

      {/* CONTENT */}
      <div className="content">

        <div className="topbar">

          <h2>Subscriptions</h2>

          <button
            className="add-btn"
            onClick={() => setShowModal(true)}
          >
            + Add Data
          </button>

        </div>

        {/* TABLE */}
        <table>

          <thead>

            <tr>
              <th>Customer</th>
              <th>Service</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            {subscriptions.length > 0 ? (

              subscriptions.map((item) => (

                <tr key={item.id}>

                  <td>{item.customer?.customer_name || item.customer_name || '-'}</td>

                  <td>{item.service?.service_name || item.service_name || '-'}</td>

                  <td>{item.start_date || '-'}</td>

                  <td>{item.end_date || '-'}</td>

                  <td>
                    <span className={`status ${item.status?.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td colSpan="5">
                  No Data
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* MODAL */}
      {showModal && (

        <div className="modal-overlay">

          <div className="modal">

            <h2>Add Subscription</h2>

            <form onSubmit={handleSubmit}>

              <label>Customer</label>
              <select
                name="customer_id"
                value={form.customer_id}
                onChange={handleChange}
                required
              >
                <option value="">Select Customer</option>
                {customers.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.customer_name}
                  </option>
                ))}
              </select>

              <label>Service</label>
              <select
                name="service_id"
                value={form.service_id}
                onChange={handleChange}
                required
              >
                <option value="">Select Service</option>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.service_name}
                  </option>
                ))}
              </select>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label>Start Date</label>
                  <input
                    type="date"
                    name="start_date"
                    value={form.start_date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label>End Date</label>
                  <input
                    type="date"
                    name="end_date"
                    value={form.end_date}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <label>Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                required
              >
                <option value="">Select Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              <div className="btn-group">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="submit-btn"
                >
                  Submit
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}