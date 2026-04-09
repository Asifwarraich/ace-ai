import { useEffect, useState } from "react";

const CookieBanner = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem("ace-cookie-consent");
        if (!consent) {
            setVisible(true);
        }
    }, []);

    const acceptCookies = () => {
        localStorage.setItem("ace-cookie-consent", "accepted");
        setVisible(false);
    };

    const declineCookies = () => {
        localStorage.setItem("ace-cookie-consent", "declined");
        setVisible(false);
    };

    if (!visible) return null;

    return (
        <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl rounded-2xl border border-gray-200 bg-white p-4 shadow-xl">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h3 className="text-sm font-semibold text-gray-900">Cookies</h3>
                    <p className="mt-1 text-sm text-gray-600">
                        Den här webbplatsen använder cookies för att förbättra användarupplevelsen.
                    </p>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={declineCookies}
                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                        Avböj
                    </button>
                    <button
                        onClick={acceptCookies}
                        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                    >
                        Acceptera
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CookieBanner;