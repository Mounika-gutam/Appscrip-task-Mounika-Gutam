import { BsInstagram } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa";
import "./Footer.css"


const Footer = () => (
    <div className="footer-container">

        <div className="footer-top-section">
            <div>
            <img src="https://i.ibb.co/h2krvL5/Untitled-design-2025-01-21-T154018-990-removebg-preview.png" alt="logo" />
                <h2 className="footer-heading">BE THE FIRST TO KNOW</h2>
                <p className="footer-details">Sign up for updates from metta muse.</p>

                <input type="text" placeholder="Enter your e-mail" className="footer-input" />
                <button type="button" className="footer-button">Subscribe</button>
            </div>
                <hr className="small-line-bar" />
            <div>
                <h2 className="footer-heading">CALL US</h2>
                <p className="footer-details">+44 221 133 5360</p>
                <p className="footer-details">customercare@mettamuse.com</p>

                <hr className="small-line-bar" />

                <h2 className="footer-heading">CURRENCY</h2>
                <h3 className="footer-heading">USD</h3>
                <p className="footer-details">Transaction will be completed in Euro and a currency reference is available hover.</p>
            </div>
        </div>

        <hr className="footer-bar-line" />

    {/*For Large Devices*/}
    <div className="footer-bottom-section">
        <div className="footer">
            <h2 className="footer-heading">metta muse</h2>
            <article className="footer-details">About us</article>
            <article className="footer-details">Stories</article>
            <article className="footer-details">Artisans</article>
            <article className="footer-details">Boutiques</article>
            <article className="footer-details">Contact Us</article>
            <article className="footer-details">EU Compliances Docs</article>
        </div>

        { /*For Small Devices */}
        <div>
            <select className="footer-select">
                    <option>About Us</option>
                    <option>Stories</option>
                    <option>Artisans</option>
                    <option>Boutiques</option>
                    <option>Contact Us</option>
                    <option>EU Compliances Docs</option>
                </select>
            <hr className="small-line-bar" />
        </div>

        {/* For Large Devices */}
        <div className="footer">
            <h2 className="footer-heading">QUICK LINKS</h2>
            <article className="footer-details">Order & Shipping</article>
            <article className="footer-details">Join/Login as a Seller</article>
            <article className="footer-details">Payment & Pricing</article>
            <article className="footer-details">Return & Refunds</article>
            <article className="footer-details">FAQs</article>
            <article className="footer-details">Private Policy</article>
            <article className="footer-details">Terms & Conditions</article>
        </div>

        {/* For Small Devices */}
        <div>
            <select className="footer-select">
                <option>Order & Shipping</option>
                <option>Join/Login as a Seller</option>
                <option>Payment & Pricing</option>
                <option>Return & Refunds</option>
                <option>FAQs</option>
                <option>Private Policy</option>
                <option>Terms & Conditions</option>
            </select>

            <hr className="small-line-bar" />
        </div>

        <div className="footer">
            <h2 className="footer-heading">FOLLOW US</h2>
            <button className="button-icon"><BsInstagram className="social-icons" /></button>
            <button className="button-icon"><FaLinkedin className="social-icons" /></button>
        </div>
    </div>

    <h2 className="copy-right">Copyright © 2023 mettamuse. All rights reserved.</h2>

    </div>
)

export default Footer;