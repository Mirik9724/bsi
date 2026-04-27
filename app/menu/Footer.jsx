import React from 'react';
import './footer.css';
import Link from "next/link";

function Footer() {
    return (
        <footer className="footer">
            <div className="social-icons" id="socseti">
                <div className="im-corn">
                <a href="https://x.com/supercell"><img src="img/logo/x.jpg" alt="X"/></a>
                <a href="https://discord.com/invite/brawlstars"><img src="img/logo/ds.webp" alt="Discord"/></a>
                <a href="https://supercell.com/en/"><img src="img/logo/supercell.png" alt="Site"/></a>
                <a href="https://www.youtube.com/supercell"><img src="img/logo/Youtube.webp" alt="Youtube"/></a>
                </div>
            </div>
            <p>Не связано с supercell.</p>
            <p>Mirik9724 &copy; 2026 Все права защищены.</p>
        </footer>
    );
}

export default Footer;