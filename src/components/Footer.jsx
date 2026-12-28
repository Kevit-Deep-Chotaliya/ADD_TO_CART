import { ShoppingBag, Mail, MapPin } from "lucide-react";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {

    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "Products", path: "/" },
        { name: "My Cart", path: "/cart" },
        { name: "My Account", path: "/login" },
    ];

    const categories = [
        { name: "Electronics", slug: "electronics" },
        { name: "Cosmetics", slug: "cosmetics" },
        { name: "Sports", slug: "sports" },
        { name: "Fashion", slug: "fashion" },
        { name: "Accessories", slug: "accessories" },
        { name: "Home & Kitchen", slug: "home-kitchen" },
    ];

    const supportLinks = [
        { name: "Contact Us", path: "mailto:support@megastore.com" },
        { name: "Help & Support", path: "mailto:support@megastore.com" },
        { name: "Privacy Policy", path: "/privacy-policy" },
        { name: "Terms & Conditions", path: "/terms" },
    ];

    const socialLinks = [
        {
            name: "Instagram",
            icon: FaInstagram,
            url: "https://www.instagram.com/",
        },
        {
            name: "Facebook",
            icon: FaFacebookF,
            url: "https://www.facebook.com/",
        },
        {
            name: "LinkedIn",
            icon: FaLinkedinIn,
            url: "https://www.linkedin.com/",
        },
    ];

    return (
        <footer className="bg-[#171717] dark:bg-[#0B1120] text-gray-300 dark:text-gray-300 border-t border-gray-800 dark:border-gray-800 transition-colors duration-300">

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 pt-16 pb-12">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-2">

                    {/* Brand Section */}
                    <div className="lg:pr-8">

                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 mb-5 group"
                        >
                            <div className="bg-lime-500 dark:bg-lime-400 p-2 rounded-xl text-black group-hover:bg-lime-400 dark:group-hover:bg-lime-300 transition">
                                <ShoppingBag size={25} strokeWidth={2.5} />
                            </div>

                            <span className="text-2xl font-extrabold text-white tracking-tight">
                                Mega<span className="text-lime-400 dark:text-lime-300">store</span>
                            </span>
                        </Link>

                        <p className="text-sm text-gray-400 dark:text-gray-400 leading-7 mb-6">
                            Your one-stop destination for electronics,
                            fashion, accessories, sports and everyday
                            essentials. Discover more, shop smarter
                            with Megastore.
                        </p>

                        {/* Social Media Icons */}
                        <div className="flex items-center gap-3">

                            {socialLinks.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        title={social.name}
                                        className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-700 dark:border-gray-600 text-gray-400 dark:text-gray-300 hover:bg-lime-500 hover:text-black hover:border-lime-500 hover:-translate-y-1 transition-all duration-300"
                                    >
                                        <Icon size={19} />
                                    </a>
                                );
                            })}

                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">
                            Quick Links
                        </h3>

                        <ul className="space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-sm text-gray-400 dark:text-gray-400 hover:text-lime-400 dark:hover:text-lime-300 hover:translate-x-1 inline-block transition-all duration-200"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">
                            Shop Categories
                        </h3>

                        <ul className="space-y-4">
                            {categories.map((category) => (
                                <li key={category.slug}>
                                    <Link
                                        to={`/?category=${category.slug}`}
                                        className="text-sm text-gray-400 dark:text-gray-400 hover:text-lime-400 dark:hover:text-lime-300 hover:translate-x-1 inline-block transition-all duration-200"
                                    >
                                        {category.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Support */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">
                            Customer Support
                        </h3>

                        <ul className="space-y-4 mb-10">
                            {supportLinks.map((link) => (
                                <li key={link.name}>
                                    {link.name === "Help & Support" ||
                                        link.name === "Contact Us" ? (
                                        <a
                                            href={link.path}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-gray-400 dark:text-gray-400 hover:text-lime-400 dark:hover:text-lime-300 transition-colors"
                                        >
                                            {link.name}
                                        </a>
                                    ) : (
                                        <Link
                                            to={link.path}
                                            className="text-sm text-gray-400 dark:text-gray-400 hover:text-lime-400 dark:hover:text-lime-300 transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>

                        {/* Contact Information */}
                        <div className="space-y-3">

                            <a
                                href="mailto:support@megastore.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-sm text-gray-400 dark:text-gray-400 hover:text-lime-400 dark:hover:text-lime-300 transition-colors"
                            >
                                <Mail
                                    size={17}
                                    className="text-lime-400 dark:text-lime-300 shrink-0"
                                />
                                support@megastore.com
                            </a>

                            <div className="flex items-center gap-3 text-sm text-gray-400 dark:text-gray-400">
                                <MapPin
                                    size={17}
                                    className="text-lime-400 dark:text-lime-300 shrink-0"
                                />
                                Online Store
                            </div>

                        </div>
                    </div>

                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-gray-800 dark:border-gray-700">

                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">

                    <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">

                        <p className="text-sm text-gray-500 dark:text-gray-400 text-center md:text-left">
                            © {new Date().getFullYear()}{" "}
                            <span className="text-lime-400 dark:text-lime-300 font-semibold">
                                Megastore
                            </span>
                            . All rights reserved.
                        </p>

                        <div className="flex items-center gap-6 text-sm">

                            <Link
                                to="/privacy-policy"
                                className="text-gray-500 dark:text-gray-400 hover:text-lime-400 dark:hover:text-lime-300 transition-colors"
                            >
                                Privacy Policy
                            </Link>

                            <Link
                                to="/terms"
                                className="text-gray-500 dark:text-gray-400 hover:text-lime-400 dark:hover:text-lime-300 transition-colors"
                            >
                                Terms & Conditions
                            </Link>

                        </div>

                    </div>
                </div>
            </div>

        </footer>
    );
};

export default Footer;
