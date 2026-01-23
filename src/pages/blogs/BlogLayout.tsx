import React from "react";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen pt-20 w-[70%] mx-auto">
      <main className="bg-white py-12">{children}</main>
    </div>
  );
};

export default Layout;
