import { useState } from "react";

import Customer from "./components/Customer";
import Services from "./components/Services";
import Subscription from "./components/Subscription";

function App() {

  const [page, setPage] = useState("customers");

  return (

    <>
    
      {page === "customers" && (
        <Customer setPage={setPage} />
      )}

      {page === "services" && (
        <Services setPage={setPage} />
      )}

      {page === "subscriptions" && (
        <Subscription setPage={setPage} />
      )}

    </>

  );
}

export default App;