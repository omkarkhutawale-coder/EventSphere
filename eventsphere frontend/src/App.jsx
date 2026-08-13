import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";

function App() {

    return (

        <BrowserRouter>

            <AuthProvider>

                <AppRoutes />

                <ToastContainer
                    position="top-right"
                    autoClose={3000}
                />

            </AuthProvider>

        </BrowserRouter>

    );

}

export default App;