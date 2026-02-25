import React from "react";
import { useSearchParams } from "react-router-dom";

const SuccessPage = () => {
  const query = useSearchParams();
  return <div>SuccessPage {query[0].get("order_id")}</div>;
};

export default SuccessPage;
