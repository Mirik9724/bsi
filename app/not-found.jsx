'use client';
import React from "react";
import Footer from "./menu/Footer.jsx";
import Header from "./menu/Header.jsx";
import Link from "next/link";

export default function NotFound() {
    return (
        <>
            <Header />
            <div className="center-hor">

                <div className="mlg-v1">
                    <h1>404 - Мы не нашли страницу</h1>
                    <p>Упс... такой страницы не существует.</p>
                    <Link href="/">На главную</Link>
                </div>
            </div>
            <Footer />
        </>
    );
}
