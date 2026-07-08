import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Footer() {
  let myData = useSelector(state =>state.counterStore.count)
  let cartItems = useSelector(state =>state.cartStore.cartItems)
  return (
   <footer className="bg-neutral-primary-soft rounded-base shadow-xs border border-default m-4">
  <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
    <span className="text-sm text-body sm:text-center">
      © 2023{" "}
      <a href="https://flowbite.com/" className="hover:underline">
        Flowbite™
      </a>
      . All Rights Reserved.
    </span>
    <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-body sm:mt-0">
      <Link
        to='/' className="hover:underline me-4 md:me-6">
          Home 
          
      </Link>
      <Link
        to='/cart' className="hover:underline me-4 md:me-6">
          Cart({cartItems?.length})
      </Link>
      <button>count {myData}</button>

     
    </ul>
  </div>
</footer>

  );
}

export default Footer;