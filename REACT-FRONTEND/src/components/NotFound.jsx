import { useNavigate } from "react-router-dom";
import "./NotFound.css";
import { LoadingPage } from "./LoadingPage";

export function NotFound() {
    const navigate = useNavigate();

    const homePage = "/"

    if (!homePage) {
        return <LoadingPage />;
    }

    return (
        <div className="notfound-page">
            <img className="notfoud-background-image" src="/images/banner/notfound background.jpg" alt="" />
            <img className="notfoud-background-support" src="/images/banner/notfound background z-index1.png" alt="" />
            <div className="brand-van-div">
                <img src="/images/icons/colour van only.png" alt="" />
                <img src="/images/icons/colour van tyre1.png" alt="" />
            </div>
            <div className="notfound-content">
                <h1>404</h1>
                <h2>Lost in the Garage!</h2>
                <p>Looks like this road leads nowhere. <br />The page you're looking for has disappeared.</p>
                <button onClick={() => navigate(homePage)}>
                    BACK TO HOME
                </button>
            </div>
        </div>
    );
}