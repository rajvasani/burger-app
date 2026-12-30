import React, { Component, Suspense, lazy } from "react";
import Layout from "./hoc/Layout/Layout";
import BurgerBuilder from "./containers/BurgerBuilder/BurgerBuilder";
import Marketing from "./components/Marketing/Marketing";
import Spinner from "./components/UI/Spinner/Spinner";
import { Routes, Route, Navigate } from "react-router-dom";
import Logout from "./containers/Auth/Logout/Logout";
import { connect } from "react-redux";
import * as actions from "./store/actions/index";

const Checkout = lazy(() => import("./containers/Checkout/Checkout"));
const Orders = lazy(() => import("./components/Orders/Orders"));
const Auth = lazy(() => import("./containers/Auth/Auth"));

class App extends Component {
  componentDidMount() {
    this.props.onTryAutoSignup();
  }
  render() {
    const routes = this.props.isAuthenticated ? (
      <Routes>
        <Route path="/marketing" element={<Marketing />} />
        <Route path="/checkout/*" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/" element={<BurgerBuilder />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    ) : (
      <Routes>
        <Route path="/marketing" element={<Marketing />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/" element={<BurgerBuilder />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
    return (
      <Layout>
        <Suspense fallback={<Spinner />}>{routes}</Suspense>
      </Layout>
    );
  }
}

const mapStateToProps = (state) => ({
  isAuthenticated: state.auth.token !== null,
});
const mapDispatchToProps = (dispatch) => ({
  onTryAutoSignup: () => dispatch(actions.authCheckState()),
});

export default connect(mapStateToProps, mapDispatchToProps)(App);
