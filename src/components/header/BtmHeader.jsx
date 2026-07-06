import React, { useEffect, useState } from 'react'
import { IoMdMenu , IoMdClose} from "react-icons/io";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { Link, useLocation } from 'react-router-dom';
import { PiSignInBold } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa6";


const NavLinks = [
    { title: "Home", Link: "/" },
    { title: "About", Link: "/about" },
    { title: "Accessories", Link: "/accessories" },
    { title: "Blog", Link: "/blog" },
    { title: "Contact", Link: "/contact" },
]

function BtmHeader() {
    const location = useLocation()
    const [categories, setCategories] = useState([]);
    const [isCategoryOpen, setIsCategoryOpen] = useState(false)

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        setIsCategoryOpen(false)
        setIsMenuOpen(false); 
    }, [location])

    useEffect(() => {
        fetch('https://dummyjson.com/products/categories')
            .then((res) => res.json())
            .then((data) => setCategories(data))
    }, [])


    return (
        <div className='btm_header'>
            <div className="container">
                <nav className="nav">

                    <button className="menu_toggle_btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <IoMdClose /> : <IoMdMenu />}
                    </button>

                    <div className="category_nav">
                        <div className="category_btn" onClick={() => setIsCategoryOpen(!isCategoryOpen)}>
                            <IoMdMenu />
                            <p>Browse Category</p>
                            <MdOutlineArrowDropDown />
                        </div>

                        <div className={`category_nav_list ${isCategoryOpen ? "active" : ""}`} >
                            {categories.map((category) => (
                                <Link key={category.slug} to={`category/${category.slug}`}>{category.name}</Link>
                            ))}
                        </div>

                    </div>


                    <div className={`nav_links ${isMenuOpen ? "active" : ""}`}>
                        {NavLinks.map((item) => (
                        <li key={item.Link} className={location.pathname === item.Link ? "active" : ""}>
                            <Link to={item.Link}>{item.title}</Link>
                        </li>
                        ))}
                    </div>


                </nav>
            </div>

        </div>
    )
}

export default BtmHeader