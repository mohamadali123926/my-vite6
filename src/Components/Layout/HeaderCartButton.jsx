import React from "react";
import { useState, useContext, useEffect } from "react";
import CartContext from "../../store/cart-context";
import CartIcon from "../Cart/CartIcon";
import classes from "./HeaderCartButton.module.css"; //module

const HeaderCartButton = (props) => {
  const [btnIsHighlihgted, setbtnIsHighlihgted] = useState(false);

  const cartCtx = useContext(CartContext);

  const { items } = cartCtx;

  const numberOfCartItems = cartCtx.items.reduce((total, item) => {
    return total + item.amount;
  }, 0);

  const btnClass = `${classes.button} ${btnIsHighlihgted ? classes.bump : ""}`;

  useEffect(() => {
    if (items.length == 0) {
      return;
    }
    setbtnIsHighlihgted(true);
    const timer = setTimeout(() => {
      setbtnIsHighlihgted(false);
    }, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [items]);

  return (
    <>
      <button className={btnClass} onClick={props.onShowCart}>
        <span className={classes.icon}>
          <CartIcon />
        </span>

        <span>Yor Cart</span>

        <span className={classes.badge}>{numberOfCartItems}</span>
      </button>
    </>
  );
};

export default HeaderCartButton;
