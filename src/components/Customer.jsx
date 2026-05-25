import { useEffect, useState } from "react";
import axios from "axios";
import "./customer.css";

export default function Customer({ setPage }) {

  const [customers, setCustomers] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    customer_id: "",
    customer_name: "",
    email: "",
    address: "",
    status: "",
  });

  // GET CUSTOMERS
  const getCustomers = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/api/customers"
      );

      console.log(response.data);

      setCustomers(response.data.data || []);

    } catch (error) {

      console.log("ERROR API:", error);

    }
  };

  // LOAD DATA
  useEffect(() => {
    getCustomers();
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

      const response = await axios.post(
        "http://127.0.0.1:8000/api/customers",
        form
      );

      console.log(response.data);

      alert("Customer berhasil ditambahkan");

      // REFRESH TABLE
      getCustomers();

      // RESET FORM
      setForm({
        customer_id: "",
        customer_name: "",
        email: "",
        address: "",
        status: "",
      });

      // CLOSE MODAL
      setShowModal(false);

    } catch (error) {

      console.log("ERROR SUBMIT:", error);

      alert("Gagal submit data");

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

          <li className="active">
            Customers
          </li>

          <li onClick={() => setPage("services")}>
            Services
          </li>

          <li onClick={() => setPage("subscriptions")}>
            Subscription
          </li>

        </ul>

      </div>

      {/* CONTENT */}
      <div className="content">

        {/* TOPBAR */}
        <div className="topbar">

          <h2>Customers</h2>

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
              <th>Customer ID</th>
              <th>Customer Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            {customers.length > 0 ? (

              customers.map((item) => (

                <tr key={item.id}>

                  <td>{item.customer_id}</td>

                  <td>{item.customer_name}</td>

                  <td>{item.email}</td>

                  <td>{item.address}</td>

                  <td>

                    <span className={item.status}>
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

            <h2>Add Customer</h2>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="customer_id"
                placeholder="Customer ID"
                value={form.customer_id}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="customer_name"
                placeholder="Customer Name"
                value={form.customer_name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
              />

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                required
              >

                <option value="">
                  Select Status
                </option>

                <option value="Active">
                  Active
                </option>

                <option value="Inactive">
                  Inactive
                </option>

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