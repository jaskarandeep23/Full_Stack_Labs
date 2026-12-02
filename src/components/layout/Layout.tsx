import { NavLink, Outlet } from "react-router-dom";
import {
    Show,
    SignInButton,
    SignUpButton,
    SignOutButton,
    UserButton
} from "@clerk/react";
import Header from "../header/Header";
import Footer from "../footer/Footer";

function Layout() {
    return (
        <>
            <Header />

            <nav
                style={{
                    display: "flex",
                    gap: "20px",
                    padding: "15px",
                    alignItems: "center"
                }}
            >
                <NavLink to="/" end>
                    Employees
                </NavLink>

                <NavLink to="/add-employee">
                    Add Employee
                </NavLink>

                <NavLink to="/organization">
                    Organization
                </NavLink>

                <div
                    style={{
                        marginLeft: "auto",
                        display: "flex",
                        gap: "15px",
                        alignItems: "center"
                    }}
                >
                    <Show when="signed-out">
                        <SignInButton mode="modal">
                            <button>Sign In</button>
                        </SignInButton>

                        <SignUpButton mode="modal">
                            <button>Sign Up</button>
                        </SignUpButton>
                    </Show>

                    <Show when="signed-in">
                        <UserButton />

                        <SignOutButton>
                            <button>Sign Out</button>
                        </SignOutButton>
                    </Show>
                </div>
            </nav>

            <Outlet />

            <Footer />
        </>
    );
}

export default Layout;