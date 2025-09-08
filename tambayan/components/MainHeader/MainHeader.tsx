import Link from "next/link";
import logoImge from "@/assets/filipino.jpg";
import classes from "./MainHeader.module.css";
import Image from "next/image";
import NavLink from "./NavLink";

export default function MainHeader() {
  return (
    <>
      <header className={classes.header}>
        <Link className={classes.logo} href="/">
          <Image src={logoImge} alt="A plate with a food on it" />
          Tambayan
        </Link>

        <nav className={classes.nav}>
          <ul>
            <li>
              <NavLink href="/meals">Cerca Piatti</NavLink>
            </li>
            <li>
              <NavLink href="/community">Tambayan Community</NavLink>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
