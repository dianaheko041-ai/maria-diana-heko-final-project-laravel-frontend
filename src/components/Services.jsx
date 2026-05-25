import { useEffect, useState } from "react";
import axios from "axios";
import "./customer.css";

export default function Services({ setPage }) {

  const [services, setServices] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    service_name: "",
    price: "",
    status: "",
  });

  // GET SERVICES
  const getServices = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/api/services"
      );

      console.log("GET:", response.data);

      setServices(response.data.data || []);

    } catch (error) {

      console.log("GET ERROR:", error);

    }
  };

  // LOAD DATA
  useEffect(() => {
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

      console.log("FORM:", form);

      const response = await axios.post(
        "http://127.0.0.1:8000/api/services",
        {
          service_name: form.service_name,
          price: form.price,
          status: form.status,
        }
      );

      console.log("POST SUCCESS:", response.data);

      alert("Service berhasil ditambahkan");

      // REFRESH DATA
      getServices();

      // RESET FORM
      setForm({
        service_name: "",
        price: "",
        status: "",
      });

      // CLOSE MODAL
      setShowModal(false);

    } catch (error) {

      console.log("POST ERROR:", error);

      if (error.response) {
        console.log(error.response.data);
      }

      alert("Submit gagal");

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

          <li className="active">
            Services
          </li>

          <li onClick={() => setPage("subscriptions")}>
            Subscription
          </li>

        </ul>

      </div>

      {/* CONTENT */}
      <div className="content">

        <div className="topbar">

          <h2>Services</h2>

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
              <th>Service Name</th>
              <th>Price</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            {services.length > 0 ? (

              services.map((item) => (

                <tr key={item.id}>

                  <td>{item.service_name}</td>

                  <td>{item.price}</td>

                 <td>
                    <span className={`status ${item.status?.toLowerCase()}`}>
                         {item.status}
                          </span>
                          </td>

                </tr>

              ))

            ) : (

              <tr>

                <td colSpan="3">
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

            <h2>Add Service</h2>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="service_name"
                placeholder="Service Name"
                value={form.service_name}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={form.price}
                onChange={handleChange}
                required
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