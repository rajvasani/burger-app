import React from "react";
import CheckoutSummary from "../CheckoutSummary/CheckoutSummary";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import ContactData from "./ContactData/ContactData";
import { connect } from "react-redux";

const Checkout = (props) => {
  const navigate = useNavigate();
  if (!props.ings) {
    return <Navigate to="/" replace />;
  }
  return (
    <div>
      {props.purchased ? <Navigate to="/" replace /> : null}
      <CheckoutSummary
        ingredients={props.ings}
        checkoutCancelledHandler={() => navigate(-1)}
        checkoutContinuedHandler={() => navigate("/checkout/contact-data", { replace: true })}
      />
      <Routes>
        <Route path="contact-data" element={<ContactData />} />
      </Routes>
    </div>
  );
};

const mapStateToProps = (state) => ({
  ings: state.burgerBuilder.ingredients,
  purchased: state.order.purchased,
});

export default connect(mapStateToProps)(Checkout);
