import React, { useState } from "react";
import {
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { Layout, Menu, theme, Button } from "antd";
import { getAuth, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom"; // if using react-router
import Home from "../admin/Home";
import About from "../admin/About";
import Contact from "../admin/Contact";
import Project from "../admin/Project";
import Section from "../admin/Section";
import Skill from "../admin/Skill";

const { Content, Sider } = Layout;

const pages = { Home, About, Section, Skill, Project, Contact };
const items = [
  { icon: UserOutlined, label: "Home" },
  { icon: VideoCameraOutlined, label: "About" },
  { icon: UploadOutlined, label: "Section" },
  { icon: UserOutlined, label: "Skill" },
  { icon: VideoCameraOutlined, label: "Project" },
  { icon: UserOutlined, label: "Contact" },
  { icon: LogoutOutlined, label: "Sign Out" }, // Add sign-out item
];

const menuItems = items.map((item, index) => ({
  key: index.toString(),
  icon: React.createElement(item.icon),
  label: item.label,
}));

const Dashboardlayout = () => {
  const [selectedKey, setSelectedKey] = useState("0");
  const navigate = useNavigate();
  const auth = getAuth();

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const ActivePage = pages[menuItems[Number(selectedKey)]?.label];

  const handleMenuClick = async (key) => {
    if (menuItems[Number(key)]?.label === "Sign Out") {
      try {
        await signOut(auth);
        navigate("/login"); // Redirect to login page
      } catch (err) {
        console.error("Sign out failed:", err);
      }
    } else {
      setSelectedKey(key);
    }
  };

  return (
    <Layout className="h-screen">
      <Sider breakpoint="lg" collapsedWidth={80}>
        <div className="demo-logo-vertical" />
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={menuItems}
          onClick={(event) => handleMenuClick(event.key)}
        />
      </Sider>
      <Layout>
        <Content className="overflow-y-auto">
          {ActivePage && <ActivePage />}
        </Content>
      </Layout>
    </Layout>
  );
};

export default Dashboardlayout;
