import React from "react";
import { Link } from "react-router-dom";
import classes from "./Marketing.module.css";

const marketing = () => (
  <main className={classes.Marketing}>
    <section className={classes.Hero}>
      <p className={classes.Eyebrow}>Fresh. Custom. Yours.</p>
      <h1>Build the burger you actually want.</h1>
      <p className={classes.Subtitle}>
        Choose your ingredients, stack them your way, and order in minutes.
        No fixed menu, no compromises — just a burger made exactly to your taste.
      </p>
      <Link className={classes.Cta} to="/">Start building</Link>
    </section>

    <section className={classes.Features}>
      <article>
        <h2>Your ingredients</h2>
        <p>Add or remove salad, cheese, bacon and meat until the stack is right.</p>
      </article>
      <article>
        <h2>Live price</h2>
        <p>See the price update as you build, so there are no surprises at checkout.</p>
      </article>
      <article>
        <h2>Easy ordering</h2>
        <p>Sign in, check out, and track your previous orders in one place.</p>
      </article>
    </section>

    <section className={classes.Offer}>
      <h2>First order?</h2>
      <p>Create an account, build your first burger, and make it your signature.</p>
      <Link className={classes.SecondaryCta} to="/auth">Create account</Link>
    </section>
  </main>
);

export default marketing;
