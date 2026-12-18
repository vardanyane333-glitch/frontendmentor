import { FC } from "react";
import style from "./menu.module.css"
import Link from "next/link";
import { FaChevronDown } from "react-icons/fa";
import { FaChevronUp} from "react-icons/fa";

const MenuFC: FC = () =>{
    return (
        <div className={style.continer}>
            <div className={style.padding}>
                <div className={style.left}>
                    <Link href={"/"}>
                        <img src="https://www.frontendmentor.io/images/logo-desktop.svg" alt="" />
                    </Link>
                </div>
                <div className={style.right}>
                    <button className={style.open_btn}>
                        <FaChevronDown />
                        Explore
                        {/* <FaChevronUp /> */}
                        <div className={style.box}>
                            <Link href={"/"}></Link>
                        </div>
                    </button>
                    <button className={style.open_btn}>
                        <FaChevronDown />
                        Explore
                        {/* <FaChevronUp /> */}
                    </button>
                    <Link href={"/pro"}>Unlock <span style={{background: rgb(62, 84, 163)}} className={style.unlockpro_span}>Pro</span></Link>
                    <a class="border disabled:bg-neutral-500 disabled:border-neutral-500 flex font-bold font-secondary italic items-center justify-center px-5 text-center tracking-wider transition-colors rounded-full uppercase w-fit gap-2 whitespace-nowrap bg-neutral-900 border-neutral-900 hover:bg-neutral-700 hover:border-neutral-700 text-white py-2 text-sm" href="/api/login/github">Log in <span class="hidden mobile:block">with GitHub</span><i aria-hidden="true" class="fa-brands fa-github text-lg"></i></a>
                </div>
            </div>
        </div>
    )
}

export default MenuFC;