import React from "react";
import HeaderCartButton from "./HeaderCartButton";
import mealsImages from "../../assets/meals.jpg";
import classes from "./Header.module.css";

const Header = (props) => {
  return (
    <>
      <header className={classes.header}>
        <h1>MyMeals</h1>
        <HeaderCartButton onShowCart={props.onShowCart} />
      </header>
      <div className={classes["main-image"]}>
        <img src={mealsImages} alt="Delicious food" />
      </div>
    </>
  );
};

export default Header;
