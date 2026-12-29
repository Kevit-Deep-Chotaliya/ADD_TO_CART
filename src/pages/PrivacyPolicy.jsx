
import { ArrowLeft, ShieldCheck } from "lucide-react"
import { Link } from "react-router-dom"

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-12 transition-colors duration-300">

            <div className="max-w-3xl mx-auto">

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-lime-600 dark:hover:text-lime-400 mb-8 transition"
                >
                    <ArrowLeft size={18} />
                    Back to Home
                </Link>

                <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm p-6 sm:p-10 transition-colors duration-300">

                    <div className="flex items-center gap-3 mb-6">

                        <div className="bg-lime-100 dark:bg-lime-400/10 p-3 rounded-xl">
                            <ShieldCheck
                                className="text-lime-600 dark:text-lime-400"
                                size={28}
                            />
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                            Privacy Policy
                        </h1>

                    </div>

                    <p className="text-sm text-gray-400 dark:text-gray-500 mb-6">
                        Last updated: 25 December, 2026
                    </p>

                    <div className="space-y-6 text-gray-600 dark:text-gray-400 leading-7">

                        <p>
                            Welcome to MegaStore! Your privacy is important to us.
                            This page explains how we handle your information when
                            you use our application.
                        </p>

                        <section>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                1. Information We Collect
                            </h2>
                            <p>
                                we may collect your information such as your name, email address,
                                account details and shopping cart information when you use
                                MegaStore.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                2. How We Use Your information
                            </h2>
                            <p>
                                Your information helps us manage your account,
                                provide shoppinf features, maintain your cart and
                                improve our application.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                3. Data Security
                            </h2>
                            <p>
                                We use Authentication and appropriate Security measures
                                to help protect your account and information.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                4. Information Sharing
                            </h2>
                            <p>
                                We do not sell your personal information.
                                Information may be processed by service providers
                                when required to operate Megastore.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                5. Contact Us
                            </h2>
                            <p>
                                If you have questions about our privacy policy,
                                Contact us at:
                            </p>

                            <a
                                href="mailto:support@megastore.com"
                                className="text-lime-600 dark:text-lime-400 hover:text-lime-700 dark:hover:text-lime-300 font-medium transition"
                            >
                                support@megastore.com
                            </a>
                        </section>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default PrivacyPolicy
