import React from "react";
import { useSearchParams } from "react-router-dom";

const FailedPage = () => {
  const query = useSearchParams();
  return <div>FailedPage {query[0].get("order_id")}</div>;
};

export default FailedPage;
