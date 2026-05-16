import { Layout, theme, Flex } from "antd";
import { Outlet } from "@tanstack/react-router";
import { useRef } from "react";
import { Sidebar, type SidebarRef } from "../Sidebar";
import { Header } from "../Header";

const { Content } = Layout;

export function MainLayout() {
  const { token } = theme.useToken();
  const sidebarRef = useRef<SidebarRef>(null);

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sidebar ref={sidebarRef} />
      <Flex
        vertical
        style={{
          flex: 1,
          minWidth: 0,
          minHeight: "100vh",
        }}
      >
        <Header onToggleMobileDrawer={() => sidebarRef.current?.toggleMobileDrawer()} />
        <Content
          className="main-layout-main"
          style={{
            flex: 1,
            padding: token.paddingLG,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            overflow: "auto",
          }}
        >
          <Outlet />
        </Content>
      </Flex>
    </Layout>
  );
}
