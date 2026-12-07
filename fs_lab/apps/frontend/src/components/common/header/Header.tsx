import { OrganizationSwitcher, Show, SignInButton, UserButton } from "@clerk/react";

export function Header() {
    return (
        <header className="site-header">
            <img className="site-header_logo" src="https://itsm-ace.ca/images/logo.svg" alt="Pixell River Financial logo" />
            <div>
                <h1>Pixell River Employee Directory</h1>
                <p className="greeting">Welcome to Pixell River</p>
            </div>

            {/* login area, pushed to the right side of the header */}
            <div className="site-header_auth">
                {/* only rendered when the user is NOT logged in */}
                <Show when="signed-out">
                    {/* mode="modal" opens the Clerk login form as a popup instead of a new page */}
                    <SignInButton mode="modal">
                        <button className="site-header_signin">Sign in</button>
                    </SignInButton>
                </Show>

                {/* only rendered when the user IS logged in */}
                <Show when="signed-in">
                    {/* picks the active organization; the user's role (Admin/Member) comes from it.
                        hidePersonal: without an active organization the user has no role,
                        so admins could not edit or delete */}
                    <div className="site-header_org">
                        <OrganizationSwitcher hidePersonal />
                    </div>
                    {/* avatar button; clicking it shows "Manage account" and "Sign out" */}
                    <UserButton />
                </Show>
            </div>
        </header>
    );
}

export default Header;
