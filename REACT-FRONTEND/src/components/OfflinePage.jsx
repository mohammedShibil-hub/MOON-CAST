import React, { useEffect, useState } from "react";
import "./OfflinePage.css";

export function OfflinePage() {

    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {

        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);

        return () => {
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
        };

    }, []);

    const handleRetry = () => {
        if (navigator.onLine) {
            window.location.reload();
        }
    };

    if (isOnline) return null;

    return (
        <div className="moon-offline-container">
            
            <div className="moon-offline-content">
                <img className="offline-page-background" src="\images\banner\desert offline background.png" alt="" />
                <div className="offline-van-div">
                    <img className="offline-van" src="\images\icons\colour van only.png" alt="" />
                    <img className="offline-tyre" src="\images\icons\stacked tyre.png" alt="" />
                </div>
                <div className="offline-page-content">
                    <h1>Oops! <br /> You're Off Track.</h1>
                    <p>
                        Looks like your connection has taken a little detour. <br />
                         Check your internet and let's get you back on the road.
                    </p>
                    <button onClick={handleRetry}>TRY AGAIN</button>
                    <small>MOON CAST — YOUR GARAGE IS WAITING</small>
                </div>
            </div>

        </div>
    );
}