
import { Link } from "react-router-dom";
import { FileText, ArrowLeft } from "lucide-react";

const TermsConditions = () => {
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
                            <FileText
                                className="text-lime-600 dark:text-lime-400"
                                size={28}
                            />
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                            Terms & Conditions
                        </h1>

                    </div>

                    <p className="text-sm text-gray-400 dark:text-gray-500 mb-6">
                        Last updated: December 25, 2026
                    </p>

                    <div className="space-y-6 text-gray-600 dark:text-gray-400 leading-7">

                        <p>
                            Welcome to Megastore! By using our application,
                            you agree to the following simple terms.
                        </p>

                        <section>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                1. Account Responsibility
                            </h2>
                            <p>
                                Please provide correct information when
                                creating your account and keep your login
                                credentials secure.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                2. Products and Pricing
                            </h2>
                            <p>
                                Product details, images, prices and
                                availability are subject to change.
                                Please review product information before
                                making a purchase.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                3. Shopping Cart
                            </h2>
                            <p>
                                You can add, update or remove products
                                from your cart. Adding a product to your
                                cart does not guarantee its availability.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                4. Acceptable Use
                            </h2>
                            <p>
                                Do not misuse Megastore, attempt
                                unauthorized access or interfere with
                                the application's functionality.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                5. Changes to Terms
                            </h2>
                            <p>
                                We may update these terms as our
                                application develops. Any updates will
                                be published on this page.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                6. Contact Us
                            </h2>
                            <p>
                                If you have questions about these terms,
                                contact us at:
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
    );
};

export default TermsConditions;
